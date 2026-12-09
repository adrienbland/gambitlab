import { describe, expect, it } from "vitest";
import type { PuzzleData } from "@gambitlab/protocol";
import { ALL_LEVELS, MODES, type PuzzleLevel } from "./chapter1";
import { pickPuzzle } from "./StoryPuzzleRun";
import { computeLevelElo } from "./progress";

/** Normal, Difficile and Maître never share a puzzle, and each is harder than the one before. */
describe("problèmes de l'histoire par difficulté", () => {
  const levels = ALL_LEVELS.filter((l): l is PuzzleLevel => l.kind !== "game");
  for (const r of [400, 800, 1200, 1600, 2000, 2400]) {
    it(`niveau du joueur ${r}`, () => {
      for (const level of levels) {
        const normalE = computeLevelElo(level, "normal", r);
        const picks = MODES.map((mode, rank) => level.slots.map((pool) => pickPuzzle(pool, computeLevelElo(level, mode, r), normalE, rank)!));
        level.slots.forEach((_, s) => {
          const [a, b, c] = picks.map((p) => p[s]!) as [PuzzleData, PuzzleData, PuzzleData];
          expect(new Set([a.id, b.id, c.id]).size, `${level.id} emplacement ${s}`).toBe(3);
          expect(b.rating, `${level.id} Difficile > Normal`).toBeGreaterThan(a.rating);
          expect(c.rating, `${level.id} Maître > Difficile`).toBeGreaterThan(b.rating);
        });
      }
    });
  }
});
