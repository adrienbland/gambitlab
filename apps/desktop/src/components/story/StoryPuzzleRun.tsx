/**
 * A puzzle level (one puzzle or a series) played inside the story, over the world backdrop
 * (blurred 6 px, 60 % brightness, lights kept sharp). Picks each puzzle closest to the level's E.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { Check, Lightbulb, Timer, X } from "lucide-react";
import type { PuzzleData } from "@gambitlab/protocol";
import { PuzzlePlayer, type BoardLook } from "../puzzles/PuzzlePlayer";
import { MODES, MODE_LABEL, type PuzzleLevel, type StoryMode } from "./chapter1";
import { WorldBackdrop } from "./decor";
import { freezeLevelElo, levelElo, recordLevelResult, type LastResult, type Stars } from "./progress";
import { STAR_FILL, fmt } from "./storyUi";

/**
 * The puzzle of a pool for a mode (Normal 0, Difficile 1, Maître 2). Normal takes the puzzle
 * closest to its rating; each harder mode a different one, at least STEP above the mode before
 * (or its own E, if higher). The three picks are made together so they never coincide: near the
 * top of a pool, Normal moves down a step rather than share a puzzle.
 */
const STEP = 150;
export function pickPuzzle(pool: PuzzleData[], e: number, normalE = e, rank = 0): PuzzleData | undefined {
  if (pool.length === 0) return undefined;
  const sorted = [...pool].sort((a, b) => a.rating - b.rating);
  const n = sorted.length;
  const closest = (x: number, from: number) => {
    let best = from;
    for (let i = from; i < n; i++) if (Math.abs(sorted[i]!.rating - x) < Math.abs(sorted[best]!.rating - x)) best = i;
    return best;
  };
  // Room for the harder modes above each pick
  const cap = (k: number) => Math.max(0, n - 1 - (2 - k));
  let i = Math.min(closest(normalE, 0), cap(0));
  for (let k = 1; k <= rank; k++) {
    const own = k === rank ? e : normalE + 200 * k;
    const from = Math.min(i + 1, n - 1);
    // The first puzzle at or above the target (the hardest left if none is)
    const target = Math.max(own, sorted[i]!.rating + STEP);
    let j = from;
    while (j < n - 1 && sorted[j]!.rating < target) j++;
    i = Math.min(j, cap(k));
  }
  return sorted[i];
}

interface PuzzleOutcome {
  firstTry: boolean;
  hint: boolean;
  solved: boolean;
  seconds: number;
}

/** Stars of a puzzle level: ★ all solved, ★★ no hint (Maître: almost no error), ★★★ the bonus */
export function puzzleStars(level: PuzzleLevel, mode: StoryMode, res: PuzzleOutcome[]): Stars {
  const solved = res.length > 0 && res.every((r) => r.solved);
  const clean = res.every((r) => r.firstTry);
  const misses = res.filter((r) => !r.firstTry).length;
  const second = solved && (mode === "maitre" ? misses <= (res.length >= 3 ? 1 : 0) : res.every((r) => !r.hint));
  const time = res.reduce((s, r) => s + r.seconds, 0);
  const b = level.bonus;
  const bonus = solved && (b.type === "time" ? time <= b.seconds : clean);
  return [solved, second, bonus];
}

export function StoryPuzzleRun({
  level,
  mode,
  look,
  onQuit,
  onFinish,
}: {
  level: PuzzleLevel;
  mode: StoryMode;
  look: BoardLook;
  onQuit: () => void;
  onFinish: (last: LastResult) => void;
}) {
  const e = useMemo(() => freezeLevelElo(level.id, mode), [level.id, mode]);
  const puzzles = useMemo(() => {
    const normalE = mode === "normal" ? e : levelElo(level.id, "normal");
    return level.slots.map((pool) => pickPuzzle(pool, e, normalE, MODES.indexOf(mode))).filter((p): p is PuzzleData => !!p);
  }, [level.slots, level.id, mode, e]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<PuzzleOutcome[]>([]);
  const [doneCurrent, setDoneCurrent] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const start = useRef(Date.now());
  const cur = useRef<{ firstTry: boolean | null; hint: boolean; solution: boolean }>({ firstTry: null, hint: false, solution: false });
  const finished = useRef(false);
  const puzzle = puzzles[idx];
  const timed = level.bonus.type === "time" ? level.bonus.seconds : null;

  // Hints: Normal unlimited, Difficile one for the whole level, Maître none
  const hintsAllowed = mode === "normal" || (mode === "difficile" && hintsUsed < 1);

  useEffect(() => {
    start.current = Date.now() + 650; // the opponent's move is played first
    cur.current = { firstTry: null, hint: false, solution: false };
    setDoneCurrent(false);
  }, [idx]);

  useEffect(() => {
    if (doneCurrent || !timed) return;
    const t = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(t);
  }, [doneCurrent, timed]);

  // PuzzlePlayer has no callback for its hint / solution buttons: watch the clicks on them
  const onClickCapture = (ev: MouseEvent) => {
    const btn = (ev.target as HTMLElement).closest("button");
    const label = btn?.textContent?.toLowerCase() ?? "";
    if (label.includes("indice")) {
      cur.current.hint = true;
      setHintsUsed((n) => n + 1);
    } else if (label.includes("solution")) cur.current.solution = true;
  };

  const finish = useCallback(
    (all: PuzzleOutcome[]) => {
      if (finished.current) return;
      finished.current = true;
      const stars = puzzleStars(level, mode, all);
      const avg = puzzles.reduce((s, p) => s + p.rating, 0) / Math.max(1, puzzles.length);
      const clean = all.filter((r) => r.firstTry && !r.hint).length;
      const last = recordLevelResult({
        levelId: level.id,
        mode,
        stars,
        success: stars[0],
        e: Math.round(avg) || e,
        score: all.length ? clean / all.length : 0,
        timeSec: all.reduce((s, r) => s + r.seconds, 0),
      });
      onFinish(last);
    },
    [level, mode, puzzles, e, onFinish],
  );

  const onResult = useCallback((success: boolean, hintUsed: boolean) => {
    cur.current.firstTry = success && !hintUsed;
    if (hintUsed) cur.current.hint = true;
  }, []);

  const onDone = useCallback(() => {
    const seconds = Math.max(0, (Date.now() - start.current) / 1000);
    const r: PuzzleOutcome = {
      firstTry: !!cur.current.firstTry && !cur.current.solution,
      hint: cur.current.hint,
      solved: !cur.current.solution,
      seconds,
    };
    setDoneCurrent(true);
    setResults((prev) => {
      const all = [...prev, r];
      if (all.length >= puzzles.length) window.setTimeout(() => finish(all), 1300);
      return all;
    });
  }, [puzzles.length, finish]);

  if (!puzzle) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-6">
        <p className="text-zinc-300">Aucun problème trouvé pour ce niveau.</p>
        <button type="button" onClick={onQuit} className="ml-4 underline">
          Retour
        </button>
      </div>
    );
  }

  const elapsed = Math.max(0, (now - start.current) / 1000);
  const last = idx + 1 >= puzzles.length;

  return (
    <div className="fixed inset-0 z-50 story-root overflow-y-auto" role="dialog" aria-modal="true" aria-label={level.title}>
      <div className="fixed inset-0 overflow-hidden bg-zinc-950 -z-0">
        <div className="absolute inset-0" style={{ filter: "blur(6px) brightness(0.6)" }}>
          <WorldBackdrop world={level.world} />
        </div>
        <WorldBackdrop world={level.world} lights className="opacity-70" />
        <div className="absolute inset-0 bg-zinc-950/35" />
      </div>
      <div className="relative max-w-[1400px] mx-auto px-4 lg:px-6 py-4 space-y-4">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={onQuit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950/70 border border-white/10 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
          >
            <X className="w-4 h-4" /> Abandonner
          </button>
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              Monde {level.world} · Niveau {level.n} · <span style={{ color: STAR_FILL[mode] }}>{MODE_LABEL[mode]}</span>
            </p>
            <h2 className="font-display text-xl sm:text-2xl text-white leading-tight">{level.title}</h2>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2 text-sm">
            {puzzles.length > 1 && (
              <span className="flex items-center gap-1.5 rounded-xl bg-zinc-950/70 border border-white/10 px-3 py-1.5" aria-label={`Problème ${idx + 1} sur ${puzzles.length}`}>
                {puzzles.map((_, k) => {
                  const r = results[k];
                  return (
                    <span
                      key={k}
                      className={`w-2.5 h-2.5 rounded-full ${r ? (r.solved && r.firstTry ? "bg-emerald-500" : r.solved ? "bg-zinc-300" : "bg-red-400") : k === idx ? "bg-amber-500" : "bg-zinc-700"}`}
                    />
                  );
                })}
              </span>
            )}
            {timed && (
              <span className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 tabular-nums ${elapsed > timed ? "bg-zinc-950/70 border-white/10 text-zinc-500" : "bg-zinc-950/70 border-white/10 text-white"}`}>
                <Timer className="w-4 h-4" /> {doneCurrent ? (results[idx]?.seconds ?? 0).toFixed(1) : elapsed.toFixed(0)} s <span className="text-zinc-500">/ {timed} s</span>
              </span>
            )}
            {mode === "difficile" && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950/70 border border-white/10 px-3 py-1.5 text-zinc-300">
                <Lightbulb className="w-4 h-4 text-amber-400" /> {hintsUsed < 1 ? "1 indice" : "Plus d'indice"}
              </span>
            )}
            <span className="rounded-xl bg-zinc-950/70 border border-white/10 px-3 py-1.5 text-zinc-300">
              Autour de <strong className="text-white tabular-nums">{fmt(e)}</strong>
            </span>
          </div>
        </header>
        <p className="text-sm text-zinc-200">
          <span className="text-zinc-400">Objectif :</span> {level.objective} · <span className="text-zinc-400">★★★</span> {level.bonusText}
        </p>
        <div onClickCapture={onClickCapture}>
          <PuzzlePlayer
            key={puzzle.id}
            puzzle={puzzle}
            look={look}
            hints={hintsAllowed}
            onResult={onResult}
            onDone={onDone}
            actions={
              doneCurrent && !last ? (
                <button type="button" onClick={() => setIdx((n) => n + 1)} className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 text-sm">
                  Problème suivant
                </button>
              ) : doneCurrent ? (
                <p className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-400" /> Niveau terminé...
                </p>
              ) : null
            }
          />
        </div>
      </div>
    </div>
  );
}
