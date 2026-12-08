import { describe, expect, it } from "vitest";
import { GameTree } from "@gambitlab/chess-core";
import { COURSES } from "./courses";
import { alternatives, lastPlayerIndex, meetsAccept, sameMove, stepFens } from "./engine";
import { applyFree, boardFen, freeDests, parseBoard } from "./freeBoard";
import type { FreeStep, MoveStep } from "./types";

/** Every lesson must be playable: legal positions and moves, reachable stars, short lines. */

function checkMove(step: MoveStep, fen: string) {
  const tree = new GameTree(fen);
  for (const uci of step.pre ?? []) expect(tree.playUci(uci), `pre ${uci}`).not.toBeNull();
  const start = tree.current.id;
  const last = lastPlayerIndex(step);
  const walk = (i: number) => {
    if (i >= step.solution.length) return;
    const here = tree.current.id;
    const alts = alternatives(step.solution[i]!);
    let played = 0;
    for (const uci of alts) {
      tree.selectNode(here);
      const before = tree.current.fen;
      const node = tree.playUci(uci);
      // Later entries may list one move per branch: only the first must all be legal
      if (i === 0) expect(node, `coup ${uci} depuis ${before}`).not.toBeNull();
      if (!node) continue;
      played++;
      if (i === last && step.accept) expect(meetsAccept(before, uci, step.accept), `${uci} doit être ${step.accept}`).toBe(true);
      walk(i + 1);
    }
    // Every branch must go on: a legal reply, then a legal player move
    expect(played, `réponse ${step.solution[i]} depuis ${tree.getNode(here)?.fen}`).toBeGreaterThan(0);
  };
  walk(0);
  tree.selectNode(start);
  const first = tree.current.fen;
  for (const uci of Object.keys(step.wrong ?? {})) {
    const t = new GameTree(first);
    expect(t.playUci(uci), `mauvais coup ${uci} jouable`).not.toBeNull();
    expect(alternatives(step.solution[0]!).some((s) => sameMove(s, uci)), `mauvais coup ${uci} dans la solution`).toBe(false);
    if (step.accept && step.solution.length === 1) expect(meetsAccept(first, uci, step.accept), `mauvais coup ${uci} accepté`).toBe(false);
  }
}

/** Fewest moves to collect every target (breadth-first), checking each position the board will get. */
function solveFree(step: FreeStep, fen: string): number {
  const turn = fen.split(" ")[1] === "b" ? "black" : "white";
  const targets = new Set(step.targets);
  const startBoard = parseBoard(fen);
  for (const t of targets) expect(startBoard.get(t)?.color === turn, `étoile ${t} sous une pièce à soi`).toBe(false);
  type State = { fen: string; left: string[] };
  let frontier: State[] = [{ fen: boardFen(startBoard, turn), left: [...targets].sort() }];
  const seen = new Set<string>();
  for (let depth = 0; depth <= 12; depth++) {
    const next: State[] = [];
    for (const s of frontier) {
      if (!s.left.length) return depth;
      const key = `${s.fen}|${s.left.join()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      // The board needs a legal position after every move
      expect(() => new GameTree(s.fen), s.fen).not.toThrow();
      const b = parseBoard(s.fen);
      for (const [from, tos] of freeDests(b, turn, new Set(s.left), step.roles)) {
        for (const to of tos) {
          const after = applyFree(b, `${from}${to}`);
          next.push({ fen: boardFen(after, turn), left: s.left.filter((x) => !(x === to)) });
        }
      }
    }
    frontier = next;
  }
  return Infinity;
}

describe("cours", () => {
  const ids = new Set<string>();
  for (const course of COURSES) {
    for (const lesson of course.lessons) {
      it(`${course.id} / ${lesson.id}`, () => {
        expect(ids.has(lesson.id), "id en double").toBe(false);
        ids.add(lesson.id);
        expect(lesson.steps.length).toBeGreaterThanOrEqual(4);
        const fens = stepFens(lesson);
        lesson.steps.forEach((step, i) => {
          const fen = fens[i]!;
          expect(() => new GameTree(fen), `étape ${i + 1} : ${fen}`).not.toThrow();
          expect(step.say.length, `étape ${i + 1} trop longue : ${step.say}`).toBeLessThanOrEqual(140);
          if (step.type === "move") checkMove(step, fen);
          if (step.type === "free") {
            const n = solveFree(step, fen);
            expect(n, `étape ${i + 1} : étoiles impossibles`).toBeLessThan(Infinity);
            if (step.par !== undefined) expect(n, `étape ${i + 1} : par`).toBe(step.par);
          }
          if (step.type === "quiz") {
            expect(step.answers.length).toBeGreaterThanOrEqual(2);
            expect(step.answers.length).toBeLessThanOrEqual(4);
            expect(step.answers.filter((a) => a.correct).length).toBe(1);
          }
        });
      });
    }
  }
});
