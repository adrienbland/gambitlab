import type {
  AIProviderMode,
  BotLook,
  BotPlaystyle,
  ChessComProfileResponse,
  PlayerProfile,
} from "@gambitlab/protocol";
import type { BoardTheme } from "../components/Board2D";
import { CHANNEL_KEY, channel, readChannel, scoped, type Channel } from "./channel";
import { isDesktop, nativeExport, nativeRead, nativeWrite } from "./native";
import type { CustomMode } from "../components/CustomModes";
import type { MadeRef } from "./bots";

export type GameMode = "bot" | "multiplayer" | "imported" | "chesscom";
export type PlayerResult = "win" | "loss" | "draw";

export interface SavedGameRecord {
  id: string;
  playedAt: string;
  /** Last change, for sync */
  updatedAt?: number;
  /** Sort key; older records (before v0.4) don't have it */
  timestamp?: number;
  mode: GameMode;
  whiteName: string;
  blackName: string;
  resultLabel: string;
  playerResult?: PlayerResult;
  playerColor?: "white" | "black";
  inProgress?: boolean;
  /** Chess.com: rated game (false: friendly). Unknown for games imported before 0.7.10 */
  rated?: boolean;
  /** The player closed the "Reprendre ta partie" card; it comes back if the game is played again */
  resumeHidden?: boolean;
  /** made, look, level: a bot made by a player (its id, its face, its level that day) */
  bot?: { elo: number; playstyle: BotPlaystyle; made?: string; look?: BotLook; level?: number; counts?: false };
  /** Online opponent's profile picture (icon and colour), since 0.7.7 */
  opponentAvatar?: { avatar: string; color: string; photo?: string | null };
  /** Time left after the last move, to resume a game with its clocks */
  clocks?: { minutes: number; increment: number; whiteMs: number; blackMs: number };
  accuracy?: { white: number; black: number };
  openingName?: string;
  pgn: string;
}

export interface AppSettings {
  /** Last change made by the player, for sync */
  updatedAt?: number;
  // Profile
  name: string;
  avatar: string;
  avatarColor: string;
  bio: string;
  favoriteOpening: string;
  shareChessCom: boolean;
  /** Friends see the last games on the profile page (on unless turned off) */
  shareGames?: boolean;
  chesscom: (Omit<ChessComProfileResponse, "recentGames"> & { syncedAt: number }) | null;
  // Board
  boardTheme: BoardTheme;
  pieceSet: "net" | "classic" | "merida" | "chessnut" | "celtic" | "fantasy" | "spatial" | "papercut" | "mpchess";
  coordinates: boolean;
  showDests: boolean;
  highlightLastMove: boolean;
  animationMs: number;
  notation: "fr" | "en";
  // Game
  botElo: number;
  botPlaystyle: BotPlaystyle;
  /** The opponent is a bot made by a player, instead of a resident */
  botMade?: MadeRef | null;
  botMinutes: number; // 0 = no clock
  botIncrement: number;
  botColor: "white" | "black" | "random";
  botFen: string;
  botHints: boolean;
  botTakeback: boolean;
  botCoach: boolean;
  mpMinutes: number; // 0 = no clock
  mpIncrement: number;
  mpColor: "white" | "black" | "random";
  /** Human-like bots (Maia, server), when the level allows */
  botHuman?: boolean;
  /** Games against and between made bots: they count (levels, results, learning) unless false */
  botCounts?: boolean;
  /** Variant of the friend rooms */
  mpVariant?: "standard" | "kingofthehill" | "3check" | "horde";
  mpFen: string;
  botDelayMs: number;
  showEvalInMatch: boolean;
  autoQueen: boolean;
  /** Play a move during the opponent's turn, sent as soon as they have moved */
  premoves: boolean;
  confirmResign: boolean;
  showBotChat: boolean;
  /** The bot's lines in a band above the board (instead of a small bubble by its name) */
  botChatTop?: boolean;
  /** Bot games: a gentler evaluation bar that does not swing on every exchange */
  calmBar?: boolean;
  /** Mes parties and the Analyser list: leave out the games against bots */
  hideBotGames?: boolean;
  /** "Mes modes": synced with the other settings */
  customModes: CustomMode[];
  // Analysis
  showEngineArrows: boolean;
  coachArrows: boolean;
  /** Analysis: an arrow for the move played, in the colour of its verdict */
  moveArrows: boolean;
  // Sound
  muted: boolean;
  volume: number;
  // Connection & AI (the BYOK key is deliberately NOT stored here)
  serverUrl: string | null;
  aiMode: AIProviderMode;
  localOllamaUrl: string;
  localModel: string;
  byokBaseUrl: string;
  byokModel: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  name: "Joueur",
  avatar: "knight",
  avatarColor: "amber",
  bio: "",
  favoriteOpening: "",
  shareChessCom: true,
  chesscom: null,
  boardTheme: "ink",
  pieceSet: "net",
  coordinates: true,
  showDests: true,
  highlightLastMove: true,
  animationMs: 150,
  notation: "fr",
  botElo: 1400,
  botPlaystyle: "human_balanced",
  botMade: null,
  botMinutes: 0,
  botIncrement: 0,
  botColor: "random",
  botFen: "",
  botHints: true,
  botTakeback: true,
  botCoach: true,
  mpMinutes: 3,
  mpIncrement: 2,
  mpColor: "random",
  mpFen: "",
  botDelayMs: 700,
  showEvalInMatch: true,
  autoQueen: false,
  premoves: true,
  confirmResign: true,
  showBotChat: true,
  botChatTop: true,
  calmBar: true,
  customModes: [],
  showEngineArrows: true,
  coachArrows: true,
  moveArrows: true,
  muted: false,
  volume: 0.8,
  serverUrl: null,
  aiMode: "server_asus",
  localOllamaUrl: "http://127.0.0.1:11434",
  localModel: "qwen3.5:9b",
  byokBaseUrl: "https://api.openai.com/v1",
  byokModel: "gpt-4o-mini",
};

const SESSION_KEY = "gambitlab_session_id";
const GAMES_KEY = "gambitlab_saved_games_v1";
const SETTINGS_KEY = "gambitlab_settings_v1";
const DELETED_KEY = "gambitlab_deleted_v1";
const SCAN_KEY = "gambitlab_last_scan_v1";
// Browser storage is capped (~5 MB); files on disk are not
const MAX_GAMES = isDesktop ? 20_000 : 500;

export function loadJson<T>(key: string): T | null {
  try {
    const raw = isDesktop ? (cache.get(scoped(key)) ?? null) : window.localStorage.getItem(scoped(key));
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Desktop: files in the app data folder, loaded once at startup. Browser: localStorage. */
const cache = new Map<string, string>();
/** Keys whose file could not be read: never overwrite them with defaults. */
const unreadable = new Set<string>();
let writes: Promise<void> = Promise.resolve();

export async function loadNativeStore(): Promise<void> {
  if (!isDesktop) return;
  readChannel(await nativeRead(CHANNEL_KEY).catch(() => null));
  for (const name of [GAMES_KEY, SETTINGS_KEY, SCAN_KEY, DELETED_KEY, "gambitlab_client_v1", "gambitlab_sync_v1", "gambitlab_seen_version_v1", "gambitlab_account_v1", "gambitlab_login_prompt_v1", "gambitlab_reviews_v1", "gambitlab_tour_v1", "gambitlab_account_sync_v1"]) {
    const key = scoped(name);
    try {
      const raw = await nativeRead(key);
      if (raw) cache.set(key, raw);
    } catch (err) {
      unreadable.add(key);
      console.error(`Lecture impossible : ${key}`, err);
    }
  }
}

export function saveJson(key: string, value: unknown): boolean {
  try {
    const raw = JSON.stringify(value);
    if (isDesktop) {
      const file = scoped(key);
      cache.set(file, raw);
      if (!unreadable.has(file)) {
        // One at a time, so an older save can never land after a newer one
        writes = writes
          .then(() => nativeWrite(file, raw))
          .catch((err) => console.error(`Écriture impossible : ${key}`, err));
      }
    } else {
      window.localStorage.setItem(scoped(key), raw);
    }
    return true;
  } catch {
    return false; // quota
  }
}

export const LAST_SCAN_KEY = SCAN_KEY;

/**
 * Unique per-tab session ID so even two tabs on the same PC can play White vs Black seamlessly.
 */
export function getTabSessionId(): string {
  let id = window.sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `sess_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

/** Desktop only: switches channel, then restarts the interface with the other saves. */
export async function setChannel(next: Channel): Promise<void> {
  await writes;
  await nativeWrite(CHANNEL_KEY, JSON.stringify(next));
  window.location.reload();
}
export { channel };

export function loadSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...(loadJson<Partial<AppSettings>>(SETTINGS_KEY) ?? {}) };
}

export function saveSettings(settings: AppSettings): void {
  saveJson(SETTINGS_KEY, settings);
}

export function loadSavedGames(): SavedGameRecord[] {
  const parsed = loadJson<SavedGameRecord[]>(GAMES_KEY);
  return Array.isArray(parsed) ? parsed : [];
}

/** Insert or update (same id), newest first. Drops the oldest games if storage is full. */
export function saveGameRecords(records: SavedGameRecord[]): SavedGameRecord[] {
  const ids = new Set(records.map((r) => r.id));
  const now = Date.now();
  return writeGames([
    ...records.map((r) => ({ ...r, updatedAt: now })),
    ...loadSavedGames().filter((g) => !ids.has(g.id)),
  ]);
}

function writeGames(games: SavedGameRecord[]): SavedGameRecord[] {
  let next = games
    .sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0))
    .slice(0, MAX_GAMES);
  while (!saveJson(GAMES_KEY, next) && next.length > 1) {
    next = next.slice(0, Math.floor(next.length * 0.8));
  }
  return next;
}

/** Ids of deleted games, so that sync does not bring them back. */
export const loadDeleted = (): Record<string, number> => loadJson<Record<string, number>>(DELETED_KEY) ?? {};

function markDeleted(ids: string[]): void {
  const now = Date.now();
  saveJson(DELETED_KEY, { ...loadDeleted(), ...Object.fromEntries(ids.map((id) => [id, now])) });
}

/** Device-specific or sensitive settings stay on the device. */
const DEVICE_ONLY = ["serverUrl", "aiMode", "localOllamaUrl", "localModel", "byokBaseUrl", "byokModel", "muted", "volume"] as const;
export type SyncedSettings = Omit<AppSettings, (typeof DEVICE_ONLY)[number]>;
export function syncedSettings(s: AppSettings): SyncedSettings | null {
  if (!s.updatedAt) return null; // untouched defaults must not overwrite another device
  const copy: Partial<AppSettings> = { ...s };
  for (const k of DEVICE_ONLY) delete copy[k];
  return copy as SyncedSettings;
}

/** Writes the result of a sync without stamping it as a local change. */
export function applySynced(
  games: SavedGameRecord[],
  deleted: Record<string, number>,
  settings: SyncedSettings | null,
): { games: SavedGameRecord[]; settings: AppSettings } {
  saveJson(DELETED_KEY, deleted);
  const current = loadSettings();
  const nextSettings = settings ? { ...current, ...settings } : current;
  if (settings) saveSettings(nextSettings);
  // Games beyond the sync window stay on this device
  const ids = new Set(games.map((g) => g.id));
  const localOnly = loadSavedGames().filter((g) => !ids.has(g.id) && !(g.id in deleted));
  return { games: writeGames([...games, ...localOnly]), settings: nextSettings };
}

export function deleteGameRecord(id: string): SavedGameRecord[] {
  markDeleted([id]);
  const next = loadSavedGames().filter((g) => g.id !== id);
  saveJson(GAMES_KEY, next);
  return next;
}

/** Results; Chess.com games left out by default (the profile shows their ratings apart). */
export function computeStats(games: SavedGameRecord[], withChessCom = false): PlayerProfile["stats"] {
  const done = games.filter((g) => g.playerResult && !g.inProgress && (withChessCom || g.mode !== "chesscom"));
  const count = (r: PlayerResult) => done.filter((g) => g.playerResult === r).length;
  return { games: done.length, wins: count("win"), draws: count("draw"), losses: count("loss") };
}

export function toPublicProfile(s: AppSettings, games: SavedGameRecord[], photo?: string | null): PlayerProfile {
  return {
    avatar: s.avatar,
    color: s.avatarColor,
    // The picture only when chosen as avatar (the server checks it is the player's own)
    ...(s.avatar === "photo" && photo ? { photo } : {}),
    bio: s.bio,
    favoriteOpening: s.favoriteOpening,
    stats: computeStats(games),
    chesscom:
      s.shareChessCom && s.chesscom
        ? { username: s.chesscom.username, ...s.chesscom.ratings }
        : undefined,
  };
}

/** Everything the app keeps on this PC, as one JSON file. Returns a message for the player. */
export async function exportAllData(): Promise<string> {
  const json = JSON.stringify(
    { app: "gambitlab", settings: loadSettings(), games: loadSavedGames() },
    null,
    2,
  );
  if (isDesktop) return `Sauvegarde enregistrée : ${await nativeExport(json)}`;
  const blob = new Blob([json], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `gambitlab-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  return "Sauvegarde téléchargée.";
}

export function importAllData(text: string): { settings: AppSettings; games: SavedGameRecord[] } {
  const data = JSON.parse(text) as {
    app?: string;
    settings?: Partial<AppSettings>;
    games?: SavedGameRecord[];
  };
  if (data.app !== "gambitlab") throw new Error("Ce fichier n'est pas une sauvegarde GambitLab.");
  const settings = { ...loadSettings(), ...(data.settings ?? {}), updatedAt: Date.now() };
  saveSettings(settings);
  const valid = (data.games ?? []).filter((g) => typeof g?.id === "string" && typeof g.pgn === "string");
  return { settings, games: saveGameRecords(valid) };
}

export function clearSavedGames(): void {
  markDeleted(loadSavedGames().map((g) => g.id));
  saveJson(GAMES_KEY, []);
}
