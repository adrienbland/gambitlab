import { beforeEach, describe, expect, it } from "vitest";

// The story saves in localStorage and tells the app through window events
const mem = new Map<string, string>();
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  },
  window: { dispatchEvent: () => true, addEventListener: () => {}, removeEventListener: () => {} },
  CustomEvent: class {
    constructor(public type: string) {}
  },
  Event: class {
    constructor(public type: string) {}
  },
});

const { recordBotLevelResult, settleAccuracyBonus, loadProgress } = await import("./progress");

const level = { levelId: "c1.m1.n7", mode: "normal" as const, title: "", opponentName: "", elo: 1000, playstyle: "human_balanced" as const, playerColor: "white" as const, minutes: 0, increment: 0, hints: true, takeback: false, badge: "", objective: "" };
const win = { won: true, draw: false, fullMoves: 60, lostQueen: false, promoted: false, usedHint: false };

describe("story accuracy bonus", () => {
  beforeEach(() => mem.clear());
  it("a win gives the bonus star only once Stockfish measured enough accuracy", () => {
    const first = recordBotLevelResult(level as never, win);
    expect(first.stars).toEqual([true, true, false]);
    expect(settleAccuracyBonus(level as never, 72.4, 60)).toBe(true);
    const p = loadProgress();
    expect(p.story["c1.m1.n7"]?.normal?.stars).toEqual([true, true, true]);
    expect(p.story["c1.m1.n7"]?.normal?.bestAccuracy).toBe(72);
    expect(p.last?.stars[2]).toBe(true);
    expect(p.last?.newStars).toBe(3);
  });
  it("not enough accuracy: no bonus star", () => {
    recordBotLevelResult(level as never, win);
    expect(settleAccuracyBonus(level as never, 61, 30)).toBe(false);
    expect(loadProgress().story["c1.m1.n7"]?.normal?.stars[2]).toBe(false);
  });
  it("no measure: a quick win gives it, a long one does not", () => {
    recordBotLevelResult(level as never, win);
    expect(settleAccuracyBonus(level as never, null, 60)).toBe(false);
    expect(settleAccuracyBonus(level as never, null, 40)).toBe(true);
  });
});
