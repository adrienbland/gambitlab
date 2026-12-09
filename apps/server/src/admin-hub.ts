/**
 * The admin hub: every account in one place (profile, numbers, games, what changed at each
 * sync), the journal of admin actions, and the numbers over time. Routes under /admin/api/hub/,
 * all behind the admin session; the ones that cannot be undone ask for the password again.
 */
import type Database from "better-sqlite3";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { AccountsApi } from "./accounts.js";
import type { Block, BlockList } from "./blocks.js";
import type { Monitor } from "./monitor.js";
import type { TitlesApi } from "./titles.js";

const DAY = 86_400_000;
const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);

/** "Windows (app)", "Android (web)"… from the request, never more precise than that */
function platformOf(request: FastifyRequest): string {
  const ua = String(request.headers["user-agent"] ?? "");
  const origin = String(request.headers.origin ?? "");
  const os = /Android/i.test(ua) ? "Android" : /iPhone|iPad/i.test(ua) ? "iOS" : /Windows/i.test(ua) ? "Windows" : /Mac OS/i.test(ua) ? "Mac" : /Linux/i.test(ua) ? "Linux" : "Autre";
  return `${os} (${/tauri/i.test(origin) ? "app" : "web"})`;
}

export interface Hub {
  db: Database.Database;
  audit: (action: string, userId?: string | null, detail?: string) => void;
  linkDevice: (userId: string, client: string | undefined, version: string | undefined, request: FastifyRequest) => void;
}

export function createHub(db: Database.Database): Hub {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_audit (
      id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, action TEXT NOT NULL, user_id TEXT, detail TEXT
    );
    CREATE INDEX IF NOT EXISTS admin_audit_user ON admin_audit (user_id, at);
    CREATE TABLE IF NOT EXISTS admin_notes (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, note TEXT NOT NULL, updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_devices (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, client TEXT NOT NULL,
      first_seen INTEGER NOT NULL, last_seen INTEGER NOT NULL, version TEXT, platform TEXT,
      PRIMARY KEY (user_id, client)
    );
    CREATE TABLE IF NOT EXISTS user_activity (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL, PRIMARY KEY (user_id, day)
    );
  `);
  const q = {
    audit: db.prepare("INSERT INTO admin_audit (at, action, user_id, detail) VALUES (?, ?, ?, ?)"),
    device: db.prepare(
      `INSERT INTO user_devices (user_id, client, first_seen, last_seen, version, platform) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, client) DO UPDATE SET last_seen = excluded.last_seen, version = coalesce(excluded.version, version), platform = excluded.platform`,
    ),
    active: db.prepare("INSERT OR IGNORE INTO user_activity (user_id, day) VALUES (?, ?)"),
  };
  const seen = new Map<string, number>();
  return {
    db,
    audit(action: string, userId?: string | null, detail?: string) {
      q.audit.run(Date.now(), action, userId ?? null, detail?.slice(0, 500) ?? null);
    },
    /** A signed-in request: which device the account uses, and that it was active today */
    linkDevice(userId: string, client: string | undefined, version: string | undefined, request: FastifyRequest) {
      const key = `${userId}|${client ?? ""}`;
      const now = Date.now();
      if (now - (seen.get(key) ?? 0) < 5 * 60_000) return;
      seen.set(key, now);
      if (seen.size > 20_000) seen.clear();
      try {
        q.active.run(userId, dayOf(now));
        if (client) q.device.run(userId, client, now, now, version ?? null, platformOf(request));
      } catch {
        // account deleted meanwhile
      }
    },
  };
}

export interface HubDeps {
  hub: Hub;
  requireAdmin: (request: FastifyRequest, reply: FastifyReply) => Promise<unknown>;
  /** The admin password again, for what cannot be undone */
  confirm: (password: unknown) => boolean;
  accounts: AccountsApi;
  titles: TitlesApi;
  monitor: Monitor;
  blocks: BlockList;
  onBlocked: (block: Block) => void;
}

interface Game {
  id?: string;
  timestamp?: number;
  playedAt?: string;
  mode?: string;
  whiteName?: string;
  blackName?: string;
  resultLabel?: string;
  playerResult?: string;
  playerColor?: string;
  inProgress?: boolean;
  bot?: { elo?: number; playstyle?: string };
  openingName?: string;
  pgn?: string;
}
interface Save {
  games?: Game[];
  settings?: Record<string, unknown>;
  training?: { r?: number; games?: number; story?: Record<string, Record<string, { stars?: number; bestE?: number }>>; lessons?: Record<string, { at?: number; perfect?: boolean }> };
}

const gameRow = (g: Game) => ({
  id: g.id ?? "",
  at: g.timestamp ?? (g.playedAt ? Date.parse(g.playedAt) : 0),
  mode: g.mode ?? "",
  white: g.whiteName ?? "",
  black: g.blackName ?? "",
  result: g.resultLabel ?? "",
  playerResult: g.playerResult ?? null,
  playerColor: g.playerColor ?? null,
  inProgress: !!g.inProgress,
  bot: g.bot?.elo ?? null,
  opening: g.openingName ?? "",
  hasPgn: !!g.pgn,
});

/** Stars per world and mode, and the lessons, from the save's training part */
function storyOf(s: Save) {
  const worlds: Record<string, { normal: number; difficile: number; maitre: number; levels: number }> = {};
  let stars = 0;
  for (const [level, modes] of Object.entries(s.training?.story ?? {})) {
    const w = /^c1\.m(\d)/.exec(level)?.[1] ?? "?";
    const row = (worlds[w] ??= { normal: 0, difficile: 0, maitre: 0, levels: 0 });
    row.levels++;
    for (const [mode, v] of Object.entries(modes ?? {})) {
      const n = Number(v?.stars ?? 0);
      stars += n;
      if (mode in row) row[mode as "normal"] += n;
    }
  }
  const lessons = Object.entries(s.training?.lessons ?? {}).map(([id, v]) => ({ id, at: v?.at ?? 0, perfect: !!v?.perfect }));
  return { stars, worlds, lessons: lessons.sort((a, b) => b.at - a.at), trainingRating: s.training?.r ?? null, trainingGames: s.training?.games ?? 0 };
}

export function registerHubRoutes(app: FastifyInstance, deps: HubDeps): void {
  const { hub, requireAdmin, accounts, titles, monitor, blocks } = deps;
  const db = hub.db;
  const pre = { preHandler: requireAdmin };
  const saveOf = (id: string): Save | null => {
    const row = db.prepare("SELECT data FROM user_data WHERE user_id = ?").get(id) as { data: string } | undefined;
    return row ? (JSON.parse(row.data) as Save) : null;
  };
  const exists = (id: string) => !!db.prepare("SELECT 1 FROM users WHERE id = ?").get(id);
  const devicesOf = (id: string) =>
    (db.prepare("SELECT client, first_seen, last_seen, version, platform FROM user_devices WHERE user_id = ? ORDER BY last_seen DESC").all(id) as Array<{
      client: string;
      first_seen: number;
      last_seen: number;
      version: string | null;
      platform: string | null;
    }>).map((d) => {
      const stat = monitor.player(d.client);
      return { ...d, ips: stat?.ips ?? [], requests: stat?.requests ?? 0, errors: stat?.errors ?? 0, blocked: blocks.find(d.client, undefined)?.id ?? null };
    });

  // ------------------------------------------------------------------ the list of accounts
  app.get("/admin/api/hub/users", pre, async () => {
    const rows = db
      .prepare(
        `SELECT u.id, u.name, u.tag, u.avatar, u.color, u.photo_v, u.title, u.created_at, u.last_seen, u.must_rename,
           d.updated_at AS synced_at, d.version AS save_version,
           CASE WHEN d.data IS NULL THEN 0 ELSE json_array_length(d.data, '$.games') END AS games,
           json_extract(d.data, '$.training.r') AS training_r,
           (SELECT group_concat(provider) FROM identities i WHERE i.user_id = u.id) AS providers,
           (SELECT count(*) FROM user_devices v WHERE v.user_id = u.id) AS devices,
           (SELECT count(*) FROM user_titles t WHERE t.user_id = u.id) AS titles,
           (SELECT rating FROM user_puzzle_stats p WHERE p.user_id = u.id) AS puzzle_r,
           (SELECT note FROM admin_notes n WHERE n.user_id = u.id) AS note
         FROM users u LEFT JOIN user_data d ON d.user_id = u.id ORDER BY u.last_seen DESC`,
      )
      .all() as Array<Record<string, unknown>>;
    const ratings = db.prepare("SELECT user_id, category, r, games FROM user_ratings").all() as Array<{ user_id: string; category: string; r: number; games: number }>;
    return rows.map((u) => ({
      ...u,
      ratings: Object.fromEntries(ratings.filter((r) => r.user_id === u.id).map((r) => [r.category, { r: Math.round(r.r), games: r.games }])),
    }));
  });

  // ------------------------------------------------------------------ one account, all of it
  app.get<{ Params: { id: string } }>("/admin/api/hub/users/:id", pre, async (request, reply) => {
    const id = request.params.id;
    const user = db
      .prepare("SELECT id, name, tag, avatar, color, photo_v, title, created_at, last_seen, must_rename, name_changed_at FROM users WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;
    if (!user) return reply.status(404).send({ error: "Compte introuvable." });
    const save = saveOf(id);
    const games = (save?.games ?? []).map(gameRow).sort((a, b) => b.at - a.at);
    const finished = games.filter((g) => !g.inProgress && g.playerResult);
    const friends = db
      .prepare(
        `SELECT f.status, f.created_at, u.id, u.name, u.tag FROM friendships f
         JOIN users u ON u.id = CASE WHEN f.a = ? THEN f.b ELSE f.a END WHERE f.a = ? OR f.b = ?`,
      )
      .all(id, id, id);
    hub.audit("view", id);
    return {
      user,
      identities: db.prepare("SELECT provider, login FROM identities WHERE user_id = ?").all(id),
      sessions: db.prepare("SELECT device, created_at, expires_at FROM sessions WHERE user_id = ? ORDER BY created_at DESC").all(id),
      devices: devicesOf(id),
      ratings: db.prepare("SELECT category, r, rd, games, updated_at FROM user_ratings WHERE user_id = ?").all(id),
      puzzles: db.prepare("SELECT rating, games, solved, failed, daily_streak, daily_best, storm_best, survival_best FROM user_puzzle_stats WHERE user_id = ?").get(id) ?? null,
      puzzleAttempts: db.prepare("SELECT puzzle_id, at, success, mode FROM user_puzzle_attempts WHERE user_id = ? ORDER BY at DESC LIMIT 30").all(id),
      titles: { granted: db.prepare("SELECT title_id, granted_at FROM user_titles WHERE user_id = ?").all(id), equipped: titles.equippedOf(id) },
      friends,
      messages: db
        .prepare("SELECT (SELECT count(*) FROM messages WHERE from_id = ?) AS sent, (SELECT count(*) FROM messages WHERE to_id = ?) AS received, (SELECT count(*) FROM messages WHERE (from_id = ? OR to_id = ?) AND reported = 1) AS reported")
        .get(id, id, id, id),
      // Only the reported ones are shown: the others are private between players
      reported: db.prepare("SELECT id, from_id, to_id, body, created_at FROM messages WHERE (from_id = ? OR to_id = ?) AND reported = 1 ORDER BY created_at DESC LIMIT 20").all(id, id),
      reviews: (db.prepare("SELECT count(*) AS n FROM user_reviews WHERE user_id = ?").get(id) as { n: number }).n,
      games: games.slice(0, 300),
      record: {
        total: games.length,
        wins: finished.filter((g) => g.playerResult === "win").length,
        losses: finished.filter((g) => g.playerResult === "loss").length,
        draws: finished.filter((g) => g.playerResult === "draw").length,
        byMode: Object.entries(games.reduce<Record<string, number>>((m, g) => ((m[g.mode] = (m[g.mode] ?? 0) + 1), m), {})).sort((a, b) => b[1] - a[1]),
      },
      training: save ? storyOf(save) : null,
      settings: save?.settings ?? null,
      history: accounts.history.list(id, 100),
      note: (db.prepare("SELECT note, updated_at FROM admin_notes WHERE user_id = ?").get(id) as { note: string; updated_at: number } | undefined) ?? null,
      audit: db.prepare("SELECT at, action, detail FROM admin_audit WHERE user_id = ? AND action != 'view' ORDER BY at DESC LIMIT 50").all(id),
      activeDays: (db.prepare("SELECT day FROM user_activity WHERE user_id = ? AND day >= ? ORDER BY day").all(id, dayOf(Date.now() - 90 * DAY)) as { day: string }[]).map((r) => r.day),
    };
  });

  app.get<{ Params: { id: string; game: string } }>("/admin/api/hub/users/:id/games/:game", pre, async (request, reply) => {
    const g = saveOf(request.params.id)?.games?.find((x) => x.id === request.params.game);
    if (!g) return reply.status(404).send({ error: "Partie introuvable." });
    return { ...gameRow(g), pgn: g.pgn ?? "" };
  });

  app.get<{ Params: { id: string; version: string } }>("/admin/api/hub/users/:id/history/:version", pre, async (request, reply) => {
    const data = accounts.history.snapshot(request.params.id, Number(request.params.version));
    if (!data) return reply.status(404).send({ error: "Cette version n'est plus gardée en entier." });
    return data;
  });

  app.get<{ Params: { id: string } }>("/admin/api/hub/users/:id/export", pre, async (request, reply) => {
    if (!exists(request.params.id)) return reply.status(404).send({ error: "Compte introuvable." });
    hub.audit("export", request.params.id);
    return reply.header("Content-Disposition", `attachment; filename="gambitlab-${request.params.id}.json"`).send(accounts.admin.exportOf(request.params.id));
  });

  // ------------------------------------------------------------------ actions on an account
  type Act = { Params: { id: string }; Body: Record<string, unknown> };
  const act = (route: string, run: (id: string, body: Record<string, unknown>, reply: FastifyReply) => unknown, needsPassword = false) =>
    app.post<Act>(`/admin/api/hub/users/:id/${route}`, { preHandler: requireAdmin, bodyLimit: 8192 }, async (request, reply) => {
      const id = request.params.id;
      if (!exists(id)) return reply.status(404).send({ error: "Compte introuvable." });
      const body = request.body ?? {};
      if (needsPassword && !deps.confirm(body.password)) {
        monitor.record({ kind: "admin_login_failed", detail: `confirmation ${route}` });
        return reply.status(403).send({ error: "Mot de passe incorrect." });
      }
      return run(id, body, reply);
    });

  act("rename", (id, body, reply) => {
    const before = accounts.userOf(id)?.name;
    const r = accounts.admin.rename(id, String(body.name ?? ""));
    if (!r.ok) return reply.status(400).send({ error: r.error });
    hub.audit("rename", id, `${before} → ${accounts.userOf(id)?.name}`);
    return { ok: true };
  });
  act("force-rename", (id) => {
    accounts.admin.forceRename(id);
    hub.audit("force_rename", id);
    return { ok: true };
  });
  act("tag", (id, body, reply) => {
    const tag = String(body.tag ?? "").trim();
    if (!accounts.setTag(id, tag)) return reply.status(400).send({ error: "Numéro invalide (2 à 6 lettres ou chiffres) ou déjà pris avec ce pseudo." });
    hub.audit("tag", id, tag.toUpperCase());
    return { ok: true };
  });
  act("note", (id, body) => {
    const note = String(body.note ?? "").slice(0, 4000);
    if (note.trim()) db.prepare("INSERT INTO admin_notes (user_id, note, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET note = excluded.note, updated_at = excluded.updated_at").run(id, note, Date.now());
    else db.prepare("DELETE FROM admin_notes WHERE user_id = ?").run(id);
    hub.audit("note", id);
    return { ok: true };
  });
  act("logout-all", (id) => {
    accounts.admin.logoutAll(id);
    hub.audit("logout_all", id);
    return { ok: true };
  });
  act("block", (id, body) => {
    const reason = String(body.reason ?? "").trim().slice(0, 200);
    const name = accounts.userOf(id)?.name;
    const made = devicesOf(id)
      .filter((d) => !d.blocked)
      .map((d) => {
        const b = blocks.add({ client: d.client, name, ips: d.ips, reason });
        deps.onBlocked(b);
        return b.id;
      });
    accounts.admin.logoutAll(id);
    hub.audit("block", id, `${made.length} appareil(s) · ${reason}`);
    return { ok: true, devices: made.length };
  });
  act("unblock", (id) => {
    let n = 0;
    for (const d of devicesOf(id)) if (d.blocked && blocks.remove(d.blocked)) n++;
    hub.audit("unblock", id, `${n} appareil(s)`);
    return { ok: true };
  });
  act(
    "restore",
    (id, body, reply) => {
      const version = Number(body.version);
      const data = accounts.history.snapshot(id, version);
      if (!data) return reply.status(404).send({ error: "Cette version n'est plus gardée en entier." });
      const now = accounts.admin.restore(id, data);
      hub.audit("restore", id, `version ${version} remise (nouvelle version ${now})`);
      return { ok: true, version: now };
    },
    true,
  );
  act(
    "delete",
    (id) => {
      const name = accounts.userOf(id)?.name;
      accounts.admin.remove(id);
      hub.audit("delete", null, `${name} (${id})`);
      return { ok: true };
    },
    true,
  );

  // ------------------------------------------------------------------ devices, with or without an account
  const accountOf = (client: string) =>
    db.prepare("SELECT u.id, u.name, u.tag FROM user_devices d JOIN users u ON u.id = d.user_id WHERE d.client = ? ORDER BY d.last_seen DESC LIMIT 1").get(client) as
      | { id: string; name: string; tag: string }
      | undefined;
  app.get("/admin/api/hub/devices", pre, async () =>
    monitor.listPlayers().map((p) => ({ ...p, account: accountOf(p.client) ?? null, blocked: blocks.find(p.client, undefined)?.id ?? null })),
  );
  app.get<{ Params: { client: string } }>("/admin/api/hub/devices/:client", pre, async (request, reply) => {
    const client = request.params.client;
    if (!/^[a-z0-9]{16,40}$/.test(client)) return reply.status(400).send({ error: "Appareil inconnu." });
    const stat = monitor.player(client);
    const history = monitor.clientHistory(client);
    if (!stat && !history.events.length) return reply.status(404).send({ error: "Appareil inconnu (ou plus vu depuis 30 jours)." });
    return { stat: stat ?? null, account: accountOf(client) ?? null, blocked: blocks.find(client, undefined) ?? null, ...history };
  });

  // ------------------------------------------------------------------ journal, search
  app.get<{ Querystring: { action?: string; user?: string } }>("/admin/api/hub/audit", pre, async (request) =>
    db
      .prepare(
        `SELECT a.at, a.action, a.user_id, a.detail, u.name, u.tag FROM admin_audit a LEFT JOIN users u ON u.id = a.user_id
         WHERE (? IS NULL OR a.action = ?) AND (? IS NULL OR a.user_id = ?) ORDER BY a.at DESC LIMIT 300`,
      )
      .all(request.query.action || null, request.query.action || null, request.query.user || null, request.query.user || null),
  );

  app.get<{ Querystring: { q?: string } }>("/admin/api/hub/search", pre, async (request) => {
    const raw = String(request.query.q ?? "").trim().slice(0, 60);
    if (!raw) return { users: [], devices: [] };
    const needle = raw.toLowerCase();
    const devices = monitor
      .listPlayers()
      .filter((p) => (p.name ?? "").toLowerCase().includes(needle) || p.client.startsWith(needle) || (p.ips ?? []).some((ip) => ip.startsWith(raw)))
      .slice(0, 8)
      .map((p) => ({ client: p.client, name: p.name ?? null, version: p.version ?? null, lastSeen: p.lastSeen, account: accountOf(p.client) ?? null }));
    const [name, tag] = raw.split("#");
    const like = `%${(name ?? "").toLowerCase()}%`;
    return {
      users: db
        .prepare(
          `SELECT DISTINCT u.id, u.name, u.tag, u.avatar, u.color, u.photo_v FROM users u LEFT JOIN identities i ON i.user_id = u.id
           WHERE (lower(u.name) LIKE ? OR u.id LIKE ? OR lower(i.login) LIKE ?) AND (? IS NULL OR u.tag LIKE ?)
           ORDER BY u.last_seen DESC LIMIT 12`,
        )
        .all(like, `${raw}%`, like, tag ? tag.toUpperCase() : null, `${(tag ?? "").toUpperCase()}%`),
      devices,
    };
  });

  // ------------------------------------------------------------------ numbers over time
  let statsCache: { at: number; value: unknown } | null = null;
  app.get("/admin/api/hub/stats", pre, async () => {
    if (statsCache && Date.now() - statsCache.at < 60_000) return statsCache.value;
    const days = 60;
    const start = Date.now() - (days - 1) * DAY;
    const keys = Array.from({ length: days }, (_, i) => dayOf(start + i * DAY));
    const series = () => Object.fromEntries(keys.map((k) => [k, 0])) as Record<string, number>;
    const signups = series();
    const active = series();
    const games = series();
    const syncs = series();
    const users = db.prepare("SELECT created_at, last_seen FROM users").all() as { created_at: number; last_seen: number }[];
    for (const u of users) if (dayOf(u.created_at) in signups) signups[dayOf(u.created_at)]!++;
    for (const r of db.prepare("SELECT day, count(*) AS n FROM user_activity WHERE day >= ? GROUP BY day").all(keys[0]) as { day: string; n: number }[])
      if (r.day in active) active[r.day] = r.n;
    for (const t of accounts.history.syncTimes(start)) if (dayOf(t) in syncs) syncs[dayOf(t)]!++;
    const modes = new Map<string, number>();
    const all = db
      .prepare(
        `SELECT d.user_id, u.name, json_extract(g.value, '$.timestamp') AS at, json_extract(g.value, '$.mode') AS mode,
           json_extract(g.value, '$.inProgress') AS live
         FROM user_data d JOIN users u ON u.id = d.user_id, json_each(d.data, '$.games') g`,
      )
      .all() as Array<{ user_id: string; name: string; at: number | null; mode: string | null; live: number | null }>;
    let games7 = 0;
    for (const g of all) {
      if (!g.at || g.live) continue;
      const k = dayOf(g.at);
      if (k in games) games[k]!++;
      if (Date.now() - g.at < 30 * DAY) modes.set(g.mode ?? "?", (modes.get(g.mode ?? "?") ?? 0) + 1);
      if (Date.now() - g.at < 7 * DAY) games7++;
    }
    const activeIn = (d: number) => (db.prepare("SELECT count(DISTINCT user_id) AS n FROM user_activity WHERE day >= ?").get(dayOf(Date.now() - (d - 1) * DAY)) as { n: number }).n;
    const versions = new Map<string, number>();
    for (const p of monitor.listPlayers()) if (Date.now() - p.lastSeen < 7 * DAY && p.version) versions.set(p.version, (versions.get(p.version) ?? 0) + 1);
    const platforms = db.prepare("SELECT platform, count(*) AS n FROM user_devices WHERE last_seen >= ? GROUP BY platform ORDER BY n DESC").all(Date.now() - 30 * DAY);
    const value = {
      days: keys,
      series: { signups, active, games, syncs },
      kpi: {
        accounts: users.length,
        active1: activeIn(1),
        active7: activeIn(7),
        active30: activeIn(30),
        games: all.length,
        games7,
        devices7: monitor.listPlayers().filter((p) => Date.now() - p.lastSeen < 7 * DAY).length,
        rated: (db.prepare("SELECT count(DISTINCT user_id) AS n FROM user_ratings").get() as { n: number }).n,
      },
      modes: [...modes.entries()].sort((a, b) => b[1] - a[1]),
      versions: [...versions.entries()].sort((a, b) => b[1] - a[1]),
      platforms,
      top: db
        .prepare("SELECT u.id, u.name, u.tag, r.category, r.r, r.games FROM user_ratings r JOIN users u ON u.id = r.user_id WHERE r.games >= 1 ORDER BY r.r DESC LIMIT 10")
        .all(),
    };
    statsCache = { at: Date.now(), value };
    return value;
  });

  // ------------------------------------------------------------------ every game on the server
  app.get<{ Querystring: { mode?: string } }>("/admin/api/hub/games", pre, async (request) => {
    const rows = db
      .prepare(
        `SELECT d.user_id, u.name, u.tag, g.value AS game FROM user_data d JOIN users u ON u.id = d.user_id, json_each(d.data, '$.games') g
         WHERE (? IS NULL OR json_extract(g.value, '$.mode') = ?)
         ORDER BY json_extract(g.value, '$.timestamp') DESC LIMIT 300`,
      )
      .all(request.query.mode || null, request.query.mode || null) as Array<{ user_id: string; name: string; tag: string; game: string }>;
    return rows.map((r) => ({ userId: r.user_id, name: r.name, tag: r.tag, ...gameRow(JSON.parse(r.game) as Game) }));
  });
}
