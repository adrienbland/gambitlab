export interface EvalBarProps {
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
  orientation: "white" | "black";
  /** Thin bar above the board, for phones */
  horizontal?: boolean;
}

export function EvalBar({
  evalCpWhite,
  mateWhite,
  winPercentWhite,
  orientation,
  horizontal = false,
}: EvalBarProps) {
  const clampedPct = Math.max(3, Math.min(97, winPercentWhite));
  // Height of White's bar portion
  const whiteHeightPct = mateWhite !== null ? (evalCpWhite > 0 ? 100 : 0) : clampedPct;

  const formattedScore =
    mateWhite !== null
      ? mateWhite === 0
        ? "#"
        : `M${Math.abs(mateWhite)}`
      : `${evalCpWhite >= 0 ? "+" : ""}${(evalCpWhite / 100).toFixed(1)}`;

  const whiteAhead = evalCpWhite >= 0;

  if (horizontal) {
    return (
      <div
        title={`Évaluation Stockfish : ${formattedScore}`}
        className="relative w-full h-4 overflow-hidden bg-zinc-800 shrink-0 select-none"
      >
        {/* Your side on the left, like your pieces at the bottom of the board */}
        <div
          className={`absolute inset-y-0 bg-zinc-100 transition-all duration-500 ease-out ${
            orientation === "white" ? "left-0" : "right-0"
          }`}
          style={{ width: `${whiteHeightPct}%` }}
        />
        <span
          className={`absolute inset-y-0 text-[10px] leading-4 font-extrabold px-1.5 ${
            whiteAhead === (orientation === "white") ? "left-0" : "right-0"
          } ${whiteAhead ? "text-zinc-900" : "text-zinc-100"}`}
        >
          {formattedScore}
        </span>
      </div>
    );
  }

  return (
    <div
      title={`Évaluation Stockfish : ${formattedScore}`}
      className="relative w-7 sm:w-8 board-h rounded-xl overflow-hidden bg-zinc-800 border border-white/10 shadow-xl flex flex-col select-none shrink-0"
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
