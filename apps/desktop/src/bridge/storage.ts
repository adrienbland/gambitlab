export interface SavedGameRecord {
  id: string;
  playedAt: string;
  mode: "bot" | "multiplayer" | "imported";
  whiteName: string;
  blackName: string;
  resultLabel: string;
  openingName?: string;
  pgn: string;
}

const SESSION_KEY = "gambitlab_session_id";
const GAMES_KEY = "gambitlab_saved_games_v1";

/**
 * Unique per-tab session ID so even two tabs on the same PC can play White vs Black seamlessly.
 */
export function getTabSessionId(): string {
  if (typeof window === "undefined") return "server";
  let id = window.sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `sess_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function loadSavedGames(): SavedGameRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GAMES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedGameRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveGameRecord(record: SavedGameRecord): SavedGameRecord[] {
  const existing = loadSavedGames().filter((g) => g.id !== record.id);
  const next = [record, ...existing].slice(0, 50);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(GAMES_KEY, JSON.stringify(next));
  }
  return next;
}
