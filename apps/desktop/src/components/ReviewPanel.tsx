import { BADGES, BadgeIcon } from "./Board2D";
import { useState, type ReactNode } from "react";
import { Dumbbell, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Eye, FileUp, SkipForward } from "lucide-react";
import type { GameReviewResponse, ReviewedPly, SideReviewSummary } from "@gambitlab/protocol";
import { EvalGraph } from "./EvalGraph";
import { playedLevel } from "./GameSummary";
import { Btn, Card, SideDot } from "./ui";

const VERDICT: Record<string, { label: string; cls: string; dot: string }> = {
  book: { label: "Théorique", cls: "border-amber-800/60 bg-amber-950/30", dot: "bg-[#B79A74]" },
  best: { label: "Meilleur coup", cls: "border-emerald-600/60 bg-emerald-950/40", dot: "bg-emerald-500" },
  good: { label: "Bon coup", cls: "border-sky-700/60 bg-sky-950/40", dot: "bg-sky-500" },
  inaccuracy: { label: "Imprécision", cls: "border-yellow-700/60 bg-yellow-950/40", dot: "bg-yellow-400" },
  mistake: { label: "Erreur", cls: "border-orange-700/60 bg-orange-950/40", dot: "bg-orange-500" },
  blunder: { label: "Grosse erreur", cls: "border-red-700/70 bg-red-950/50", dot: "bg-red-500" },
};

export const verdictOf = (c: string) =>
  VERDICT[c === "brilliant" || c === "great" ? "best" : c === "missed_win" ? "blunder" : c] ?? VERDICT.good!;

function SideSummary({ side, name, summary, level }: { side: "white" | "black"; name: string; summary: SideReviewSummary; level: number | null }) {
  const rows = [
    ["Théoriques", summary.book ?? 0, "bg-[#B79A74]"],
    ["Meilleurs coups", summary.best, "bg-emerald-500"],
    ["Bons coups", summary.good, "bg-sky-500"],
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
        {level ? <>≈ {level.toLocaleString("fr-FR")}</> : "—"} <span className="text-xs font-normal text-zinc-500">niveau joué</span>
      </div>
      <p className="text-[11px] text-zinc-500">
        {level ? "Estimation d'après la qualité des coups · " : "Partie décidée trop tôt pour estimer · "}précision {Math.round(summary.accuracy)} %
      </p>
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
  /** The player's mistakes in this game, to replay as exercises */
  drills?: { ply: number; kind: string; moveNumber: number; played: string; best: string; drop: number }[];
  drillSide?: "white" | "black";
  /** The board shows a move the game did not have */
  variant?: { kind: string | null } | null;
  onBackToGame?: () => void;
  onDrill?: (index: number) => void;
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
  const badge = p.matched && !p.loading ? BADGES[p.matched.classification] : undefined;

  return (
    <div className="space-y-3">
      {/* Above the comment: its length changes on every move, the buttons must not move */}
      {/* On a phone the arrows are right under the board */}
      <div className="review-nav grid sm:grid-cols-[auto_auto_auto_auto_1fr] gap-2">
        <Btn className="max-sm:hidden" title="Début" onClick={() => p.onNav("start")}><ChevronsLeft className="w-4 h-4" /></Btn>
        <Btn className="max-sm:hidden" title="Coup précédent (flèche gauche)" onClick={() => p.onNav("back")}><ChevronLeft className="w-4 h-4" /></Btn>
        <Btn className="max-sm:hidden" title="Coup suivant (flèche droite)" onClick={() => p.onNav("forward")}><ChevronRight className="w-4 h-4" /></Btn>
        <Btn className="max-sm:hidden" title="Fin" onClick={() => p.onNav("end")}><ChevronsRight className="w-4 h-4" /></Btn>
        <Btn disabled={!p.review} onClick={p.onNextMistake}><SkipForward className="w-4 h-4" /> Erreur suivante</Btn>
      </div>
      {p.variant && (
        <div className="rounded-2xl border border-sky-500/40 bg-sky-950/30 px-4 py-3 flex items-center gap-3">
          {p.variant.kind ? <BadgeIcon kind={p.variant.kind} /> : null}
          <p className="text-sm text-sky-100 flex-1">
            <strong>Variante</strong> : tu explores un autre coup que celui de la partie
            {p.variant.kind && BADGES[p.variant.kind] ? <> · {BADGES[p.variant.kind]!.label.toLowerCase()}</> : null}.
          </p>
          {p.onBackToGame && (
            <Btn className="!py-1.5 !px-3 !text-xs shrink-0" onClick={p.onBackToGame}>
              Revenir à la partie
            </Btn>
          )}
        </div>
      )}
      {!p.variant && p.review && (
        <p className="text-xs text-zinc-500">Astuce : tu peux jouer les coups des deux camps sur l'échiquier pour essayer d'autres idées.</p>
      )}
      {/* Single focal point: what happened on this move */}
      <div
        className={`rounded-2xl border p-4 space-y-3 min-h-[11rem] ${badge ? "" : verdict?.cls ?? "border-white/10 bg-zinc-900/80"}`}
        // Same colour as the mark on the board, like on Chess.com
        style={badge ? { borderColor: `${badge.bg}aa`, background: `linear-gradient(135deg, ${badge.bg}2e, #18181bcc 70%)` } : undefined}
      >
        {p.loading ? (
          <p className="text-sm text-amber-300 animate-pulse">Analyse de tous les coups en cours...</p>
        ) : p.matched && verdict ? (
          <>
            <div className="flex items-center gap-2.5">
              <BadgeIcon kind={p.matched.classification} />
              <span className="text-base font-bold" style={{ color: badge?.bg }}>
                {badge?.label ?? verdict.label}
              </span>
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
        <div data-tour="review-tabs" className="grid grid-cols-4 gap-1 rounded-xl bg-zinc-950 p-1">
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
              <SideSummary side="white" name={p.review.headers.white} summary={p.review.whiteSummary} level={playedLevel(p.review.plies, "white")?.mid ?? null} />
              <SideSummary side="black" name={p.review.headers.black} summary={p.review.blackSummary} level={playedLevel(p.review.plies, "black")?.mid ?? null} />
              <div className="col-span-2 rounded-xl bg-zinc-950 border border-zinc-800 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-white">
                    Coups à retravailler{p.drillSide ? ` (${p.drillSide === "white" ? "Blancs" : "Noirs"})` : ""}
                  </p>
                  {p.drills && p.drills.length > 0 && p.onDrill && (
                    <Btn kind="primary" className="!py-1.5 !text-xs" onClick={() => p.onDrill!(0)}>
                      <Dumbbell className="w-3.5 h-3.5" /> Tous les rejouer ({p.drills.length})
                    </Btn>
                  )}
                </div>
                {!p.drills?.length ? (
                  <p className="text-xs text-zinc-400">Aucune erreur ni grosse erreur de ce côté : rien à retravailler.</p>
                ) : (
                  p.drills.map((d, i) => (
                    <div key={d.ply} className="flex items-center gap-2 text-sm rounded-lg bg-zinc-900 px-2.5 py-2">
                      <BadgeIcon kind={d.kind} size="w-5 h-5 text-[10px]" />
                      <button type="button" className="min-w-0 flex-1 text-left hover:text-white" title="Voir ce coup" onClick={() => p.onSelectPly(d.ply)}>
                        <span className="text-zinc-400">{d.moveNumber === 1 ? "1er" : `${d.moveNumber}e`} coup :</span> <span className="text-red-300 font-semibold">{d.played}</span>
                        <span className="block text-xs text-zinc-500">{d.drop >= 20 ? "position gagnante laissée filer" : `−${String(d.drop).replace(".", ",")} d'évaluation`}</span>
                      </button>
                      {p.onDrill && (
                        <Btn className="!py-1.5 !px-2.5 !text-xs shrink-0" onClick={() => p.onDrill!(i)}>
                          Rejouer
                        </Btn>
                      )}
                    </div>
                  ))
                )}
              </div>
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
