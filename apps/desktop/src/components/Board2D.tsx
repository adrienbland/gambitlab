import { useEffect, useRef, useState } from "react";
import { Chessground } from "chessground";
import type { Api } from "chessground/api";
import type { DrawShape } from "chessground/draw";
import type { Key } from "chessground/types";
import { isPromotionMove } from "@gambitlab/chess-core";
import { PromotionModal, type PromotionPiece } from "./PromotionModal";

export type BoardTheme = "classic_wood" | "emerald" | "slate" | "obsidian";

export interface BoardArrowShape {
  orig: string;
  dest?: string;
  brush: "paleGreen" | "paleBlue" | "yellow" | "red";
}

export interface Board2DProps {
  fen: string;
  turnColor: "white" | "black";
  movableColor?: "white" | "black" | "both" | "none";
  orientation: "white" | "black";
  dests: Map<string, string[]>;
  lastMove?: [string, string];
  isCheck: boolean;
  theme: BoardTheme;
  autoShapes?: BoardArrowShape[];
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
  movableColor = "both",
  orientation,
  dests,
  lastMove,
  isCheck,
  theme,
  autoShapes = [],
  onMove,
}: Board2DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cgRef = useRef<Api | null>(null);
  const fenRef = useRef(fen);
  fenRef.current = fen;
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;

  const [pendingPromo, setPendingPromo] = useState<{ orig: string; dest: string } | null>(null);

  const effectiveColor =
    movableColor === "none" ? undefined : movableColor === "both" ? turnColor : movableColor;

  useEffect(() => {
    if (!containerRef.current) return;
    cgRef.current = Chessground(containerRef.current, {
      fen,
      orientation,
      turnColor,
      check: isCheck,
      lastMove: lastMove as [Key, Key] | undefined,
      highlight: { lastMove: true, check: true },
      animation: { enabled: true, duration: 190 },
      drawable: {
        enabled: true,
        visible: true,
        autoShapes: autoShapes as DrawShape[],
      },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests: true,
        events: {
          after: (orig, dest) => {
            if (isPromotionMove(fenRef.current, orig, dest)) {
              setPendingPromo({ orig, dest });
              return;
            }
            onMoveRef.current(`${orig}${dest}`);
          },
        },
      },
    });

    return () => {
      cgRef.current?.destroy();
      cgRef.current = null;
    };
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
      drawable: {
        autoShapes: autoShapes as DrawShape[],
      },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
      },
    });
  }, [fen, orientation, turnColor, effectiveColor, isCheck, lastMove, dests, autoShapes]);

  const handlePromotionChoice = (piece: PromotionPiece) => {
    if (!pendingPromo) return;
    const { orig, dest } = pendingPromo;
    setPendingPromo(null);
    onMoveRef.current(`${orig}${dest}${piece}`);
  };

  const handlePromotionCancel = () => {
    setPendingPromo(null);
    // Reset visual board back to current authoritative FEN
    cgRef.current?.set({
      fen,
      turnColor,
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
      },
    });
  };

  return (
    <div className={`relative select-none ${THEME_CLASS[theme]}`}>
      <div
        ref={containerRef}
        className="w-[min(76vw,540px)] h-[min(76vw,540px)] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/15"
      />
      {pendingPromo && (
        <PromotionModal
          color={turnColor}
          onSelect={handlePromotionChoice}
          onCancel={handlePromotionCancel}
        />
      )}
    </div>
  );
}
