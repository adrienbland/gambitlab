import { memo } from "react";
import { BOARD_THEMES, type BoardTheme } from "./Board2D";

const ROLE: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

/** The 32 dark squares of an 8 × 8 board, as one path */
const DARK_SQUARES = Array.from({ length: 64 }, (_, i) => [i % 8, Math.floor(i / 8)] as const)
  .filter(([x, y]) => (x + y) % 2 === 1)
  .map(([x, y]) => `M${x} ${y}h1v1h-1z`)
  .join("");

// Chessground's own element name, so its piece images apply
const Piece = "piece" as unknown as "i";

/** Static position, for lists. */
export const MiniBoard = memo(function MiniBoard({
  fen,
  theme,
  flipped = false,
  arrows = [],
}: {
  fen: string;
  theme: BoardTheme;
  flipped?: boolean;
  /** Moves drawn on the position, e.g. the move played (red) and the best one (green) */
  arrows?: { uci: string; color: string }[];
}) {
  const colors = BOARD_THEMES.find((t) => t.id === theme) ?? BOARD_THEMES[0];
  const pieces: Array<{ key: string; role: string; color: string; x: number; y: number }> = [];
  fen.split(" ")[0]!.split("/").forEach((line, r) => {
    let f = 0;
    for (const ch of line) {
      if (/\d/.test(ch)) {
        f += Number(ch);
        continue;
      }
      pieces.push({
        key: `${r}${f}`,
        role: ROLE[ch.toLowerCase()]!,
        color: ch === ch.toLowerCase() ? "black" : "white",
        x: flipped ? 7 - f : f,
        y: flipped ? 7 - r : r,
      });
      f++;
    }
  });
  return (
    <div
      aria-hidden="true"
      className="cg-wrap mini-board w-full aspect-square rounded-lg overflow-hidden pointer-events-none"
      style={{ background: colors.light }}
    >
      {/* Real squares: a repeated gradient left one-pixel steps between them at most sizes */}
      <svg viewBox="0 0 8 8" preserveAspectRatio="none" shapeRendering="crispEdges" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d={DARK_SQUARES} fill={colors.dark} />
      </svg>
      {arrows.length > 0 && (
        <svg viewBox="0 0 8 8" className="absolute inset-0 w-full h-full z-[3]" aria-hidden="true">
          <defs>
            {arrows.map((a, i) => (
              <marker key={i} id={`mb-head-${i}-${a.color.slice(1)}`} viewBox="0 0 4 4" refX="2.2" refY="2" markerWidth="2.6" markerHeight="2.6" orient="auto">
                <path d="M0,0 L4,2 L0,4 z" fill={a.color} />
              </marker>
            ))}
          </defs>
          {arrows.map((a, i) => {
            const at = (sq: string) => {
              const f = sq.charCodeAt(0) - 97;
              const r = Number(sq[1]) - 1;
              return flipped ? [7 - f + 0.5, r + 0.5] : [f + 0.5, 7 - r + 0.5];
            };
            const [x1, y1] = at(a.uci.slice(0, 2));
            const [x2, y2] = at(a.uci.slice(2, 4));
            // Stop short of the centre so the head sits on the square
            const len = Math.hypot(x2! - x1!, y2! - y1!) || 1;
            const ex = x2! - ((x2! - x1!) / len) * 0.35;
            const ey = y2! - ((y2! - y1!) / len) * 0.35;
            return (
              <line key={i} x1={x1} y1={y1} x2={ex} y2={ey} stroke={a.color} strokeWidth="0.17" strokeLinecap="round" opacity="0.85" markerEnd={`url(#mb-head-${i}-${a.color.slice(1)})`} />
            );
          })}
        </svg>
      )}
      {pieces.map((p) => (
        <Piece
          key={p.key}
          className={`${p.color} ${p.role}`}
          style={{ left: `${p.x * 12.5}%`, top: `${p.y * 12.5}%` }}
        />
      ))}
    </div>
  );
});
