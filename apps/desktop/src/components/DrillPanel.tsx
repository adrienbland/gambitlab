import { ChevronLeft, ChevronRight, Eye, Lightbulb, Loader2, RotateCcw } from "lucide-react";
import type { CriticalBlunderPuzzle } from "@gambitlab/protocol";
import { BadgeIcon } from "./Board2D";
import { Btn, Card } from "./ui";
import { costOf, playedTextOf } from "../bridge/puzzle";

export type DrillStatus = "solving" | "checking" | "right" | "wrong" | "revealed";

/** One move of the exercise, in the colour of its arrow on the board. */
export interface DrillRow {
  tone: "game" | "bad" | "ok" | "best" | "reply";
  /** Verdict mark shown before the label (same as on the board) */
  kind?: string;
  label: string;
  move: string;
  eval?: string;
  detail?: string;
}
const ROW = {
  game: "border-red-400/70 bg-red-500/10 text-red-300",
  bad: "border-red-500 bg-red-500/10 text-red-300",
  ok: "border-emerald-500 bg-emerald-500/10 text-emerald-300",
  best: "border-emerald-500 bg-emerald-500/10 text-emerald-300",
  reply: "border-sky-500 bg-sky-500/10 text-sky-300",
} as const;

export interface DrillView {
  rows: DrillRow[];
  puzzle: CriticalBlunderPuzzle;
  index: number;
  total: number;
  status: DrillStatus;
  hint: 0 | 1 | 2;
  tries: number;
  /** What happened, in plain words */
  message: string | null;
  /** The engine's line from the best move, in plain words */
  line: string[];
}

const PHASE = { opening: "Ouverture", middlegame: "Milieu de partie", endgame: "Finale" } as const;

/**
 * Replaying a position where the game was lost: the player looks for the move, gets hints on
 * demand, and every try is checked by Stockfish and explained.
 */
export function DrillPanel({
  view,
  onHint,
  onReveal,
  onRetry,
  onGo,
  san,
  onExit,
  exitLabel = "Retour au bilan de la partie",
  step,
  steps,
  onStep,
}: {
  view: DrillView;
  onHint: () => void;
  onReveal: () => void;
  onRetry: () => void;
  onGo: (index: number) => void;
  /** Moves in the player's notation (French by default) */
  san: (s: string) => string;
  /** Back to the review the exercises came from */
  onExit?: () => void;
  exitLabel?: string;
  /** Step of Stockfish's line shown on the board (0 = the exercise) */
  step: number;
  steps: number;
  onStep: (n: number) => void;
}) {
  const { puzzle: p, status } = view;
  const tone =
    status === "right"
      ? { kind: "best", cls: "border-emerald-500/60 bg-emerald-950/40", title: "Bien joué !" }
      : status === "wrong"
        ? { kind: "mistake", cls: "border-orange-500/60 bg-orange-950/30", title: "Pas tout à fait" }
        : status === "revealed"
          ? { kind: "", cls: "border-sky-500/50 bg-sky-950/30", title: "La solution" }
          : { kind: "", cls: "border-white/10 bg-zinc-900/80", title: "Trouve le meilleur coup" };
  return (
    <div className="space-y-3">
      {onExit && (
        <Btn kind="ghost" className="w-full" onClick={onExit}>
          <ChevronLeft className="w-4 h-4" /> {exitLabel}
        </Btn>
      )}
      <div className="flex items-center justify-between gap-2">
        <Btn className="!px-2.5" title="Exercice précédent" disabled={view.index === 0} onClick={() => onGo(view.index - 1)}>
          <ChevronLeft className="w-4 h-4" />
        </Btn>
        <p className="text-sm text-zinc-300">
          Exercice <strong className="text-white">{view.index + 1}</strong> sur {view.total}
        </p>
        <Btn className="!px-2.5" title="Exercice suivant" disabled={view.index >= view.total - 1} onClick={() => onGo(view.index + 1)}>
          <ChevronRight className="w-4 h-4" />
        </Btn>
      </div>

      <div className={`rounded-2xl border p-4 space-y-3 min-h-[12rem] ${tone.cls}`}>
        <div className="flex items-center gap-2.5">
          {tone.kind && <BadgeIcon kind={tone.kind} />}
          <h2 className="text-lg font-bold text-white">{tone.title}</h2>
          <span className="ml-auto text-xs text-zinc-400">
            {PHASE[p.phase]} · coup {p.moveNumber}
          </span>
        </div>
        {status === "solving" && view.tries === 0 && (
          <p className="text-sm text-zinc-300">
            {p.gameLabel ? `Dans ta partie ${p.gameLabel}` : "Dans cette partie"}, avec les {p.playerColor === "white" ? "Blancs" : "Noirs"}, tu as joué :{" "}
            <strong className="text-red-300">{playedTextOf(p).charAt(0).toLowerCase() + playedTextOf(p).slice(1)}</strong> (flèche rouge pâle). {costOf(p)}. Il y avait mieux : joue-le sur
            l'échiquier.
          </p>
        )}
        {status === "checking" && (
          <p className="text-sm text-zinc-300 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Stockfish vérifie ton coup...
          </p>
        )}
        {view.rows.length > 0 && (
          <div className="space-y-1.5">
            {view.rows.map((r, i) => (
              <div key={i} className={`border-l-4 rounded-r-lg px-3 py-2 ${ROW[r.tone]}`}>
                <p className="text-[11px] uppercase tracking-wide font-semibold flex items-center gap-1.5">
                  {r.kind && <BadgeIcon kind={r.kind} size="w-4 h-4 text-[9px]" />}
                  {r.label}
                </p>
                <p className="text-sm text-white">{r.move}</p>
                {r.eval && <p className="text-xs text-zinc-300">{r.eval}</p>}
                {r.detail && <p className="text-xs font-semibold">{r.detail}</p>}
              </div>
            ))}
          </div>
        )}
        {view.message && status !== "checking" && <p className="text-sm text-zinc-100 leading-relaxed whitespace-pre-line">{view.message}</p>}
        {view.line.length > 0 && (status === "right" || status === "revealed") && (
          <div className="rounded-xl bg-black/30 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-wide text-zinc-500">La suite prévue par Stockfish</p>
              <div className="flex gap-1">
                <button type="button" title="Coup précédent" disabled={step === 0} onClick={() => onStep(step - 1)} className="p-1.5 rounded-lg bg-zinc-800 disabled:opacity-30 hover:bg-zinc-700">
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button type="button" title="Coup suivant" disabled={step >= steps} onClick={() => onStep(step + 1)} className="p-1.5 rounded-lg bg-zinc-800 disabled:opacity-30 hover:bg-zinc-700">
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <ol className="text-sm space-y-0.5">
              {view.line.map((l, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => onStep(i + 1)}
                    className={`w-full text-left rounded-lg px-2 py-1 flex gap-2 transition ${step === i + 1 ? "bg-zinc-700 text-white" : "text-zinc-300 hover:bg-zinc-800"}`}
                  >
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${i % 2 === 0 ? "bg-emerald-500" : "bg-sky-500"}`} />
                    {l}
                  </button>
                </li>
              ))}
            </ol>
            {step > 0 && (
              <button type="button" onClick={() => onStep(0)} className="text-xs text-amber-300 hover:text-amber-200 underline underline-offset-4">
                Revenir à la position de l'exercice
              </button>
            )}
            <p className="text-[11px] text-zinc-500">Clique un coup pour le voir sur l'échiquier. Vert : tes coups, bleu : ceux de l'adversaire.</p>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {(status === "solving" || status === "wrong") && (
            <>
              {status === "wrong" && (
                <Btn kind="primary" onClick={onRetry}>
                  <RotateCcw className="w-4 h-4" /> Réessayer
                </Btn>
              )}
              <Btn disabled={view.hint >= 2} onClick={onHint}>
                <Lightbulb className="w-4 h-4" /> {view.hint === 0 ? "Un indice" : view.hint === 1 ? "Un indice de plus" : "Indices donnés"}
              </Btn>
              <Btn kind="ghost" onClick={onReveal}>
                <Eye className="w-4 h-4" /> Voir la solution
              </Btn>
            </>
          )}
          {(status === "right" || status === "revealed") && (
            <>
              {view.index < view.total - 1 && (
                <Btn kind="primary" onClick={() => onGo(view.index + 1)}>
                  Exercice suivant <ChevronRight className="w-4 h-4" />
                </Btn>
              )}
              <Btn onClick={onRetry}>
                <RotateCcw className="w-4 h-4" /> Recommencer
              </Btn>
            </>
          )}
        </div>
      </div>
      <Card className="!p-4 text-xs text-zinc-400 space-y-1">
        <p>
          <span className="text-emerald-400 font-semibold">Flèche verte</span> : le meilleur coup.{" "}
          <span className="text-red-400 font-semibold">Rouge</span> : ton essai.{" "}
          <span className="text-red-300 font-semibold">Rouge pâle</span> : ton coup dans la partie.{" "}
          <span className="text-sky-400 font-semibold">Bleue</span> : la réponse de l'adversaire.
        </p>
        <p>Clic droit et glisser pour dessiner tes propres flèches, clic molette pour les effacer.</p>
      </Card>
    </div>
  );
}
