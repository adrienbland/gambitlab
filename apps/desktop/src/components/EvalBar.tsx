export interface EvalBarProps {
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
  orientation: "white" | "black";
}

export function EvalBar({
  evalCpWhite,
  mateWhite,
  winPercentWhite,
  orientation,
}: EvalBarProps) {
  const clampedPct = Math.max(3, Math.min(97, winPercentWhite));
  // Height of White's bar portion
  const whiteHeightPct = mateWhite !== null ? (mateWhite > 0 ? 100 : 0) : clampedPct;

  const formattedScore =
    mateWhite !== null
      ? `M${Math.abs(mateWhite)}`
      : `${evalCpWhite >= 0 ? "+" : ""}${(evalCpWhite / 100).toFixed(1)}`;

  const whiteAhead = mateWhite !== null ? mateWhite > 0 : evalCpWhite >= 0;

  return (
    <div
      title={`Évaluation Stockfish : ${formattedScore}`}
      className="relative w-7 sm:w-8 h-[min(76vw,540px)] rounded-xl overflow-hidden bg-zinc-800 border border-white/10 shadow-xl flex flex-col select-none shrink-0"
    >
      {orientation === "white" ? (
        <>
          <div
            className="w-full bg-zinc-900 transition-all duration-500 ease-out"
            style={{ height: `${100 - whiteHeightPct}%` }}
          />
          <div
            className="w-full bg-zinc-100 transition-all duration-500 ease-out"
            style={{ height: `${whiteHeightPct}%` }}
          />
        </>
      ) : (
        <>
          <div
            className="w-full bg-zinc-100 transition-all duration-500 ease-out"
            style={{ height: `${whiteHeightPct}%` }}
          />
          <div
            className="w-full bg-zinc-900 transition-all duration-500 ease-out"
            style={{ height: `${100 - whiteHeightPct}%` }}
          />
        </>
      )}

      {/* Score label pinned near winning side */}
      <span
        className={`absolute left-0 right-0 text-center text-[10px] font-extrabold tracking-tighter px-0.5 ${
          (orientation === "white" && whiteAhead) || (orientation === "black" && !whiteAhead)
            ? "bottom-1.5 text-zinc-900"
            : "top-1.5 text-zinc-100"
        }`}
      >
        {formattedScore}
      </span>
    </div>
  );
}
