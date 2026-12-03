import { MiniBoard } from "./MiniBoard";
import type { BoardTheme } from "./Board2D";
import { useState } from "react";
import {
  Award,
  Clock,
  Radar,
  Search,
  Sparkles,
  Swords,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type {
  BatchScanResponse,
  ChessComProfileResponse,
  CriticalBlunderPuzzle,
} from "@gambitlab/protocol";
import { LAST_SCAN_KEY, loadJson, saveJson } from "../bridge/storage";
import { ChessKnight } from "./ui";
import { describeMove } from "@gambitlab/chess-core";
import { fetchChessComProfile, runChessComBatchScan } from "../bridge/engine";

export interface ChessComScannerViewProps {
  serverUrl: string;
  initialUsername?: string;
  onOpenGameReview: (pgn: string) => void;
  onPracticeBlunder: (puzzle: CriticalBlunderPuzzle) => void;
  boardTheme: BoardTheme;
}

const PHASE = { opening: "Ouverture", middlegame: "Milieu de partie", endgame: "Finale" } as const;

export function ChessComScannerView({
  serverUrl,
  initialUsername = "",
  onOpenGameReview,
  onPracticeBlunder,
  boardTheme,
}: ChessComScannerViewProps) {
  const [username, setUsername] = useState(initialUsername);
  const [scanCount, setScanCount] = useState<number>(20);
  const [profile, setProfile] = useState<ChessComProfileResponse | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanReport, setScanReport] = useState<BatchScanResponse | null>(() =>
    loadJson<BatchScanResponse>(LAST_SCAN_KEY),
  );
  const [error, setError] = useState<string | null>(null);

  const handleLoadProfile = async () => {
    if (!username.trim()) return;
    setLoadingProfile(true);
    setError(null);
    setScanReport(null);
    try {
      const data = await fetchChessComProfile(serverUrl, username, 25);
      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de charger ce profil Chess.com.");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleRunScan = async () => {
    const target = profile?.username ?? username.trim();
    if (!target) return;
    setScanning(true);
    setError(null);
    try {
      const report = await runChessComBatchScan(serverUrl, target, scanCount);
      setScanReport(report);
      saveJson(LAST_SCAN_KEY, report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec du diagnostic multi-parties.");
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-8 py-6 space-y-6">
      {/* Top Search & Link Bar */}
      <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Radar className="w-5 h-5 text-emerald-400" /> Liaison Chess.com & Diagnostic
              Multi-Parties
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Entre ton pseudo Chess.com (ou celui d'un ami / futur adversaire) pour charger ses
              parties en 1 clic ou analyser ses forces et faiblesses récurrentes avec Stockfish.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void handleLoadProfile();
              }}
              placeholder="Pseudo Chess.com (ex: Hikaru, MagnusCarlsen, ton pseudo...)"
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="button"
            disabled={loadingProfile}
            onClick={() => void handleLoadProfile()}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-bold text-xs transition shrink-0"
          >
            {loadingProfile ? "Chargement..." : "Charger le Profil & Parties"}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-xs text-red-200">
            {error}
          </div>
        )}
      </div>

      {/* Loaded Profile Header + Batch Scanner Trigger */}
      {profile && (
        <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.username}
                className="w-14 h-14 rounded-xl object-cover border border-white/15"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-zinc-800 flex items-center justify-center text-2xl">
                <ChessKnight className="w-7 h-7" />
              </div>
            )}

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {profile.title && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500 text-zinc-950 font-black text-[11px]">
                    {profile.title}
                  </span>
                )}
                <span className="text-lg font-extrabold text-white">{profile.username}</span>
                {profile.country && (
                  <span className="text-xs text-zinc-400 uppercase">({profile.country})</span>
                )}
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <RatingPill label="Bullet" rating={profile.ratings.bullet} />
                <RatingPill label="Blitz" rating={profile.ratings.blitz} />
                <RatingPill label="Rapide" rating={profile.ratings.rapid} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <select
              value={scanCount}
              onChange={(e) => setScanCount(Number(e.target.value))}
              className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-xs text-zinc-200"
            >
              <option value={10}>10 dernières parties (~3s)</option>
              <option value={25}>25 dernières parties (~7s)</option>
              <option value={50}>50 dernières parties (~15s)</option>
            </select>

            <button
              type="button"
              disabled={scanning}
              onClick={() => void handleRunScan()}
              className="flex-1 lg:flex-initial px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Sparkles className="w-4 h-4" />
              {scanning
                ? `Analyse Stockfish de ${scanCount} parties en cours...`
                : `Lancer le Diagnostic (${scanCount} parties)`}
            </button>
          </div>
        </div>
      )}

      {/* Diagnostic Report Dashboard */}
      {scanReport && (
        <div className="space-y-5">
          {/* Coach Synthesis & 3 Priorities */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 via-zinc-900 to-zinc-950 border border-amber-500/40 p-5 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-base font-bold text-amber-300 flex items-center gap-2">
                <Target className="w-5 h-5" /> Bilan & Plan d'Entraînement ({scanReport.gamesAnalyzed}{" "}
                parties analysées • {scanReport.overallWinRatePct}% de réussite • Précision moyenne{" "}
                {scanReport.overallAccuracy}%)
              </h2>
            </div>

            {scanReport.coachSynthesis && (
              <p className="text-xs sm:text-sm text-zinc-100 bg-zinc-950/70 border border-white/10 rounded-xl p-3.5 leading-relaxed">
                <strong>Synthèse du Coach :</strong> {scanReport.coachSynthesis}
              </p>
            )}

            <div className="space-y-2">
              <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Tes 3 Priorités Concrètes :
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {scanReport.trainingPriorities.map((prio, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-xs text-zinc-200 leading-relaxed"
                  >
                    <span className="inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold mb-1.5">
                      Priorité #{idx + 1}
                    </span>
                    <p>{prio}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Phase Accuracy + Time Management + Openings */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-4 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Award className="w-4 h-4 text-sky-400" /> Précision par Phase de Jeu
              </h3>
              <PhaseGauge
                label="Ouverture (coups 1–10)"
                accuracy={scanReport.phaseAccuracy.opening}
                blunders={scanReport.phaseBlunders.opening}
              />
              <PhaseGauge
                label="Milieu de jeu (coups 11–26)"
                accuracy={scanReport.phaseAccuracy.middlegame}
                blunders={scanReport.phaseBlunders.middlegame}
              />
              <PhaseGauge
                label="Finales (coup 27+)"
                accuracy={scanReport.phaseAccuracy.endgame}
                blunders={scanReport.phaseBlunders.endgame}
              />
            </div>

            <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-4 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" /> Ouvertures Rentables vs Fragiles
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="text-[11px] text-emerald-400 font-semibold">Points forts :</div>
                {scanReport.bestOpenings.map((o) => (
                  <div
                    key={`best-${o.eco}-${o.name}`}
                    className="flex justify-between p-2 rounded-lg bg-zinc-950 border border-zinc-800"
                  >
                    <span className="truncate pr-2 text-zinc-200">
                      {o.eco} {o.name} ({o.games}p)
                    </span>
                    <span className="font-bold text-emerald-400 shrink-0">{o.winRatePct}%</span>
                  </div>
                ))}

                <div className="text-[11px] text-red-400 font-semibold pt-1 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" /> À retravailler :
                </div>
                {scanReport.weakestOpenings.map((o) => (
                  <div
                    key={`weak-${o.eco}-${o.name}`}
                    className="flex justify-between p-2 rounded-lg bg-zinc-950 border border-zinc-800"
                  >
                    <span className="truncate pr-2 text-zinc-200">
                      {o.eco} {o.name} ({o.games}p)
                    </span>
                    <span className="font-bold text-amber-400 shrink-0">{o.winRatePct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-4 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" /> Psychologie & Gestion du Temps
              </h3>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-xs text-zinc-400">Gaffes d'impulsivité (&lt; 2,5s)</div>
                <div className="text-xl font-black text-amber-400">
                  {scanReport.timeManagement.impulsiveBlunders}
                </div>
                <p className="text-[11px] text-zinc-500">
                  Coups joués trop vite alors qu'il restait plus d'une minute au chrono.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-xs text-zinc-400">Gaffes en Zeitnot (&lt; 20s)</div>
                <div className="text-xl font-black text-red-400">
                  {scanReport.timeManagement.timeTroubleBlunders}
                </div>
                <p className="text-[11px] text-zinc-500">
                  Erreurs commises sous pression extrême de la pendule.
                </p>
              </div>
            </div>
          </div>

          {/* Replay Your Own Blunders */}
          {scanReport.criticalBlunders.length > 0 && (
            <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-5 space-y-4">
              <div>
                <h3 className="font-display text-2xl text-white flex items-center gap-2">
                  <Swords className="w-5 h-5 text-amber-400" /> Rejoue tes erreurs
                </h3>
                <p className="text-sm text-zinc-400">
                  Les positions où la partie a basculé. Trouve le bon coup, la solution reste cachée.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {scanReport.criticalBlunders.map((b, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 transition overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      title="S'entraîner sur cette position"
                      onClick={() => onPracticeBlunder(b)}
                      className="block w-full"
                    >
                      <MiniBoard fen={b.fenBefore} theme={boardTheme} flipped={b.playerColor === "black"} />
                    </button>
                    <div className="p-3.5 space-y-2 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300">{PHASE[b.phase]}</span>
                        <span className="text-zinc-500">Coup {b.moveNumber}</span>
                        <span className="ml-auto font-bold text-red-300">−{b.evalDropPawns.toFixed(1).replace(".", ",")}</span>
                      </div>
                      <p className="text-sm text-zinc-200">
                        Tu as joué <strong className="text-red-300">{b.playedSan}</strong>, avec les{" "}
                        {b.playerColor === "white" ? "Blancs" : "Noirs"}.
                      </p>
                      <p className="text-xs text-zinc-500 truncate">{b.gameLabel}</p>
                      <details className="text-xs text-zinc-400">
                        <summary className="cursor-pointer hover:text-zinc-200">Voir la solution</summary>
                        <span className="text-emerald-300">{describeMove(b.fenBefore, b.bestUci)}</span>
                      </details>
                      <button
                        type="button"
                        onClick={() => onPracticeBlunder(b)}
                        className="mt-auto w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-1.5 transition"
                      >
                        <Swords className="w-4 h-4" /> S'entraîner
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recent Chess.com Games List (1-Click Game Review!) */}
      {profile && profile.recentGames.length > 0 && (
        <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">
            Dernières parties de {profile.username}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {profile.recentGames.slice(0, 12).map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/40 transition"
              >
                <div className="min-w-0 pr-3">
                  <div className="text-xs font-semibold text-zinc-100 truncate">
                    {g.white} ({g.whiteRating}) <span className="text-zinc-500">contre</span>{" "}
                    {g.black} ({g.blackRating})
                  </div>
                  <div className="text-[11px] text-zinc-400 flex items-center gap-2 mt-0.5">
                    <span
                      className={`font-bold ${
                        g.playerWon === true
                          ? "text-emerald-400"
                          : g.playerWon === false
                            ? "text-red-400"
                            : "text-zinc-300"
                      }`}
                    >
                      {g.resultText}
                    </span>
                    <span className="uppercase">{g.timeClass}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenGameReview(g.pgn)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 border border-zinc-700 text-zinc-100 font-semibold text-xs shrink-0 transition"
                >
                  Voir le bilan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RatingPill({ label, rating }: { label: string; rating?: number }) {
  return (
    <span className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300">
      {label}: <strong className="text-amber-400">{rating ?? "—"}</strong>
    </span>
  );
}

function PhaseGauge({
  label,
  accuracy,
  blunders,
}: {
  label: string;
  accuracy: number;
  blunders: number;
}) {
  const color =
    accuracy >= 80 ? "bg-emerald-500" : accuracy >= 68 ? "bg-amber-500" : "bg-red-500";
  return (
    <div className="space-y-1 text-xs">
      <div className="flex justify-between">
        <span className="text-zinc-300">{label}</span>
        <span className="font-bold text-white">
          {accuracy}% <span className="text-zinc-500 font-normal">({blunders} gaffes)</span>
        </span>
      </div>
      <div className="h-2 rounded-full bg-zinc-950 overflow-hidden border border-zinc-800">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${accuracy}%` }} />
      </div>
    </div>
  );
}
