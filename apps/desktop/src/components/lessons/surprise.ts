/**
 * What a "Partie surprise" knows of its course: the positions its lessons go through, the move they
 * teach in each, and the lesson to read again after a game. Built when the game starts.
 */
import { GameTree } from "@gambitlab/chess-core";
import { alternatives, samePosition, stepFens } from "./engine";
import { isExtra } from "./repertoire";
import type { Course } from "./types";

export interface CourseBook {
  /** Position → lessons (index in the course) that go through it */
  positions: Map<string, Set<number>>;
  /** Position with the player to move → the move the course plays there */
  taught: Map<string, { san: string; uci: string }>;
}

export function courseBook(course: Course): CourseBook {
  const positions: CourseBook["positions"] = new Map();
  const taught: CourseBook["taught"] = new Map();
  const mine = course.side === "black" ? "b" : "w";
  const seen = (fen: string, lesson: number) => {
    const key = samePosition(fen);
    const at = positions.get(key);
    if (at) at.add(lesson);
    else positions.set(key, new Set([lesson]));
  };
  course.lessons.forEach((lesson, index) => {
    if (isExtra(course, lesson)) return;
    const fens = stepFens(lesson);
    lesson.steps.forEach((step, i) => {
      const line = step.type === "say" ? (step.play ?? []) : step.type === "move" ? [...(step.pre ?? []), ...step.solution] : null;
      if (!line) return;
      const tree = new GameTree(fens[i]);
      seen(tree.current.fen, index);
      for (const entry of line) {
        const before = tree.current;
        const all = alternatives(entry);
        // Other good answers belong to the course too
        for (const other of all.slice(1)) {
          const n = tree.playUci(other);
          if (n) seen(n.fen, index);
          tree.selectNode(before.id);
        }
        const n = tree.playUci(all[0]!);
        if (!n?.san || !n.uci) return;
        seen(n.fen, index);
        const key = samePosition(before.fen);
        if (before.fen.split(" ")[1] === mine && !taught.has(key)) taught.set(key, { san: n.san, uci: n.uci });
      }
    });
  });
  return { positions, taught };
}

export const inBook = (book: CourseBook, fen: string) => book.positions.has(samePosition(fen));

/** The lesson that goes the furthest along a game, then the one that shares the most positions with it. */
export function lessonToReread(book: CourseBook, fens: string[]): number | null {
  let last: Set<number> | undefined;
  const shared = new Map<number, number>();
  for (const fen of fens) {
    const at = book.positions.get(samePosition(fen));
    if (!at) continue;
    last = at;
    for (const l of at) shared.set(l, (shared.get(l) ?? 0) + 1);
  }
  if (!last) return null;
  return [...last].sort((a, b) => shared.get(b)! - shared.get(a)! || a - b)[0]!;
}
