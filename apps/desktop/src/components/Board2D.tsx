import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { Chessground } from "chessground";
import type { Api } from "chessground/api";
import type { DrawShape } from "chessground/draw";
import type { Key } from "chessground/types";
import { isPromotionMove } from "@gambitlab/chess-core";
import { PromotionModal, type PromotionPiece } from "./PromotionModal";

export const BOARD_THEMES = [
  { id: "emerald", label: "Émeraude", light: "#ebefd8", dark: "#4c8465" },
  { id: "classic_wood", label: "Bois", light: "#f0d9b5", dark: "#b58863" },
  { id: "slate", label: "Ardoise", light: "#dce4ee", dark: "#4b5c73" },
  { id: "obsidian", label: "Obsidienne", light: "#dcdce0", dark: "#42424a" },
  { id: "ocean", label: "Océan", light: "#dbeaf5", dark: "#4a7fa5" },
  { id: "violet", label: "Violet", light: "#e9e2f2", dark: "#7a62a3" },
  { id: "rose", label: "Rose", light: "#f6e4e6", dark: "#b8717f" },
] as const;
export type BoardTheme = (typeof BOARD_THEMES)[number]["id"];

export interface BoardArrowShape {
  orig: string;
  dest?: string;
  brush: "green" | "yellow" | "red" | "blue";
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
  coordinates: boolean;
  showDests: boolean;
  highlightLastMove: boolean;
  animationMs: number;
  autoQueen: boolean;
  autoShapes?: BoardArrowShape[];
  onMove: (uci: string) => void;
}

const NO_SHAPES: BoardArrowShape[] = [];

export const Board2D = memo(function Board2D({
  fen,
  turnColor,
  movableColor = "both",
  orientation,
  dests,
  lastMove,
  isCheck,
  theme,
  coordinates,
  showDests,
  highlightLastMove,
  animationMs,
  autoQueen,
  autoShapes = NO_SHAPES,
  onMove,
}: Board2DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cgRef = useRef<Api | null>(null);
  const fenRef = useRef(fen);
  fenRef.current = fen;
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;
  const autoQueenRef = useRef(autoQueen);
  autoQueenRef.current = autoQueen;

  const [pendingPromo, setPendingPromo] = useState<{ orig: string; dest: string } | null>(null);

  const effectiveColor =
    movableColor === "none" ? undefined : movableColor === "both" ? turnColor : movableColor;

  useEffect(() => {
    if (!containerRef.current) return;
    const api = Chessground(containerRef.current, {
      fen,
      orientation,
      turnColor,
      check: isCheck,
      lastMove: lastMove as [Key, Key] | undefined,
      coordinates,
      highlight: { lastMove: highlightLastMove, check: true },
      animation: { enabled: animationMs > 0, duration: animationMs },
      draggable: {
        enabled: true,
        distance: 2,
        autoDistance: true,
        showGhost: true,
      },
      selectable: {
        enabled: true,
      },
      drawable: {
        enabled: true,
        visible: true,
        autoShapes: autoShapes as DrawShape[],
      },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests,
        events: {
          after: (orig, dest) => {
            if (isPromotionMove(fenRef.current, orig, dest)) {
              if (autoQueenRef.current) {
                onMoveRef.current(`${orig}${dest}q`);
                return;
              }
              setPendingPromo({ orig, dest });
              return;
            }
            onMoveRef.current(`${orig}${dest}`);
          },
        },
      },
    });
    cgRef.current = api;

    // Ensure Chessground recalculates exact bounding rect after layout paint
    const raf = requestAnimationFrame(() => api.redrawAll());
    const onResize = () => api.redrawAll();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      api.destroy();
      cgRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update position & legal moves ONLY when board state actually changes
  useEffect(() => {
    if (!cgRef.current) return;
    cgRef.current.set({
      fen,
      orientation,
      turnColor,
      check: isCheck,
      lastMove: lastMove as [Key, Key] | undefined,
      highlight: { lastMove: highlightLastMove, check: true },
      animation: { enabled: animationMs > 0, duration: animationMs },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests,
      },
    });
  }, [
    fen,
    orientation,
    turnColor,
    effectiveColor,
    isCheck,
    lastMove,
    dests,
    showDests,
    highlightLastMove,
    animationMs,
  ]);

  // Update engine arrows separately without interrupting piece dragging!
  useEffect(() => {
    if (!cgRef.current) return;
    cgRef.current.setAutoShapes(autoShapes as DrawShape[]);
  }, [autoShapes]);

  const handlePromotionChoice = (piece: PromotionPiece) => {
    if (!pendingPromo) return;
    const { orig, dest } = pendingPromo;
    setPendingPromo(null);
    onMoveRef.current(`${orig}${dest}${piece}`);
  };

  const colors = BOARD_THEMES.find((t) => t.id === theme) ?? BOARD_THEMES[0];

  const handlePromotionCancel = () => {
    setPendingPromo(null);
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
    <div
      className="board-themed relative select-none touch-none"
      style={{ "--sq-light": colors.light, "--sq-dark": colors.dark } as CSSProperties}
      onDragStart={(e) => e.preventDefault()}
      // Chessground caches its bounds; layout shifts (bot bubble, banners) make them stale.
      onMouseDownCapture={() => cgRef.current?.state.dom.bounds.clear()}
      onTouchStartCapture={() => cgRef.current?.state.dom.bounds.clear()}
    >
      <div
        ref={containerRef}
        className="board-size rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/15"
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
});
