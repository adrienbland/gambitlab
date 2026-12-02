import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import websocket from "@fastify/websocket";
import type { WebSocket } from "ws";
import {
  describeMove,
  cpToWinPercent,
  detectOpening,
  GameTree,
  pickStyleBookSan,
  selectStyledMove,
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
  type RoomStatePayload,
  type ServerHealthStatus,
  type ServerWsEvent,
} from "@gambitlab/protocol";
import { resolveDefaultStockfishPath, StockfishPool } from "./stockfish.js";
import {
  fetchChessComProfileAndGames,
  runBatchDiagnosticScan,
  runFullGameReview,
} from "./review-scanner.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../..");
dotenv.config({ path: path.resolve(REPO_ROOT, ".env") });

const HOST = process.env.SERVER_HOST ?? "0.0.0.0";
const PORT = Number(process.env.SERVER_PORT ?? 4100);
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434").replace(/\/$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_DEFAULT_MODEL ?? "qwen2.5:7b";
const AI_RATE_LIMIT = Number(process.env.AI_RATE_LIMIT_PER_MIN ?? 30);

const stockfish = new StockfishPool(
  process.env.STOCKFISH_BIN_PATH ?? resolveDefaultStockfishPath(REPO_ROOT),
);

interface RoomClient {
  socket: WebSocket;
  sessionId: string;
}

interface LiveRoom {
  code: string;
  gameId: string;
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
}

const rooms = new Map<string, LiveRoom>();

function generateRoomCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `GL-${digits}`;
}

function updateRoomClocks(room: LiveRoom): void {
  if (room.status !== "active" || room.lastTickAt === null) return;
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
      status: room.status,
      winner: room.winner,
      reason: room.reason,
    };
    socket.send(JSON.stringify(payload));
  }
}

setInterval(() => {
  for (const room of rooms.values()) {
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

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(rateLimit, { global: false });
await app.register(websocket);

app.get("/api/health", async (): Promise<ServerHealthStatus> => {
  const ollamaAvailable = await checkOllamaStatus();
  return {
    status: "ok",
    service: "gambitlab-server",
    version: "0.4.0",
    activeRooms: rooms.size,
    stockfishAvailable: stockfish.isBinaryPresent(),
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

  const { fen, depth, multipv, movesSan } = parsed.data;
  const opening = movesSan ? detectOpening(movesSan) : null;
  const result = await stockfish.analyze(fen, depth, multipv);
  const top = result.lines[0];
  const evalCpWhite = top?.evalCpWhite ?? 0;
  const mateWhite = top?.mateWhite ?? null;

  return {
    fen,
    turn: result.turn,
    evalCpWhite,
    mateWhite,
    winPercentWhite: cpToWinPercent(evalCpWhite),
    opening,
    lines: result.lines,
  };
});

app.post("/api/engine/game-review", async (request, reply): Promise<GameReviewResponse | { error: string }> => {
  const parsed = GameReviewRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: "PGN invalide ou vide." });
  }
  return runFullGameReview(stockfish, parsed.data.pgn);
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

app.post("/api/chesscom/scan", async (request, reply): Promise<BatchScanResponse | { error: string }> => {
  const parsed = BatchScanRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: "Paramètres du scanner invalides." });
  }
  try {
    return await runBatchDiagnosticScan({
      stockfish,
      ollamaUrl: OLLAMA_BASE_URL,
      ollamaModel: OLLAMA_MODEL,
      username: parsed.data.username,
      maxGames: parsed.data.maxGames,
    });
  } catch (err) {
    return reply
      .status(400)
      .send({ error: err instanceof Error ? err.message : "Échec du scan Chess.com." });
  }
});

app.post("/api/engine/bot-move", async (request, reply): Promise<BotMoveResponse> => {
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

  const bookSan = pickStyleBookSan(movesSan, bot.playstyle);
  if (bookSan) {
    const testNode = tree.playSan(bookSan);
    if (testNode && testNode.uci && testNode.san) {
      const quick = await stockfish.analyze(testNode.fen, 8, 1);
      return {
        uci: testNode.uci,
        san: testNode.san,
        evalCpWhite: quick.lines[0]?.evalCpWhite ?? 0,
        source: "opening_book",
        flavorLine: `Ouverture favorite (${bot.playstyle}) : ${testNode.san}`,
      };
    }
  }

  const searchDepth = bot.elo < 1000 ? 6 : bot.elo < 1700 ? 9 : bot.elo < 2300 ? 12 : 15;
  const analysis = await stockfish.analyze(fen, searchDepth, 6);
  const sign = analysis.turn === "white" ? 1 : -1;

  const candidates = analysis.lines.map((l) => ({
    uci: l.bestUci,
    evalCpMover: l.evalCpWhite * sign,
  }));

  const styled = selectStyledMove(fen, candidates, bot);
  if (!styled) {
    const fallback = analysis.lines[0]!;
    return {
      uci: fallback.bestUci,
      san: fallback.bestSan,
      evalCpWhite: fallback.evalCpWhite,
      source: "style_engine",
      flavorLine: "À toi de jouer !",
    };
  }

  const matchingLine = analysis.lines.find((l) => l.bestUci === styled.uci) ?? analysis.lines[0];
  return {
    uci: styled.uci,
    san: styled.san,
    evalCpWhite: matchingLine?.evalCpWhite ?? 0,
    source: "style_engine",
    flavorLine: styled.flavorLine,
  };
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
    const parsed = AICoachExplainRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        provider: "server_asus",
        model: OLLAMA_MODEL,
        explanation: "Requête invalide envoyée au Coach IA.",
      });
    }

    const enriched = { ...parsed.data };
    if (!enriched.bestMoveSan && stockfish.isBinaryPresent()) {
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
          options: { temperature: 0.2 },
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

app.get("/ws", { websocket: true }, (socket) => {
  const send = (evt: ServerWsEvent) => {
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

      if (evt.type === "create_room") {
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
          tree: new GameTree(),
          movesUci: [],
          movesSan: [],
          whiteSessionId: creatorIsWhite ? evt.sessionId : null,
          blackSessionId: creatorIsWhite ? null : evt.sessionId,
          players: {
            white: creatorIsWhite ? evt.playerName : null,
            black: creatorIsWhite ? null : evt.playerName,
          },
          profiles: {
            white: creatorIsWhite ? (evt.profile ?? null) : null,
            black: creatorIsWhite ? null : (evt.profile ?? null),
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
        };
        rooms.set(code, room);
        broadcastRoom(room);
        return;
      }

      if (evt.type === "join_room") {
        const code = evt.roomCode.toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          send({ type: "error", message: `Salle ${code} introuvable ou expirée.` });
          return;
        }
        room.clients.set(socket, { socket, sessionId: evt.sessionId });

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
        if (room.whiteSessionId === evt.sessionId) room.profiles.white = evt.profile ?? null;
        else if (room.blackSessionId === evt.sessionId) room.profiles.black = evt.profile ?? null;

        if (room.whiteSessionId && room.blackSessionId && room.status === "waiting") {
          room.status = "active";
          room.lastTickAt = Date.now();
        }
        broadcastRoom(room);
        return;
      }

      if (evt.type === "make_move") {
        const code = evt.roomCode.toUpperCase();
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
        if (afterStatus.isCheckmate) {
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
        }

        broadcastRoom(room);
        return;
      }

      if (evt.type === "resign") {
        const code = evt.roomCode.toUpperCase();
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
        const code = evt.roomCode.toUpperCase();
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

          room.tree = new GameTree();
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
    for (const [code, room] of rooms) {
      room.clients.delete(socket);
      if (room.clients.size === 0) {
        rooms.delete(code);
      }
    }
  });
});

await app.listen({ host: HOST, port: PORT });
app.log.info(`GambitLab Server v0.4.0 listening on http://${HOST}:${PORT}`);
