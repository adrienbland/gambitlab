import fs from "node:fs";
import path from "node:path";

/** Days of activity kept on disk (stated in the privacy policy). */
export const RETENTION_DAYS = 30;
const MAX_DAY_BYTES = 20 * 1024 * 1024;
const MAX_IN_MEMORY = 20_000;
const MAX_PLAYERS = 5_000;

export interface MonitorEvent {
  t: number;
  kind:
    | "http"
    | "room_create"
    | "room_join"
    | "game_start"
    | "game_end"
    | "rejected"
    | "disconnect"
    | "blocked"
    | "unblocked"
    | "release"
    | "admin_login"
    | "admin_login_failed"
    | "admin_photo_removed"
    | "admin_title_granted"
    | "engine_failure"
    | "message_report";
  client?: string;
  name?: string;
  version?: string;
  method?: string;
  route?: string;
  status?: number;
  ms?: number;
  detail?: string;
}

export interface PlayerStat {
  client: string;
  name?: string;
  version?: string;
  firstSeen: number;
  lastSeen: number;
  requests: number;
  errors: number;
  games: number;
  /** Last public addresses, when the proxy chain reveals them */
  ips?: string[];
}

const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Activity journal: daily JSONL files plus the recent events and players in memory. */
export class Monitor {
  private recent: MonitorEvent[] = [];
  private players = new Map<string, PlayerStat>();
  private pending: string[] = [];
  private playersDirty = false;

  constructor(private dir: string) {
    fs.mkdirSync(dir, { recursive: true });
    this.load();
    this.purge();
    setInterval(() => this.flush(), 2_000).unref();
    setInterval(() => this.purge(), 6 * 3600_000).unref();
  }

  private load(): void {
    const now = Date.now();
    for (const day of [dayOf(now - 86_400_000), dayOf(now)]) {
      const file = path.join(this.dir, `${day}.jsonl`);
      if (!fs.existsSync(file)) continue;
      for (const line of fs.readFileSync(file, "utf8").split("\n")) {
        try {
          if (line) this.recent.push(JSON.parse(line) as MonitorEvent);
        } catch {
          // half-written line after a crash
        }
      }
    }
    this.recent = this.recent.slice(-MAX_IN_MEMORY);
    try {
      const saved = JSON.parse(
        fs.readFileSync(path.join(this.dir, "players.json"), "utf8"),
      ) as PlayerStat[];
      for (const p of saved) this.players.set(p.client, p);
    } catch {
      // first start
    }
  }

  private purge(): void {
    const limit = Date.now() - RETENTION_DAYS * 86_400_000;
    for (const f of fs.readdirSync(this.dir)) {
      if (/^\d{4}-\d{2}-\d{2}\.jsonl$/.test(f) && f.slice(0, 10) < dayOf(limit)) {
        fs.unlinkSync(path.join(this.dir, f));
      }
    }
    for (const p of this.players.values()) {
      if (p.lastSeen < limit) {
        this.players.delete(p.client);
        this.playersDirty = true;
      }
    }
  }

  flush(): void {
    try {
      if (this.pending.length > 0) {
        const file = path.join(this.dir, `${dayOf(Date.now())}.jsonl`);
        const size = fs.existsSync(file) ? fs.statSync(file).size : 0;
        if (size < MAX_DAY_BYTES) fs.appendFileSync(file, this.pending.join(""));
        this.pending = [];
      }
      if (this.playersDirty) {
        const file = path.join(this.dir, "players.json");
        fs.writeFileSync(`${file}.tmp`, JSON.stringify([...this.players.values()]));
        fs.renameSync(`${file}.tmp`, file);
        this.playersDirty = false;
      }
    } catch (err) {
      console.error("monitor flush failed", err);
    }
  }

  /** Marks an installation as present without journaling anything. */
  touch(client?: string, info: { name?: string; version?: string; ip?: string } = {}): PlayerStat | null {
    if (!client) return null;
    let p = this.players.get(client);
    if (!p) {
      if (this.players.size >= MAX_PLAYERS) return null;
      p = { client, firstSeen: Date.now(), lastSeen: 0, requests: 0, errors: 0, games: 0 };
      this.players.set(client, p);
    }
    p.lastSeen = Date.now();
    if (info.name) p.name = info.name;
    if (info.version) p.version = info.version;
    if (info.ip && !p.ips?.includes(info.ip)) p.ips = [info.ip, ...(p.ips ?? [])].slice(0, 5);
    this.playersDirty = true;
    return p;
  }

  record(evt: Omit<MonitorEvent, "t">): void {
    const full: MonitorEvent = { t: Date.now(), ...evt };
    const p = this.touch(evt.client, evt);
    if (p) {
      if (evt.kind === "http") p.requests++;
      if (evt.kind === "rejected" || (evt.status ?? 0) >= 400) p.errors++;
      if (evt.kind === "game_start") p.games++;
    }
    this.recent.push(full);
    if (this.recent.length > MAX_IN_MEMORY) this.recent.splice(0, MAX_IN_MEMORY / 10);
    this.pending.push(`${JSON.stringify(full)}\n`);
  }

  events(filter: { kind?: string; client?: string; problems?: boolean; limit: number }): MonitorEvent[] {
    const out: MonitorEvent[] = [];
    for (let i = this.recent.length - 1; i >= 0 && out.length < filter.limit; i--) {
      const e = this.recent[i]!;
      if (filter.kind && e.kind !== filter.kind) continue;
      if (filter.client && e.client !== filter.client) continue;
      if (filter.problems && !isProblem(e)) continue;
      out.push(e);
    }
    return out;
  }

  /**
   * Everything kept about one installation over the retention period (newest first): its
   * activity per day and its last events, read from the daily files (admin hub).
   */
  clientHistory(client: string, limit = 300): { days: Record<string, { requests: number; errors: number; games: number }>; events: MonitorEvent[] } {
    this.flush();
    const days: Record<string, { requests: number; errors: number; games: number }> = {};
    const events: MonitorEvent[] = [];
    const files = fs.readdirSync(this.dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.jsonl$/.test(f)).sort().reverse();
    const needle = `"client":"${client}"`;
    for (const f of files) {
      const day = f.slice(0, 10);
      const lines = fs.readFileSync(path.join(this.dir, f), "utf8").split("\n");
      for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i]!;
        if (!line.includes(needle)) continue;
        try {
          const e = JSON.parse(line) as MonitorEvent;
          const d = (days[day] ??= { requests: 0, errors: 0, games: 0 });
          if (e.kind === "http") d.requests++;
          if (isProblem(e)) d.errors++;
          if (e.kind === "game_start") d.games++;
          // Plain requests are counted, not listed: only what the player did
          if (events.length < limit && (e.kind !== "http" || (e.status ?? 0) >= 400)) events.push(e);
        } catch {
          // half-written line
        }
      }
    }
    return { days, events };
  }

  /**
   * The problems of the last `days` days grouped by kind (same event, same route, same status):
   * how often, since and until when, on which versions and how many installations (admin hub).
   */
  problems(days: number): {
    groups: Array<{ key: string; kind: string; route: string | null; status: number | null; count: number; first: number; last: number; versions: Record<string, number>; clients: number; sample: string | null }>;
    perDay: Record<string, number>;
  } {
    this.flush();
    const since = dayOf(Date.now() - (days - 1) * 86_400_000);
    const groups = new Map<string, { key: string; kind: string; route: string | null; status: number | null; count: number; first: number; last: number; versions: Record<string, number>; clients: Set<string>; sample: string | null }>();
    const perDay: Record<string, number> = {};
    const files = fs.readdirSync(this.dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.jsonl$/.test(f) && f.slice(0, 10) >= since);
    for (const f of files) {
      const day = f.slice(0, 10);
      for (const line of fs.readFileSync(path.join(this.dir, f), "utf8").split("\n")) {
        if (!line) continue;
        let e: MonitorEvent;
        try {
          e = JSON.parse(line) as MonitorEvent;
        } catch {
          continue;
        }
        if (!isProblem(e)) continue;
        perDay[day] = (perDay[day] ?? 0) + 1;
        const key = `${e.kind}|${e.route ?? ""}|${e.status ?? ""}`;
        let g = groups.get(key);
        if (!g) {
          g = { key, kind: e.kind, route: e.route ?? null, status: e.status ?? null, count: 0, first: e.t, last: e.t, versions: {}, clients: new Set(), sample: e.detail ?? null };
          groups.set(key, g);
        }
        g.count++;
        g.first = Math.min(g.first, e.t);
        g.last = Math.max(g.last, e.t);
        if (e.version) g.versions[e.version] = (g.versions[e.version] ?? 0) + 1;
        if (e.client) g.clients.add(e.client);
        if (e.detail) g.sample = e.detail;
      }
    }
    return {
      groups: [...groups.values()].map((g) => ({ ...g, clients: g.clients.size })).sort((a, b) => b.count - a.count),
      perDay,
    };
  }

  player(client: string): PlayerStat | undefined {
    return this.players.get(client);
  }

  listPlayers(): PlayerStat[] {
    return [...this.players.values()].sort((a, b) => b.lastSeen - a.lastSeen).slice(0, 500);
  }

  overview() {
    const now = Date.now();
    const hour = 3600_000;
    const start = Math.floor(now / hour) * hour - 23 * hour;
    const perHour = Array.from({ length: 24 }, (_, i) => ({ t: start + i * hour, requests: 0, problems: 0 }));
    const routes = new Map<string, { count: number; errors: number; totalMs: number }>();
    const recentProblems = new Map<string, number>();
    let failedLogins = 0;
    for (const e of this.recent) {
      if (e.t < start) continue;
      const slot = perHour[Math.floor((e.t - start) / hour)];
      if (slot) {
        if (e.kind === "http") slot.requests++;
        if (isProblem(e)) slot.problems++;
      }
      if (e.kind === "http" && e.route) {
        const r = routes.get(e.route) ?? { count: 0, errors: 0, totalMs: 0 };
        r.count++;
        if ((e.status ?? 0) >= 400) r.errors++;
        r.totalMs += e.ms ?? 0;
        routes.set(e.route, r);
      }
      if (e.kind === "admin_login_failed") failedLogins++;
      if (now - e.t < hour && isProblem(e)) {
        const key = e.client ?? "inconnu";
        recentProblems.set(key, (recentProblems.get(key) ?? 0) + 1);
      }
    }

    const alerts: string[] = [];
    for (const [client, n] of recentProblems) {
      if (n < 20) continue;
      const who = this.players.get(client)?.name ?? client;
      alerts.push(`${who} : ${n} requêtes refusées ou en erreur depuis une heure`);
    }
    if (failedLogins >= 3) alerts.push(`${failedLogins} échecs de connexion admin en 24 h`);
    const newcomers = [...this.players.values()].filter((p) => now - p.firstSeen < 24 * hour).length;

    return {
      online: [...this.players.values()].filter((p) => now - p.lastSeen < 30_000).length,
      players: this.players.size,
      newcomers,
      requests24h: perHour.reduce((s, h) => s + h.requests, 0),
      problems24h: perHour.reduce((s, h) => s + h.problems, 0),
      perHour,
      routes: [...routes.entries()]
        .map(([route, r]) => ({ route, count: r.count, errors: r.errors, avgMs: Math.round(r.totalMs / r.count) }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 15),
      alerts,
      retentionDays: RETENTION_DAYS,
    };
  }
}

export function isProblem(e: MonitorEvent): boolean {
  return e.kind === "rejected" || e.kind === "admin_login_failed" || e.kind === "engine_failure" || (e.status ?? 0) >= 400;
}

/** Headers are user-controlled: accept only the exact shapes the app sends. */
export function readClient(headers: Record<string, unknown>): { client?: string; version?: string; name?: string } {
  const client = headers["x-gl-client"];
  const version = headers["x-gl-version"];
  return {
    client: typeof client === "string" && /^[a-z0-9]{16,40}$/.test(client) ? client : undefined,
    version: typeof version === "string" && /^[0-9.]{3,12}$/.test(version) ? version : undefined,
    name: readName(headers["x-gl-name"]),
  };
}

/** The player's chosen name, sent encoded by the app: no control characters, 32 characters at most. */
function readName(raw: unknown): string | undefined {
  if (typeof raw !== "string" || raw.length > 400) return undefined;
  let name: string;
  try {
    name = decodeURIComponent(raw);
  } catch {
    return undefined;
  }
  name = [...name.replace(/[\p{Cc}\p{Cf}]/gu, "").trim()].slice(0, 32).join("").trim();
  return name || undefined;
}
