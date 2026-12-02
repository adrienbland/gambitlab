import type { PieceRole } from "@gambitlab/chess-core";

const PIECE_GLYPH: Record<PieceRole, string> = {
  queen: "♛",
  rook: "♜",
  bishop: "♝",
  knight: "♞",
  pawn: "♟",
};

export interface PlayerBarProps {
  name: string;
  subtitle?: string;
  avatarEmoji: string;
  color: "white" | "black";
  isTurn: boolean;
  captured: PieceRole[];
  materialAdvantage: number;
  clockMs?: number | null;
  clockActive?: boolean;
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

export function PlayerBar({
  name,
  subtitle,
  avatarEmoji,
  color,
  isTurn,
  captured,
  materialAdvantage,
  clockMs,
  clockActive,
  speechBubble,
}: PlayerBarProps) {
  const lowTime = clockMs !== null && clockMs !== undefined && clockMs < 20_000;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {speechBubble && (
        <div className="self-start ml-11 px-3 py-1.5 rounded-xl rounded-bl-none bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs italic animate-fade-in">
          « {speechBubble} »
        </div>
      )}

      <div
        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border transition ${
          isTurn
            ? "bg-zinc-900/95 border-amber-500/50 shadow-lg shadow-amber-500/5"
            : "bg-zinc-900/60 border-zinc-800/80"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 border ${
              color === "white"
                ? "bg-zinc-100 text-zinc-900 border-white"
                : "bg-zinc-800 text-zinc-100 border-zinc-700"
            }`}
          >
            {avatarEmoji}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-zinc-100 truncate">{name}</span>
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

        {clockMs !== undefined && clockMs !== null && (
          <div
            className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm sm:text-base tracking-wider border transition ${
              lowTime && clockActive
                ? "bg-red-600 text-white border-red-400 animate-pulse"
                : clockActive
                  ? "bg-amber-500 text-zinc-950 border-amber-400"
                  : "bg-zinc-950 text-zinc-400 border-zinc-800"
            }`}
          >
            {formatClock(clockMs)}
          </div>
        )}
      </div>
    </div>
  );
}
