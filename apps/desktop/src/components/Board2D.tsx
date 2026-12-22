import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { Chessground } from "chessground";
import { read as readFen, write as writeFen } from "chessground/fen";
import type { Api } from "chessground/api";
import type { DrawShape } from "chessground/draw";
import type { Key, Piece, PiecesDiff } from "chessground/types";
import { isPromotionMove, premoveDests } from "@gambitlab/chess-core";
import { PromotionModal, type PromotionPiece } from "./PromotionModal";

export const BOARD_THEMES = [
  { id: "ink", label: "Encre et ivoire", light: "#ede6d6", dark: "#5a5a62" },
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
  brush: "green" | "yellow" | "red" | "blue" | "purple" | "paleGreen" | "paleRed" | "paleBlue";
  /** Small text on the arrow, e.g. its order in a line */
  label?: { text: string; fill?: string };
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
  /** Moves during the opponent's turn, played as soon as the position allows */
  premoves?: boolean;
  /** Review: verdict of the move, drawn on its square like on Chess.com */
  badge?: { square: string; kind: string };
  autoShapes?: BoardArrowShape[];
  onMove: (uci: string) => void;
}

const NO_SHAPES: BoardArrowShape[] = [];

/** Colours of chessground's brushes, with the arrow layer's own transparency */
const BRUSH_LOOK: Record<string, { color: string; opacity: number }> = {
  green: { color: "#15781B", opacity: 0.6 },
  red: { color: "#B5501C", opacity: 0.65 },
  blue: { color: "#003088", opacity: 0.6 },
  yellow: { color: "#e68f00", opacity: 0.6 },
  purple: { color: "#68217a", opacity: 0.55 },
  paleGreen: { color: "#15781B", opacity: 0.25 },
  paleRed: { color: "#B5501C", opacity: 0.28 },
  paleBlue: { color: "#003088", opacity: 0.25 },
  paleGrey: { color: "#4a4a4a", opacity: 0.2 },
};

/**
 * A knight's move drawn as an L (two squares, then one), like on Chess.com, instead of a
 * straight line across the corner. Drawn by us (chessground only draws straight arrows), in the
 * same colours. Other shapes are returned as they are.
 */
function knightArrow<S extends { orig: string; dest?: string; brush?: string; label?: { text: string; fill?: string } }>(shape: S, orientation: "white" | "black"): DrawShape {
  const look = shape.brush ? BRUSH_LOOK[shape.brush] : undefined;
  if (!shape.dest || !look) return shape as unknown as DrawShape;
  const df = shape.dest.charCodeAt(0) - shape.orig.charCodeAt(0);
  const dr = Number(shape.dest[1]) - Number(shape.orig[1]);
  if (!((Math.abs(df) === 1 && Math.abs(dr) === 2) || (Math.abs(df) === 2 && Math.abs(dr) === 1))) return shape as unknown as DrawShape;
  const flip = orientation === "white" ? 1 : -1;
  // Screen units: 100 per square, from the centre of the starting square, y downwards
  const dx = df * flip * 100;
  const dy = -dr * flip * 100;
  const corner = Math.abs(df) === 2 ? [dx, 0] : [0, dy];
  const leg = [dx - corner[0]!, dy - corner[1]!];
  const len = Math.hypot(leg[0]!, leg[1]!);
  const u = [leg[0]! / len, leg[1]! / len];
  const tip = [dx - u[0]! * 6, dy - u[1]! * 6];
  const base = [dx - u[0]! * 38, dy - u[1]! * 38];
  const n = [-u[1]! * 21, u[0]! * 21];
  // The custom layer puts (0,0) on the square's corner: move to its centre
  const html =
    `<g opacity="${look.opacity}" data-knight="1" transform="translate(50 50)">` +
    `<polyline points="0,0 ${corner[0]},${corner[1]} ${base[0]},${base[1]}" fill="none" stroke="${look.color}" stroke-width="15.6" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polygon points="${tip[0]},${tip[1]} ${base[0]! + n[0]!},${base[1]! + n[1]!} ${base[0]! - n[0]!},${base[1]! - n[1]!}" fill="${look.color}"/>` +
    `</g>`;
  return {
    orig: shape.orig,
    dest: shape.dest,
    ...(shape.label ? { label: { ...shape.label, fill: shape.label.fill ?? look.color } } : {}),
    customSvg: { html, center: "orig" },
  } as DrawShape;
}
const isKnightDrawing = (s: DrawShape) => Boolean(s.customSvg?.html.includes('data-knight="1"'));

/** Chess.com style marks: colour and sign of each verdict */
export const BADGES: Record<string, { sign: string; bg: string; label: string }> = {
  book: { sign: "book", bg: "#B79A74", label: "Coup théorique" },
  brilliant: { sign: "!!", bg: "#1baca6", label: "Coup brillant" },
  great: { sign: "!", bg: "#5c8bb0", label: "Très bon coup" },
  best: { sign: "★", bg: "#4FA884", label: "Meilleur coup" },
  good: { sign: "✓", bg: "#8FBFA5", label: "Bon coup" },
  inaccuracy: { sign: "?!", bg: "#E3B341", label: "Imprécision" },
  mistake: { sign: "?", bg: "#EE8A3A", label: "Erreur" },
  blunder: { sign: "??", bg: "#C4581E", label: "Grosse erreur" },
  missed_win: { sign: "✕", bg: "#dbac16", label: "Gain manqué" },
};

/** The sign inside a mark: text ("!!", "?") or the open book of opening theory */
function BadgeSign({ sign }: { sign: string }) {
  if (sign !== "book") return <>{sign}</>;
  return (
    <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" fill="currentColor" fillOpacity=".25" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

/** The same mark, inline: in the review comment. */
export function BadgeIcon({ kind, size = "w-6 h-6 text-xs" }: { kind: string; size?: string }) {
  const b = BADGES[kind];
  if (!b) return null;
  return (
    <span aria-hidden="true" className={`inline-flex items-center justify-center rounded-full font-black text-white shrink-0 ${size}`} style={{ background: b.bg }}>
      <BadgeSign sign={b.sign} />
    </span>
  );
}

/** Round mark on the top right corner of the square the move went to. */
function MoveBadge({ square, kind, orientation }: { square: string; kind: string; orientation: "white" | "black" }) {
  const b = BADGES[kind];
  if (!b || !/^[a-h][1-8]$/.test(square)) return null;
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  const col = orientation === "white" ? file : 7 - file;
  const row = orientation === "white" ? 7 - rank : rank;
  return (
    <span
      role="img"
      aria-label={b.label}
      title={b.label}
      className="move-badge absolute z-20 pointer-events-none flex items-center justify-center rounded-full font-black text-white"
      style={{
        // Its centre on the square's top right corner, kept inside the board on the edges
        left: `clamp(0%, calc(${(col + 1) * 12.5}% - 3.4%), calc(100% - 6.4%))`,
        top: `clamp(0%, calc(${row * 12.5}% - 2.6%), calc(100% - 6.4%))`,
        width: "6.4%",
        height: "6.4%",
        background: b.bg,
      }}
    >
      <BadgeSign sign={b.sign} />
    </span>
  );
}
const MAX_QUEUE = 10;
type Premove = { orig: Key; dest: Key };

/** King two files sideways (or onto its rook): castling, king and rook squares. */
function castling(orig: Key, dest: Key, piece: Piece): { king: Key; rookFrom: Key; rookTo: Key } | null {
  if (piece.role !== "king" || orig[1] !== dest[1] || orig[0] !== "e") return null;
  const rank = orig[1];
  if (dest[0] === "g" || dest[0] === "h") return { king: `g${rank}` as Key, rookFrom: `h${rank}` as Key, rookTo: `f${rank}` as Key };
  if (dest[0] === "c" || dest[0] === "a") return { king: `c${rank}` as Key, rookFrom: `a${rank}` as Key, rookTo: `d${rank}` as Key };
  return null;
}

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
  premoves = false,
  badge,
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
  /** Moves waiting for the opponent, played one per turn as long as they stay legal */
  const queueRef = useRef<Premove[]>([]);
  const [queued, setQueued] = useState(0);

  const effectiveColor =
    movableColor === "none" ? undefined : movableColor === "both" ? turnColor : movableColor;
  /** Hand-drawn knight Ls on the board, with the colour they were drawn in */
  const handLs = useRef(new Map<string, string | undefined>());
  const orientationRef = useRef(orientation);
  orientationRef.current = orientation;
  const colorRef = useRef(effectiveColor);
  colorRef.current = effectiveColor;
  const premovesRef = useRef(premoves);
  premovesRef.current = premoves;
  /** Position last given to chessground, before the waiting moves */
  const drawnFen = useRef(fen);
  /** Where the right button went down: a click there cancels the waiting moves, a drag draws */
  const rightPress = useRef<{ x: number; y: number } | null>(null);

  const unlikelyRef = useRef(new Map<string, Set<string>>());
  /** Squares of the waiting moves */
  const marksRef = useRef(new Map<Key, string>());

  /** The waiting moves, and the premove squares that are only a bet (drawn more quietly) */
  const paintMarks = (api: Api) => {
    const marks = new Map(marksRef.current);
    const from = api.state.selected;
    for (const k of (from && unlikelyRef.current.get(from)) || []) marks.set(k as Key, `${marks.get(k as Key) ?? ""} unlikely`.trim());
    api.set({ highlight: { custom: marks } });
  };

  /** Squares offered for a premove, from the pieces as shown (waiting moves included). */
  const refreshPremoveDests = (api: Api) => {
    const color = colorRef.current;
    // On our own turn only legal moves count: chessground would otherwise draw both
    const waiting = premovesRef.current && color && api.state.turnColor !== color;
    const castling = fenRef.current.split(" ")[2] ?? "-";
    const found = waiting ? premoveDests(`${writeFen(api.state.pieces)} ${color === "white" ? "w" : "b"} ${castling} - 0 1`, color) : undefined;
    unlikelyRef.current = found?.unlikely ?? new Map();
    api.set({ premovable: { customDests: found?.dests as unknown as Map<Key, Key[]> | undefined } });
    paintMarks(api);
  };

  /** A position with moves played on it, whatever stands on their squares; null if a piece is gone. */
  const withMoves = (position: string, moves: Premove[]) => {
    const pieces = readFen(position);
    const marks = new Map<Key, string>();
    for (const { orig, dest } of moves) {
      const piece = pieces.get(orig);
      if (!piece || piece.color !== colorRef.current) return null;
      const castle = castling(orig, dest, piece);
      const to = castle?.king ?? dest;
      const promoted: Piece =
        piece.role === "pawn" && (to[1] === "8" || to[1] === "1") ? { ...piece, role: "queen" } : piece;
      pieces.delete(orig);
      pieces.set(to, promoted);
      if (castle) {
        const rook = pieces.get(castle.rookFrom);
        pieces.delete(castle.rookFrom);
        if (rook) pieces.set(castle.rookTo, rook);
      }
      marks.set(orig, "current-premove");
      marks.set(to, "current-premove");
    }
    return { pieces, marks };
  };

  /** Shows the waiting moves on top of the real position; drops them if they no longer fit. */
  const showQueue = (api: Api) => {
    let view = withMoves(fenRef.current, queueRef.current);
    if (!view) {
      queueRef.current = [];
      view = withMoves(fenRef.current, [])!;
    }
    const diff: PiecesDiff = new Map();
    for (const k of new Set([...api.state.pieces.keys(), ...view.pieces.keys()])) {
      const a = api.state.pieces.get(k);
      const b = view.pieces.get(k);
      if (a?.role !== b?.role || a?.color !== b?.color) diff.set(k, b);
    }
    if (diff.size) api.setPieces(diff);
    marksRef.current = view.marks;
    refreshPremoveDests(api);
    setQueued(queueRef.current.length);
  };
  const clearQueue = (api: Api) => {
    queueRef.current = [];
    api.cancelPremove();
    showQueue(api);
  };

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
      events: {
        select: () => {
          if (cgRef.current && premovesRef.current) paintMarks(cgRef.current);
        },
      },
      premovable: {
        enabled: premoves,
        showDests: true,
        castle: true,
        events: {
          // Each premove joins the queue and is drawn as played, so the next one can follow it
          set: (orig, dest) => {
            const api = cgRef.current;
            if (!api) return;
            api.cancelPremove();
            if (queueRef.current.length >= MAX_QUEUE) return;
            queueRef.current = [...queueRef.current, { orig, dest }];
            showQueue(api);
          },
        },
      },
      drawable: {
        enabled: true,
        visible: true,
        // The arrow goes to the square under the pointer, not to the nearest queen or knight move
        defaultSnapToValidMove: false,
        autoShapes: autoShapes.map((sh) => knightArrow(sh, orientation)),
        // Arrows drawn by hand: a knight's move becomes an L; drawing it again removes it
        onChange: (shapes) => {
          const api = cgRef.current;
          if (!api) return;
          const out: DrawShape[] = [];
          let changed = false;
          const drawn = handLs.current;
          for (const sh of shapes) {
            const key = `${sh.orig}${sh.dest ?? ""}`;
            const asL = knightArrow(sh as never, orientationRef.current);
            if (!asL.customSvg || isKnightDrawing(sh)) {
              out.push(sh);
              continue;
            }
            changed = true;
            // Chessground just swapped our L (same squares) for a plain arrow of the same colour: that is "draw it again"
            if (drawn.get(key) === sh.brush && !shapes.some((o) => isKnightDrawing(o) && `${o.orig}${o.dest ?? ""}` === key)) {
              drawn.delete(key);
              continue;
            }
            drawn.set(key, sh.brush);
            out.push(asL);
          }
          for (const key of [...drawn.keys()]) if (!out.some((o) => isKnightDrawing(o) && `${o.orig}${o.dest ?? ""}` === key)) drawn.delete(key);
          if (changed) api.setShapes(out);
        },
      },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests,
        events: {
          after: (orig, dest) => {
            // Arrows were about the move just played
            cgRef.current?.setShapes([]);
            handLs.current.clear();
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
    const api = cgRef.current;
    if (!api) return;
    const allowed = premoves && Boolean(effectiveColor);
    if (!allowed) queueRef.current = [];

    // The opponent has moved: the first waiting move goes if it is legal now
    let send: string | undefined;
    if (queueRef.current.length && turnColor === effectiveColor) {
      const next = queueRef.current[0]!;
      const piece = readFen(fen).get(next.orig);
      const castle = piece ? castling(next.orig, next.dest, piece) : null;
      const targets = dests.get(next.orig) ?? [];
      const dest = [next.dest, castle?.king, castle?.rookFrom].find((d) => d && targets.includes(d));
      if (piece?.color === effectiveColor && dest) send = `${next.orig}${dest}${isPromotionMove(fen, next.orig, dest) ? "q" : ""}`;
      else queueRef.current = [];
    }
    // Position and waiting moves go in one step: pieces never travel back to their real square
    let view = withMoves(fen, queueRef.current);
    if (!view) {
      queueRef.current = [];
      view = withMoves(fen, [])!;
    }
    if (send) {
      queueRef.current = queueRef.current.slice(1);
      view.marks = withMoves(writeFen(withMoves(fen, [{ orig: send.slice(0, 2) as Key, dest: send.slice(2, 4) as Key }])!.pieces), queueRef.current)?.marks ?? new Map();
    }
    marksRef.current = view.marks;

    // Arrows drawn by hand: chessground wipes them with every position it is given. They stay
    // while the game goes on (opponent's move, waiting moves), and leave when it jumps elsewhere.
    const moveNumber = (f: string) => Number(f.split(" ")[5] ?? 0) * 2 + (f.split(" ")[1] === "b" ? 1 : 0);
    const step = moveNumber(fen) - moveNumber(drawnFen.current);
    const keep = fen === drawnFen.current || (allowed && step >= 0 && step <= 2);
    if (!keep) handLs.current.clear();
    drawnFen.current = fen;

    api.set({
      fen: writeFen(view.pieces),
      orientation,
      turnColor,
      check: isCheck && !send,
      lastMove: lastMove as [Key, Key] | undefined,
      highlight: { lastMove: highlightLastMove, check: true },
      animation: { enabled: animationMs > 0, duration: animationMs },
      drawable: { shapes: keep ? api.state.drawable.shapes : [] },
      movable: {
        free: false,
        color: effectiveColor,
        dests: dests as unknown as Map<Key, Key[]>,
        showDests,
      },
      premovable: { enabled: premoves },
    });
    refreshPremoveDests(api);
    setQueued(queueRef.current.length);
    if (send) onMoveRef.current(send);
  }, [
    premoves,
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
    cgRef.current.setAutoShapes(autoShapes.map((sh) => knightArrow(sh, orientation)));
  }, [autoShapes, orientation]);

  const handlePromotionChoice = (piece: PromotionPiece) => {
    if (!pendingPromo) return;
    const { orig, dest } = pendingPromo;
    setPendingPromo(null);
    onMoveRef.current(`${orig}${dest}${piece}`);
  };

  /** While a knight's move is being drawn, show the L it will become instead of a straight arrow. */
  const previewKnightArrow = () => {
    // Chessground creates the drawing in its own handler, just after this one
    setTimeout(() => {
        const cur = cgRef.current?.state.drawable.current;
        if (!cur) return;
        const brush = cur.brush;
        const asL = () => (cur.dest ? knightArrow({ orig: cur.orig, dest: cur.dest, brush }, orientationRef.current).customSvg : undefined);
        Object.defineProperty(cur, "customSvg", { configurable: true, get: asL });
        Object.defineProperty(cur, "brush", { configurable: true, get: () => (asL() && rightPress.current ? undefined : brush) });
    });
  };

  useEffect(() => {
    // Before chessground's own handler, which turns the drawing into an arrow or a circle
    const onUp = (e: MouseEvent) => {
      const from = rightPress.current;
      const api = cgRef.current;
      if (e.button !== 2 || !from) return;
      rightPress.current = null;
      // A right click (no drag) empties the waiting moves, as on Lichess; a drag only draws
      if (!api || !queueRef.current.length || Math.hypot(e.clientX - from.x, e.clientY - from.y) > 8) return;
      api.state.drawable.current = undefined;
      clearQueue(api);
    };
    document.addEventListener("mouseup", onUp, { capture: true });
    return () => document.removeEventListener("mouseup", onUp, { capture: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      onMouseDownCapture={(e) => {
        cgRef.current?.state.dom.bounds.clear();
        if (e.button === 2) {
          rightPress.current = { x: e.clientX, y: e.clientY };
          previewKnightArrow();
        }
        // Middle click (wheel) wipes the arrows and circles drawn by hand, without scrolling
        if (e.button === 1) {
          e.preventDefault();
          cgRef.current?.setShapes([]);
          handLs.current.clear();
        }
      }}
      onTouchStartCapture={() => cgRef.current?.state.dom.bounds.clear()}
    >
      <div
        ref={containerRef}
        className="board-size rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/15"
      />
      {badge && <MoveBadge {...badge} orientation={orientation} />}
      {queued > 0 && (
        <button
          type="button"
          onClick={() => cgRef.current && clearQueue(cgRef.current)}
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-20 px-3 py-1 rounded-full bg-zinc-950/90 border border-white/15 text-xs text-zinc-100 shadow-lg hover:bg-zinc-800"
        >
          {queued} coup{queued > 1 ? "s" : ""} en avance · Annuler
        </button>
      )}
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
