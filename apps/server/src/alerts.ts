/**
 * Alerts on Adrien's phone through his own ntfy server (homelab, port 8082, reached from the
 * container as host.docker.internal). Off until turned on in the admin hub, where the topic is
 * chosen; settings in data/alerts.json. Checked every minute, each kind with a quiet time so a
 * burst sends one alert, not fifty.
 */
import fs from "node:fs";
import path from "node:path";
import type Database from "better-sqlite3";
import type { Messages } from "./messages.js";
import type { Monitor } from "./monitor.js";

export const ALERT_KINDS = {
  signup: "Nouvelle inscription",
  report: "Message signalé",
  contact: "Message de contact",
  errors: "Vague d'erreurs (20 en 10 min)",
  engine: "Moteur d'échecs en panne",
  login: "Tentatives de connexion admin ratées",
} as const;
export type AlertKind = keyof typeof ALERT_KINDS;

export interface AlertSettings {
  enabled: boolean;
  /** ntfy server, as the container sees it */
  url: string;
  /** The same server as the phone reaches it (shown in the subscription steps) */
  publicUrl: string;
  topic: string;
  /** Discord channel webhook (secret: never sent back to the page) */
  discord: string;
  /** Telegram bot token and the chat to write to (the token is secret too) */
  telegramToken: string;
  telegramChat: string;
  kinds: Record<AlertKind, boolean>;
}

const DEFAULTS: AlertSettings = {
  enabled: false,
  url: process.env.NTFY_URL ?? "http://host.docker.internal:8082",
  publicUrl: process.env.NTFY_PUBLIC_URL ?? "",
  topic: "",
  discord: "",
  telegramToken: "",
  telegramChat: "",
  kinds: { signup: true, report: true, contact: true, errors: true, engine: true, login: true },
};

export function createAlerts(file: string, deps: { db: Database.Database; monitor: Monitor; messages: Messages; test: boolean }) {
  const read = (): AlertSettings => {
    try {
      const saved = JSON.parse(fs.readFileSync(file, "utf8")) as Partial<AlertSettings>;
      return { ...DEFAULTS, ...saved, kinds: { ...DEFAULTS.kinds, ...(saved.kinds ?? {}) } };
    } catch {
      return DEFAULTS;
    }
  };
  const save = (s: AlertSettings) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(`${file}.tmp`, JSON.stringify(s), { mode: 0o600 });
    fs.renameSync(`${file}.tmp`, file);
  };
  const lastSent = new Map<AlertKind, number>();
  const sent: Array<{ at: number; kind: AlertKind | "test"; title: string; ok: boolean }> = [];

  /** Is at least one way to reach the phone set? */
  const hasChannel = (s: AlertSettings) => !!s.topic || !!s.discord || (!!s.telegramToken && !!s.telegramChat);

  /** One alert to every channel set (ntfy, Discord, Telegram); true if one of them took it */
  async function send(kind: AlertKind | "test", title: string, message: string, priority = 3, force = false): Promise<boolean> {
    const s = read();
    if (!force && (!s.enabled || (kind !== "test" && !s.kinds[kind]))) return false;
    if (!hasChannel(s)) return false;
    const head = deps.test ? `[test] ${title}` : title;
    const post = async (url: string, body: unknown) => {
      try {
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(6000) });
        return res.ok;
      } catch {
        return false;
      }
    };
    const tries: Promise<boolean>[] = [];
    // JSON publishing: accents and emoji go through untouched
    if (s.topic) tries.push(post(s.url.replace(/\/$/, ""), { topic: s.topic, title: head, message, priority, tags: ["chess_pawn"], click: "https://gambitlab.fr/admin" }));
    if (s.discord) tries.push(post(s.discord, { username: "GambitLab", content: `**${head}**\n${message}\n<https://gambitlab.fr/admin>` }));
    if (s.telegramToken && s.telegramChat)
      tries.push(post(`https://api.telegram.org/bot${s.telegramToken}/sendMessage`, { chat_id: s.telegramChat, text: `${head}\n${message}\nhttps://gambitlab.fr/admin`, disable_web_page_preview: true }));
    const results = await Promise.all(tries);
    const ok = results.some(Boolean);
    sent.unshift({ at: Date.now(), kind, title: results.length > 1 && !results.every(Boolean) ? `${title} (un canal a échoué)` : title, ok });
    sent.length = Math.min(sent.length, 30);
    return ok;
  }
  /** At most one alert of a kind per quiet time */
  const once = (kind: AlertKind, quietMs: number, title: string, message: string, priority?: number) => {
    const last = lastSent.get(kind) ?? 0;
    if (Date.now() - last < quietMs) return;
    lastSent.set(kind, Date.now());
    void send(kind, title, message, priority);
  };

  // What was already there when the server started does not alert
  let lastUser = (deps.db.prepare("SELECT max(created_at) AS t FROM users").get() as { t: number | null }).t ?? Date.now();
  let lastReport = (deps.db.prepare("SELECT max(created_at) AS t FROM messages WHERE reported = 1").get() as { t: number | null }).t ?? 0;
  let lastContact = Math.max(0, ...deps.messages.all().map((m) => m.at));

  const check = () => {
    if (!read().enabled) return;
    const now = Date.now();
    for (const u of deps.db.prepare("SELECT name, tag, created_at FROM users WHERE created_at > ? ORDER BY created_at").all(lastUser) as { name: string; tag: string; created_at: number }[]) {
      lastUser = u.created_at;
      void send("signup", "Nouvelle inscription", `${u.name}#${u.tag} vient de créer un compte.`);
    }
    const reports = deps.db.prepare("SELECT created_at, body FROM messages WHERE reported = 1 AND created_at > ? ORDER BY created_at").all(lastReport) as { created_at: number; body: string }[];
    if (reports.length) {
      lastReport = reports.at(-1)!.created_at;
      void send("report", "Message signalé", `${reports.length} message(s) signalé(s), à voir dans Modération.`, 4);
    }
    const contacts = deps.messages.all().filter((m) => m.at > lastContact);
    if (contacts.length) {
      lastContact = Math.max(...contacts.map((m) => m.at));
      void send("contact", "Message de contact", contacts[0]!.text.slice(0, 200));
    }
    const recent = deps.monitor.events({ problems: true, limit: 500 }).filter((e) => now - e.t < 10 * 60_000);
    const errors = recent.filter((e) => e.kind !== "admin_login_failed" && e.kind !== "engine_failure" && (e.status ?? 0) !== 426 && (e.status ?? 0) !== 401);
    if (errors.length >= 20) once("errors", 60 * 60_000, "Vague d'erreurs", `${errors.length} erreurs en 10 minutes (ex. ${errors[0]!.route ?? errors[0]!.kind} ${errors[0]!.status ?? ""}).`, 4);
    if (recent.some((e) => e.kind === "engine_failure")) once("engine", 30 * 60_000, "Moteur d'échecs en panne", "Stockfish ne répond plus : les analyses et les bots peuvent échouer.", 5);
    const failed = recent.filter((e) => e.kind === "admin_login_failed").length;
    if (failed >= 5) once("login", 60 * 60_000, "Connexions admin ratées", `${failed} tentatives ratées en 10 minutes sur l'admin.`, 4);
  };
  setInterval(check, 60_000).unref();

  return {
    settings: read,
    /** For the page: secrets replaced by whether they are set */
    publicSettings: () => {
      const { discord, telegramToken, ...rest } = read();
      return { ...rest, discord: discord ? "set" : "", telegramToken: telegramToken ? "set" : "" };
    },
    /** The chat that last wrote to the bot: Adrien sends it a message, then this finds where to answer */
    async findTelegramChat(): Promise<string | null> {
      const s = read();
      if (!s.telegramToken) return null;
      try {
        const res = await fetch(`https://api.telegram.org/bot${s.telegramToken}/getUpdates`, { signal: AbortSignal.timeout(6000) });
        const data = (await res.json()) as { result?: Array<{ message?: { chat?: { id?: number } } }> };
        const id = data.result?.map((u) => u.message?.chat?.id).filter(Boolean).at(-1);
        if (!id) return null;
        save({ ...s, telegramChat: String(id) });
        return String(id);
      } catch {
        return null;
      }
    },
    update(patch: Partial<AlertSettings>) {
      const cur = read();
      const next: AlertSettings = {
        enabled: typeof patch.enabled === "boolean" ? patch.enabled : cur.enabled,
        url: typeof patch.url === "string" && /^https?:\/\/[^\s]{3,200}$/.test(patch.url) ? patch.url : cur.url,
        publicUrl: typeof patch.publicUrl === "string" && (patch.publicUrl === "" || /^https:\/\/[^\s/]{3,200}$/.test(patch.publicUrl.replace(/\/$/, ""))) ? patch.publicUrl.replace(/\/$/, "") : cur.publicUrl,
        topic: typeof patch.topic === "string" && /^[A-Za-z0-9_-]{0,64}$/.test(patch.topic) ? patch.topic : cur.topic,
        // Secrets: an empty field from the page means "unchanged"; "-" removes
        discord: patch.discord === "-" ? "" : typeof patch.discord === "string" && /^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(patch.discord.trim()) ? patch.discord.trim() : cur.discord,
        telegramToken: patch.telegramToken === "-" ? "" : typeof patch.telegramToken === "string" && /^\d{5,15}:[\w-]{30,60}$/.test(patch.telegramToken.trim()) ? patch.telegramToken.trim() : cur.telegramToken,
        telegramChat: typeof patch.telegramChat === "string" && /^-?\d{1,20}$/.test(patch.telegramChat.trim()) ? patch.telegramChat.trim() : patch.telegramChat === "" ? "" : cur.telegramChat,
        kinds: { ...cur.kinds },
      };
      for (const k of Object.keys(ALERT_KINDS) as AlertKind[]) if (typeof patch.kinds?.[k] === "boolean") next.kinds[k] = patch.kinds[k];
      // Turned on without a topic, nothing could ever be sent
      if (typeof patch.discord === "string" && patch.discord && patch.discord !== "-" && next.discord !== patch.discord.trim()) throw new Error("Ce lien de webhook Discord n'a pas la bonne forme.");
      if (typeof patch.telegramToken === "string" && patch.telegramToken && patch.telegramToken !== "-" && next.telegramToken !== patch.telegramToken.trim()) throw new Error("Ce jeton de bot Telegram n'a pas la bonne forme.");
      if (next.enabled && !hasChannel(next)) throw new Error("Règle au moins un canal (ntfy, Discord ou Telegram) avant d'activer les alertes.");
      save(next);
      return next;
    },
    test: () => send("test", "Test GambitLab", "Les alertes de l'admin arrivent bien sur ce téléphone.", 3, true),
    sent: () => sent,
  };
}
export type Alerts = ReturnType<typeof createAlerts>;
