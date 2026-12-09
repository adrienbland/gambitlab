import { createHash } from "node:crypto";
import fs from "node:fs";
import zlib from "node:zlib";
import type Database from "better-sqlite3";
import type { FastifyInstance } from "fastify";
import type {
  DailyBoardEntry,
  DailyPuzzles,
  PuzzleData,
  PuzzleMode,
  PuzzleResultResponse,
  PuzzleStats,
  PuzzleTheme,
} from "@gambitlab/protocol";
import type { AccountsApi } from "./accounts.js";

/** French names of the Lichess puzzle themes we show (the others stay hidden filters) */
export const THEME_FR: Record<string, string> = {
  mateIn1: "Mat en 1",
  mateIn2: "Mat en 2",
  mateIn3: "Mat en 3",
  mateIn4: "Mat en 4",
  mate: "Mat",
  fork: "Fourchette",
  pin: "Clouage",
  skewer: "Enfilade",
  discoveredAttack: "Attaque à la découverte",
  discoveredCheck: "Échec à la découverte",
  doubleCheck: "Échec double",
  sacrifice: "Sacrifice",
  hangingPiece: "Pièce en prise",
  trappedPiece: "Pièce piégée",
  deflection: "Déviation",
  attraction: "Attraction",
  clearance: "Dégagement",
  interference: "Interception",
  intermezzo: "Coup intermédiaire",
  capturingDefender: "Éliminer le défenseur",
  xRayAttack: "Rayon X",
  quietMove: "Coup tranquille",
  defensiveMove: "Coup de défense",
  zugzwang: "Zugzwang",
  advancedPawn: "Pion avancé",
  promotion: "Promotion",
  underPromotion: "Sous-promotion",
  enPassant: "Prise en passant",
  castling: "Roque",
  exposedKing: "Roi exposé",
  kingsideAttack: "Attaque à l'aile roi",
  queensideAttack: "Attaque à l'aile dame",
  attackingF2F7: "Attaque sur f2 / f7",
  backRankMate: "Mat du couloir",
  smotheredMate: "Mat à l'étouffée",
  anastasiaMate: "Mat d'Anastasie",
  arabianMate: "Mat arabe",
  bodenMate: "Mat de Boden",
  opening: "Ouverture",
  middlegame: "Milieu de partie",
  endgame: "Finale",
  pawnEndgame: "Finale de pions",
  rookEndgame: "Finale de tours",
  bishopEndgame: "Finale de fous",
  knightEndgame: "Finale de cavaliers",
  queenEndgame: "Finale de dames",
  queenRookEndgame: "Finale dame et tour",
};

/** Difficulty of the 5 daily puzzles, easiest first */
const DAILY_BANDS = [700, 1000, 1300, 1600, 1900];
const START_RATING = 1000;

/** Paris date of a timestamp, YYYY-MM-DD */
export function parisDate(at = Date.now()): string {
  return new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}
export function previousDay(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
/** Stable pseudo-random number in [0, 1) from a text */
function seeded(text: string): number {
  return createHash("sha256").update(text).digest().readUInt32BE(0) / 2 ** 32;
}

/**
 * The 5 daily puzzles of a date: one per difficulty band, drawn from the date so everyone gets
 * the same; a puzzle chosen in the admin for that date and slot wins, a disabled one is skipped.
 */
export function dailyPick(db: Database.Database, date: string): PuzzleData[] {
  const band = db.prepare("SELECT id FROM puzzles WHERE rating BETWEEN ? AND ? AND id NOT IN (SELECT id FROM puzzle_disabled) ORDER BY id");
  const byId = db.prepare("SELECT id, fen, moves, rating, themes, opening FROM puzzles WHERE id = ?");
  const chosen = db.prepare("SELECT puzzle_id FROM puzzle_daily_override WHERE date = ? AND idx = ?");
  return DAILY_BANDS.map((target, i) => {
    const own = chosen.get(date, i) as { puzzle_id: string } | undefined;
    const row = own ? (byId.get(own.puzzle_id) as Row | undefined) : undefined;
    if (row) return toData(row);
    const ids = band.all(target - 50, target + 49) as { id: string }[];
    const pick = ids[Math.floor(seeded(`${date}:${i}`) * ids.length)]!;
    return toData(byId.get(pick.id) as Row);
  });
}
export { DAILY_BANDS };

interface Row {
  id: string;
  fen: string;
  moves: string;
  rating: number;
  themes: string;
  opening: string;
}
const toData = (r: Row): PuzzleData => ({
  id: r.id,
  fen: r.fen,
  moves: r.moves.split(" "),
  rating: r.rating,
  themes: r.themes.split(" ").filter(Boolean),
  ...(r.opening ? { opening: r.opening } : {}),
});

export function registerPuzzleRoutes(app: FastifyInstance, { accounts, contentFile }: { accounts: AccountsApi; contentFile: string }): void {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`
    CREATE TABLE IF NOT EXISTS puzzles (
      id TEXT PRIMARY KEY, fen TEXT NOT NULL, moves TEXT NOT NULL, rating INTEGER NOT NULL,
      popularity INTEGER NOT NULL, themes TEXT NOT NULL, opening TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS puzzles_rating ON puzzles (rating);
    CREATE TABLE IF NOT EXISTS puzzle_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    -- Admin hub: puzzles taken out (wrong or ugly), and daily puzzles chosen by hand
    CREATE TABLE IF NOT EXISTS puzzle_disabled (id TEXT PRIMARY KEY, at INTEGER NOT NULL, reason TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS puzzle_daily_override (date TEXT NOT NULL, idx INTEGER NOT NULL, puzzle_id TEXT NOT NULL, PRIMARY KEY (date, idx));
    CREATE TABLE IF NOT EXISTS user_puzzle_stats (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      rating REAL NOT NULL, games INTEGER NOT NULL DEFAULT 0, solved INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0,
      daily_streak INTEGER NOT NULL DEFAULT 0, daily_best INTEGER NOT NULL DEFAULT 0, last_daily TEXT,
      storm_best INTEGER NOT NULL DEFAULT 0, survival_best INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS user_puzzle_attempts (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      puzzle_id TEXT NOT NULL, at INTEGER NOT NULL, success INTEGER NOT NULL, mode TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS user_puzzle_attempts_user ON user_puzzle_attempts (user_id, at);
    CREATE TABLE IF NOT EXISTS user_daily_puzzles (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      date TEXT NOT NULL, idx INTEGER NOT NULL, success INTEGER NOT NULL,
      PRIMARY KEY (user_id, date, idx)
    );
  `);

  // ---------------------------------------------------------------- Load the shipped selection
  const version = fs.existsSync(contentFile) ? `${contentFile.split("/").pop()}:${fs.statSync(contentFile).size}` : null;
  const loaded = (db.prepare("SELECT value FROM puzzle_meta WHERE key = 'version'").get() as { value: string } | undefined)?.value;
  if (version && loaded !== version) {
    const lines = zlib.gunzipSync(fs.readFileSync(contentFile)).toString("utf8").split("\n");
    const insert = db.prepare("INSERT OR REPLACE INTO puzzles (id, fen, moves, rating, popularity, themes, opening) VALUES (?, ?, ?, ?, ?, ?, ?)");
    db.transaction(() => {
      db.exec("DELETE FROM puzzles");
      for (const line of lines.slice(1)) {
        const [id, fen, moves, rating, popularity, , themes, opening] = line.split("\t");
        if (!id || !fen || !moves) continue;
        insert.run(id, fen, moves, Number(rating), Number(popularity), themes ?? "", opening ?? "");
      }
      db.prepare("INSERT OR REPLACE INTO puzzle_meta (key, value) VALUES ('version', ?)").run(version);
    })();
    app.log.info({ puzzles: lines.length - 1 }, "puzzles loaded");
  }

  const q = {
    byId: db.prepare("SELECT id, fen, moves, rating, themes, opening FROM puzzles WHERE id = ?"),
    near: db.prepare(
      `SELECT id, fen, moves, rating, themes, opening FROM puzzles
       WHERE rating BETWEEN ? AND ? AND (? = '' OR (' ' || themes || ' ') LIKE ('% ' || ? || ' %'))
       AND id NOT IN (SELECT puzzle_id FROM user_puzzle_attempts WHERE user_id = ? AND at > ?)
       AND id NOT IN (SELECT id FROM puzzle_disabled)
       ORDER BY random() LIMIT ?`,
    ),
    band: db.prepare("SELECT id FROM puzzles WHERE rating BETWEEN ? AND ? ORDER BY id"),
    stats: db.prepare("SELECT * FROM user_puzzle_stats WHERE user_id = ?"),
    newStats: db.prepare("INSERT OR IGNORE INTO user_puzzle_stats (user_id, rating) VALUES (?, ?)"),
    attempt: db.prepare("INSERT INTO user_puzzle_attempts (user_id, puzzle_id, at, success, mode) VALUES (?, ?, ?, ?, ?)"),
    dailyDone: db.prepare("SELECT idx, success FROM user_daily_puzzles WHERE user_id = ? AND date = ?"),
    dailySet: db.prepare("INSERT OR IGNORE INTO user_daily_puzzles (user_id, date, idx, success) VALUES (?, ?, ?, ?)"),
    themeCounts: db.prepare("SELECT themes FROM puzzles"),
  };

  type StatsRow = {
    rating: number; games: number; solved: number; failed: number;
    daily_streak: number; daily_best: number; last_daily: string | null; storm_best: number; survival_best: number;
  };
  const statsOf = (userId: string): PuzzleStats => {
    q.newStats.run(userId, START_RATING);
    const s = q.stats.get(userId) as StatsRow;
    // A streak ends when a day was missed
    const today = parisDate();
    const alive = s.last_daily === today || s.last_daily === previousDay(today);
    return {
      rating: Math.round(s.rating),
      games: s.games,
      solved: s.solved,
      failed: s.failed,
      dailyStreak: alive ? s.daily_streak : 0,
      dailyBest: s.daily_best,
      lastDaily: s.last_daily,
      stormBest: s.storm_best,
      survivalBest: s.survival_best,
    };
  };

  /** Today's 5 puzzles: the same for everyone, picked from the date (or chosen in the admin) */
  const dailyCache = new Map<string, { at: number; list: PuzzleData[] }>();
  const dailyOf = (date: string): PuzzleData[] => {
    const hit = dailyCache.get(date);
    // Short cache: a puzzle chosen or taken out in the admin shows within a minute
    if (hit && Date.now() - hit.at < 60_000) return hit.list;
    const list = dailyPick(db, date);
    dailyCache.clear();
    dailyCache.set(date, { at: Date.now(), list });
    return list;
  };

  const themes: PuzzleTheme[] = (() => {
    const counts = new Map<string, number>();
    for (const r of q.themeCounts.all() as { themes: string }[]) for (const t of r.themes.split(" ")) counts.set(t, (counts.get(t) ?? 0) + 1);
    return Object.entries(THEME_FR)
      .map(([id, label]) => ({ id, label, count: counts.get(id) ?? 0 }))
      .filter((t) => t.count >= 20);
  })();

  // ---------------------------------------------------------------- Routes (account required)
  app.get("/api/puzzles/me", { preHandler: requireUser }, async (request) => statsOf(userIdOf(request)));

  app.get("/api/puzzles/themes", { preHandler: requireUser }, async () => themes);

  app.get("/api/puzzles/daily", { preHandler: requireUser }, async (request): Promise<DailyPuzzles> => {
    const me = userIdOf(request);
    const date = parisDate();
    const done: Array<boolean | null> = DAILY_BANDS.map(() => null);
    for (const r of q.dailyDone.all(me, date) as { idx: number; success: number }[]) done[r.idx] = r.success === 1;
    return { date, puzzles: dailyOf(date), done };
  });

  app.get<{ Querystring: { theme?: string; rating?: string } }>(
    "/api/puzzles/next",
    { preHandler: requireUser, config: { rateLimit: { max: 240, timeWindow: "1 minute" } } },
    async (request, reply) => {
      const me = userIdOf(request);
      const theme = typeof request.query.theme === "string" && THEME_FR[request.query.theme] ? request.query.theme : "";
      const asked = Number(request.query.rating);
      const target = Number.isFinite(asked) && asked >= 400 && asked <= 3000 ? asked : statsOf(me).rating;
      const since = Date.now() - 30 * 86_400_000;
      for (const spread of [100, 250, 500, 3000]) {
        const row = q.near.get(target - spread, target + spread, theme, theme, me, since, 1) as Row | undefined;
        if (row) return toData(row);
      }
      return reply.status(404).send({ error: "Plus aucun problème de ce thème pour l'instant." });
    },
  );

  app.get<{ Querystring: { mode?: string } }>("/api/puzzles/series", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const start = Math.max(400, statsOf(me).rating - 500);
    // 60 puzzles of growing difficulty, about 25 points apart
    const out: PuzzleData[] = [];
    for (let i = 0; i < 60; i++) {
      const target = start + i * 25;
      const row = q.near.get(target - 40, target + 40, "", "", me, 0, 1) as Row | undefined;
      if (row && !out.some((p) => p.id === row.id)) out.push(toData(row));
    }
    return out;
  });

  app.post<{ Params: { id: string }; Body: { mode?: unknown; success?: unknown; hint?: unknown; dailyIndex?: unknown } }>(
    "/api/puzzles/:id/result",
    { preHandler: requireUser, config: { rateLimit: { max: 240, timeWindow: "1 minute" } } },
    async (request, reply): Promise<PuzzleResultResponse | { error: string }> => {
      const me = userIdOf(request);
      const row = q.byId.get(request.params.id) as Row | undefined;
      const { mode, success, hint, dailyIndex } = request.body ?? {};
      const modes: PuzzleMode[] = ["daily", "rated", "theme", "storm", "survival"];
      if (!row || typeof success !== "boolean" || !modes.includes(mode as PuzzleMode)) return reply.status(400).send({ error: "Résultat invalide." });
      const ok = success && hint !== true;
      const before = statsOf(me);
      q.attempt.run(me, row.id, Date.now(), ok ? 1 : 0, mode);
      let ratingChange: number | undefined;
      db.transaction(() => {
        if (mode === "rated" || mode === "theme") {
          const s = q.stats.get(me) as StatsRow;
          // Provisional: the first puzzles move a lot so a strong player leaves 1 000 quickly
          const k = s.games < 5 ? 150 : s.games < 15 ? 80 : s.games < 30 ? 40 : 20;
          const expected = 1 / (1 + 10 ** ((row.rating - s.rating) / 400));
          const next = Math.max(400, s.rating + k * ((ok ? 1 : 0) - expected));
          ratingChange = Math.round(next) - Math.round(s.rating);
          db.prepare("UPDATE user_puzzle_stats SET rating = ?, games = games + 1 WHERE user_id = ?").run(next, me);
        }
        db.prepare(`UPDATE user_puzzle_stats SET ${ok ? "solved = solved + 1" : "failed = failed + 1"} WHERE user_id = ?`).run(me);
        if (mode === "daily" && typeof dailyIndex === "number") {
          const date = parisDate();
          const daily = dailyOf(date);
          if (dailyIndex >= 0 && dailyIndex < daily.length && daily[dailyIndex]!.id === row.id) {
            q.dailySet.run(me, date, dailyIndex, ok ? 1 : 0);
            const doneCount = (q.dailyDone.all(me, date) as unknown[]).length;
            // The whole set played today: the streak goes on (or starts again)
            if (doneCount === daily.length && before.lastDaily !== date) {
              const streak = before.lastDaily === previousDay(date) ? before.dailyStreak + 1 : 1;
              db.prepare("UPDATE user_puzzle_stats SET daily_streak = ?, daily_best = MAX(daily_best, ?), last_daily = ? WHERE user_id = ?").run(
                streak,
                streak,
                date,
                me,
              );
            }
          }
        }
      })();
      return { stats: statsOf(me), ...(ratingChange !== undefined ? { ratingChange } : {}) };
    },
  );

  app.post<{ Body: { mode?: unknown; score?: unknown } }>("/api/puzzles/series/result", { preHandler: requireUser }, async (request, reply) => {
    const me = userIdOf(request);
    const { mode, score } = request.body ?? {};
    if ((mode !== "storm" && mode !== "survival") || typeof score !== "number" || !Number.isInteger(score) || score < 0 || score > 500) {
      return reply.status(400).send({ error: "Score invalide." });
    }
    statsOf(me);
    const col = mode === "storm" ? "storm_best" : "survival_best";
    db.prepare(`UPDATE user_puzzle_stats SET ${col} = MAX(${col}, ?) WHERE user_id = ?`).run(score, me);
    return statsOf(me);
  });

  app.get("/api/puzzles/daily/friends", { preHandler: requireUser }, async (request): Promise<DailyBoardEntry[]> => {
    const me = userIdOf(request);
    const date = parisDate();
    const ids = [
      me,
      ...(db
        .prepare("SELECT CASE WHEN a = ? THEN b ELSE a END AS id FROM friendships WHERE (a = ? OR b = ?) AND status = 'accepted'")
        .all(me, me, me) as { id: string }[]).map((r) => r.id),
    ];
    const person = db.prepare("SELECT name, avatar, color FROM users WHERE id = ?");
    return ids
      .map((id) => {
        const p = person.get(id) as { name: string; avatar: string; color: string } | undefined;
        if (!p) return null;
        const rows = q.dailyDone.all(id, date) as { success: number }[];
        const s = q.stats.get(id) as StatsRow | undefined;
        const alive = s && (s.last_daily === date || s.last_daily === previousDay(date));
        const entry: DailyBoardEntry = {
          name: p.name,
          avatar: p.avatar ?? "knight",
          color: p.color ?? "slate",
          solved: rows.filter((r) => r.success === 1).length,
          done: rows.length,
          streak: alive ? s!.daily_streak : 0,
          ...(id === me ? { me: true } : {}),
        };
        return entry;
      })
      .filter((e): e is DailyBoardEntry => e !== null)
      .sort((a, b) => b.solved - a.solved || b.streak - a.streak);
  });
}
