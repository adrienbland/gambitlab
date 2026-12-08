/**
 * Story mode progress, kept in localStorage (key gambitlab_story_v1). Shape follows the vault note
 * "Progression, difficultés et étoiles" (§5): per level and mode the 3 stars, best E, best moves;
 * plus the training level R and the last result (celebrated when the story screen opens again).
 */
import {
  ALL_LEVELS,
  CHAPTER1,
  COMTESSE_ROUND1_ID,
  MODES,
  findLevel,
  type GameLevel,
  type Playstyle,
  type StoryLevel,
  type SpeakerId,
  type StoryMode,
  type VillagerLook,
} from "./chapter1";

export type { StoryMode } from "./chapter1";

export type Stars = [boolean, boolean, boolean];

export interface ModeResult {
  stars: Stars;
  bestE?: number;
  bestMoves?: number;
  /** Puzzle levels: best time in seconds */
  bestTime?: number;
  /** Game levels with an accuracy bonus: best measured accuracy */
  bestAccuracy?: number;
}

export type LevelProgress = Partial<Record<StoryMode, ModeResult | null>>;

export interface LastResult {
  levelId: string;
  mode: StoryMode;
  success: boolean;
  /** The stars earned this time */
  stars: Stars;
  /** Slots earned for the first time in this mode */
  newStars: number;
  /** Before / after layered colours, to animate the upgrade */
  before: Array<StoryMode | null>;
  /** Training level change */
  rBefore: number;
  rAfter: number;
  seen: boolean;
  at: number;
}

export interface StoryProgress {
  entrainementLevel: { r: number; games: number; set: boolean };
  story: Record<string, LevelProgress>;
  /** E frozen at entry, for the day (no farming by losing on purpose) */
  frozen: Record<string, { e: number; day: string }>;
  /** The Countess's first round was played (it is only shown once) */
  comtesseRound1?: boolean;
  /** World entry dialogues already shown, and one-time lines (first blue star...) */
  seen: string[];
  last?: LastResult;
}

const KEY = "gambitlab_story_v1";
const DEFAULT_R = 800;

const empty = (): StoryProgress => ({
  entrainementLevel: { r: DEFAULT_R, games: 0, set: false },
  story: {},
  frozen: {},
  seen: [],
});

export function loadProgress(): StoryProgress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const p = JSON.parse(raw) as Partial<StoryProgress>;
    const base = empty();
    return {
      ...base,
      ...p,
      entrainementLevel: { ...base.entrainementLevel, ...(p.entrainementLevel ?? {}) },
      story: p.story ?? {},
      frozen: p.frozen ?? {},
      seen: Array.isArray(p.seen) ? p.seen : [],
    };
  } catch {
    return empty();
  }
}

export function saveProgress(p: StoryProgress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    // The account save picks it up a few seconds later (App listens)
    window.dispatchEvent(new Event("gambitlab:training"));
  } catch {
    /* private mode or full storage: progress stays in memory for this session */
  }
}

function update(fn: (p: StoryProgress) => void): StoryProgress {
  const p = loadProgress();
  fn(p);
  saveProgress(p);
  return p;
}

/* ------------------------------------ Training level R ------------------------------------- */

export const getTrainingLevel = () => loadProgress().entrainementLevel;

/** First-open question: 400 / 800 / 1 200 / 1 600 */
export function setTrainingLevel(r: number): StoryProgress {
  return update((p) => {
    p.entrainementLevel = { r: Math.round(r), games: p.entrainementLevel.games, set: true };
  });
}

/** Classic Elo update against the level's rating: K = 32 for the first 20 levels, then 16 */
function eloUpdate(p: StoryProgress, opponent: number, score: number) {
  const { r, games } = p.entrainementLevel;
  const expected = 1 / (1 + 10 ** ((opponent - r) / 400));
  const k = games < 20 ? 32 : 16;
  p.entrainementLevel = { r: Math.max(100, Math.round(r + k * (score - expected))), games: games + 1, set: p.entrainementLevel.set };
}

/* --------------------------------------- Level rating E ------------------------------------ */

const MODE_OFFSET: Record<StoryMode, number> = { normal: 0, difficile: 200, maitre: 400 };

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/**
 * E = R + mode + the level's place in the chapter, in [300, 2 800].
 * Normal, relative to R: world 1 starts at -300, each world +75, each level +10, so a world's levels
 * stay below its boss; a mini-boss is +60 over its spot, a boss +150 over its world's start, the
 * final boss +200. Difficile is +200 and Maître +400 over Normal.
 */
const WORLD_BASE = [-300, -225, -150, -75, 0];
export function computeLevelElo(level: StoryLevel, mode: StoryMode, r: number): number {
  const base = WORLD_BASE[Math.min(WORLD_BASE.length, Math.max(1, level.world)) - 1]!;
  const boss = "boss" in level ? level.boss : undefined;
  const place = boss === "final" ? 200 : boss === "boss" ? 150 : (level.n - 1) * 10 + (boss === "mini" ? 60 : 0);
  const e = r + MODE_OFFSET[mode] + base + place;
  return Math.max(300, Math.min(2800, Math.round(e)));
}

/** The rating of a level in a mode: frozen for the day once the level was entered */
export function levelElo(levelId: string, mode: StoryMode, progress: StoryProgress = loadProgress()): number {
  const level = findLevel(levelId);
  if (!level) return 1000;
  const frozen = progress.frozen[`${levelId}|${mode}`];
  if (frozen && frozen.day === today()) return frozen.e;
  return computeLevelElo(level, mode, progress.entrainementLevel.r);
}

/** Called when the player starts a level: E stays the same for every retry of the day */
export function freezeLevelElo(levelId: string, mode: StoryMode): number {
  let e = 0;
  update((p) => {
    e = levelElo(levelId, mode, p);
    const day = today();
    // Old days are dropped so the map stays small
    for (const [k, v] of Object.entries(p.frozen)) if (v.day !== day) delete p.frozen[k];
    p.frozen[`${levelId}|${mode}`] = { e, day };
  });
  return e;
}

/* ------------------------------------- Unlocks and stars ----------------------------------- */

export const modeResult = (p: StoryProgress, levelId: string, mode: StoryMode): ModeResult | null => p.story[levelId]?.[mode] ?? null;

const starCount = (r: ModeResult | null) => (r ? r.stars.filter(Boolean).length : 0);

export const hasStar = (p: StoryProgress, levelId: string, mode: StoryMode) => starCount(modeResult(p, levelId, mode)) > 0;

export function isWorldUnlocked(p: StoryProgress, world: number): boolean {
  if (world <= 1) return true;
  const prev = CHAPTER1.worlds[world - 2];
  const boss = prev?.levels[prev.levels.length - 1];
  return !!boss && hasStar(p, boss.id, "normal");
}

export function isLevelUnlocked(p: StoryProgress, levelId: string): boolean {
  const level = findLevel(levelId);
  if (!level || !isWorldUnlocked(p, level.world)) return false;
  if (level.n === 1) return true;
  return hasStar(p, `c1.m${level.world}.n${level.n - 1}`, "normal");
}

export function isModeUnlocked(p: StoryProgress, levelId: string, mode: StoryMode): boolean {
  if (!isLevelUnlocked(p, levelId)) return false;
  if (mode === "normal") return true;
  if (mode === "difficile") return hasStar(p, levelId, "normal");
  return hasStar(p, levelId, "difficile");
}

/** Chapter 2 opens once the Countess is beaten in Normal; it has no content yet ("Bientôt"). */
export const isChapterComplete = (p: StoryProgress) => hasStar(p, "c1.m5.n8", "normal");

/** Each star slot takes the colour of the hardest mode where it was won */
export function layeredStars(p: StoryProgress, levelId: string): Array<StoryMode | null> {
  return [0, 1, 2].map((i) => {
    let best: StoryMode | null = null;
    for (const m of MODES) if (modeResult(p, levelId, m)?.stars[i]) best = m;
    return best;
  });
}

export interface StarTotals {
  ivory: number;
  blue: number;
  pink: number;
  max: number;
}

/** A blue star counts as ivory too, a pink one as blue and ivory (nothing is ever lost) */
export function starTotals(p: StoryProgress, levels: StoryLevel[] = ALL_LEVELS): StarTotals {
  const t = { ivory: 0, blue: 0, pink: 0, max: levels.length * 3 };
  for (const l of levels) {
    for (const s of layeredStars(p, l.id)) {
      if (!s) continue;
      t.ivory++;
      if (s !== "normal") t.blue++;
      if (s === "maitre") t.pink++;
    }
  }
  return t;
}

/** Levels passed (at least one Normal star) */
export const levelsDone = (p: StoryProgress, levels: StoryLevel[] = ALL_LEVELS) => levels.filter((l) => hasStar(p, l.id, "normal")).length;

/** The level the player should play next in a world (first not passed), or the boss when all are done */
export function currentLevelOf(p: StoryProgress, world: number): StoryLevel | undefined {
  const w = CHAPTER1.worlds[world - 1];
  if (!w) return undefined;
  return w.levels.find((l) => isLevelUnlocked(p, l.id) && !hasStar(p, l.id, "normal")) ?? w.levels[w.levels.length - 1];
}

/** The furthest unlocked world */
export function currentWorld(p: StoryProgress): number {
  let w = 1;
  for (let i = 2; i <= CHAPTER1.worlds.length; i++) if (isWorldUnlocked(p, i)) w = i;
  return w;
}

export function markSeen(key: string): void {
  update((p) => {
    if (!p.seen.includes(key)) p.seen.push(key);
  });
}

/* ----------------------------------------- Results ----------------------------------------- */

export interface LevelResultInput {
  levelId: string;
  mode: StoryMode;
  stars: Stars;
  success: boolean;
  /** The rating the level was played at */
  e: number;
  /** Elo score for R: 1 win, 0.5 draw, 0 loss (puzzles: share solved cleanly); null = not rated */
  score: number | null;
  moves?: number;
  timeSec?: number;
}

/** Stores a played level (stars only ever add up) and returns the stored last result */
export function recordLevelResult(input: LevelResultInput): LastResult {
  let last!: LastResult;
  update((p) => {
    const before = layeredStars(p, input.levelId);
    const lp = (p.story[input.levelId] ??= {});
    const prev = lp[input.mode] ?? null;
    const prevStars: Stars = prev ? prev.stars : [false, false, false];
    const stars: Stars = [prevStars[0] || input.stars[0], prevStars[1] || input.stars[1], prevStars[2] || input.stars[2]];
    const newStars = stars.filter(Boolean).length - prevStars.filter(Boolean).length;
    const next: ModeResult = { ...(prev ?? {}), stars };
    if (input.success) {
      next.bestE = Math.max(prev?.bestE ?? 0, input.e);
      if (input.moves !== undefined) next.bestMoves = Math.min(prev?.bestMoves ?? Infinity, input.moves);
      if (input.timeSec !== undefined) next.bestTime = Math.min(prev?.bestTime ?? Infinity, Math.round(input.timeSec));
    }
    if (prev || input.stars.some(Boolean)) lp[input.mode] = next;
    const rBefore = p.entrainementLevel.r;
    if (input.score !== null) eloUpdate(p, input.e, input.score);
    last = {
      levelId: input.levelId,
      mode: input.mode,
      success: input.success,
      stars: input.stars,
      newStars,
      before,
      rBefore,
      rAfter: p.entrainementLevel.r,
      seen: false,
      at: Date.now(),
    };
    p.last = last;
  });
  return last;
}

export function markLastSeen(): void {
  update((p) => {
    if (p.last) p.last.seen = true;
  });
}

/* --------------------------------------- Bot game levels ----------------------------------- */

export interface StoryBotLevel {
  levelId: string;
  mode: StoryMode;
  title: string;
  opponentName: string;
  elo: number;
  playstyle: "human_balanced" | "aggressive" | "defensive" | "tricky" | "positional" | "grinder" | "chaotic";
  fen?: string; // custom start (variants, Malachie finale…)
  playerColor: "white" | "black";
  minutes: number;
  increment: number; // 0 = no clock
  hints: boolean;
  takeback: boolean;
  noCaptureUntil?: number; // the bot makes no capture before its Nth move
  dark?: boolean; // Grimault: no move dots, last move, eval bar (Maître: no check either)
  poison?: string; // Odilon in Maître: start square of the bot's poisoned piece
  speaker?: SpeakerId; // whose portrait shows in the game
  look?: VillagerLook;
  botExtraSeconds?: number; // the bot starts with this much more time
  botIncrement?: number; // seconds the bot gains on each of its moves, on top of the increment
  badge?: string; // short rule shown during the game
  objective: string; // shown in the game
}

export interface StoryGameOutcome {
  won: boolean;
  draw: boolean;
  fullMoves: number;
  lostQueen: boolean;
  promoted: boolean;
  usedHint: boolean;
  /** Odilon in Maître: the poisoned piece was taken */
  tookPoison?: boolean;
  /** The player's accuracy, when Stockfish could measure it */
  accuracy?: number;
}

/** Where a piece that started on `start` stands after these moves, or null once it was taken */
export function trackPiece(start: string, ucis: string[]): string | null {
  let sq: string | null = start;
  for (const u of ucis) {
    if (!sq) break;
    if (u.slice(0, 2) === sq) sq = u.slice(2, 4);
    else if (u.slice(2, 4) === sq) sq = null;
  }
  return sq;
}

/** Fischer Random start, the same on both sides; no castling rights (the board uses standard castling) */
function chess960Fen(): string {
  const rank: (string | null)[] = Array(8).fill(null);
  const pick = (squares: number[]) => squares[Math.floor(Math.random() * squares.length)]!;
  const free = () => rank.flatMap((x, i) => (x ? [] : [i]));
  rank[pick([0, 2, 4, 6])] = "b";
  rank[pick([1, 3, 5, 7])] = "b";
  rank[pick(free())] = "q";
  rank[pick(free())] = "n";
  rank[pick(free())] = "n";
  const [a, b, c] = free();
  rank[a!] = "r";
  rank[b!] = "k";
  rank[c!] = "r";
  const black = rank.join("");
  return `${black}/pppppppp/8/8/8/8/PPPPPPPP/${black.toUpperCase()} w - - 0 1`;
}

/** The game to start for a level and mode (freezes E for the day) */
export function botLevelFor(level: GameLevel, mode: StoryMode): StoryBotLevel {
  const elo = freezeLevelElo(level.id, mode);
  const maitre = mode === "maitre";
  const fen0 = (maitre && level.fenMaitre) || level.fen;
  const fen = fen0 === "chess960" ? chess960Fen() : fen0;
  const clock = level.clock ?? (maitre ? { minutes: 10, increment: 0 } : { minutes: 0, increment: 0 });
  return {
    levelId: level.id,
    mode,
    title: level.title,
    opponentName: level.opponentName,
    elo,
    playstyle: level.playstyle as Playstyle,
    ...(fen && fen !== STANDARD ? { fen } : {}),
    playerColor: (maitre && level.playerColorMaitre) || level.playerColor,
    minutes: clock.minutes,
    increment: clock.increment,
    hints: mode !== "maitre",
    takeback: mode === "normal",
    ...(level.noCaptureUntil && !maitre ? { noCaptureUntil: level.noCaptureUntil } : {}),
    ...(level.dark ? { dark: true } : {}),
    ...(level.speaker ? { speaker: level.speaker } : {}),
    ...(level.look ? { look: level.look } : {}),
    ...(maitre && level.poisonMaitre ? { poison: level.poisonMaitre } : {}),
    ...(maitre && level.botExtraSecondsMaitre ? { botExtraSeconds: level.botExtraSecondsMaitre } : {}),
    ...(maitre && level.botIncrementMaitre ? { botIncrement: level.botIncrementMaitre } : {}),
    ...((maitre && level.badgeMaitre) || level.badge ? { badge: (maitre && level.badgeMaitre) || level.badge } : {}),
    objective: level.objective,
  };
}

const STANDARD = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

/** The Countess's first round: the cursed piece, full strength, lost in advance (does not count) */
export function comtesseRound1(mode: StoryMode): StoryBotLevel {
  return {
    levelId: COMTESSE_ROUND1_ID,
    mode,
    title: "La Comtesse · manche 1",
    opponentName: "Comtesse Isolde Vespera",
    elo: 2800,
    playstyle: "positional",
    playerColor: "white",
    minutes: 0,
    increment: 0,
    hints: false,
    takeback: false,
    badge: "Manche 1 : la pièce maudite voit tes coups",
    objective: "Résiste à la pièce maudite. Cette manche ne compte pas.",
  };
}

/** Stars of a game level from its outcome */
export function gameStars(level: GameLevel, mode: StoryMode, o: StoryGameOutcome): { stars: Stars; success: boolean } {
  let success: boolean;
  switch (level.success) {
    case "winKeepQueen":
      success = o.won && !o.lostQueen;
      break;
    case "drawOrWin":
      success = o.won || o.draw;
      break;
    case "winOrHold20":
      success = o.won || o.fullMoves >= 20;
      break;
    default:
      success = o.won;
  }
  // Malachie in Maître: a draw gives the first star only
  const drawOnly = mode === "maitre" && !!level.drawStar1Maitre && o.draw && !o.won;
  if (drawOnly) success = true;
  const full = success && !drawOnly;
  // Second star: no hint (Normal, Difficile); "no big mistake" in Maître, measured as keeping the queen
  const second = full && (mode === "maitre" ? !o.lostQueen || level.bonus.type === "keepQueen" : !o.usedHint);
  let bonus = false;
  const b = level.bonus;
  if (full) {
    if (b.type === "winBefore") bonus = o.won && o.fullMoves < b.moves;
    else if (b.type === "accuracy") bonus = o.won && (o.accuracy !== undefined ? o.accuracy >= b.min : false);
    else if (b.type === "promote") bonus = o.won && o.promoted;
    else if (b.type === "keepQueen") bonus = o.won && !o.lostQueen;
    else if (b.type === "win") bonus = o.won;
    else if (b.type === "holdMoves") bonus = (o.won || o.draw) && o.fullMoves >= b.moves;
  }
  // Odilon in Maître: the poisoned piece costs the third star
  if (mode === "maitre" && level.poisonMaitre && o.tookPoison) bonus = false;
  return { stars: [success, second, bonus], success };
}

export function recordBotLevelResult(level: StoryBotLevel, outcome: StoryGameOutcome): { stars: [boolean, boolean, boolean]; newStars: number } {
  // The Countess's first round never counts: it only moves the story on
  if (level.levelId === COMTESSE_ROUND1_ID) {
    update((p) => {
      p.comtesseRound1 = true;
      p.last = {
        levelId: COMTESSE_ROUND1_ID,
        mode: level.mode,
        success: outcome.won,
        stars: [false, false, false],
        newStars: 0,
        before: [null, null, null],
        rBefore: p.entrainementLevel.r,
        rAfter: p.entrainementLevel.r,
        seen: false,
        at: Date.now(),
      };
    });
    return { stars: [false, false, false], newStars: 0 };
  }
  const def = findLevel(level.levelId);
  if (!def || def.kind !== "game") return { stars: [false, false, false], newStars: 0 };
  const { stars, success } = gameStars(def, level.mode, outcome);
  const last = recordLevelResult({
    levelId: level.levelId,
    mode: level.mode,
    stars,
    success,
    e: level.elo,
    score: outcome.won ? 1 : outcome.draw ? 0.5 : 0,
    moves: outcome.fullMoves,
  });
  return { stars, newStars: last.newStars };
}

/** The accuracy bonus a level asks for, if any */
export function accuracyBonusOf(levelId: string): { min: number; moves: number } | null {
  const def = findLevel(levelId);
  return def && def.kind === "game" && def.bonus.type === "accuracy" ? { min: def.bonus.min, moves: def.bonus.moves } : null;
}

/**
 * Called once Stockfish has measured the won game (or failed to). Gives the third star when the
 * accuracy is high enough, or, without a measure, when the game was won before the fallback move.
 * Returns true when the star was earned.
 */
export function settleAccuracyBonus(level: StoryBotLevel, accuracy: number | null, fullMoves: number): boolean {
  const need = accuracyBonusOf(level.levelId);
  if (!need) return false;
  const earned = accuracy !== null ? accuracy >= need.min : fullMoves < need.moves;
  if (!earned) return false;
  update((p) => {
    const r = p.story[level.levelId]?.[level.mode];
    if (!r || !r.stars[0]) return;
    if (accuracy !== null) r.bestAccuracy = Math.max(r.bestAccuracy ?? 0, Math.round(accuracy));
    if (r.stars[2]) return;
    r.stars = [r.stars[0], r.stars[1], true];
    // Celebrated with the rest of the result when the story screen opens
    if (p.last && p.last.levelId === level.levelId && p.last.mode === level.mode) {
      p.last.stars = [p.last.stars[0], p.last.stars[1], true];
      p.last.newStars += 1;
      p.last.seen = false;
    }
  });
  return true;
}

/** Forget everything (settings, tests) */
export function resetStoryProgress(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
