import { createHash, randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import {
  ARENA_MAX_GAMES,
  ArenaRequestSchema,
  BOT_MIN_PLIES,
  BOT_NATURES,
  BOT_TRAITS,
  eloOfLevel,
  gameXp,
  levelOf,
  MadeBotInputSchema,
  MAX_BOTS,
  type ArenaGame,
  type ArenaPlayer,
  type ArenaRequest,
  type BotDay,
  type BotGameInput,
  type BotInvite,
  type BotLesson,
  type BotMemory,
  type BotMoveResponse,
  type BotRun,
  type BotScore,
  type BotsState,
  type BotTraits,
  type BotTrap,
  type MadeBot,
  type MadeBotInput,
} from "@gambitlab/protocol";
import { addToBook, detectOpening, GameTree, learn, repertoireBook, variantOfPgn, type AnalyzeFn, type BotBook, type Lesson } from "@gambitlab/chess-core";
import type { AccountsApi } from "./accounts.js";
import { fighterMove, look, playGame, type Fighter } from "./bot-play.js";
import type { MaiaApi } from "./maia.js";

/**
 * Bots made by the players. A bot is born at level 1 with a nature, and grows by playing: each game
 * against a person gives it points (levels), the tastes and the openings of its owner, and the
 * mistakes it will not make again. Tournaments between bots give points only; they are long, and
 * wait in one queue kept in the database, so that an update of the server only delays them.
 */

const MAX_BOOK = 600;
const MAX_TRAPS = 300;
const MAX_DAYS = 300;
/** Longer than any real game: beyond, someone keeps the engines busy */
const MAX_GAME = 600;
/** Moves looked at to learn from a game */
const STUDIED = 240;
const RUNS_KEPT = 30;
const RUNS_A_DAY = 40;
/** The first moves teach the opening; the tastes show after */
const BOOK_PLIES = 16;
const SKIP_PLIES = 6;
/** A mistake worth remembering, in centipawns, when the game was not already decided */
const MISTAKE = 200;
const DECIDED = 500;
/** What a tournament gives at most: as much as one game lost against a person */
const ARENA_FULL = 6;
/** A bot sent to a friend waits that long, and may be played until then */
const INVITE_MS = 7 * 86_400_000;
const MAX_INVITES = 40;

interface BotRow {
  id: string;
  user_id: string;
  data: string;
  traits: string;
  book: string;
  traps: string;
  seen: string;
  xp: number;
  games: number;
  record: string;
  created_at: number;
  updated_at: number;
}
interface RunRow {
  id: string;
  user_id: string;
  status: BotRun["status"];
  input: string;
  result: string;
  error: string | null;
  at: number;
}
type Record3 = MadeBot["record"];

export interface BotsApi {
  /** The move of a made bot, for whoever may play it; null when there is no such bot for them */
  move: (userId: string | null, id: string, fen: string, movesSan: string[]) => Promise<BotMoveResponse> | null;
  /** Bots sent by friends that wait for an answer */
  invitesFor: (userId: string) => BotInvite[];
}

/** The moves of a standard game, from the usual position; null otherwise */
export function lineOf(pgn: string): GameTree | null {
  if (variantOfPgn(pgn) !== "standard" || /\[\s*Variant\s+"(?!Standard)/i.test(pgn)) return null;
  const t = new GameTree();
  const start = t.root.fen;
  try {
    const plies = t.loadPgnMoves(pgn);
    return t.root.fen === start && plies >= BOT_MIN_PLIES && plies <= MAX_GAME ? t : null;
  } catch {
    return null;
  }
}
const sum = (a: BotScore, b: BotScore): BotScore => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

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
    /** For what it learns and for tournaments: engines of their own, never those of the players */
    workers: AnalyzeFn[];
    maia: MaiaApi;
  },
): BotsApi {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`
    CREATE TABLE IF NOT EXISTS bots (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      data TEXT NOT NULL, traits TEXT NOT NULL, book TEXT NOT NULL DEFAULT '{}', traps TEXT NOT NULL DEFAULT '[]', seen TEXT NOT NULL DEFAULT '[]',
      xp INTEGER NOT NULL DEFAULT 0, games INTEGER NOT NULL DEFAULT 0, record TEXT NOT NULL,
      created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS bots_user ON bots(user_id);
    CREATE TABLE IF NOT EXISTS bot_days (
      bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE, at INTEGER NOT NULL, day TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS bot_days_bot ON bot_days(bot_id, at);
    CREATE TABLE IF NOT EXISTS bot_runs (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL, input TEXT NOT NULL, result TEXT NOT NULL, error TEXT, at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS bot_runs_user ON bot_runs(user_id, at);
    CREATE TABLE IF NOT EXISTS bot_invites (
      id TEXT PRIMARY KEY, bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
      to_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      counts INTEGER NOT NULL, taken INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL,
      UNIQUE (bot_id, to_id)
    );
    CREATE INDEX IF NOT EXISTS bot_invites_to ON bot_invites(to_id);
    -- Stopped halfway by an update of the server: start again
    UPDATE bot_runs SET status = 'waiting' WHERE status = 'running';
  `);
  const q = {
    get: db.prepare("SELECT * FROM bots WHERE id = ?"),
    of: db.prepare("SELECT * FROM bots WHERE user_id = ? ORDER BY created_at"),
    count: db.prepare("SELECT COUNT(*) FROM bots WHERE user_id = ?").pluck(),
    add: db.prepare("INSERT INTO bots (id, user_id, data, traits, record, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"),
    save: db.prepare("UPDATE bots SET data = ?, updated_at = ? WHERE id = ?"),
    drop: db.prepare("DELETE FROM bots WHERE id = ?"),
    grow: db.prepare("UPDATE bots SET traits = ?, book = ?, traps = ?, seen = ?, xp = ?, games = ?, record = ?, updated_at = ? WHERE id = ?"),
    days: db.prepare("SELECT day FROM bot_days WHERE bot_id = ? ORDER BY at").pluck(),
    addDay: db.prepare("INSERT INTO bot_days (bot_id, at, day) VALUES (?, ?, ?)"),
    trimDays: db.prepare("DELETE FROM bot_days WHERE bot_id = ? AND at < (SELECT at FROM bot_days WHERE bot_id = ? ORDER BY at DESC LIMIT 1 OFFSET ?)"),
    forget: db.prepare("DELETE FROM bot_days WHERE bot_id = ?"),
    run: db.prepare("SELECT * FROM bot_runs WHERE id = ?"),
    runsOf: db.prepare("SELECT * FROM bot_runs WHERE user_id = ? ORDER BY at DESC LIMIT ?"),
    runsToday: db.prepare("SELECT COUNT(*) FROM bot_runs WHERE user_id = ? AND at > ?").pluck(),
    busy: db.prepare("SELECT COUNT(*) FROM bot_runs WHERE user_id = ? AND status IN ('waiting', 'running')").pluck(),
    next: db.prepare("SELECT * FROM bot_runs WHERE status = 'waiting' ORDER BY at LIMIT 1"),
    addRun: db.prepare("INSERT INTO bot_runs (id, user_id, status, input, result, at) VALUES (?, ?, 'waiting', ?, ?, ?)"),
    setRun: db.prepare("UPDATE bot_runs SET status = ?, result = ?, error = ? WHERE id = ?"),
    invite: db.prepare("SELECT * FROM bot_invites WHERE bot_id = ? AND to_id = ? AND at > ?"),
    invitesTo: db.prepare("SELECT * FROM bot_invites WHERE to_id = ? AND taken = 0 AND at > ? ORDER BY at DESC LIMIT 10"),
    invitesOf: db.prepare("SELECT COUNT(*) FROM bot_invites i JOIN bots b ON b.id = i.bot_id WHERE b.user_id = ? AND i.at > ?").pluck(),
    send: db.prepare("INSERT OR REPLACE INTO bot_invites (id, bot_id, to_id, counts, at) VALUES (?, ?, ?, ?, ?)"),
    take: db.prepare("UPDATE bot_invites SET taken = 1 WHERE id = ?"),
    refuse: db.prepare("DELETE FROM bot_invites WHERE id = ?"),
    oldInvites: db.prepare("DELETE FROM bot_invites WHERE at <= ?"),
    trimRuns: db.prepare(
      "DELETE FROM bot_runs WHERE user_id = ? AND at < ? AND status NOT IN ('waiting', 'running') AND id NOT IN (SELECT id FROM bot_runs WHERE user_id = ? ORDER BY at DESC LIMIT ?)",
    ),
  };
  const err = (statusCode: number, message: string) => Object.assign(new Error(message), { statusCode });
  const parse = (r: BotRow) => JSON.parse(r.data) as MadeBotInput;
  const recordOf = (r: BotRow) => JSON.parse(r.record) as Record3;
  const trapsOf = (r: BotRow) => JSON.parse(r.traps) as BotTrap[];

  interface InviteRow {
    id: string;
    bot_id: string;
    to_id: string;
    counts: number;
    taken: number;
    at: number;
  }
  const inviteOf = (me: string, r: BotRow) => q.invite.get(r.id, me, Date.now() - INVITE_MS) as InviteRow | undefined;
  const mayUse = (me: string, r: BotRow | undefined): r is BotRow => !!r && (r.user_id === me || (areFriends(me, r.user_id) && (parse(r).shared || !!inviteOf(me, r))));
  /** Sent to one friend, it is there to be played by them, not to be entered in their tournaments */
  const mayEnter = (me: string, r: BotRow | undefined): r is BotRow => mayUse(me, r) && (r.user_id === me || parse(r).shared);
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
    xp: r.xp,
    traits: JSON.parse(r.traits) as BotTraits,
    record: recordOf(r),
    traps: trapsOf(r).length,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  });
  const fighterOf = (r: BotRow): Fighter => ({
    level: levelOf(r.xp),
    traits: JSON.parse(r.traits) as BotTraits,
    books: [JSON.parse(r.book) as BotBook, repertoireBook(parse(r).repertoire)],
    traps: trapsOf(r),
  });
  const note = (id: string, day: BotDay) => {
    q.addDay.run(id, day.at, JSON.stringify(day));
    q.trimDays.run(id, id, MAX_DAYS);
  };

  const invitesFor = (me: string): BotInvite[] =>
    (q.invitesTo.all(me, Date.now() - INVITE_MS) as InviteRow[]).flatMap((i) => {
      const r = q.get.get(i.bot_id) as BotRow;
      return areFriends(me, r.user_id) ? [{ id: i.id, from: accounts.userOf(r.user_id)?.name ?? "", bot: show(r, me), counts: i.counts === 1 && parse(r).learning, at: i.at }] : [];
    });

  /* ---------------------------------------------------------------------- The queue */

  /** The run at work: in memory, the page asks for it every second */
  interface Live {
    progress: number;
    stop: boolean;
    result?: Pick<BotRun, "players" | "games">;
  }
  const live = new Map<string, Live>();
  const showRun = (r: RunRow, full = true): BotRun => {
    const now = live.get(r.id);
    const { players, games } = now?.result ?? (JSON.parse(r.result) as Pick<BotRun, "players" | "games">);
    return {
      id: r.id,
      status: r.status,
      progress: r.status === "done" ? 1 : (now?.progress ?? 0),
      at: r.at,
      ...(r.error ? { error: r.error } : {}),
      ...((JSON.parse(r.input) as ArenaRequest).counts === false ? { counts: false } : {}),
      players,
      games: full ? games : games.map((g) => ({ ...g, moves: "" })),
    };
  };

  let working = false;
  async function work(): Promise<void> {
    if (working) return;
    working = true;
    try {
      for (let r = q.next.get() as RunRow | undefined; r; r = q.next.get() as RunRow | undefined) {
        const state: Live = { progress: 0, stop: false };
        live.set(r.id, state);
        q.setRun.run("running", r.result, null, r.id);
        try {
          const result = await arena(r, state);
          q.setRun.run(state.stop ? "stopped" : "done", JSON.stringify(result), null, r.id);
        } catch (e) {
          const known = e instanceof Error && "statusCode" in e;
          if (!known) app.log.error(e, "bot tournament failed");
          q.setRun.run("failed", JSON.stringify(state.result ?? JSON.parse(r.result)), known ? (e as Error).message : "Quelque chose a raté. Réessaie.", r.id);
        }
        live.delete(r.id);
      }
    } finally {
      working = false;
    }
  }

  /** Runs `job` on each item, one worker engine each; stops when asked */
  const each = async <T>(items: T[], job: (item: T, engine: AnalyzeFn) => Promise<void>, state = { stop: false }) => {
    let i = 0;
    const failed: unknown[] = [];
    // One that fails stops the others, and all are waited for: the next job finds free engines
    await Promise.all(workers.map(async (engine) => {
      try {
        while (i < items.length && !state.stop && !failed.length) await job(items[i++]!, engine);
      } catch (e) {
        failed.push(e);
      }
    }));
    if (failed.length) throw failed[0];
  };

  /* ---------------------------------------------------------------------- After a game */

  /** What the bot did wrong in a game: the early mistakes, that will come back, and the worst later one */
  async function mistakes(tree: GameTree, side: "white" | "black"): Promise<BotTrap[]> {
    const line = tree.getMainlineNodes().slice(0, STUDIED);
    const fens = [tree.root.fen, ...line.map((n) => n.fen)];
    const cp: number[] = [];
    await each(fens.map((fen, i) => ({ fen, i })), async ({ fen, i }, engine) => {
      // A finished game has no best move: the last one played ended it, and was no mistake
      cp[i] = (await engine(fen, 12, 1).catch(() => null))?.lines[0]?.evalCpWhite ?? NaN;
    });
    const sign = side === "white" ? 1 : -1;
    const found = line.flatMap((n, i) => {
      const [before, after] = [cp[i]! * sign, cp[i + 1]! * sign];
      if ((i % 2 === 0) !== (side === "white") || !n.uci || !(before - after >= MISTAKE) || before < -DECIDED || after > DECIDED) return [];
      return [{ ply: i, loss: before - after, trap: { fen: fens[i]!, uci: n.uci, san: n.san ?? "", at: Date.now() } }];
    });
    const late = found.filter((f) => f.ply >= 24).sort((a, b) => b.loss - a.loss).slice(0, 1);
    return [...found.filter((f) => f.ply < 24).sort((a, b) => b.loss - a.loss), ...late].map((f) => f.trap);
  }

  /** A game against a person: points for all, tastes and openings from its owner only */
  async function teach(me: string, row: BotRow, game: BotGameInput): Promise<BotLesson> {
    const tree = lineOf(game.pgn);
    if (!tree) throw err(400, "Partie trop courte, ou pas classique : il n'en retient rien.");
    const line = tree.getMainlineNodes();
    const print = createHash("sha1").update(`${me}:${game.side}:${line.map((n) => n.uci).join(" ")}`).digest("base64url").slice(0, 12);
    const isNew = (r: BotRow) => !(JSON.parse(r.seen) as string[]).includes(print);
    if (!isNew(row)) throw err(409, "Il a déjà retenu cette partie.");
    const owner = me === row.user_id;
    const end = tree.getStatus();
    const result = end.isCheckmate ? (end.turn === game.side ? "loss" : "win") : end.isGameOver ? "draw" : game.result;
    const botSide = game.side === "white" ? "black" : "white";
    const elo = eloOfLevel(levelOf(row.xp));

    const lessons: Lesson[] = [];
    const [traps] = await Promise.all([
      mistakes(tree, botSide),
      owner &&
        each(
          line.slice(0, STUDIED).map((n, i) => ({ fen: i ? line[i - 1]!.fen : tree.root.fen, uci: n.uci!, i })).filter((s) => s.i >= SKIP_PLIES && (s.i % 2 === 0) === (game.side === "white")),
          async (s, engine) => {
            const { moves } = await look(engine, maia, s.fen, elo);
            const played = moves.findIndex((m) => m.uci === s.uci || m.alias === s.uci);
            if (played >= 0 && moves.length > 1) lessons.push({ moves, played });
          },
        ),
    ]);

    // Read again: another game may have been learned meanwhile
    const now = q.get.get(row.id) as BotRow | undefined;
    if (!now) throw err(404, "Ce bot n'existe plus.");
    if (!isNew(now)) throw err(409, "Il a déjà retenu cette partie.");
    const was = JSON.parse(now.traits) as BotTraits;
    const traits = learn(was, elo, lessons, now.games);
    const book = JSON.parse(now.book) as BotBook;
    if (owner) addToBook(book, line.map((n) => n.san!), game.side, 1, BOOK_PLIES);
    const known = trapsOf(now);
    const fresh = traps.filter((t) => !known.some((k) => k.fen === t.fen && k.uci === t.uci));
    const mine = result === "win" ? "loss" : result === "loss" ? "win" : "draw";
    const score: BotScore = [mine === "win" ? 1 : 0, mine === "draw" ? 1 : 0, mine === "loss" ? 1 : 0];
    const xp = now.xp + gameXp(mine, line.length);
    const record = recordOf(now);
    const who = owner ? "owner" : "friend";
    record[owner ? "owner" : "friends"] = sum(record[owner ? "owner" : "friends"], score);
    const opening = owner ? detectOpening(line.map((n) => n.san!))?.name : undefined;
    const day: BotDay = {
      at: Date.now(),
      who,
      ...(owner ? {} : { name: accounts.userOf(me)?.name ?? "" }),
      score,
      xp: [now.xp, xp],
      tastes: BOT_TRAITS.map((trait) => ({ trait, from: was[trait] ?? 0, to: traits[trait] ?? 0 }))
        .filter((t) => Math.abs(t.to - t.from) >= 0.08)
        .sort((a, b) => Math.abs(b.to - b.from) - Math.abs(a.to - a.from))
        .slice(0, 3),
      traps: fresh.slice(0, 3),
      ...(opening ? { opening } : {}),
    };
    db.transaction(() => {
      q.grow.run(
        JSON.stringify(traits),
        JSON.stringify(trimBook(book)),
        JSON.stringify([...known, ...fresh].slice(-MAX_TRAPS)),
        JSON.stringify([...(JSON.parse(now.seen) as string[]), print].slice(-1000)),
        xp,
        now.games + (owner ? 1 : 0),
        JSON.stringify(record),
        day.at,
        now.id,
      );
      note(now.id, day);
    })();
    return { bot: show(q.get.get(now.id) as BotRow, me), day };
  }

  /* ---------------------------------------------------------------------- Tournaments */

  async function arena(r: RunRow, state: Live): Promise<Pick<BotRun, "players" | "games">> {
    const input = JSON.parse(r.input) as ArenaRequest;
    const { players, games } = JSON.parse(r.result) as Pick<BotRun, "players" | "games">;
    const fighters = input.players.map((p): Fighter => {
      if (!("made" in p)) return p;
      const row = q.get.get(p.made) as BotRow | undefined;
      if (!mayEnter(r.user_id, row)) throw err(404, "Un des bots n'existe plus.");
      return fighterOf(row);
    });
    const scores = players.map((): BotScore => [0, 0, 0]);
    const gained = players.map(() => 0);
    state.result = { players, games };
    const share = games.map(() => 0);
    await each(games.map((g, i) => ({ g, i })), async ({ g, i }, engine) => {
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
      for (const [who, side] of [[g.white, "white"], [g.black, "black"]] as const) {
        const result = played.result === "draw" ? "draw" : played.result === side ? "win" : "loss";
        scores[who]![result === "win" ? 0 : result === "draw" ? 1 : 2]++;
        gained[who]! += gameXp(result, played.sans.length);
      }
    }, state);
    if (input.counts === false) return { players, games };
    // The bots of friends keep the result, but only those of whoever launched it grow: nobody trains a
    // friend's bot behind their back
    db.transaction(() => {
      players.forEach((p, i) => {
        const row = p.made ? (q.get.get(p.made) as BotRow | undefined) : undefined;
        const n = scores[i]!.reduce((a, b) => a + b, 0);
        // Paused: nothing changes, wherever it plays
        if (!row || !n || !parse(row).learning) return;
        const own = row.user_id === r.user_id;
        const xp = row.xp + (own ? Math.round(gained[i]! / Math.max(n, ARENA_FULL)) : 0);
        if (own) p.xp = [row.xp, xp];
        const record = recordOf(row);
        record.bots = sum(record.bots, scores[i]!);
        const at = Date.now();
        q.grow.run(row.traits, row.book, row.traps, row.seen, xp, row.games, JSON.stringify(record), at, row.id);
        note(row.id, {
          at,
          who: "arena",
          ...(own ? {} : { name: accounts.userOf(r.user_id)?.name ?? "" }),
          ...(players.length === 2 ? { rival: players[1 - i]!.name } : {}),
          score: scores[i]!,
          xp: [row.xp, xp],
        });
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
  const NEW_RECORD = JSON.stringify({ owner: [0, 0, 0], friends: [0, 0, 0], bots: [0, 0, 0] } satisfies Record3);

  app.get("/api/bots", guard, async (request): Promise<BotsState> => {
    const me = userIdOf(request);
    return {
      mine: (q.of.all(me) as BotRow[]).map((r) => show(r, me)),
      friends: friendsOf(me).flatMap((f) => (q.of.all(f) as BotRow[]).filter((r) => parse(r).shared).map((r) => show(r, me))),
      runs: (q.runsOf.all(me, RUNS_KEPT) as RunRow[]).map((r) => showRun(r, false)),
    };
  });
  app.post("/api/bots", { ...guard, bodyLimit: 32_768 }, async (request) => {
    const me = userIdOf(request);
    const data = input(request.body);
    if ((q.count.get(me) as number) >= MAX_BOTS) throw err(409, `Tu as déjà ${MAX_BOTS} bots. Supprimes-en un pour faire de la place.`);
    const id = randomUUID();
    const now = Date.now();
    q.add.run(id, me, JSON.stringify(data), JSON.stringify(BOT_NATURES[data.nature].traits), NEW_RECORD, now, now);
    return show(q.get.get(id) as BotRow, me);
  });
  app.put<{ Params: { id: string } }>("/api/bots/:id", { ...guard, bodyLimit: 32_768 }, async (request) => {
    const me = userIdOf(request);
    const r = mine(me, request.params.id);
    q.save.run(JSON.stringify({ ...input(request.body), nature: parse(r).nature }), Date.now(), r.id);
    return show(q.get.get(r.id) as BotRow, me);
  });
  app.delete<{ Params: { id: string } }>("/api/bots/:id", guard, async (request) => {
    q.drop.run(mine(userIdOf(request), request.params.id).id);
    return { ok: true };
  });
  /** Back to its first day: same face, same nature, nothing learned */
  app.post<{ Params: { id: string } }>("/api/bots/:id/reset", guard, async (request) => {
    const me = userIdOf(request);
    const r = mine(me, request.params.id);
    db.transaction(() => {
      q.grow.run(JSON.stringify(BOT_NATURES[parse(r).nature].traits), "{}", "[]", "[]", 0, 0, NEW_RECORD, Date.now(), r.id);
      q.forget.run(r.id);
    })();
    return show(q.get.get(r.id) as BotRow, me);
  });

  /** All it remembers, for its owner */
  app.get<{ Params: { id: string } }>("/api/bots/:id/memory", guard, async (request): Promise<BotMemory> => {
    const r = mine(userIdOf(request), request.params.id);
    return { book: JSON.parse(r.book) as BotBook, traps: trapsOf(r), days: (q.days.all(r.id) as string[]).map((d) => JSON.parse(d) as BotDay) };
  });

  /** One game at a time per player: the engines are shared */
  const learning = new Map<string, { last: Promise<void>; size: number }>();
  /** A game against it is over: it learns */
  app.post<{ Params: { id: string }; Body: Partial<BotGameInput> }>(
    "/api/bots/:id/game",
    { ...guard, bodyLimit: 65_536, config: { rateLimit: { max: 30, timeWindow: "10 minutes" } } },
    async (request): Promise<BotLesson> => {
      const me = userIdOf(request);
      const r = q.get.get(request.params.id) as BotRow | undefined;
      if (!mayUse(me, r)) throw err(404, "Ce bot n'existe plus.");
      if (!parse(r).learning) throw err(409, "Son apprentissage est en pause.");
      // Only there because it was sent, for fun
      if (r.user_id !== me && !parse(r).shared && inviteOf(me, r)?.counts === 0) throw err(409, "Partie pour le fun : rien ne change pour lui.");
      const { pgn, side, result } = request.body ?? {};
      if (typeof pgn !== "string" || (side !== "white" && side !== "black") || (result !== "win" && result !== "loss" && result !== "draw")) throw err(400, "Quelle partie ?");
      const line = learning.get(me) ?? { last: Promise.resolve(), size: 0 };
      if (line.size >= 4) throw err(429, "Des parties sont déjà en cours d'étude. Réessaie dans un instant.");
      learning.set(me, line);
      line.size++;
      const lesson = line.last.then(() => {
        // The one before may have changed it, or it may be gone
        const now = q.get.get(r.id) as BotRow | undefined;
        if (!now) throw err(404, "Ce bot n'existe plus.");
        return teach(me, now, { pgn, side, result });
      });
      line.last = lesson.then(() => {}, () => {});
      return lesson.finally(() => {
        if (!--line.size) learning.delete(me);
      });
    },
  );

  /** Sends it to a friend, who answers when they like */
  app.post<{ Params: { id: string }; Body: { friendId?: unknown; counts?: unknown } }>(
    "/api/bots/:id/invite",
    { ...guard, config: { rateLimit: { max: 30, timeWindow: "10 minutes" } } },
    async (request) => {
      const me = userIdOf(request);
      const r = mine(me, request.params.id);
      const { friendId, counts } = request.body ?? {};
      if (typeof friendId !== "string" || !areFriends(me, friendId)) throw err(403, "Tu ne peux l'envoyer qu'à tes amis.");
      q.oldInvites.run(Date.now() - INVITE_MS);
      if ((q.invitesOf.get(me, 0) as number) >= MAX_INVITES) throw err(429, "Beaucoup de défis attendent déjà une réponse.");
      q.send.run(randomUUID(), r.id, friendId, counts === false ? 0 : 1, Date.now());
      return { ok: true };
    },
  );
  app.post<{ Params: { id: string }; Body: { take?: unknown } }>("/api/bots/invites/:id", guard, async (request) => {
    const inv = invitesFor(userIdOf(request)).find((i) => i.id === request.params.id);
    if (!inv) throw err(404, "Ce défi n'est plus là.");
    (request.body?.take === true ? q.take : q.refuse).run(inv.id);
    return { ok: true };
  });

  app.post("/api/bots/arena", guard, async (request) => {
    const me = userIdOf(request);
    const p = ArenaRequestSchema.safeParse(request.body);
    if (!p.success) throw err(400, "Choisis de 2 à 8 bots.");
    const games = schedule(p.data.players.length, p.data.games);
    const made = p.data.players.flatMap((c) => ("made" in c ? [c.made] : []));
    if (new Set(made).size < made.length) throw err(400, "Le même bot est inscrit deux fois.");
    if (games.length > ARENA_MAX_GAMES) throw err(400, `Trop de parties : ${ARENA_MAX_GAMES} au plus.`);
    const players = p.data.players.map((c): ArenaPlayer => {
      if (!("made" in c)) return { name: "", elo: c.elo, playstyle: c.playstyle };
      const r = q.get.get(c.made) as BotRow | undefined;
      if (!mayEnter(me, r)) throw err(404, "Un des bots n'existe plus.");
      const d = parse(r);
      return { name: d.name, elo: eloOfLevel(levelOf(r.xp)), look: d.look, made: r.id };
    });
    if ((q.busy.get(me) as number) > 0) throw err(409, "Un tournoi est déjà en cours.");
    if ((q.runsToday.get(me, Date.now() - 86_400_000) as number) >= RUNS_A_DAY) throw err(429, "Beaucoup de tournois aujourd'hui. Reviens demain.");
    const id = randomUUID();
    q.addRun.run(id, me, JSON.stringify(p.data), JSON.stringify({ players, games }), Date.now());
    // Those of the day stay: they are counted
    q.trimRuns.run(me, Date.now() - 86_400_000, me, RUNS_KEPT);
    void work();
    return showRun(q.run.get(id) as RunRow);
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
    invitesFor,
    move: (userId, id, fen, movesSan) => {
      const r = q.get.get(id) as BotRow | undefined;
      return userId && mayUse(userId, r) ? fighterMove(analyze, maia, fighterOf(r), fen, movesSan) : null;
    },
  };
}
