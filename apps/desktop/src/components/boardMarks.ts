import type { DrawShape } from "chessground/draw";
import type { Key } from "chessground/types";

/**
 * Arrows and coloured squares drawn with the right button, as on Chess.com. They are kept here
 * and not in chessground, which forgets its own with every position it is given.
 *
 *   right drag   an arrow (orange; Ctrl red, Shift green, Alt blue)
 *   right click  a square (red; Ctrl orange, Shift green, Alt blue)
 *   the same again removes it, another colour repaints it; a left click on the board clears all
 */
export type MarkColor = "orange" | "red" | "green" | "blue";
export interface Mark {
  orig: Key;
  dest?: Key;
  color: MarkColor;
}

const ARROW: Record<MarkColor, string> = { orange: "#ffaa00", red: "#f8553f", green: "#9fcf3f", blue: "#48c1f9" };

export function markColor(e: { ctrlKey: boolean; shiftKey: boolean; altKey: boolean; metaKey: boolean }, arrow: boolean): MarkColor {
  if (e.altKey) return "blue";
  if (e.shiftKey) return "green";
  if (e.ctrlKey || e.metaKey) return arrow ? "red" : "orange";
  return arrow ? "orange" : "red";
}

const same = (a: Mark, b: Mark) => a.orig === b.orig && a.dest === b.dest;
export function toggleMark(marks: Mark[], m: Mark): Mark[] {
  const old = marks.find((x) => same(x, m));
  const rest = marks.filter((x) => !same(x, m));
  return old?.color === m.color ? rest : [...rest, m];
}

/** The arrow as one shape, 100 units per square, from the centre of its first square; a knight's move is an L. */
export function markArrow(m: Mark, orientation: "white" | "black"): DrawShape | null {
  if (!m.dest || m.dest === m.orig) return null;
  const flip = orientation === "white" ? 1 : -1;
  const dx = (m.dest.charCodeAt(0) - m.orig.charCodeAt(0)) * flip * 100;
  const dy = (Number(m.orig[1]) - Number(m.dest[1])) * flip * 100;
  const knight = Math.abs(dx * dy) === 20_000;
  // Along the arrow (u), then across it (v). For an L, u is the long side and v leads to the target.
  const len = Math.hypot(dx, dy);
  const u = knight ? (Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]) : [dx / len, dy / len];
  const v = knight ? (Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dy)] : [Math.sign(dx), 0]) : [-u[1]!, u[0]!];
  const outline = knight
    ? [[36, -11], [211, -11], [211, 64], [226, 64], [200, 100], [174, 64], [189, 64], [189, 11], [36, 11]]
    : [[36, -11], [len - 36, -11], [len - 36, -26], [len, 0], [len - 36, 26], [len - 36, 11], [36, 11]];
  const points = outline.map(([a, b]) => `${(50 + a! * u[0]! + b! * v[0]!).toFixed(1)},${(50 + a! * u[1]! + b! * v[1]!).toFixed(1)}`).join(" ");
  return { orig: m.orig, customSvg: { html: `<polygon data-mark="${m.orig}${m.dest}" points="${points}" fill="${ARROW[m.color]}" opacity="0.8"/>`, center: "orig" } };
}

/** Half-moves since the start of the game, from the end of a FEN. */
const ply = (fen: string) => Number(fen.split(" ")[5] ?? 0) * 2 + (fen.split(" ")[1] === "b" ? 1 : 0);
const cells = (fen: string) =>
  fen.split(" ")[0]!.replace(/\d/g, (n) => ".".repeat(+n)).replace(/\//g, "");
/** Whether a position is the same game going on: the move just played, or that move and its answer. */
export function goesOn(before: string, after: string): boolean {
  const step = ply(after) - ply(before);
  if (step < 0 || step > 2) return false;
  const a = cells(before);
  const b = cells(after);
  let changed = 0;
  for (let i = 0; i < 64; i++) if (a[i] !== b[i]) changed++;
  return changed <= step * 4;
}
