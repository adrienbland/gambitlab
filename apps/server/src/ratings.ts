import type { FastifyInstance } from "fastify";
import type { LeaderboardEntry, LeaderboardResponse, PlayerRating, RatingCategory } from "@gambitlab/protocol";
import type { AccountsApi } from "./accounts.js";

/**
 * Online rating (rated games found by matchmaking), one per category (bullet, blitz, rapid),
 * with Glicko-2 (Glickman 2012): rating, deviation and volatility, updated after each game.
 */

const START = { r: 1500, rd: 350, vol: 0.06 };
const TAU = 0.5;
const SCALE = 173.7178;
const CATEGORIES: RatingCategory[] = ["bullet", "blitz", "rapid"];

export interface Glicko {
  r: number;
  rd: number;
  vol: number;
}

/** One game's update for `me` against `opp`; score 1 / 0.5 / 0 */
export function glickoUpdate(me: Glicko, opp: Glicko, score: number): Glicko {
  const mu = (me.r - 1500) / SCALE;
  const phi = me.rd / SCALE;
  const muJ = (opp.r - 1500) / SCALE;
  const phiJ = opp.rd / SCALE;
  const g = 1 / Math.sqrt(1 + (3 * phiJ * phiJ) / (Math.PI * Math.PI));
  const e = 1 / (1 + Math.exp(-g * (mu - muJ)));
  const v = 1 / (g * g * e * (1 - e));
  const delta = v * g * (score - e);
  // New volatility (Illinois algorithm)
  const a = Math.log(me.vol * me.vol);
  const f = (x: number) =>
    (Math.exp(x) * (delta * delta - phi * phi - v - Math.exp(x))) / (2 * Math.pow(phi * phi + v + Math.exp(x), 2)) - (x - a) / (TAU * TAU);
  let A = a;
  let B: number;
  if (delta * delta > phi * phi + v) B = Math.log(delta * delta - phi * phi - v);
  else {
    let k = 1;
    while (f(a - k * TAU) < 0) k++;
    B = a - k * TAU;
  }
  let fA = f(A);
  let fB = f(B);
  for (let i = 0; i < 100 && Math.abs(B - A) > 1e-6; i++) {
    const C = A + ((A - B) * fA) / (fB - fA);
    const fC = f(C);
    if (fC * fB <= 0) {
      A = B;
      fA = fB;
    } else fA /= 2;
    B = C;
    fB = fC;
  }
  const vol = Math.exp(A / 2);
  const phiStar = Math.sqrt(phi * phi + vol * vol);
  const phiNew = 1 / Math.sqrt(1 / (phiStar * phiStar) + 1 / v);
  const muNew = mu + phiNew * phiNew * g * (score - e);
  return { r: muNew * SCALE + 1500, rd: Math.max(45, Math.min(350, phiNew * SCALE)), vol };
}

export interface RatingsApi {
  get: (userId: string, category: RatingCategory) => Glicko & { games: number };
  /** Both sides after a rated game; returns the new ratings (rounded) */
  record: (white: string, black: string, category: RatingCategory, result: "white" | "black" | "draw") => { white: number; black: number };
}

export function registerRatingRoutes(app: FastifyInstance, { accounts }: { accounts: AccountsApi }): RatingsApi {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`CREATE TABLE IF NOT EXISTS user_ratings (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    r REAL NOT NULL,
    rd REAL NOT NULL,
    vol REAL NOT NULL,
    games INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, category)
  )`);
  const q = {
    get: db.prepare("SELECT r, rd, vol, games FROM user_ratings WHERE user_id = ? AND category = ?"),
    put: db.prepare(
      `INSERT INTO user_ratings (user_id, category, r, rd, vol, games, updated_at) VALUES (?, ?, ?, ?, ?, 1, ?)
       ON CONFLICT(user_id, category) DO UPDATE SET r = excluded.r, rd = excluded.rd, vol = excluded.vol, games = games + 1, updated_at = excluded.updated_at`,
    ),
    top: db.prepare(
      `SELECT u.id, u.name, u.title, u.avatar, u.color, r.r, r.games FROM user_ratings r JOIN users u ON u.id = r.user_id
       WHERE r.category = ? AND r.games >= 5 ORDER BY r.r DESC LIMIT 100`,
    ),
    rankOf: db.prepare("SELECT COUNT(*) AS n FROM user_ratings WHERE category = ? AND games >= 5 AND r > ?"),
  };

  const get = (userId: string, category: RatingCategory) => {
    const row = q.get.get(userId, category) as { r: number; rd: number; vol: number; games: number } | undefined;
    if (!row) return { ...START, games: 0 };
    // Uncertainty grows back slowly while a player does not play (about +1 per day)
    return row;
  };

  const record: RatingsApi["record"] = (white, black, category, result) => {
    const w = get(white, category);
    const b = get(black, category);
    const sw = result === "white" ? 1 : result === "draw" ? 0.5 : 0;
    const nw = glickoUpdate(w, b, sw);
    const nb = glickoUpdate(b, w, 1 - sw);
    const now = Date.now();
    q.put.run(white, category, nw.r, nw.rd, nw.vol, now);
    q.put.run(black, category, nb.r, nb.rd, nb.vol, now);
    return { white: Math.round(nw.r), black: Math.round(nb.r) };
  };

  const isCategory = (c: unknown): c is RatingCategory => CATEGORIES.includes(c as RatingCategory);
  const entry = (row: { id: string; name: string; title: string | null; avatar: string; color: string; r: number; games: number }, rank: number): LeaderboardEntry => {
    const photo = accounts.userOf(row.id)?.photo;
    return {
      rank,
      name: row.name,
      ...(row.title ? { title: row.title } : {}),
      avatar: row.avatar,
      color: row.color,
      ...(photo ? { photo } : {}),
      rating: Math.round(row.r),
      games: row.games,
    };
  };

  app.get("/api/me/ratings", { preHandler: requireUser }, async (request): Promise<PlayerRating[]> => {
    const me = userIdOf(request);
    return CATEGORIES.map((category) => {
      const r = get(me, category);
      return { category, rating: Math.round(r.r), rd: Math.round(r.rd), games: r.games, provisional: r.games < 10 || r.rd > 110 };
    });
  });

  app.get<{ Querystring: { category?: string } }>("/api/ratings/leaderboard", async (request, reply): Promise<LeaderboardResponse | void> => {
    const category = request.query.category ?? "blitz";
    if (!isCategory(category)) return void reply.code(400).send({ error: "Catégorie inconnue." });
    const rows = q.top.all(category) as Array<{ id: string; name: string; title: string | null; avatar: string; color: string; r: number; games: number }>;
    const entries = rows.map((row, i) => entry(row, i + 1));
    const me = accounts.userIdOfToken(request.headers.authorization?.replace(/^Bearer /, ""));
    let mine: LeaderboardEntry | undefined;
    if (me) {
      const i = rows.findIndex((r) => r.id === me);
      if (i >= 0) mine = entries[i];
      else {
        const r = get(me, category);
        const u = accounts.userOf(me);
        if (r.games >= 5 && u) {
          const above = (q.rankOf.get(category, r.r) as { n: number }).n;
          mine = entry({ id: me, name: u.name, title: u.title ?? null, avatar: u.avatar, color: u.color, r: r.r, games: r.games }, above + 1);
        }
      }
    }
    return { category, entries, ...(mine ? { me: mine } : {}) };
  });

  return { get, record };
}
