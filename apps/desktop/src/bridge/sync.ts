import { apiFetch } from "./identity";
import { applyTraining, localTraining, mergeTraining, type TrainingPayload } from "./trainingSync";
import {
  applySynced,
  loadDeleted,
  loadJson,
  loadSavedGames,
  loadSettings,
  saveJson,
  syncedSettings,
  type AppSettings,
  type SavedGameRecord,
  type SyncedSettings,
} from "./storage";

/**
 * End-to-end encrypted sync. The code (20 random bytes) stays on the player's devices; the vault
 * id, the access token and the encryption key are all derived from it, so the server can neither
 * read the data nor guess the code.
 */
const CODE_KEY = "gambitlab_sync_v1";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I, O, 0, 1
const MAX_GAMES = 1000;
const DAY = 86_400_000;

interface SyncState {
  code: string;
  syncedAt?: number;
}
export interface Payload {
  v: 1;
  games: SavedGameRecord[];
  deleted: Record<string, number>;
  settings: SyncedSettings | null;
  /** Story stars, training level and finished lessons (added in 0.7.20) */
  training?: TrainingPayload;
}

export const syncAvailable = (): boolean => Boolean(globalThis.crypto?.subtle);
export const loadSync = (): SyncState | null => loadJson<SyncState>(CODE_KEY);
export const formatCode = (code: string) => code.match(/.{1,4}/g)!.join("-");

/** Accepts what people paste or scan: the bare code, with dashes, or the whole link. */
export function parseCode(text: string): string | null {
  const raw = /#sync=([^&\s]+)/.exec(text)?.[1] ?? text;
  const code = raw.toUpperCase().replace(/[\s-]/g, "");
  return code.length === 32 && [...code].every((c) => ALPHABET.includes(c)) ? code : null;
}

export function createCode(): string {
  // 32 symbols x 5 bits: each random byte gives one unbiased symbol
  return [...crypto.getRandomValues(new Uint8Array(32))].map((b) => ALPHABET[b % 32]).join("");
}

export const linkSync = (code: string) => saveJson(CODE_KEY, { code } satisfies SyncState);
export const unlinkSync = () => saveJson(CODE_KEY, null);

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const toBase64 = (b: Uint8Array) => {
  let s = "";
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(s);
};
const fromBase64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function keysOf(code: string) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "HKDF", false, [
    "deriveBits",
    "deriveKey",
  ]);
  const hkdf = (info: string) => ({
    name: "HKDF",
    hash: "SHA-256",
    salt: new TextEncoder().encode("gambitlab-sync-v1"),
    info: new TextEncoder().encode(info),
  });
  const [id, token, key] = await Promise.all([
    crypto.subtle.deriveBits(hkdf("id"), base, 128),
    crypto.subtle.deriveBits(hkdf("token"), base, 256),
    crypto.subtle.deriveKey(hkdf("key"), base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]),
  ]);
  return { id: hex(id), token: hex(token), key };
}

async function encrypt(key: CryptoKey, payload: Payload): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = new TextEncoder().encode(JSON.stringify(payload));
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain));
  const all = new Uint8Array(12 + cipher.length);
  all.set(iv);
  all.set(cipher, 12);
  return toBase64(all);
}

async function decrypt(key: CryptoKey, data: string): Promise<Payload> {
  const all = fromBase64(data);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.subarray(0, 12) }, key, all.subarray(12));
  return JSON.parse(new TextDecoder().decode(plain)) as Payload;
}

const stampOf = (g: SavedGameRecord) => g.updatedAt ?? g.timestamp ?? 0;

/** Newest version of each game wins; a deletion wins over older versions of that game. */
export function mergePayloads(a: Payload, b: Payload): Payload {
  const deleted: Record<string, number> = {};
  for (const [id, t] of [...Object.entries(a.deleted), ...Object.entries(b.deleted)]) {
    if (Date.now() - t < 365 * DAY) deleted[id] = Math.max(deleted[id] ?? 0, t);
  }
  const games = new Map<string, SavedGameRecord>();
  for (const g of [...a.games, ...b.games]) {
    const known = games.get(g.id);
    if (!known || stampOf(g) > stampOf(known)) games.set(g.id, g);
  }
  for (const [id, t] of Object.entries(deleted)) {
    const g = games.get(id);
    if (g && stampOf(g) <= t) games.delete(id);
    else if (g) delete deleted[id];
  }
  const training = mergeTraining(a.training, b.training);
  const settings =
    (a.settings?.updatedAt ?? -1) >= (b.settings?.updatedAt ?? -1) ? a.settings : b.settings;
  return {
    v: 1,
    games: [...games.values()]
      .sort((x, y) => (y.timestamp ?? 0) - (x.timestamp ?? 0) || (x.id < y.id ? -1 : 1))
      .slice(0, MAX_GAMES),
    deleted: Object.fromEntries(Object.entries(deleted).sort(([x], [y]) => (x < y ? -1 : 1))),
    settings,
    ...(training ? { training } : {}),
  };
}

export const localPayload = (): Payload => ({
  v: 1,
  games: loadSavedGames(),
  deleted: loadDeleted(),
  settings: syncedSettings(loadSettings()),
  ...(localTraining() ? { training: localTraining()! } : {}),
});

let running: Promise<SyncResult> | null = null;
export interface SyncResult {
  games: SavedGameRecord[];
  settings: AppSettings;
}

/** Pull, merge, push. Safe to call often: concurrent calls share one run. */
export function syncNow(serverUrl: string): Promise<SyncResult> {
  running ??= run(serverUrl).finally(() => (running = null));
  return running;
}

async function run(serverUrl: string): Promise<SyncResult> {
  const state = loadSync();
  if (!state) throw new Error("Synchronisation non activée.");
  const { id, token, key } = await keysOf(state.code);
  const url = `${serverUrl.replace(/\/$/, "")}/api/sync/${id}`;
  const headers = { "X-Sync-Token": token };

  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await apiFetch(url, { headers });
    if (!res.ok && res.status !== 404) throw new Error(await errorOf(res));
    let version = 0;
    let remote: Payload | null = null;
    if (res.ok) {
      const body = (await res.json()) as { version: number; data: string };
      version = body.version;
      remote = await decrypt(key, body.data);
    }
    const merged = remote ? mergePayloads(localPayload(), remote) : localPayload();
    const applied = applySynced(merged.games, merged.deleted, merged.settings);
    applyTraining(merged.training);
    // Compare with a normalised remote, so nothing is uploaded when nothing changed
    const normal = remote && mergePayloads(remote, remote);
    if (normal && JSON.stringify(normal) === JSON.stringify(mergePayloads(merged, merged))) {
      return done(state, applied);
    }
    const put = await apiFetch(url, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ version, data: await encrypt(key, mergePayloads(merged, merged)) }),
    });
    if (put.ok) return done(state, applied);
    if (put.status !== 409) throw new Error(await errorOf(put));
  }
  throw new Error("Synchronisation occupée, nouvel essai bientôt.");
}

function done(state: SyncState, result: SyncResult): SyncResult {
  // Unless the player unlinked or changed code meanwhile
  if (loadSync()?.code === state.code) saveJson(CODE_KEY, { code: state.code, syncedAt: Date.now() });
  return result;
}

async function errorOf(res: Response): Promise<string> {
  const body = (await res.json().catch(() => ({}))) as { error?: string };
  return body.error ?? `Synchronisation impossible (${res.status}).`;
}

/** Removes the encrypted copy from the server. */
export async function deleteRemote(serverUrl: string): Promise<void> {
  const state = loadSync();
  if (!state) return;
  const { id, token } = await keysOf(state.code);
  const res = await apiFetch(`${serverUrl.replace(/\/$/, "")}/api/sync/${id}`, {
    method: "DELETE",
    headers: { "X-Sync-Token": token },
  });
  if (!res.ok) throw new Error(await errorOf(res));
}
