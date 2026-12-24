/**
 * Opening, attack and defence courses are written as short texts (one line per step, moves in SAN) and turned into
 * lessons here. The steps of a lesson are only computed when it is opened.
 *
 *   # id | title | summary          a new lesson
 *   @ e4 c6 d4 d5 | text            from the first move: the position, its last move being played
 *   ~ b FEN | text                  from a given position, the board seen by the player (w or b)
 *   > Nc3 dxe4 | text               goes on from where the last step ended
 *   ? Nxe4 Bf5 | say | hint | done  the player finds the move(s); "/" separates good alternatives
 *   ! Bd3 | text                    Aurèle's answer to that other move, for the last question
 *   * g:c4f7 r:f7 worried           arrows, squares and mood of the last step
 *   q question | explanation        then "+ right answer" and "- wrong answer"
 */
import { GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import type { AureleMood } from "../aureleArt";
import type { ArrowColor, Course, Lesson, LessonCategory, LessonLevel, LessonStep, Mark, MoveStep, OpeningGroup } from "../types";
import { OPENING_PUZZLES, type OpeningPuzzle } from "./puzzles";

export interface OpeningInfo {
  id: string;
  title: string;
  description: string;
  level: LessonLevel;
  /** The side the course teaches to play */
  side: "white" | "black";
  group: OpeningGroup;
  /** Moves shown on the card's small board */
  moves: string;
  /** Lessons written elsewhere, placed first */
  before?: Lesson[];
}

const COLOR: Record<string, ArrowColor> = { g: "green", r: "red", b: "blue", y: "yellow" };
const MISS = "Ce n'est pas le coup de cette ligne. Pense au plan de l'ouverture.";
const MISS_THEME = "Pas celui-là. Regarde ce que l'adversaire menace et ce qui est mal défendu.";

function play(tree: GameTree, san: string, where: string): string {
  const node = tree.playSan(san);
  if (!node?.uci) throw new Error(`${where}: ${san} est illégal depuis ${tree.current.fen}`);
  return node.uci;
}
const words = (s: string) => s.split(/\s+/).filter(Boolean);

/** The player's moves of a line, from the very first move, the other side answering by itself. */
export function recall(line: string[], side: "white" | "black", say: string): MoveStep {
  const pre = side === "black" ? line.slice(0, 1) : [];
  const rest = line.slice(pre.length);
  // It ends on a move of the player
  const solution = rest.length % 2 ? rest : rest.slice(0, -1);
  return {
    type: "move",
    fen: INITIAL_FEN,
    orientation: side,
    say,
    solution,
    hint: "Chaque coup a une raison : le centre, les pièces, le roi à l'abri.",
    miss: "Pas dans cette ligne. Demande un indice si le coup t'échappe.",
    success: "Toute la ligne, de mémoire. Elle est à toi.",
    ...(pre.length ? { pre } : {}),
  };
}

function parseLesson(text: string, side: "white" | "black", id: string, drill = true): { steps: LessonStep[]; line: string[] } {
  const steps: LessonStep[] = [];
  let tree = new GameTree();
  /** The first line of the lesson, from the first move: the one to know by heart */
  let line: string[] = [];
  let main = true;
  let orientation = side;
  const add = (uci: string[]) => {
    if (main) line = [...line, ...uci];
  };
  for (const raw of text.split("\n")) {
    const l = raw.trim();
    if (!l) continue;
    const kind = l[0]!;
    const part = l.slice(1).split(" | ").map((s) => s.trim());
    const last = steps[steps.length - 1];
    if (kind === "@") {
      if (steps.length) main = false;
      tree = new GameTree();
      const sans = words(part[0]!);
      const uci: string[] = [];
      let fen = tree.current.fen;
      for (const s of sans) {
        fen = tree.current.fen;
        uci.push(play(tree, s, id));
      }
      add(uci);
      steps.push({ type: "say", orientation, fen, play: uci.slice(-1), say: part[1]! });
    } else if (kind === "~") {
      main = false;
      const m = /^([wb]) (.+)$/.exec(part[0]!);
      if (!m) throw new Error(`${id}: « ~ w FEN » ou « ~ b FEN » attendu`);
      orientation = m[1] === "b" ? "black" : "white";
      tree = new GameTree(m[2]!);
      steps.push({ type: "say", orientation, fen: tree.current.fen, say: part[1]! });
    } else if (kind === ">") {
      const uci = words(part[0]!).map((s) => play(tree, s, id));
      add(uci);
      steps.push({ type: "say", orientation, play: uci, say: part[1]!, ...(steps.length ? {} : { fen: INITIAL_FEN }) });
    } else if (kind === "?") {
      const fen = tree.current.fen;
      const uci: string[] = [];
      const solution = words(part[0]!).map((entry) => {
        const alts = entry.split("/");
        const here = tree.current.id;
        const others = alts.slice(1).map((s) => {
          const u = play(tree, s, id);
          tree.selectNode(here);
          return u;
        });
        const first = play(tree, alts[0]!, id);
        uci.push(first);
        return [first, ...others].join("|");
      });
      add(uci);
      steps.push({ type: "move", orientation, fen, say: part[1]!, solution, hint: part[2]!, miss: drill ? MISS : MISS_THEME, ...(part[3] ? { success: part[3] } : {}) });
    } else if (kind === "!") {
      if (last?.type !== "move") throw new Error(`${id}: « ! » sans question`);
      const t = new GameTree(last.fen);
      for (const s of words(part[0]!)) (last.wrong ??= {})[play(new GameTree(t.current.fen), s, id)] = part[1]!;
    } else if (kind === "*") {
      if (!last) throw new Error(`${id}: « * » sans étape`);
      const marks: Mark[] = [];
      for (const w of words(part[0]!)) {
        const m = /^([grby]):([a-h][1-8])([a-h][1-8])?$/.exec(w);
        if (m) marks.push({ from: m[2]!, color: COLOR[m[1]!], ...(m[3] ? { to: m[3] } : {}) });
        else if (/^(happy|surprised|worried)$/.test(w)) last.mood = w as AureleMood;
        else throw new Error(`${id}: repère inconnu ${w}`);
      }
      if (marks.length) last.marks = marks;
    } else if (kind === "q") {
      steps.push({ type: "quiz", orientation, say: part[0]!, explain: part[1]!, answers: [] });
    } else if (kind === "+" || kind === "-") {
      if (last?.type !== "quiz") throw new Error(`${id}: réponse sans question`);
      last.answers.push(kind === "+" ? { text: part[0]!, correct: true } : { text: part[0]!, ...(part[1] ? { why: part[1] } : {}) });
    } else throw new Error(`${id}: ligne inconnue « ${l} »`);
  }
  if (drill && line.length > (side === "white" ? 2 : 3)) steps.push(recall(line, side, "À toi maintenant : rejoue toute la ligne de mémoire, depuis le premier coup."));
  return { steps, line };
}

/** Same object shape as a written lesson, but its steps are only built when they are read. */
function lazyLesson(id: string, title: string, summary: string, make: () => LessonStep[]): Lesson {
  let steps: LessonStep[] | undefined;
  return {
    id,
    title,
    summary,
    get steps() {
      return (steps ??= make());
    },
  };
}

const THEME: Array<[RegExp, string, string]> = [
  [/\bsmotheredMate\b/, "Le roi est enfermé par ses propres pièces. Quel saut l'achève ?", "Mat à l'étouffée. Le plus élégant de tous."],
  [/\bmate\b/, "Le roi adverse est presque nu. Regarde tous les échecs.", "Échec et mat, en pleine ouverture."],
  [/\bfork\b/, "Une de tes pièces peut attaquer deux cibles à la fois.", "Fourchette : deux cibles, un seul coup pour répondre."],
  [/\bpin\b/, "Une pièce adverse ne peut pas bouger sans danger. Profites-en.", "Le clouage a fait le travail."],
  [/\bdiscovered(Attack|Check)\b/, "Une pièce qui s'écarte peut en libérer une autre, derrière.", "Attaque à la découverte : la pièce de derrière a parlé."],
  [/\bskewer\b/, "Attaque une grosse pièce : ce qui se cache derrière tombera.", "L'enfilade : la première s'écarte, la seconde tombe."],
  [/\btrappedPiece\b/, "Une pièce adverse n'a presque plus de cases pour fuir.", "La pièce était enfermée. Il suffisait de la cueillir."],
  [/\b(attackingF2F7)\b/, "Regarde la case que seul le roi défend : f7, ou f2.", "f7 et f2, encore et toujours."],
  [/\bhangingPiece\b/, "Quelque chose n'est pas défendu. Compte les défenseurs.", "Du matériel gratuit. Il fallait le voir."],
  [/\b(sacrifice|attraction|deflection)\b/, "Donne pour recevoir : un sacrifice ouvre la porte.", "Un petit don, une grosse récolte."],
];

function puzzleStep([, fen, moves, , themes]: OpeningPuzzle, side: "white" | "black", n: number): MoveStep {
  const [pre, ...solution] = moves.split(" ");
  const [, hint, success] = THEME.find(([re]) => re.test(themes)) ?? [null, "Regarde d'abord les échecs, puis les prises, puis les menaces.", "Bien vu. L'erreur adverse est punie."];
  const mate = /\bmate\b/.test(themes);
  const says = mate
    ? ["Vraie partie. L'adversaire vient de se tromper, et son roi est en danger : trouve le mat.", "Encore un roi mal gardé, dans une vraie partie. Mate-le."]
    : ["Une vraie partie jouée dans cette ouverture. L'adversaire vient de se tromper. Punis-le.", "Autre partie, autre erreur. Trouve le coup qui gagne.", "Regarde bien le dernier coup adverse : que laisse-t-il ?"];
  return { type: "move", fen, pre: [pre!], solution, orientation: side, say: says[n % says.length]!, hint, success, ...(mate ? { accept: "mate" as const } : {}) };
}

export function opening(info: OpeningInfo, text: string): Course {
  const { id, side } = info;
  const parts = text.split(/^\s*# /m).slice(1);
  const lines: Array<{ title: string; line: () => string[] }> = [];
  const own = parts.map((p) => {
    const cut = p.indexOf("\n");
    const [lid, title, summary] = p.slice(0, cut).split(" | ").map((s) => s.trim()) as [string, string, string];
    let parsed: ReturnType<typeof parseLesson> | undefined;
    const get = () => (parsed ??= parseLesson(p.slice(cut + 1), side, lid));
    lines.push({ title, line: () => get().line });
    return lazyLesson(lid, title, summary, () => get().steps);
  });
  const lessons = [...(info.before ?? []), ...own];
  const puzzles = OPENING_PUZZLES[id];
  if (puzzles?.length)
    lessons.push(lazyLesson(`${id}-tactics`, "Pièges et tactiques", `${puzzles.length} vraies parties où l'adversaire s'est trompé.`, () => puzzles.map((p, i) => puzzleStep(p, side, i))));
  if (lines.length >= 2)
    lessons.push(
      lazyLesson(`${id}-review`, "Révision générale", "Toutes les lignes du cours de mémoire, puis une partie contre le bot.", () => {
        const all = lines.map((l) => ({ ...l, moves: l.line() })).filter((l) => l.moves.length > 3);
        const tree = new GameTree();
        // The game starts from the course's first line, the player to move
        for (const u of all[0]!.moves) tree.playUci(u);
        if ((tree.getStatus().turn === "white") !== (side === "white")) tree.goBack();
        return [
          { type: "say", orientation: side, fen: INITIAL_FEN, say: "Révision : je joue l'adversaire, toi tu retrouves chaque ligne depuis le premier coup." },
          ...all.map((l) => recall(l.moves, side, `De mémoire : « ${l.title} ».`)),
          {
            type: "game",
            fen: tree.current.fen,
            orientation: side,
            goal: "hold",
            moves: 12,
            botElo: 1300,
            book: true,
            say: "Et maintenant, la suite sans filet : joue 12 coups contre le bot avec tes idées de l'ouverture.",
            success: "Douze coups tenus. L'ouverture est faite pour ça : arriver au milieu de partie en bon état.",
          },
        ];
      }),
    );
  return { id, title: info.title, description: info.description, level: info.level, category: "openings", group: info.group, side, moves: info.moves, lessons };
}

export interface ThemeInfo {
  id: string;
  title: string;
  description: string;
  level: LessonLevel;
  category: LessonCategory;
  /** The position on the card */
  card?: string;
  /** Real positions, a lesson of them per entry, placed last */
  puzzles?: Array<{ id: string; title: string; summary: string; set: ThemePuzzle[] }>;
}
/** [Lichess puzzle id, FEN, moves (the opponent's first), rating, what Aurèle says, hint, success] */
export type ThemePuzzle = readonly [id: string, fen: string, moves: string, rating: number, say: string, hint: string, success: string];

/** A course about an idea (attack, defence…), not about an opening: no line to know by heart. */
export function themeCourse(info: ThemeInfo, text: string): Course {
  const parts = text.split(/^\s*# /m).slice(1);
  const lessons = parts.map((p) => {
    const cut = p.indexOf("\n");
    const [lid, title, summary] = p.slice(0, cut).split(" | ").map((s) => s.trim()) as [string, string, string];
    return lazyLesson(lid, title, summary, () => parseLesson(p.slice(cut + 1), "white", lid, false).steps);
  });
  for (const z of info.puzzles ?? [])
    lessons.push(
      lazyLesson(z.id, z.title, z.summary, () =>
        z.set.map(([, fen, moves, , say, hint, success]): MoveStep => {
          const [pre, ...solution] = moves.split(" ");
          // The opponent moves first: the player has the other side
          return { type: "move", fen, pre: [pre!], solution, orientation: fen.split(" ")[1] === "w" ? "black" : "white", say, hint, success };
        }),
      ),
    );
  return { id: info.id, title: info.title, description: info.description, level: info.level, category: info.category, card: info.card, lessons };
}

/** The position of a course's card. */
export function openingFen(moves: string): string {
  const tree = new GameTree();
  for (const s of words(moves)) tree.playSan(s);
  return tree.current.fen;
}
