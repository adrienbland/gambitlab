import { z } from "zod";
import type { StorySummary } from "./titles.js";

// In the app (browser, Tauri), the security policy forbids eval: tell zod not to probe for it,
// otherwise its test shows a CSP warning in the console. The server keeps the fast path.
if ("document" in globalThis) z.config({ jitless: true });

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
    weights: { kingAttack: 2.2, solidity: 0.4, tacticalTension: 1.6, simplification: 0.1 },
  },
  defensive: {
    id: "defensive",
    label: "Défensif / Muraille",
    emoji: "🛡️",
    tagline: "Bétonne sa structure, roque tôt, neutralise les menaces et punit les sur-extensions.",
    contempt: -15,
    weights: { kingAttack: 0.4, solidity: 2.3, tacticalTension: 0.5, simplification: 1.5 },
  },
  tricky: {
    id: "tricky",
    label: "Gambit / Piégeur",
    emoji: "🧨",
    tagline: "Privilégie les ouvertures piégeuses (Stafford, Evans, Gambit Roi) et complications.",
    contempt: 45,
    weights: { kingAttack: 1.8, solidity: 0.4, tacticalTension: 2.3, simplification: 0.1 },
  },
  positional: {
    id: "positional",
    label: "Positionnel / Classique",
    emoji: "♟️",
    tagline: "Contrôle du centre, cases faibles, développement harmonieux et pression stratégique.",
    contempt: 10,
    weights: { kingAttack: 0.8, solidity: 1.9, tacticalTension: 0.8, simplification: 1.1 },
  },
  grinder: {
    id: "grinder",
    label: "Technicien de Finales",
    emoji: "⏳",
    tagline: "Échange les dames et convertit le moindre micro-avantage en finale chirurgicale.",
    contempt: 15,
    weights: { kingAttack: 0.4, solidity: 1.6, tacticalTension: 0.4, simplification: 2.4 },
  },
  chaotic: {
    id: "chaotic",
    label: "Chaotique",
    emoji: "🌪️",
    tagline: "Maximise le déséquilibre matériel et garde un maximum de pièces sous tension.",
    contempt: 50,
    weights: { kingAttack: 1.7, solidity: 0.2, tacticalTension: 2.4, simplification: 0.0 },
  },
};

/** What a player's bot likes to do: the sliders of the workshop, and what training changes. */
export const BOT_TRAITS = ["attack", "checks", "sacrifice", "trades", "pawns", "flanks", "center", "develop", "queen", "retreat", "king"] as const;
export type BotTrait = (typeof BOT_TRAITS)[number];
/** Furthest a slider goes, either way */
export const TRAIT_MAX = 3;

export const BotBrainSchema = z.object({
  /** How much it listens to Maia, the network that plays like people: 0 (a machine) to 2 */
  humanity: z.number().min(0).max(2),
  traits: z.partialRecord(z.enum(BOT_TRAITS), z.number().min(-TRAIT_MAX).max(TRAIT_MAX)),
  /** Stronger or weaker than its level, in Elo, by phase */
  phases: z.object({ opening: z.number().min(-600).max(600), middle: z.number().min(-600).max(600), end: z.number().min(-600).max(600) }),
  /** Chance to play a move of its opening book when it has one there: 0 to 1 */
  loyalty: z.number().min(0).max(1),
  /** The Maia network it learned with (1100 to 1900); without it, the one of its level */
  net: z.number().int().min(1100).max(1900).optional(),
});
export type BotBrain = z.infer<typeof BotBrainSchema>;
export const DEFAULT_BRAIN: BotBrain = { humanity: 1, traits: {}, phases: { opening: 0, middle: 0, end: 0 }, loyalty: 0.8 };

export const BotConfigSchema = z.object({
  /** "maia1": human-like bot (Maia, 1100 to 1900), played by the server */
  engine: z.enum(["maia2", "stockfish17", "maia1"]),
  elo: z.number().int().min(400).max(3200),
  adaptive: z.boolean().default(false),
  playstyle: BotPlaystyleSchema.default("human_balanced"),
  /** Story boss rule (Grimault): the bot plays no capture */
  noCapture: z.boolean().optional(),
  /** A bot made by a player: its id. The server plays it (its brain never leaves it) */
  made: z.string().max(40).optional(),
});
export type BotConfig = z.infer<typeof BotConfigSchema>;

// ---------------------------------------------------------------- Bots made by players

/** Its face: ids of drawings of the app (an unknown one falls back to the first) */
export const BotLookSchema = z.object({
  head: z.string().max(24),
  color: z.string().max(24),
  hat: z.string().max(24).default("none"),
  item: z.string().max(24).default("none"),
});
export type BotLook = z.infer<typeof BotLookSchema>;

export const BOT_MOMENTS = ["hello", "check", "capture", "hurt", "win", "loss"] as const;
export type BotMoment = (typeof BOT_MOMENTS)[number];

/** What the player decides; the rest (rating, record, versions) belongs to the server. */
export const MadeBotInputSchema = z.object({
  name: z.string().trim().min(2).max(24),
  /** "le roi du gambit" */
  role: z.string().trim().max(40).default(""),
  look: BotLookSchema,
  lines: z.partialRecord(z.enum(BOT_MOMENTS), z.string().trim().max(120)).default({}),
  elo: z.number().int().min(400).max(3000),
  brain: BotBrainSchema,
  /** Openings it learned on purpose: ids of REPERTOIRE */
  repertoire: z.array(z.string().max(24)).max(24).default([]),
  /** Friends can play it and enter it in a tournament */
  shared: z.boolean().default(true),
  /** Learns by itself from its owner's new games, at night */
  autoLearn: z.boolean().default(false),
});
export type MadeBotInput = z.infer<typeof MadeBotInputSchema>;

export interface MadeBot extends MadeBotInput {
  id: string;
  mine: boolean;
  /** Whose it is, for a friend's bot */
  owner?: string;
  /** From tournaments, against bots whose level is known */
  rating: number;
  record: { wins: number; draws: number; losses: number };
  version: number;
  /** Games it learned from, all lessons together */
  learned: number;
  /** Positions of its opening book */
  book: number;
  createdAt: number;
  updatedAt: number;
}

/** What a lesson changed: marks on games kept aside, that it did not learn from */
export interface LessonReport {
  games: number;
  positions: number;
  /** Positions of the exam; 0 when there were too few games to keep some aside */
  exam: number;
  /** Share of the moves guessed, before and after */
  guessed: [number, number];
  /** How likely it finds the moves really played, on average (0 to 1), before and after */
  likely: [number, number];
  elo: [number, number];
}
export interface BotVersion {
  n: number;
  at: number;
  elo: number;
  brain: BotBrain;
  book: number;
  /** The lesson it came from; none for the first one */
  report?: LessonReport;
}

/** Someone in a tournament: a made bot, or a resident of the domain at a chosen level */
export const ContestantSchema = z.union([
  z.object({ made: z.string().max(40) }),
  z.object({ playstyle: BotPlaystyleSchema, elo: z.number().int().min(400).max(3000) }),
]);
export type Contestant = z.infer<typeof ContestantSchema>;
export const ArenaRequestSchema = z.object({
  players: z.array(ContestantSchema).min(2).max(8),
  /** Games between each pair, colours in turn */
  games: z.number().int().min(1).max(20),
});
export type ArenaRequest = z.infer<typeof ArenaRequestSchema>;
export const ARENA_MAX_GAMES = 60;

export interface ArenaPlayer {
  name: string;
  elo: number;
  look?: BotLook;
  playstyle?: BotPlaystyle;
  made?: string;
  /** Rating before and after, for the bots of whoever launched it */
  rating?: [number, number];
}
export interface ArenaGame {
  white: number;
  black: number;
  /** Winner's side, "draw", or null while it is waiting to be played */
  result: "white" | "black" | "draw" | null;
  reason: string;
  /** SAN moves separated by spaces */
  moves: string;
}
export type LessonSource =
  | { from: "games"; games: Array<{ pgn: string; side: "white" | "black" }> }
  | { from: "chesscom"; username: string }
  | { from: "pgn"; text: string; player: string };

export interface BotRun {
  id: string;
  kind: "lesson" | "arena";
  status: "waiting" | "running" | "done" | "failed" | "stopped";
  /** 0 to 1 */
  progress: number;
  at: number;
  error?: string;
  bot?: string;
  report?: LessonReport;
  players?: ArenaPlayer[];
  games?: ArenaGame[];
}
export interface BotsState {
  mine: MadeBot[];
  friends: MadeBot[];
  runs: BotRun[];
}
export const MAX_BOTS = 12;

// ============================================================================
// 2. Stockfish UCI Analysis, Full Game Review & Bot Contracts
// ============================================================================

export const MoveClassificationSchema = z.enum([
  /** A known opening move (theory), not judged */
  "book",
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
  evalCpWhite: number;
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

export const GameReviewRequestSchema = z.object({
  pgn: z.string().min(2).max(50000),
});
export type GameReviewRequest = z.infer<typeof GameReviewRequestSchema>;

export interface ReviewedPly {
  ply: number;
  mover: "white" | "black";
  san: string;
  uci: string;
  fenBefore: string;
  fenAfter: string;
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
  accuracy: number;
  classification: MoveClassification;
  bestSan: string;
  bestUci: string;
  playedText: string;
  bestText: string;
  commentFr: string;
}

export interface SideReviewSummary {
  accuracy: number;
  /** Known opening moves (since 0.7.8) */
  book?: number;
  best: number;
  good: number;
  inaccuracy: number;
  mistake: number;
  blunder: number;
}

export interface GameReviewResponse {
  headers: {
    white: string;
    black: string;
    whiteElo?: string;
    blackElo?: string;
    result?: string;
    date?: string;
  };
  opening: { eco: string; name: string } | null;
  whiteSummary: SideReviewSummary;
  blackSummary: SideReviewSummary;
  plies: ReviewedPly[];
}

// ============================================================================
// 3. Chess.com Profile & 50-Game Batch Diagnostic Scanner (Phase 3)
// ============================================================================

export interface ChessComGameSummary {
  id: string;
  url: string;
  white: string;
  black: string;
  whiteRating: number;
  blackRating: number;
  resultText: string;
  playerWon: boolean | null;
  playerColor: "white" | "black";
  timeClass: string;
  /** Rated game; false for a friendly (unrated) one. Sent since 0.7.10 */
  rated?: boolean;
  endTime: number;
  /** How it ended, from the player's side: "checkmated", "timeout", "resigned", "agreed"... or the opponent's when the player won */
  endReason?: string;
  pgn: string;
}

export interface ChessComProfileResponse {
  username: string;
  avatar?: string;
  title?: string;
  country?: string;
  ratings: {
    bullet?: number;
    blitz?: number;
    rapid?: number;
  };
  recentGames: ChessComGameSummary[];
}

export const BatchScanRequestSchema = z.object({
  username: z.string().min(2).max(40),
  maxGames: z.number().int().min(5).max(50).default(25),
});
export type BatchScanRequest = z.infer<typeof BatchScanRequestSchema>;

export interface OpeningDiagnosticStat {
  eco: string;
  name: string;
  games: number;
  winRatePct: number;
  avgEvalMove10Cp: number;
}

export interface CriticalBlunderPuzzle {
  gameLabel: string;
  moveNumber: number;
  playerColor: "white" | "black";
  fenBefore: string;
  playedSan: string;
  bestSan: string;
  bestUci: string;
  evalDropPawns: number;
  phase: "opening" | "middlegame" | "endgame";
  /** Since 0.7.7: the move played, and the player's chances of winning before and after it (%) */
  playedUci?: string;
  winBefore?: number;
  winAfter?: number;
}

/** Score of a subset of games: 1 per win, 0.5 per draw, as a percentage. */
export interface ScanSplit {
  games: number;
  scorePct: number;
  accuracy: number;
}

/** One analysed game, from the player's side. */
export interface ScanGame {
  id: string;
  url: string;
  endTime: number;
  timeClass: string;
  color: "white" | "black";
  opponent: string;
  opponentRating: number;
  rating: number;
  result: "win" | "draw" | "loss";
  endReason: string;
  opening: string;
  accuracy: number;
  counts: { best: number; good: number; inaccuracy: number; mistake: number; blunder: number };
  /** Player's evaluation after move 10, in centipawns (null for short games) */
  evalAfterOpeningCp: number | null;
  /** Had a winning position (85 % chances or more) and did not win */
  missedWin: boolean;
  /** Was lost (15 % or less) and won */
  comeback: boolean;
  pgn: string;
}

export interface ScanPhase {
  /** Player moves in this phase */
  moves: number;
  accuracy: number;
  mistakesPerGame: number;
  blundersPerGame: number;
}

export interface ScanOpening {
  name: string;
  eco: string;
  color: "white" | "black";
  games: number;
  scorePct: number;
  /** Average evaluation after move 10, player's side, in centipawns */
  avgEvalCp: number;
}

export interface ScanPriority {
  title: string;
  detail: string;
  /** Section of the report that shows the numbers */
  section: "phases" | "openings" | "conversion" | "time" | "colors" | "training";
}

export interface BatchScanResponse {
  version: 2;
  username: string;
  analyzedAt: number;
  gamesAnalyzed: number;
  /** Too short, or with a position Stockfish cannot read */
  gamesSkipped: number;
  summary: {
    wins: number;
    draws: number;
    losses: number;
    scorePct: number;
    accuracy: number;
    mistakesPerGame: number;
    blundersPerGame: number;
  };
  byColor: { white: ScanSplit; black: ScanSplit };
  byTimeClass: Record<string, ScanSplit>;
  phases: { opening: ScanPhase; middlegame: ScanPhase; endgame: ScanPhase };
  openings: ScanOpening[];
  time: {
    /** Losses where the clock ran out */
    timeLosses: number;
    /** Blunders with less than 20 s on the clock */
    timeTroubleBlunders: number;
    /** Blunders played in under 3 s with more than a minute left */
    fastBlunders: number;
    /** Games that had clock data */
    gamesWithClock: number;
  };
  conversion: { missedWins: number; comebacks: number };
  priorities: ScanPriority[];
  criticalBlunders: CriticalBlunderPuzzle[];
  games: ScanGame[];
}

// ============================================================================
// 4. Multi-Provider AI Coach Contracts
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
  boardText: z.string().max(1200).optional(),
  facts: z.array(z.string().max(300)).max(20).optional(),
  planText: z.array(z.string().max(200)).max(6).optional(),
  bestMoveText: z.string().max(200).optional(),
  lastMoveText: z.string().max(200).optional(),
  playerColor: z.enum(["white", "black"]).optional(),
  history: z
    .array(z.object({ role: z.enum(["player", "coach"]), text: z.string().max(1500) }))
    .max(6)
    .optional(),
  hintLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
});
export type AICoachExplainRequest = z.infer<typeof AICoachExplainRequestSchema>;

export interface AICoachExplainResponse {
  provider: AIProviderMode;
  model: string;
  explanation: string;
}

// ============================================================================
// 5. WebSocket Multiplayer Protocol (2-Player Rematch Vote & Clocks)
// ============================================================================

export const PlayerProfileSchema = z.object({
  avatar: z.string().max(20),
  color: z.string().max(20),
  bio: z.string().max(160).default(""),
  favoriteOpening: z.string().max(60).default(""),
  /** Own picture, only as served by GambitLab (never an outside address: no tracking pixels) */
  photo: z.string().regex(/^\/api\/photos\/[A-Za-z0-9_-]{1,64}\?v=\d{1,9}$/).optional(),
  /** Equipped title id (kept only when it is the signed-in player's own) */
  title: z.string().max(40).optional(),
  stats: z.object({
    games: z.number().int().min(0),
    wins: z.number().int().min(0),
    draws: z.number().int().min(0),
    losses: z.number().int().min(0),
  }),
  chesscom: z
    .object({
      username: z.string().max(40),
      bullet: z.number().optional(),
      blitz: z.number().optional(),
      rapid: z.number().optional(),
    })
    .optional(),
});
export type PlayerProfile = z.infer<typeof PlayerProfileSchema>;

export interface ResultCount {
  games: number;
  wins: number;
  draws: number;
  losses: number;
}

/** Figures of a profile page, computed from the player's saved games */
export interface ProfileInsights {
  /** Finished games by kind: bot, multiplayer, chesscom, imported */
  modes: Record<string, ResultCount>;
  /** Average accuracy over the analysed games, and how many there are */
  accuracy: number | null;
  analysed: number;
  /** Most played opening families */
  openings: Array<ResultCount & { name: string }>;
  /** Current run of the same result, from the latest game */
  streak: { result: "win" | "loss" | "draw"; count: number } | null;
  bestWinStreak: number;
  firstAt: number | null;
  lastAt: number | null;
}

/** One of a friend's last games, as shown on their profile page */
export interface SharedGame {
  id: string;
  mode: "bot" | "multiplayer" | "chesscom" | "imported";
  timestamp?: number;
  playedAt: string;
  whiteName: string;
  blackName: string;
  resultLabel: string;
  playerResult?: "win" | "loss" | "draw";
  playerColor?: "white" | "black";
  openingName?: string;
  accuracy?: { white: number; black: number };
  rated?: boolean;
  /** look: a bot made by a player */
  bot?: { elo: number; playstyle: string; look?: BotLook };
  pgn: string;
}

/** A friend's full profile page (GET /api/friends/:id/profile) */
export interface FriendProfileResponse {
  name: string;
  /** The #number after the pseudo (since 0.7.26) */
  tag?: string;
  profile: PlayerProfile;
  insights?: ProfileInsights;
  games?: SharedGame[];
  /** The friend chose not to show their games */
  gamesHidden?: boolean;
  /** Puzzle figures, once the friend has played some */
  puzzles?: PuzzleStats;
  /** Story and lessons progress, once synced with the account */
  story?: StorySummary;
}

export const ClientWsEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("ping"), ts: z.number() }),
  z.object({
    type: z.literal("create_room"),
    sessionId: z.string().min(4).max(64),
    playerName: z.string().min(1).max(32),
    clientId: z.string().regex(/^[a-z0-9]{16,40}$/),
    appVersion: z.string().regex(/^[0-9.]{3,12}$/).optional(),
    profile: PlayerProfileSchema.optional(),
    /** 0 = no clock */
    initialSeconds: z.number().int().max(10800).refine((n) => n === 0 || n >= 30).default(300),
    startFen: z.string().max(100).optional(),
    /** Name of the player's saved mode, shown to the opponent */
    modeName: z.string().trim().min(1).max(40).optional(),
    /** Session token: creating a room needs an account (joining does not) */
    authToken: z.string().max(200).optional(),
    incrementSeconds: z.number().int().min(0).max(60).default(2),
    preferredColor: z.enum(["white", "black", "random"]).default("random"),
    /** Variant with special rules (King of the Hill, Three-check, Horde) */
    variant: z.enum(["standard", "kingofthehill", "3check", "horde"]).optional(),
  }),
  z.object({
    type: z.literal("join_room"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string().min(4).max(12),
    playerName: z.string().min(1).max(32),
    clientId: z.string().regex(/^[a-z0-9]{16,40}$/),
    appVersion: z.string().regex(/^[0-9.]{3,12}$/).optional(),
    profile: PlayerProfileSchema.optional(),
    /** Session token, when signed in: proves the picture in the profile is the player's own */
    authToken: z.string().max(200).optional(),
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
  /** A line in the room's chat (players only) */
  z.object({
    type: z.literal("chat"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string(),
    text: z.string().trim().min(1).max(200),
  }),
  z.object({
    type: z.literal("rematch"),
    sessionId: z.string().min(4).max(64),
    roomCode: z.string(),
  }),
  /** Rated online game: wait for an opponent of about the same level (account needed) */
  z.object({
    type: z.literal("seek"),
    sessionId: z.string().min(4).max(64),
    playerName: z.string().min(1).max(32),
    clientId: z.string().regex(/^[a-z0-9]{16,40}$/),
    appVersion: z.string().regex(/^[0-9.]{3,12}$/).optional(),
    profile: PlayerProfileSchema.optional(),
    authToken: z.string().max(200),
    initialSeconds: z.number().int().min(60).max(3600),
    incrementSeconds: z.number().int().min(0).max(30),
  }),
  z.object({ type: z.literal("cancel_seek"), sessionId: z.string().min(4).max(64) }),
]);
export type ClientWsEvent = z.infer<typeof ClientWsEventSchema>;

export type GameOverReason =
  | "checkmate"
  | "stalemate"
  | "timeout"
  | "resign"
  | "insufficient"
  | "repetition"
  | "fifty_moves"
  /** A variant's own goal (king on the hill, third check, horde wiped out) */
  | "variant";

/** What a room offers, shown before joining it. */
export interface RoomPreview {
  roomCode: string;
  modeName?: string;
  initialSeconds: number;
  incrementSeconds: number;
  customStart: boolean;
  status: "waiting" | "active" | "finished";
  players: { white: string | null; black: string | null };
  /** False when both seats are taken: joining makes you a spectator */
  seatFree: boolean;
}

export interface RoomStatePayload {
  type: "room_state";
  roomCode: string;
  /** Only when the game does not start from the usual position */
  startFen?: string;
  modeName?: string;
  /** Variant with special rules; absent for ordinary chess */
  variant?: "kingofthehill" | "3check" | "horde";
  /** Unique per game: changes on rematch */
  gameId: string;
  fen: string;
  movesUci: string[];
  movesSan: string[];
  players: { white: string | null; black: string | null };
  profiles: { white: PlayerProfile | null; black: PlayerProfile | null };
  yourColor: "white" | "black" | "spectator";
  clocks: {
    whiteMs: number;
    blackMs: number;
    initialSeconds: number;
    incrementSeconds: number;
    activeColor: "white" | "black" | null;
    serverNow: number;
  };
  rematchVotes: {
    white: boolean;
    black: boolean;
  };
  status: "waiting" | "active" | "finished";
  winner: "white" | "black" | "draw" | null;
  reason: GameOverReason | null;
  /** The room's chat, kept across rematches (most recent last) */
  chat?: RoomChatLine[];
  /** Rated online game (matchmaking): the category, and once over each side's new rating */
  rated?: {
    category: RatingCategory;
    ratings: { white: number; black: number };
    change?: { white: number; black: number };
  };
}

/** Online rating categories, from the time control (initial + 40 × increment) */
export type RatingCategory = "bullet" | "blitz" | "rapid";
export const RATING_LABEL: Record<RatingCategory, string> = { bullet: "Bullet", blitz: "Blitz", rapid: "Rapide" };
export function ratingCategory(initialSeconds: number, incrementSeconds: number): RatingCategory {
  const t = initialSeconds + 40 * incrementSeconds;
  return t < 180 ? "bullet" : t < 480 ? "blitz" : "rapid";
}

export interface PlayerRating {
  category: RatingCategory;
  rating: number;
  /** Glicko deviation: high while few games are played */
  rd: number;
  games: number;
  /** Fewer than 10 games, or still very uncertain */
  provisional: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  title?: string;
  avatar?: string;
  color?: string;
  photo?: string;
  rating: number;
  games: number;
}

export interface LeaderboardResponse {
  category: RatingCategory;
  entries: LeaderboardEntry[];
  /** The asking player's place, when signed in and ranked */
  me?: LeaderboardEntry;
}

export interface RoomChatLine {
  id: number;
  /** Who wrote it, by side at the time (sides swap on rematch) and by name */
  name: string;
  /** The writer's session, so each player can tell their own lines */
  mine?: boolean;
  text: string;
  at: number;
}

export type ServerWsEvent =
  | { type: "pong"; ts: number; serverTime: number }
  | RoomStatePayload
  | { type: "error"; message: string }
  /** In the rated queue: still looking */
  | { type: "seeking"; category: RatingCategory; rating: number; waiting: number }
  /** An opponent was found: join this room */
  | { type: "matched"; roomCode: string };

export interface ServerHealthStatus {
  status: "ok";
  service: "gambitlab-server";
  /**
   * For an app still compatible (at least minAppVersion), its own version: apps up to 0.7.39
   * locked themselves as soon as the server was newer, mid-puzzle included. Otherwise the server's.
   */
  version: string;
  /** The server's real version (since 0.7.40) */
  serverVersion?: string;
  /**
   * The oldest app that still talks to this server correctly (since 0.7.40). Older apps must
   * update; newer ones may (it is only offered, never forced, so nobody is cut off mid-puzzle).
   */
  minAppVersion?: string;
  activeRooms: number;
  stockfishAvailable: boolean;
  /** Human-like Maia bots installed on the server (since 0.7.23) */
  maiaAvailable?: boolean;
  ollamaAvailable: boolean;
  ollamaModel: string;
  uptimeSeconds: number;
}

/** "0.7.4" < "0.7.10": compares numbers, not text. */
export function isOlderVersion(version: string, than: string): boolean {
  const a = version.split(".").map(Number);
  const b = than.split(".").map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d !== 0) return d < 0;
  }
  return false;
}

export const UPDATE_REQUIRED_TEXT = "Mise à jour obligatoire : installe la dernière version de GambitLab pour continuer.";

// ----------------------------------------------------------------------------- Puzzles

/**
 * A puzzle from the Lichess database (CC0). `fen` is the position BEFORE the opponent's move:
 * moves[0] is played by the opponent, then the player must find moves[1], the opponent answers
 * moves[2], and so on.
 */
export interface PuzzleData {
  id: string;
  fen: string;
  moves: string[];
  rating: number;
  themes: string[];
  opening?: string;
}

export type PuzzleMode = "daily" | "rated" | "theme" | "storm" | "survival";

/** The player's puzzle figures (shown in Entraînement and on the profile) */
export interface PuzzleStats {
  rating: number;
  /** Rated puzzles played (the rating settles after about 20) */
  games: number;
  solved: number;
  failed: number;
  /** Days in a row with the 5 daily puzzles done, and the best run */
  dailyStreak: number;
  dailyBest: number;
  /** Paris date (YYYY-MM-DD) of the last completed daily set */
  lastDaily: string | null;
  stormBest: number;
  survivalBest: number;
}

export interface DailyPuzzles {
  /** Paris date, YYYY-MM-DD */
  date: string;
  puzzles: PuzzleData[];
  /** Per puzzle: true solved, false failed, null not played yet */
  done: Array<boolean | null>;
}

export interface PuzzleResultRequest {
  mode: PuzzleMode;
  success: boolean;
  /** A hint was used (rated puzzles: counts as failed) */
  hint?: boolean;
  /** Index in today's set, for daily puzzles */
  dailyIndex?: number;
}

export interface PuzzleResultResponse {
  stats: PuzzleStats;
  /** Rated modes: the rating change */
  ratingChange?: number;
}

export interface PuzzleTheme {
  id: string;
  label: string;
  count: number;
}

/** Friends' daily puzzles today, for the small ranking */
export interface DailyBoardEntry {
  name: string;
  avatar: string;
  color: string;
  solved: number;
  done: number;
  streak: number;
  me?: boolean;
}

export * from "./titles.js";
export * from "./pseudo.js";
