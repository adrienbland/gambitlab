import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { Block, BlockList } from "./blocks.js";
import type { Messages } from "./messages.js";
import type { Monitor } from "./monitor.js";
import type { TitlesApi } from "./titles.js";
import { TITLES } from "@gambitlab/protocol";
import { ACTIONS, type ReleaseAction, type Releases } from "./releases.js";
import type { AccountsApi } from "./accounts.js";
import { registerHubRoutes, type Hub } from "./admin-hub.js";

const SESSION_MS = 8 * 3600_000;
const COOKIE = "gl_admin";

interface AdminAccount {
  user: string;
  salt: string;
  hash: string;
}

const derive = (password: string, salt: string) =>
  scryptSync(password, Buffer.from(salt, "hex"), 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });

/** Only the hash is stored; the account is created by admin-cli.ts. */
export function writeAdminAccount(file: string, user: string, password: string): void {
  const salt = randomBytes(16).toString("hex");
  const account: AdminAccount = { user, salt, hash: derive(password, salt).toString("hex") };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(account), { mode: 0o600 });
}

function readAccount(file: string): AdminAccount | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as AdminAccount;
  } catch {
    return null;
  }
}

export interface AdminDeps {
  accountFile: string;
  siteDir: string;
  monitor: Monitor;
  /** Live state owned by the game server */
  rooms: () => unknown[];
  engineOk: () => boolean;
  aiOk: () => Promise<boolean>;
  blocks: BlockList;
  messages: Messages;
  /** Absent on the test server */
  releases: Releases | null;
  /** Players' profile pictures, to remove one that breaks the rules */
  photos: { list: () => { id: string; name: string; photo: string }[]; remove: (id: string) => void };
  titles: TitlesApi;
  /** Cuts the open connections of a player who was just blocked */
  onBlocked: (block: Block) => void;
  /** The hub: accounts, journal, numbers over time */
  accounts: AccountsApi;
  hub: Hub;
  /** The built web app, which holds the hub's page (admin.html) */
  webDir: string;
  visits: import("./visits.js").Visits;
  alerts: import("./alerts.js").Alerts;
  dataDir: string;
  changelog: string;
}

export function registerAdminRoutes(app: FastifyInstance, deps: AdminDeps): void {
  const { accountFile, monitor } = deps;
  // sha256(token) -> session; the password hash ties it to the current password.
  // Kept on disk next to the account so that a restart (a release) does not sign the admin out;
  // only digests are written, never the cookies themselves.
  const sessionsFile = path.join(path.dirname(accountFile), "admin-sessions.json");
  const sessions = new Map<string, { expires: number; hash: string }>();
  try {
    const saved = JSON.parse(fs.readFileSync(sessionsFile, "utf8")) as Record<string, { expires: number; hash: string }>;
    for (const [k, v] of Object.entries(saved)) if (v.expires > Date.now()) sessions.set(k, v);
  } catch {
    // none yet
  }
  const saveSessions = () => {
    try {
      fs.writeFileSync(`${sessionsFile}.tmp`, JSON.stringify(Object.fromEntries(sessions)), { mode: 0o600 });
      fs.renameSync(`${sessionsFile}.tmp`, sessionsFile);
    } catch {
      // read-only disk: sessions only last until the next restart
    }
  };
  const digest = (token: string) => createHash("sha256").update(token).digest("hex");
  const dummySalt = randomBytes(16).toString("hex");

  const tokenOf = (request: FastifyRequest) =>
    /(?:^|;\s*)gl_admin=([a-f0-9]{64})(?:;|$)/.exec(request.headers.cookie ?? "")?.[1];

  const requireAdmin = async (request: FastifyRequest, reply: FastifyReply) => {
    reply.header("Cache-Control", "no-store");
    const token = tokenOf(request);
    const session = token ? sessions.get(digest(token)) : undefined;
    const account = readAccount(accountFile);
    if (!session || !account || session.expires < Date.now() || session.hash !== account.hash) {
      if (token && sessions.delete(digest(token))) saveSessions();
      return reply.status(401).send({ error: "Connexion requise." });
    }
  };

  const page = (file: string, type: string) => async (_request: FastifyRequest, reply: FastifyReply) =>
    reply
      .header("Cache-Control", "no-store")
      .type(type)
      .send(fs.readFileSync(path.join(deps.siteDir, file)));
  // The hub (React, built with the web app); the first admin stays at /admin/classique
  const hubPage = path.join(deps.webDir, "admin.html");
  app.get("/admin", async (request, reply) => {
    if (!fs.existsSync(hubPage)) return page("admin.html", "text/html; charset=utf-8")(request, reply);
    return reply
      .header("Cache-Control", "no-store")
      .header(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
      )
      .type("text/html; charset=utf-8")
      .send(fs.readFileSync(hubPage));
  });
  app.get("/admin/classique", page("admin.html", "text/html; charset=utf-8"));
  app.get("/admin/admin.js", page("admin.js", "text/javascript; charset=utf-8"));

  app.post<{ Body: { user?: unknown; password?: unknown } }>(
    "/admin/api/login",
    // Per address: a new random id must not give new password attempts
    { bodyLimit: 2048, config: { rateLimit: { max: 10, timeWindow: "15 minutes", keyGenerator: (r: FastifyRequest) => r.ip } } },
    async (request, reply) => {
      reply.header("Cache-Control", "no-store");
      const { user, password } = request.body ?? {};
      const account = readAccount(accountFile);
      const given = typeof password === "string" ? password.slice(0, 200) : "";
      // Same work whether or not the account exists
      const hash = derive(given, account?.salt ?? dummySalt);
      const ok =
        account !== null &&
        typeof user === "string" &&
        user === account.user &&
        timingSafeEqual(hash, Buffer.from(account.hash, "hex"));
      if (!ok) {
        monitor.record({ kind: "admin_login_failed" });
        return reply.status(401).send({ error: "Identifiants incorrects." });
      }
      const now = Date.now();
      for (const [k, s] of sessions) if (s.expires < now) sessions.delete(k);
      const token = randomBytes(32).toString("hex");
      sessions.set(digest(token), { expires: now + SESSION_MS, hash: account.hash });
      saveSessions();
      monitor.record({ kind: "admin_login" });
      deps.hub.audit("login", null, request.ip);
      return reply
        .header(
          "Set-Cookie",
          `${COOKIE}=${token}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_MS / 1000}`,
        )
        .send({ ok: true });
    },
  );

  app.post("/admin/api/logout", { preHandler: requireAdmin }, async (request, reply) => {
    sessions.delete(digest(tokenOf(request)!));
    saveSessions();
    return reply
      .header("Set-Cookie", `${COOKIE}=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0`)
      .send({ ok: true });
  });

  app.get("/admin/api/overview", { preHandler: requireAdmin }, async () => ({
    ...monitor.overview(),
    rooms: deps.rooms(),
    system: {
      uptime: Math.floor(process.uptime()),
      memoryMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
      load: os.loadavg()[0],
      cpus: os.cpus().length,
      engineOk: deps.engineOk(),
      aiOk: await deps.aiOk(),
    },
  }));

  app.get("/admin/api/releases", { preHandler: requireAdmin }, async () => ({
    available: deps.releases !== null,
    status: deps.releases?.read() ?? null,
  }));

  app.post<{ Body: { action?: unknown; version?: unknown; password?: unknown } }>(
    "/admin/api/releases",
    { preHandler: requireAdmin, bodyLimit: 2048, config: { rateLimit: { max: 10, timeWindow: "15 minutes", keyGenerator: (r: FastifyRequest) => r.ip } } },
    async (request, reply) => {
      const { action, version, password } = request.body ?? {};
      if (!deps.releases) return reply.status(404).send({ error: "Indisponible ici." });
      if (
        !ACTIONS.includes(action as ReleaseAction) ||
        typeof version !== "string" ||
        !/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(version)
      ) {
        return reply.status(400).send({ error: "Demande invalide." });
      }
      // What players receive: the password again, even with an open session
      if (action === "prod" || action === "rollback") {
        const account = readAccount(accountFile)!;
        const given = derive(typeof password === "string" ? password.slice(0, 200) : "", account.salt);
        if (!timingSafeEqual(given, Buffer.from(account.hash, "hex"))) {
          monitor.record({ kind: "admin_login_failed", detail: `confirmation ${action}` });
          return reply.status(403).send({ error: "Mot de passe incorrect." });
        }
      }
      if (!deps.releases.request(action as ReleaseAction, version)) {
        return reply.status(409).send({ error: "Une demande est déjà en attente." });
      }
      monitor.record({ kind: "release", detail: `${action} ${version}` });
      deps.hub.audit("release", null, `${action} ${version}`);
      return { ok: true };
    },
  );

  app.get("/admin/api/blocks", { preHandler: requireAdmin }, async () => deps.blocks.all());

  app.post<{ Body: { client?: unknown; reason?: unknown } }>(
    "/admin/api/blocks",
    { preHandler: requireAdmin, bodyLimit: 2048 },
    async (request, reply) => {
      const { client, reason } = request.body ?? {};
      if (typeof client !== "string" || !/^[a-z0-9]{16,40}$/.test(client)) {
        return reply.status(400).send({ error: "Joueur inconnu." });
      }
      const player = monitor.player(client);
      const block = deps.blocks.add({
        client,
        name: player?.name,
        ips: player?.ips ?? [],
        reason: typeof reason === "string" ? reason.trim().slice(0, 200) : "",
      });
      deps.onBlocked(block);
      monitor.record({ kind: "blocked", client, name: player?.name, detail: block.reason });
      deps.hub.audit("block_device", null, `${player?.name ?? client} · ${block.reason}`);
      return block;
    },
  );

  app.post<{ Body: { id?: unknown } }>(
    "/admin/api/blocks/remove",
    { preHandler: requireAdmin, bodyLimit: 2048 },
    async (request, reply) => {
      const id = request.body?.id;
      const block = deps.blocks.all().find((b) => b.id === id);
      if (typeof id !== "string" || !block || !deps.blocks.remove(id)) {
        return reply.status(404).send({ error: "Blocage introuvable." });
      }
      monitor.record({ kind: "unblocked", client: block.client, name: block.name });
      deps.hub.audit("unblock_device", null, block.name ?? block.client);
      return { ok: true };
    },
  );

  app.get("/admin/api/messages", { preHandler: requireAdmin }, async () => deps.messages.all().reverse());
  app.get("/admin/api/photos", { preHandler: requireAdmin }, async () => deps.photos.list());
  // Titles given by hand (mythic ones and the ones marked "given by Adrien")
  app.get("/admin/api/titles", { preHandler: requireAdmin }, async () => ({
    titles: TITLES.map((t) => ({ id: t.id, label: t.label, rarity: t.rarity, grant: t.rule.kind === "grant" })),
    grants: deps.titles.grants(),
  }));
  app.post<{ Body: { who?: unknown; titleId?: unknown } }>("/admin/api/titles/grant", { preHandler: requireAdmin, bodyLimit: 2048 }, async (request, reply) => {
    const { who, titleId } = request.body ?? {};
    if (typeof who !== "string" || typeof titleId !== "string") return reply.status(400).send({ error: "Joueur et titre demandés." });
    const r = deps.titles.grant(who, titleId);
    if (!r.ok) return reply.status(400).send({ error: r.error });
    monitor.record({ kind: "admin_title_granted", detail: `${r.name} : ${titleId}` });
    deps.hub.audit("title_grant", typeof who === "string" && /^[A-Za-z0-9_-]{8,}$/.test(who) ? who : null, `${r.name} : ${titleId}`);
    return { ok: true };
  });
  app.post<{ Body: { userId?: unknown; titleId?: unknown } }>("/admin/api/titles/revoke", { preHandler: requireAdmin, bodyLimit: 2048 }, async (request) => {
    const { userId, titleId } = request.body ?? {};
    if (typeof userId === "string" && typeof titleId === "string") {
      deps.titles.revoke(userId, titleId);
      deps.hub.audit("title_revoke", userId, titleId);
    }
    return { ok: true };
  });
  app.post<{ Body: { id?: unknown } }>("/admin/api/photos/remove", { preHandler: requireAdmin, bodyLimit: 2048 }, async (request) => {
    if (typeof request.body?.id === "string") {
      deps.photos.remove(request.body.id);
      monitor.record({ kind: "admin_photo_removed", detail: request.body.id });
      deps.hub.audit("photo_removed", request.body.id);
    }
    return { ok: true };
  });
  app.post<{ Body: { id?: unknown } }>(
    "/admin/api/messages/remove",
    { preHandler: requireAdmin, bodyLimit: 2048 },
    async (request) => {
      if (typeof request.body?.id === "string") deps.messages.remove(request.body.id);
      return { ok: true };
    },
  );

  app.get("/admin/api/players", { preHandler: requireAdmin }, async () => monitor.listPlayers());

  app.get<{ Querystring: { kind?: string; client?: string; problems?: string } }>(
    "/admin/api/events",
    { preHandler: requireAdmin },
    async (request) =>
      monitor.events({
        kind: request.query.kind || undefined,
        client: request.query.client || undefined,
        problems: request.query.problems === "1",
        limit: 200,
      }),
  );
  const confirm = (password: unknown) => {
    const account = readAccount(accountFile);
    if (!account) return false;
    const given = derive(typeof password === "string" ? password.slice(0, 200) : "", account.salt);
    return timingSafeEqual(given, Buffer.from(account.hash, "hex"));
  };
  registerHubRoutes(app, {
    hub: deps.hub,
    requireAdmin,
    confirm,
    accounts: deps.accounts,
    titles: deps.titles,
    monitor,
    blocks: deps.blocks,
    onBlocked: deps.onBlocked,
    visits: deps.visits,
    alerts: deps.alerts,
    contact: deps.messages,
    dataDir: deps.dataDir,
    changelog: deps.changelog,
  });

}
