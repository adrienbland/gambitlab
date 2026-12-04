import type { ReviewedPly } from "@gambitlab/protocol";

export interface EvalGraphProps {
  plies: ReviewedPly[];
  currentPly: number;
  onSelectPly: (ply: number) => void;
}

export function EvalGraph({ plies, currentPly, onSelectPly }: EvalGraphProps) {
  if (plies.length === 0) return null;

  const width = 400;
  const height = 84;
  const maxIdx = Math.max(1, plies.length);

  const points = [
    { ply: 0, y: height / 2, classification: "good" },
    ...plies.map((p) => {
      // winPercentWhite [0..100] -> y [height..0]
      const y = height - (Math.max(4, Math.min(96, p.winPercentWhite)) / 100) * height;
      return { ply: p.ply, y, classification: p.classification };
    }),
  ];

  const areaPath =
    `M 0 ${height} ` +
    points.map((pt, i) => `L ${(i / maxIdx) * width} ${pt.y.toFixed(1)}`).join(" ") +
    ` L ${width} ${height} Z`;

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${(i / maxIdx) * width} ${pt.y.toFixed(1)}`)
    .join(" ");

  const cursorX = (Math.min(currentPly, maxIdx) / maxIdx) * width;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] text-zinc-400">
        <span>Clique sur la courbe pour aller à un moment</span>
        <span>Coup {Math.ceil(currentPly / 2)}</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-20 rounded-lg bg-zinc-900 border border-zinc-800 cursor-pointer overflow-hidden"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const targetPly = Math.round(ratio * plies.length);
          onSelectPly(targetPly);
        }}
      >
        {/* Midline (50/50 equality) */}
        <line
          x1={0}
          y1={height / 2}
          x2={width}
          y2={height / 2}
          stroke="rgba(255,255,255,0.15)"
          strokeDasharray="3 3"
        />

        {/* White advantage fill */}
        <path d={areaPath} fill="rgba(244, 244, 245, 0.22)" />
        <path d={linePath} fill="none" stroke="#D7263D" strokeWidth={2} />

        {/* Blunder markers */}
        {points.map((pt, i) =>
          pt.classification === "blunder" ? (
            <circle
              key={pt.ply}
              cx={(i / maxIdx) * width}
              cy={pt.y}
              r={3.5}
              fill="#EE8A3A"
              stroke="#18181b"
              strokeWidth={1}
            />
          ) : null,
        )}

        {/* Current ply cursor */}
        <line
          x1={cursorX}
          y1={0}
          x2={cursorX}
          y2={height}
          stroke="#D7263D"
          strokeWidth={1.8}
        />
      </svg>
    </div>
  );
}
