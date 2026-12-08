import { memo, useEffect, useRef, useState, type ReactNode } from "react";
import type { PieceRole } from "@gambitlab/chess-core";
import { SideDot } from "./ui";
import { TitleTag } from "./titles/Titles";

const PIECE_GLYPH: Record<PieceRole, string> = {
  queen: "♛\uFE0E",
  rook: "♜\uFE0E",
  bishop: "♝\uFE0E",
  knight: "♞\uFE0E",
  pawn: "♟\uFE0E",
};

export interface PlayerBarProps {
  name: string;
  subtitle?: string;
  /** Equipped title id of the player */
  title?: string | null;
  avatar: ReactNode;
  color: "white" | "black";
  onShowProfile?: () => void;
  isTurn: boolean;
  captured: PieceRole[];
  materialAdvantage: number;
  baseClockMs?: number | null;
  clockSyncedAt?: number;
  clockActive?: boolean;
  onTimeout?: () => void;
  speechBubble?: string | null;
}

function formatClock(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSec = Math.floor(clamped / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins === 0 && totalSec < 20) {
    const tenths = Math.floor((clamped % 1000) / 100);
    return `0:${String(secs).padStart(2, "0")}.${tenths}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Isolated 100ms countdown component so ticking NEVER re-renders App or Chessground!
 */
function IsolatedDigitalClock({
  baseMs,
  syncedAt,
  active,
  onTimeout,
}: {
  baseMs: number;
  syncedAt: number;
  active: boolean;
  onTimeout?: () => void;
}) {
  const remaining = () => Math.max(0, active ? baseMs - (Date.now() - syncedAt) : baseMs);
  const [displayMs, setDisplayMs] = useState(remaining);
  // Ref, not a dep: a new callback on each App render would restart the countdown.
  const onTimeoutRef = useRef(onTimeout);
  onTimeoutRef.current = onTimeout;

  useEffect(() => {
    setDisplayMs(remaining());
    if (!active) return;

    let firedTimeout = false;
    const id = setInterval(() => {
      const next = remaining();
      setDisplayMs(next);
      if (next === 0 && !firedTimeout) {
        firedTimeout = true;
        onTimeoutRef.current?.();
      }
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseMs, syncedAt, active]);

  const lowTime = displayMs < 20_000;

  return (
    <div
      className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm sm:text-base tracking-wider border transition ${
        lowTime && active
          ? "bg-red-600 text-white border-red-400 animate-pulse"
          : active
            ? "bg-amber-500 text-white border-amber-400"
            : "bg-zinc-950 text-zinc-400 border-zinc-800"
      }`}
    >
      {formatClock(displayMs)}
    </div>
  );
}

export const PlayerBar = memo(function PlayerBar({
  name,
  subtitle,
  title,
  avatar,
  color,
  onShowProfile,
  isTurn,
  captured,
  materialAdvantage,
  baseClockMs,
  clockSyncedAt = 0,
  clockActive = false,
  onTimeout,
  speechBubble,
}: PlayerBarProps) {
  return (
    <div className="w-full">
      <div
        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border transition ${
          isTurn
            ? "bg-zinc-900/95 border-amber-500/50 shadow-lg shadow-amber-500/5"
            : "bg-zinc-900/60 border-zinc-800/80"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 shrink-0 max-w-[70%]">
          <button
            type="button"
            disabled={!onShowProfile}
            title={onShowProfile ? `Voir le profil de ${name}` : undefined}
            onClick={onShowProfile}
            className={onShowProfile ? "hover:opacity-80 transition" : "cursor-default"}
          >
            {avatar}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <SideDot side={color} />
              <span className="font-semibold text-sm text-zinc-100 truncate">{name}</span>
              {title && <TitleTag id={title} className="text-[11px] hidden sm:inline-block" />}
              {subtitle && (
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700 shrink-0">
                  {subtitle}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-zinc-400 h-4">
              <span className="tracking-tighter text-zinc-300 truncate">
                {captured.map((r, i) => (
                  <span key={`${r}-${i}`}>{PIECE_GLYPH[r]}</span>
                ))}
              </span>
              {materialAdvantage > 0 && (
                <span className="text-[11px] font-bold text-emerald-400">
                  +{materialAdvantage}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Inside the bar: the board keeps all the height */}
        {speechBubble && (
          <div
            title={speechBubble}
            className="ml-auto min-w-0 px-3 py-1 truncate rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs italic"
          >
            « {speechBubble} »
          </div>
        )}

        {baseClockMs !== undefined && baseClockMs !== null && (
          <IsolatedDigitalClock
            baseMs={baseClockMs}
            syncedAt={clockSyncedAt}
            active={clockActive}
            onTimeout={onTimeout}
          />
        )}
      </div>
    </div>
  );
});
