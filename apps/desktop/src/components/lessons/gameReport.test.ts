import { describe, expect, it } from "vitest";
import { INITIAL_FEN } from "@gambitlab/chess-core";
import type { SavedGameRecord } from "../../bridge/storage";
import { COURSES } from "./courses";
import { gameAgainstCourse, openingResults } from "./gameReport";
import { dayOf, type Repertoire } from "./repertoire";
import { lastDays, rhythm, todayPlan } from "./today";
import type { Course } from "./types";

const CARO: Course = {
  id: "caro",
  title: "Caro-Kann",
  description: "",
  level: "beginner",
  category: "openings",
  side: "black",
  moves: "e4 c6",
  lessons: [{ id: "caro-1", title: "Avance", summary: "", steps: [{ type: "move", fen: INITIAL_FEN, pre: ["e2e4"], solution: ["c7c6", "d2d4", "d7d5", "e4e5", "c8f5"], say: "", hint: "" }] }],
};

describe("une partie face à son cours", () => {
  const read = (pgn: string) => gameAgainstCourse([CARO], pgn, "black");
  it("dit quand le joueur quitte le cours, et le coup du cours", () => {
    const r = read("1. e4 c6 2. d4 d5 3. e5 e6 4. Nf3 c5")!;
    expect(r.followed).toBe(5);
    expect(r.left).toMatchObject({ by: "black", moveNumber: 3, san: "e6", taught: { san: "Bf5", uci: "c8f5" } });
    expect(r.lesson).toBe(0);
  });
  it("dit quand c'est l'adversaire qui en sort", () => {
    expect(read("1. e4 c6 2. d4 d5 3. exd5 cxd5")!.left).toMatchObject({ by: "white", moveNumber: 3, san: "exd5", taught: null });
  });
  it("ne reproche rien quand le cours s'arrête là, ou la partie", () => {
    expect(read("1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6")!).toMatchObject({ followed: 6, left: null });
    expect(read("1. e4 c6 2. d4")!).toMatchObject({ followed: 3, left: null });
  });
  it("retrouve le cours après une interversion", () => {
    expect(read("1. e4 c6 2. d4 d5 3. e5 Bf5")!.followed).toBe(6);
  });
  it("se tait sans cours pour cette ouverture, ou depuis une autre position", () => {
    expect(read("1. d4 d5")).toBeNull();
    expect(read('[FEN "8/8/8/8/8/8/8/K1k5 w - - 0 1"]\n\n1. e4 c6')).toBeNull();
  });
  it("marche sur les vrais cours", () => {
    const r = gameAgainstCourse(COURSES, "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6", "black");
    expect(r?.followed).toBeGreaterThanOrEqual(8);
  });
});

describe("résultats par ouverture", () => {
  it("compte par famille et par couleur, avec le cours", () => {
    const g = (openingName: string, playerColor: "white" | "black", playerResult: "win" | "loss" | "draw") => ({ pgn: "1. e4 c6 2. d4", openingName, playerColor, playerResult, accuracy: { white: 80, black: 70 } });
    const rows = openingResults([CARO], [g("Caro-Kann : variante d'avance", "black", "win"), g("Caro-Kann : échange", "black", "draw"), g("Caro-Kann", "white", "loss"), { pgn: "", inProgress: true }]);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ name: "Caro-Kann", side: "black", games: 2, wins: 1, draws: 1, points: 75, accuracy: 70, course: CARO });
    expect(rows[1]).toMatchObject({ side: "white", points: 0, course: null });
  });
});

describe("le programme du jour", () => {
  const now = new Date(2026, 5, 10, 15).getTime();
  const day = dayOf(now);
  const none: Repertoire = { stars: [], lines: {} };
  const game = (daysAgo: number) => ({ timestamp: now - daysAgo * 86_400_000 }) as SavedGameRecord;
  it("reprend le cours commencé, avec les lignes à revoir", () => {
    const two: Course = { ...CARO, lessons: [CARO.lessons[0]!, { ...CARO.lessons[0]!, id: "caro-2" }] };
    const p = { done: { "caro-1": { at: now - 2 * 86_400_000, perfect: true } } };
    expect(todayPlan([two], [], p, { stars: ["caro"], lines: {} }, now)).toMatchObject({ due: 1, course: two, index: 1, started: true, starred: 1 });
  });
  it("propose un premier cours à un nouveau joueur", () => {
    expect(todayPlan([CARO], [], { done: {} }, none, now)).toMatchObject({ due: 0, nextIn: null, course: CARO, index: 0, started: false });
  });
  it("compte les sept derniers jours et les jours d'affilée", () => {
    const days = lastDays([game(1), game(1), game(9)], { done: { a: { at: now - 2 * 86_400_000, perfect: false } } }, { stars: [], lines: { b: { box: 1, due: day - 3 + 3 } } }, now);
    expect(days.map((d) => d.games + d.lessons)).toEqual([0, 0, 0, 1, 1, 2, 0]);
    // Today is not over: yesterday still counts
    expect(rhythm(days)).toBe(3);
    expect(rhythm(lastDays([], { done: {} }, none, now))).toBe(0);
  });
});
