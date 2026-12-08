/**
 * The training progress (story stars, training level, finished lessons) carried in the synced
 * save, so it follows the account and the server can show it on the profile and check titles.
 * Read and written straight from localStorage (same keys as story/progress.ts and
 * lessons/progress.ts), and merged so nothing earned on one device is ever lost.
 */
const STORY_KEY = "gambitlab_story_v1";
const LESSONS_KEY = "gambitlab_lessons_v1";

type Slots = [boolean, boolean, boolean];
export interface SyncedModeResult {
  stars: Slots;
  bestE?: number;
  bestMoves?: number;
  bestTime?: number;
}
export interface TrainingPayload {
  r: number;
  games: number;
  set: boolean;
  comtesseRound1?: boolean;
  /** levelId -> mode -> result */
  story: Record<string, Record<string, SyncedModeResult>>;
  /** lessonId -> finished */
  lessons: Record<string, { at: number; perfect: boolean }>;
}

const read = (key: string): Record<string, unknown> | null => {
  try {
    const raw = localStorage.getItem(key);
    const v = raw ? (JSON.parse(raw) as unknown) : null;
    return v && typeof v === "object" ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
};

const isStars = (v: unknown): v is Slots => Array.isArray(v) && v.length === 3 && v.every((x) => typeof x === "boolean");

/** The device's training progress, or undefined when there is none yet */
export function localTraining(): TrainingPayload | undefined {
  const s = read(STORY_KEY);
  const l = read(LESSONS_KEY);
  if (!s && !l) return undefined;
  const lvl = (s?.entrainementLevel ?? {}) as { r?: number; games?: number; set?: boolean };
  const story: TrainingPayload["story"] = {};
  for (const [id, modes] of Object.entries((s?.story ?? {}) as Record<string, Record<string, SyncedModeResult | null>>)) {
    for (const [mode, res] of Object.entries(modes ?? {})) {
      if (!res || !isStars(res.stars)) continue;
      (story[id] ??= {})[mode] = {
        stars: res.stars,
        ...(typeof res.bestE === "number" ? { bestE: res.bestE } : {}),
        ...(typeof res.bestMoves === "number" ? { bestMoves: res.bestMoves } : {}),
        ...(typeof res.bestTime === "number" ? { bestTime: res.bestTime } : {}),
      };
    }
  }
  const lessons = ((l?.done ?? {}) as TrainingPayload["lessons"]) || {};
  return {
    r: typeof lvl.r === "number" ? lvl.r : 800,
    games: typeof lvl.games === "number" ? lvl.games : 0,
    set: !!lvl.set,
    ...(s?.comtesseRound1 ? { comtesseRound1: true } : {}),
    story,
    lessons,
  };
}

const minOf = (a?: number, b?: number) => (a === undefined ? b : b === undefined ? a : Math.min(a, b));
const maxOf = (a?: number, b?: number) => (a === undefined ? b : b === undefined ? a : Math.max(a, b));

/** Union of two progresses: every star and every lesson earned anywhere is kept */
export function mergeTraining(a?: TrainingPayload, b?: TrainingPayload): TrainingPayload | undefined {
  if (!a || !b) return a ?? b;
  const story: TrainingPayload["story"] = {};
  for (const src of [a.story, b.story])
    for (const [id, modes] of Object.entries(src ?? {}))
      for (const [mode, res] of Object.entries(modes ?? {})) {
        const known = story[id]?.[mode];
        const merged: SyncedModeResult = known
          ? {
              stars: [known.stars[0] || res.stars[0], known.stars[1] || res.stars[1], known.stars[2] || res.stars[2]],
              bestE: maxOf(known.bestE, res.bestE),
              bestMoves: minOf(known.bestMoves, res.bestMoves),
              bestTime: minOf(known.bestTime, res.bestTime),
            }
          : { ...res, stars: [...res.stars] as Slots };
        for (const k of ["bestE", "bestMoves", "bestTime"] as const) if (merged[k] === undefined) delete merged[k];
        (story[id] ??= {})[mode] = merged;
      }
  const lessons: TrainingPayload["lessons"] = {};
  for (const src of [a.lessons, b.lessons])
    for (const [id, v] of Object.entries(src ?? {})) {
      const known = lessons[id];
      lessons[id] = known ? { at: Math.min(known.at, v.at), perfect: known.perfect || v.perfect } : { ...v };
    }
  // The training level comes from the side that played the most
  const lead = a.games !== b.games ? (a.games > b.games ? a : b) : a.r >= b.r ? a : b;
  return {
    r: lead.r,
    games: lead.games,
    set: a.set || b.set,
    ...(a.comtesseRound1 || b.comtesseRound1 ? { comtesseRound1: true } : {}),
    story: Object.fromEntries(Object.entries(story).sort(([x], [y]) => (x < y ? -1 : 1))),
    lessons: Object.fromEntries(Object.entries(lessons).sort(([x], [y]) => (x < y ? -1 : 1))),
  };
}

/** Writes a merged progress back on the device, keeping the device-only parts (frozen E, seen...) */
export function applyTraining(t?: TrainingPayload): void {
  if (!t) return;
  try {
    const s = read(STORY_KEY) ?? { frozen: {}, seen: [] };
    const story: Record<string, Record<string, SyncedModeResult>> = {};
    for (const [id, modes] of Object.entries(t.story)) story[id] = { ...modes };
    localStorage.setItem(
      STORY_KEY,
      JSON.stringify({
        ...s,
        entrainementLevel: { r: t.r, games: t.games, set: t.set },
        story,
        ...(t.comtesseRound1 ? { comtesseRound1: true } : {}),
      }),
    );
    localStorage.setItem(LESSONS_KEY, JSON.stringify({ done: t.lessons }));
  } catch {
    // Storage blocked: the progress stays on the account
  }
}
