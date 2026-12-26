import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, CalendarDays, Crosshair, Flame, Heart, Loader2, Shapes, Timer, TrendingUp, Trophy } from "lucide-react";
import { isSolved, markMistakeSolved, myMistakes, type MistakePuzzle } from "./myMistakes";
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
import { TargetedCard, targetedSpots } from "./targeted";

type Tab = "daily" | "rated" | "theme" | "storm" | "survival" | "mine";
const MODES: Array<[Tab, string, typeof Flame]> = [
  ["daily", "Du jour", CalendarDays],
  ["rated", "Classés", TrendingUp],
  ["theme", "Thèmes", Shapes],
  ["storm", "Chrono", Timer],
  ["survival", "Survie", Heart],
  ["mine", "Mes erreurs", Crosshair],
];

const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * Entraînement › Problèmes. No landing page: the board is there at once (today's set while it
 * is not finished, else rated puzzles). The mode, the stats and the theme are picked in the
 * panel beside the board, so the player never leaves the board to change what they train.
 */
export function PuzzlesScreen({
  serverUrl,
  look,
  onBack,
  startTheme,
}: {
  serverUrl: string;
  look: BoardLook;
  onBack: () => void;
  /** Opens on this Lichess theme (targeted exercises from a game summary) */
  startTheme?: string | null;
}) {
  const [tab, setTab] = useState<Tab | null>(startTheme ? "theme" : null);
  const [targeted] = useState(() => targetedSpots());
  const [stats, setStats] = useState<PuzzleStats | null>(null);
  const [theme, setTheme] = useState<PuzzleTheme | null>(null);
  const [themes, setThemes] = useState<PuzzleTheme[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void fetchPuzzleStats(serverUrl).then(setStats, (e) => setError(errText(e)));
    void fetchPuzzleThemes(serverUrl).then(
      (list) => {
        setThemes(list);
        if (startTheme) setTheme(list.find((t) => t.id === startTheme) ?? null);
      },
      () => setThemes([]),
    );
    // Today's set first, while some are left
    void fetchDailyPuzzles(serverUrl).then(
      (d) => setTab((t) => t ?? (d.done.some((x) => x === null) ? "daily" : "rated")),
      () => setTab((t) => t ?? "rated"),
    );
  }, [serverUrl, startTheme]);
  const train = (id: string) => {
    setTab("theme");
    setTheme(themes?.find((t) => t.id === id) ?? null);
  };

  const rail = (
    <>
      <div className={`puzzle-stats flex items-center justify-between gap-2 ${tab === "storm" || tab === "survival" ? "max-lg:hidden" : ""}`}>
        {/* On a phone the top bar has its own */}
        <button type="button" onClick={onBack} className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white">
          <ArrowLeft className="w-3.5 h-3.5" /> Entraînement
        </button>
        {stats && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-400">
              Classement <strong className="text-white tabular-nums">{stats.rating}</strong>
              {stats.games < 20 && <span className="text-zinc-500">?</span>}
            </span>
            <span
              title="Série : fais tes 5 problèmes du jour chaque jour pour garder ta flamme"
              className={`flex items-center gap-1 font-bold tabular-nums px-1 lg:px-2 py-0.5 rounded-lg ${
                stats.dailyStreak > 0 ? "bg-orange-500/15 text-orange-200" : "text-zinc-500"
              }`}
            >
              <Flame className={`w-4 h-4 ${stats.dailyStreak > 0 ? "text-orange-400 fill-orange-500/70 animate-pulse" : "text-zinc-500"}`} />
              {stats.dailyStreak}
            </span>
          </div>
        )}
      </div>
      <div role="tablist" aria-label="Type de problèmes" className="w-full grid grid-cols-6 lg:grid-cols-3 lg:gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10">
        {MODES.map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            title={label}
            onClick={() => setTab(id)}
            className={`flex flex-col items-center gap-0.5 py-1.5 lg:py-2 rounded-xl text-[11px] leading-tight transition ${
              tab === id ? "bg-amber-500 text-white font-bold" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            <Icon className="w-4 h-4" />
            {id === "mine" ? <><span className="lg:hidden">Erreurs</span><span className="hidden lg:inline">{label}</span></> : label}
          </button>
        ))}
      </div>
      {tab === "theme" && (
        <select
          value={theme?.id ?? ""}
          onChange={(e) => setTheme(themes?.find((t) => t.id === e.target.value) ?? null)}
          className="flex-1 min-w-0 lg:w-full rounded-xl bg-zinc-900 border border-white/10 px-3 py-2 text-sm text-white"
          aria-label="Thème"
        >
          <option value="">Choisis un thème...</option>
          {themes?.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label} ({t.count.toLocaleString("fr-FR")})
            </option>
          ))}
        </select>
      )}
      {(tab === "mine" || (tab === "theme" && !theme)) && (
        <TargetedCard
          spots={targeted.spots}
          onTrain={train}
          intro={`D'après tes ${targeted.total} erreurs analysées (tes parties et le diagnostic Chess.com), elles viennent surtout de :`}
        />
      )}
    </>
  );

  return (
    <main className="w-full max-w-[1500px] mx-auto px-3 lg:px-6 py-1.5 lg:py-6">
      {error && <p className="text-sm text-red-300 mb-3">{error}</p>}
      {tab === null && <Loading />}
      {tab === "daily" && <DailyTab serverUrl={serverUrl} look={look} onStats={setStats} rail={rail} />}
      {tab === "rated" && <RatedTab key="rated" serverUrl={serverUrl} look={look} onStats={setStats} rail={rail} />}
      {tab === "theme" &&
        (theme ? (
          <RatedTab key={theme.id} serverUrl={serverUrl} look={look} onStats={setStats} theme={theme} rail={rail} />
        ) : (
          <Waiting rail={rail} text="Choisis un thème dans la liste : fourchette, clouage, mat en 2... Je te sers des problèmes à ton niveau." />
        ))}
      {tab === "mine" && <MineTab look={look} rail={rail} />}
      {(tab === "storm" || tab === "survival") && (
        <SeriesTab key={tab} mode={tab} serverUrl={serverUrl} look={look} stats={stats} onStats={setStats} rail={rail} />
      )}
    </main>
  );
}

/** Before a board is there: the panel alone, where the board will be */
function Waiting({ rail, text, children }: { rail: ReactNode; text?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start justify-center">
      <div className="w-full max-w-md lg:w-80 space-y-4 lg:order-2">
        <div className="puzzle-top">{rail}</div>
        {text && <NyxSays line={{ mood: "neutral", text }} />}
        {children}
      </div>
    </div>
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
function DailyTab({ serverUrl, look, onStats, rail }: { serverUrl: string; look: BoardLook; onStats: (s: PuzzleStats) => void; rail: ReactNode }) {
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
  if (error) return <Waiting rail={rail}><p className="text-sm text-red-300">{error}</p></Waiting>;
  if (!daily) return <Waiting rail={rail}><Loading /></Waiting>;
  const allDone = daily.done.every((x) => x !== null);
  const puzzle = daily.puzzles[index]!;

  const dailyTop = (
    <>
      {rail}
      <div className="space-y-1.5">
        <div className="flex gap-1 lg:gap-1.5" aria-label={`${daily.done.filter((x) => x !== null).length} problèmes faits sur 5`}>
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
        <p className="hidden lg:block text-xs text-zinc-500">Les 5 mêmes pour tout le monde, du plus facile au plus dur. 3 essais par problème.</p>
      </div>
    </>
  );
  return (
    <div>
      {allDone && !finished && daily.done[index] !== null && board ? (
        <Waiting rail={dailyTop}>
          <DailySummary daily={daily} board={board} />
        </Waiting>
      ) : (
        <>
          <PuzzlePlayer
            puzzle={puzzle}
            look={look}
            maxTries={3}
            top={dailyTop}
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
    <div className="space-y-4">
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
  rail,
}: {
  serverUrl: string;
  look: BoardLook;
  onStats: (s: PuzzleStats) => void;
  theme?: PuzzleTheme;
  rail: ReactNode;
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
  if (error) return <Waiting rail={rail}><p className="text-sm text-red-300">{error}</p></Waiting>;
  if (!puzzle) return <Waiting rail={rail}><Loading /></Waiting>;
  return (
    <div>
      <PuzzlePlayer
        puzzle={puzzle}
        look={look}
        top={rail}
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

// ------------------------------------------------------------------------- My mistakes
function MineTab({ look, rail }: { look: BoardLook; rail: ReactNode }) {
  const [{ list, solved }, setData] = useState(() => myMistakes());
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  if (list.length === 0)
    return (
      <Waiting
        rail={rail}
        text="Pas encore d'erreurs à revoir. Analyse tes parties (bouton « Analyser » à la fin d'une partie, ou dans Mes parties) : chaque erreur et chaque gaffe deviendra un problème ici."
      />
    );
  const puzzle: MistakePuzzle = list[index % list.length]!;
  const next = () => {
    setData(myMistakes());
    setIndex((i) => i + 1);
    setFinished(false);
    setOk(null);
  };
  return (
    <PuzzlePlayer
      key={`${puzzle.id}-${index}`}
      puzzle={puzzle}
      look={look}
      top={rail}
      source={`Ta partie ${puzzle.source}. Tu avais joué ${puzzle.played} (${puzzle.kind === "blunder" ? "gaffe" : "erreur"}) : trouve mieux.`}
      onResult={(success, hint) => {
        if (success && !hint) markMistakeSolved(puzzle.id);
        setOk(success && !hint);
      }}
      onDone={() => setFinished(true)}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-zinc-400 tabular-nums">
            {solved + (ok && !isSolved(puzzle.id) ? 1 : 0)} sur {list.length} corrigée{list.length > 1 ? "s" : ""}
          </span>
          {finished && (
            <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold">
              Erreur suivante
            </button>
          )}
        </div>
      }
    />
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
  rail,
}: {
  rail: ReactNode;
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
      <Waiting rail={rail}>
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
      </Waiting>
    );
  }
  const puzzle = list[index];
  if (!puzzle) {
    if (!over) end();
    return <Waiting rail={rail}><Loading /></Waiting>;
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

  const seriesTop = (
    <>
      {rail}
      <div className="flex flex-wrap items-center gap-2 text-sm">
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
    </>
  );
  return <PuzzlePlayer key={puzzle.id} puzzle={puzzle} look={look} hints={false} autoNext top={seriesTop} onResult={() => {}} onDone={(ok) => next(ok)} />;
}

