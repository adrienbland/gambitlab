import { useEffect, useRef } from "react";
import { Chessground } from "chessground";
import type { Api } from "chessground/api";
import type { Key } from "chessground/types";

export type BoardTheme = "classic_wood" | "emerald" | "slate" | "obsidian";

export interface Board2DProps {
  fen: string;
  turnColor: "white" | "black";
  orientation: "white" | "black";
  dests: Map<string, string[]>;
  lastMove?: [string, string];
  isCheck: boolean;
  theme: BoardTheme;
  interactive?: boolean;
  onMove: (uci: string) => void;
}

const THEME_CLASS: Record<BoardTheme, string> = {
  classic_wood: "",
  emerald: "board-theme-emerald",
  slate: "board-theme-slate",
  obsidian: "board-theme-obsidian",
};

export function Board2D({
  fen,
  turnColor,
  orientation,
  dests,
  lastMove,
  isCheck,
  theme,
  interactive = true,
  onMove,
}: Board2DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cgRef = useRef<Api | null>(null);
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;

  useEffect(() => {
    if (!containerRef.current) return;
    cgRef.current = Chessground(containerRef.current, {
      fen,
      orientation,
      turnColor,
      check: isCheck,
      lastMove: lastMove as [Key, Key] | undefined,
      highlight: { lastMove: true, check: true },
      animation: { enabled: true, duration: 180 },
      drawable: { enabled: true, visible: true },
      movable: {
        free: false,
        color: interactive ? turnColor : undefined,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests: true,
        events: {
          after: (orig, dest) => {
            // Auto-queen promotion in MVP board; promotion modal added in Phase 1 polish
            const isPawnPromotion =
              (dest.endsWith("8") || dest.endsWith("1")) &&
              cgRef.current?.state.pieces.get(dest)?.role === "pawn";
            const uci = `${orig}${dest}${isPawnPromotion ? "q" : ""}`;
            onMoveRef.current(uci);
          },
        },
      },
    });

    return () => {
      cgRef.current?.destroy();
      cgRef.current = null;
    };
    // Initialize once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!cgRef.current) return;
    cgRef.current.set({
      fen,
      orientation,
      turnColor,
      check: isCheck,
      lastMove: lastMove as [Key, Key] | undefined,
      movable: {
        free: false,
        color: interactive ? turnColor : undefined,
        dests: dests as unknown as Map<Key, Key[]>,
      },
    });
  }, [fen, orientation, turnColor, isCheck, lastMove, dests, interactive]);

  return (
    <div className={`relative select-none ${THEME_CLASS[theme]}`}>
      <div
        ref={containerRef}
        className="w-[min(74vw,540px)] h-[min(74vw,540px)] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10"
      />
    </div>
  );
}
