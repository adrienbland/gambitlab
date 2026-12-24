/** What to do today: the review that is due, the course to go on with, and how the week goes. No server needed. */
import type { SavedGameRecord } from "../../bridge/storage";
import { courseState, lastWorked, suggestFromGames, type Suggestion } from "./catalogue";
import { nextLessonIndex, type LessonProgress } from "./progress";
import { BOXES, dayOf, dueLines, nextDue, type Repertoire } from "./repertoire";
import type { Course } from "./types";

export interface Today {
  /** Lines of the repertoire to replay today */
  due: number;
  /** Days before the next review, null when no line has been learned */
  nextIn: number | null;
  starred: number;
  /** The course to open next: the last one worked on, else what the games call for, else the first */
  course: Course;
  index: number;
  started: boolean;
  advice: Suggestion | null;
}

export function todayPlan(courses: Course[], games: SavedGameRecord[], p: LessonProgress, r: Repertoire, now: number): Today {
  const day = dayOf(now);
  const doing = courses.filter((c) => !c.soon && courseState(c, p) === "doing").sort((a, b) => lastWorked(b, p) - lastWorked(a, p))[0];
  const advice = doing ? null : (suggestFromGames(courses, games.filter((g) => !g.inProgress).slice(0, 150), p, 1)[0] ?? null);
  const course = doing ?? advice?.course ?? courses.find((c) => !c.soon && courseState(c, p) === "todo") ?? courses[0]!;
  const next = nextDue(r, p, courses);
  return {
    due: dueLines(r, p, courses, day).length,
    nextIn: next === null ? null : next - day,
    starred: r.stars.length,
    course,
    index: nextLessonIndex(course, p),
    started: !!doing,
    advice,
  };
}

export interface ActiveDay {
  /** Number of the day, as in the review */
  day: number;
  games: number;
  /** Lessons finished and lines reviewed */
  lessons: number;
}

/** The last seven days, today last. Only what this device knows: games, finished lessons, reviewed lines. */
export function lastDays(games: SavedGameRecord[], p: LessonProgress, r: Repertoire, now: number, length = 7): ActiveDay[] {
  const today = dayOf(now);
  const days = Array.from({ length }, (_, i) => ({ day: today - length + 1 + i, games: 0, lessons: 0 }));
  const at = (day: number) => days[day - today + length - 1];
  for (const g of games) {
    const d = g.timestamp ? at(dayOf(g.timestamp)) : undefined;
    if (d) d.games++;
  }
  for (const l of Object.values(p.done)) {
    const d = at(dayOf(l.at));
    if (d) d.lessons++;
  }
  for (const line of Object.values(r.lines)) {
    // The day a line was last asked: its next date, less the wait of its box
    const d = line ? at(line.due - BOXES[line.box]!) : undefined;
    if (d) d.lessons++;
  }
  return days;
}

/** Days in a row with something done, up to today (or yesterday, while today is not over). */
export function rhythm(days: ActiveDay[]): number {
  const active = days.map((d) => d.games + d.lessons > 0);
  let end = active.length - 1;
  if (!active[end]) end--;
  let n = 0;
  while (end >= 0 && active[end]) {
    n++;
    end--;
  }
  return n;
}
