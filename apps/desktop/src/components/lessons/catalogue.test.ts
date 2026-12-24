import { describe, expect, it } from "vitest";
import { courseForGame, findCourses, firstMoves, movesOfQuery, NO_FILTERS, plain, searchCourse, sectionsOf, suggestFromGames } from "./catalogue";
import type { Course, Lesson } from "./types";

/** Lessons whose steps must never be read by the catalogue */
const lesson = (id: string, title: string, summary = ""): Lesson => ({
  id,
  title,
  summary,
  get steps(): Lesson["steps"] {
    throw new Error("Le catalogue ne doit pas lire les étapes");
  },
});
const course = (id: string, title: string, moves?: string, more: Partial<Course> = {}): Course => ({
  id,
  title,
  description: "",
  level: "beginner",
  category: "openings",
  lessons: [lesson(`${id}-1`, "L'idée"), lesson(`${id}-2`, "La suite")],
  ...(moves ? { moves } : {}),
  ...more,
});
const CARO = course("caro-kann", "La Caro-Kann", "e4 c6 d4 d5", { side: "black", group: "black-e4", lessons: [lesson("caro-panov", "L'attaque Panov", "Le pion dame isolé.")] });
const RUY = course("ruy-lopez", "L'espagnole", "e4 e5 Nf3 Nc6 Bb5", { side: "white", group: "white-e4", level: "intermediate" });
const E5 = course("black-e5", "Répondre 1...e5", "e4 e5", { side: "black", group: "black-e4" });
const PETROFF = course("petroff", "Petroff et gambit Stafford", "e4 e5 Nf3 Nf6", { side: "black", group: "black-e4", level: "intermediate" });
const KID = course("kings-indian", "L'est-indienne", "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6", { side: "black", group: "black-d4", level: "advanced" });
const QID = course("queens-indian", "Ouest-indienne et Bogo", "d4 Nf6 c4 e6 Nf3 b6", { side: "black", group: "black-d4", level: "advanced" });
const ENDGAMES = course("rook-endgames", "Finales de tours", undefined, { category: "endgames", level: "expert" });
const ALL = [CARO, RUY, E5, PETROFF, KID, QID, ENDGAMES];
const none = { done: {} };
const find = (query: string) => findCourses(ALL, { ...NO_FILTERS, query }, none).map((h) => h.course.id);

describe("recherche dans les cours", () => {
  it("ignore les accents, la casse et la ponctuation", () => {
    expect(plain("L'Éléphant, œuvre !")).toBe("l elephant oeuvre");
    expect(find("REPONDRE")).toEqual(["black-e5"]);
    expect(find("caro kann")).toEqual(["caro-kann"]);
  });
  it("connaît les autres noms des ouvertures", () => {
    expect(find("ruy lopez")).toEqual(["ruy-lopez"]);
    expect(find("spanish")).toEqual(["ruy-lopez"]);
    expect(find("king's indian")).toEqual(["kings-indian"]);
    expect(find("partie russe")).toEqual(["petroff"]);
  });
  it("pardonne une lettre fausse dans un mot long", () => {
    expect(find("espagnolle")).toEqual(["ruy-lopez"]);
    expect(find("petrof")).toEqual(["petroff"]);
  });
  it("lit une suite de coups, en anglais, en français, avec ou sans numéros", () => {
    expect(movesOfQuery("1. e4 c6 2.d4")).toEqual(["e4", "c6", "d4"]);
    expect(movesOfQuery("caro kann")).toBeNull();
    expect(find("e4 c6")).toEqual(["caro-kann"]);
    expect(find("1.e4 e5 2.Nf3 Nc6 3.Bb5")[0]).toBe("ruy-lopez");
    expect(find("1.e4 e5 2.Cf3 Cc6 3.Fb5")[0]).toBe("ruy-lopez");
    expect(find("e4 e5 cf3 cf6")[0]).toBe("petroff");
  });
  it("va plus loin que la position de la carte", () => {
    expect(find("e4 c6 d4 d5 e5")).toEqual(["caro-kann"]);
  });
  it("retrouve une leçon et dit laquelle", () => {
    expect(searchCourse(CARO, "panov")).toMatchObject({ lesson: 0 });
    expect(searchCourse(CARO, "caro")?.lesson).toBeUndefined();
    expect(find("introuvable")).toEqual([]);
  });
});

describe("filtres, tri et rayons", () => {
  const p = { done: { "caro-panov": { at: 5, perfect: true }, "ruy-lopez-1": { at: 9, perfect: false } } };
  const ids = (f: Partial<typeof NO_FILTERS>) => findCourses(ALL, { ...NO_FILTERS, ...f }, p).map((h) => h.course.id);
  it("filtre par état, camp, groupe et niveau", () => {
    expect(ids({ state: "done" })).toEqual(["caro-kann"]);
    expect(ids({ state: "doing" })).toEqual(["ruy-lopez"]);
    expect(ids({ opening: "white" })).toEqual(["ruy-lopez"]);
    expect(ids({ opening: "black-d4" })).toEqual(["kings-indian", "queens-indian"]);
    expect(ids({ level: "expert" })).toEqual(["rook-endgames"]);
  });
  it("trie par nom sans l'article, et par dernier travail", () => {
    expect(ids({ sort: "name" }).slice(0, 3)).toEqual(["caro-kann", "ruy-lopez", "kings-indian"]);
    expect(ids({ sort: "recent" }).slice(0, 2)).toEqual(["ruy-lopez", "caro-kann"]);
  });
  it("range les ouvertures par groupe, chaque cours une seule fois", () => {
    const s = sectionsOf(findCourses(ALL, NO_FILTERS, none));
    expect(s.map((x) => x.id)).toEqual(["white-e4", "black-e4", "black-d4", "endgames"]);
    expect(s.flatMap((x) => x.hits)).toHaveLength(ALL.length);
  });
});

describe("des parties aux cours", () => {
  it("lit les premiers coups d'un PGN complet", () => {
    const pgn = '[Event "Live"]\n[White "e4"]\n\n1. e4 {[%clk 0:02:59]} 1... c6 (1... e5 2. Nf3 (2. f4)) 2. d4! $1 d5 3. Nc3 1-0';
    expect(firstMoves(pgn)).toEqual(["e4", "c6", "d4", "d5", "Nc3"]);
  });
  it("prend le cours le plus précis du bon camp", () => {
    expect(courseForGame(ALL, ["e4", "e5", "Nf3", "Nf6"], "black")?.id).toBe("petroff");
    expect(courseForGame(ALL, ["e4", "e5", "Nf3", "Nc6", "Bb5"], "black")?.id).toBe("black-e5");
    expect(courseForGame(ALL, ["e4", "c6", "d4", "d5"], "white")).toBeNull();
  });
  it("propose d'abord l'ouverture qui coûte le plus de points", () => {
    const g = (pgn: string, playerColor: "white" | "black", playerResult: "win" | "loss") => ({ pgn, playerColor, playerResult });
    const s = suggestFromGames(ALL, [g("1. e4 e5 2. Nf3 Nc6 3. Bb5", "white", "win"), g("1. e4 e5 2. Nf3 Nc6 3. Bb5", "white", "win"), g("1. e4 c6 2. d4 d5", "black", "loss")], none);
    expect(s.map((x) => x.course.id)).toEqual(["caro-kann", "ruy-lopez"]);
    expect(s[1]).toMatchObject({ games: 2, points: 1 });
  });
});
