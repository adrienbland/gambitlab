/** Calls to the admin API (same site, the session cookie goes along). */
export class SignedOut extends Error {}
let signedOut = () => {};
/** What to do when the session ended (show the sign-in) */
export const onSignedOut = (f: () => void) => {
  signedOut = f;
};

export async function api<T>(path: string, body?: unknown, method?: string): Promise<T> {
  const res = await fetch(`/admin/api/${path}`, {
    method: method ?? (body === undefined ? "GET" : "POST"),
    credentials: "same-origin",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 401 && path !== "login") {
    signedOut();
    throw new SignedOut();
  }
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error ?? `Erreur ${res.status}`);
  return data;
}

// ---------------------------------------------------------------------------- shapes
export interface UserRow {
  id: string;
  name: string;
  tag: string;
  avatar: string;
  color: string;
  photo_v: number;
  title: string | null;
  created_at: number;
  last_seen: number;
  must_rename: number;
  synced_at: number | null;
  games: number;
  training_r: number | null;
  providers: string | null;
  devices: number;
  titles: number;
  puzzle_r: number | null;
  note: string | null;
  ratings: Record<string, { r: number; games: number }>;
}

export interface GameRow {
  id: string;
  at: number;
  mode: string;
  white: string;
  black: string;
  result: string;
  playerResult: "win" | "loss" | "draw" | null;
  playerColor: "white" | "black" | null;
  inProgress: boolean;
  bot: number | null;
  opening: string;
  hasPgn: boolean;
}

export interface SyncSummary {
  gamesAdded: number;
  gamesRemoved: number;
  wins: number;
  losses: number;
  draws: number;
  story: string[];
  lessonsAdded: number;
  rating: [number, number] | null;
  settings: string[];
  first: boolean;
}

export interface UserDetail {
  user: { id: string; name: string; tag: string; avatar: string; color: string; photo_v: number; title: string | null; created_at: number; last_seen: number; must_rename: number; name_changed_at: number | null };
  identities: { provider: string; login: string }[];
  sessions: { device: string; created_at: number; expires_at: number }[];
  devices: { client: string; first_seen: number; last_seen: number; version: string | null; platform: string | null; ips: string[]; requests: number; errors: number; blocked: string | null }[];
  ratings: { category: string; r: number; rd: number; games: number; updated_at: number }[];
  puzzles: { rating: number; games: number; solved: number; failed: number; daily_streak: number; daily_best: number; storm_best: number; survival_best: number } | null;
  puzzleAttempts: { puzzle_id: string; at: number; success: number; mode: string }[];
  titles: { granted: { title_id: string; granted_at: number }[]; equipped: string | null };
  friends: { status: string; created_at: number; id: string; name: string; tag: string }[];
  messages: { sent: number; received: number; reported: number };
  reported: { id: string; from_id: string; to_id: string; body: string; created_at: number }[];
  reviews: number;
  games: GameRow[];
  record: { total: number; wins: number; losses: number; draws: number; byMode: [string, number][] };
  training: {
    stars: number;
    worlds: Record<string, { normal: number; difficile: number; maitre: number; levels: number }>;
    lessons: { id: string; at: number; perfect: boolean }[];
    trainingRating: number | null;
    trainingGames: number;
  } | null;
  settings: Record<string, unknown> | null;
  history: { version: number; at: number; device: string | null; full: boolean; summary: SyncSummary }[];
  note: { note: string; updated_at: number } | null;
  audit: { at: number; action: string; detail: string | null }[];
  activeDays: string[];
}

export interface Stats {
  days: string[];
  series: Record<"signups" | "active" | "games" | "syncs", Record<string, number>>;
  kpi: { accounts: number; active1: number; active7: number; active30: number; games: number; games7: number; devices7: number; rated: number };
  modes: [string, number][];
  versions: [string, number][];
  platforms: { platform: string | null; n: number }[];
  top: { id: string; name: string; tag: string; category: string; r: number; games: number }[];
}

export interface AuditRow {
  at: number;
  action: string;
  user_id: string | null;
  detail: string | null;
  name: string | null;
  tag: string | null;
}

// ---------------------------------------------------------------------------- words
export const MODE_LABEL: Record<string, string> = { bot: "Bot", multiplayer: "En ligne", imported: "Importée", chesscom: "Chess.com" };
export const CATEGORY_LABEL: Record<string, string> = { bullet: "Bullet", blitz: "Blitz", rapid: "Rapide", classical: "Classique" };
export const ACTION_LABEL: Record<string, string> = {
  view: "Fiche consultée",
  export: "Export des données",
  rename: "Pseudo changé",
  force_rename: "Nouveau pseudo imposé",
  tag: "Numéro changé",
  note: "Note modifiée",
  logout_all: "Déconnecté partout",
  block: "Compte bloqué",
  unblock: "Compte débloqué",
  restore: "Données restaurées",
  delete: "Compte supprimé",
  release: "Version",
  block_device: "Appareil bloqué",
  unblock_device: "Appareil débloqué",
  title_grant: "Titre donné",
  title_revoke: "Titre retiré",
  photo_removed: "Photo supprimée",
  login: "Connexion admin",
  report_dismissed: "Signalement classé",
  report_deleted: "Message supprimé",
  alerts: "Alertes réglées",
  backup: "Sauvegarde de la base",
  puzzle_disabled: "Problème retiré",
  puzzle_enabled: "Problème remis",
  daily: "Problème du jour choisi",
};
export const PROVIDER_LABEL: Record<string, string> = { google: "Google", discord: "Discord", github: "GitHub", lichess: "Lichess", microsoft: "Microsoft", apple: "Apple" };

const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
/** "il y a 4 min", "hier", "il y a 3 jours" */
export function ago(t: number | null | undefined): string {
  if (!t) return "jamais";
  const s = (t - Date.now()) / 1000;
  const abs = Math.abs(s);
  if (abs < 60) return "à l'instant";
  if (abs < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(s / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(s / 86400), "day");
  return rtf.format(Math.round(s / (86400 * 30)), "month");
}
export const date = (t: number | null | undefined) => (t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "–");
export const dateTime = (t: number | null | undefined) => (t ? new Date(t).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "–");

/** What a sync changed, in one line */
export function syncText(s: SyncSummary): string {
  const parts: string[] = [];
  if (s.first) parts.push("première synchro");
  if (s.gamesAdded) parts.push(`+${s.gamesAdded} partie${s.gamesAdded > 1 ? "s" : ""}${s.wins + s.losses + s.draws ? ` (${s.wins} V, ${s.draws} N, ${s.losses} D)` : ""}`);
  if (s.gamesRemoved) parts.push(`−${s.gamesRemoved} partie${s.gamesRemoved > 1 ? "s" : ""}`);
  if (s.story.length) parts.push(`histoire : ${s.story.slice(0, 3).join(", ")}${s.story.length > 3 ? "…" : ""}`);
  if (s.lessonsAdded) parts.push(`+${s.lessonsAdded} cours`);
  if (s.rating) parts.push(`Elo d'entraînement ${s.rating[0]} → ${s.rating[1]}`);
  if (s.settings.length) parts.push(`réglages : ${s.settings.slice(0, 4).join(", ")}${s.settings.length > 4 ? "…" : ""}`);
  return parts.join(" · ") || "rien de visible (fusion)";
}

export interface DeviceRow {
  client: string;
  name?: string;
  version?: string;
  firstSeen: number;
  lastSeen: number;
  requests: number;
  errors: number;
  games: number;
  ips?: string[];
  account: { id: string; name: string; tag: string } | null;
  blocked: string | null;
}

export interface DeviceDetail {
  stat: Omit<DeviceRow, "account" | "blocked"> | null;
  account: { id: string; name: string; tag: string } | null;
  blocked: { id: string; reason: string; at?: number } | null;
  days: Record<string, { requests: number; errors: number; games: number }>;
  events: { t: number; kind: string; route?: string; status?: number; detail?: string; version?: string; name?: string }[];
}

export const EVENT_LABEL: Record<string, string> = {
  http: "Requête",
  room_create: "Salle créée",
  room_join: "Salle rejointe",
  game_start: "Début de partie en ligne",
  game_end: "Fin de partie en ligne",
  rejected: "Refusé",
  disconnect: "Déconnexion",
  blocked: "Bloqué",
  unblocked: "Débloqué",
  engine_failure: "Moteur bloqué",
  message_report: "Message signalé",
};
