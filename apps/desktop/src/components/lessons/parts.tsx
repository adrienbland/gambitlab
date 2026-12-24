import { Star } from "lucide-react";
import { LEVELS, type Course } from "./types";

export const levelLabel = (c: Course) => LEVELS.find((l) => l.id === c.level)?.label ?? c.level;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

/** Edge of a wax seal: a circle pressed by hand, never quite round */
const WAX = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  const r = 46 + 1.5 * Math.sin(a * 3 + 0.6) + 0.9 * Math.sin(a * 7 + 2);
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

/**
 * The red wax seal of the cellar: a lesson done without a miss, a course finished. `stamp` presses
 * it once when it appears (not at all when the player asked for less motion).
 */
export function Seal({ className = "w-5 h-5", stamp = false, label }: { className?: string; stamp?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} shrink-0 ${stamp ? "seal-stamp" : ""}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <polygon points={WAX} fill="#B01E32" stroke="#B01E32" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="35" fill="#D7263D" stroke="#8C1828" strokeWidth="3" />
      <path d="M22 40 A30 30 0 0 1 48 20" fill="none" stroke="#F49AA5" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M35 51 l11 11 l20 -23" fill="none" stroke="#F2EDE3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Lessons done out of the total, as a bar and in figures. */
export function CourseProgress({ done, total }: { done: number; total: number }) {
  return (
    <div className="flex items-center gap-2.5" aria-label={`${done} sur ${plural(total, "leçon")}`} role="img">
      <span className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
        <span className={`block h-full rounded-full ${done === total ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${(done / total) * 100}%` }} />
      </span>
      <span className="text-xs tabular-nums text-zinc-400">
        {done}/{total}
      </span>
    </div>
  );
}

export function StarButton({ course, on, onToggle, className = "" }: { course: Course; on: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${course.title} dans mon répertoire`}
      title={on ? "Retirer de mon répertoire" : "Ajouter à mon répertoire"}
      onClick={onToggle}
      className={`w-10 h-10 grid place-items-center rounded-xl transition-colors hover:bg-white/10 ${on ? "text-amber-400" : "text-zinc-500 hover:text-zinc-200"} ${className}`}
    >
      <Star key={String(on)} className={`w-5 h-5 ${on ? "fill-amber-500 text-amber-500 star-on" : ""}`} />
    </button>
  );
}
