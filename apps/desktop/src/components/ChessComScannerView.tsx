import { useEffect, useState, type ReactNode } from "react";
import { ExternalLink, Loader2, Pencil, Radar, Search, Swords } from "lucide-react";
import type {
  BatchScanResponse,
  ChessComProfileResponse,
  CriticalBlunderPuzzle,
  ScanGame,
  ScanPhase,
  ScanSplit,
} from "@gambitlab/protocol";
import { describeMove, frenchSan } from "@gambitlab/chess-core";
import { fetchChessComProfile, runChessComBatchScan } from "../bridge/engine";
import { LAST_SCAN_KEY, loadJson, saveJson } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { MiniBoard } from "./MiniBoard";
import { costOf, playedTextOf, playedUciOf } from "../bridge/puzzle";
import { Btn, Card, ChessKnight, INPUT, SideDot } from "./ui";

export interface ChessComScannerViewProps {
  serverUrl: string;
  /** Chess.com account linked in the profile: analysed without asking */
  initialUsername?: string;
  /** With the player's colour, so the board faces them */
  onOpenGameReview: (pgn: string, color?: "white" | "black") => void;
  /** One position, and all of them so the exercises follow each other */
  onPracticeBlunder: (puzzle: CriticalBlunderPuzzle, all: CriticalBlunderPuzzle[]) => void;
  boardTheme: BoardTheme;
}

const COUNTS = [10, 20, 50] as const;
const PHASE = { opening: "Ouverture", middlegame: "Milieu de partie", endgame: "Finale" } as const;
const RESULT = {
  win: { label: "Victoire", bar: "bg-emerald-500", text: "text-emerald-400" },
  draw: { label: "Nulle", bar: "bg-zinc-400", text: "text-zinc-300" },
  loss: { label: "Défaite", bar: "bg-red-500", text: "text-red-400" },
} as const;
const END: Record<string, string> = {
  checkmated: "mat",
  timeout: "au temps",
  resigned: "abandon",
  abandoned: "partie quittée",
  agreed: "nulle acceptée",
  repetition: "répétition",
  stalemate: "pat",
  insufficient: "matériel insuffisant",
  timevsinsufficient: "temps contre matériel insuffisant",
  "50move": "règle des 50 coups",
};
const pawns = (cp: number) => `${cp >= 0 ? "+" : ""}${(cp / 100).toFixed(1).replace(".", ",")}`;
const pct = (n: number) => `${String(n).replace(".", ",")} %`;
const num = (n: number) => String(n).replace(".", ",");
const date = (s: number) => new Date(s * 1000).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

function Section({ id, title, hint, children }: { id?: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section id={id} className="space-y-3 scroll-mt-20">
      <div>
        <h2 className="font-display text-2xl text-white">{title}</h2>
        {hint && <p className="text-sm text-zinc-400">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Kpi({ label, value, sub, tone = "text-white" }: { label: string; value: ReactNode; sub?: ReactNode; tone?: string }) {
  return (
    <Card className="!p-4 space-y-1">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{label}</p>
      <p className={`text-3xl font-black ${tone}`}>{value}</p>
      {sub && <p className="text-xs text-zinc-400">{sub}</p>}
    </Card>
  );
}

/** Share of points, as a bar: easy to compare rows. */
function ScoreBar({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-2 w-full">
      <span className="h-2 flex-1 rounded-full bg-zinc-800 overflow-hidden">
        <span className={`block h-full rounded-full ${value >= 55 ? "bg-emerald-500" : value >= 45 ? "bg-zinc-400" : "bg-red-500"}`} style={{ width: `${value}%` }} />
      </span>
      <span className="w-12 text-right tabular-nums">{value} %</span>
    </span>
  );
}

function SplitTable({ rows }: { rows: [ReactNode, ScanSplit][] }) {
  return (
    <div className="space-y-2">
      {rows.map(([label, s], i) => (
        <div key={i} className="grid grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1.4fr)_4.5rem] items-center gap-3 text-sm">
          <span className="text-zinc-200 truncate inline-flex items-center gap-2">{label}</span>
          <span className="text-zinc-400 tabular-nums">{s.games} partie{s.games > 1 ? "s" : ""}</span>
          <ScoreBar value={s.scorePct} />
          <span className="text-zinc-400 tabular-nums text-right">{pct(s.accuracy)}</span>
        </div>
      ))}
      <p className="text-xs text-zinc-500">Points marqués (victoire 1, nulle ½) et précision moyenne.</p>
    </div>
  );
}

function PhaseCard({ name, p, worst }: { name: string; p: ScanPhase; worst: boolean }) {
  return (
    <Card className={`!p-4 space-y-2 ${worst ? "!border-red-500/50" : ""}`}>
      <div className="flex items-center justify-between">
        <p className="font-bold text-white">{name}</p>
        {worst && <span className="text-xs px-2 py-0.5 rounded-md bg-red-500/15 text-red-300">Point faible</span>}
      </div>
      {p.moves === 0 ? (
        <p className="text-sm text-zinc-500">Pas assez de coups joués dans cette phase.</p>
      ) : (
        <>
          <p className="text-3xl font-black text-white">{pct(p.accuracy)}</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p>
              <span className="block text-zinc-500 text-xs">Grosses erreurs</span>
              <span className="text-red-300 font-semibold">{num(p.blundersPerGame)}</span> <span className="text-zinc-500">/ partie</span>
            </p>
            <p>
              <span className="block text-zinc-500 text-xs">Erreurs</span>
              <span className="text-orange-300 font-semibold">{num(p.mistakesPerGame)}</span> <span className="text-zinc-500">/ partie</span>
            </p>
          </div>
          <p className="text-xs text-zinc-500">{p.moves} coups analysés</p>
        </>
      )}
    </Card>
  );
}

/** One bar per game, oldest first: height = accuracy, colour = result. A click opens the game. */
function AccuracyChart({ games, onOpen }: { games: ScanGame[]; onOpen: (g: ScanGame) => void }) {
  return (
    <Card className="!p-4 space-y-3">
      <div className="flex items-end gap-1 h-40">
        {games.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onOpen(g)}
            title={`${date(g.endTime)} · ${RESULT[g.result].label} contre ${g.opponent} (${g.opponentRating}) · précision ${num(g.accuracy)} % · ${g.counts.blunder} grosse(s) erreur(s)`}
            className="flex-1 min-w-[6px] h-full flex flex-col justify-end group"
          >
            <span className={`block w-full rounded-t ${RESULT[g.result].bar} opacity-80 group-hover:opacity-100 transition`} style={{ height: `${Math.max(4, g.accuracy)}%` }} />
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
        {(["win", "draw", "loss"] as const).map((r) => (
          <span key={r} className="inline-flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${RESULT[r].bar}`} /> {RESULT[r].label}
          </span>
        ))}
        <span className="ml-auto">De la plus ancienne à la plus récente · clique une barre pour voir le bilan</span>
      </div>
    </Card>
  );
}

/**
 * The player's diagnostic: their recent Chess.com games analysed by Stockfish, with only figures
 * that can be checked, the priorities that follow from them, and the positions to replay.
 */
export function ChessComScannerView({ serverUrl, initialUsername = "", onOpenGameReview, onPracticeBlunder, boardTheme }: ChessComScannerViewProps) {
  const stored = loadJson<BatchScanResponse>(LAST_SCAN_KEY);
  const [report, setReport] = useState<BatchScanResponse | null>(stored?.version === 2 ? stored : null);
  const [username, setUsername] = useState(initialUsername || report?.username || "");
  const [editing, setEditing] = useState(!initialUsername && !report);
  const [draft, setDraft] = useState(username);
  const [profile, setProfile] = useState<ChessComProfileResponse | null>(null);
  const [count, setCount] = useState<(typeof COUNTS)[number]>(20);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Known player: show them right away, no need to type the name again
  useEffect(() => {
    if (!username) return;
    let stop = false;
    fetchChessComProfile(serverUrl, username, 5).then(
      (p) => !stop && setProfile(p),
      (err) => !stop && setError(err instanceof Error ? err.message : String(err)),
    );
    return () => {
      stop = true;
    };
  }, [serverUrl, username]);

  const run = async () => {
    if (!username) return;
    setScanning(true);
    setError(null);
    try {
      const r = await runChessComBatchScan(serverUrl, username, count);
      setReport(r);
      saveJson(LAST_SCAN_KEY, r);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Le diagnostic a échoué.");
    } finally {
      setScanning(false);
    }
  };

  const shown = report && report.username.toLowerCase() === username.toLowerCase() ? report : null;
  const worstPhase = shown
    ? (Object.keys(shown.phases) as (keyof typeof PHASE)[])
        .filter((p) => shown.phases[p].moves >= 10)
        .sort((a, b) => shown.phases[b].blundersPerGame - shown.phases[a].blundersPerGame)[0]
    : undefined;
  const openGame = (g: ScanGame) => onOpenGameReview(g.pgn, g.color);

  return (
    <div className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 space-y-8">
      {/* Who, and the button */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="" className="w-14 h-14 rounded-xl object-cover border border-white/15" />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-zinc-800 flex items-center justify-center">
                <Radar className="w-7 h-7 text-emerald-400" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Diagnostic de tes parties Chess.com</p>
              {username && !editing ? (
                <p className="flex items-center gap-2 min-w-0">
                  {profile?.title && <span className="px-1.5 py-0.5 rounded bg-amber-500 text-zinc-950 font-black text-[11px]">{profile.title}</span>}
                  <span className="text-xl font-extrabold text-white truncate">{profile?.username ?? username}</span>
                  <button type="button" title="Analyser un autre joueur" className="p-1 rounded text-zinc-500 hover:text-white" onClick={() => (setDraft(username), setEditing(true))}>
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </p>
              ) : (
                <p className="text-sm text-zinc-300">Entre un pseudo Chess.com : le tien, ou celui de ton prochain adversaire.</p>
              )}
              {profile && !editing && (
                <p className="text-xs text-zinc-400 flex flex-wrap gap-x-3">
                  {profile.ratings.bullet && <span>Bullet {profile.ratings.bullet}</span>}
                  {profile.ratings.blitz && <span>Blitz {profile.ratings.blitz}</span>}
                  {profile.ratings.rapid && <span>Rapide {profile.ratings.rapid}</span>}
                </p>
              )}
            </div>
          </div>
          {username && !editing && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex gap-1 rounded-xl bg-zinc-950 p-1" role="group" aria-label="Nombre de parties">
                {COUNTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={count === n}
                    onClick={() => setCount(n)}
                    className={`px-3 py-1.5 rounded-lg text-sm ${count === n ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400"}`}
                  >
                    {n} parties
                  </button>
                ))}
              </div>
              <Btn kind="primary" disabled={scanning} onClick={() => void run()}>
                {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Radar className="w-4 h-4" />}
                {scanning ? `Analyse de ${count} parties...` : shown ? "Refaire le diagnostic" : "Lancer le diagnostic"}
              </Btn>
            </div>
          )}
        </div>
        {editing && (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              setUsername(draft.trim());
              setProfile(null);
              setEditing(false);
            }}
          >
            <label className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input autoFocus className={`${INPUT} !pl-9`} placeholder="Pseudo Chess.com" value={draft} onChange={(e) => setDraft(e.target.value)} />
            </label>
            <Btn kind="primary" onClick={() => draft.trim() && (setUsername(draft.trim()), setProfile(null), setEditing(false))}>
              Valider
            </Btn>
            {username && (
              <Btn kind="ghost" onClick={() => setEditing(false)}>
                Annuler
              </Btn>
            )}
          </form>
        )}
        {shown && !scanning && (
          <p className="text-xs text-zinc-500">
            Dernier diagnostic le {new Date(shown.analyzedAt).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })}, sur{" "}
            {shown.gamesAnalyzed} parties{shown.gamesSkipped ? ` (${shown.gamesSkipped} mise${shown.gamesSkipped > 1 ? "s" : ""} de côté : trop courte${shown.gamesSkipped > 1 ? "s" : ""} ou position trop inhabituelle pour Stockfish)` : ""}. Chaque position est analysée par Stockfish.
          </p>
        )}
        {error && <p className="text-sm text-red-300">{error}</p>}
      </Card>

      {!shown && !scanning && username && (
        <p className="text-center text-zinc-400">Lance le diagnostic : en quelques secondes, tes points forts et ce qui te coûte des parties.</p>
      )}

      {shown && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <Kpi
              label="Résultats"
              value={pct(shown.summary.scorePct)}
              sub={
                <span>
                  <span className="text-emerald-400">{shown.summary.wins} V</span> · {shown.summary.draws} N ·{" "}
                  <span className="text-red-400">{shown.summary.losses} D</span>
                </span>
              }
            />
            <Kpi label="Précision moyenne" value={pct(shown.summary.accuracy)} sub="Calcul de Lichess" />
            <Kpi label="Grosses erreurs" value={num(shown.summary.blundersPerGame)} sub="par partie" tone="text-red-300" />
            <Kpi label="Erreurs" value={num(shown.summary.mistakesPerGame)} sub="par partie" tone="text-orange-300" />
            <Kpi label="Défaites au temps" value={shown.time.timeLosses} sub={`sur ${shown.summary.losses} défaite${shown.summary.losses > 1 ? "s" : ""}`} />
          </div>

          {shown.priorities.length > 0 && (
            <Section title="À travailler en priorité" hint="Tiré uniquement des chiffres ci-dessous, du plus important au moins important.">
              <div className="grid md:grid-cols-3 gap-3">
                {shown.priorities.map((p, i) => (
                  <a key={p.title} href={`#diag-${p.section}`} className="rounded-2xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 p-4 space-y-1.5 transition block">
                    <p className="text-xs font-bold text-amber-400">Priorité {i + 1}</p>
                    <p className="font-bold text-white">{p.title}</p>
                    <p className="text-sm text-zinc-300">{p.detail}</p>
                  </a>
                ))}
              </div>
            </Section>
          )}

          <Section title="Partie par partie" hint="Ta précision dans chaque partie analysée.">
            <AccuracyChart games={shown.games} onOpen={openGame} />
          </Section>

          <Section id="diag-phases" title="Par phase de jeu" hint="Ouverture : les 10 premiers coups. Finale : quand il reste peu de pièces.">
            <div className="grid sm:grid-cols-3 gap-3">
              {(Object.keys(PHASE) as (keyof typeof PHASE)[]).map((p) => (
                <PhaseCard key={p} name={PHASE[p]} p={shown.phases[p]} worst={p === worstPhase && shown.phases[p].blundersPerGame >= 0.3} />
              ))}
            </div>
          </Section>

          <div id="diag-colors" className="grid lg:grid-cols-2 gap-6 scroll-mt-20">
            <Section title="Avec les Blancs, avec les Noirs">
              <Card className="!p-4">
                <SplitTable
                  rows={[
                    [<><SideDot side="white" /> Blancs</>, shown.byColor.white],
                    [<><SideDot side="black" /> Noirs</>, shown.byColor.black],
                  ]}
                />
              </Card>
            </Section>
            <Section title="Par cadence">
              <Card className="!p-4">
                <SplitTable rows={Object.entries(shown.byTimeClass).map(([k, v]) => [k, v] as [ReactNode, ScanSplit])} />
              </Card>
            </Section>
          </div>

          <Section id="diag-openings" title="Tes ouvertures" hint="Évaluation de Stockfish après ton 10e coup : au-dessus de 0, tu sors de l'ouverture avec l'avantage.">
            <Card className="!p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs text-zinc-500 text-left">
                  <tr className="border-b border-white/10">
                    <th className="p-3 font-medium">Ouverture</th>
                    <th className="p-3 font-medium">Parties</th>
                    <th className="p-3 font-medium w-1/3">Points</th>
                    <th className="p-3 font-medium text-right">Après 10 coups</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.openings.map((o) => (
                    <tr key={`${o.color}${o.name}`} className="border-b border-white/5 last:border-0">
                      <td className="p-3 text-zinc-200">
                        <span className="inline-flex items-center gap-2">
                          <SideDot side={o.color} /> {o.name}
                        </span>
                      </td>
                      <td className="p-3 text-zinc-400 tabular-nums">{o.games}</td>
                      <td className="p-3">
                        <ScoreBar value={o.scorePct} />
                      </td>
                      <td className={`p-3 text-right tabular-nums font-semibold ${o.avgEvalCp >= 50 ? "text-emerald-400" : o.avgEvalCp <= -50 ? "text-red-400" : "text-zinc-300"}`}>
                        {pawns(o.avgEvalCp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </Section>

          <div className="grid lg:grid-cols-2 gap-6">
            <Section id="diag-conversion" title="Transformer l'avantage">
              <Card className="!p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-3xl font-black text-red-300">{shown.conversion.missedWins}</p>
                    <p className="text-sm text-zinc-400">parties gagnantes non gagnées</p>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-emerald-300">{shown.conversion.comebacks}</p>
                    <p className="text-sm text-zinc-400">parties perdues retournées</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-500">Gagnante : 85 % de chances de gain ou plus selon Stockfish. Perdue : 15 % ou moins.</p>
                {shown.games.filter((g) => g.missedWin).map((g) => (
                  <button key={g.id} type="button" onClick={() => openGame(g)} className="w-full text-left text-sm rounded-lg bg-zinc-950 hover:bg-zinc-800 px-3 py-2 flex justify-between gap-2">
                    <span className="truncate">
                      {date(g.endTime)} contre {g.opponent} · {RESULT[g.result].label.toLowerCase()}
                    </span>
                    <span className="text-amber-400 shrink-0">Voir</span>
                  </button>
                ))}
              </Card>
            </Section>
            <Section id="diag-time" title="La pendule">
              <Card className="!p-4 space-y-3">
                {shown.time.gamesWithClock === 0 ? (
                  <p className="text-sm text-zinc-400">Pas de pendule dans ces parties (correspondance) : rien à mesurer ici.</p>
                ) : (
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-3xl font-black text-white">{shown.time.timeLosses}</p>
                      <p className="text-sm text-zinc-400">défaites au temps</p>
                    </div>
                    <div>
                      <p className="text-3xl font-black text-white">{shown.time.timeTroubleBlunders}</p>
                      <p className="text-sm text-zinc-400">gaffes sous 20 s</p>
                    </div>
                    <div>
                      <p className="text-3xl font-black text-white">{shown.time.fastBlunders}</p>
                      <p className="text-sm text-zinc-400">gaffes jouées en 3 s, avec du temps</p>
                    </div>
                  </div>
                )}
                <p className="text-xs text-zinc-500">Mesuré sur {shown.time.gamesWithClock} partie(s) avec la pendule enregistrée.</p>
              </Card>
            </Section>
          </div>

          {shown.criticalBlunders.length > 0 && (
            <Section id="diag-training" title="Rejoue tes erreurs" hint="Les positions où la partie a le plus basculé. Trouve le bon coup, la solution reste cachée.">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {shown.criticalBlunders.map((b, idx) => (
                  <article key={idx} className="rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 transition overflow-hidden flex flex-col">
                    <button type="button" title="S'entraîner sur cette position" onClick={() => onPracticeBlunder(b, shown.criticalBlunders)} className="block w-full">
                      <MiniBoard
                        fen={b.fenBefore}
                        theme={boardTheme}
                        flipped={b.playerColor === "black"}
                        arrows={playedUciOf(b) ? [{ uci: playedUciOf(b)!, color: "#ef4444" }] : []}
                      />
                    </button>
                    <div className="p-3.5 space-y-2 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300">{PHASE[b.phase]}</span>
                        <span className="text-zinc-500">Coup {b.moveNumber}</span>
                      </div>
                      <p className="text-sm text-zinc-200">
                        Avec les {b.playerColor === "white" ? "Blancs" : "Noirs"}, tu as joué : <strong className="text-red-300">{playedTextOf(b).charAt(0).toLowerCase() + playedTextOf(b).slice(1)}</strong>.
                      </p>
                      <p className="text-xs text-red-200/90">{costOf(b)}</p>
                      <p className="text-xs text-zinc-500 truncate">{b.gameLabel}</p>
                      <details className="text-xs text-zinc-400">
                        <summary className="cursor-pointer hover:text-zinc-200">Voir la solution</summary>
                        <span className="text-emerald-300">{describeMove(b.fenBefore, b.bestUci)}</span>
                      </details>
                      <Btn kind="primary" className="mt-auto w-full" onClick={() => onPracticeBlunder(b, shown.criticalBlunders)}>
                        <Swords className="w-4 h-4" /> S'entraîner
                      </Btn>
                    </div>
                  </article>
                ))}
              </div>
            </Section>
          )}

          <Section title="Les parties analysées">
            <Card className="!p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  {[...shown.games].reverse().map((g) => (
                    <tr key={g.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                      <td className="p-3 text-zinc-500 whitespace-nowrap">{date(g.endTime)}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-2 text-zinc-200">
                          <SideDot side={g.color} /> {g.opponent} <span className="text-zinc-500">({g.opponentRating})</span>
                        </span>
                        <span className="block text-xs text-zinc-500 truncate max-w-[16rem]">{g.opening}</span>
                      </td>
                      <td className={`p-3 whitespace-nowrap ${RESULT[g.result].text}`}>
                        {RESULT[g.result].label}
                        {g.endReason && END[g.endReason] && <span className="block text-xs text-zinc-500">{END[g.endReason]}</span>}
                      </td>
                      <td className="p-3 text-zinc-300 tabular-nums whitespace-nowrap">{pct(g.accuracy)}</td>
                      <td className="p-3 text-right whitespace-nowrap">
                        <button type="button" onClick={() => openGame(g)} className="text-amber-400 hover:text-amber-300 text-sm font-semibold">
                          Bilan
                        </button>
                        <a href={g.url} target="_blank" rel="noreferrer" title="Sur Chess.com" className="inline-block ml-2 text-zinc-500 hover:text-white align-middle">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </Section>
        </>
      )}

      {!shown && !username && (
        <div className="text-center text-zinc-500 space-y-2 py-6">
          <ChessKnight className="w-10 h-10 mx-auto text-zinc-700" />
          <p>Tu peux aussi lier ton compte Chess.com dans ton profil : il sera analysé directement.</p>
        </div>
      )}
    </div>
  );
}
