import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Flame, Heart, Loader2, Timer, Trophy } from "lucide-react";
import type { DailyBoardEntry, DailyPuzzles, PuzzleData, PuzzleStats, PuzzleTheme } from "@gambitlab/protocol";
import {
  fetchDailyBoard,
  fetchDailyPuzzles,
  fetchNextPuzzle,
  fetchPuzzleSeries,
  fetchPuzzleStats,
  fetchPuzzleThemes,
  sendPuzzleResult,
  sendSeriesScore,
} from "../../bridge/puzzles";
import { Avatar, Card } from "../ui";
import { PuzzlePlayer, type BoardLook } from "./PuzzlePlayer";
import { NyxSays } from "./Nyx";

type Tab = "daily" | "rated" | "theme" | "storm" | "survival";
const TABS: Array<[Tab, string]> = [
  ["daily", "Du jour"],
  ["rated", "Classés"],
  ["storm", "Contre la montre"],
  ["survival", "Survie"],
  ["theme", "Par thème"],
];

const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Entraînement › Problèmes: daily set, rated puzzles, timed series and themes. */
export function PuzzlesScreen({ serverUrl, look, onBack }: { serverUrl: string; look: BoardLook; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>("daily");
  const [stats, setStats] = useState<PuzzleStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void fetchPuzzleStats(serverUrl).then(setStats, (e) => setError(errText(e)));
  }, [serverUrl]);

  return (
    <main className="max-w-[1500px] w-full mx-auto px-4 lg:px-6 py-5 lg:py-6 space-y-4">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Entraînement
      </button>
      <header className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <h1 className="font-display text-3xl lg:text-4xl text-white">Problèmes</h1>
        {stats && (
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10">
              Classement <strong className="text-white tabular-nums">{stats.rating}</strong>
              {stats.games < 20 && <span className="text-zinc-500"> (provisoire)</span>}
            </span>
            <span
              title="Série : fais tes 5 problèmes du jour chaque jour pour garder ta flamme"
              className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-semibold ${
                stats.dailyStreak > 0 ? "bg-orange-500/15 border-orange-400/40 text-orange-200" : "bg-zinc-900 border-white/10 text-zinc-400"
              }`}
            >
              <Flame className={`w-5 h-5 ${stats.dailyStreak > 0 ? "text-orange-400 fill-orange-500/70 animate-pulse" : "text-zinc-600"}`} />
              <span className="tabular-nums text-base">{stats.dailyStreak}</span> jour{stats.dailyStreak > 1 ? "s" : ""} d'affilée
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300">{stats.solved} résolu{stats.solved > 1 ? "s" : ""}</span>
          </div>
        )}
      </header>
      <nav className="flex flex-wrap gap-2" aria-label="Types de problèmes">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={`px-3.5 py-2 rounded-xl text-sm transition ${tab === id ? "bg-amber-500 text-white font-bold" : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"}`}
          >
            {label}
          </button>
        ))}
      </nav>
      {error && <p className="text-sm text-red-300">{error}</p>}
      {tab === "daily" && <DailyTab serverUrl={serverUrl} look={look} onStats={setStats} />}
      {tab === "rated" && <RatedTab key="rated" serverUrl={serverUrl} look={look} onStats={setStats} />}
      {tab === "theme" && <ThemeTab serverUrl={serverUrl} look={look} onStats={setStats} />}
      {(tab === "storm" || tab === "survival") && (
        <SeriesTab key={tab} mode={tab} serverUrl={serverUrl} look={look} stats={stats} onStats={setStats} />
      )}
    </main>
  );
}

function Loading() {
  return (
    <p className="flex items-center gap-2 text-sm text-zinc-400">
      <Loader2 className="w-4 h-4 animate-spin" /> Chargement...
    </p>
  );
}

// ------------------------------------------------------------------------- Daily
function DailyTab({ serverUrl, look, onStats }: { serverUrl: string; look: BoardLook; onStats: (s: PuzzleStats) => void }) {
  const [daily, setDaily] = useState<DailyPuzzles | null>(null);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [board, setBoard] = useState<DailyBoardEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void fetchDailyPuzzles(serverUrl).then(
      (d) => {
        setDaily(d);
        const first = d.done.findIndex((x) => x === null);
        setIndex(first === -1 ? 0 : first);
        if (first === -1) void fetchDailyBoard(serverUrl).then(setBoard, () => {});
      },
      (e) => setError(errText(e)),
    );
  }, [serverUrl]);
  if (error) return <p className="text-sm text-red-300">{error}</p>;
  if (!daily) return <Loading />;
  const allDone = daily.done.every((x) => x !== null);
  const puzzle = daily.puzzles[index]!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5" aria-label={`${daily.done.filter((x) => x !== null).length} problèmes faits sur 5`}>
          {daily.done.map((d, i) => (
            <button
              key={i}
              type="button"
              title={`Problème ${i + 1}`}
              onClick={() => (setIndex(i), setFinished(false))}
              className={`w-9 h-9 rounded-xl text-sm font-bold border transition ${
                i === index ? "border-amber-400" : "border-transparent"
              } ${d === true ? "bg-emerald-500/25 text-emerald-300" : d === false ? "bg-red-500/20 text-red-300" : "bg-zinc-800 text-zinc-300"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <p className="text-sm text-zinc-400">Les 5 mêmes pour tout le monde, du plus facile au plus dur. Reviens demain pour la suite.</p>
      </div>
      {allDone && !finished && daily.done[index] !== null && board ? (
        <DailySummary daily={daily} board={board} />
      ) : (
        <>
          <PuzzlePlayer
            puzzle={puzzle}
            look={look}
            maxTries={3}
            onResult={(success, hint) => {
              if (daily.done[index] !== null) return;
              void sendPuzzleResult(serverUrl, puzzle.id, { mode: "daily", success, hint, dailyIndex: index }).then((r) => {
                onStats(r.stats);
                setDaily((d) => (d ? { ...d, done: d.done.map((x, i) => (i === index ? success && !hint : x)) } : d));
              });
            }}
            onDone={() => setFinished(true)}
            actions={
              <>
          {finished && (
            <div>
              <button
                type="button"
                onClick={() => {
                  const next = daily.done.findIndex((x, i) => x === null && i !== index);
                  setFinished(false);
                  if (next === -1) void fetchDailyBoard(serverUrl).then(setBoard, () => {});
                  else setIndex(next);
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
              >
                {daily.done.filter((x) => x === null).length ? "Problème suivant" : "Voir mon bilan du jour"}
              </button>
            </div>
          )}
              </>
            }
          />
        </>
      )}
    </div>
  );
}

function DailySummary({ daily, board }: { daily: DailyPuzzles; board: DailyBoardEntry[] }) {
  const solved = daily.done.filter((x) => x === true).length;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="space-y-3">
        <NyxSays line={{ mood: solved >= 4 ? "happy" : "neutral", text: `Les cinq du jour, faits : ${solved} sur 5 réussis. Reviens demain, j'en cache d'autres.` }} />
      </Card>
      <Card className="space-y-3">
        <h2 className="flex items-center gap-2 font-bold text-white">
          <Trophy className="w-4 h-4 text-amber-400" /> Entre amis, aujourd'hui
        </h2>
        <ol className="space-y-2">
          {board.map((e, i) => (
            <li key={`${e.name}-${i}`} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${e.me ? "bg-amber-500/10" : "bg-zinc-950/60"}`}>
              <span className="w-5 text-sm text-zinc-500 tabular-nums">{i + 1}</span>
              <Avatar avatar={e.avatar} color={e.color} size="w-7 h-7" />
              <span className="flex-1 min-w-0 truncate text-sm text-white">{e.name}</span>
              <span className="text-sm tabular-nums text-zinc-200">{e.done ? `${e.solved}/5` : "pas encore"}</span>
              <span className="flex items-center gap-1 text-xs text-zinc-400 tabular-nums">
                <Flame className="w-3.5 h-3.5" /> {e.streak}
              </span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------------- Rated and themes
function RatedTab({
  serverUrl,
  look,
  onStats,
  theme,
}: {
  serverUrl: string;
  look: BoardLook;
  onStats: (s: PuzzleStats) => void;
  theme?: PuzzleTheme;
}) {
  const [puzzle, setPuzzle] = useState<PuzzleData | null>(null);
  const [change, setChange] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    setPuzzle(null);
    setChange(null);
    setFinished(false);
    void fetchNextPuzzle(serverUrl, theme?.id).then(setPuzzle, (e) => setError(errText(e)));
  }, [serverUrl, theme?.id]);
  useEffect(load, [load]);
  if (error) return <p className="text-sm text-red-300">{error}</p>;
  if (!puzzle) return <Loading />;
  return (
    <div className="space-y-4">
      <PuzzlePlayer
        puzzle={puzzle}
        look={look}
        onResult={(success, hint) => {
          void sendPuzzleResult(serverUrl, puzzle.id, { mode: theme ? "theme" : "rated", success, hint }).then((r) => {
            onStats(r.stats);
            if (r.ratingChange !== undefined) setChange(r.ratingChange);
          });
        }}
        onDone={() => setFinished(true)}
        actions={
      <div className="flex flex-wrap items-center gap-3">
        {change !== null && (
          <span className={`text-sm font-semibold tabular-nums ${change >= 0 ? "text-emerald-300" : "text-red-300"}`}>
            {change >= 0 ? "+" : "−"}
            {Math.abs(change)} au classement
          </span>
        )}
        {finished && (
          <button type="button" onClick={load} className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold">
            Problème suivant
          </button>
        )}
      </div>
        }
      />
    </div>
  );
}

function ThemeTab({ serverUrl, look, onStats }: { serverUrl: string; look: BoardLook; onStats: (s: PuzzleStats) => void }) {
  const [themes, setThemes] = useState<PuzzleTheme[] | null>(null);
  const [chosen, setChosen] = useState<PuzzleTheme | null>(null);
  useEffect(() => {
    void fetchPuzzleThemes(serverUrl).then(setThemes, () => setThemes([]));
  }, [serverUrl]);
  if (chosen) {
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setChosen(null)} className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Tous les thèmes
        </button>
        <h2 className="font-display text-2xl text-white">{chosen.label}</h2>
        <RatedTab key={chosen.id} serverUrl={serverUrl} look={look} onStats={onStats} theme={chosen} />
      </div>
    );
  }
  if (!themes) return <Loading />;
  return (
    <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => setChosen(t)}
          className="text-left rounded-xl bg-zinc-900 border border-white/10 hover:border-amber-500/50 px-3.5 py-3 transition"
        >
          <span className="block text-sm font-semibold text-white">{t.label}</span>
          <span className="block text-xs text-zinc-500 tabular-nums">{t.count.toLocaleString("fr-FR")} problèmes</span>
        </button>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------------- Timed series
const STORM_MS = 3 * 60_000;

function SeriesTab({
  mode,
  serverUrl,
  look,
  stats,
  onStats,
}: {
  mode: "storm" | "survival";
  serverUrl: string;
  look: BoardLook;
  stats: PuzzleStats | null;
  onStats: (s: PuzzleStats) => void;
}) {
  const [list, setList] = useState<PuzzleData[] | null>(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [endAt, setEndAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [over, setOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const scoreRef = useRef(0);
  const best = mode === "storm" ? stats?.stormBest ?? 0 : stats?.survivalBest ?? 0;

  const start = () => {
    setLoading(true);
    void fetchPuzzleSeries(serverUrl).then((l) => {
      setList(l);
      setIndex(0);
      setScore(0);
      scoreRef.current = 0;
      setLives(3);
      setOver(false);
      setEndAt(Date.now() + STORM_MS);
      setLoading(false);
    }, () => setLoading(false));
  };
  const end = useCallback(() => {
    setOver(true);
    void sendSeriesScore(serverUrl, mode, scoreRef.current).then(onStats, () => {});
  }, [serverUrl, mode, onStats]);

  // Clock of the timed series
  useEffect(() => {
    if (mode !== "storm" || !list || over) return;
    const id = window.setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= endAt) end();
    }, 250);
    return () => clearInterval(id);
  }, [mode, list, over, endAt, end]);

  if (!list || over) {
    return (
      <Card className="max-w-xl space-y-4">
        {over && <NyxSays line={{ mood: scoreRef.current > best ? "happy" : "neutral", text: scoreRef.current > best ? `Nouveau record : ${scoreRef.current} ! Je l'écris sur la voûte.` : `${scoreRef.current} problèmes. Ton record : ${Math.max(best, scoreRef.current)}.` }} />}
        {!over && (
          <NyxSays
            line={{
              mood: "neutral",
              text:
                mode === "storm"
                  ? "Trois minutes : résous le plus de problèmes possible. Une erreur coûte 10 secondes."
                  : "Trois vies. Les problèmes sont de plus en plus durs. Combien en tiendras-tu ?",
            }}
          />
        )}
        <p className="text-sm text-zinc-400 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-400" /> Ton record : <strong className="text-white tabular-nums">{best}</strong>
        </p>
        <button type="button" disabled={loading} onClick={start} className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold disabled:opacity-50">
          {loading ? "Préparation..." : over ? "Recommencer" : "C'est parti"}
        </button>
      </Card>
    );
  }
  const puzzle = list[index];
  if (!puzzle) {
    if (!over) end();
    return <Loading />;
  }
  const left = Math.max(0, endAt - now);
  const next = (ok: boolean) => {
    if (ok) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    } else if (mode === "storm") {
      setEndAt((t) => t - 10_000);
    } else {
      setLives((l) => {
        if (l - 1 <= 0) end();
        return l - 1;
      });
    }
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10">
          Score <strong className="text-white tabular-nums">{score}</strong>
        </span>
        {mode === "storm" ? (
          <span className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 tabular-nums ${left < 20_000 ? "border-red-400 text-red-300" : "border-white/10 bg-zinc-900"}`}>
            <Timer className="w-4 h-4" /> {Math.floor(left / 60_000)}:{String(Math.floor((left % 60_000) / 1000)).padStart(2, "0")}
          </span>
        ) : (
          <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 flex items-center gap-1" aria-label={`${lives} vies`}>
            {[0, 1, 2].map((i) => (
              <Heart key={i} className={`w-4 h-4 ${i < lives ? "text-amber-500 fill-amber-500" : "text-zinc-700"}`} />
            ))}
          </span>
        )}
        <span className="text-zinc-500">Niveau {puzzle.rating}</span>
      </div>
      <PuzzlePlayer key={puzzle.id} puzzle={puzzle} look={look} hints={false} autoNext onResult={() => {}} onDone={(ok) => next(ok)} />
    </div>
  );
}

