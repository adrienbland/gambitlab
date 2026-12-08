import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, Check, ChevronRight, Lock, Play, Sparkles } from "lucide-react";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { AureleSays } from "./Aurele";
import { aureleLine } from "./aureleArt";
import { COURSES } from "./courses";
import { LessonPlayer } from "./LessonPlayer";
import { categoryPercent, coursePercent, globalPercent, loadProgress, markLessonDone, nextLessonIndex, type LessonProgress } from "./progress";
import { CATEGORIES, LEVELS, type Course, type LessonCategory, type LessonLevel } from "./types";

const levelLabel = (id: LessonLevel) => LEVELS.find((l) => l.id === id)?.label ?? id;
const categoryLabel = (id: LessonCategory) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

/**
 * Entraînement › Cours. The catalogue (filters by level and category, a card per course with its
 * lessons) and, once a lesson is opened, the lesson itself with Maître Aurèle.
 */
export function LessonsScreen({ look, onBack }: { look: BoardLook; onBack: () => void }) {
  const [progress, setProgress] = useState<LessonProgress>(() => loadProgress());
  const [open, setOpen] = useState<{ courseId: string; index: number } | null>(null);
  const [level, setLevel] = useState<LessonLevel | null>(null);
  const [category, setCategory] = useState<LessonCategory | null>(null);
  const [welcome] = useState(() => aureleLine("welcome"));

  const shown = useMemo(
    () => COURSES.filter((c) => (!level || c.level === level) && (!category || c.category === category)),
    [level, category],
  );

  if (open) {
    const course = COURSES.find((c) => c.id === open.courseId);
    const lesson = course?.lessons[open.index];
    if (course && lesson) {
      const nextLesson = course.lessons[open.index + 1];
      return (
        <main className="w-full max-w-[1500px] mx-auto px-3 lg:px-6 py-4 lg:py-6">
          <LessonPlayer
            key={lesson.id}
            lesson={lesson}
            courseTitle={`${course.title} · ${open.index + 1}/${course.lessons.length}`}
            look={look}
            onExit={() => setOpen(null)}
            onComplete={(perfect) => setProgress((p) => markLessonDone(p, lesson.id, perfect))}
            onNext={nextLesson ? () => setOpen({ courseId: course.id, index: open.index + 1 }) : undefined}
            nextTitle={nextLesson?.title}
          />
        </main>
      );
    }
  }

  const global = globalPercent(progress);
  const doneCount = COURSES.reduce((n, c) => n + c.lessons.filter((l) => progress.done[l.id]).length, 0);
  const usedCategories = CATEGORIES.filter((c) => COURSES.some((x) => x.category === c.id));

  return (
    <main className="w-full max-w-6xl mx-auto px-4 lg:px-6 py-5 lg:py-8 space-y-6">
      <header className="space-y-4">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white">
          <ArrowLeft className="w-3.5 h-3.5" /> Entraînement
        </button>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-amber-300/90">(Entraînement, la cave)</p>
            <h1 className="font-display text-4xl sm:text-5xl font-black uppercase leading-none text-white">Cours</h1>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-zinc-900/80 border border-white/10 px-4 py-3">
            <Ring value={global} size={52} />
            <div>
              <p className="text-xs text-zinc-400">Progression globale</p>
              <p className="text-sm text-white font-semibold tabular-nums">
                {doneCount} leçon{doneCount > 1 ? "s" : ""} terminée{doneCount > 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-2xl">
          <AureleSays line={welcome} size="w-16 h-16" />
        </div>
      </header>

      <section className="space-y-2" aria-label="Filtres">
        <ChipRow label="Niveau">
          <Chip active={level === null} onClick={() => setLevel(null)}>
            Tous
          </Chip>
          {LEVELS.map((l) => (
            <Chip key={l.id} active={level === l.id} onClick={() => setLevel(level === l.id ? null : l.id)}>
              {l.label}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Thème">
          <Chip active={category === null} onClick={() => setCategory(null)}>
            Tous
          </Chip>
          {usedCategories.map((c) => {
            const pct = categoryPercent(c.id, progress);
            return (
              <Chip key={c.id} active={category === c.id} onClick={() => setCategory(category === c.id ? null : c.id)}>
                {c.label}
                {pct > 0 && <span className="ml-1.5 text-[10px] tabular-nums opacity-70">{pct} %</span>}
              </Chip>
            );
          })}
        </ChipRow>
      </section>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-zinc-500">
          Aucun cours pour ce choix. Pas encore : la cave se remplit petit à petit.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((course) => (
            <CourseCard key={course.id} course={course} progress={progress} onOpen={(index) => setOpen({ courseId: course.id, index })} />
          ))}
        </div>
      )}
    </main>
  );
}

function CourseCard({ course, progress, onOpen }: { course: Course; progress: LessonProgress; onOpen: (index: number) => void }) {
  const pct = coursePercent(course, progress);
  const resume = nextLessonIndex(course, progress);
  const started = course.lessons.some((l) => progress.done[l.id]);

  if (course.soon) {
    return (
      <article className="rounded-2xl bg-zinc-900/40 border border-dashed border-white/10 p-5 flex flex-col gap-3">
        <Tags course={course} />
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-lg font-black uppercase leading-tight text-zinc-400">{course.title}</h2>
          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-400">
            <Lock className="w-3 h-3" /> Bientôt
          </span>
        </div>
        <p className="text-sm text-zinc-500">{course.description}</p>
      </article>
    );
  }

  return (
    <article className="rounded-2xl bg-zinc-900/80 border border-white/10 p-5 flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0 space-y-2">
          <Tags course={course} />
          <h2 className="font-display text-xl font-black uppercase leading-tight text-white">{course.title}</h2>
          <p className="text-sm text-zinc-400">{course.description}</p>
        </div>
        <Ring value={pct} size={60} />
      </div>

      <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden" aria-hidden="true">
        <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${pct}%` }} />
      </div>

      <ol className="divide-y divide-white/5 rounded-xl border border-white/5 bg-zinc-950/40 overflow-hidden">
        {course.lessons.map((lesson, i) => {
          const done = progress.done[lesson.id];
          const isNext = i === resume && !done;
          return (
            <li key={lesson.id}>
              <button
                type="button"
                onClick={() => onOpen(i)}
                className={`group w-full flex items-center gap-3 px-3 py-2.5 text-left transition hover:bg-zinc-800/70 ${isNext ? "bg-amber-500/[0.07]" : ""}`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold tabular-nums ${
                    done ? "bg-emerald-500 text-zinc-950" : isNext ? "bg-amber-500 text-white" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {done ? <Check className="w-4 h-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className="flex-1 min-w-0">
                  <span className={`block text-sm font-semibold truncate ${done ? "text-zinc-300" : "text-white"}`}>{lesson.title}</span>
                  <span className="block text-xs text-zinc-500 truncate">{lesson.summary}</span>
                </span>
                {done?.perfect && <Sparkles className="w-4 h-4 text-amber-400 shrink-0" aria-label="Sans faute" />}
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 shrink-0" />
              </button>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={() => onOpen(resume)}
        className="mt-auto flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition"
      >
        <Play className="w-4 h-4" />
        {pct === 100 ? "Revoir le cours" : started ? `Reprendre : ${course.lessons[resume]?.title}` : "Commencer"}
      </button>
    </article>
  );
}

function Tags({ course }: { course: Course }) {
  return (
    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider">
      <span className="rounded-md bg-amber-500/15 text-amber-300 px-2 py-0.5">{levelLabel(course.level)}</span>
      <span className="rounded-md bg-zinc-800 text-zinc-400 px-2 py-0.5">{categoryLabel(course.category)}</span>
      {!course.soon && (
        <span className="rounded-md bg-zinc-800 text-zinc-400 px-2 py-0.5">
          {course.lessons.length} leçon{course.lessons.length > 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
}

function ChipRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 w-14 shrink-0">{label}</span>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
        active ? "bg-amber-500 border-amber-500 text-white" : "bg-zinc-900 border-white/10 text-zinc-300 hover:border-white/25 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

/** Completion ring with the percentage inside. */
function Ring({ value, size }: { value: number; size: number }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  const done = value >= 100;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${value} % terminé`}>
      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#26262B" strokeWidth="3.5" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={done ? "#4FA884" : "#D7263D"}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={`${(c * value) / 100} ${c}`}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold tabular-nums text-white">{value}%</span>
    </div>
  );
}
