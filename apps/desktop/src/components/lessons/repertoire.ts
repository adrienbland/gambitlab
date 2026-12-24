/**
 * "Mon répertoire": the openings the player starred, and the daily review of their lines.
 * Spaced repetition with simple boxes: a line known goes to the next box and comes back later, a
 * line missed starts again the next day. Kept on this device, next to the lesson progress.
 */
import { INITIAL_FEN } from "@gambitlab/chess-core";
import type { LessonProgress } from "./progress";
import type { Course, Lesson, MoveStep } from "./types";

/** Days before a line comes back, by box */
export const BOXES = [1, 3, 7, 16, 35] as const;
/** Lines asked in one sitting: enough to work, short enough to come back tomorrow */
export const REVIEW_SIZE = 12;

export interface LineBox {
  /** 0 to 4, index in BOXES */
  box: number;
  /** Day (see dayOf) from which it is asked again */
  due: number;
}
export interface Repertoire {
  /** Course ids, in the order they were starred */
  stars: string[];
  /** Lesson id → where its line stands. `null`: this lesson has no line to know by heart */
  lines: Record<string, LineBox | null>;
}

const KEY = "gambitlab_repertoire_v1";
const empty = (): Repertoire => ({ stars: [], lines: {} });

export function loadRepertoire(): Repertoire {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Repertoire> | null;
    if (!v || typeof v !== "object") return empty();
    const lines: Repertoire["lines"] = {};
    for (const [id, l] of Object.entries(v.lines ?? {})) {
      if (l === null) lines[id] = null;
      else if (typeof l?.box === "number" && typeof l.due === "number") lines[id] = { box: Math.max(0, Math.min(BOXES.length - 1, Math.floor(l.box))), due: l.due };
    }
    return { stars: Array.isArray(v.stars) ? v.stars.filter((s) => typeof s === "string") : [], lines };
  } catch {
    // Unreadable or blocked storage: start empty
    return empty();
  }
}

export function saveRepertoire(r: Repertoire): Repertoire {
  try {
    localStorage.setItem(KEY, JSON.stringify(r));
  } catch {
    // Not saved, still shown for this session
  }
  return r;
}

/** Number of the day where the player lives: a line reviewed late at night is due the next morning. */
export function dayOf(time: number): number {
  const d = new Date(time);
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

export const toggleStar = (r: Repertoire, courseId: string): Repertoire => ({
  ...r,
  stars: r.stars.includes(courseId) ? r.stars.filter((s) => s !== courseId) : [...r.stars, courseId],
});

/** Lessons added to every opening course: real games, and the review of all its lines */
export const isExtra = (course: Course, lesson: Lesson) => lesson.id === `${course.id}-tactics` || lesson.id === `${course.id}-review`;

export interface DueLine {
  course: Course;
  lesson: Lesson;
  due: number;
  box: number;
}

/**
 * A few lessons only explain: they have no line to replay, and are noted so. Done when a lesson is
 * finished and when its course is starred, so that the count of the day never reads any step.
 */
export function noteLineless(r: Repertoire, lessons: Lesson[]): Repertoire {
  const none = lessons.filter((l) => r.lines[l.id] === undefined && !lineOf(l));
  return none.length ? { ...r, lines: { ...r.lines, ...Object.fromEntries(none.map((l) => [l.id, null])) } } : r;
}

/** Lines the player has met (lesson finished, or line already asked), with the day they come back. */
function metLines(r: Repertoire, p: LessonProgress, courses: Course[]): DueLine[] {
  const out: DueLine[] = [];
  for (const id of r.stars) {
    const course = courses.find((c) => c.id === id);
    for (const lesson of course?.lessons ?? []) {
      if (isExtra(course!, lesson)) continue;
      const known = r.lines[lesson.id];
      if (known === null) continue;
      const done = p.done[lesson.id];
      if (known) out.push({ course: course!, lesson, ...known });
      else if (done) out.push({ course: course!, lesson, box: 0, due: dayOf(done.at) + BOXES[0] });
    }
  }
  return out;
}

/** The lines to review on a day, the most overdue first. No lesson step is read here. */
export const dueLines = (r: Repertoire, p: LessonProgress, courses: Course[], day: number): DueLine[] =>
  metLines(r, p, courses)
    .filter((l) => l.due <= day)
    .sort((a, b) => a.due - b.due || a.box - b.box);

/** The next day with something to review, null when no line is known yet. */
export function nextDue(r: Repertoire, p: LessonProgress, courses: Course[]): number | null {
  const days = metLines(r, p, courses).map((l) => l.due);
  return days.length ? Math.min(...days) : null;
}

/**
 * Notes an answer. Known on the due day: next box. Known before that day: nothing changes (doing a
 * line ten times in an evening does not make it known). Missed: back to the first box.
 */
export function gradeLine(r: Repertoire, lessonId: string, clean: boolean, day: number): Repertoire {
  const known = r.lines[lessonId];
  if (known && clean && known.due > day) return r;
  const box = !clean || !known ? 0 : Math.min(BOXES.length - 1, known.box + 1);
  return { ...r, lines: { ...r.lines, [lessonId]: { box, due: day + BOXES[box]! } } };
}

/** The line of a lesson to replay from the first move (its last such step), if it has one. */
export function lineOf(lesson: Lesson): MoveStep | null {
  for (let i = lesson.steps.length - 1; i >= 0; i--) {
    const s = lesson.steps[i]!;
    if (s.type === "move" && s.fen === INITIAL_FEN) return s;
  }
  return null;
}

/** Same line whatever the lesson it is asked in (the general review of a course asks them all) */
export const lineKey = (s: MoveStep): string => [...(s.pre ?? []), ...s.solution].join(" ");

/** The day's lesson, built when the review starts. `ids[i]`: the lesson step i comes from. */
export function buildReview(due: DueLine[], size = REVIEW_SIZE): { lesson: Lesson | null; ids: string[]; without: string[] } {
  const steps: MoveStep[] = [];
  const ids: string[] = [];
  const without: string[] = [];
  for (const { course, lesson } of due) {
    if (steps.length >= size) break;
    const line = lineOf(lesson);
    if (!line) {
      without.push(lesson.id);
      continue;
    }
    steps.push({ ...line, say: `${course.title} : « ${lesson.title} ». Toute la ligne, depuis le premier coup.` });
    ids.push(lesson.id);
  }
  return { lesson: steps.length ? { id: `review-${ids.join("-")}`, title: "Révision du jour", summary: "", steps } : null, ids, without };
}
