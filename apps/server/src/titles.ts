import type { FastifyInstance } from "fastify";
import {
  LESSON_COUNT,
  STORY_LEVEL_COUNT,
  STORY_LEVELS_PER_WORLD,
  STORY_WORLDS,
  TITLES,
  titleById,
  type MyTitlesResponse,
  type StoryModeId,
  type StorySummary,
  type TitleDef,
  type TitleStatus,
} from "@gambitlab/protocol";
import type { AccountsApi } from "./accounts.js";

/**
 * Titles: which ones a player earned (from their account save, puzzle stats, friends and the
 * titles given by hand), the one they wear, and the admin's grants.
 * The save is written by the player's app: like the rest of the profile, it is trusted.
 */
export interface TitlesApi {
  /** The title a player wears, or null */
  equippedOf: (userId: string) => string | null;
  grants: () => Array<{ userId: string; name: string; titleId: string; at: number }>;
  grant: (who: string, titleId: string) => { ok: true; name: string } | { ok: false; error: string };
  revoke: (userId: string, titleId: string) => void;
}

type ModeResult = { stars?: unknown };
interface Training {
  r?: number;
  set?: boolean;
  story?: Record<string, Record<string, ModeResult>>;
  lessons?: Record<string, unknown>;
}
export interface Save {
  games?: Array<Record<string, unknown>>;
  settings?: Record<string, unknown> | null;
  training?: Training;
}

const MODES: StoryModeId[] = ["normal", "difficile", "maitre"];
const LEVEL_ID = /^c1\.m([1-5])\.n([1-8])$/;
const BOSSES: Array<[string, string]> = [
  ["c1.m1.n8", "Grimault"],
  ["c1.m2.n8", "Séraphine"],
  ["c1.m3.n8", "Odilon"],
  ["c1.m4.n8", "Frère Malachie"],
  ["c1.m5.n6", "Lucien"],
  ["c1.m5.n8", "la Comtesse"],
];

const starsOf = (r: ModeResult | undefined): [boolean, boolean, boolean] | null =>
  r && Array.isArray(r.stars) && r.stars.length === 3 ? (r.stars.map(Boolean) as [boolean, boolean, boolean]) : null;

/** A level won in this mode or a harder one */
function levelWon(story: Training["story"], id: string, mode: StoryModeId): boolean {
  const modes = story?.[id];
  if (!modes) return false;
  return MODES.slice(MODES.indexOf(mode)).some((m) => starsOf(modes[m])?.[0]);
}

function storyStars(story: Training["story"]) {
  let ivory = 0;
  let blue = 0;
  let pink = 0;
  for (const [id, modes] of Object.entries(story ?? {})) {
    if (!LEVEL_ID.test(id)) continue;
    const s = MODES.map((m) => starsOf(modes?.[m]) ?? [false, false, false]);
    for (let i = 0; i < 3; i++) {
      if (s[0]![i] || s[1]![i] || s[2]![i]) ivory++;
      if (s[1]![i] || s[2]![i]) blue++;
      if (s[2]![i]) pink++;
    }
  }
  return { ivory, blue, pink };
}

const allLevels = (world?: number) => {
  const out: string[] = [];
  for (let w = 1; w <= STORY_WORLDS; w++) {
    if (world && w !== world) continue;
    for (let n = 1; n <= STORY_LEVELS_PER_WORLD; n++) out.push(`c1.m${w}.n${n}`);
  }
  return out;
};

/** Story and lessons figures for a profile page, from a parsed account save */
export function storySummary(save: Save): StorySummary | undefined {
  const t = save.training;
  if (!t || typeof t !== "object") return undefined;
  const stars = storyStars(t.story);
  return {
    ...stars,
    max: STORY_LEVEL_COUNT * 3,
    levelsDone: allLevels().filter((id) => levelWon(t.story, id, "normal")).length,
    levelCount: STORY_LEVEL_COUNT,
    bosses: BOSSES.filter(([id]) => levelWon(t.story, id, "normal")).map(([, name]) => name),
    level: t.set && typeof t.r === "number" ? Math.round(t.r) : null,
    lessonsDone: Object.keys(t.lessons ?? {}).length,
    lessonCount: LESSON_COUNT,
  };
}

export function registerTitleRoutes(app: FastifyInstance, { accounts }: { accounts: AccountsApi }): TitlesApi {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`CREATE TABLE IF NOT EXISTS user_titles (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title_id TEXT NOT NULL,
    granted_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, title_id)
  )`);

  const q = {
    save: db.prepare("SELECT data FROM user_data WHERE user_id = ?"),
    equipped: db.prepare("SELECT title FROM users WHERE id = ?"),
    setTitle: db.prepare("UPDATE users SET title = ? WHERE id = ?"),
    granted: db.prepare("SELECT title_id FROM user_titles WHERE user_id = ?"),
    grant: db.prepare("INSERT OR IGNORE INTO user_titles (user_id, title_id, granted_at) VALUES (?, ?, ?)"),
    revoke: db.prepare("DELETE FROM user_titles WHERE user_id = ? AND title_id = ?"),
    allGrants: db.prepare("SELECT t.user_id, u.name, t.title_id, t.granted_at FROM user_titles t JOIN users u ON u.id = t.user_id ORDER BY t.granted_at DESC"),
    byName: db.prepare("SELECT id, name FROM users WHERE id = ? OR lower(name) = lower(?) LIMIT 2"),
  };

  const saveOf = (userId: string): Save => {
    try {
      const row = q.save.get(userId) as { data: string } | undefined;
      return row ? (JSON.parse(row.data) as Save) : {};
    } catch {
      return {};
    }
  };
  const puzzleStats = (userId: string) => {
    try {
      return db.prepare("SELECT rating, games, solved, daily_best, storm_best, survival_best FROM user_puzzle_stats WHERE user_id = ?").get(userId) as
        | { rating: number; games: number; solved: number; daily_best: number; storm_best: number; survival_best: number }
        | undefined;
    } catch {
      return undefined;
    }
  };
  const friendCount = (userId: string): number => {
    try {
      return (db.prepare("SELECT COUNT(*) AS n FROM friendships WHERE (a = ? OR b = ?) AND status = 'accepted'").get(userId, userId) as { n: number }).n;
    } catch {
      return 0;
    }
  };

  /** Every title with earned / progress for one player */
  const statusOf = (userId: string): TitleStatus[] => {
    const save = saveOf(userId);
    const games = (Array.isArray(save.games) ? save.games : []).filter(
      (g) => g && typeof g === "object" && !g.inProgress && (g.mode === "bot" || g.mode === "multiplayer"),
    );
    const won = games.filter((g) => g.playerResult === "win");
    // Not the bots players make: one can be told to give its pieces away
    const botBest = Math.max(0, ...won.filter((g) => g.mode === "bot" && !(g.bot as { made?: unknown } | undefined)?.made).map((g) => Number((g.bot as { elo?: unknown } | undefined)?.elo) || 0));
    const bestAccuracy = Math.max(
      0,
      ...won.map((g) => {
        const acc = g.accuracy as Record<string, unknown> | undefined;
        const v = acc && typeof g.playerColor === "string" ? Number(acc[g.playerColor]) : 0;
        return Number.isFinite(v) ? v : 0;
      }),
    );
    const cc = save.settings?.chesscom as { ratings?: Record<string, unknown> } | undefined;
    const ccBest = Math.max(0, ...Object.values(cc?.ratings ?? {}).map((v) => (typeof v === "number" ? v : 0)));
    const story = save.training?.story;
    const lessonIds = Object.keys(save.training?.lessons ?? {});
    const stars = storyStars(story);
    const ps = puzzleStats(userId);
    const granted = new Set((q.granted.all(userId) as { title_id: string }[]).map((r) => r.title_id));

    const count = (cur: number, goal: number): Pick<TitleStatus, "earned" | "progress"> => ({ earned: cur >= goal, progress: [Math.min(cur, goal), goal] });
    const check = (t: TitleDef): Pick<TitleStatus, "earned" | "progress"> => {
      const r = t.rule;
      switch (r.kind) {
        case "account":
          return { earned: true };
        case "games":
          return count(games.length, r.n);
        case "wins":
          return count(won.length, r.n);
        case "friendWins":
          return count(won.filter((g) => g.mode === "multiplayer").length, r.n);
        case "botWin":
          return { earned: botBest >= r.elo, ...(botBest ? { progress: [Math.min(botBest, r.elo), r.elo] as [number, number] } : {}) };
        case "accuracy":
          return { earned: bestAccuracy >= r.n };
        case "friends":
          return count(friendCount(userId), r.n);
        case "puzzleRating":
          // No rating before the first rated puzzle (everyone starts at 1 000)
          return ps && ps.games > 0 ? count(Math.round(ps.rating), r.n) : { earned: false };
        case "puzzlesSolved":
          return count(ps?.solved ?? 0, r.n);
        case "dailyStreak":
          return count(ps?.daily_best ?? 0, r.n);
        case "storm":
          return count(ps?.storm_best ?? 0, r.n);
        case "survival":
          return count(ps?.survival_best ?? 0, r.n);
        case "lessons":
          return count(lessonIds.filter((id) => !r.prefix || id.startsWith(r.prefix)).length, r.n);
        case "storyLevel":
          return { earned: levelWon(story, r.level, r.mode) };
        case "storyWorld": {
          const ids = allLevels(r.world);
          return count(ids.filter((id) => levelWon(story, id, r.mode)).length, ids.length);
        }
        case "storyAll":
          return count(allLevels().filter((id) => levelWon(story, id, r.mode)).length, STORY_LEVEL_COUNT);
        case "storyStars":
          return count(stars[r.color], r.n);
        case "chesscom":
          return { earned: ccBest >= r.n, ...(ccBest ? { progress: [Math.min(ccBest, r.n), r.n] as [number, number] } : {}) };
        case "grant":
          return { earned: false };
      }
    };
    return TITLES.map((t) => ({ id: t.id, ...check(t), ...(granted.has(t.id) ? { earned: true } : {}) }));
  };

  const equippedOf = (userId: string): string | null => {
    const id = (q.equipped.get(userId) as { title: string | null } | undefined)?.title ?? null;
    return titleById(id) ? id : null;
  };

  app.get("/api/me/titles", { preHandler: requireUser }, async (request, reply): Promise<MyTitlesResponse> => {
    const me = userIdOf(request);
    const titles = statusOf(me);
    let equipped = equippedOf(me);
    // A title that is no longer earned (a grant taken back) is taken off
    if (equipped && !titles.find((t) => t.id === equipped)?.earned) {
      q.setTitle.run(null, me);
      equipped = null;
    }
    reply.header("Cache-Control", "no-store");
    return { equipped, titles };
  });

  app.put<{ Body: { id?: unknown } }>("/api/me/title", { preHandler: requireUser, bodyLimit: 1024 }, async (request, reply) => {
    const me = userIdOf(request);
    const id = request.body?.id;
    if (id === null) {
      q.setTitle.run(null, me);
      return { equipped: null };
    }
    if (typeof id !== "string" || !titleById(id)) return reply.status(400).send({ error: "Titre inconnu." });
    if (!statusOf(me).find((t) => t.id === id)?.earned) return reply.status(403).send({ error: "Tu n'as pas encore ce titre." });
    q.setTitle.run(id, me);
    return { equipped: id };
  });

  return {
    equippedOf,
    grants: () =>
      (q.allGrants.all() as { user_id: string; name: string; title_id: string; granted_at: number }[]).map((r) => ({
        userId: r.user_id,
        name: r.name,
        titleId: r.title_id,
        at: r.granted_at,
      })),
    grant: (who, titleId) => {
      if (!titleById(titleId)) return { ok: false, error: "Titre inconnu." };
      const found = q.byName.all(who.trim(), who.trim()) as { id: string; name: string }[];
      if (found.length !== 1) return { ok: false, error: found.length ? "Plusieurs joueurs ont ce pseudo : donne l'identifiant." : "Joueur introuvable." };
      q.grant.run(found[0]!.id, titleId, Date.now());
      return { ok: true, name: found[0]!.name };
    },
    revoke: (userId, titleId) => {
      q.revoke.run(userId, titleId);
      if (equippedOf(userId) === titleId) q.setTitle.run(null, userId);
    },
  };
}
