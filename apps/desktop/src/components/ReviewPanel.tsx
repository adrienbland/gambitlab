import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Eye, FileUp, SkipForward } from "lucide-react";
import type { GameReviewResponse, ReviewedPly, SideReviewSummary } from "@gambitlab/protocol";
import { EvalGraph } from "./EvalGraph";
import { Btn, Card, SideDot } from "./ui";

const VERDICT: Record<string, { label: string; cls: string; dot: string }> = {
  best: { label: "Excellent", cls: "border-emerald-600/60 bg-emerald-950/40", dot: "bg-emerald-500" },
  good: { label: "Bon coup", cls: "border-sky-700/60 bg-sky-950/40", dot: "bg-sky-500" },
  inaccuracy: { label: "Imprécision", cls: "border-yellow-700/60 bg-yellow-950/40", dot: "bg-yellow-400" },
  mistake: { label: "Erreur", cls: "border-orange-700/60 bg-orange-950/40", dot: "bg-orange-500" },
  blunder: { label: "Grosse erreur", cls: "border-red-700/70 bg-red-950/50", dot: "bg-red-500" },
};

export const verdictOf = (c: string) =>
  VERDICT[c === "brilliant" || c === "great" ? "best" : c === "missed_win" ? "blunder" : c] ?? VERDICT.good!;

function SideSummary({ side, name, summary }: { side: "white" | "black"; name: string; summary: SideReviewSummary }) {
  const rows = [
    ["Excellents", summary.best, "bg-emerald-500"],
    ["Imprécisions", summary.inaccuracy, "bg-yellow-400"],
    ["Erreurs", summary.mistake, "bg-orange-500"],
    ["Grosses erreurs", summary.blunder, "bg-red-500"],
  ] as const;
  return (
    <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3 space-y-1.5">
      <div className="flex items-center gap-2 text-sm text-zinc-300 min-w-0">
        <SideDot side={side} /> <span className="truncate">{name}</span>
      </div>
      <div className="text-2xl font-black text-white">
        {summary.accuracy}% <span className="text-xs font-normal text-zinc-500">de précision</span>
      </div>
      {rows.map(([label, n, dot]) => (
        <div key={label} className="flex items-center gap-2 text-xs text-zinc-400">
          <span className={`w-2 h-2 rounded-full ${dot}`} />
          <span className="flex-1">{label}</span>
          <span className="text-zinc-200 font-semibold">{n}</span>
        </div>
      ))}
    </div>
  );
}

export interface ReviewPanelProps {
  review: GameReviewResponse | null;
  loading: boolean;
  error: string | null;
  hasMoves: boolean;
  currentPly: number;
  matched: ReviewedPly | null;
  /** Text shown when the current move is a free variation */
  freeText: string;
  previewing: boolean;
  onTogglePreview: () => void;
  onPlayBest: () => void;
  onImport: () => void;
  onRunReview: () => void;
  onNav: (where: "start" | "back" | "forward" | "end") => void;
  onSelectPly: (ply: number) => void;
  onNextMistake: () => void;
  movesView: ReactNode;
  coachView: ReactNode;
  engineView: ReactNode;
}

export function ReviewPanel(p: ReviewPanelProps) {
  const [tab, setTab] = useState<"summary" | "moves" | "coach" | "engine">("summary");

  if (!p.hasMoves && !p.loading) {
    return (
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-white">Que veux-tu analyser ?</h2>
        <Btn kind="primary" className="w-full" onClick={p.onImport}>
          <FileUp className="w-4 h-4" /> Ouvrir un fichier .pgn
        </Btn>
        <p className="text-sm text-zinc-400">
          Ou déplace directement les pièces sur l'échiquier pour explorer une position. Tes parties
          jouées se trouvent dans l'onglet « Mes parties ».
        </p>
        {p.error && <p className="text-sm text-red-300">{p.error}</p>}
      </Card>
    );
  }

  const verdict = p.matched ? verdictOf(p.matched.classification) : null;
  const canImprove = p.matched && p.matched.uci !== p.matched.bestUci;

  return (
    <div className="space-y-3">
      {/* Above the comment: its length changes on every move, the buttons must not move */}
      <div className="review-nav grid grid-cols-[auto_auto_auto_auto_1fr] gap-2">
        <Btn title="Début" onClick={() => p.onNav("start")}><ChevronsLeft className="w-4 h-4" /></Btn>
        <Btn title="Coup précédent (flèche gauche)" onClick={() => p.onNav("back")}><ChevronLeft className="w-4 h-4" /></Btn>
        <Btn title="Coup suivant (flèche droite)" onClick={() => p.onNav("forward")}><ChevronRight className="w-4 h-4" /></Btn>
        <Btn title="Fin" onClick={() => p.onNav("end")}><ChevronsRight className="w-4 h-4" /></Btn>
        <Btn disabled={!p.review} onClick={p.onNextMistake}><SkipForward className="w-4 h-4" /> Erreur suivante</Btn>
      </div>
      {/* Single focal point: what happened on this move */}
      <div className={`rounded-2xl border p-4 space-y-3 min-h-[11rem] ${verdict?.cls ?? "border-white/10 bg-zinc-900/80"}`}>
        {p.loading ? (
          <p className="text-sm text-amber-300 animate-pulse">Analyse de tous les coups en cours...</p>
        ) : p.matched && verdict ? (
          <>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${verdict.dot}`} />
              <span className="text-sm font-bold text-white">{verdict.label}</span>
              <span className="text-xs text-zinc-400 flex items-center gap-1.5 ml-auto">
                <SideDot side={p.matched.mover} /> coup {Math.ceil(p.matched.ply / 2)}
              </span>
            </div>
            <p className="text-base font-semibold text-white">{p.matched.playedText}</p>
            <p className="text-sm text-zinc-300 leading-relaxed">{p.matched.commentFr}</p>
            {canImprove && (
              <div className="flex flex-wrap gap-2">
                <Btn kind="primary" onClick={p.onTogglePreview}>
                  <Eye className="w-4 h-4" />
                  {p.previewing ? "Revenir au coup joué" : "Montrer le meilleur coup"}
                </Btn>
                {p.previewing && <Btn onClick={p.onPlayBest}>Essayer ce coup</Btn>}
              </div>
            )}
            {p.previewing && (
              <p className="text-xs text-zinc-400">
                Flèche rouge : le coup joué. Flèche verte : le meilleur coup.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-sm text-zinc-200">{p.freeText}</p>
            {!p.review && p.hasMoves && (
              <Btn kind="primary" onClick={p.onRunReview}>
                Lancer le bilan de la partie
              </Btn>
            )}
          </>
        )}
        {p.error && <p className="text-sm text-red-300">{p.error}</p>}
      </div>


      {p.review && p.review.plies.length > 0 && (
        <EvalGraph plies={p.review.plies} currentPly={p.currentPly} onSelectPly={p.onSelectPly} />
      )}

      <Card className="!p-4 space-y-3">
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-zinc-950 p-1">
          {(
            [
              ["summary", "Bilan"],
              ["moves", "Coups"],
              ["coach", "Coach"],
              ["engine", "Moteur"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`py-1.5 rounded-lg text-sm ${tab === id ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === "summary" &&
          (p.review ? (
            <div className="grid grid-cols-2 gap-2">
              <SideSummary side="white" name={p.review.headers.white} summary={p.review.whiteSummary} />
              <SideSummary side="black" name={p.review.headers.black} summary={p.review.blackSummary} />
            </div>
          ) : (
            <p className="text-sm text-zinc-400">Lance le bilan pour voir la précision de chaque joueur.</p>
          ))}
        {tab === "moves" && p.movesView}
        {tab === "coach" && p.coachView}
        {tab === "engine" && p.engineView}
      </Card>
    </div>
  );
}
