import type { AureleMood } from "./aureleArt";
import type { FreeRole } from "./freeBoard";

export type LessonLevel = "learn" | "beginner" | "intermediate" | "advanced" | "expert";
export type LessonCategory = "rules" | "openings" | "middlegame" | "endgames" | "tactics" | "attack" | "defense" | "strategy";

export const LEVELS: Array<{ id: LessonLevel; label: string }> = [
  { id: "learn", label: "Apprendre à jouer" },
  { id: "beginner", label: "Débutant" },
  { id: "intermediate", label: "Intermédiaire" },
  { id: "advanced", label: "Avancé" },
  { id: "expert", label: "Expert" },
];

export const CATEGORIES: Array<{ id: LessonCategory; label: string }> = [
  { id: "rules", label: "Règles" },
  { id: "openings", label: "Ouvertures" },
  { id: "middlegame", label: "Milieu de partie" },
  { id: "endgames", label: "Finales" },
  { id: "tactics", label: "Tactique" },
  { id: "attack", label: "Attaque" },
  { id: "defense", label: "Défense" },
  { id: "strategy", label: "Stratégie" },
];

export type ArrowColor = "green" | "red" | "blue" | "yellow";
/** An arrow (from → to) or, without `to`, a circled square. */
export interface Mark {
  from: string;
  to?: string;
  color?: ArrowColor;
}

interface StepBase {
  /** Aurèle's line for this step (140 characters at most) */
  say: string;
  mood?: AureleMood;
  /** Position; when left out, the previous step's final position is kept */
  fen?: string;
  marks?: Mark[];
  orientation?: "white" | "black";
}

/** A position commented by Aurèle; `play` moves are shown one after the other. */
export interface SayStep extends StepBase {
  type: "say";
  play?: string[];
}

/** Rule for the last player move, besides the moves listed in `solution` */
export type Accept = "mate" | "check" | "capture" | "promotion" | "any";

/**
 * Find a move. `solution` alternates player and opponent moves (player first, after `pre`);
 * an entry may list alternatives "e2e4|d2d4". `accept` widens the LAST player move.
 */
export interface MoveStep extends StepBase {
  type: "move";
  pre?: string[];
  solution: string[];
  accept?: Accept;
  /** Shown after the first miss */
  hint: string;
  /** Aurèle's answer to a given wrong move (uci) */
  wrong?: Record<string, string>;
  /** Aurèle's answer to every other wrong move (a random line of his when left out) */
  miss?: string;
  /** Line when the step is solved */
  success?: string;
}

/** Move one side's pieces freely (no opponent) to reach every target square. */
export interface FreeStep extends StepBase {
  type: "free";
  targets: string[];
  /** Pieces that may move (all but the king by default) */
  roles?: FreeRole[];
  /** The fewest moves that do it, to praise a tidy path */
  par?: number;
  success?: string;
}

export interface QuizStep extends StepBase {
  type: "quiz";
  answers: Array<{ text: string; correct?: boolean; why?: string }>;
  explain: string;
}

/**
 * A mini-game against the bot from this position, with a goal: mate, promote a pawn, or hold
 * (not be mated) for `moves` of your moves. The player plays the side to move.
 */
export interface GameStep extends StepBase {
  type: "game";
  goal: "mate" | "promote" | "hold";
  /** Mate / promote within this many of your moves; hold for this many */
  moves: number;
  /** The bot's strength */
  botElo: number;
  /** The opponent first plays the moves real players play there, then the bot takes over */
  book?: boolean;
  success?: string;
}

export type LessonStep = SayStep | MoveStep | FreeStep | QuizStep | GameStep;

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  steps: LessonStep[];
}

/** What an opening course answers: the way they are sorted in the catalogue */
export type OpeningGroup = "white-e4" | "white-d4" | "black-e4" | "black-d4" | "gambits";
export const OPENING_GROUPS: Array<{ id: OpeningGroup; label: string }> = [
  { id: "white-e4", label: "Blancs, 1.e4" },
  { id: "white-d4", label: "Blancs, 1.d4 et autres" },
  { id: "black-e4", label: "Noirs contre 1.e4" },
  { id: "black-d4", label: "Noirs contre 1.d4 et autres" },
  { id: "gambits", label: "Gambits" },
];

export interface Course {
  id: string;
  title: string;
  description: string;
  level: LessonLevel;
  category: LessonCategory;
  lessons: Lesson[];
  /** Shown in the catalogue as coming soon */
  soon?: boolean;
  /** Openings only */
  group?: OpeningGroup;
  side?: "white" | "black";
  /** Moves (SAN) of the position on its card */
  moves?: string;
  /** Position (FEN) on its card, when it does not come from the first move */
  card?: string;
}
