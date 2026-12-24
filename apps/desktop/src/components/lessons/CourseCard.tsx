import { memo, useEffect, useRef, useState } from "react";
import { MiniBoard } from "../MiniBoard";
import type { BoardTheme } from "../Board2D";
import { SideDot } from "../ui";
import { cardFen } from "./catalogue";
import { CourseProgress, levelLabel, plural, Seal, StarButton } from "./parts";
import type { Course } from "./types";

/** One observer per scrolled area: its margin only counts when the area itself is the root. */
const observers = new WeakMap<Element, IntersectionObserver>();
const waiting = new WeakMap<Element, () => void>();
function whenNear(el: Element, seen: () => void): () => void {
  const root = el.closest(".app-scroll");
  if (!root) {
    seen();
    return () => {};
  }
  let obs = observers.get(root);
  if (!obs) {
    obs = new IntersectionObserver(
      (entries, self) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          self.unobserve(e.target);
          waiting.get(e.target)?.();
        }
      },
      { root, rootMargin: "700px 0px" },
    );
    observers.set(root, obs);
  }
  waiting.set(el, seen);
  obs.observe(el);
  return () => obs.unobserve(el);
}

export interface CardProps {
  course: Course;
  done: number;
  theme: BoardTheme;
  starred: boolean;
  /** The lesson that answers the search */
  found?: string;
  onOpen: (course: Course) => void;
  onStar: (course: Course) => void;
}

/** Its place is kept from the start; the board and the text are only drawn when it comes near. */
export const CourseCard = memo(function CourseCard(props: CardProps) {
  const ref = useRef<HTMLLIElement | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => (ref.current ? whenNear(ref.current, () => setNear(true)) : undefined), []);
  return (
    <li ref={ref} className="h-[8.25rem] min-w-0">
      {near ? <Card {...props} /> : <span className="sr-only">{props.course.title}</span>}
    </li>
  );
});

function Card({ course, done, theme, starred, found, onOpen, onStar }: CardProps) {
  const total = course.lessons.length;
  return (
    <article
      className={`relative h-full flex gap-3.5 rounded-2xl border p-2.5 transition-colors ${
        course.soon ? "border-dashed border-white/10" : "bg-zinc-900/80 border-white/10 hover:border-white/30 has-[h3>button:focus-visible]:border-amber-400"
      }`}
    >
      <div className={`w-[7rem] shrink-0 ${course.soon ? "opacity-40" : ""}`}>
        <MiniBoard fen={cardFen(course)} theme={theme} flipped={course.side === "black"} />
      </div>
      <div className="flex-1 min-w-0 flex flex-col py-0.5">
        <h3 className={`font-display text-[15px] leading-[1.15] text-white line-clamp-3 ${course.side ? "pr-9" : "pr-1"}`}>
          {course.soon ? (
            course.title
          ) : (
            <button type="button" onClick={() => onOpen(course)} className="text-left uppercase outline-none after:absolute after:inset-0 after:rounded-2xl">
              {course.title}
            </button>
          )}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400 min-w-0">
          {course.side && <SideDot side={course.side} />}
          <span className="truncate">
            {course.side && <span className="sr-only">{course.side === "white" ? "Avec les blancs, " : "Avec les noirs, "}</span>}
            {course.soon ? "Bientôt" : found ? <span className="text-amber-300">Leçon « {found} »</span> : levelLabel(course)}
          </span>
        </p>
        {!course.soon && (
          <div className="mt-auto pr-1 flex items-center gap-2 min-h-5">
            {done === 0 ? (
              <span className="text-xs text-zinc-400">{plural(total, "leçon")}</span>
            ) : (
              <>
                <div className="flex-1">
                  <CourseProgress done={done} total={total} />
                </div>
                {done === total && <Seal label="Cours terminé" />}
              </>
            )}
          </div>
        )}
      </div>
      {course.side && !course.soon && <StarButton course={course} on={starred} onToggle={() => onStar(course)} className="absolute top-1 right-1 z-10" />}
    </article>
  );
}
