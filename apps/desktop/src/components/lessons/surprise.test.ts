import { describe, expect, it } from "vitest";
import { GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import { stepHistories } from "./engine";
import { courseBook, inBook, lessonToReread } from "./surprise";
import type { Course, Lesson, LessonStep } from "./types";

const lesson = (id: string, steps: LessonStep[]): Lesson => ({ id, title: id, summary: "", steps });
const move = (fen: string, pre: string[], solution: string[]): LessonStep => ({ type: "move", fen, pre, solution, say: "", hint: "" });
const after = (...sans: string[]) => {
  const t = new GameTree();
  for (const s of sans) t.playSan(s);
  return t.current.fen;
};
const COURSE: Course = {
  id: "caro",
  title: "",
  description: "",
  level: "beginner",
  category: "openings",
  side: "black",
  moves: "e4 c6",
  lessons: [
    lesson("avance", [move(INITIAL_FEN, ["e2e4"], ["c7c6", "d2d4", "d7d5", "e4e5", "c8f5|c6c5"])]),
    lesson("echange", [{ type: "say", say: "", fen: after("e4", "c6", "d4"), play: ["d7d5"] }, { type: "say", say: "", play: ["e4d5", "c6d5"] }]),
    lesson("caro-tactics", [{ type: "say", say: "", fen: after("d4", "d5"), play: ["c2c4"] }]),
  ],
};

describe("partie surprise", () => {
  const book = courseBook(COURSE);
  it("connaît les positions des leçons, autres bonnes réponses comprises", () => {
    expect(inBook(book, after("e4", "c6", "d4", "d5", "e5", "Bf5"))).toBe(true);
    expect(inBook(book, after("e4", "c6", "d4", "d5", "e5", "c5"))).toBe(true);
    expect(inBook(book, after("e4", "c6", "Nf3"))).toBe(false);
  });
  it("laisse de côté les exercices tirés de vraies parties", () => {
    expect(inBook(book, after("d4", "d5", "c4"))).toBe(false);
  });
  it("retient le coup enseigné au joueur, pas ceux de l'adversaire", () => {
    expect(book.taught.get(after("e4").split(" ").slice(0, 4).join(" "))?.san).toBe("c6");
    expect(book.taught.has(after("e4", "c6").split(" ").slice(0, 4).join(" "))).toBe(false);
  });
  it("renvoie à la leçon qui suit la partie le plus loin", () => {
    const line = ["e4", "c6", "d4", "d5", "exd5"];
    const fens = line.map((_, i) => after(...line.slice(0, i + 1)));
    expect(lessonToReread(book, [...fens, after(...line, "Qxd5")])).toBe(1);
    expect(lessonToReread(book, [after("d4")])).toBeNull();
  });
});

describe("ligne jusqu'ici", () => {
  it("retrouve les coups qui mènent à chaque étape grâce à la ligne complète", () => {
    const l = lesson("x", [
      { type: "say", say: "", fen: after("e4", "c6", "d4"), play: ["d7d5"] },
      { type: "say", say: "", play: ["e4e5"] },
      { type: "say", say: "", fen: "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1" },
      move(INITIAL_FEN, ["e2e4"], ["c7c6", "d2d4", "d7d5"]),
    ]);
    expect(stepHistories(l).map((h) => h.map((m) => m.san).join(" "))).toEqual(["e4 c6 d4", "e4 c6 d4 d5", "", ""]);
    expect(stepHistories(l)[1]!.map((m) => m.ply)).toEqual([1, 2, 3, 4]);
  });
  it("s'appuie sur les premiers coups du cours", () => {
    const l = lesson("x", [{ type: "say", say: "", fen: after("d4", "d5") }]);
    expect(stepHistories(l, undefined, "d4 d5 c4")[0]!.map((m) => m.san)).toEqual(["d4", "d5"]);
  });
});
