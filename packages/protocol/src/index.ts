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
    tagline: "Joue des coups naturels typiques d'un vrai joueur humain de cet Elo.",
    contempt: 0,
    weights: { kingAttack: 1.0, solidity: 1.0, tacticalTension: 1.0, simplification: 1.0 },
  },
  aggressive: {
    id: "aggressive",
    label: "Agressif / Attaque Roi",
    tagline: "Cherche l'initiative, les sacrifices de pions et l'assaut direct sur le roque.",
    contempt: 35,
    weights: { kingAttack: 1.8, solidity: 0.6, tacticalTension: 1.5, simplification: 0.4 },
  },
  defensive: {
    id: "defensive",
    label: "Défensif / Muraille",
    tagline: "Bétonne sa structure, neutralise les menaces et punit les sur-extensions.",
    contempt: -15,
    weights: { kingAttack: 0.6, solidity: 1.9, tacticalTension: 0.6, simplification: 1.4 },
  },
  tricky: {
    id: "tricky",
    label: "Gambit / Piégeur",
    tagline: "Privilégie les ouvertures piégeuses (Stafford, Evans, Gambit Roi) et complications.",
    contempt: 45,
    weights: { kingAttack: 1.6, solidity: 0.5, tacticalTension: 1.9, simplification: 0.3 },
  },
  positional: {
    id: "positional",
    label: "Positionnel / Classique",
    tagline: "Contrôle du centre, cases faibles, paire de fous et pression stratégique.",
    contempt: 10,
    weights: { kingAttack: 0.9, solidity: 1.6, tacticalTension: 0.8, simplification: 1.1 },
  },
  grinder: {
    id: "grinder",
    label: "Technicien de Finales",
    tagline: "Convertit le moindre micro-avantage en finale technique chirurgicale.",
    contempt: 15,
    weights: { kingAttack: 0.7, solidity: 1.5, tacticalTension: 0.7, simplification: 1.9 },
  },
  chaotic: {
    id: "chaotic",
    label: "Chaotique",
    tagline: "Maximise le déséquilibre matériel et garde un maximum de pièces sous tension.",
    contempt: 50,
    weights: { kingAttack: 1.5, solidity: 0.4, tacticalTension: 2.0, simplification: 0.2 },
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
// 2. Move Classification & Engine Analysis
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
// 4. WebSocket Multiplayer Protocol
// ============================================================================

export const ClientWsEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("ping"), ts: z.number() }),
  z.object({
    type: z.literal("create_room"),
    playerName: z.string().min(1).max(32),
    initialSeconds: z.number().int().min(30).max(10800).default(600),
    incrementSeconds: z.number().int().min(0).max(60).default(0),
  }),
  z.object({
    type: z.literal("join_room"),
    roomCode: z.string().min(4).max(12),
    playerName: z.string().min(1).max(32),
  }),
  z.object({
    type: z.literal("make_move"),
    roomCode: z.string(),
    uci: z.string().min(4).max(5),
  }),
]);
export type ClientWsEvent = z.infer<typeof ClientWsEventSchema>;

export type ServerWsEvent =
  | { type: "pong"; ts: number; serverTime: number }
  | {
      type: "room_state";
      roomCode: string;
      fen: string;
      movesUci: string[];
      players: { white?: string; black?: string };
      status: "waiting" | "active" | "finished";
    }
  | { type: "error"; message: string };

export interface ServerHealthStatus {
  status: "ok";
  service: "gambitlab-server";
  version: string;
  activeRooms: number;
  ollamaAvailable: boolean;
  ollamaModel: string;
  uptimeSeconds: number;
}
