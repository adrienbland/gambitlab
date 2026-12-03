import type { GameReviewResponse } from "@gambitlab/protocol";
import { isDesktop } from "./native";
import { loadJson, saveJson } from "./storage";

/**
 * Game reviews kept on the device: a game already analysed opens instantly, even after a
 * restart. Bumped when the review changes (depth, accuracy formula) so old ones are redone.
 */
export const REVIEW_CACHE_KEY = "gambitlab_reviews_v1";
export const REVIEW_VERSION = 2;
const VERSION = REVIEW_VERSION;
// Browser storage is small (about 5 MB); files on disk are not
const MAX = isDesktop ? 150 : 25;

type Store = Record<string, { at: number; v: number; review: GameReviewResponse }>;

/** Same moves, same key: headers and spacing do not matter. */
export function keyOf(pgn: string): string {
  const moves = pgn.replace(/\[[^\]]*\]/g, "").replace(/\{[^}]*\}/g, "").replace(/\s+/g, " ").trim();
  let h = 0x811c9dc5;
  for (let i = 0; i < moves.length; i++) h = Math.imul(h ^ moves.charCodeAt(i), 0x01000193);
  return `${(h >>> 0).toString(16)}-${moves.length}`;
}

export function cachedReview(pgn: string): GameReviewResponse | null {
  const hit = loadJson<Store>(REVIEW_CACHE_KEY)?.[keyOf(pgn)];
  return hit && hit.v === VERSION ? hit.review : null;
}

/** Several games at once, reading the store a single time. */
export function cachedReviews(pgns: string[]): Map<string, GameReviewResponse> {
  const store = loadJson<Store>(REVIEW_CACHE_KEY) ?? {};
  const out = new Map<string, GameReviewResponse>();
  for (const pgn of pgns) {
    const hit = store[keyOf(pgn)];
    if (hit && hit.v === VERSION) out.set(pgn, hit.review);
  }
  return out;
}

export function cacheReview(pgn: string, review: GameReviewResponse): void {
  const store = loadJson<Store>(REVIEW_CACHE_KEY) ?? {};
  store[keyOf(pgn)] = { at: Date.now(), v: VERSION, review };
  const keys = Object.keys(store).sort((a, b) => store[b]!.at - store[a]!.at);
  for (const k of keys.slice(MAX)) delete store[k];
  // Full storage: drop the oldest half and try again
  if (!saveJson(REVIEW_CACHE_KEY, store)) {
    for (const k of keys.slice(Math.floor(keys.length / 2))) delete store[k];
    saveJson(REVIEW_CACHE_KEY, store);
  }
}

/** Every review on this device, by key (for the account backup). */
export function allCachedReviews(): Map<string, GameReviewResponse> {
  const store = loadJson<Store>(REVIEW_CACHE_KEY) ?? {};
  return new Map(Object.entries(store).filter(([, h]) => h.v === VERSION).map(([k, h]) => [k, h.review]));
}

/** Stores a review that came from the account, under its key. */
export function cacheReviewByKey(key: string, review: GameReviewResponse): void {
  const store = loadJson<Store>(REVIEW_CACHE_KEY) ?? {};
  if (store[key]?.v === VERSION) return;
  store[key] = { at: Date.now(), v: VERSION, review };
  const keys = Object.keys(store).sort((a, b) => store[b]!.at - store[a]!.at);
  for (const k of keys.slice(MAX)) delete store[k];
  saveJson(REVIEW_CACHE_KEY, store);
}
