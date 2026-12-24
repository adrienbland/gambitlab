import { beforeEach, describe, expect, it, vi } from "vitest";
import { INITIAL_FEN } from "@gambitlab/chess-core";
import { buildReview, BOXES, dayOf, dueLines, gradeLine, lineKey, lineOf, loadRepertoire, nextDue, noteLineless, saveRepertoire, toggleStar, type Repertoire } from "./repertoire";
import type { Course, Lesson, MoveStep } from "./types";

const line = (...solution: string[]): MoveStep => ({ type: "move", fen: INITIAL_FEN, say: "", hint: "", solution });
const lesson = (id: string, steps: Lesson["steps"] = [{ type: "say", say: "" }, line("e2e4", "e7e5", id)]): Lesson => ({ id, title: id, summary: "", steps });
const lazy = (id: string): Lesson => ({
  id,
  title: id,
  summary: "",
  get steps(): Lesson["steps"] {
    throw new Error("étapes lues trop tôt");
  },
});
const course = (id: string, lessons: Lesson[]): Course => ({ id, title: id, description: "", level: "beginner", category: "openings", side: "white", lessons });
const DAY = 86_400_000;
const T0 = new Date(2026, 11, 24, 22, 30).getTime();
const D0 = dayOf(T0);
const start: Repertoire = { stars: ["c"], lines: {} };

describe("révision espacée", () => {
  it("compte en jours du calendrier local", () => {
    expect(dayOf(T0 + 2 * 3_600_000)).toBe(D0 + 1);
    expect(dayOf(T0 - 20 * 3_600_000)).toBe(D0);
  });
  it("éloigne une ligne sue : 1, 3, 7, 16 puis 35 jours, et reste à 35", () => {
    let r = start;
    let day = D0;
    const gaps: number[] = [];
    for (let i = 0; i < 7; i++) {
      r = gradeLine(r, "a", true, day);
      gaps.push(r.lines.a!.due - day);
      day = r.lines.a!.due;
    }
    expect(gaps).toEqual([...BOXES, 35, 35]);
  });
  it("ramène une ligne ratée au lendemain", () => {
    const r = gradeLine({ stars: [], lines: { a: { box: 3, due: D0 } } }, "a", false, D0);
    expect(r.lines.a).toEqual({ box: 0, due: D0 + 1 });
  });
  it("ne compte pas deux fois une ligne refaite avant son jour, sauf si elle est ratée", () => {
    const r = gradeLine(start, "a", true, D0);
    expect(gradeLine(r, "a", true, D0)).toBe(r);
    const later: Repertoire = { stars: [], lines: { a: { box: 2, due: D0 + 5 } } };
    expect(gradeLine(later, "a", false, D0).lines.a).toEqual({ box: 0, due: D0 + 1 });
  });
  it("retient une ligne en retard sans la punir", () => {
    const r = gradeLine({ stars: [], lines: { a: { box: 1, due: D0 - 20 } } }, "a", true, D0);
    expect(r.lines.a).toEqual({ box: 2, due: D0 + 7 });
  });
});

describe("lignes du jour", () => {
  const courses = [course("c", [lazy("c1"), lazy("c2"), lazy("c3"), lazy("c-tactics"), lazy("c-review")]), course("autre", [lazy("o1")])];
  const done = (...ids: string[]) => ({ done: Object.fromEntries(ids.map((id) => [id, { at: T0 - DAY, perfect: true }])) });
  it("ne prend que les cours étoilés et les leçons vues, sans lire leurs étapes", () => {
    expect(dueLines(start, done("c1", "c-tactics", "c-review", "o1"), courses, D0).map((l) => l.lesson.id)).toEqual(["c1"]);
    expect(dueLines({ stars: [], lines: {} }, done("c1"), courses, D0)).toEqual([]);
  });
  it("demande une leçon finie le lendemain, pas le jour même", () => {
    const p = { done: { c1: { at: T0, perfect: true } } };
    expect(dueLines(start, p, courses, D0)).toEqual([]);
    expect(dueLines(start, p, courses, D0 + 1)).toHaveLength(1);
    expect(nextDue(start, p, courses)).toBe(D0 + 1);
    expect(nextDue(start, { done: {} }, courses)).toBeNull();
  });
  it("commence par la plus en retard et laisse de côté les leçons sans ligne", () => {
    const r: Repertoire = { stars: ["c"], lines: { c1: { box: 1, due: D0 - 1 }, c2: { box: 0, due: D0 - 4 }, c3: null } };
    expect(dueLines(r, done("c3"), courses, D0).map((l) => l.lesson.id)).toEqual(["c2", "c1"]);
  });
});

describe("construction de la révision", () => {
  it("prend la dernière ligne depuis le premier coup", () => {
    const l = lesson("x", [line("d2d4"), { type: "say", say: "" }, line("e2e4"), { type: "quiz", say: "", answers: [], explain: "" }]);
    expect(lineOf(l)?.solution).toEqual(["e2e4"]);
    expect(lineOf(lesson("y", [{ type: "say", say: "" }]))).toBeNull();
    expect(lineKey({ ...line("c7c5"), pre: ["e2e4"] })).toBe("e2e4 c7c5");
  });
  it("s'arrête à la taille voulue et signale les leçons sans ligne", () => {
    const c = course("c", [lesson("a"), lesson("vide", [{ type: "say", say: "" }]), lesson("b"), lesson("d")]);
    const due = c.lessons.map((l) => ({ course: c, lesson: l, due: D0, box: 0 }));
    const r = buildReview(due, 2);
    expect(r.ids).toEqual(["a", "b"]);
    expect(r.without).toEqual(["vide"]);
    expect(r.lesson?.steps).toHaveLength(2);
    expect(buildReview([]).lesson).toBeNull();
  });
});

describe("sauvegarde", () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
  });
  it("relit ce qui a été écrit", () => {
    const r = gradeLine(toggleStar({ stars: [], lines: {} }, "c"), "a", true, D0);
    saveRepertoire({ ...r, lines: { ...r.lines, vide: null } });
    expect(loadRepertoire()).toEqual({ stars: ["c"], lines: { a: { box: 0, due: D0 + 1 }, vide: null } });
    expect(toggleStar(r, "c").stars).toEqual([]);
  });
  it("repart de zéro devant une sauvegarde abîmée", () => {
    store.set("gambitlab_repertoire_v1", "{oups");
    expect(loadRepertoire()).toEqual({ stars: [], lines: {} });
    store.set("gambitlab_repertoire_v1", JSON.stringify({ stars: "x", lines: { a: { box: 99, due: 3 }, b: 4 } }));
    expect(loadRepertoire()).toEqual({ stars: [], lines: { a: { box: 4, due: 3 } } });
  });
});

describe("leçons sans ligne à réciter", () => {
  it("ne sont jamais annoncées, une fois finies", () => {
    const talk = lesson("talk", [{ type: "say", say: "" }]);
    const c = course("c", [talk, lesson("a")]);
    const p = { done: { talk: { at: T0 - 5 * DAY, perfect: true }, a: { at: T0 - 5 * DAY, perfect: true } } };
    const r = noteLineless(start, c.lessons);
    expect(r.lines).toEqual({ talk: null });
    expect(dueLines(r, p, [c], D0).map((l) => l.lesson.id)).toEqual(["a"]);
    expect(noteLineless(r, c.lessons)).toBe(r);
  });
});
