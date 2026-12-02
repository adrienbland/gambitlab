import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import websocket from "@fastify/websocket";
import type { WebSocket } from "ws";
import { GameTree } from "@gambitlab/chess-core";
import { buildCoachPrompts } from "@gambitlab/ai-coach";
import {
  AICoachExplainRequestSchema,
  ClientWsEventSchema,
  type AICoachExplainResponse,
  type ServerHealthStatus,
  type ServerWsEvent,
} from "@gambitlab/protocol";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const HOST = process.env.SERVER_HOST ?? "0.0.0.0";
const PORT = Number(process.env.SERVER_PORT ?? 4100);
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434").replace(/\/$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_DEFAULT_MODEL ?? "qwen2.5:7b";
const AI_RATE_LIMIT = Number(process.env.AI_RATE_LIMIT_PER_MIN ?? 20);

interface LiveRoom {
  code: string;
  tree: GameTree;
  movesUci: string[];
  players: { white?: string; black?: string };
  clients: Set<WebSocket>;
  status: "waiting" | "active" | "finished";
}

const rooms = new Map<string, LiveRoom>();

function generateRoomCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `GL-${digits}`;
}

function broadcastRoom(room: LiveRoom): void {
  const payload: ServerWsEvent = {
    type: "room_state",
    roomCode: room.code,
    fen: room.tree.current.fen,
    movesUci: room.movesUci,
    players: room.players,
    status: room.status,
  };
  const raw = JSON.stringify(payload);
  for (const client of room.clients) {
    if (client.readyState === 1) {
      client.send(raw);
    }
  }
}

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
    version: "0.1.0",
    activeRooms: rooms.size,
    ollamaAvailable,
    ollamaModel: OLLAMA_MODEL,
    uptimeSeconds: Math.floor(process.uptime()),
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

    const { system, user } = buildCoachPrompts(parsed.data);
    try {
      const res = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          stream: false,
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

        const room: LiveRoom = {
          code,
          tree: new GameTree(),
          movesUci: [],
          players: { white: evt.playerName },
          clients: new Set([socket]),
          status: "waiting",
        };
        rooms.set(code, room);
        broadcastRoom(room);
        return;
      }

      if (evt.type === "join_room") {
        const code = evt.roomCode.toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          send({ type: "error", message: `Salle ${code} introuvable.` });
          return;
        }
        room.clients.add(socket);
        if (!room.players.black && room.players.white !== evt.playerName) {
          room.players.black = evt.playerName;
          room.status = "active";
        }
        broadcastRoom(room);
        return;
      }

      if (evt.type === "make_move") {
        const code = evt.roomCode.toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          send({ type: "error", message: `Salle ${code} introuvable.` });
          return;
        }
        const node = room.tree.playUci(evt.uci);
        if (!node) {
          send({ type: "error", message: `Coup illégal refusé par le serveur : ${evt.uci}` });
          return;
        }
        room.movesUci.push(evt.uci);
        if (room.tree.getStatus().isGameOver) {
          room.status = "finished";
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
app.log.info(`GambitLab Server listening on http://${HOST}:${PORT}`);
