import { createHash, randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import {
  ARENA_MAX_GAMES,
  ArenaRequestSchema,
  DEFAULT_BRAIN,
  MadeBotInputSchema,
  MAX_BOTS,
  type ArenaGame,
  type ArenaPlayer,
  type ArenaRequest,
  type BotMoveResponse,
  type BotRun,
  type BotsState,
  type BotVersion,
  type LessonReport,
  type LessonSource,
  type MadeBot,
  type MadeBotInput,
} from "@gambitlab/protocol";
import { addToBook, GameTree, learn, markOf, phaseOf, repertoireBook, variantOfPgn, type AnalyzeFn, type BotBook, type BrainMove, type Lesson } from "@gambitlab/chess-core";
import type { AccountsApi } from "./accounts.js";
import { fighterMove, look, playGame, type Fighter } from "./bot-play.js";
import type { MaiaApi } from "./maia.js";
import { fetchChessComProfileAndGames } from "./review-scanner.js";

/**
 * Bots made by the players: their file (look, sliders, openings), their lessons (they learn from
 * games, see bot-brain.ts) and their tournaments. Lessons and tournaments are long: they wait in
 * one queue, kept in the database, so that an update of the server only delays them.
 */

const MAX_GAMES = 300; // in one lesson
const MAX_POSITIONS = 6000;
const MAX_VERSIONS = 30;
const MAX_BOOK = 600;
const RUNS_KEPT = 30;
const RUNS_A_DAY = 40;
/** The first moves come from the book: nothing to learn there but the opening itself */
const BOOK_PLIES = 16;
const SKIP_PLIES = 6;
const PARIS_HOUR = new Intl.DateTimeFormat("fr-FR", { hour: "numeric", hourCycle: "h23", timeZone: "Europe/Paris" });

interface BotRow {
  id: string;
  user_id: string;
  data: string;
  book: string;
  seen: string;
  version: number;
  rating: number;
  wins: number;
  draws: number;
  losses: number;
  learned: number;
  created_at: number;
  updated_at: number;
}
interface RunRow {
  id: string;
  user_id: string;
  bot_id: string | null;
  kind: BotRun["kind"];
  status: BotRun["status"];
  input: string;
  result: string;
  error: string | null;
  at: number;
}
interface LessonInput {
  games: Array<{ pgn: string; side: "white" | "black" }>;
  /** Keep the level the player chose: learn the taste only */
  keepLevel: boolean;
}
type GameToLearn = LessonInput["games"][number];

export interface BotsApi {
  /** The move of a made bot, for whoever may play it; null when there is no such bot for them */
  move: (userId: string | null, id: string, fen: string, movesSan: string[]) => Promise<BotMoveResponse> | null;
}

/** Several games in one text: a new one starts at each block of headers */
export function gamesOfText(text: string, player: string): GameToLearn[] {
  const name = player.trim().toLowerCase();
  const out: GameToLearn[] = [];
  for (const pgn of text.split(/\n(?=\[Event )/).map((s) => s.trim()).filter(Boolean)) {
    const head = (k: string) => new RegExp(`\\[${k} "([^"]*)"\\]`).exec(pgn)?.[1]?.toLowerCase() ?? "";
    const result = head("Result") || /(1-0|0-1)\s*$/.exec(pgn)?.[1] || "";
    if (name === "white" || name === "black") out.push({ pgn, side: name });
    else if (name === "winner") {
      if (result === "1-0" || result === "0-1") out.push({ pgn, side: result === "1-0" ? "white" : "black" });
    } else if (name && head("White").includes(name)) out.push({ pgn, side: "white" });
    else if (name && head("Black").includes(name)) out.push({ pgn, side: "black" });
  }
  return out;
}

/** The moves of a standard game, from the usual position; empty otherwise */
export function lineOf(pgn: string): GameTree | null {
  if (variantOfPgn(pgn) !== "standard" || /\[Variant "(?!Standard)/i.test(pgn) || /\[FEN "/.test(pgn)) return null;
  const t = new GameTree();
  try {
    return t.loadPgnMoves(pgn) >= 8 ? t : null;
  } catch {
    return null;
  }
}
/** Between two pieces of a long work: the server has players to answer */
const breathe = () => new Promise<void>((ok) => setImmediate(ok));
const fingerprint = (t: GameTree, side: string) =>
  createHash("sha1").update(`${side}:${t.getMainlineNodes().map((n) => n.uci).join(" ")}`).digest("base64url").slice(0, 12);

/** The most played positions only, so that a book never grows without end */
function trimBook(book: BotBook): BotBook {
  const all = Object.entries(book);
  if (all.length <= MAX_BOOK) return book;
  const weight = (m: Record<string, number>) => Object.values(m).reduce((a, b) => a + b, 0);
  return Object.fromEntries(all.sort((a, b) => weight(b[1]) - weight(a[1])).slice(0, MAX_BOOK));
}

export function registerBotRoutes(
  app: FastifyInstance,
  { accounts, areFriends, friendsOf, analyze, workers, maia }: {
    accounts: AccountsApi;
    areFriends: (a: string, b: string) => boolean;
    friendsOf: (id: string) => string[];
    /** For a game being played: the player waits */
    analyze: AnalyzeFn;
    /** For lessons and tournaments: engines of their own, never those of the players */
    workers: AnalyzeFn[];
    maia: MaiaApi;
  },
): BotsApi {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`
    CREATE TABLE IF NOT EXISTS bots (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      data TEXT NOT NULL, book TEXT NOT NULL DEFAULT '{}', seen TEXT NOT NULL DEFAULT '[]',
      version INTEGER NOT NULL DEFAULT 1, rating REAL NOT NULL,
      wins INTEGER NOT NULL DEFAULT 0, draws INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0,
      learned INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS bots_user ON bots(user_id);
    CREATE TABLE IF NOT EXISTS bot_versions (
      bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE, n INTEGER NOT NULL, at INTEGER NOT NULL,
      elo INTEGER NOT NULL, brain TEXT NOT NULL, book TEXT NOT NULL, seen TEXT NOT NULL, learned INTEGER NOT NULL, report TEXT, PRIMARY KEY (bot_id, n)
    );
    CREATE TABLE IF NOT EXISTS bot_runs (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      bot_id TEXT REFERENCES bots(id) ON DELETE CASCADE,
      kind TEXT NOT NULL, status TEXT NOT NULL, input TEXT NOT NULL, result TEXT NOT NULL DEFAULT '{}', error TEXT, at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS bot_runs_user ON bot_runs(user_id, at);
    -- Stopped halfway by an update of the server: start again
    UPDATE bot_runs SET status = 'waiting', result = '{}' WHERE status = 'running';
  `);
  const q = {
    get: db.prepare("SELECT * FROM bots WHERE id = ?"),
    of: db.prepare("SELECT * FROM bots WHERE user_id = ? ORDER BY created_at"),
    count: db.prepare("SELECT COUNT(*) FROM bots WHERE user_id = ?").pluck(),
    add: db.prepare("INSERT INTO bots (id, user_id, data, book, seen, rating, learned, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"),
    save: db.prepare("UPDATE bots SET data = ?, updated_at = ? WHERE id = ?"),
    drop: db.prepare("DELETE FROM bots WHERE id = ?"),
    taught: db.prepare("UPDATE bots SET data = ?, book = ?, seen = ?, version = ?, learned = ?, updated_at = ? WHERE id = ?"),
    scored: db.prepare("UPDATE bots SET rating = ?, wins = wins + ?, draws = draws + ?, losses = losses + ? WHERE id = ?"),
    versions: db.prepare("SELECT * FROM bot_versions WHERE bot_id = ? ORDER BY n DESC"),
    version: db.prepare("SELECT * FROM bot_versions WHERE bot_id = ? AND n = ?"),
    putVersion: db.prepare(
      `INSERT INTO bot_versions (bot_id, n, at, elo, brain, book, seen, learned, report) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(bot_id, n) DO UPDATE SET elo = excluded.elo, brain = excluded.brain`,
    ),
    trimVersions: db.prepare("DELETE FROM bot_versions WHERE bot_id = ? AND n > 1 AND n <= ?"),
    lastVersion: db.prepare("SELECT MAX(n) FROM bot_versions WHERE bot_id = ?").pluck(),
    run: db.prepare("SELECT * FROM bot_runs WHERE id = ?"),
    runsOf: db.prepare("SELECT * FROM bot_runs WHERE user_id = ? ORDER BY at DESC LIMIT ?"),
    runsToday: db.prepare("SELECT COUNT(*) FROM bot_runs WHERE user_id = ? AND at > ?").pluck(),
    busy: db.prepare("SELECT COUNT(*) FROM bot_runs WHERE user_id = ? AND kind = ? AND status IN ('waiting', 'running')").pluck(),
    next: db.prepare("SELECT * FROM bot_runs WHERE status = 'waiting' ORDER BY at LIMIT 1"),
    addRun: db.prepare("INSERT INTO bot_runs (id, user_id, bot_id, kind, status, input, result, at) VALUES (?, ?, ?, ?, 'waiting', ?, ?, ?)"),
    setRun: db.prepare("UPDATE bot_runs SET status = ?, result = ?, error = ? WHERE id = ?"),
    // The games given for a lesson are not kept once it is over
    clearInput: db.prepare("UPDATE bot_runs SET input = '{}' WHERE id = ?"),
    trimRuns: db.prepare(
      "DELETE FROM bot_runs WHERE user_id = ? AND status NOT IN ('waiting', 'running') AND id NOT IN (SELECT id FROM bot_runs WHERE user_id = ? ORDER BY at DESC LIMIT ?)",
    ),
    auto: db.prepare("SELECT * FROM bots WHERE json_extract(data, '$.autoLearn') = 1"),
    userData: db.prepare("SELECT data FROM user_data WHERE user_id = ?").pluck(),
  };
  const err = (statusCode: number, message: string) => Object.assign(new Error(message), { statusCode });
  const parse = (r: BotRow) => JSON.parse(r.data) as MadeBotInput;

  const mayUse = (me: string, r: BotRow | undefined): r is BotRow => !!r && (r.user_id === me || (parse(r).shared && areFriends(me, r.user_id)));
  const mine = (me: string, id: string): BotRow => {
    const r = q.get.get(id) as BotRow | undefined;
    if (!r || r.user_id !== me) throw err(404, "Ce bot n'existe plus.");
    return r;
  };
  const show = (r: BotRow, me: string): MadeBot => ({
    ...parse(r),
    id: r.id,
    mine: r.user_id === me,
    ...(r.user_id === me ? {} : { owner: accounts.userOf(r.user_id)?.name ?? "" }),
    rating: Math.round(r.rating),
    record: { wins: r.wins, draws: r.draws, losses: r.losses },
    version: r.version,
    learned: r.learned,
    book: Object.keys(JSON.parse(r.book) as BotBook).length,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  });
  const fighterOf = (r: BotRow): Fighter => {
    const d = parse(r);
    return { elo: d.elo, brain: d.brain, books: [JSON.parse(r.book) as BotBook, repertoireBook(d.repertoire)] };
  };

  /* ---------------------------------------------------------------------- The queue */

  /** Progress of the run at work: in memory, the page asks for it every second */
  const live = new Map<string, { progress: number; stop: boolean; result?: Partial<BotRun> }>();
  const showRun = (r: RunRow, full = true): BotRun => {
    const now = live.get(r.id);
    const result = { ...(JSON.parse(r.result) as Partial<BotRun>), ...now?.result };
    if (!full && result.games) result.games = result.games.map((g) => ({ ...g, moves: "" }));
    return {
      id: r.id,
      kind: r.kind,
      status: r.status,
      progress: r.status === "done" ? 1 : (now?.progress ?? 0),
      at: r.at,
      ...(r.error ? { error: r.error } : {}),
      ...(r.bot_id ? { bot: r.bot_id } : {}),
      ...result,
    };
  };

  const enqueue = (user: string, kind: BotRun["kind"], input: LessonInput | ArenaRequest, bot: string | null, result: Partial<BotRun> = {}): BotRun => {
    if ((q.busy.get(user, kind) as number) > 0) throw err(409, kind === "lesson" ? "Une leçon est déjà en cours." : "Un tournoi est déjà en cours.");
    if ((q.runsToday.get(user, Date.now() - 86_400_000) as number) >= RUNS_A_DAY) throw err(429, "Beaucoup de leçons et de tournois aujourd'hui. Reviens demain.");
    const id = randomUUID();
    q.addRun.run(id, user, bot, kind, JSON.stringify(input), JSON.stringify(result), Date.now());
    q.trimRuns.run(user, user, RUNS_KEPT);
    void work();
    return showRun(q.run.get(id) as RunRow);
  };

  let working = false;
  async function work(): Promise<void> {
    if (working) return;
    working = true;
    try {
      for (let r = q.next.get() as RunRow | undefined; r; r = q.next.get() as RunRow | undefined) {
        const state = { progress: 0, stop: false } as { progress: number; stop: boolean; result?: Partial<BotRun> };
        live.set(r.id, state);
        q.setRun.run("running", r.result, null, r.id);
        try {
          const result = r.kind === "lesson" ? await lesson(r, state) : await arena(r, state);
          if (q.run.get(r.id)) q.setRun.run(state.stop ? "stopped" : "done", JSON.stringify(result), null, r.id);
        } catch (e) {
          const known = e instanceof Error && "statusCode" in e;
          if (!known) app.log.error(e, "bot run failed");
          q.setRun.run("failed", JSON.stringify({ ...(JSON.parse(r.result) as object), ...state.result }), known ? (e as Error).message : "Quelque chose a raté. Réessaie.", r.id);
        }
        if (r.kind === "lesson") q.clearInput.run(r.id);
        live.delete(r.id);
      }
    } finally {
      working = false;
    }
  }

  /** Runs `job` on each item, one worker engine each; stops when asked */
  const each = async <T>(items: T[], state: { stop: boolean }, job: (item: T, engine: AnalyzeFn) => Promise<void>) => {
    let i = 0;
    await Promise.all(workers.map(async (engine) => {
      while (i < items.length && !state.stop) await job(items[i++]!, engine);
    }));
  };

  /* ---------------------------------------------------------------------- Lessons */

  async function lesson(r: RunRow, state: { progress: number; stop: boolean }): Promise<Partial<BotRun>> {
    const input = JSON.parse(r.input) as LessonInput;
    const row = q.get.get(r.bot_id) as BotRow | undefined;
    if (!row) return {};
    const seen = new Set(JSON.parse(row.seen) as string[]);
    const fresh = [];
    for (const g of input.games) {
      await breathe();
      const tree = lineOf(g.pgn);
      if (!tree) continue;
      const id = fingerprint(tree, g.side);
      if (seen.has(id)) continue;
      seen.add(id);
      fresh.push({ line: tree.getMainlineNodes(), first: tree.root.fen, side: g.side, id, lessons: [] as Lesson[] });
      if (fresh.length >= MAX_GAMES) break;
    }
    if (!fresh.length) throw err(400, "Rien de nouveau : il connaît déjà ces parties, ou elles ne sont pas lisibles.");

    const start = parse(row);
    // The Maia network closest to these players: the one that finds their moves the least surprising
    const spots = fresh.flatMap((g) => {
      let fen = g.first;
      return g.line.flatMap((n) => {
        const before = fen;
        fen = n.fen;
        return n.ply > SKIP_PLIES && (before.split(" ")[1] === "w") === (g.side === "white") ? [{ g, fen: before, uci: n.uci! }] : [];
      });
    });
    if (spots.length < 20) throw err(400, "Pas assez de coups pour apprendre : il faut au moins une ou deux vraies parties.");
    const step = Math.max(1, spots.length / MAX_POSITIONS);
    const kept = spots.filter((_, i) => Math.floor(i / step) !== Math.floor((i - 1) / step));
    let net = start.brain.net ?? maia.levelOf(start.elo);
    if (maia.available() && !input.keepLevel) {
      const sample = kept.filter((_, i) => i % Math.max(1, Math.floor(kept.length / 150)) === 0);
      let best = -Infinity;
      for (const level of [1100, 1300, 1500, 1700, 1900]) {
        let fit = 0;
        for (const s of sample) fit += Math.log(Math.max(0.001, (await maia.chances(s.fen, level))?.get(s.uci) ?? 0.001));
        if (fit > best) [best, net] = [fit, level];
      }
    }
    const brain = { ...start.brain, net };

    let done = 0;
    await each(kept, state, async (s, engine) => {
      const { moves } = await look(engine, maia, s.fen, brain, start.elo);
      const played = moves.findIndex((m) => m.uci === s.uci || m.alias === s.uci);
      if (played >= 0 && moves.length > 1) s.g.lessons.push({ phase: phaseOf(s.fen), moves, played });
      state.progress = (++done / kept.length) * 0.95;
    });
    if (state.stop) return {};

    // One game in five is kept aside for the exam, then everything is learned
    const exam = fresh.length >= 10 ? fresh.filter((_, i) => i % 5 === 2).flatMap((g) => g.lessons) : [];
    const all = fresh.flatMap((g) => g.lessons);
    const before = markOf(brain, start.elo, exam.length ? exam : all);
    const tried = exam.length ? await learn(brain, start.elo, fresh.filter((_, i) => i % 5 !== 2).flatMap((g) => g.lessons), { pause: breathe }) : null;
    const taught = await learn(brain, start.elo, all, { pause: breathe });
    const after = tried ? markOf(tried.brain, tried.elo, exam) : markOf(taught.brain, taught.elo, all);
    const elo = input.keepLevel ? start.elo : taught.elo;
    const next = { ...taught.brain, ...(input.keepLevel ? { phases: start.brain.phases } : {}) };

    const report: LessonReport = {
      games: fresh.length,
      positions: all.length,
      exam: exam.length,
      guessed: [before.guessed, after.guessed],
      likely: [Math.exp(before.fit), Math.exp(after.fit)],
      elo: [start.elo, elo],
    };
    // Changed meanwhile (name, look): only the brain and the level come from the lesson
    const now = q.get.get(row.id) as BotRow | undefined;
    if (!now) return {};
    const book = JSON.parse(now.book) as BotBook;
    for (const g of fresh) addToBook(book, g.line.map((n) => n.san!), g.side, 1, BOOK_PLIES);
    const data: MadeBotInput = { ...parse(now), elo, brain: next };
    const n = (q.lastVersion.get(row.id) as number) + 1;
    const books = JSON.stringify(trimBook(book));
    const known = JSON.stringify([...seen].slice(-3000));
    const learned = now.learned + fresh.length;
    db.transaction(() => {
      q.taught.run(JSON.stringify(data), books, known, n, learned, Date.now(), row.id);
      q.putVersion.run(row.id, n, Date.now(), elo, JSON.stringify(next), books, known, learned, JSON.stringify(report));
      q.trimVersions.run(row.id, n - MAX_VERSIONS);
    })();
    return { report };
  }

  /** The games the lesson will read, from wherever the player takes them */
  async function gamesFrom(source: LessonSource): Promise<GameToLearn[]> {
    if (source?.from === "games" && Array.isArray(source.games))
      return source.games.filter((g) => typeof g?.pgn === "string" && g.pgn.length < 40_000 && (g.side === "white" || g.side === "black")).slice(0, MAX_GAMES * 2);
    if (source?.from === "pgn" && typeof source.text === "string") return gamesOfText(source.text, String(source.player ?? "")).slice(0, MAX_GAMES * 2);
    if (source?.from === "chesscom" && typeof source.username === "string" && /^[\w-]{2,40}$/.test(source.username.trim())) {
      const name = source.username.trim();
      const p = await fetchChessComProfileAndGames(name, MAX_GAMES).catch((e: unknown) => {
        throw err(400, e instanceof Error ? e.message : "Chess.com ne répond pas.");
      });
      return p.recentGames.flatMap((g) => (g.pgn ? [{ pgn: g.pgn, side: g.playerColor }] : []));
    }
    throw err(400, "D'où viennent les parties ?");
  }

  /** The player's own finished games, from their account save */
  const ownGames = (user: string): GameToLearn[] => {
    try {
      const save = JSON.parse((q.userData.get(user) as string | undefined) ?? "{}") as { games?: Array<{ pgn?: unknown; playerColor?: unknown; inProgress?: unknown }> };
      return (save.games ?? []).flatMap((g) => (typeof g.pgn === "string" && !g.inProgress && (g.playerColor === "white" || g.playerColor === "black") ? [{ pgn: g.pgn, side: g.playerColor }] : []));
    } catch {
      return [];
    }
  };

  // Those who learn by themselves: once a night, when there is something new
  const night = async () => {
    if (Number(PARIS_HOUR.format(new Date()).replace(/\D/g, "")) !== 4) return;
    for (const r of q.auto.all() as BotRow[]) {
      const seen = new Set(JSON.parse(r.seen) as string[]);
      const games: GameToLearn[] = [];
      for (const g of ownGames(r.user_id)) {
        await breathe();
        const t = lineOf(g.pgn);
        if (t && !seen.has(fingerprint(t, g.side))) games.push(g);
      }
      if (games.length < 3) continue;
      try {
        enqueue(r.user_id, "lesson", { games, keepLevel: false }, r.id);
      } catch {
        // already busy: tomorrow
      }
    }
  };
  setInterval(() => void night().catch((e: unknown) => app.log.error(e, "bots: night lessons failed")), 3_600_000).unref();

  /* ---------------------------------------------------------------------- Tournaments */

  async function arena(r: RunRow, state: { progress: number; stop: boolean; result?: Partial<BotRun> }): Promise<Partial<BotRun>> {
    const input = JSON.parse(r.input) as ArenaRequest;
    const { players, games } = JSON.parse(r.result) as { players: ArenaPlayer[]; games: ArenaGame[] };
    const fighters = input.players.map((p): Fighter => {
      if (!("made" in p)) return p;
      const row = q.get.get(p.made) as BotRow | undefined;
      if (!mayUse(r.user_id, row)) throw err(404, "Un des bots n'existe plus.");
      return fighterOf(row);
    });
    const ratings = input.players.map((p) => ("made" in p ? (q.get.get(p.made) as BotRow).rating : p.elo));
    const score = players.map(() => ({ w: 0, d: 0, l: 0 }));
    state.result = { players, games };
    const share = games.map(() => 0);
    await each(games.map((g, i) => ({ g, i })), state, async ({ g, i }, engine) => {
      const played = await playGame(engine, maia, fighters[g.white]!, fighters[g.black]!, (sans) => {
        g.moves = sans.join(" ");
        share[i] = Math.min(0.95, sans.length / 130);
        state.progress = share.reduce((a, b) => a + b, 0) / games.length;
        return state.stop;
      });
      if (!played) return void (g.moves = "");
      g.result = played.result;
      g.reason = played.reason;
      share[i] = 1;
      const white = played.result === "white" ? 1 : played.result === "draw" ? 0.5 : 0;
      const expected = 1 / (1 + 10 ** ((ratings[g.black]! - ratings[g.white]!) / 400));
      const move = 20 * (white - expected);
      // The residents keep their level: they are the ruler the others are measured with
      if (players[g.white]!.made) ratings[g.white]! += move;
      if (players[g.black]!.made) ratings[g.black]! -= move;
      for (const [who, s] of [[g.white, white], [g.black, 1 - white]] as const) score[who]![s === 1 ? "w" : s === 0 ? "l" : "d"]++;
    });
    // Only the bots of whoever launched it: nobody can spoil the record of a friend's bot
    db.transaction(() => {
      players.forEach((p, i) => {
        const row = p.made ? (q.get.get(p.made) as BotRow | undefined) : undefined;
        if (!row || row.user_id !== r.user_id) return;
        p.rating = [Math.round(row.rating), Math.round(ratings[i]!)];
        q.scored.run(ratings[i]!, score[i]!.w, score[i]!.d, score[i]!.l, row.id);
      });
    })();
    return { players, games };
  }

  /** Everyone meets everyone, colours in turn; the games of one pair are spread over the evening */
  const schedule = (n: number, each: number): ArenaGame[] => {
    const out: ArenaGame[] = [];
    for (let k = 0; k < each; k++)
      for (let a = 0; a < n; a++)
        for (let b = a + 1; b < n; b++) {
          const flip = (k + a + b) % 2 === 0;
          out.push({ white: flip ? a : b, black: flip ? b : a, result: null, reason: "", moves: "" });
        }
    return out;
  };

  /* ---------------------------------------------------------------------- Routes */

  const guard = { preHandler: requireUser, config: { rateLimit: { max: 120, timeWindow: "1 minute" } } };
  const input = (body: unknown): MadeBotInput => {
    const p = MadeBotInputSchema.safeParse(body);
    if (!p.success) throw err(400, "Ce bot n'est pas complet : donne-lui au moins un nom de deux lettres.");
    return p.data;
  };
  const add = (me: string, data: MadeBotInput, from?: BotRow): MadeBot => {
    if ((q.count.get(me) as number) >= MAX_BOTS) throw err(409, `Tu as déjà ${MAX_BOTS} bots. Supprimes-en un pour faire de la place.`);
    const id = randomUUID();
    const now = Date.now();
    const book = from?.book ?? "{}";
    db.transaction(() => {
      q.add.run(id, me, JSON.stringify(data), book, from?.seen ?? "[]", data.elo, from?.learned ?? 0, now, now);
      q.putVersion.run(id, 1, now, data.elo, JSON.stringify(data.brain), book, from?.seen ?? "[]", from?.learned ?? 0, null);
    })();
    return show(q.get.get(id) as BotRow, me);
  };

  app.get("/api/bots", guard, async (request): Promise<BotsState> => {
    const me = userIdOf(request);
    return {
      mine: (q.of.all(me) as BotRow[]).map((r) => show(r, me)),
      friends: friendsOf(me).flatMap((f) => (q.of.all(f) as BotRow[]).filter((r) => parse(r).shared).map((r) => show(r, me))),
      runs: (q.runsOf.all(me, RUNS_KEPT) as RunRow[]).map((r) => showRun(r, false)),
    };
  });
  app.post("/api/bots", { ...guard, bodyLimit: 32_768 }, async (request) => add(userIdOf(request), input(request.body)));
  app.put<{ Params: { id: string } }>("/api/bots/:id", { ...guard, bodyLimit: 32_768 }, async (request) => {
    const me = userIdOf(request);
    const r = mine(me, request.params.id);
    const data = input(request.body);
    db.transaction(() => {
      q.save.run(JSON.stringify(data), Date.now(), r.id);
      q.putVersion.run(r.id, r.version, Date.now(), data.elo, JSON.stringify(data.brain), r.book, r.seen, r.learned, null);
    })();
    return show(q.get.get(r.id) as BotRow, me);
  });
  app.delete<{ Params: { id: string } }>("/api/bots/:id", guard, async (request) => {
    q.drop.run(mine(userIdOf(request), request.params.id).id);
    return { ok: true };
  });
  app.post<{ Params: { id: string } }>("/api/bots/:id/copy", guard, async (request) => {
    const me = userIdOf(request);
    const r = mine(me, request.params.id);
    const d = parse(r);
    return add(me, { ...d, name: `${d.name.slice(0, 21)} 2`, autoLearn: false }, r);
  });

  app.get<{ Params: { id: string } }>("/api/bots/:id/versions", guard, async (request): Promise<BotVersion[]> =>
    (q.versions.all(mine(userIdOf(request), request.params.id).id) as Array<{ n: number; at: number; elo: number; brain: string; book: string; report: string | null }>).map((v) => ({
      n: v.n,
      at: v.at,
      elo: v.elo,
      brain: JSON.parse(v.brain) as BotVersion["brain"],
      book: Object.keys(JSON.parse(v.book) as BotBook).length,
      ...(v.report ? { report: JSON.parse(v.report) as LessonReport } : {}),
    })),
  );
  app.post<{ Params: { id: string; n: string } }>("/api/bots/:id/versions/:n", guard, async (request) => {
    const me = userIdOf(request);
    const r = mine(me, request.params.id);
    const v = q.version.get(r.id, Number(request.params.n)) as { n: number; elo: number; brain: string; book: string; seen: string; learned: number } | undefined;
    if (!v) throw err(404, "Cette version n'existe plus.");
    const data = { ...parse(r), elo: v.elo, brain: JSON.parse(v.brain) as MadeBotInput["brain"] };
    // The games learned since are forgotten too: they can be taught again
    q.taught.run(JSON.stringify(data), v.book, v.seen, v.n, v.learned, Date.now(), r.id);
    return show(q.get.get(r.id) as BotRow, me);
  });

  /**
   * What a bot sees in a few positions, before its character has its say: the page works out the
   * chances of each move itself, so that they follow the sliders at once.
   */
  const seenSpots = new Map<string, Promise<BrainMove[]>>();
  app.post<{ Body: { fens?: unknown; elo?: unknown; net?: unknown } }>("/api/bots/look", guard, async (request): Promise<BrainMove[][]> => {
    const { fens, elo, net } = request.body ?? {};
    if (!Array.isArray(fens) || !fens.length || fens.length > 8 || !fens.every((f) => typeof f === "string" && f.length < 100)) throw err(400, "Quelles positions ?");
    const level = Math.max(400, Math.min(3000, Math.round((Number(elo) || 1200) / 200) * 200));
    const maiaNet = typeof net === "number" && net >= 1100 && net <= 1900 ? Math.round(net) : undefined;
    return Promise.all((fens as string[]).map((fen) => {
      const key = `${level}|${maiaNet ?? ""}|${fen}`;
      let spot = seenSpots.get(key);
      if (!spot) {
        spot = look(analyze, maia, fen, { ...DEFAULT_BRAIN, ...(maiaNet ? { net: maiaNet } : {}) }, level).then((l) => l.moves);
        spot.catch(() => seenSpots.delete(key));
        seenSpots.set(key, spot);
        if (seenSpots.size > 400) seenSpots.delete(seenSpots.keys().next().value!);
      }
      return spot;
    }));
  });

  /** The openings it learned in games (those taught by hand are in `repertoire`) */
  app.get<{ Params: { id: string } }>("/api/bots/:id/book", guard, async (request) => JSON.parse(mine(userIdOf(request), request.params.id).book) as BotBook);

  app.post<{ Params: { id: string }; Body: { source?: LessonSource; keepLevel?: unknown } }>(
    "/api/bots/:id/lesson",
    { ...guard, bodyLimit: 6 * 1024 * 1024, config: { rateLimit: { max: 20, timeWindow: "10 minutes" } } },
    async (request) => {
      const me = userIdOf(request);
      const r = mine(me, request.params.id);
      const games = await gamesFrom(request.body?.source as LessonSource);
      if (!games.length) throw err(400, "Aucune partie à apprendre là-dedans.");
      return enqueue(me, "lesson", { games, keepLevel: request.body?.keepLevel === true }, r.id);
    },
  );

  app.post("/api/bots/arena", guard, async (request) => {
    const me = userIdOf(request);
    const p = ArenaRequestSchema.safeParse(request.body);
    if (!p.success) throw err(400, "Choisis de 2 à 8 bots.");
    const games = schedule(p.data.players.length, p.data.games);
    if (games.length > ARENA_MAX_GAMES) throw err(400, `Trop de parties : ${ARENA_MAX_GAMES} au plus.`);
    const players = p.data.players.map((c): ArenaPlayer => {
      if (!("made" in c)) return { name: "", elo: c.elo, playstyle: c.playstyle };
      const r = q.get.get(c.made) as BotRow | undefined;
      if (!mayUse(me, r)) throw err(404, "Un des bots n'existe plus.");
      const d = parse(r);
      return { name: d.name, elo: d.elo, look: d.look, made: r.id };
    });
    return enqueue(me, "arena", p.data, null, { players, games });
  });

  const ownRun = (me: string, id: string): RunRow => {
    const r = q.run.get(id) as RunRow | undefined;
    if (!r || r.user_id !== me) throw err(404, "Introuvable.");
    return r;
  };
  app.get<{ Params: { id: string } }>("/api/bots/runs/:id", { ...guard, config: { rateLimit: { max: 240, timeWindow: "1 minute" } } }, async (request) =>
    showRun(ownRun(userIdOf(request), request.params.id)));
  app.delete<{ Params: { id: string } }>("/api/bots/runs/:id", guard, async (request) => {
    const r = ownRun(userIdOf(request), request.params.id);
    const now = live.get(r.id);
    if (now) now.stop = true;
    else if (r.status === "waiting") q.setRun.run("stopped", r.result, null, r.id);
    return { ok: true };
  });

  accounts.alsoExport.bots = (userId) => (q.of.all(userId) as BotRow[]).map((r) => ({ ...show(r, userId), openings: JSON.parse(r.book) as BotBook }));
  setTimeout(() => void work(), 5000).unref(); // what an update had interrupted

  return {
    move: (userId, id, fen, movesSan) => {
      const r = q.get.get(id) as BotRow | undefined;
      return userId && mayUse(userId, r) ? fighterMove(analyze, maia, fighterOf(r), fen, movesSan) : null;
    },
  };
}
