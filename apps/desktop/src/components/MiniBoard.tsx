import { memo } from "react";
import { BOARD_THEMES, type BoardTheme } from "./Board2D";

const ROLE: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

// Chessground's own element name, so its piece images apply
const Piece = "piece" as unknown as "i";

/** Static position, for lists. */
export const MiniBoard = memo(function MiniBoard({
  fen,
  theme,
  flipped = false,
}: {
  fen: string;
  theme: BoardTheme;
  flipped?: boolean;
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
      style={{
        background: `conic-gradient(${colors.dark} 90deg, ${colors.light} 0 180deg, ${colors.dark} 0 270deg, ${colors.light} 0) 0 0 / 25% 25%`,
      }}
    >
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
