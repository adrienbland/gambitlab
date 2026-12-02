import type {
  AIProviderMode,
  BotPlaystyle,
  ChessComProfileResponse,
  PlayerProfile,
} from "@gambitlab/protocol";
import type { BoardTheme } from "../components/Board2D";
import { isDesktop, nativeExport, nativeRead, nativeWrite } from "./native";

export type GameMode = "bot" | "multiplayer" | "imported" | "chesscom";
export type PlayerResult = "win" | "loss" | "draw";

export interface SavedGameRecord {
  id: string;
  playedAt: string;
  /** Sort key; older records (before v0.4) don't have it */
  timestamp?: number;
  mode: GameMode;
  whiteName: string;
  blackName: string;
  resultLabel: string;
  playerResult?: PlayerResult;
  playerColor?: "white" | "black";
  inProgress?: boolean;
  bot?: { elo: number; playstyle: BotPlaystyle };
  accuracy?: { white: number; black: number };
  openingName?: string;
  pgn: string;
}

export interface AppSettings {
  // Profile
  name: string;
  avatar: string;
  avatarColor: string;
  bio: string;
  favoriteOpening: string;
  shareChessCom: boolean;
  chesscom: (Omit<ChessComProfileResponse, "recentGames"> & { syncedAt: number }) | null;
  // Board
  boardTheme: BoardTheme;
  coordinates: boolean;
  showDests: boolean;
  highlightLastMove: boolean;
  animationMs: number;
  notation: "fr" | "en";
  // Game
  botElo: number;
  botPlaystyle: BotPlaystyle;
  botTimeIdx: number;
  mpTimeIdx: number;
  botDelayMs: number;
  showEvalInMatch: boolean;
  autoQueen: boolean;
  confirmResign: boolean;
  showBotChat: boolean;
  // Analysis
  showEngineArrows: boolean;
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
  boardTheme: "emerald",
  coordinates: true,
  showDests: true,
  highlightLastMove: true,
  animationMs: 150,
  notation: "fr",
  botElo: 1400,
  botPlaystyle: "human_balanced",
  botTimeIdx: 0,
  mpTimeIdx: 2,
  botDelayMs: 700,
  showEvalInMatch: true,
  autoQueen: false,
  confirmResign: true,
  showBotChat: true,
  showEngineArrows: true,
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
const SCAN_KEY = "gambitlab_last_scan_v1";
// Browser storage is capped (~5 MB); files on disk are not
const MAX_GAMES = isDesktop ? 20_000 : 500;

export function loadJson<T>(key: string): T | null {
  try {
    const raw = isDesktop ? (cache.get(key) ?? null) : window.localStorage.getItem(key);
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
  for (const key of [GAMES_KEY, SETTINGS_KEY, SCAN_KEY, "gambitlab_client_v1"]) {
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
      cache.set(key, raw);
      if (!unreadable.has(key)) {
        // One at a time, so an older save can never land after a newer one
        writes = writes
          .then(() => nativeWrite(key, raw))
          .catch((err) => console.error(`Écriture impossible : ${key}`, err));
      }
    } else {
      window.localStorage.setItem(key, raw);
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
  let next = [...records, ...loadSavedGames().filter((g) => !ids.has(g.id))]
    .sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0))
    .slice(0, MAX_GAMES);
  while (!saveJson(GAMES_KEY, next) && next.length > 1) {
    next = next.slice(0, Math.floor(next.length * 0.8));
  }
  return next;
}

export function deleteGameRecord(id: string): SavedGameRecord[] {
  const next = loadSavedGames().filter((g) => g.id !== id);
  saveJson(GAMES_KEY, next);
  return next;
}

export function computeStats(games: SavedGameRecord[]): PlayerProfile["stats"] {
  const done = games.filter((g) => g.playerResult && g.mode !== "chesscom");
  const count = (r: PlayerResult) => done.filter((g) => g.playerResult === r).length;
  return { games: done.length, wins: count("win"), draws: count("draw"), losses: count("loss") };
}

export function toPublicProfile(s: AppSettings, games: SavedGameRecord[]): PlayerProfile {
  return {
    avatar: s.avatar,
    color: s.avatarColor,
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
  const settings = { ...loadSettings(), ...(data.settings ?? {}) };
  saveSettings(settings);
  const valid = (data.games ?? []).filter((g) => typeof g?.id === "string" && typeof g.pgn === "string");
  return { settings, games: saveGameRecords(valid) };
}

export function clearSavedGames(): void {
  saveJson(GAMES_KEY, []);
}
