import { GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import type { Accept, Lesson, MoveStep } from "./types";

/** Castling written king onto rook (e1h1) and king two squares (e1g1) are the same move */
const CASTLE: Record<string, string> = { e1h1: "e1g1", e1a1: "e1c1", e8h8: "e8g8", e8a8: "e8c8" };
export const sameMove = (a: string, b: string) => a === b || CASTLE[a] === b || CASTLE[b] === a;

/** The alternatives of one `solution` entry ("e2e4|d2d4"). */
export const alternatives = (entry: string) => entry.split("|");

/** Does `uci`, played from `fen`, meet the rule? (`null` when the move is not legal.) */
export function meetsAccept(fen: string, uci: string, accept: Accept): boolean | null {
  const t = new GameTree(fen);
  const node = t.playUci(uci);
  if (!node) return null;
  const status = t.getStatus();
  switch (accept) {
    case "mate":
      return status.isCheckmate;
    case "check":
      return status.isCheck;
    case "capture":
      return !!node.isCapture;
    case "promotion":
      return uci.length === 5;
    case "any":
      return true;
  }
}

/** Index of the last player move in a move step's solution. */
export const lastPlayerIndex = (step: MoveStep) => (step.solution.length - 1) - ((step.solution.length - 1) % 2);

/**
 * Position at the start of each step: its own FEN, or where the previous step ended (after the
 * moves shown in a "say" step, or the main line of a "move" step).
 */
export function stepFens(lesson: Lesson): string[] {
  const out: string[] = [];
  let cur: string | undefined;
  for (const step of lesson.steps) {
    const fen = step.fen ?? cur;
    if (!fen) throw new Error(`${lesson.id}: la première étape n'a pas de position`);
    out.push(fen);
    const t = new GameTree(fen);
    const line = step.type === "say" ? step.play ?? [] : step.type === "move" ? [...(step.pre ?? []), ...step.solution.map((e) => alternatives(e)[0]!)] : [];
    for (const uci of line) if (!t.playUci(uci)) throw new Error(`${lesson.id}: coup illégal ${uci} depuis ${t.current.fen}`);
    cur = t.current.fen;
  }
  return out;
}

export interface LineMove {
  san: string;
  uci: string;
  fen: string;
  /** Half-moves since the start of the game */
  ply: number;
}
/** Position without its counters: the same one reached by another order of moves counts as the same */
export const samePosition = (fen: string) => fen.split(" ").slice(0, 4).join(" ");
const plyOf = (fen: string) => (Number(fen.split(" ")[5] ?? 1) - 1) * 2 + (fen.split(" ")[1] === "b" ? 1 : 0);

/**
 * The moves that led to the start of each step, as far as the lesson tells them (an endgame or a
 * tactic starts from nowhere). `opening`: first moves of the course, in SAN.
 */
export function stepHistories(lesson: Lesson, fens = stepFens(lesson), opening = ""): LineMove[][] {
  const known = new Map<string, LineMove[]>([[samePosition(INITIAL_FEN), []]]);
  const walk = (from: string, moves: string[], san = false) => {
    let path = known.get(samePosition(from)) ?? [];
    const tree = new GameTree(from);
    for (const m of moves) {
      const n = san ? tree.playSan(m) : tree.playUci(m);
      if (!n?.san || !n.uci) return;
      path = [...path, { san: n.san, uci: n.uci, fen: n.fen, ply: plyOf(n.fen) }];
      const key = samePosition(n.fen);
      if (!known.has(key)) known.set(key, path);
    }
  };
  walk(INITIAL_FEN, opening.split(/\s+/).filter(Boolean), true);
  const line = (s: Lesson["steps"][number]) =>
    s.type === "say" ? (s.play ?? []) : s.type === "move" ? [...(s.pre ?? []), ...s.solution.map((e) => alternatives(e)[0]!)] : [];
  // The whole line, asked at the end of an opening lesson, tells where its first steps come from
  for (const s of lesson.steps) if (s.type === "move" && s.fen === INITIAL_FEN) walk(INITIAL_FEN, line(s));
  return lesson.steps.map((s, i) => {
    const before = known.get(samePosition(fens[i]!)) ?? [];
    walk(fens[i]!, line(s));
    return before;
  });
}
