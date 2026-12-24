import { frenchSan } from "@gambitlab/chess-core";
import { useEffect, useRef } from "react";

export interface ShownMove {
  san: string;
  /** Half-moves since the start of the game: 1 for White's first move */
  ply: number;
}

/**
 * The moves of a line; a click goes back to the position after that move. `current` is the index of
 * the move on the board (-1: before the first one).
 */
export function MoveLine({ moves, current, onPick, label, className = "" }: { moves: ShownMove[]; current: number; onPick: (index: number) => void; label: string; className?: string }) {
  const box = useRef<HTMLOListElement | null>(null);
  // Keeps the current move in view inside the list, without moving the page
  useEffect(() => {
    const ol = box.current;
    const el = ol?.querySelector<HTMLElement>("[aria-current]");
    if (!ol || !el) return;
    if (el.offsetTop < ol.scrollTop || el.offsetTop + el.offsetHeight > ol.scrollTop + ol.clientHeight) ol.scrollTop = el.offsetTop - ol.clientHeight / 2;
    if (el.offsetLeft < ol.scrollLeft || el.offsetLeft + el.offsetWidth > ol.scrollLeft + ol.clientWidth) ol.scrollLeft = el.offsetLeft - ol.clientWidth / 2;
  }, [current, moves.length]);
  return (
    <ol ref={box} aria-label={label} className={`relative flex items-center gap-x-0.5 gap-y-1 text-sm ${className}`}>
      {moves.map((m, i) => {
        const white = m.ply % 2 === 1;
        return (
          <li key={i} className="flex items-center shrink-0">
            {(white || i === 0) && (
              <span className="pl-1 pr-0.5 text-xs tabular-nums text-zinc-500">
                {Math.ceil(m.ply / 2)}
                {white ? "." : "..."}
              </span>
            )}
            <button
              type="button"
              aria-current={i === current ? "step" : undefined}
              onClick={() => onPick(i)}
              className={`min-w-9 px-2 py-1.5 rounded-lg font-semibold transition-colors ${i === current ? "bg-zinc-100 text-zinc-950" : "text-zinc-300 hover:bg-white/10 hover:text-white"}`}
            >
              {frenchSan(m.san)}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
