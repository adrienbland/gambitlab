import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Loader2, Play } from "lucide-react";
import type { EngineLine } from "@gambitlab/protocol";
import { cpToWinPercent, describeMove, evalInWords, GameTree } from "@gambitlab/chess-core";
import type { BoardArrowShape } from "./Board2D";

type Side = "white" | "black";
const SIDE = { white: "Blancs", black: "Noirs" } as const;

/** The first moves of a line, in words, with the position before each one */
function lineSteps(fen: string, pv: string[], max = 6) {
  const t = new GameTree(fen);
  const out: Array<{ uci: string; text: string }> = [];
  for (const uci of pv.slice(0, max)) {
    const at = t.current.fen;
    if (!t.playUci(uci)) break;
    out.push({ uci, text: describeMove(at, uci) });
  }
  return out;
}

const arrowOf = (uci: string, brush: BoardArrowShape["brush"], label?: string): BoardArrowShape => ({
  orig: uci.slice(0, 2),
  dest: uci.slice(2, 4),
  brush,
  ...(label ? { label: { text: label } } : {}),
});

function LineCard({
  line,
  rank,
  fen,
  mover,
  threat,
  open,
  onToggle,
  onHover,
  onPlay,
}: {
  line: EngineLine;
  rank: number;
  fen: string;
  mover: Side;
  threat: boolean;
  open: boolean;
  onToggle: () => void;
  onHover: (s: BoardArrowShape[] | null) => void;
  onPlay?: (ucis: string[]) => void;
}) {
  const sign = mover === "white" ? 1 : -1;
  const win = line.mateWhite != null ? (line.mateWhite * sign > 0 ? 100 : 0) : Math.round(cpToWinPercent(line.evalCpWhite * sign));
  const steps = useMemo(() => lineSteps(fen, line.pvUci), [fen, line.pvUci]);
  // The line on the board: numbered arrows, the mover's moves in one colour, the replies in blue
  const lineShapes = steps.slice(0, 4).map((s, i) => arrowOf(s.uci, i % 2 === 0 ? (threat ? "red" : "green") : "blue", String(i + 1)));
  const firstBrush = threat ? "red" : "green";
  return (
    <div
      className={`rounded-xl bg-zinc-950 border p-2.5 transition ${open ? "border-sky-500/60" : "border-zinc-800 hover:border-zinc-600"}`}
      onMouseEnter={() => onHover(open ? lineShapes : [arrowOf(line.bestUci, firstBrush)])}
      onMouseLeave={() => onHover(null)}
    >
      <div className="flex items-center gap-2">
        <span className={`text-[10px] uppercase tracking-wide font-semibold ${rank === 0 ? (threat ? "text-red-400" : "text-emerald-400") : "text-zinc-500"}`}>
          {rank === 0 ? (threat ? "Plus grosse menace" : "Meilleur coup") : `${rank + 1}e choix`}
        </span>
        <span className="ml-auto text-xs text-zinc-300">{win} % de chances pour les {SIDE[mover]}</span>
      </div>
      <div className="h-1 rounded-full bg-zinc-800 my-1.5 overflow-hidden">
        <div className={`h-full ${win >= 60 ? "bg-emerald-500" : win >= 40 ? "bg-zinc-400" : "bg-red-500"}`} style={{ width: `${win}%` }} />
      </div>
      <p className="text-sm text-zinc-100">{steps[0]?.text ?? describeMove(fen, line.bestUci)}</p>
      <p className="text-xs text-zinc-400">{evalInWords(line.evalCpWhite, line.mateWhite)}.</p>
      {open && steps.length > 1 && (
        <ol className="mt-2 space-y-1 text-xs">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-2 text-zinc-300">
              <span
                className={`w-4 h-4 shrink-0 rounded-full grid place-items-center text-[10px] font-bold text-white ${
                  i % 2 === 0 ? (threat ? "bg-red-500" : "bg-emerald-600") : "bg-sky-600"
                }`}
              >
                {i + 1}
              </span>
              {s.text}
            </li>
          ))}
        </ol>
      )}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {steps.length > 1 && (
          <button
            type="button"
            onClick={() => {
              onToggle();
              onHover(open ? [arrowOf(line.bestUci, firstBrush)] : lineShapes);
            }}
            className="text-[11px] px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 inline-flex items-center gap-1"
          >
            {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />} {open ? "Cacher la suite" : "Voir la suite en flèches"}
          </button>
        )}
        {onPlay && (
          <>
            <button type="button" onClick={() => onPlay([line.bestUci])} className="text-[11px] px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 inline-flex items-center gap-1">
              <Play className="w-3 h-3" /> Jouer ce coup
            </button>
            {steps.length > 1 && (
              <button
                type="button"
                onClick={() => onPlay(steps.slice(0, 4).map((s) => s.uci))}
                className="text-[11px] px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
              >
                Jouer la suite ({Math.min(4, steps.length)} coups)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Stockfish's view of the position, for both sides: the best moves of the side to move, and
 * what the other side would do if it could play now (its threats).
 */
export function EnginePanel({
  fen,
  turn,
  lines,
  threatFen,
  threatLines,
  inCheck,
  onShapes,
  onPlay,
}: {
  fen: string;
  turn: Side;
  lines: EngineLine[] | null;
  threatFen: string;
  threatLines: EngineLine[] | null;
  inCheck: boolean;
  onShapes: (s: BoardArrowShape[] | null) => void;
  onPlay: (ucis: string[]) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const other: Side = turn === "white" ? "black" : "white";
  return (
    <div className="space-y-3">
      <p className="text-xs text-zinc-400 leading-relaxed">
        Ce que Stockfish voit ici, pour les deux camps. Survole un coup pour voir sa flèche, ouvre sa suite pour la voir en flèches numérotées.
      </p>
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-white">
          Les {SIDE[turn]} <span className="font-normal text-zinc-400">(à eux de jouer)</span>
        </h3>
        {!lines && (
          <p className="text-sm text-zinc-500 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Stockfish réfléchit...
          </p>
        )}
        {(lines ?? []).map((l, i) => (
          <LineCard
            key={`m${l.multipv}`}
            line={l}
            rank={i}
            fen={fen}
            mover={turn}
            threat={false}
            open={open === `m${l.multipv}`}
            onToggle={() => setOpen((o) => (o === `m${l.multipv}` ? null : `m${l.multipv}`))}
            onHover={onShapes}
            onPlay={(u) => {
              setOpen(null);
              onShapes(null);
              onPlay(u);
            }}
          />
        ))}
      </section>
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-white">
          Les {SIDE[other]} <span className="font-normal text-zinc-400">(leurs menaces, s'ils pouvaient jouer maintenant)</span>
        </h3>
        {inCheck ? (
          <p className="text-xs text-zinc-500">Les {SIDE[turn]} sont en échec : ils doivent d'abord y répondre.</p>
        ) : !threatLines ? (
          <p className="text-sm text-zinc-500 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Stockfish réfléchit...
          </p>
        ) : (
          threatLines.map((l, i) => (
            <LineCard
              key={`t${l.multipv}`}
              line={l}
              rank={i}
              fen={threatFen}
              mover={other}
              threat
              open={open === `t${l.multipv}`}
              onToggle={() => setOpen((o) => (o === `t${l.multipv}` ? null : `t${l.multipv}`))}
              onHover={onShapes}
            />
          ))
        )}
      </section>
      <p className="text-[11px] text-zinc-500">Le pourcentage : les chances de gagner du camp indiqué, si la suite est bien jouée des deux côtés.</p>
    </div>
  );
}
