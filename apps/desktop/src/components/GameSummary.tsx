import { useState, type ReactNode } from "react";
import { ArrowLeft, Dumbbell, Loader2, RotateCcw, Search } from "lucide-react";
import type { GameReviewResponse, ReviewedPly } from "@gambitlab/protocol";
import type { SavedGameRecord } from "../bridge/storage";
import { BadgeIcon, type BoardTheme } from "./Board2D";
import { playedWhen } from "./GamesScreen";
import { MiniBoard } from "./MiniBoard";
import { EvalGraph } from "./EvalGraph";
import { Btn, Card, SideDot } from "./ui";
import { TargetedCard, reviewMotifs } from "./puzzles/targeted";
import { weakSpots } from "@gambitlab/chess-core";

type Side = "white" | "black";
type Phase = "opening" | "middlegame" | "endgame";
const PHASE: Record<Phase, string> = { opening: "Ouverture", middlegame: "Milieu de partie", endgame: "Finale" };
const RESULT = { win: ["Victoire", "text-emerald-400"], loss: ["Défaite", "text-loss-400"], draw: ["Nulle", "text-zinc-300"] } as const;
const fr = (n: number, digits = 1) => n.toFixed(digits).replace(".", ",");
const pawns = (cp: number) => `${cp >= 0 ? "+" : ""}${fr(cp / 100)}`;

function phaseOf(ply: ReviewedPly): Phase {
  let material = 0;
  for (const c of ply.fenBefore.split(" ")[0]!) material += ({ q: 9, r: 5, b: 3, n: 3 } as Record<string, number>)[c.toLowerCase()] ?? 0;
  if (material <= 26) return "endgame";
  return Math.ceil(ply.ply / 2) <= 10 ? "opening" : "middlegame";
}
/** "1er", "6e" */
const nth = (n: number) => (n === 1 ? "1er" : `${n}e`);
const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
/** Average loss per move (centipawns) → rating, from public amateur and club data (rough) */
const LEVEL_TABLE: Array<[number, number]> = [
  [10, 2700], [20, 2350], [30, 2050], [40, 1800], [50, 1600], [65, 1350], [80, 1150], [100, 950], [130, 750], [180, 550], [250, 400],
];
const eloOfLoss = (acpl: number) => {
  if (acpl <= LEVEL_TABLE[0]![0]) return LEVEL_TABLE[0]![1];
  for (let k = 1; k < LEVEL_TABLE.length; k++) {
    const [a, ea] = LEVEL_TABLE[k - 1]!;
    const [b, eb] = LEVEL_TABLE[k]!;
    if (acpl <= b) return ea + ((eb - ea) * (acpl - a)) / (b - a);
  }
  return LEVEL_TABLE[LEVEL_TABLE.length - 1]![1];
};

/**
 * Level the moves were worth: average loss per move, only while the game was still open (less
 * than 5 pawns either way: once it is decided, every move "costs" nothing and would flatter the
 * player), opening theory left out, one blunder counted at most 6 pawns. An estimate, as a range.
 */
export function playedLevel(plies: ReviewedPly[], me: Side): { low: number; high: number; mid: number } | null {
  const sign = me === "white" ? 1 : -1;
  const clamp = (cp: number) => Math.max(-1000, Math.min(1000, cp));
  const losses: number[] = [];
  plies.forEach((p, i) => {
    if (p.mover !== me || p.classification === "book") return;
    const raw = i === 0 ? 20 : plies[i - 1]!.evalCpWhite;
    if (Math.abs(raw) >= 500) return;
    losses.push(Math.min(600, Math.max(0, clamp(raw) * sign - clamp(p.evalCpWhite) * sign)));
  });
  // Few moves before the game was decided: still shown, with a wider range
  if (losses.length < 6) return null;
  const acpl = losses.reduce((a, b) => a + b, 0) / losses.length;
  // Few measured moves (the game was decided early): pulled toward an average club level, so a
  // handful of easy moves never reads as a master's game (a 800 bot was shown at 2450)
  const n = losses.length;
  const raw = eloOfLoss(acpl);
  const mid = Math.round((1200 + ((raw - 1200) * n) / (n + 4)) / 50) * 50;
  const spread = n < 10 ? 300 : n < 20 ? 200 : 150;
  return { low: Math.max(400, mid - spread), high: mid + spread, mid };
}
const elo = (n: number) => n.toLocaleString("fr-FR");

const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

function Kpi({ label, value, sub, tone = "text-white" }: { label: string; value: ReactNode; sub?: ReactNode; tone?: string }) {
  return (
    <Card className="!p-4 space-y-1">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{label}</p>
      <p className={`text-2xl font-black ${tone}`}>{value}</p>
      {sub && <p className="text-xs text-zinc-400">{sub}</p>}
    </Card>
  );
}

export interface SummaryDrill {
  ply: number;
  kind: string;
  moveNumber: number;
  /** In words: "Le pion g2 avance en g3" */
  played: string;
  best: string;
  drop: number;
  fen: string;
  playedUci: string;
  bestUci: string;
  phase: Phase;
  /** Player's chances of winning before and after the move, in % */
  before: number;
  after: number;
  themes: string[];
}

/**
 * One past game, read like the diagnostic: who played better, where it turned, what to take
 * from it, and the player's mistakes ready to replay.
 */
export function GameSummary({
  review,
  loading,
  error,
  record,
  me,
  drills,
  san,
  boardTheme,
  onBack,
  onOpenPly,
  onDrill,
  usualElo,
  avatars,
  onTrain,
  opening,
  finalFen,
  onRetry,
}: {
  review: GameReviewResponse | null;
  loading: boolean;
  error: string | null;
  record: SavedGameRecord | null;
  /** The player's side (bottom of the board) */
  me: Side;
  drills: SummaryDrill[];
  san: (s: string) => string;
  boardTheme: BoardTheme;
  onBack: () => void;
  /** Opens the move-by-move review at this ply (0 = start) */
  onOpenPly: (ply: number) => void;
  onDrill: (index: number) => void;
  /** The player's usual rating (Chess.com), to compare the level played */
  usualElo?: { value: number; label: string } | null;
  /** The two faces of the game, shown by the title */
  avatars?: { me: ReactNode; opp: ReactNode };
  /** Targeted exercises: opens the puzzles of this theme */
  onTrain?: (theme: string) => void;
  /** The game next to the course of its opening, when there is one */
  opening?: ReactNode;
  /** Shown while the review is missing: the end of the game */
  finalFen?: string;
  onRetry?: () => void;
}) {
  /** Exercises whose answer the player chose to see */
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const header = (
    <div className="flex flex-wrap items-center gap-3">
      {/* On a phone, the top bar has its own */}
      <Btn kind="ghost" className="hidden sm:flex" onClick={onBack}>
        <ArrowLeft className="w-4 h-4" /> Retour
      </Btn>
      {avatars && (
        <div className="flex items-center -space-x-2 shrink-0">
          {avatars.me}
          {avatars.opp}
        </div>
      )}
      <div className="min-w-0">
        <h1 className="font-display text-xl sm:text-2xl leading-tight text-white text-balance">
          {record ? `${record.whiteName} contre ${record.blackName}` : review ? `${review.headers.white} contre ${review.headers.black}` : "Partie"}
        </h1>
        {record && (
          <p className="text-sm text-zinc-400">
            {playedWhen(record)}
            {record.playerResult && (
              <span className={`ml-2 font-semibold ${RESULT[record.playerResult][1]}`}>{RESULT[record.playerResult][0]}</span>
            )}
            <span className="ml-2">{record.resultLabel}</span>
          </p>
        )}
      </div>
      <Btn kind={review ? "ivory" : "secondary"} className="w-full sm:w-auto sm:ml-auto h-11" onClick={() => onOpenPly(0)}>
        <Search className="w-4 h-4" /> Revoir coup par coup
      </Btn>
    </div>
  );

  if (!review) {
    return (
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 space-y-6">
        {header}
        <Card className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 sm:!p-7">
          {finalFen && (
            <span className="w-44 shrink-0">
              <MiniBoard fen={finalFen} theme={boardTheme} flipped={me === "black"} />
            </span>
          )}
          {error ? (
            <div role="alert" className="space-y-3 text-center sm:text-left">
              <p className="font-semibold text-lg text-white">Le bilan n'est pas arrivé</p>
              <p className="max-w-md text-sm text-zinc-300">{error}</p>
              {onRetry && (
                <Btn kind="primary" className="mx-auto sm:mx-0" onClick={onRetry}>
                  <RotateCcw className="w-4 h-4" /> Réessayer
                </Btn>
              )}
            </div>
          ) : (
            <p role="status" className="text-zinc-200 flex items-center gap-2.5">
              <Loader2 className="w-5 h-5 shrink-0 animate-spin" />
              {loading ? "Stockfish analyse chaque coup. Quelques secondes." : "Ouverture du bilan…"}
            </p>
          )}
        </Card>
        {opening}
      </div>
    );
  }

  const opp: Side = me === "white" ? "black" : "white";
  const mine = review.plies.filter((p) => p.mover === me);
  const mySum = me === "white" ? review.whiteSummary : review.blackSummary;
  const oppSum = me === "white" ? review.blackSummary : review.whiteSummary;
  const sign = me === "white" ? 1 : -1;
  const myWin = (p: ReviewedPly) => (me === "white" ? p.winPercentWhite : 100 - p.winPercentWhite);

  // Phases, from the player's own moves
  const phases = (Object.keys(PHASE) as Phase[]).map((ph) => {
    const list = mine.filter((p) => phaseOf(p) === ph);
    return {
      ph,
      moves: list.length,
      accuracy: mean(list.map((p) => p.accuracy)),
      errors: list.filter((p) => p.classification === "mistake" || p.classification === "blunder" || p.classification === "missed_win").length,
    };
  });

  // Turning points: the moves that changed the player's chances the most, either way
  const swings = review.plies
    .map((p, i) => {
      const before = i === 0 ? 50 : myWin(review.plies[i - 1]!);
      return { p, before, after: myWin(p), delta: myWin(p) - before };
    })
    .filter((s) => Math.abs(s.delta) >= 15)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
    .slice(0, 4)
    .sort((a, b) => a.p.ply - b.p.ply);

  // What to take from this game: only from the numbers above
  const advice: string[] = [];
  const best = Math.max(...review.plies.map(myWin), 50);
  const worst = Math.min(...review.plies.map(myWin), 50);
  const result = record?.playerResult;
  const openingEnd = review.plies[Math.min(19, review.plies.length - 1)];
  if (openingEnd && review.plies.length >= 20) {
    const cp = openingEnd.evalCpWhite * sign;
    advice.push(
      cp >= 50
        ? `Bonne ouverture${review.opening ? ` (${review.opening.name})` : ""} : tu en sors à ${pawns(cp)} après 10 coups.`
        : cp <= -50
          ? `Ouverture difficile${review.opening ? ` (${review.opening.name})` : ""} : ${pawns(cp)} après 10 coups. Revois les premiers coups de cette ligne.`
          : `Ouverture équilibrée${review.opening ? ` (${review.opening.name})` : ""} : ${pawns(cp)} après 10 coups.`,
    );
  }
  const weak = phases.filter((p) => p.moves >= 4).sort((a, b) => b.errors - a.errors || a.accuracy - b.accuracy)[0];
  if (weak && weak.errors > 0) {
    advice.push(`Tes erreurs sont surtout en ${PHASE[weak.ph].toLowerCase()} : ${weak.errors} sur ${weak.moves} coups, précision ${fr(weak.accuracy)} %.`);
  }
  if (best >= 85 && result && result !== "win") {
    const at = review.plies.find((p) => myWin(p) === best)!;
    advice.push(`Au ${nth(Math.ceil(at.ply / 2))} coup, tu avais ${Math.round(best)} % de chances de gagner, mais la partie t'a échappé ensuite.`);
  }
  if (worst <= 15 && result === "win") advice.push(`Belle remontée : tu étais à ${Math.round(worst)} % de chances, et tu as gagné.`);
  const biggest = drills.slice().sort((a, b) => b.drop - a.drop)[0];
  if (biggest) {
    advice.push(
      `Ta plus grosse erreur, au ${nth(biggest.moveNumber)} coup : ${lower(biggest.played)}. Tes chances sont passées de ${biggest.before} % à ${biggest.after} %. Retrouve le bon coup dans les exercices plus bas.`,
    );
  }
  if (mySum.accuracy - oppSum.accuracy >= 8) advice.push(`Tu as mieux joué que ton adversaire : ${fr(mySum.accuracy)} % contre ${fr(oppSum.accuracy)} %.`);
  else if (oppSum.accuracy - mySum.accuracy >= 8) advice.push(`Ton adversaire a été plus précis : ${fr(oppSum.accuracy)} % contre ${fr(mySum.accuracy)} % pour toi.`);
  if (!drills.length) advice.push("Aucune erreur ni grosse erreur de ta part : partie propre.");

  // Level played, compared to the usual one
  const level = playedLevel(review.plies, me);
  const diff = level && usualElo ? level.mid - usualElo.value : null;

  // Best moments: the player's strongest decisions, each with a factual reason
  const moments = mine
    .map((p) => {
      const i = review.plies.indexOf(p);
      const prev = review.plies[i - 1];
      const before = i === 0 ? 50 : myWin(review.plies[i - 1]!);
      const beforeOpp = i >= 2 ? myWin(review.plies[i - 2]!) : 50;
      const top = p.classification === "brilliant" || p.classification === "great" || p.classification === "best";
      if (!top) return null;
      let score = p.classification === "brilliant" ? 100 : p.classification === "great" ? 80 : 0;
      const why: string[] = [];
      if (p.san.includes("#")) {
        score += 90;
        why.push("Échec et mat : tu as fini la partie.");
      }
      if (p.classification === "brilliant") why.push("Coup brillant : très difficile à trouver, et le meilleur.");
      else if (p.classification === "great") why.push("Excellent coup : le seul qui gardait l'avantage.");
      if (prev && prev.mover !== me && (prev.classification === "mistake" || prev.classification === "blunder")) {
        const gain = Math.round(before - beforeOpp);
        score += 50 + Math.max(0, gain);
        why.push(`Tu as puni l'erreur de l'adversaire${gain >= 10 ? ` : tes chances sont passées de ${Math.round(beforeOpp)} % à ${Math.round(myWin(p))} %` : ""}.`);
      }
      if (before <= 40 && myWin(p) >= before - 2) {
        score += 30;
        why.push(`Meilleur coup trouvé dans une position difficile (${Math.round(before)} % de chances).`);
      }
      if (!why.length && p.san.includes("+") && myWin(p) >= 90) {
        score += 20;
        why.push("Échec avec le meilleur coup : tu as gardé l'initiative jusqu'au bout.");
      }
      return score > 0 && why.length ? { p, score, why } : null;
    })
    .filter((m): m is NonNullable<typeof m> => m !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .sort((a, b) => a.p.ply - b.p.ply);

  return (
    <div className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 space-y-8">
      {header}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi
          label="Niveau joué (estimé)"
          value={level ? <>≈ {elo(level.mid)}</> : "—"}
          tone={diff == null ? "text-white" : diff >= 150 ? "text-emerald-300" : diff <= -150 ? "text-red-300" : "text-white"}
          sub={
            <>
              {level ? (
                diff != null && usualElo ? (
                  <>
                    {Math.abs(diff) < 150 ? "À ton niveau habituel" : diff > 0 ? `${elo(diff)} au-dessus de ton niveau` : `${elo(-diff)} en dessous de ton niveau`} ({usualElo.label} {elo(usualElo.value)})
                  </>
                ) : (
                  <>Entre {elo(level.low)} et {elo(level.high)}</>
                )
              ) : (
                "Partie décidée trop tôt pour estimer"
              )}
              <span className="block text-[11px] text-zinc-500">
                Précision {fr(mySum.accuracy, 0)} % · adversaire {fr(oppSum.accuracy, 0)} %
              </span>
            </>
          }
        />
        <Kpi label="Meilleurs coups" value={mySum.best} sub={`sur ${mine.length} coups joués`} tone="text-emerald-300" />
        <Kpi label="Erreurs" value={mySum.mistake + mySum.inaccuracy} sub={`dont ${mySum.inaccuracy} imprécision${mySum.inaccuracy > 1 ? "s" : ""}`} tone="text-orange-300" />
        <Kpi label="Grosses erreurs" value={mySum.blunder} sub={`Adversaire : ${oppSum.blunder}`} tone="text-red-300" />
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-2xl text-white">Ce qu'il faut en retenir</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {advice.map((a) => (
            <div key={a} className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-zinc-100">
              {a}
            </div>
          ))}
        </div>
      </section>

      {opening}

      <section className="space-y-3">
        <div>
          <h2 className="font-display text-2xl text-white">Le fil de la partie</h2>
          <p className="text-sm text-zinc-400">Les chances de gain des Blancs, coup après coup. Clique un moment pour le revoir.</p>
        </div>
        <Card className="!p-4">
          <EvalGraph plies={review.plies} currentPly={-1} onSelectPly={onOpenPly} />
        </Card>
        {swings.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-3">
            {swings.map(({ p, before, after, delta }) => (
              <button
                key={p.ply}
                type="button"
                onClick={() => onOpenPly(p.ply)}
                className={`text-left rounded-2xl border p-3.5 flex items-center gap-3 transition hover:bg-white/5 ${delta < 0 ? "border-red-500/40" : "border-emerald-500/40"}`}
              >
                <BadgeIcon kind={p.classification} />
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-400">
                    {nth(Math.ceil(p.ply / 2))} coup · {p.mover === me ? "toi" : "ton adversaire"}
                  </span>
                  <span className="block text-sm text-white">{p.playedText}</span>
                  <span className={`block text-xs ${delta < 0 ? "text-red-300" : "text-emerald-300"}`}>
                    Tes chances : {Math.round(before)} % → {Math.round(after)} %
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl text-white">Par phase de jeu</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {phases.map((p) => (
            <Card
              key={p.ph}
              // Each phase in the colour of its accuracy, not only the weakest one
              className={`!p-4 space-y-1 ${
                p.moves === 0 ? "" : p.accuracy >= 90 ? "!border-emerald-500/50" : p.accuracy >= 75 ? "!border-orange-400/50" : "!border-red-500/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-white">{PHASE[p.ph]}</p>
                {weak?.ph === p.ph && p.errors > 0 && (
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-red-500/15 text-red-300">Ta phase la plus faible</span>
                )}
              </div>
              {p.moves === 0 ? (
                <p className="text-sm text-zinc-500">Pas de coup dans cette phase.</p>
              ) : (
                <>
                  <p className={`text-2xl font-black ${p.accuracy >= 90 ? "text-emerald-300" : p.accuracy >= 75 ? "text-orange-300" : "text-red-300"}`}>{fr(p.accuracy)} %</p>
                  <p className="text-xs text-zinc-400">
                    {p.moves} coups · {p.errors} erreur{p.errors > 1 ? "s" : ""}
                  </p>
                </>
              )}
            </Card>
          ))}
        </div>
      </section>

      {moments.length > 0 && (
        <section className="space-y-3">
          <div>
            <h2 className="font-display text-2xl text-white">Tes meilleurs moments</h2>
            <p className="text-sm text-zinc-400">Les coups dont tu peux être fier, et pourquoi.</p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {moments.map(({ p, why }) => (
              <Card key={p.ply} className="!p-0 overflow-hidden flex flex-col">
                <button type="button" title="Voir dans la partie" onClick={() => onOpenPly(p.ply)} className="relative block w-full">
                  <MiniBoard fen={p.fenBefore} theme={boardTheme} flipped={me === "black"} arrows={[{ uci: p.uci, color: "#4FA884" }]} />
                  <span className="absolute top-2 left-2 z-10 flex items-center gap-1.5 rounded-full bg-zinc-950/85 pl-1 pr-2.5 py-1 text-xs text-white">
                    <BadgeIcon kind={p.classification} size="w-5 h-5 text-[10px]" /> {nth(Math.ceil(p.ply / 2))} coup
                  </span>
                </button>
                <div className="p-3.5 space-y-1.5">
                  <p className="text-sm text-white">{p.playedText || san(p.san)}</p>
                  {why.map((w) => (
                    <p key={w} className="text-xs text-emerald-200/90">
                      {w}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl text-white">Retravaille tes erreurs</h2>
            <p className="text-sm text-zinc-400">
              Rejoue chaque position où tu t'es trompé, avec les <SideDot side={me} /> {me === "white" ? "Blancs" : "Noirs"}.
            </p>
          </div>
          {drills.length > 0 && (
            <Btn kind="primary" onClick={() => onDrill(0)}>
              <Dumbbell className="w-4 h-4" /> Tout rejouer ({drills.length})
            </Btn>
          )}
        </div>
        {review && onTrain && (
          <TargetedCard
            spots={weakSpots(reviewMotifs(review, me), 3)}
            onTrain={onTrain}
            intro="Dans cette partie, tes erreurs viennent de :"
          />
        )}
        {drills.length === 0 ? (
          <Card className="!p-4 text-sm text-zinc-400">Rien à retravailler dans cette partie.</Card>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {drills.map((d, i) => (
              <Card key={d.ply} className="!p-0 overflow-hidden flex flex-col">
                <button type="button" title="Rejouer cette position" onClick={() => onDrill(i)} className="relative block w-full">
                  <MiniBoard
                    fen={d.fen}
                    theme={boardTheme}
                    flipped={me === "black"}
                    // The best move only once asked for: it is the answer of the exercise
                    arrows={[{ uci: d.playedUci, color: "#EE8A3A" }, ...(revealed.has(d.ply) ? [{ uci: d.bestUci, color: "#4FA884" }] : [])]}
                  />
                  <span className="absolute top-2 left-2 z-10 flex items-center gap-1.5 rounded-full bg-zinc-950/85 pl-1 pr-2.5 py-1 text-xs text-white">
                    <BadgeIcon kind={d.kind} size="w-5 h-5 text-[10px]" /> {nth(d.moveNumber)} coup · {PHASE[d.phase].toLowerCase()}
                  </span>
                </button>
                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col">
                  {d.themes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {d.themes.map((t) => (
                        <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-red-500/15 text-red-200">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-sm">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5 align-middle" />
                    <span className="text-zinc-400">Tu as joué : </span>
                    <span className="text-white">{lower(d.played)}</span>
                  </p>
                  {revealed.has(d.ply) ? (
                    <p className="text-sm">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5 align-middle" />
                      <span className="text-zinc-400">Il fallait : </span>
                      <span className="text-white">{lower(d.best)}</span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealed((r) => new Set(r).add(d.ply))}
                      className="text-left text-xs text-zinc-500 hover:text-zinc-200 underline underline-offset-4"
                    >
                      Voir la réponse (essaie d'abord de la trouver avec « Rejouer »)
                    </button>
                  )}
                  {/* Chances before and after, as a bar: the size of the mistake at a glance */}
                  <div className="space-y-1">
                    <div className="h-2 rounded-full bg-zinc-800 relative overflow-hidden">
                      <span className="absolute inset-y-0 left-0 bg-red-500/70" style={{ width: `${d.before}%` }} />
                      <span className="absolute inset-y-0 left-0 bg-emerald-500" style={{ width: `${Math.min(d.before, d.after)}%` }} />
                    </div>
                    <p className="text-xs text-zinc-400">
                      Tes chances de gagner : <strong className="text-white">{d.before} %</strong> → <strong className="text-red-300">{d.after} %</strong>
                    </p>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                    <Btn kind="ghost" className="!py-2 !text-xs" onClick={() => onOpenPly(d.ply)}>
                      Voir dans la partie
                    </Btn>
                    <Btn kind="primary" className="!py-2 !text-xs" onClick={() => onDrill(i)}>
                      <Dumbbell className="w-3.5 h-3.5" /> Rejouer
                    </Btn>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

