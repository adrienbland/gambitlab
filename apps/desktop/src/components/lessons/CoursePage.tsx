import { useEffect, useMemo, useState } from "react";
import { Bot, Check, ChevronRight, Play, Repeat, Shuffle, Target } from "lucide-react";
import { Board2D } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { SideDot } from "../ui";
import { cardFen, linePositions } from "./catalogue";
import { MoveLine } from "./MoveLine";
import { CourseProgress, levelLabel, Seal, StarButton } from "./parts";
import { nextLessonIndex, type LessonProgress } from "./progress";
import { isExtra } from "./repertoire";
import { CATEGORIES, type Course } from "./types";

const NONE = new Map<string, string[]>();
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The opening's first moves, played once on arrival, then followed move by move with a click. */
function OpeningBoard({ course, look }: { course: Course; look: BoardLook }) {
  const line = useMemo(() => linePositions(course.moves ?? ""), [course.moves]);
  const [at, setAt] = useState(() => (still() ? line.length - 1 : 0));
  const [auto, setAuto] = useState(!still());
  useEffect(() => {
    if (!auto || at >= line.length - 1) return;
    const t = window.setTimeout(() => setAt(at + 1), at === 0 ? 500 : 420);
    return () => clearTimeout(t);
  }, [auto, at, line.length]);
  const p = line[at]!;
  return (
    <div className="flex lg:flex-col gap-3">
      <div className="shrink-0 overflow-hidden rounded-xl [--board:200px] min-[400px]:[--board:216px] sm:[--board:320px] lg:[--board:384px]" style={{ width: "var(--board)", height: "var(--board)" }}>
        <Board2D
          fen={p.fen}
          turnColor={p.fen.split(" ")[1] === "b" ? "black" : "white"}
          movableColor="none"
          orientation={course.side ?? "white"}
          dests={NONE}
          lastMove={p.uci ? [p.uci.slice(0, 2), p.uci.slice(2, 4)] : undefined}
          isCheck={false}
          theme={look.theme}
          coordinates={false}
          showDests={false}
          highlightLastMove
          animationMs={still() ? 0 : 220}
          autoQueen
          onMove={() => {}}
        />
      </div>
      <MoveLine
        moves={line.slice(1).map((l, i) => ({ san: l.san!, ply: i + 1 }))}
        current={at - 1}
        onPick={(i) => {
          setAuto(false);
          setAt(i + 1);
        }}
        label="Premiers coups de l'ouverture"
        className="flex-wrap content-start"
      />
    </div>
  );
}

export function CoursePage({
  course,
  progress,
  look,
  starred,
  onStar,
  onLesson,
  onSurprise,
  onPlayBot,
}: {
  course: Course;
  progress: LessonProgress;
  look: BoardLook;
  starred: boolean;
  onStar: () => void;
  onLesson: (index: number) => void;
  onSurprise: () => void;
  onPlayBot?: () => void;
}) {
  const lessons = course.lessons.map((lesson, index) => ({ lesson, index, done: progress.done[lesson.id] }));
  const main = lessons.filter((l) => !isExtra(course, l.lesson));
  const extra = lessons.filter((l) => isExtra(course, l.lesson));
  const done = lessons.filter((l) => l.done).length;
  const next = nextLessonIndex(course, progress);
  const finished = done === lessons.length;
  const opening = !!course.moves;
  const place = CATEGORIES.find((c) => c.id === course.category)?.label;

  const go = (
    <button
      type="button"
      onClick={() => onLesson(finished ? 0 : next)}
      className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors"
    >
      <Play className="w-4 h-4 fill-current shrink-0" />
      <span className="truncate">{finished ? "Revoir depuis le début" : done === 0 ? "Commencer le cours" : `Continuer : ${course.lessons[next]!.title}`}</span>
    </button>
  );

  const training = (compact: boolean) => (
    <>
      <h2 className="font-display text-xl text-white">S'entraîner</h2>
      <div className={compact ? "rounded-2xl border border-white/10 bg-zinc-900/70 divide-y divide-white/[0.06] overflow-hidden" : "grid gap-2.5 sm:grid-cols-2"}>
              {extra.map(({ lesson, index, done: d }) => (
                <TrainEntry
                  compact={compact}
                  key={lesson.id}
                  icon={lesson.id.endsWith("-review") ? Repeat : Target}
                  title={lesson.title}
                  text={lesson.summary}
                  done={!!d}
                  perfect={!!d?.perfect}
                  onClick={() => onLesson(index)}
                />
              ))}
              <TrainEntry compact={compact} icon={Shuffle} title="Partie surprise" text="L'adversaire joue les coups des vrais joueurs, bons ou mauvais. À toi de répondre." onClick={onSurprise} />
              {onPlayBot && <TrainEntry compact={compact} icon={Bot} title="Partie contre un bot" text="Une vraie partie, à partir de cette position, avec tes réglages habituels." onClick={onPlayBot} />}
      </div>
    </>
  );

  return (
    <main className="w-full max-w-6xl mx-auto px-4 lg:px-6 py-5 lg:py-8 lg:grid lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-10 lg:items-start">
      <div className="lg:sticky lg:top-6 space-y-5">
        {opening ? (
          <OpeningBoard course={course} look={look} />
        ) : (
          <div className="w-[13.5rem] sm:w-80 lg:w-full">
            <MiniBoard fen={cardFen(course)} theme={look.theme} flipped={course.side === "black"} />
          </div>
        )}
        <div className="hidden lg:block space-y-5">
          {go}
          {opening && <div className="space-y-2">{training(true)}</div>}
        </div>
      </div>

      <div className="mt-5 lg:mt-0 space-y-7 min-w-0">
        <header className="space-y-3">
          <div className="flex items-start gap-2">
            <h1 className="flex-1 min-w-0 font-display text-2xl lg:text-4xl leading-tight text-white text-balance">{course.title}</h1>
            {course.side && <StarButton course={course} on={starred} onToggle={onStar} className="!w-12 !h-12 bg-zinc-900 border border-white/10" />}
          </div>
          <p className="flex items-center gap-1.5 text-sm text-zinc-300">
            {course.side && <SideDot side={course.side} />}
            {course.side ? (course.side === "white" ? "Avec les blancs" : "Avec les noirs") : place}, niveau {levelLabel(course).toLowerCase()}
          </p>
          <p className="text-zinc-300 leading-relaxed max-w-prose">{course.description}</p>
          <div className="max-w-md flex items-center gap-3">
            <div className="flex-1">
              <CourseProgress done={done} total={lessons.length} />
            </div>
            {finished && <Seal className="w-7 h-7" label="Cours terminé" />}
          </div>
        </header>

        <section className="space-y-3">
          <h2 className="font-display text-xl text-white">Les leçons</h2>
          <ol className="rounded-2xl border border-white/10 bg-zinc-900/70 divide-y divide-white/[0.06] overflow-hidden">
            {main.map(({ lesson, index, done: d }, i) => (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => onLesson(index)}
                  className={`group w-full flex items-center gap-3.5 px-3.5 py-3 min-h-[4.25rem] text-left transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05] ${index === next && !d ? "bg-amber-500/[0.08]" : ""}`}
                >
                  <LessonMark n={i + 1} done={!!d} perfect={!!d?.perfect} next={index === next} />
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-white">{lesson.title}</span>
                    <span className="block text-sm leading-snug text-zinc-400">{lesson.summary}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white shrink-0" />
                </button>
              </li>
            ))}
          </ol>
        </section>

        {opening && (
          <section className="space-y-3 lg:hidden">
            {training(false)}
          </section>
        )}
      </div>

      {/* On a phone the next step stays under the thumb */}
      <div className="lg:hidden sticky bottom-0 -mx-4 px-4 pt-6 pb-3 mt-4 bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent pointer-events-none z-10">
        <div className="pointer-events-auto max-w-xl mx-auto">{go}</div>
      </div>
    </main>
  );
}

function LessonMark({ n, done, perfect, next }: { n: number; done: boolean; perfect: boolean; next: boolean }) {
  if (perfect) return <Seal className="w-8 h-8" label="Faite, sans faute" />;
  return (
    <span
      className={`w-8 h-8 rounded-full grid place-items-center shrink-0 text-sm font-bold tabular-nums ${
        done ? "bg-emerald-500 text-zinc-950" : next ? "bg-amber-500 text-white" : "bg-zinc-800 text-zinc-300"
      }`}
    >
      {done ? <Check className="w-4 h-4" strokeWidth={3} aria-label="Faite" /> : n}
    </span>
  );
}

function TrainEntry({ icon: Icon, title, text, done, perfect, compact, onClick }: { compact: boolean; icon: typeof Bot; title: string; text: string; done?: boolean; perfect?: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} title={compact ? text : undefined} className={`flex gap-3 text-left transition-colors ${compact ? "w-full items-center px-3.5 h-12 hover:bg-white/[0.05]" : "items-start rounded-2xl border border-white/10 bg-zinc-900/70 hover:border-white/30 p-3.5"}`}>
      <Icon className="w-5 h-5 text-amber-400 shrink-0" />
      <span className="flex-1 min-w-0">
        <span className="block font-semibold text-white">{title}</span>
        {!compact && <span className="block text-sm leading-snug text-zinc-400">{text}</span>}
      </span>
      {perfect ? <Seal className="w-6 h-6" label="Faite, sans faute" /> : done ? <Check className="w-5 h-5 text-emerald-400 shrink-0" aria-label="Faite" /> : null}
    </button>
  );
}
