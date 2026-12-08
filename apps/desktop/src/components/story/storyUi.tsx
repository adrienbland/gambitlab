/** Small shared pieces of the story screen: layered stars, totals, media queries, number format. */
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import type { StoryMode } from "./chapter1";
import type { StarTotals } from "./progress";

/** Star colours by mode (charter): ivory with a chrome outline, blue, pink */
export const STAR_FILL: Record<StoryMode, string> = { normal: "#F2EDE3", difficile: "#4FA3E0", maitre: "#F06FA8" };
const STAR_STROKE: Record<StoryMode, string> = { normal: "#C8CCD2", difficile: "#9ACDF0", maitre: "#F9B3D0" };

/** "1 005" with a narrow space, like the vault */
export const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR");

export function StarSlot({ mode, className = "w-4 h-4", animate, delay = 0 }: { mode: StoryMode | null; className?: string; animate?: boolean; delay?: number }) {
  return (
    <Star
      className={`${className} shrink-0 ${animate ? "st-star-in" : ""}`}
      style={{
        fill: mode ? STAR_FILL[mode] : "transparent",
        color: mode ? STAR_STROKE[mode] : "#5C5A58",
        filter: mode && mode !== "normal" ? `drop-shadow(0 0 4px ${STAR_FILL[mode]}88)` : undefined,
        animationDelay: animate ? `${delay}s` : undefined,
      }}
      strokeWidth={mode ? 1.5 : 1.8}
      aria-hidden="true"
    />
  );
}

/** Three layered star slots; `fresh` marks slots that just changed colour (animated) */
export function StarRow({ stars, className, fresh }: { stars: Array<StoryMode | null>; className?: string; fresh?: boolean[] }) {
  const label = stars.filter(Boolean).length;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${label} étoile${label > 1 ? "s" : ""} sur 3`}>
      {stars.map((m, i) => (
        <StarSlot key={i} mode={m} className={className} animate={fresh?.[i]} delay={0.25 + i * 0.25} />
      ))}
    </span>
  );
}

/** The three totals (ivory, blue, pink) as compact chips */
export function TotalChips({ totals, compact }: { totals: StarTotals; compact?: boolean }) {
  const items: Array<[StoryMode, number, string]> = [
    ["normal", totals.ivory, "ivoire"],
    ["difficile", totals.blue, "bleues"],
    ["maitre", totals.pink, "roses"],
  ];
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      {items.map(([mode, n, word]) => (
        <span key={mode} className="inline-flex items-center gap-1 text-xs tabular-nums text-zinc-300" title={`${n} étoile${n > 1 ? "s" : ""} ${word} sur ${totals.max}`}>
          <StarSlot mode={n > 0 ? mode : null} className="w-3.5 h-3.5" />
          <strong className="text-white font-semibold">{n}</strong>
          {!compact && <span className="text-zinc-500">/ {totals.max}</span>}
        </span>
      ))}
    </span>
  );
}

export function useMedia(query: string): boolean {
  const get = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false);
  const [match, setMatch] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

export const MODE_STAR_LABEL: Record<StoryMode, string> = { normal: "ivoire", difficile: "bleues", maitre: "roses" };
