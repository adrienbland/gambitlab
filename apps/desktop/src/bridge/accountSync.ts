import { authed } from "./account";
import { applySynced, loadJson, saveJson } from "./storage";
import { applyTraining } from "./trainingSync";
import { localPayload, mergePayloads, type Payload, type SyncResult } from "./sync";
import type { GameReviewResponse } from "@gambitlab/protocol";
import { allCachedReviews, cacheReviewByKey, keyOf, REVIEW_VERSION } from "./reviewCache";

/**
 * The player's save kept with their account: games, profile (pseudo, avatar, presentation,
 * Chess.com) and settings. Signing in on another device brings it all back; every change is
 * sent a few seconds later. Same merge as the device sync: newest version of each game wins.
 */
const STATE_KEY = "gambitlab_account_sync_v1";
interface State {
  /** The account this device last synced with */
  userId: string;
  syncedAt: number;
}
export const accountSyncState = () => loadJson<State>(STATE_KEY);

let running: Promise<SyncResult> | null = null;
/** Pull, merge, push. Concurrent calls share one run. */
export function accountSyncNow(serverUrl: string, userId: string): Promise<SyncResult> {
  running ??= run(serverUrl, userId).finally(() => (running = null));
  return running;
}

async function run(serverUrl: string, userId: string): Promise<SyncResult> {
  // First sync of this account on this device: the account's profile and settings win over
  // the ones of the device (a fresh install must not overwrite the pseudo kept on the account)
  const first = accountSyncState()?.userId !== userId;
  for (let attempt = 0; attempt < 4; attempt++) {
    const remote = await authed<{ version: number; data: Payload | null }>(serverUrl, "/api/me/data");
    const local = localPayload();
    let merged = remote.data ? mergePayloads(local, remote.data) : mergePayloads(local, local);
    if (first && remote.data?.settings) merged = { ...merged, settings: remote.data.settings };
    const applied = applySynced(merged.games, merged.deleted, merged.settings);
    applyTraining(merged.training);
    const normal = remote.data && mergePayloads(remote.data, remote.data);
    if (normal && JSON.stringify(normal) === JSON.stringify(merged)) return done(userId, applied);
    try {
      await authed(serverUrl, "/api/me/data", { method: "PUT", body: JSON.stringify({ version: remote.version, data: merged }) });
      return done(userId, applied);
    } catch (err) {
      if ((err as { status?: number }).status !== 409) throw err;
    }
  }
  throw new Error("Sauvegarde du compte occupée, nouvel essai bientôt.");
}

function done(userId: string, result: SyncResult): SyncResult {
  saveJson(STATE_KEY, { userId, syncedAt: Date.now() } satisfies State);
  return result;
}

// ------------------------------------------------------------------ Game reviews
// Kept one by one with the account: a game analysed on one device opens analysed on the others.

/** Sends one review (after it is computed); failures are retried at the next sync. */
export async function pushReview(serverUrl: string, pgn: string, review: GameReviewResponse): Promise<void> {
  await authed(serverUrl, `/api/me/reviews/${keyOf(pgn)}`, { method: "PUT", body: JSON.stringify({ v: REVIEW_VERSION, review }) });
}

/** The account's review of this game, if any (and of the current format). */
export async function fetchReview(serverUrl: string, pgn: string): Promise<GameReviewResponse | null> {
  try {
    const r = await authed<{ v: number; review: GameReviewResponse }>(serverUrl, `/api/me/reviews/${keyOf(pgn)}`);
    if (r.v !== REVIEW_VERSION) return null;
    cacheReviewByKey(keyOf(pgn), r.review);
    return r.review;
  } catch {
    return null;
  }
}

/**
 * Both ways, a few at a time: reviews made here go up, the account's ones come down (so the
 * level played shows in Mes parties without reopening each game).
 */
export async function syncReviews(serverUrl: string, max = 25): Promise<number> {
  const remote = new Set(await authed<string[]>(serverUrl, "/api/me/reviews"));
  const local = allCachedReviews();
  let moved = 0;
  for (const [key, review] of local) {
    if (moved >= max) break;
    if (remote.has(key)) continue;
    await authed(serverUrl, `/api/me/reviews/${key}`, { method: "PUT", body: JSON.stringify({ v: REVIEW_VERSION, review }) });
    moved++;
  }
  for (const key of remote) {
    if (moved >= max) break;
    if (local.has(key)) continue;
    const r = await authed<{ v: number; review: GameReviewResponse }>(serverUrl, `/api/me/reviews/${key}`).catch(() => null);
    if (r?.v === REVIEW_VERSION) cacheReviewByKey(key, r.review);
    moved++;
  }
  return moved;
}
