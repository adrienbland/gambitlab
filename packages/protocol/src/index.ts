import { z } from "zod";

// ============================================================================
// 1. Bot Engine & Playstyle Matrix (Elo x Playstyle)
// ============================================================================

export const BotPlaystyleSchema = z.enum([
  "human_balanced",
  "aggressive",
  "defensive",
  "tricky",
  "positional",
  "grinder",
  "chaotic",
]);
export type BotPlaystyle = z.infer<typeof BotPlaystyleSchema>;

export interface PlaystyleMetadata {
  id: BotPlaystyle;
  label: string;
  emoji: string;
  tagline: string;
  contempt: number;
  weights: {
    kingAttack: number;
    solidity: number;
    tacticalTension: number;
    simplification: number;
  };
}

export const BOT_PLAYSTYLE_CATALOG: Record<BotPlaystyle, PlaystyleMetadata> = {
  human_balanced: {
    id: "human_balanced",
    label: "Équilibré (Humain)",
    emoji: "🎯",
    tagline: "Joue des coups naturels typiques d'un vrai joueur humain de cet Elo.",
    contempt: 0,
    weights: { kingAttack: 1.0, solidity: 1.0, tacticalTension: 1.0, simplification: 1.0 },
  },
  aggressive: {
    id: "aggressive",
    label: "Agressif / Attaque Roi",
    emoji: "⚔️",
    tagline: "Cherche l'initiative, les sacrifices de pions et l'assaut direct sur le roque.",
    contempt: 35,
    weights: { kingAttack: 1.9, solidity: 0.6, tacticalTension: 1.5, simplification: 0.3 },
  },
  defensive: {
    id: "defensive",
    label: "Défensif / Muraille",
    emoji: "🛡️",
    tagline: "Bétonne sa structure, neutralise les menaces et punit les sur-extensions.",
    contempt: -15,
    weights: { kingAttack: 0.5, solidity: 2.0, tacticalTension: 0.6, simplification: 1.5 },
  },
  tricky: {
    id: "tricky",
    label: "Gambit / Piégeur",
    emoji: "🧨",
    tagline: "Privilégie les ouvertures piégeuses (Stafford, Evans, Gambit Roi) et complications.",
    contempt: 45,
    weights: { kingAttack: 1.7, solidity: 0.5, tacticalTension: 2.0, simplification: 0.2 },
  },
  positional: {
    id: "positional",
    label: "Positionnel / Classique",
    emoji: "♟️",
    tagline: "Contrôle du centre, cases faibles, paire de fous et pression stratégique.",
    contempt: 10,
    weights: { kingAttack: 0.9, solidity: 1.7, tacticalTension: 0.8, simplification: 1.1 },
  },
  grinder: {
    id: "grinder",
    label: "Technicien de Finales",
    emoji: "⏳",
    tagline: "Convertit le moindre micro-avantage en finale technique chirurgicale.",
    contempt: 15,
    weights: { kingAttack: 0.6, solidity: 1.5, tacticalTension: 0.6, simplification: 2.0 },
  },
  chaotic: {
    id: "chaotic",
    label: "Chaotique",
    emoji: "🌪️",
    tagline: "Maximise le déséquilibre matériel et garde un maximum de pièces sous tension.",
    contempt: 50,
    weights: { kingAttack: 1.6, solidity: 0.3, tacticalTension: 2.0, simplification: 0.1 },
  },
};

export const BotConfigSchema = z.object({
  engine: z.enum(["maia2", "stockfish17"]),
  elo: z.number().int().min(400).max(3200),
  adaptive: z.boolean().default(false),
  playstyle: BotPlaystyleSchema.default("human_balanced"),
});
export type BotConfig = z.infer<typeof BotConfigSchema>;

// ============================================================================
// 2. Stockfish UCI Analysis & Bot Move Contracts
// ============================================================================

export const MoveClassificationSchema = z.enum([
  "brilliant",
  "great",
  "best",
  "good",
  "inaccuracy",
  "mistake",
  "blunder",
  "missed_win",
]);
export type MoveClassification = z.infer<typeof MoveClassificationSchema>;

export interface EngineLine {
  multipv: number;
  /** Evaluation in centipawns from WHITE's perspective */
  evalCpWhite: number;
  /** Mate in N moves from WHITE's perspective (+N White mates, -N Black mates) */
  mateWhite: number | null;
  bestUci: string;
  bestSan: string;
  pvUci: string[];
  pvSan: string[];
}

export const EngineAnalyzeRequestSchema = z.object({
  fen: z.string().min(10),
  depth: z.number().int().min(4).max(22).default(13),
  multipv: z.number().int().min(1).max(6).default(3),
  movesSan: z.array(z.string()).optional(),
});
export type EngineAnalyzeRequest = z.infer<typeof EngineAnalyzeRequestSchema>;

export interface EngineAnalyzeResponse {
  fen: string;
  turn: "white" | "black";
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
  opening: { eco: string; name: string } | null;
  lines: EngineLine[];
}

export const BotMoveRequestSchema = z.object({
  fen: z.string().min(10),
  movesSan: z.array(z.string()).default([]),
  bot: BotConfigSchema,
});
export type BotMoveRequest = z.infer<typeof BotMoveRequestSchema>;

export interface BotMoveResponse {
  uci: string;
  san: string;
  evalCpWhite: number;
  source: "opening_book" | "style_engine";
  flavorLine: string;
}

// ============================================================================
// 3. Multi-Provider AI Coach Contracts
// ============================================================================

export const AIProviderModeSchema = z.enum([
  "server_asus",
  "local_ollama",
  "byok_cloud",
  "disabled",
]);
export type AIProviderMode = z.infer<typeof AIProviderModeSchema>;

export const AICoachExplainRequestSchema = z.object({
  fen: z.string().min(10),
  lastMoveSan: z.string().optional(),
  bestMoveSan: z.string().optional(),
  pvSan: z.array(z.string()).optional(),
  openingName: z.string().optional(),
  evalCp: z.number().optional(),
  classification: MoveClassificationSchema.optional(),
  question: z.string().max(1000).optional(),
  hintLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
});
export type AICoachExplainRequest = z.infer<typeof AICoachExplainRequestSchema>;

export interface AICoachExplainResponse {
  provider: AIProviderMode;
  model: string;
  explanation: string;
}

// ============================================================================
// 4. WebSocket Multiplayer Protocol (Session-based, Clocks & Rematch)
// ============================================================================

export const ClientWsEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("ping"), ts: z.number() }),
  z.object({
    type: z.literal("create_room"),
    sessionId: z.string().min(4).max(64),
    playerName: z.string().min(1).max(32),
    initialSeconds: z.number().int().min(30).max(10800).default(300),
    incrementSeconds: z.number().int().min(0).max(60).default(2),
    preferredColor: z.enum(["white", "black", "random"]).default("random"),
  }),
  z.object({
    type: z.literal("join_room"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string().min(4).max(12),
    playerName: z.string().min(1).max(32),
  }),
  z.object({
    type: z.literal("make_move"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string(),
    uci: z.string().min(4).max(5),
  }),
  z.object({
    type: z.literal("resign"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string(),
  }),
  z.object({
    type: z.literal("rematch"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string(),
  }),
]);
export type ClientWsEvent = z.infer<typeof ClientWsEventSchema>;

export type GameOverReason = "checkmate" | "stalemate" | "timeout" | "resign" | "insufficient";

export interface RoomStatePayload {
  type: "room_state";
  roomCode: string;
  fen: string;
  movesUci: string[];
  movesSan: string[];
  players: { white: string | null; black: string | null };
  yourColor: "white" | "black" | "spectator";
  clocks: {
    whiteMs: number;
    blackMs: number;
    initialSeconds: number;
    incrementSeconds: number;
    activeColor: "white" | "black" | null;
    serverNow: number;
  };
  status: "waiting" | "active" | "finished";
  winner: "white" | "black" | "draw" | null;
  reason: GameOverReason | null;
}

export type ServerWsEvent =
  | { type: "pong"; ts: number; serverTime: number }
  | RoomStatePayload
  | { type: "error"; message: string };

export interface ServerHealthStatus {
  status: "ok";
  service: "gambitlab-server";
  version: string;
  activeRooms: number;
  stockfishAvailable: boolean;
  ollamaAvailable: boolean;
  ollamaModel: string;
  uptimeSeconds: number;
}
