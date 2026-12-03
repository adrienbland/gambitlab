import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Chessground } from "chessground";
import type { Api } from "chessground/api";
import type { Color, Key, Role } from "chessground/types";
import { Eraser, Hand, RotateCcw, Trash2, X } from "lucide-react";
import { BOARD_THEMES, type BoardTheme } from "./Board2D";
import { isValidFen } from "./MatchOptions";
import { Btn, Card } from "./ui";

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const ROLES: Role[] = ["king", "queen", "rook", "bishop", "knight", "pawn"];
const ROLE_FR: Record<string, string> = { king: "roi", queen: "dame", rook: "tour", bishop: "fou", knight: "cavalier", pawn: "pion" };
type Tool = "move" | "erase" | { color: Color; role: Role };

// Chessground's own element name, so its piece images apply
const Piece = "piece" as unknown as "i";

/** Castling only where king and rook still stand on their first squares. */
function castlingOf(api: Api): string {
  const at = (k: string, role: Role, color: Color) => {
    const p = api.state.pieces.get(k as Key);
    return p?.role === role && p.color === color;
  };
  const rights =
    (at("e1", "king", "white") && at("h1", "rook", "white") ? "K" : "") +
    (at("e1", "king", "white") && at("a1", "rook", "white") ? "Q" : "") +
    (at("e8", "king", "black") && at("h8", "rook", "black") ? "k" : "") +
    (at("e8", "king", "black") && at("a8", "rook", "black") ? "q" : "");
  return rights || "-";
}

/**
 * Sets up a starting position by hand: drag pieces to move them, drop them off the board to
 * remove them, or pick a piece (or the eraser) below and click squares.
 */
export function PositionEditor({
  fen,
  theme,
  onApply,
  onClose,
}: {
  fen: string;
  theme: BoardTheme;
  onApply: (fen: string) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const [tool, setTool] = useState<Tool>("move");
  const toolRef = useRef<Tool>("move");
  toolRef.current = tool;
  const [turn, setTurn] = useState<"w" | "b">(fen.split(" ")[1] === "b" ? "b" : "w");
  const [result, setResult] = useState("");

  const refresh = () => {
    const api = apiRef.current;
    if (api) setResult(`${api.getFen()} ${turnRef.current} ${castlingOf(api)} - 0 1`);
  };
  const turnRef = useRef(turn);
  turnRef.current = turn;
  useEffect(refresh, [turn]);

  useEffect(() => {
    if (!ref.current) return;
    const api = Chessground(ref.current, {
      fen: fen.split(" ")[0] || START,
      coordinates: true,
      animation: { enabled: false },
      highlight: { lastMove: false, check: false },
      movable: { free: true, color: "both", showDests: false },
      premovable: { enabled: false },
      draggable: { enabled: true, deleteOnDropOff: true, showGhost: true },
      drawable: { enabled: false },
      events: {
        change: () => setTimeout(refresh, 0),
        // With a piece or the eraser chosen, a click puts or removes it
        select: (key) => {
          const t = toolRef.current;
          if (t === "move") return;
          api.selectSquare(null);
          api.setPieces(new Map([[key, t === "erase" ? undefined : { ...t }]]));
          refresh();
        },
      },
    });
    apiRef.current = api;
    const raf = requestAnimationFrame(() => {
      api.redrawAll();
      refresh();
    });
    return () => {
      cancelAnimationFrame(raf);
      api.destroy();
      apiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setBoard = (placement: string) => {
    apiRef.current?.set({ fen: placement });
    refresh();
  };
  const valid = result !== "" && isValidFen(result);
  const colors = BOARD_THEMES.find((t) => t.id === theme) ?? BOARD_THEMES[0];
  const toolBtn = (active: boolean) =>
    `w-10 h-10 sm:w-11 sm:h-11 rounded-lg border flex items-center justify-center transition ${
      active ? "border-amber-400 ring-2 ring-amber-400 bg-amber-500/20" : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
    }`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3" role="dialog" aria-modal="true" aria-label="Éditer la position">
      <Card className="w-full max-w-[34rem] max-h-[95dvh] overflow-y-auto space-y-3 !p-4 !bg-zinc-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Position de départ</h2>
          <button type="button" title="Fermer" className="p-1.5 rounded-lg hover:bg-zinc-800" onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-zinc-400">
          Fais glisser une pièce pour la déplacer, ou hors de l'échiquier pour l'enlever. Pour en ajouter,
          choisis-la en dessous puis clique sur les cases.
        </p>
        <div
          className="board-themed mx-auto"
          style={{ "--sq-light": colors.light, "--sq-dark": colors.dark, width: "min(100%, 26rem)" } as CSSProperties}
        >
          <div ref={ref} className="aspect-square w-full rounded-xl overflow-hidden" />
        </div>

        <div className="space-y-1.5">
          {(["white", "black"] as Color[]).map((color) => (
            <div key={color} className="flex flex-wrap gap-1.5 justify-center">
              {ROLES.map((role) => {
                const active = typeof tool === "object" && tool.color === color && tool.role === role;
                return (
                  <button
                    key={role}
                    type="button"
                    title={`Ajouter : ${ROLE_FR[role]} ${
                      role === "queen" || role === "rook"
                        ? color === "white" ? "blanche" : "noire"
                        : color === "white" ? "blanc" : "noir"
                    }`}
                    aria-pressed={active}
                    onClick={() => setTool(active ? "move" : { color, role })}
                    className={toolBtn(active)}
                    // Light square under the pieces: black ones stay readable
                    style={{ background: colors.light }}
                  >
                    <span className="cg-wrap relative block w-8 h-8" style={{ background: "none" }}>
                      <Piece className={`${color} ${role}`} style={{ width: "100%", height: "100%", left: 0, top: 0 }} />
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
          <div className="flex gap-1.5 justify-center">
            <button type="button" title="Déplacer les pièces" aria-pressed={tool === "move"} onClick={() => setTool("move")} className={toolBtn(tool === "move")}>
              <Hand className="w-4 h-4" />
            </button>
            <button type="button" title="Gomme : enlever une pièce" aria-pressed={tool === "erase"} onClick={() => setTool("erase")} className={toolBtn(tool === "erase")}>
              <Eraser className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="flex gap-1 rounded-xl bg-zinc-950 p-1 text-sm">
            {(
              [
                ["w", "Blancs jouent"],
                ["b", "Noirs jouent"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTurn(id)}
                className={`px-3 py-1.5 rounded-lg ${turn === id ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5">
            <Btn kind="ghost" className="!px-2.5" title="Position normale" onClick={() => setBoard(START)}>
              <RotateCcw className="w-4 h-4" />
            </Btn>
            <Btn kind="ghost" className="!px-2.5" title="Vider l'échiquier" onClick={() => setBoard("8/8/8/8/8/8/8/8")}>
              <Trash2 className="w-4 h-4" />
            </Btn>
          </div>
        </div>

        {!valid && result && (
          <p className="text-sm text-red-300">
            Position impossible : il faut un roi de chaque couleur, pas de pion sur la première ni la dernière rangée, et
            le camp qui ne joue pas ne doit pas être en échec.
          </p>
        )}
        <div className="flex gap-2">
          <Btn className="flex-1" onClick={onClose}>
            Annuler
          </Btn>
          <Btn
            kind="primary"
            className="flex-1"
            disabled={!valid}
            onClick={() => onApply(result.startsWith(`${START} w KQkq`) ? "" : result)}
          >
            Utiliser cette position
          </Btn>
        </div>
      </Card>
    </div>
  );
}
