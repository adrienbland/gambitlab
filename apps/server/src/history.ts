/**
 * What changed in a player's save at each sync, for the admin: a short summary for every sync,
 * and the whole save for the last KEEP_FULL ones (to look at it or put it back).
 * Kept with the account (ON DELETE CASCADE) and listed in the privacy policy with the save itself.
 */
import type Database from "better-sqlite3";

const KEEP_FULL = 10;
const KEEP_ROWS = 500;

interface Save {
  games?: Array<{ id?: string; mode?: string; playerResult?: string; inProgress?: boolean; timestamp?: number }>;
  settings?: Record<string, unknown>;
  training?: {
    r?: number;
    story?: Record<string, Record<string, { stars?: unknown }>>;
    lessons?: Record<string, unknown>;
  };
}

export interface SyncSummary {
  /** Games added and removed */
  gamesAdded: number;
  gamesRemoved: number;
  /** Results of the added games, finished ones only */
  wins: number;
  losses: number;
  draws: number;
  /** Story: stars gained, as "level mode +n" */
  story: string[];
  lessonsAdded: number;
  /** Training rating before → after */
  rating: [number, number] | null;
  /** Settings that changed (names only) */
  settings: string[];
  first: boolean;
}

/** Stars are saved as three ticks, [true, false, true]; older saves may hold a number */
export const starCount = (v: unknown): number => (Array.isArray(v) ? v.filter(Boolean).length : Number(v) || 0);

const starsOf = (s: Save) => {
  const out = new Map<string, number>();
  for (const [level, modes] of Object.entries(s.training?.story ?? {}))
    for (const [mode, v] of Object.entries(modes ?? {})) out.set(`${level} ${mode}`, starCount(v?.stars));
  return out;
};

export function summarize(before: Save | null, after: Save): SyncSummary {
  const old = new Map((before?.games ?? []).map((g) => [g.id, g]));
  const now = new Map((after.games ?? []).map((g) => [g.id, g]));
  const added = [...now.values()].filter((g) => !old.has(g.id));
  const done = added.filter((g) => !g.inProgress);
  const prevStars = before ? starsOf(before) : new Map<string, number>();
  const story: string[] = [];
  for (const [k, n] of starsOf(after)) {
    const gain = n - (prevStars.get(k) ?? 0);
    if (gain > 0) story.push(`${k} +${gain}`);
  }
  const settings: string[] = [];
  const a = before?.settings ?? {};
  const b = after.settings ?? {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (k === "updatedAt") continue;
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) settings.push(k);
  }
  const r0 = before?.training?.r;
  const r1 = after.training?.r;
  return {
    gamesAdded: added.length,
    gamesRemoved: [...old.keys()].filter((id) => !now.has(id)).length,
    wins: done.filter((g) => g.playerResult === "win").length,
    losses: done.filter((g) => g.playerResult === "loss").length,
    draws: done.filter((g) => g.playerResult === "draw").length,
    story,
    lessonsAdded: Math.max(0, Object.keys(after.training?.lessons ?? {}).length - Object.keys(before?.training?.lessons ?? {}).length),
    rating: typeof r0 === "number" && typeof r1 === "number" && Math.round(r0) !== Math.round(r1) ? [Math.round(r0), Math.round(r1)] : null,
    settings,
    first: before === null,
  };
}

export function createHistory(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS user_data_history (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    version INTEGER NOT NULL, at INTEGER NOT NULL, device TEXT, summary TEXT NOT NULL, data TEXT,
    PRIMARY KEY (user_id, version)
  )`);
  const q = {
    add: db.prepare("INSERT OR REPLACE INTO user_data_history (user_id, version, at, device, summary, data) VALUES (?, ?, ?, ?, ?, ?)"),
    // Older full copies are dropped (the summary stays), and very old rows go
    thin: db.prepare(
      "UPDATE user_data_history SET data = NULL WHERE user_id = ? AND data IS NOT NULL AND version NOT IN (SELECT version FROM user_data_history WHERE user_id = ? ORDER BY version DESC LIMIT ?)",
    ),
    trim: db.prepare(
      "DELETE FROM user_data_history WHERE user_id = ? AND version NOT IN (SELECT version FROM user_data_history WHERE user_id = ? ORDER BY version DESC LIMIT ?)",
    ),
    list: db.prepare("SELECT version, at, device, summary, data IS NOT NULL AS full FROM user_data_history WHERE user_id = ? ORDER BY version DESC LIMIT ?"),
    one: db.prepare("SELECT data FROM user_data_history WHERE user_id = ? AND version = ?"),
    perDay: db.prepare("SELECT at FROM user_data_history WHERE at >= ?"),
  };
  return {
    /** Called after a save was accepted (version = the new one) */
    record(userId: string, before: string | null, after: unknown, version: number, device: string | null) {
      try {
        const summary = summarize(before ? (JSON.parse(before) as Save) : null, after as Save);
        q.add.run(userId, version, Date.now(), device, JSON.stringify(summary), JSON.stringify(after));
        q.thin.run(userId, userId, KEEP_FULL);
        q.trim.run(userId, userId, KEEP_ROWS);
      } catch {
        // the history never blocks a save
      }
    },
    list: (userId: string, limit = 100) =>
      (q.list.all(userId, limit) as Array<{ version: number; at: number; device: string | null; summary: string; full: number }>).map((r) => ({
        version: r.version,
        at: r.at,
        device: r.device,
        full: !!r.full,
        summary: JSON.parse(r.summary) as SyncSummary,
      })),
    snapshot: (userId: string, version: number): unknown => {
      const row = q.one.get(userId, version) as { data: string | null } | undefined;
      return row?.data ? (JSON.parse(row.data) as unknown) : null;
    },
    syncTimes: (since: number) => (q.perDay.all(since) as { at: number }[]).map((r) => r.at),
  };
}
export type History = ReturnType<typeof createHistory>;
