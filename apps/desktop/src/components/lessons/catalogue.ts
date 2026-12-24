/**
 * The course catalogue without its interface: search (names, common names, moves), filters,
 * sorting, sections, and the opening of a game matched to a course. Only titles, summaries and
 * moves are read here, never the steps of a lesson (they are built when the lesson is opened).
 */
import { frenchSan, GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import type { LessonProgress } from "./progress";
import { CATEGORIES, LEVELS, OPENING_GROUPS, type Course, type LessonCategory, type LessonLevel } from "./types";

/** Lower case, no accents, no punctuation: what the player types and what is searched look alike */
export const plain = (s: string): string =>
  s
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Other names people use, added to every course whose id, title or description has the first word(s) */
const ALIASES: Array<[RegExp, string]> = [
  [/espagnole|ruy/, "ruy lopez spanish partie espagnole"],
  [/italien/, "giuoco piano italian game partie italienne"],
  [/ecossais/, "scotch game partie ecossaise"],
  [/viennoise/, "vienna game partie viennoise"],
  [/gambit du roi|kings gambit/, "king s gambit kings gambit roi"],
  [/sicilien/, "sicilian defense defense sicilienne"],
  [/francaise|french/, "french defense"],
  [/caro kann/, "caro cann karo kan"],
  [/scandinav/, "scandinavian center counter"],
  [/londres|london/, "london system londre"],
  [/gambit dame|queens gambit|\bqg/, "queen s gambit queens gambit"],
  [/\best indienne|kings indian/, "king s indian kid eid defense est indienne"],
  [/nimzo/, "nimzo indian nimzowitsch"],
  [/ouest indienne|queens indian/, "queen s indian"],
  [/grunfeld|gruenfeld/, "grunfeld gruenfeld"],
  [/hollandaise|dutch/, "dutch defense defense hollandaise stonewall leningrad"],
  [/anglaise|english/, "english opening ouverture anglaise"],
  [/petroff|russe/, "petrov russian game partie russe"],
  [/volga|benko/, "benko gambit volga"],
  [/stafford/, "stafford gambit"],
  [/dragon/, "dragon accelere yougoslave"],
  [/slave|slav\b/, "slav defense defense slave"],
  [/halloween/, "halloween gambit"],
  [/englund/, "englund gambit"],
  [/smith morra/, "smith morra gambit sicilienne"],
  [/italien|evans|fried|fegatello/, "fegatello fried liver fried liver attack"],
  [/finale/, "endgame fin de partie"],
  [/mat\b|mats\b/, "checkmate mate echec et mat"],
  [/tactique/, "tactics fourchette clouage enfilade"],
];

const MOVE = /^(?:[o0]-[o0](?:-[o0])?|[kqrbncftdKQRBNCFTD]?[a-h]?[1-8]?x?[a-h][1-8](?:=?[qrbncftdQRBNCFTD])?)[+#]?$/i;
const bareMove = (s: string) => s.toLowerCase().replace(/[x+#=]/g, "").replace(/0/g, "o");

/** "1.e4 c6 2. d4" → ["e4", "c6", "d4"]; null when it is not a line of moves */
export function movesOfQuery(query: string): string[] | null {
  const tokens = query.replace(/\d+\s*\.+/g, " ").replace(/[….,]/g, " ").split(/\s+/).filter(Boolean);
  return tokens.length && tokens.every((t) => MOVE.test(t)) ? tokens.map(bareMove) : null;
}

interface Entry {
  title: string;
  /** title, id and other names */
  names: string;
  lessons: Array<{ title: string; text: string }>;
  description: string;
  /** Moves of the card, English then French letters */
  moves: string[][];
}
const index = new WeakMap<Course, Entry>();
const sans = (moves?: string) => (moves ?? "").split(/\s+/).filter(Boolean);

function entryOf(course: Course): Entry {
  const known = index.get(course);
  if (known) return known;
  const title = plain(course.title);
  const own = `${title} ${plain(course.id)}`;
  const description = plain(course.description);
  const group = OPENING_GROUPS.find((g) => g.id === course.group)?.label ?? "";
  const entry: Entry = {
    title,
    names: [own, ...ALIASES.filter(([re]) => re.test(own)).map(([, w]) => w)].join(" "),
    lessons: course.lessons.map((l) => ({ title: plain(l.title), text: `${plain(l.title)} ${plain(l.summary)}` })),
    description: `${description} ${plain(group)} ${plain(CATEGORIES.find((c) => c.id === course.category)?.label ?? "")}`,
    moves: [sans(course.moves).map(bareMove), sans(course.moves).map((m) => bareMove(frenchSan(m)))],
  };
  index.set(course, entry);
  return entry;
}

/** At most one letter wrong, added or missing: "nimzo indiene" still finds its course */
function almost(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y;
}
const starts = (text: string, word: string) => ` ${text}`.includes(` ${word}`);

export interface Hit {
  course: Course;
  score: number;
  /** The lesson that answers the search, when the course's own name does not */
  lesson?: number;
}

/** How well a course answers the search; null when it does not. */
export function searchCourse(course: Course, query: string): Hit | null {
  const e = entryOf(course);
  const line = movesOfQuery(query);
  if (line && e.moves[0]!.length) {
    const fits = e.moves.some((m) => line.slice(0, m.length).every((t, i) => t === m[i]));
    // The closest to what was typed first: "e4 c6" gives the Caro-Kann before its cousins
    if (fits) return { course, score: 1000 - Math.abs(e.moves[0]!.length - line.length) };
  }
  const q = plain(query);
  if (!q) return { course, score: 0 };
  let score = 0;
  let named = true;
  for (const word of q.split(" ")) {
    if (starts(e.title, word)) score += 100;
    else if (starts(e.names, word)) score += 60;
    else if (word.length >= 5 && e.names.split(" ").some((n) => almost(n, word))) score += 40;
    else {
      named = false;
      if (e.lessons.some((l) => starts(l.title, word))) score += 30;
      else if (starts(e.description, word) || e.lessons.some((l) => starts(l.text, word))) score += 10;
      else return null;
    }
  }
  if (e.title.startsWith(q)) score += 50;
  if (named) return { course, score };
  const words = q.split(" ");
  const lesson = e.lessons.findIndex((l) => words.every((w) => starts(l.text, w)));
  return { course, score: score + (lesson >= 0 ? 20 : 0), ...(lesson >= 0 ? { lesson } : {}) };
}

export type CourseState = "todo" | "doing" | "done";
export function courseState(course: Course, p: LessonProgress): CourseState {
  const done = course.lessons.filter((l) => p.done[l.id]).length;
  return done === 0 ? "todo" : done === course.lessons.length ? "done" : "doing";
}
/** When the course was last worked on (0: never) */
export const lastWorked = (course: Course, p: LessonProgress): number =>
  course.lessons.reduce((t, l) => Math.max(t, p.done[l.id]?.at ?? 0), 0);

export type Sort = "path" | "name" | "level" | "recent";
/** "white" / "black": every opening of that side; else one opening group */
export type OpeningFilter = "white" | "black" | NonNullable<Course["group"]>;
export interface Filters {
  query: string;
  category: LessonCategory | null;
  level: LessonLevel | null;
  state: CourseState | null;
  opening: OpeningFilter | null;
  sort: Sort;
}
export const NO_FILTERS: Filters = { query: "", category: null, level: null, state: null, opening: null, sort: "path" };

const levelRank = (c: Course) => LEVELS.findIndex((l) => l.id === c.level);

export function findCourses(courses: Course[], f: Filters, p: LessonProgress): Hit[] {
  const hits: Hit[] = [];
  for (const c of courses) {
    if (f.category && c.category !== f.category) continue;
    if (f.level && c.level !== f.level) continue;
    if (f.opening && c.side !== f.opening && c.group !== f.opening) continue;
    if (f.state && (c.soon || courseState(c, p) !== f.state)) continue;
    const hit = f.query.trim() ? searchCourse(c, f.query) : { course: c, score: 0 };
    if (hit) hits.push(hit);
  }
  const by: Record<Sort, (a: Hit, b: Hit) => number> = {
    path: (a, b) => b.score - a.score || levelRank(a.course) - levelRank(b.course),
    // "La Caro-Kann" is looked for at C
    name: (a, b) => sortName(a.course).localeCompare(sortName(b.course), "fr"),
    level: (a, b) => levelRank(a.course) - levelRank(b.course) || sortName(a.course).localeCompare(sortName(b.course), "fr"),
    recent: (a, b) => lastWorked(b.course, p) - lastWorked(a.course, p) || levelRank(a.course) - levelRank(b.course),
  };
  return hits.sort(by[f.sort]);
}
const sortName = (c: Course) => c.title.replace(/^(?:L['’]|Le |La |Les )/i, "");

export interface Section {
  id: string;
  label: string;
  hits: Hit[];
}
/** The catalogue as it is browsed: one section per theme, the openings by side and first move. */
export function sectionsOf(hits: Hit[]): Section[] {
  const out: Section[] = [];
  const add = (id: string, label: string, keep: (c: Course) => boolean) => {
    const own = hits.filter((h) => keep(h.course));
    if (own.length) out.push({ id, label, hits: own });
  };
  add("start", "Pour commencer", (c) => c.category === "rules" || (c.category === "openings" && !c.group));
  for (const cat of CATEGORIES) {
    if (cat.id === "rules") continue;
    if (cat.id !== "openings") add(cat.id, cat.label, (c) => c.category === cat.id);
    else for (const g of OPENING_GROUPS) add(g.id, g.label, (c) => c.category === "openings" && c.group === g.id);
  }
  return out;
}

// ------------------------------------------------------------------------------- The card's board

/** Courses written before the cards had a position */
const CARDS: Record<string, string> = {
  "learn-to-play": INITIAL_FEN,
  "first-tactics": "r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
  "opening-principles": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  "basic-endgames": "k7/8/1K6/8/8/8/7Q/8 w - - 0 1",
  "middlegame-plans": "r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/N1P2N2/P3BPPP/R1BQ1RK1 w - - 0 1",
  combinations: "r1b4k/ppp2Bpp/2n5/2b5/4n3/3p4/PPP2qPP/RNBQ1R1K w - - 1 14",
  "pawn-structures": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
  "rook-endgames": "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",
  prophylaxis: "4q1k1/5pp1/4p3/2p3P1/p2p4/1P3P1R/P1P3P1/2KR4 b - - 1 30",
  "tactics-plus": "4rr2/8/6k1/pp1B2p1/5pP1/3Pp3/2P1R1K1/7R w - - 0 38",
  "famous-mates": "2rq1rk1/pp3ppp/3b1n2/3p4/8/1NPbBQ1P/PP1N1PP1/2KR3R w - - 8 18",
  "endgames-plus": "8/2n5/P1N2kPK/8/1P6/3p4/8/8 w - - 1 60",
};
const cards = new Map<string, string>();

/** The position shown for a course, played once and kept. */
export function cardFen(course: Course): string {
  const key = course.card ?? course.moves ?? course.id;
  let fen = cards.get(key);
  if (!fen) {
    fen = course.card ?? (course.moves ? linePositions(course.moves).at(-1)!.fen : (CARDS[course.id] ?? INITIAL_FEN));
    cards.set(key, fen);
  }
  return fen;
}

export interface LinePosition {
  /** null: before the first move */
  san: string | null;
  uci: string | null;
  fen: string;
}
/** Every position of a line of moves, the starting one included. */
export function linePositions(moves: string): LinePosition[] {
  const tree = new GameTree();
  const out: LinePosition[] = [{ san: null, uci: null, fen: tree.current.fen }];
  for (const san of sans(moves)) {
    const n = tree.playSan(san);
    if (!n) break;
    out.push({ san: n.san, uci: n.uci, fen: n.fen });
  }
  return out;
}

// ------------------------------------------------------------------------------- From the games

/** First moves of a PGN, without its headers, comments, variations and clocks. */
export function firstMoves(pgn: string, plies = 14): string[] {
  let text = pgn.replace(/^\s*\[[^\]]*\]\s*$/gm, " ").replace(/\{[^}]*\}/g, " ").replace(/;[^\n]*/g, " ");
  while (/\([^()]*\)/.test(text)) text = text.replace(/\([^()]*\)/g, " ");
  return text
    .replace(/\d+\s*\.+/g, " ")
    .replace(/\$\d+/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/[!?]+$/, ""))
    .filter((t) => MOVE.test(t))
    .slice(0, plies);
}

/** The course that teaches the opening of a game, for the side the player had: the longest match. */
export function courseForGame(courses: Course[], moves: string[], side: "white" | "black"): Course | null {
  const game = moves.map(bareMove);
  let best: Course | null = null;
  let length = 0;
  for (const c of courses) {
    if (c.side !== side || c.soon) continue;
    const line = entryOf(c).moves[0]!;
    if (line.length > length && line.length <= game.length && line.every((m, i) => m === game[i])) {
      best = c;
      length = line.length;
    }
  }
  return best;
}

export interface Suggestion {
  course: Course;
  games: number;
  /** Share of the points won in them, 0 to 1 */
  points: number;
}
/** Openings the player meets often and scores badly in, whose course is not finished: work there first. */
export function suggestFromGames(
  courses: Course[],
  games: Array<{ pgn: string; playerColor?: "white" | "black"; playerResult?: "win" | "loss" | "draw" }>,
  p: LessonProgress,
  max = 3,
): Suggestion[] {
  const found = new Map<Course, { games: number; points: number }>();
  for (const g of games) {
    if (!g.playerColor || !g.playerResult || /\[FEN /.test(g.pgn)) continue;
    const course = courseForGame(courses, firstMoves(g.pgn), g.playerColor);
    if (!course) continue;
    const s = found.get(course) ?? { games: 0, points: 0 };
    s.games++;
    s.points += g.playerResult === "win" ? 1 : g.playerResult === "draw" ? 0.5 : 0;
    found.set(course, s);
  }
  return [...found]
    .filter(([c]) => courseState(c, p) !== "done")
    .map(([course, s]) => ({ course, games: s.games, points: s.points / s.games }))
    // Points left on the board: many games and few points come first
    .sort((a, b) => b.games * (1 - b.points) - a.games * (1 - a.points) || b.games - a.games)
    .slice(0, max);
}
