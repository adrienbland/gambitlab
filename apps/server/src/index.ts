import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import Fastify, { type FastifyRequest } from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import websocket from "@fastify/websocket";
import type { WebSocket } from "ws";
import {
  analyzePosition,
  chooseBotMove,
  describeMove,
  GameTree,
  INITIAL_FEN,
  VARIANTS,
  runFullGameReview,
  type AnalyzeFn,
} from "@gambitlab/chess-core";
import { buildCoachPrompts } from "@gambitlab/ai-coach";
import {
  AICoachExplainRequestSchema,
  BatchScanRequestSchema,
  BotMoveRequestSchema,
  ClientWsEventSchema,
  EngineAnalyzeRequestSchema,
  GameReviewRequestSchema,
  type AICoachExplainResponse,
  type BatchScanResponse,
  type BotMoveResponse,
  type ChessComProfileResponse,
  type EngineAnalyzeResponse,
  type GameOverReason,
  type GameReviewResponse,
  type PlayerProfile,
  type RoomPreview,
  type RoomStatePayload,
  type ServerHealthStatus,
  type ServerWsEvent,
  isOlderVersion,
  RATING_LABEL,
  ratingCategory,
  type RatingCategory,
  UPDATE_REQUIRED_TEXT,
} from "@gambitlab/protocol";
import { registerAccountRoutes } from "./accounts.js";
import { registerSocialRoutes } from "./social.js";
import { registerAdminRoutes } from "./admin.js";
import { createHub } from "./admin-hub.js";
import { createVisits } from "./visits.js";
import { createAlerts } from "./alerts.js";
import { BlockList, publicIp } from "./blocks.js";
import { Messages } from "./messages.js";
import { Monitor, readClient } from "./monitor.js";
import { registerSiteRoutes } from "./site.js";
import { registerBotRoutes } from "./bots.js";
import { registerPuzzleRoutes } from "./puzzles.js";
import { registerTitleRoutes } from "./titles.js";
import { registerRatingRoutes } from "./ratings.js";
import { createMaia } from "./maia.js";
import { registerLichessRoutes } from "./lichess.js";
import { Releases } from "./releases.js";
import { registerSyncRoutes } from "./sync.js";
import { registerChessComAvatars } from "./chesscom-avatars.js";
import { resolveDefaultStockfishPath, StockfishPool, UnsupportedPositionError } from "./stockfish.js";
import {
  fetchChessComProfileAndGames,
  runBatchDiagnosticScan,
} from "./review-scanner.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../..");
dotenv.config({ path: path.resolve(REPO_ROOT, ".env") });

const HOST = process.env.SERVER_HOST ?? "0.0.0.0";
const PORT = Number(process.env.SERVER_PORT ?? 4100);
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434").replace(/\/$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_DEFAULT_MODEL ?? "qwen3.5:9b";
const AI_RATE_LIMIT = Number(process.env.AI_RATE_LIMIT_PER_MIN ?? 30);

const stockfish = new StockfishPool(
  process.env.STOCKFISH_BIN_PATH ?? resolveDefaultStockfishPath(REPO_ROOT),
);
/** Started on the first scan only; 1 thread each, so 4 scans of positions run side by side */
const scanEngines = Array.from(
  { length: Number(process.env.SCAN_ENGINES ?? 4) },
  () => new StockfishPool(process.env.STOCKFISH_BIN_PATH ?? resolveDefaultStockfishPath(REPO_ROOT), { threads: 1, hashMb: 16 }),
);
StockfishPool.onFailure = (f) =>
  monitor.record({ kind: "engine_failure", detail: `${f.error} · profondeur ${f.depth} · ${f.fen}`.slice(0, 300) });
const analyze: AnalyzeFn = (fen, depth, multipv) => stockfish.analyze(fen, depth, multipv);
const maia = createMaia(path.join(REPO_ROOT, "apps/server/engines"));

interface RoomClient {
  socket: WebSocket;
  sessionId: string;
}

interface LiveRoom {
  code: string;
  gameId: string;
  startFen?: string;
  modeName?: string;
  variant?: "kingofthehill" | "3check" | "horde";
  tree: GameTree;
  movesUci: string[];
  movesSan: string[];
  whiteSessionId: string | null;
  blackSessionId: string | null;
  players: { white: string | null; black: string | null };
  profiles: { white: PlayerProfile | null; black: PlayerProfile | null };
  initialSeconds: number;
  incrementSeconds: number;
  whiteMs: number;
  blackMs: number;
  lastTickAt: number | null;
  rematchVotes: { white: boolean; black: boolean };
  clients: Map<WebSocket, RoomClient>;
  status: "waiting" | "active" | "finished";
  winner: "white" | "black" | "draw" | null;
  reason: GameOverReason | null;
  /** Who opened the room, for the activity journal */
  creator?: { client?: string; name?: string; version?: string };
  /** Last game whose end was journaled */
  journaledGameId?: string;
  /** When the last client left; the room is dropped after EMPTY_ROOM_TTL_MS */
  emptySince: number | null;
  /** The room's chat: it stays across rematches, and goes with the room */
  chat: Array<{ id: number; sessionId: string; name: string; text: string; at: number }>;
  /** Last line per session, against flooding */
  chatLastAt: Map<string, number>;
  /** Rated game found by matchmaking: who plays which side, ratings before and the change once over */
  rated?: {
    category: RatingCategory;
    white: string;
    black: string;
    ratings: { white: number; black: number };
    change?: { white: number; black: number };
    doneGameId?: string;
  };
}

const rooms = new Map<string, LiveRoom>();
/** A room profile keeps a picture only if it is the signed-in player's own */
const ownProfile = (profile: PlayerProfile | undefined, token: unknown): PlayerProfile | null => {
  if (!profile) return null;
  const id = accounts.userIdOfToken(token);
  const user = id ? accounts.userOf(id) : null;
  // The title shown in a room is always the one the account wears (never one sent by the app)
  const { photo, title: _title, ...rest } = profile;
  return {
    ...rest,
    ...(photo && user?.photo === photo ? { photo } : {}),
    ...(user?.title ? { title: user.title } : {}),
  };
};
const ROOMS_FILE = path.join(REPO_ROOT, "apps/server/data/rooms.json");
const MAX_ROOMS = 500;
const EMPTY_ROOM_TTL_MS = 30 * 60_000;

function saveRooms(): void {
  try {
    fs.mkdirSync(path.dirname(ROOMS_FILE), { recursive: true });
    const plain = [...rooms.values()].map(({ tree: _t, clients: _c, ...rest }) => rest);
    fs.writeFileSync(`${ROOMS_FILE}.tmp`, JSON.stringify(plain));
    fs.renameSync(`${ROOMS_FILE}.tmp`, ROOMS_FILE);
  } catch (err) {
    app.log.error(err, "rooms save failed");
  }
}

function restoreRooms(): void {
  if (!fs.existsSync(ROOMS_FILE)) return;
  try {
    const now = Date.now();
    for (const r of JSON.parse(fs.readFileSync(ROOMS_FILE, "utf8")) as Array<
      Omit<LiveRoom, "tree" | "clients">
    >) {
      const tree = new GameTree(r.startFen, r.variant);
      for (const uci of r.movesUci) tree.playUci(uci);
      // Downtime is not charged to the player on the move
      rooms.set(roomKey(r.code), {
        ...r,
        code: roomKey(r.code),
        tree,
        clients: new Map(),
        emptySince: now,
        lastTickAt: r.lastTickAt === null ? null : now,
      });
    }
  } catch (err) {
    app.log.error(err, "rooms restore failed");
  }
}

/** 4 digits, easy to read out. Links with the old "GL-1234" format still work. */
function generateRoomCode(): string {
  return String(Math.floor(Math.random() * 10_000)).padStart(4, "0");
}
const roomKey = (raw: string) => raw.trim().toUpperCase().replace(/^GL-?/, "");

/** Only 10 000 codes: wrong guesses are limited per app and per connection. */
const failedJoins = new Map<string, number[]>();
function tooManyGuesses(keys: (string | undefined)[]): boolean {
  const now = Date.now();
  let blocked = false;
  for (const key of keys) {
    if (!key) continue;
    const recent = (failedJoins.get(key) ?? []).filter((t) => now - t < 5 * 60_000);
    failedJoins.set(key, recent);
    if (recent.length >= 8) blocked = true;
  }
  return blocked;
}
function noteFailedJoin(keys: (string | undefined)[]): void {
  for (const key of keys) if (key) failedJoins.get(key)?.push(Date.now()) ?? failedJoins.set(key, [Date.now()]);
  if (failedJoins.size > 50_000) failedJoins.clear();
}

function updateRoomClocks(room: LiveRoom): void {
  if (room.status !== "active" || room.lastTickAt === null || room.initialSeconds === 0) return;
  if (room.movesUci.length === 0) {
    room.lastTickAt = Date.now();
    return;
  }
  const now = Date.now();
  const elapsed = Math.max(0, now - room.lastTickAt);
  room.lastTickAt = now;

  const turn = room.tree.getStatus().turn;
  if (turn === "white") {
    room.whiteMs = Math.max(0, room.whiteMs - elapsed);
    if (room.whiteMs === 0) {
      room.status = "finished";
      room.winner = "black";
      room.reason = "timeout";
      room.lastTickAt = null;
    }
  } else {
    room.blackMs = Math.max(0, room.blackMs - elapsed);
    if (room.blackMs === 0) {
      room.status = "finished";
      room.winner = "white";
      room.reason = "timeout";
      room.lastTickAt = null;
    }
  }
}

function broadcastRoom(room: LiveRoom): void {
  updateRoomClocks(room);
  // A rated game that just ended: both ratings move once
  if (room.rated && room.status === "finished" && room.winner && room.rated.doneGameId !== room.gameId) {
    room.rated.doneGameId = room.gameId;
    // A game abandoned before each side played is not rated
    if (room.movesUci.length >= 2 || room.reason === "timeout") {
      try {
        const after = ratings.record(room.rated.white, room.rated.black, room.rated.category, room.winner);
        room.rated.change = { white: after.white - room.rated.ratings.white, black: after.black - room.rated.ratings.black };
        room.rated.ratings = after;
      } catch (err) {
        app.log.error(err);
      }
    }
  }
  if (room.status === "finished" && room.journaledGameId !== room.gameId) {
    room.journaledGameId = room.gameId;
    monitor.record({
      kind: "game_end",
      detail: `${room.code} ${room.players.white ?? "?"} - ${room.players.black ?? "?"} : ${room.winner ?? "?"} (${room.reason ?? "?"})`,
    });
  }
  const turn = room.tree.getStatus().turn;
  const activeColor =
    room.status === "active" && room.movesUci.length > 0 ? turn : null;

  for (const { socket, sessionId } of room.clients.values()) {
    if (socket.readyState !== 1) continue;
    const yourColor: "white" | "black" | "spectator" =
      sessionId === room.whiteSessionId
        ? "white"
        : sessionId === room.blackSessionId
          ? "black"
          : "spectator";

    const payload: RoomStatePayload = {
      type: "room_state",
      roomCode: room.code,
      gameId: room.gameId,
      startFen: room.startFen,
      ...(room.variant ? { variant: room.variant } : {}),
      modeName: room.modeName,
      fen: room.tree.current.fen,
      movesUci: room.movesUci,
      movesSan: room.movesSan,
      players: room.players,
      profiles: room.profiles,
      yourColor,
      clocks: {
        whiteMs: room.whiteMs,
        blackMs: room.blackMs,
        initialSeconds: room.initialSeconds,
        incrementSeconds: room.incrementSeconds,
        activeColor,
        serverNow: Date.now(),
      },
      rematchVotes: room.rematchVotes,
      chat: room.chat.map((c) => ({ id: c.id, name: c.name, text: c.text, at: c.at, ...(c.sessionId === sessionId ? { mine: true } : {}) })),
      ...(room.rated
        ? { rated: { category: room.rated.category, ratings: room.rated.ratings, ...(room.rated.change ? { change: room.rated.change } : {}) } }
        : {}),
      status: room.status,
      winner: room.winner,
      reason: room.reason,
    };
    socket.send(JSON.stringify(payload));
  }
  saveRooms();
}

setInterval(() => {
  for (const room of rooms.values()) {
    if (room.emptySince !== null && Date.now() - room.emptySince > EMPTY_ROOM_TTL_MS) {
      rooms.delete(room.code);
      saveRooms();
      continue;
    }
    if (room.status === "active" && room.movesUci.length > 0) {
      const before = room.status;
      updateRoomClocks(room);
      if (room.status !== before) {
        broadcastRoom(room);
      }
    }
  }
}, 1000);

async function checkOllamaStatus(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${OLLAMA_BASE_URL}/api/tags`, { signal: controller.signal });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

// With TRUST_PROXY=1, only the last forwarded address counts (the one our own proxy appends).
// Off by default: today sslh hides the real address and
// Nginx Proxy Manager accepts a forged X-Real-IP, so any visitor could impersonate another IP.
const app = Fastify({
  logger: true,
  trustProxy: process.env.TRUST_PROXY === "1" ? (_addr: string, hop: number) => hop === 0 : false,
});

await app.register(cors, { origin: true });
// Limits count per installation of the app (its random id), so players behind one address
// (school, company, mobile carrier) do not share them; per address for requests without one.
// A forged id escapes its own limit, not the global one.
await app.register(rateLimit, {
  // Without an id: site pages and downloads, where many files load at once
  max: (request) => (readClient(request.headers).client ? 600 : 3000),
  timeWindow: "1 minute",
  keyGenerator: (request) => readClient(request.headers).client ?? request.ip,
});
/** The matched route, not the raw address: "/%61pi/x" is "/api/x" too. Files are matched by a wildcard: their address. */
const asked = (request: FastifyRequest) => {
  const route = request.routeOptions.url;
  return route && !route.includes("*") ? route : request.url;
};
let served = { minute: 0, count: 0 };
app.addHook("onRequest", async (request, reply) => {
  if (!asked(request).startsWith("/api/")) return;
  const minute = Math.floor(Date.now() / 60_000);
  if (served.minute !== minute) served = { minute, count: 0 };
  if (++served.count > 6000) return reply.status(503).send({ error: "Serveur saturé, réessaie dans une minute." });
});
// A position Stockfish refuses is the request's fault, not a server failure: say why
app.setErrorHandler((err, _request, reply) => {
  if (err instanceof UnsupportedPositionError) return reply.status(422).send({ error: err.message });
  return reply.send(err);
});
const SITE_ENV = process.env.SITE_ENV === "test" ? "test" : "production";
const DATA_DIR = path.join(REPO_ROOT, "apps/server/data");
const SITE_DIR = path.join(REPO_ROOT, "apps/server/site");
const monitor = new Monitor(path.join(DATA_DIR, "monitor"));
const blocks = new BlockList(path.join(DATA_DIR, "blocks.json"));
const messages = new Messages(path.join(DATA_DIR, "messages.json"));
/** Open game sockets, so a block takes effect immediately */
const connections = new Set<{ socket: WebSocket; ip?: string; client?: string }>();

const BLOCKED_TEXT = "Ton accès à ce serveur a été bloqué.";
/** From package.json, raised with the rest: a release is refused when the server answers another number */
const SERVER_VERSION = (JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string }).version;
/**
 * The oldest app version that still speaks this server's protocol. Raise it ONLY when a release
 * changes what the app and the server say to each other (routes, messages, saved data): every
 * older app is then refused and must update. Other releases leave it as it is, so updating stays
 * a choice and nobody is cut off in the middle of a puzzle or a game.
 * 0.7.34: pseudo#number, rated games, variants, Maia (0.7.23 to 0.7.34).
 */
const MIN_APP_VERSION = "0.7.34";
const outdated = (version: string | undefined) => !version || isOlderVersion(version, MIN_APP_VERSION);
app.addHook("onRequest", async (request, reply) => {
  // The site stays readable (legal pages, contact); the game services do not.
  const url = asked(request);
  if (!url.startsWith("/api/") && !url.startsWith("/ws") && !url.startsWith("/updates/")) return;
  if (url.startsWith("/api/contact")) return;
  const id = readClient(request.headers);
  if (blocks.find(id.client, publicIp(request.ip))) {
    return reply.status(403).send({ error: BLOCKED_TEXT });
  }
  // Health tells the app which version to install; without a version it is not the app (curl, site)
  if (url.startsWith("/api/") && !url.startsWith("/api/health") && id.version && outdated(id.version)) {
    return reply.status(426).send({ error: UPDATE_REQUIRED_TEXT, updateRequired: true });
  }
});

app.addHook("onResponse", async (request, reply) => {
  const route = request.routeOptions.url;
  const id = readClient(request.headers);
  // Presence only: polled every 8 s by every open app
  const ip = publicIp(request.ip);
  if (route === "/api/health") return void monitor.touch(id.client, { ...id, ip });
  monitor.touch(id.client, { ...id, ip });
  // Site visitors and downloads, counted without any tracker (visits.ts)
  visits.record(request, reply, ip);
  // Browsers ask before each cross-site call with a custom header: not an action of the player
  if (request.method === "OPTIONS") return;
  // Which devices an account uses, and the days it was active (admin hub)
  if (route?.startsWith("/api/me") && reply.statusCode < 400) {
    const userId = accounts.signedIn(request);
    if (userId) hub.linkDevice(userId, id.client, id.version, request);
  }
  if (route === "/ws" || route?.startsWith("/admin") || route?.startsWith("/site/") || route?.startsWith("/app")) return;
  monitor.record({
    kind: "http",
    ...id,
    method: request.method,
    // Unknown paths are what scanners probe: keep the path, never the query string
    route: route ?? `(inconnu) ${request.url.split("?")[0]!.slice(0, 100)}`,
    status: reply.statusCode,
    ms: Math.round(reply.elapsedTime),
  });
});
app.addHook("onSend", async (_request, reply, payload) => {
  reply
    .header("X-Content-Type-Options", "nosniff")
    .header("X-Frame-Options", "DENY")
    .header("Referrer-Policy", "no-referrer");
  // HTTPS only, remembered by browsers for 180 days (not on the test server, plain HTTP on Tailscale)
  if (SITE_ENV !== "test") reply.header("Strict-Transport-Security", "max-age=15552000");
  if (!reply.hasHeader("Content-Security-Policy")) {
    reply.header(
      "Content-Security-Policy",
      "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    );
  }
  return payload;
});

const site = registerSiteRoutes(app, { test: SITE_ENV === "test", updatesDir: path.join(DATA_DIR, "updates"), siteDir: SITE_DIR, webDir: path.join(REPO_ROOT, "apps/server/webapp"), changelog: path.join(REPO_ROOT, "CHANGELOG.md") });
registerSyncRoutes(app, path.join(DATA_DIR, "sync"));
registerChessComAvatars(app, path.join(DATA_DIR, "chesscom-avatars"));
const accounts = registerAccountRoutes(app, { dbFile: path.join(DATA_DIR, "gambitlab.db"), page: site.page });
const hub = createHub(accounts.db);
const visits = createVisits(accounts.db);
registerPuzzleRoutes(app, { accounts, contentFile: path.join(REPO_ROOT, "apps/server/content/puzzles-v1.tsv.gz") });
const social = registerSocialRoutes(app, {
  accounts,
  roomInfo: (code) => {
    const room = rooms.get(roomKey(code));
    return room && room.status === "waiting" && (!room.whiteSessionId || !room.blackSessionId)
      ? { roomCode: room.code, modeName: room.modeName }
      : null;
  },
  onReport: (detail) => monitor.record({ kind: "message_report", detail }),
});
const titles = registerTitleRoutes(app, { accounts });
const bots = registerBotRoutes(app, {
  accounts,
  ...social,
  analyze,
  maia,
  // Lessons and tournaments never take the engine of someone who is playing
  workers: Array.from({ length: Number(process.env.BOT_ENGINES ?? 3) }, () => {
    const engine = new StockfishPool(process.env.STOCKFISH_BIN_PATH ?? resolveDefaultStockfishPath(REPO_ROOT), { threads: 1, hashMb: 16 });
    return (fen: string, depth: number, multipv: number) => engine.analyze(fen, depth, multipv, 150);
  }),
});
const ratings = registerRatingRoutes(app, { accounts });

// ------------------------------------------------------------------ Rated matchmaking
interface Seeker {
  socket: WebSocket;
  sessionId: string;
  userId: string;
  name: string;
  profile: PlayerProfile | null;
  who: { client?: string; name?: string; version?: string };
  initial: number;
  inc: number;
  category: RatingCategory;
  r: number;
  since: number;
}
const seekers = new Map<string, Seeker>();
/** How far apart two ratings may be: wider the longer both have waited */
const seekWindow = (s: Seeker, now: number) => Math.min(800, 100 + ((now - s.since) / 1000) * 20);

function matchSeekers(): void {
  const now = Date.now();
  for (const [id, s] of seekers) if (s.socket.readyState !== 1) seekers.delete(id);
  const list = [...seekers.values()].sort((a, b) => a.since - b.since);
  const taken = new Set<string>();
  for (const a of list) {
    if (taken.has(a.sessionId)) continue;
    let best: Seeker | null = null;
    for (const b of list) {
      if (b === a || taken.has(b.sessionId) || b.userId === a.userId) continue;
      if (b.initial !== a.initial || b.inc !== a.inc) continue;
      const gap = Math.abs(a.r - b.r);
      if (gap > seekWindow(a, now) || gap > seekWindow(b, now)) continue;
      if (!best || gap < Math.abs(a.r - best.r)) best = b;
    }
    if (!best || rooms.size >= MAX_ROOMS) continue;
    taken.add(a.sessionId).add(best.sessionId);
    seekers.delete(a.sessionId);
    seekers.delete(best.sessionId);
    const [w, b] = Math.random() < 0.5 ? [a, best] : [best, a];
    let code = generateRoomCode();
    while (rooms.has(code)) code = generateRoomCode();
    const ms = a.initial * 1000;
    const room: LiveRoom = {
      code,
      gameId: `${code}-${now}`,
      modeName: `Partie classée · ${RATING_LABEL[a.category]}`,
      tree: new GameTree(),
      movesUci: [],
      movesSan: [],
      whiteSessionId: w.sessionId,
      blackSessionId: b.sessionId,
      players: { white: w.name, black: b.name },
      profiles: { white: w.profile, black: b.profile },
      initialSeconds: a.initial,
      incrementSeconds: a.inc,
      whiteMs: ms,
      blackMs: ms,
      lastTickAt: null,
      rematchVotes: { white: false, black: false },
      clients: new Map(),
      status: "waiting",
      winner: null,
      reason: null,
      emptySince: now,
      chat: [],
      chatLastAt: new Map(),
      creator: w.who,
      rated: { category: a.category, white: w.userId, black: b.userId, ratings: { white: Math.round(w.r), black: Math.round(b.r) } },
    };
    rooms.set(code, room);
    monitor.record({ kind: "room_create", ...w.who, detail: `${code} classée ${a.category}` });
    for (const s of [w, b]) s.socket.send(JSON.stringify({ type: "matched", roomCode: code }));
  }
  // The others hear how long the queue is
  for (const s of seekers.values()) {
    const waiting = [...seekers.values()].filter((x) => x.initial === s.initial && x.inc === s.inc).length;
    s.socket.send(JSON.stringify({ type: "seeking", category: s.category, rating: Math.round(s.r), waiting }));
  }
}
setInterval(matchSeekers, 1500);
registerLichessRoutes(app);
registerAdminRoutes(app, {
  accountFile: path.join(DATA_DIR, "admin.json"),
  siteDir: SITE_DIR,
  monitor,
  rooms: () =>
    [...rooms.values()].map((r) => ({
      code: r.code,
      status: r.status,
      white: r.players.white,
      black: r.players.black,
      moves: r.movesSan.length,
      connected: r.clients.size,
      reason: r.reason,
    })),
  engineOk: () => stockfish.isBinaryPresent(),
  aiOk: checkOllamaStatus,
  blocks,
  messages,
  photos: accounts.photos,
  titles,
  releases: SITE_ENV === "test" ? null : new Releases(path.join(DATA_DIR, "control")),
  onBlocked: (block) => {
    for (const c of connections) {
      if (c.client === block.client || (c.ip && block.ips.includes(c.ip))) c.socket.terminate();
    }
  },
  accounts,
  hub,
  webDir: path.join(REPO_ROOT, "apps/server/webapp"),
  visits,
  alerts: createAlerts(path.join(DATA_DIR, "alerts.json"), { db: accounts.db, monitor, messages, test: SITE_ENV === "test" }),
  dataDir: DATA_DIR,
  changelog: path.join(REPO_ROOT, "CHANGELOG.md"),
});

app.post(
  "/api/contact",
  // Per address: a new random id must not give a new quota of messages
  { bodyLimit: 8192, config: { rateLimit: { max: 10, timeWindow: "1 hour", keyGenerator: (r: FastifyRequest) => r.ip } } },
  async (request, reply) => {
    const body = (request.body ?? {}) as Record<string, unknown>;
    const text = typeof body.text === "string" ? body.text.trim().slice(0, 3000) : "";
    const from = typeof body.reply === "string" ? body.reply.trim().slice(0, 120) : "";
    // Hidden field only robots fill: pretend it worked
    if (typeof body.website === "string" && body.website) return { ok: true };
    if (text.length < 10) return reply.status(400).send({ error: "Message trop court." });
    if (!messages.add(from, text)) return reply.status(503).send({ error: "Boîte pleine, réessaie plus tard." });
    return { ok: true };
  },
);
await app.register(websocket, { options: { maxPayload: 16 * 1024 } });

// The rules of a room before joining it. Counts as a guess when the code does not exist.
app.get<{ Params: { code: string } }>("/api/rooms/:code", async (request, reply): Promise<RoomPreview | { error: string }> => {
  const guessers = [`c:${readClient(request.headers).client}`, `i:${request.ip}`];
  if (tooManyGuesses(guessers)) return reply.status(429).send({ error: "Trop de codes essayés : attends quelques minutes." });
  const room = rooms.get(roomKey(request.params.code));
  if (!room) {
    noteFailedJoin(guessers);
    return reply.status(404).send({ error: "Salle introuvable ou expirée." });
  }
  return {
    roomCode: room.code,
    modeName: room.modeName,
    initialSeconds: room.initialSeconds,
    incrementSeconds: room.incrementSeconds,
    customStart: Boolean(room.startFen),
    status: room.status,
    players: room.players,
    seatFree: !room.whiteSessionId || !room.blackSessionId,
  };
});

app.get("/api/health", async (request): Promise<ServerHealthStatus> => {
  const ollamaAvailable = await checkOllamaStatus();
  const appVersion = readClient(request.headers).version;
  return {
    status: "ok",
    service: "gambitlab-server",
    // A compatible app sees its own version: older apps would lock themselves otherwise
    version: appVersion && !outdated(appVersion) && isOlderVersion(appVersion, SERVER_VERSION) ? appVersion : SERVER_VERSION,
    serverVersion: SERVER_VERSION,
    minAppVersion: MIN_APP_VERSION,
    activeRooms: rooms.size,
    stockfishAvailable: stockfish.isBinaryPresent(),
    maiaAvailable: maia.available(),
    ollamaAvailable,
    ollamaModel: OLLAMA_MODEL,
    uptimeSeconds: Math.floor(process.uptime()),
  };
});

app.post("/api/engine/analyze", async (request, reply): Promise<EngineAnalyzeResponse> => {
  const parsed = EngineAnalyzeRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({
      fen: "",
      turn: "white",
      evalCpWhite: 0,
      mateWhite: null,
      winPercentWhite: 50,
      opening: null,
      lines: [],
    });
  }

  return analyzePosition(analyze, parsed.data);
});

app.post("/api/engine/game-review", { config: { rateLimit: { max: 60, timeWindow: "1 minute" } } }, async (request, reply): Promise<GameReviewResponse | { error: string }> => {
  const parsed = GameReviewRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: "PGN invalide ou vide." });
  }
  return runFullGameReview(analyze, parsed.data.pgn);
});

app.get<{ Params: { username: string }; Querystring: { limit?: string } }>(
  "/api/chesscom/profile/:username",
  async (request, reply): Promise<ChessComProfileResponse | { error: string }> => {
    try {
      const limit = Math.min(50, Math.max(5, Number(request.query.limit ?? 20)));
      return await fetchChessComProfileAndGames(request.params.username, limit);
    } catch (err) {
      return reply
        .status(404)
        .send({ error: err instanceof Error ? err.message : "Profil Chess.com introuvable." });
    }
  },
);

app.post("/api/chesscom/scan", { config: { rateLimit: { max: 10, timeWindow: "1 minute" } } }, async (request, reply): Promise<BatchScanResponse | { error: string }> => {
  const parsed = BatchScanRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: "Paramètres du scanner invalides." });
  }
  try {
    return await runBatchDiagnosticScan({
      engines: scanEngines,
      username: parsed.data.username,
      maxGames: parsed.data.maxGames,
    });
  } catch (err) {
    return reply
      .status(400)
      .send({ error: err instanceof Error ? err.message : "Échec du scan Chess.com." });
  }
});

// Bots are open to everyone (2026-12-04); the limit keeps one visitor from taking the whole engine
app.post("/api/engine/bot-move", { config: { rateLimit: { max: 120, timeWindow: "1 minute" } } }, async (request, reply): Promise<BotMoveResponse> => {
  const parsed = BotMoveRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({
      uci: "",
      san: "",
      evalCpWhite: 0,
      source: "style_engine",
      flavorLine: "Configuration de bot invalide.",
    });
  }

  const { fen, movesSan, bot } = parsed.data;
  const tree = new GameTree(fen);
  if (tree.getStatus().isGameOver) {
    return reply.status(400).send({
      uci: "",
      san: "",
      evalCpWhite: 0,
      source: "style_engine",
      flavorLine: "La partie est déjà terminée.",
    });
  }

  // A player's bot: played with its own brain, for its owner and their friends
  if (bot.made) {
    const mine = bots.move(accounts.signedIn(request), bot.made, fen, movesSan);
    if (!mine) return reply.status(404).send({ uci: "", san: "", evalCpWhite: 0, source: "style_engine", flavorLine: "Ce bot n'existe plus." });
    return mine;
  }

  // Human-like bot: Maia's move, Stockfish only for the evaluation shown
  if (bot.engine === "maia1" && maia.available() && !bot.noCapture) {
    const uci = await maia.move(fen, bot.elo);
    const node = uci ? tree.playUci(uci) : null;
    if (uci && node) {
      const quick = await analyze(node.fen, 8, 1).catch(() => null);
      return { uci, san: node.san ?? "", evalCpWhite: quick?.lines[0]?.evalCpWhite ?? 0, source: "style_engine", flavorLine: "" };
    }
  }
  return chooseBotMove(analyze, { fen, movesSan, bot: bot.engine === "maia1" ? { ...bot, engine: "maia2" } : bot });
});

app.post(
  "/api/coach/explain",
  {
    config: {
      rateLimit: {
        max: AI_RATE_LIMIT,
        timeWindow: "1 minute",
      },
    },
  },
  async (request, reply): Promise<AICoachExplainResponse> => {
    // The AI coach is for signed-in players
    if (!accounts.signedIn(request)) {
      return reply.status(401).send({
        provider: "server_asus",
        model: OLLAMA_MODEL,
        explanation: "Le coach IA est réservé aux joueurs connectés : crée ton compte gratuit (sans mot de passe) pour lui poser tes questions.",
      });
    }
    const parsed = AICoachExplainRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        provider: "server_asus",
        model: OLLAMA_MODEL,
        explanation: "Requête invalide envoyée au Coach IA.",
      });
    }

    const enriched = { ...parsed.data };
    if (!enriched.bestMoveSan && !enriched.facts && stockfish.isBinaryPresent()) {
      try {
        const sf = await stockfish.analyze(enriched.fen, 12, 1);
        const top = sf.lines[0];
        if (top) {
          enriched.bestMoveSan = top.bestSan;
          enriched.bestMoveText = describeMove(enriched.fen, top.bestUci);
          enriched.pvSan = top.pvSan;
          enriched.evalCp = top.evalCpWhite;
        }
      } catch {
        // continue
      }
    }

    const { system, user } = buildCoachPrompts(enriched);
    try {
      const res = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          stream: false,
          think: false,
          options: { temperature: 0.2, num_ctx: 4096 },
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
      });
      if (!res.ok) {
        return reply.status(502).send({
          provider: "server_asus",
          model: OLLAMA_MODEL,
          explanation: `Ollama serveur a répondu avec le code ${res.status}.`,
        });
      }
      const data = (await res.json()) as { message?: { content?: string } };
      return {
        provider: "server_asus",
        model: OLLAMA_MODEL,
        explanation: data.message?.content?.trim() ?? "Réponse vide du Coach IA.",
      };
    } catch {
      return reply.status(503).send({
        provider: "server_asus",
        model: OLLAMA_MODEL,
        explanation: "Le moteur Ollama du serveur ASUS est temporairement indisponible.",
      });
    }
  },
);

app.get("/ws", { websocket: true }, (socket, request) => {
  const connection: { socket: WebSocket; ip?: string; client?: string } = {
    socket,
    ip: publicIp(request.ip),
  };
  const connectionId = Math.random().toString(36).slice(2);
  connections.add(connection);
  // Who this socket is, for the activity journal (set on create/join)
  let who: { client?: string; name?: string; version?: string } = {};
  const send = (evt: ServerWsEvent) => {
    if (evt.type === "error") monitor.record({ kind: "rejected", ...who, detail: evt.message.slice(0, 120) });
    if (socket.readyState === 1) {
      socket.send(JSON.stringify(evt));
    }
  };

  socket.on("message", (rawBuf) => {
    try {
      const json = JSON.parse(String(rawBuf));
      const parsed = ClientWsEventSchema.safeParse(json);
      if (!parsed.success) {
        send({ type: "error", message: "Format d'événement WebSocket invalide." });
        return;
      }

      const evt = parsed.data;
      if (evt.type === "ping") {
        send({ type: "pong", ts: evt.ts, serverTime: Date.now() });
        return;
      }

      if (evt.type === "create_room" || evt.type === "join_room" || evt.type === "seek") {
        who = { client: evt.clientId, name: evt.playerName, version: evt.appVersion };
        connection.client = evt.clientId;
        monitor.touch(evt.clientId, { ...who, ip: connection.ip });
        if (blocks.find(evt.clientId, connection.ip)) {
          send({ type: "error", message: BLOCKED_TEXT });
          socket.close(4403, "blocked");
          return;
        }
        if (outdated(evt.appVersion)) {
          send({ type: "error", message: UPDATE_REQUIRED_TEXT });
          socket.close(4426, "update required");
          return;
        }
      }
      if (evt.type === "create_room") {
        // Joining a friend's room is open to all; creating one needs an account
        if (!accounts.userIdOfToken(evt.authToken)) {
          send({ type: "error", message: "Connecte-toi à ton compte GambitLab pour créer une salle. Sans compte, tu peux rejoindre la salle d'un ami avec son code." });
          return;
        }
        if (rooms.size >= MAX_ROOMS) {
          send({ type: "error", message: "Trop de salles ouvertes, réessaie plus tard." });
          return;
        }
        let startTree: GameTree;
        try {
          const variant = evt.variant && evt.variant !== "standard" ? evt.variant : undefined;
          startTree = new GameTree(evt.startFen || (variant ? VARIANTS[variant].fen : undefined), variant);
          if (startTree.getStatus().isGameOver) throw new Error("game over");
        } catch {
          send({ type: "error", message: "Position de départ invalide." });
          return;
        }
        let code = generateRoomCode();
        while (rooms.has(code)) code = generateRoomCode();

        const creatorIsWhite =
          evt.preferredColor === "white"
            ? true
            : evt.preferredColor === "black"
              ? false
              : Math.random() < 0.5;

        const initMs = evt.initialSeconds * 1000;
        const room: LiveRoom = {
          code,
          gameId: `${code}-${Date.now()}`,
          startFen: startTree.root.fen === INITIAL_FEN ? undefined : startTree.root.fen,
          ...(startTree.variant !== "standard" ? { variant: startTree.variant } : {}),
          modeName: evt.modeName?.replace(/[\p{Cc}\p{Cf}]/gu, "") || (startTree.variant !== "standard" ? VARIANTS[startTree.variant].label : undefined),
          tree: startTree,
          movesUci: [],
          movesSan: [],
          whiteSessionId: creatorIsWhite ? evt.sessionId : null,
          blackSessionId: creatorIsWhite ? null : evt.sessionId,
          players: {
            white: creatorIsWhite ? evt.playerName : null,
            black: creatorIsWhite ? null : evt.playerName,
          },
          profiles: {
            white: creatorIsWhite ? ownProfile(evt.profile, evt.authToken) : null,
            black: creatorIsWhite ? null : ownProfile(evt.profile, evt.authToken),
          },
          initialSeconds: evt.initialSeconds,
          incrementSeconds: evt.incrementSeconds,
          whiteMs: initMs,
          blackMs: initMs,
          lastTickAt: null,
          rematchVotes: { white: false, black: false },
          clients: new Map([[socket, { socket, sessionId: evt.sessionId }]]),
          status: "waiting",
          winner: null,
          reason: null,
          emptySince: null,
          chat: [],
          chatLastAt: new Map(),
          creator: who,
        };
        rooms.set(code, room);
        monitor.record({ kind: "room_create", ...who, detail: code });
        broadcastRoom(room);
        return;
      }

      if (evt.type === "seek") {
        const userId = accounts.userIdOfToken(evt.authToken);
        if (!userId) {
          send({ type: "error", message: "Les parties classées demandent un compte GambitLab." });
          return;
        }
        const category = ratingCategory(evt.initialSeconds, evt.incrementSeconds);
        // One seek per account: a new one replaces the old
        for (const [id, s] of seekers) if (s.userId === userId) seekers.delete(id);
        seekers.set(evt.sessionId, {
          socket,
          sessionId: evt.sessionId,
          userId,
          name: accounts.userOf(userId)?.name ?? evt.playerName,
          profile: ownProfile(evt.profile, evt.authToken),
          who,
          initial: evt.initialSeconds,
          inc: evt.incrementSeconds,
          category,
          r: ratings.get(userId, category).r,
          since: Date.now(),
        });
        send({ type: "seeking", category, rating: Math.round(ratings.get(userId, category).r), waiting: seekers.size });
        return;
      }
      if (evt.type === "cancel_seek") {
        if (seekers.get(evt.sessionId)?.socket === socket) seekers.delete(evt.sessionId);
        return;
      }

      if (evt.type === "join_room") {
        const guessers = [`c:${evt.clientId}`, `s:${connectionId}`];
        if (tooManyGuesses(guessers)) {
          send({ type: "error", message: "Trop de codes essayés : attends quelques minutes." });
          return;
        }
        const code = roomKey(evt.roomCode);
        const room = rooms.get(code);
        if (!room) {
          noteFailedJoin(guessers);
          send({ type: "error", message: `Salle ${code} introuvable ou expirée.` });
          return;
        }
        room.clients.set(socket, { socket, sessionId: evt.sessionId });
        room.emptySince = null;

        if (room.whiteSessionId === evt.sessionId) {
          room.players.white = evt.playerName;
        } else if (room.blackSessionId === evt.sessionId) {
          room.players.black = evt.playerName;
        } else if (!room.whiteSessionId) {
          room.whiteSessionId = evt.sessionId;
          room.players.white = evt.playerName;
        } else if (!room.blackSessionId) {
          room.blackSessionId = evt.sessionId;
          room.players.black = evt.playerName;
        }
        if (room.whiteSessionId === evt.sessionId) room.profiles.white = ownProfile(evt.profile, evt.authToken);
        else if (room.blackSessionId === evt.sessionId) room.profiles.black = ownProfile(evt.profile, evt.authToken);

        if (room.whiteSessionId && room.blackSessionId && room.status === "waiting") {
          room.status = "active";
          room.lastTickAt = Date.now();
          monitor.record({ kind: "game_start", ...who, detail: code });
          if (room.creator) monitor.record({ kind: "game_start", ...room.creator, detail: code });
        }
        monitor.record({ kind: "room_join", ...who, detail: code });
        broadcastRoom(room);
        return;
      }

      if (evt.type === "make_move") {
        const code = roomKey(evt.roomCode);
        const room = rooms.get(code);
        if (!room || room.status !== "active") return;

        updateRoomClocks(room);
        if (room.status !== "active") {
          broadcastRoom(room);
          return;
        }

        const statusBefore = room.tree.getStatus();
        const expectedSession =
          statusBefore.turn === "white" ? room.whiteSessionId : room.blackSessionId;
        if (evt.sessionId !== expectedSession) {
          send({ type: "error", message: "Ce n'est pas ton tour de jouer !" });
          return;
        }

        const node = room.tree.playUci(evt.uci);
        if (!node || !node.san) {
          send({ type: "error", message: `Coup illégal refusé : ${evt.uci}` });
          return;
        }

        if (room.movesUci.length > 0 && room.incrementSeconds > 0) {
          if (statusBefore.turn === "white") {
            room.whiteMs += room.incrementSeconds * 1000;
          } else {
            room.blackMs += room.incrementSeconds * 1000;
          }
        }
        room.lastTickAt = Date.now();

        room.movesUci.push(node.uci!);
        room.movesSan.push(node.san);

        const afterStatus = room.tree.getStatus();
        if (afterStatus.variantWinner) {
          room.status = "finished";
          room.winner = afterStatus.variantWinner;
          room.reason = "variant";
          room.lastTickAt = null;
        } else if (afterStatus.isCheckmate) {
          room.status = "finished";
          room.winner = statusBefore.turn;
          room.reason = "checkmate";
          room.lastTickAt = null;
        } else if (afterStatus.isStalemate) {
          room.status = "finished";
          room.winner = "draw";
          room.reason = "stalemate";
          room.lastTickAt = null;
        } else if (afterStatus.isInsufficientMaterial) {
          room.status = "finished";
          room.winner = "draw";
          room.reason = "insufficient";
          room.lastTickAt = null;
        } else if (afterStatus.isThreefoldRepetition || afterStatus.isFiftyMoves) {
          room.status = "finished";
          room.winner = "draw";
          room.reason = afterStatus.isThreefoldRepetition ? "repetition" : "fifty_moves";
          room.lastTickAt = null;
        }

        broadcastRoom(room);
        return;
      }

      if (evt.type === "chat") {
        const room = rooms.get(roomKey(evt.roomCode));
        if (!room) return;
        const color = evt.sessionId === room.whiteSessionId ? "white" : evt.sessionId === room.blackSessionId ? "black" : null;
        if (!color) return; // spectators read, players write
        const now = Date.now();
        if (now - (room.chatLastAt.get(evt.sessionId) ?? 0) < 700) return;
        room.chatLastAt.set(evt.sessionId, now);
        // No control characters, no line breaks: one plain line
        const text = evt.text.replace(/[\p{Cc}\p{Cf}]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 200);
        if (!text) return;
        room.chat.push({ id: (room.chat.at(-1)?.id ?? 0) + 1, sessionId: evt.sessionId, name: room.players[color] ?? (color === "white" ? "Blancs" : "Noirs"), text, at: now });
        if (room.chat.length > 100) room.chat.splice(0, room.chat.length - 100);
        broadcastRoom(room);
        return;
      }

      if (evt.type === "resign") {
        const code = roomKey(evt.roomCode);
        const room = rooms.get(code);
        if (!room || room.status !== "active") return;
        if (evt.sessionId === room.whiteSessionId) {
          room.status = "finished";
          room.winner = "black";
          room.reason = "resign";
          room.lastTickAt = null;
          broadcastRoom(room);
        } else if (evt.sessionId === room.blackSessionId) {
          room.status = "finished";
          room.winner = "white";
          room.reason = "resign";
          room.lastTickAt = null;
          broadcastRoom(room);
        }
        return;
      }

      if (evt.type === "rematch") {
        const code = roomKey(evt.roomCode);
        const room = rooms.get(code);
        if (!room || room.status !== "finished") return;

        // Require BOTH White AND Black to accept rematch (2/2)
        if (evt.sessionId === room.whiteSessionId) {
          room.rematchVotes.white = true;
        } else if (evt.sessionId === room.blackSessionId) {
          room.rematchVotes.black = true;
        } else {
          return;
        }

        if (room.rematchVotes.white && room.rematchVotes.black) {
          const prevWhiteSess = room.whiteSessionId;
          const prevWhiteName = room.players.white;
          room.whiteSessionId = room.blackSessionId;
          room.players.white = room.players.black;
          room.blackSessionId = prevWhiteSess;
          room.players.black = prevWhiteName;
          room.profiles = { white: room.profiles.black, black: room.profiles.white };
          room.gameId = `${code}-${Date.now()}`;
          if (room.rated) {
            const r = room.rated;
            const [w, b] = [r.black, r.white];
            room.rated = {
              category: r.category,
              white: w,
              black: b,
              ratings: { white: Math.round(ratings.get(w, r.category).r), black: Math.round(ratings.get(b, r.category).r) },
            };
          }

          room.tree = new GameTree(room.startFen, room.variant);
          room.movesUci = [];
          room.movesSan = [];
          room.whiteMs = room.initialSeconds * 1000;
          room.blackMs = room.initialSeconds * 1000;
          room.lastTickAt = Date.now();
          room.rematchVotes = { white: false, black: false };
          room.status = room.whiteSessionId && room.blackSessionId ? "active" : "waiting";
          room.winner = null;
          room.reason = null;
        }
        broadcastRoom(room);
      }
    } catch {
      send({ type: "error", message: "Message JSON invalide." });
    }
  });

  socket.on("close", () => {
    connections.delete(connection);
    for (const [id, s] of seekers) if (s.socket === socket) seekers.delete(id);
    if (who.client || who.name) monitor.record({ kind: "disconnect", ...who });
    for (const room of rooms.values()) {
      if (room.clients.delete(socket) && room.clients.size === 0) room.emptySince = Date.now();
    }
  });
});

// Proxies drop silent WebSockets after 45-90 s: long thinks must not disconnect players
setInterval(() => {
  for (const client of app.websocketServer.clients) client.ping();
}, 25_000);

restoreRooms();
await app.listen({ host: HOST, port: PORT });
app.log.info(`GambitLab Server v${SERVER_VERSION} listening on http://${HOST}:${PORT}`);
