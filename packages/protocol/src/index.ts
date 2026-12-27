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

/** What a player's bot likes to do. Nobody sets them: it is born with some, and takes yours. */
export const BOT_TRAITS = ["attack", "checks", "sacrifice", "trades", "pawns", "flanks", "center", "develop", "queen", "retreat", "king"] as const;
export type BotTrait = (typeof BOT_TRAITS)[number];
/** Furthest a taste goes, either way */
export const TRAIT_MAX = 3;
export type BotTraits = Partial<Record<BotTrait, number>>;

/** What it is born with, before it has learned anything from anyone */
export const BOT_NATURES = {
  blank: { label: "Page blanche", text: "Aucune manie. Il deviendra ce que tu lui montres.", traits: {} },
  hothead: { label: "Fonceur", text: "Il court vers ton roi et ne recule pas.", traits: { attack: 1.6, checks: 1.4, sacrifice: 0.8, flanks: 0.8, trades: -1, retreat: -1.2 } },
  daredevil: { label: "Casse-cou", text: "Il donne ses pièces pour le frisson.", traits: { sacrifice: 2.4, attack: 1.4, checks: 1, develop: 1, trades: -1.4 } },
  careful: { label: "Prudent", text: "Il garde tout et attend ton erreur.", traits: { attack: -0.8, sacrifice: -1.8, retreat: 1, develop: 0.8, trades: 0.6, queen: -0.8 } },
  planner: { label: "Stratège", text: "Le centre d'abord, le reste ensuite.", traits: { center: 1.4, develop: 1.4, pawns: 0.7, queen: -1, checks: -0.6, sacrifice: -0.8 } },
  trader: { label: "Troqueur", text: "Il échange tout ce qui bouge.", traits: { trades: 2.4, sacrifice: -1.2, attack: -0.4 } },
  oddball: { label: "Farfelu", text: "Sa dame sort trop tôt, son roi se promène.", traits: { queen: 1.6, flanks: 1.8, king: 1.6, develop: -1.6, checks: 1.2, sacrifice: 1.2 } },
} as const satisfies Record<string, { label: string; text: string; traits: BotTraits }>;
export type BotNature = keyof typeof BOT_NATURES;

/** Levels: 1 when it is born, 100 at most (the tastes, openings and mistakes go on changing after). Games give the points (see `gameXp`). */
export const BOT_TOP_LEVEL = 100;
/** Points needed in all to reach a level: the first ones come fast */
export const xpAt = (level: number) => 20 * (level - 1) + (level - 1) * level;
export function levelOf(xp: number): number {
  let level = 1;
  while (level < BOT_TOP_LEVEL && xp >= xpAt(level + 1)) level++;
  return level;
}
/** How strong a level is, on the scale of the other bots */
export const eloOfLevel = (level: number) => 400 + 20 * (level - 1);
export const levelOfElo = (elo: number) => Math.max(1, Math.min(BOT_TOP_LEVEL, Math.round((elo - 400) / 20) + 1));
/**
 * What a game gives it. Losing teaches the most: it catches up with whoever beats it, then slows
 * down. A short game counts for less.
 */
export const gameXp = (result: "win" | "loss" | "draw", plies: number) =>
  Math.round(100 * Math.min(1, plies / 50) * (result === "loss" ? 1 : result === "draw" ? 0.75 : 0.5));
/** Half moves under which a game teaches nothing */
export const BOT_MIN_PLIES = 10;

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
const LookId = z.string().regex(/^[a-z0-9_-]{1,24}$/);
export const BotLookSchema = z.object({
  head: LookId,
  color: LookId,
  hat: LookId.default("none"),
  item: LookId.default("none"),
});
export type BotLook = z.infer<typeof BotLookSchema>;

export const BOT_MOMENTS = ["hello", "check", "capture", "hurt", "win", "loss"] as const;
export type BotMoment = (typeof BOT_MOMENTS)[number];

/** On one line: a name goes into the headers of a PGN, and must not turn the text around */
const oneLine = (min: number, max: number) =>
  z
    .string()
    .max(400)
    .transform((s) => s.replace(/[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]+/gu, " ").trim())
    .pipe(z.string().min(min).max(max));

/** What the player decides; the rest (level, tastes, memory) comes from the games. */
export const MadeBotInputSchema = z.object({
  name: oneLine(2, 24),
  /** "le roi du gambit" */
  role: oneLine(0, 40).default(""),
  look: BotLookSchema,
  lines: z.partialRecord(z.enum(BOT_MOMENTS), oneLine(0, 120)).default({}),
  /** Chosen once, when it is made */
  nature: z.enum(Object.keys(BOT_NATURES) as [BotNature, ...BotNature[]]),
  /** Openings taught on purpose: ids of REPERTOIRE */
  repertoire: z.array(z.string().max(24)).max(24).default([]),
  /** Friends can play it and enter it in a tournament */
  shared: z.boolean().default(true),
  /** Off: it plays as it is, and no longer changes */
  learning: z.boolean().default(true),
});
export type MadeBotInput = z.infer<typeof MadeBotInputSchema>;

/** Won, drawn, lost */
export type BotScore = [number, number, number];
export interface MadeBot extends MadeBotInput {
  id: string;
  mine: boolean;
  /** Whose it is, for a friend's bot */
  owner?: string;
  xp: number;
  traits: BotTraits;
  record: { owner: BotScore; friends: BotScore; bots: BotScore };
  /** Mistakes it will not make again */
  traps: number;
  createdAt: number;
  updatedAt: number;
}

/** A mistake it remembers: in this position, no longer this move */
export interface BotTrap {
  fen: string;
  uci: string;
  san: string;
  at: number;
}
/** One line of its diary: a game against someone, or a tournament */
export interface BotDay {
  at: number;
  /** Who it met: its owner, a friend, or bots in a tournament */
  who: "owner" | "friend" | "arena";
  /** The friend it met, or who sent it to the tournament when not its owner */
  name?: string;
  /** The other bot, when there was only one ("" for a resident of the domain) */
  rival?: string;
  score: BotScore;
  /** Points before and after */
  xp: [number, number];
  /** Tastes that moved, most changed first */
  tastes?: Array<{ trait: BotTrait; from: number; to: number }>;
  /** Mistakes it will not make again */
  traps?: BotTrap[];
  /** The opening it saw you play, and will try */
  opening?: string;
}
/** What a game against a person taught it */
export interface BotLesson {
  bot: MadeBot;
  day: BotDay;
}
export interface BotMemory {
  /** Opening positions, and how often it saw each move there */
  book: Record<string, Record<string, number>>;
  traps: BotTrap[];
  /** Oldest first */
  days: BotDay[];
}
export interface BotGameInput {
  pgn: string;
  /** The person's side and result */
  side: "white" | "black";
  result: "win" | "loss" | "draw";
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
  /** Off: for fun, the bots keep nothing of it */
  counts: z.boolean().default(true),
});
export type ArenaRequest = z.infer<typeof ArenaRequestSchema>;
export const ARENA_MAX_GAMES = 60;

export interface ArenaPlayer {
  name: string;
  elo: number;
  look?: BotLook;
  playstyle?: BotPlaystyle;
  made?: string;
  /** Its points before and after, for the bots of whoever launched it */
  xp?: [number, number];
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
/** A tournament, waiting, being played or over */
export interface BotRun {
  id: string;
  status: "waiting" | "running" | "done" | "failed" | "stopped";
  /** 0 to 1 */
  progress: number;
  at: number;
  error?: string;
  /** False: for fun, nothing kept */
  counts?: boolean;
  players: ArenaPlayer[];
  games: ArenaGame[];
}
/** A friend sends one of their bots to be played */
export interface BotInvite {
  id: string;
  /** Who sent it */
  from: string;
  bot: MadeBot;
  /** Chosen by who sent it */
  counts: boolean;
  at: number;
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
  | { type: "error"; message: string };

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
