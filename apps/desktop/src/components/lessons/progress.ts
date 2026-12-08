import { COURSES } from "./courses";
import type { Course, LessonCategory } from "./types";

/** Finished lessons, kept on this device. `perfect`: done once without any miss or hint. */
export interface LessonProgress {
  done: Record<string, { at: number; perfect: boolean }>;
}

const KEY = "gambitlab_lessons_v1";

export function loadProgress(): LessonProgress {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<LessonProgress>) : null;
    if (parsed && typeof parsed.done === "object" && parsed.done) return { done: parsed.done };
  } catch {
    // Private window or blocked storage: start empty
  }
  return { done: {} };
}

/** Records a finished lesson (a perfect run is never lost by a later, clumsier one). */
export function markLessonDone(progress: LessonProgress, lessonId: string, perfect: boolean): LessonProgress {
  const before = progress.done[lessonId];
  const next: LessonProgress = {
    done: { ...progress.done, [lessonId]: { at: Date.now(), perfect: perfect || !!before?.perfect } },
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("gambitlab:training"));
  } catch {
    // Not saved, still shown for this session
  }
  return next;
}

const percent = (done: number, total: number) => (total ? Math.round((done * 100) / total) : 0);

function count(courses: Course[], p: LessonProgress): { done: number; total: number } {
  let done = 0;
  let total = 0;
  for (const c of courses) {
    if (c.soon) continue;
    for (const l of c.lessons) {
      total++;
      if (p.done[l.id]) done++;
    }
  }
  return { done, total };
}

export function coursePercent(course: Course, p: LessonProgress): number {
  const { done, total } = count([course], p);
  return percent(done, total);
}

export function categoryPercent(category: LessonCategory, p: LessonProgress): number {
  const { done, total } = count(
    COURSES.filter((c) => c.category === category),
    p,
  );
  return percent(done, total);
}

export function globalPercent(p: LessonProgress): number {
  const { done, total } = count(COURSES, p);
  return percent(done, total);
}

/** The lesson to open next in a course: the first one not done yet (or the first). */
export function nextLessonIndex(course: Course, p: LessonProgress): number {
  const i = course.lessons.findIndex((l) => !p.done[l.id]);
  return i < 0 ? 0 : i;
}
