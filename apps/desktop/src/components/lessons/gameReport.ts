/** What the courses say of the player's own games: where a game left its course, and the results of each opening. */
import { GameTree } from "@gambitlab/chess-core";
import { courseForGame, firstMoves } from "./catalogue";
import { courseBook, inBook, lessonToReread } from "./surprise";
import type { Course } from "./types";

type Side = "white" | "black";

export interface AgainstCourse {
  course: Course;
  /** Half-moves played inside the course */
  followed: number;
  /** The first move out of the course; null when the course stops there, or the game does */
  left: { by: Side; moveNumber: number; san: string; uci: string; fen: string; taught: { san: string; uci: string } | null } | null;
  /** Lesson to read again */
  lesson: number | null;
}

/** Follows a game through the course of its opening. Null when no course covers it, or it did not start normally. */
export function gameAgainstCourse(courses: Course[], pgn: string, side: Side, plies = 40): AgainstCourse | null {
  if (/\[(FEN|Variant) /i.test(pgn)) return null;
  const sans = firstMoves(pgn, plies);
  const course = courseForGame(courses, sans, side);
  if (!course) return null;
  const book = courseBook(course);
  const tree = new GameTree();
  const nodes = [tree.current];
  for (const san of sans) {
    const n = tree.playSan(san);
    if (!n) break;
    nodes.push(n);
  }
  // The last position the course knows: a game can come back into it by another order of moves
  let last = 0;
  nodes.forEach((n, i) => {
    if (inBook(book, n.fen)) last = i;
  });
  const fens = nodes.map((n) => n.fen);
  const out: AgainstCourse = { course, followed: last, left: null, lesson: lessonToReread(book, fens) };
  const next = nodes[last + 1];
  if (!next?.san || !next.uci) return out;
  const before = nodes[last]!;
  const by: Side = before.fen.split(" ")[1] === "b" ? "black" : "white";
  const taught = by === side ? (book.taught.get(before.fen.split(" ").slice(0, 4).join(" ")) ?? null) : null;
  if (by === side ? !taught : !goesOn(book, before.fen)) return out;
  out.left = { by, moveNumber: Math.ceil(next.ply / 2), san: next.san, uci: next.uci, fen: before.fen, taught };
  return out;
}

/** Does the course know a move from this position? */
function goesOn(book: ReturnType<typeof courseBook>, fen: string): boolean {
  const tree = new GameTree(fen);
  const start = tree.current.id;
  for (const [from, tos] of tree.getLegalDests()) {
    for (const to of tos) {
      const n = tree.playUci(from + to);
      if (n && inBook(book, n.fen)) return true;
      tree.selectNode(start);
    }
  }
  return false;
}

export interface OpeningResult {
  name: string;
  side: Side;
  games: number;
  wins: number;
  draws: number;
  losses: number;
  /** Share of the points, 0 to 100 */
  points: number;
  /** The player's average accuracy, over the analysed games */
  accuracy: number | null;
  /** The course met most often in these games */
  course: Course | null;
}

/** "Défense sicilienne : variante Najdorf" → "Défense sicilienne" */
export const openingFamily = (name: string): string => name.split(/ : |: /)[0]!.trim();

type ReportGame = {
  pgn: string;
  openingName?: string;
  playerColor?: Side;
  playerResult?: "win" | "loss" | "draw";
  inProgress?: boolean;
  accuracy?: { white: number; black: number };
};

/** Results by opening and by side, the most played first. */
export function openingResults(courses: Course[], games: ReportGame[]): OpeningResult[] {
  const rows = new Map<string, OpeningResult & { acc: number[]; met: Map<Course, number> }>();
  for (const g of games) {
    if (!g.openingName || !g.playerColor || !g.playerResult || g.inProgress) continue;
    const name = openingFamily(g.openingName);
    const key = `${g.playerColor}|${name}`;
    let row = rows.get(key);
    if (!row) rows.set(key, (row = { name, side: g.playerColor, games: 0, wins: 0, draws: 0, losses: 0, points: 0, accuracy: null, course: null, acc: [], met: new Map() }));
    row.games++;
    if (g.playerResult === "win") row.wins++;
    else if (g.playerResult === "draw") row.draws++;
    else row.losses++;
    const accuracy = g.accuracy?.[g.playerColor];
    if (typeof accuracy === "number" && Number.isFinite(accuracy)) row.acc.push(accuracy);
    const course = /\[(FEN|Variant) /i.test(g.pgn) ? null : courseForGame(courses, firstMoves(g.pgn), g.playerColor);
    if (course) row.met.set(course, (row.met.get(course) ?? 0) + 1);
  }
  return [...rows.values()]
    .map(({ acc, met, ...row }) => ({
      ...row,
      points: Math.round(((row.wins + row.draws / 2) / row.games) * 100),
      accuracy: acc.length ? Math.round((acc.reduce((a, b) => a + b, 0) / acc.length) * 10) / 10 : null,
      course: [...met].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null,
    }))
    .sort((a, b) => b.games - a.games || a.points - b.points);
}
