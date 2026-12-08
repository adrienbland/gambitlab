/**
 * Entraînement › Histoire: chapter picker, world tabs, illustrated world map, level sheet,
 * dialogues around each level, puzzle levels played in place. Bot game levels are handed to the
 * app's game screen through `onPlayBot`; the result comes back through recordBotLevelResult and is
 * celebrated when this screen opens again (progress.last).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Gauge, Lock, Mail } from "lucide-react";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import {
  BETWEEN,
  CHAPTER1,
  COMTESSE_ROUND1,
  COMTESSE_ROUND1_ID,
  findLevel,
  type GameLevel,
  type Line,
  type StoryLevel,
  type StoryMode,
} from "./chapter1";
import { WorldBackdrop } from "./decor";
import { LevelSheet } from "./LevelSheet";
import { Portrait } from "./portraits";
import {
  botLevelFor,
  comtesseRound1,
  currentLevelOf,
  currentWorld,
  isChapterComplete,
  isModeUnlocked,
  isWorldUnlocked,
  layeredStars,
  levelsDone,
  loadProgress,
  markLastSeen,
  markSeen,
  setTrainingLevel,
  starTotals,
  type LastResult,
  type StoryBotLevel,
  type StoryProgress,
} from "./progress";
import { STORY_CSS } from "./bossIntro";
import { StoryDialogue, type DialogueSpec } from "./StoryDialogue";
import { StoryMap } from "./StoryMap";
import { StoryPuzzleRun } from "./StoryPuzzleRun";
import { TotalChips, fmt, useMedia } from "./storyUi";

export type { StoryBotLevel, StoryGameOutcome, StoryMode } from "./progress";
export { recordBotLevelResult } from "./progress";

const BOSS_OF: Record<number, string> = { 1: "Grimault", 2: "Séraphine", 3: "Odilon", 4: "Frère Malachie", 5: "la Comtesse" };

function introFor(level: StoryLevel, mode: StoryMode): Line[] {
  if (mode === "difficile" && level.introDifficile) return level.introDifficile;
  if (mode === "maitre" && level.introMaitre) return level.introMaitre;
  return level.intro;
}

function outroFor(level: StoryLevel, last: LastResult): Line[] {
  // The first duel with Lucien: holding 20 moves passes the level, but he still wins the duel
  const won = level.kind === "game" && level.success === "winOrHold20" ? last.stars[2] : last.success;
  if (!won) {
    const lines = [...level.outroLose];
    if (last.success) lines.push({ who: "nyx", mood: "happy", text: "Tu as tenu 20 coups contre lui. La route continue ! Hi hi." });
    return lines;
  }
  if (last.mode === "difficile" && level.outroWinDifficile) return level.outroWinDifficile;
  if (last.mode === "maitre" && level.outroWinMaitre) return level.outroWinMaitre;
  return level.outroWin;
}

/** One-time and star lines after a level (Répliques de l'histoire, "Étoiles" and "Modes") */
function starLines(p: StoryProgress, level: StoryLevel, last: LastResult): { lines: Line[]; seen: string[] } {
  const lines: Line[] = [];
  const seen: string[] = [];
  const once = (key: string, line: Line) => {
    if (p.seen.includes(key)) return;
    seen.push(key);
    lines.push(line);
  };
  if (last.newStars > 0) {
    const n = last.stars.filter(Boolean).length;
    lines.push(n >= 3 ? BETWEEN.threeStars : n === 2 && last.stars[1] ? BETWEEN.twoStars : BETWEEN.firstStar);
    if (last.mode === "normal" && last.before.every((s) => s === null)) once("unlock:difficile", BETWEEN.difficileUnlocked);
    if (last.mode === "difficile") {
      once("first:blue", BETWEEN.firstBlue);
      if (isModeUnlocked(p, level.id, "maitre")) once("unlock:maitre", BETWEEN.maitreUnlocked);
    }
    if (last.mode === "maitre") once("first:pink", BETWEEN.firstPink);
    const world = CHAPTER1.worlds[level.world - 1];
    if (world) {
      const t = starTotals(p, world.levels);
      if (t.ivory === t.max) once(`world-all:${world.index}`, BETWEEN.worldComplete);
      if (t.pink === t.max) once(`world-maitre:${world.index}`, BETWEEN.worldMaitre);
    }
  }
  return { lines, seen };
}

const START_LEVELS: Array<[number, string, string]> = [
  [400, "Je débute", "Je découvre les règles"],
  [800, "Je connais les règles", "Je sais comment bougent les pièces"],
  [1200, "Je joue souvent", "En ligne ou entre amis"],
  [1600, "Je joue en club", "Classement autour de 1 500"],
  [2000, "Je joue en compétition", "Classement 1 800 et plus"],
];

/** First open: the question that sets the training level R */
function StartQuestion({ onPick, onClose, current }: { onPick: (r: number) => void; onClose?: () => void; current?: number }) {
  return (
    <div className="fixed inset-0 z-50 story-root flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Ton niveau aux échecs">
      <div className="st-rise w-full max-w-lg rounded-2xl bg-zinc-900 border border-white/10 p-5 sm:p-6 shadow-2xl">
        <div className="flex items-start gap-4">
          <Portrait who="aurele" mood="happy" className="w-16 h-16 sm:w-20 sm:h-20" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">Maître Aurèle</p>
            <p className="mt-1 text-base sm:text-lg text-zinc-50 leading-snug">Avant d'entrer au domaine : où en es-tu aux échecs ? Je règle les adversaires selon ta réponse.</p>
          </div>
        </div>
        <div className="mt-5 grid sm:grid-cols-2 gap-2">
          {START_LEVELS.map(([r, title, sub]) => (
            <button
              key={r}
              type="button"
              onClick={() => onPick(r)}
              className={`text-left rounded-xl border px-4 py-3 transition hover:border-amber-500 hover:bg-zinc-800 ${current === r ? "border-amber-500 bg-zinc-800" : "border-white/10 bg-zinc-950/60"}`}
            >
              <span className="block font-semibold text-white">{title}</span>
              <span className="block text-xs text-zinc-400">{sub}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-zinc-500">Ton niveau Entraînement bouge ensuite tout seul après chaque niveau : si c'est trop dur, l'histoire s'adapte.</p>
        {onClose && (
          <button type="button" onClick={onClose} className="mt-3 text-sm text-zinc-400 hover:text-white underline">
            Garder mon niveau actuel
          </button>
        )}
      </div>
    </div>
  );
}

/** Chapter picker: chapter 1 card with its totals and progress, chapter 2 as a locked silhouette */
function ChapterPicker({ progress }: { progress: StoryProgress }) {
  const totals = starTotals(progress);
  const done = levelsDone(progress);
  const complete = isChapterComplete(progress);
  const [teaser, setTeaser] = useState(false);
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
      <div className="relative overflow-hidden rounded-2xl border-2 border-amber-500/70 bg-zinc-900" aria-current="true">
        <div className="absolute inset-0 opacity-60">
          <WorldBackdrop world={2} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/30" />
        <div className="relative p-4 sm:p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">Chapitre 1</p>
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-white leading-none mt-1">{CHAPTER1.title}</h2>
          <p className="mt-2 text-sm text-zinc-300 max-w-xl">{CHAPTER1.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <TotalChips totals={totals} />
          </div>
          <div className="mt-3 max-w-md">
            <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
              <span>
                {done} / {CHAPTER1.worlds.length * 8} niveaux
              </span>
              <span>{CHAPTER1.worlds.filter((w) => !!w.levels[7] && layeredStars(progress, w.levels[7].id)[0] !== null).length} / 5 sceaux</span>
            </div>
            <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400" style={{ width: `${(done / 40) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setTeaser((t) => !t)}
        aria-label="Chapitre 2, bientôt"
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 text-left min-h-[7.5rem] group"
      >
        <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full opacity-70" aria-hidden="true">
          <defs>
            <linearGradient id="st-ch2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#15151A" />
              <stop offset="1" stopColor="#0A0A0C" />
            </linearGradient>
          </defs>
          <rect width="300" height="160" fill="url(#st-ch2)" />
          {/* Mountains and a far coast: the next families (silhouettes only) */}
          <path d="M0 120 L50 70 L80 96 L130 40 L170 90 L200 70 L250 110 L300 84 V160 H0 Z" fill="#1E1E24" />
          <path d="M0 140 Q80 124 150 136 Q230 148 300 130 V160 H0 Z" fill="#26262B" />
          <g transform="translate(206 30) rotate(8)">
            <rect width="64" height="44" rx="3" fill="#C9C4BC" opacity="0.18" />
            <path d="M0 0 L32 24 L64 0" stroke="#C9C4BC" strokeOpacity="0.35" fill="none" strokeWidth="2" />
            <circle cx="32" cy="26" r="9" fill="#4A4A55" />
          </g>
        </svg>
        <div className="relative p-4 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Chapitre 2</p>
            <Lock className="w-4 h-4 text-zinc-500" />
          </div>
          <div>
            <p className="font-display text-xl uppercase text-zinc-400 leading-none">Bientôt</p>
            <p className="mt-1 text-xs text-zinc-500 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              {teaser
                ? complete
                  ? "La lettre au sceau inconnu est arrivée. La suite s'écrit."
                  : "Bats la Comtesse pour recevoir une lettre..."
                : complete
                  ? "Une lettre t'attend."
                  : "Une autre famille t'attend."}
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}

function WorldTabs({ progress, world, onWorld }: { progress: StoryProgress; world: number; onWorld: (w: number) => void }) {
  return (
    <nav className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" aria-label="Mondes du chapitre 1">
      {CHAPTER1.worlds.map((w) => {
        const open = isWorldUnlocked(progress, w.index);
        const t = starTotals(progress, w.levels);
        const sealed = open && !!w.levels[7] && layeredStars(progress, w.levels[7].id)[0] !== null;
        const active = w.index === world;
        return (
          <button
            key={w.id}
            type="button"
            onClick={() => onWorld(w.index)}
            aria-pressed={active}
            title={open ? w.name : `Bats ${BOSS_OF[w.index - 1]} pour ouvrir ${w.name.toLowerCase()}`}
            className={`shrink-0 flex items-center gap-2.5 rounded-xl border pl-2 pr-3 py-1.5 text-left transition ${
              active ? "bg-amber-500 border-amber-400 text-white" : open ? "bg-zinc-900 border-white/10 text-zinc-200 hover:bg-zinc-800" : "bg-zinc-950 border-white/5 text-zinc-500"
            }`}
          >
            <span
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-display text-sm ${active ? "bg-zinc-950/30" : "bg-zinc-950/60"}`}
              aria-hidden="true"
            >
              {open ? sealed ? <span className="w-4 h-4 rounded-full bg-amber-500 border-2 border-amber-200 shadow-[0_0_8px_rgba(215,38,61,0.8)]" title="Sceau gagné" /> : w.index : <Lock className="w-3.5 h-3.5" />}
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight">{w.name}</span>
              <span className={`block text-[11px] tabular-nums ${active ? "text-white/80" : "text-zinc-500"}`}>{open ? `★ ${t.ivory} / ${t.max}` : "Verrouillé"}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export function StoryScreen({ look, onBack, onPlayBot }: { look: BoardLook; onBack: () => void; onPlayBot: (level: StoryBotLevel) => void }) {
  const [progress, setProgress] = useState<StoryProgress>(() => loadProgress());
  const refresh = useCallback(() => setProgress(loadProgress()), []);
  const initial = useMemo(() => {
    const p = loadProgress();
    const last = p.last && !p.last.seen ? p.last : null;
    const lastLevel = last ? findLevel(last.levelId === COMTESSE_ROUND1_ID ? "c1.m5.n8" : last.levelId) : undefined;
    const world = lastLevel?.world ?? currentWorld(p);
    return { world, selected: lastLevel?.id ?? currentLevelOf(p, world)?.id ?? null, mode: last?.mode ?? ("normal" as StoryMode) };
  }, []);
  const [world, setWorld] = useState(initial.world);
  const [selectedId, setSelectedId] = useState<string | null>(initial.selected);
  const [mode, setMode] = useState<StoryMode>(initial.mode);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogue, setDialogueRaw] = useState<(DialogueSpec & { id: number }) | null>(null);
  const setDialogue = useCallback((spec: DialogueSpec | null) => setDialogueRaw(spec ? { ...spec, id: Math.random() } : null), []);
  const [puzzleRun, setPuzzleRun] = useState<{ levelId: string; mode: StoryMode } | null>(null);
  const [celebrate, setCelebrate] = useState<LastResult | null>(null);
  const [askLevel, setAskLevel] = useState(() => !loadProgress().entrainementLevel.set);
  const tall = useMedia("(max-width: 639px)");
  const wide = useMedia("(min-width: 1024px)");

  const worldDef = CHAPTER1.worlds[world - 1]!;
  const worldOpen = isWorldUnlocked(progress, world);
  const current = currentLevelOf(progress, world);
  const selected = (selectedId && findLevel(selectedId)) || current || worldDef.levels[0]!;

  /** After a level (bot game coming back, or a puzzle level): outro, star lines, then the sheet with the result */
  const processLast = useCallback(
    (last: LastResult) => {
      const p = loadProgress();
      if (last.levelId === COMTESSE_ROUND1_ID) {
        const boss = findLevel("c1.m5.n8") as GameLevel;
        setWorld(5);
        setSelectedId(boss.id);
        setDialogue({
          lines: COMTESSE_ROUND1.outro,
          world: 5,
          caption: "Manche 1 terminée",
          endLabel: "Manche 2",
          onEnd: () => {
            markLastSeen();
            setDialogue(null);
            refresh();
            onPlayBot(botLevelFor(boss, last.mode));
          },
        });
        return;
      }
      const level = findLevel(last.levelId);
      if (!level) {
        markLastSeen();
        return;
      }
      const extra = starLines(p, level, last);
      extra.seen.forEach(markSeen);
      setWorld(level.world);
      setSelectedId(level.id);
      setMode(last.mode);
      setDialogue({
        lines: [...outroFor(level, last), ...extra.lines],
        world: level.world,
        caption: last.success ? "Niveau réussi" : "Pas cette fois",
        onEnd: () => {
          markLastSeen();
          setDialogue(null);
          setCelebrate(last);
          setSheetOpen(true);
          refresh();
        },
      });
    },
    [onPlayBot, refresh, setDialogue],
  );

  // Coming back from a bot game: celebrate the result once
  useEffect(() => {
    const p = loadProgress();
    if (p.last && !p.last.seen && p.entrainementLevel.set) processLast(p.last);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // First visit of an open world: its entry lines
  useEffect(() => {
    if (askLevel || dialogue || puzzleRun || !worldOpen) return;
    const key = `world:${world}`;
    if (progress.seen.includes(key)) return;
    markSeen(key);
    setDialogue({
      lines: worldDef.entry,
      world,
      caption: `Monde ${world} · ${worldDef.name}`,
      onEnd: () => {
        setDialogue(null);
        refresh();
      },
    });
  }, [world, worldOpen, askLevel, dialogue, puzzleRun, progress.seen, worldDef, refresh, setDialogue]);

  const selectWorld = (w: number) => {
    setWorld(w);
    setCelebrate(null);
    const p = loadProgress();
    setSelectedId(currentLevelOf(p, w)?.id ?? null);
    setMode("normal");
    setSheetOpen(false);
  };

  const selectLevel = (id: string) => {
    setSelectedId(id);
    if (celebrate?.levelId !== id) setCelebrate(null);
    if (!isModeUnlocked(progress, id, mode)) setMode("normal");
    setSheetOpen(true);
  };

  const play = () => {
    const level = selected;
    if (!isModeUnlocked(progress, level.id, mode)) return;
    setSheetOpen(false);
    setCelebrate(null);
    const caption = `Monde ${level.world} · ${level.kindLabel}`;
    if (level.kind === "game") {
      const round1 = level.id === "c1.m5.n8" && !progress.comtesseRound1;
      setDialogue({
        lines: round1 ? [...level.intro, ...COMTESSE_ROUND1.intro] : introFor(level, mode),
        world: level.world,
        anim: level.anim,
        caption,
        endLabel: round1 ? "Manche 1" : "Jouer",
        onEnd: () => {
          setDialogue(null);
          onPlayBot(round1 ? comtesseRound1(mode) : botLevelFor(level, mode));
        },
      });
      return;
    }
    setDialogue({
      lines: introFor(level, mode),
      world: level.world,
      caption,
      endLabel: "Jouer",
      onEnd: () => {
        setDialogue(null);
        setPuzzleRun({ levelId: level.id, mode });
      },
    });
  };

  const r = progress.entrainementLevel;
  const runLevel = puzzleRun ? findLevel(puzzleRun.levelId) : undefined;
  const sheet = (
    <LevelSheet
      level={selected}
      progress={progress}
      mode={mode}
      onMode={setMode}
      onPlay={play}
      onClose={wide ? undefined : () => setSheetOpen(false)}
      celebrate={celebrate}
    />
  );

  return (
    <main className="story-root max-w-[1500px] w-full mx-auto px-4 lg:px-6 py-5 lg:py-6 space-y-4">
      <style>{STORY_CSS}</style>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Entraînement
        </button>
        <button
          type="button"
          onClick={() => setAskLevel(true)}
          title="Ton niveau Entraînement règle la force des adversaires. Clique pour le changer."
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 border border-white/10 px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200"
        >
          <Gauge className="w-3.5 h-3.5" /> Niveau Entraînement <strong className="text-zinc-100 tabular-nums">{fmt(r.r)}</strong>
          {r.games < 20 && r.set && <span className="text-zinc-600">(provisoire)</span>}
        </button>
      </div>
      <h1 className="font-display text-3xl lg:text-4xl text-white">Histoire</h1>

      <ChapterPicker progress={progress} />
      <WorldTabs progress={progress} world={world} onWorld={selectWorld} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] items-start">
        <StoryMap
          world={worldDef}
          progress={progress}
          selectedId={selected.id}
          currentId={current?.id ?? null}
          locked={!worldOpen}
          lockText={`Bats ${BOSS_OF[world - 1]} en Normal pour ouvrir ${worldDef.name.toLowerCase()}.`}
          tall={tall}
          onSelect={selectLevel}
        />
        {wide && worldOpen && <div className="lg:sticky lg:top-4">{sheet}</div>}
      </div>

      {!wide && sheetOpen && worldOpen && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-zinc-950/70 backdrop-blur-sm p-0 sm:p-4" onClick={() => setSheetOpen(false)}>
          <div className="st-rise w-full sm:max-w-md max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
            {sheet}
          </div>
        </div>
      )}

      {runLevel && puzzleRun && runLevel.kind !== "game" && (
        <StoryPuzzleRun
          key={`${runLevel.id}-${puzzleRun.mode}`}
          level={runLevel}
          mode={puzzleRun.mode}
          look={look}
          onQuit={() => setPuzzleRun(null)}
          onFinish={(last) => {
            setPuzzleRun(null);
            refresh();
            processLast(last);
          }}
        />
      )}

      {dialogue && <StoryDialogue key={dialogue.id} spec={dialogue} />}

      {askLevel && (
        <StartQuestion
          current={r.set ? r.r : undefined}
          onClose={r.set ? () => setAskLevel(false) : undefined}
          onPick={(value) => {
            setTrainingLevel(value);
            setAskLevel(false);
            refresh();
            const p = loadProgress();
            if (p.last && !p.last.seen) processLast(p.last);
          }}
        />
      )}
    </main>
  );
}
