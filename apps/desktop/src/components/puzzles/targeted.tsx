import { Crosshair } from "lucide-react";
import { errorMotif, weakSpots, type ErrorMotif, type WeakSpot } from "@gambitlab/chess-core";
import type { BatchScanResponse, GameReviewResponse } from "@gambitlab/protocol";
import { LAST_SCAN_KEY, loadJson, loadSavedGames } from "../../bridge/storage";
import { allCachedReviews, keyOf } from "../../bridge/reviewCache";

/**
 * Targeted exercises: every mistake of the player (analysed games, Chess.com diagnostic) gets a
 * motif (missed fork, piece left hanging...), and the most frequent ones open the matching
 * puzzle theme.
 */

/** Motifs of one side's mistakes and blunders in one reviewed game */
export function reviewMotifs(review: GameReviewResponse, side: "white" | "black"): ErrorMotif[] {
  const out: ErrorMotif[] = [];
  review.plies.forEach((p, i) => {
    if (p.mover !== side || (p.classification !== "mistake" && p.classification !== "blunder")) return;
    if (!p.bestUci || p.bestUci === p.uci) return;
    // The evaluation before the move had a forced mate for the mover
    const prev = i > 0 ? review.plies[i - 1]!.mateWhite : null;
    const mateSoon = prev !== null && (side === "white" ? prev > 0 : prev < 0);
    out.push(errorMotif(p.fenBefore, p.bestUci, p.uci, mateSoon));
  });
  return out;
}

/** The player's weak spots over every analysed game and the last Chess.com diagnostic */
export function targetedSpots(max = 3): { spots: WeakSpot[]; total: number } {
  const reviews = allCachedReviews();
  const motifs: ErrorMotif[] = [];
  for (const g of loadSavedGames()) {
    if (!g.pgn || !g.playerColor || g.inProgress) continue;
    const r = reviews.get(keyOf(g.pgn));
    if (r) motifs.push(...reviewMotifs(r, g.playerColor));
  }
  const scan = loadJson<BatchScanResponse>(LAST_SCAN_KEY);
  for (const b of scan?.criticalBlunders ?? []) {
    motifs.push(errorMotif(b.fenBefore, b.bestUci, b.playedUci));
  }
  return { spots: weakSpots(motifs, max), total: motifs.length };
}

/** "Tes erreurs viennent surtout de..." with one button per motif */
export function TargetedCard({
  spots,
  onTrain,
  title = "Exercices ciblés",
  intro = "Tes erreurs viennent surtout de :",
}: {
  spots: WeakSpot[];
  onTrain: (theme: string) => void;
  title?: string;
  intro?: string;
}) {
  if (!spots.length) return null;
  return (
    <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-3 space-y-2">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-200">
        <Crosshair className="w-4 h-4" /> {title}
      </p>
      <p className="text-xs text-zinc-400">{intro}</p>
      <div className="grid gap-1.5">
        {spots.map((s) => (
          <button
            key={s.motif}
            type="button"
            onClick={() => onTrain(s.theme)}
            className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-left text-sm hover:border-amber-500/50 transition"
          >
            <span className="text-zinc-100">
              {s.label} <span className="text-zinc-500 tabular-nums">× {s.count}</span>
            </span>
            <span className="text-xs font-bold text-amber-400 shrink-0">S'entraîner</span>
          </button>
        ))}
      </div>
    </div>
  );
}
