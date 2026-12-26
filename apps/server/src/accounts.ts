import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { createHistory, type History } from "./history.js";
import { cleanPhoto } from "./photo.js";
import { DEFAULT_PSEUDO, PSEUDO_CHANGE_DAYS, pseudoError, tidyPseudo } from "@gambitlab/protocol";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

/**
 * Optional player accounts. Sign-in goes through a provider (GitHub for now): GambitLab never
 * holds a password. The app and the website get a session token, of which only a hash is kept.
 * Games stay on the player's devices (or in the encrypted sync): an account does not see them.
 */

const SESSION_DAYS = 90;
const REQUEST_MINUTES = 10;
const MAX_REQUESTS = 2_000;

type Provider = "github" | "discord" | "google";
interface ProviderConfig {
  label: string;
  clientId: string;
  clientSecret: string;
  authorizeUrl: string;
  /** Only who the player is: never their e-mail, contacts or anything else */
  scope: string;
  /** Exchanges the code, then returns who signed in */
  identify: (code: string, redirectUri: string, cfg: ProviderConfig) => Promise<{ subject: string; login: string }>;
}

/**
 * OAuth keys of this server. A provider only accepts its registered return address, so the test
 * server (another address) has its own apps: TEST_GITHUB_CLIENT_ID... Without them, no sign-in
 * button on the test server, rather than the provider's error page.
 */
const env = (name: string) => process.env[process.env.SITE_ENV === "test" ? `TEST_${name}` : name];

const providers = (): Partial<Record<Provider, ProviderConfig>> => {
  const out: Partial<Record<Provider, ProviderConfig>> = {};
  const githubId = env("GITHUB_CLIENT_ID");
  const githubSecret = env("GITHUB_CLIENT_SECRET");
  if (githubId && githubSecret) {
    out.github = {
      label: "GitHub",
      clientId: githubId,
      clientSecret: githubSecret,
      authorizeUrl: "https://github.com/login/oauth/authorize",
      scope: "read:user",
      identify: async (code, redirectUri, cfg) => {
        const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ client_id: cfg.clientId, client_secret: cfg.clientSecret, code, redirect_uri: redirectUri }),
        });
        const token = (await tokenRes.json()) as { access_token?: string; error_description?: string };
        if (!token.access_token) throw new Error(token.error_description ?? "GitHub a refusé la connexion.");
        const userRes = await fetch("https://api.github.com/user", {
          headers: { Authorization: `Bearer ${token.access_token}`, Accept: "application/vnd.github+json", "User-Agent": "GambitLab" },
        });
        if (!userRes.ok) throw new Error("Profil GitHub illisible.");
        const user = (await userRes.json()) as { id: number; login: string };
        return { subject: String(user.id), login: user.login };
      },
    };
  }
  if (env("DISCORD_CLIENT_ID") && env("DISCORD_CLIENT_SECRET")) {
    out.discord = {
      label: "Discord",
      clientId: env("DISCORD_CLIENT_ID")!,
      clientSecret: env("DISCORD_CLIENT_SECRET")!,
      authorizeUrl: "https://discord.com/oauth2/authorize",
      scope: "identify",
      identify: async (code, redirectUri, cfg) => {
        const accessToken = await exchangeForm("https://discord.com/api/oauth2/token", code, redirectUri, cfg);
        const res = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: `Bearer ${accessToken}` } });
        if (!res.ok) throw new Error("Profil Discord illisible.");
        const user = (await res.json()) as { id: string; username: string; global_name?: string | null };
        return { subject: user.id, login: user.global_name || user.username };
      },
    };
  }
  if (env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")) {
    out.google = {
      label: "Google",
      clientId: env("GOOGLE_CLIENT_ID")!,
      clientSecret: env("GOOGLE_CLIENT_SECRET")!,
      authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
      scope: "openid profile",
      identify: async (code, redirectUri, cfg) => {
        const accessToken = await exchangeForm("https://oauth2.googleapis.com/token", code, redirectUri, cfg);
        const res = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${accessToken}` } });
        if (!res.ok) throw new Error("Profil Google illisible.");
        const user = (await res.json()) as { sub: string; name?: string; given_name?: string };
        return { subject: user.sub, login: user.name || user.given_name || "Compte Google" };
      },
    };
  }
  return out;
};

/** Standard OAuth code exchange (form encoded), as Discord and Google expect it. */
async function exchangeForm(url: string, code: string, redirectUri: string, cfg: ProviderConfig): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }).toString(),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string };
  if (!data.access_token) throw new Error(data.error_description ?? data.error ?? `${cfg.label} a refusé la connexion.`);
  return data.access_token;
}

/** A sign-in started from the app: the app polls it until the player has confirmed in the browser. */
interface LoginRequest {
  id: string;
  provider: Provider;
  pollHash: Buffer;
  /** Shown in the app and in the browser: the player checks both match */
  code: string;
  /** Pseudo of the app, used for a new account */
  name: string;
  web: boolean;
  /** Website sign-in: hash of a cookie of the browser that started it */
  browserHash?: Buffer;
  createdAt: number;
  state?: string;
  confirmNonce?: string;
  identity?: { subject: string; login: string };
  token?: string;
  /** Adds this provider to an account already signed in, instead of signing in */
  linkUserId?: string;
  done?: boolean;
  error?: string;
}

const sha256 = (s: string) => createHash("sha256").update(s).digest();
const LOGIN_COOKIE = "gl_login";
const cookieOf = (request: FastifyRequest, name: string) =>
  String(request.headers.cookie ?? "")
    .split(";")
    .map((c) => c.trim().split("="))
    .find(([k]) => k === name)?.[1];
const random = (bytes = 32) => randomBytes(bytes).toString("base64url");
const cleanName = (raw: unknown) =>
  typeof raw === "string" ? [...raw.replace(/[\p{Cc}\p{Cf}]/gu, "").trim()].slice(0, 32).join("").trim() : "";
const displayCode = () => {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = () => Array.from(randomBytes(4), (b) => letters[b % letters.length]).join("");
  return `${pick()}-${pick()}`;
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export interface AccountUser {
  id: string;
  name: string;
  avatar: string;
  color: string;
  /** Own picture, served by us ("/api/photos/<id>?v=<n>"), or null */
  photo: string | null;
  /** Equipped title id, or null */
  title: string | null;
  /** The #number after the pseudo ("4821", or a special one given by the admin such as "CEO") */
  tag: string;
  /** The pseudo breaks the rules: the app asks for a new one (free change) */
  mustRename: boolean;
  /** When the pseudo may change again (ms), or null when it may now */
  renameAfter: number | null;
  createdAt: number;
  identities: { provider: string; login: string }[];
}

/** Address of a player's picture, versioned so that a new one is not hidden by caches */
export const photoPath = (id: string, v: number) => (v > 0 ? `/api/photos/${id}?v=${v}` : null);

export function registerAccountRoutes(
  app: FastifyInstance,
  { dbFile, page }: { dbFile: string; page: (reply: FastifyReply, title: string, body: string) => FastifyReply },
): AccountsApi {
  const db = new Database(dbFile);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, created_at INTEGER NOT NULL, last_seen INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS identities (
      provider TEXT NOT NULL, subject TEXT NOT NULL, login TEXT NOT NULL,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      PRIMARY KEY (provider, subject)
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash BLOB PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      device TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL
    );
  `);

  // Avatar shown to friends (added after the first version of the table)
  const columns = (db.prepare("PRAGMA table_info(users)").all() as { name: string }[]).map((c) => c.name);
  if (!columns.includes("avatar")) db.exec("ALTER TABLE users ADD COLUMN avatar TEXT NOT NULL DEFAULT 'knight'");
  if (!columns.includes("color")) db.exec("ALTER TABLE users ADD COLUMN color TEXT NOT NULL DEFAULT 'amber'");
  if (!columns.includes("photo_v")) db.exec("ALTER TABLE users ADD COLUMN photo_v INTEGER NOT NULL DEFAULT 0");
  // Equipped title id (titles.ts)
  if (!columns.includes("title")) db.exec("ALTER TABLE users ADD COLUMN title TEXT");
  // Pseudo#number (2026-12-09): the number tells apart players with the same pseudo
  if (!columns.includes("tag")) {
    db.exec("ALTER TABLE users ADD COLUMN tag TEXT");
    db.exec("ALTER TABLE users ADD COLUMN name_key TEXT");
    db.exec("ALTER TABLE users ADD COLUMN name_changed_at INTEGER");
    db.exec("ALTER TABLE users ADD COLUMN must_rename INTEGER NOT NULL DEFAULT 0");
  }
  // Existing accounts: a free number each, and a new pseudo to choose if theirs breaks the rules
  for (const u of db.prepare("SELECT id, name FROM users WHERE tag IS NULL").all() as { id: string; name: string }[]) {
    const key = nameKey(u.name);
    const tag = freeTag(db, key);
    db.prepare("UPDATE users SET tag = ?, name_key = ?, must_rename = ? WHERE id = ?").run(tag, key, pseudoError(u.name) ? 1 : 0, u.id);
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS users_handle ON users (name_key, tag)");
  const photoDir = path.join(path.dirname(dbFile), "photos");
  fs.mkdirSync(photoDir, { recursive: true });
  const photoFiles = (id: string) => ["webp", "jpg"].map((ext) => path.join(photoDir, `${id}.${ext}`));
  const removePhotoFiles = (id: string) => photoFiles(id).forEach((f) => fs.rmSync(f, { force: true }));

  const q = {
    identity: db.prepare("SELECT user_id FROM identities WHERE provider = ? AND subject = ?"),
    addUser: db.prepare("INSERT INTO users (id, name, created_at, last_seen, tag, name_key) VALUES (?, ?, ?, ?, ?, ?)"),
    setName: db.prepare("UPDATE users SET name = ?, name_key = ?, tag = ?, name_changed_at = ?, must_rename = 0 WHERE id = ?"),
    setTag: db.prepare("UPDATE users SET tag = ? WHERE id = ?"),
    byHandle: db.prepare("SELECT id FROM users WHERE name_key = ? AND tag = ?"),
    handleOf: db.prepare("SELECT tag, name_changed_at, must_rename FROM users WHERE id = ?"),
    addIdentity: db.prepare("INSERT INTO identities (provider, subject, login, user_id) VALUES (?, ?, ?, ?)"),
    updateLogin: db.prepare("UPDATE identities SET login = ? WHERE provider = ? AND subject = ?"),
    addSession: db.prepare("INSERT INTO sessions (token_hash, user_id, device, created_at, expires_at) VALUES (?, ?, ?, ?, ?)"),
    session: db.prepare("SELECT user_id, expires_at FROM sessions WHERE token_hash = ?"),
    touchSession: db.prepare("UPDATE sessions SET expires_at = ? WHERE token_hash = ?"),
    touchUser: db.prepare("UPDATE users SET last_seen = ? WHERE id = ?"),
    user: db.prepare("SELECT id, name, avatar, color, photo_v, title, created_at FROM users WHERE id = ?"),
    setPhoto: db.prepare("UPDATE users SET photo_v = ? WHERE id = ?"),
    withPhotos: db.prepare("SELECT id, name, photo_v FROM users WHERE photo_v > 0 ORDER BY name"),
    identities: db.prepare("SELECT provider, login FROM identities WHERE user_id = ?"),
    sessions: db.prepare("SELECT device, created_at, expires_at FROM sessions WHERE user_id = ?"),
    restyle: db.prepare("UPDATE users SET avatar = ?, color = ? WHERE id = ?"),
    logout: db.prepare("DELETE FROM sessions WHERE token_hash = ?"),
    logoutAll: db.prepare("DELETE FROM sessions WHERE user_id = ?"),
    deleteUser: db.prepare("DELETE FROM users WHERE id = ?"),
    purge: db.prepare("DELETE FROM sessions WHERE expires_at < ?"),
    unlink: db.prepare("DELETE FROM identities WHERE user_id = ? AND provider = ?"),
  };
  q.purge.run(Date.now());

  const requests = new Map<string, LoginRequest>();
  const sweep = () => {
    const limit = Date.now() - REQUEST_MINUTES * 60_000;
    for (const [id, r] of requests) if (r.createdAt < limit) requests.delete(id);
  };
  const byState = (state: string) => [...requests.values()].find((r) => r.state === state);

  /** Address that answered (domain, old domain, Tailscale): the provider must send the player back there. */
  const origin = (request: FastifyRequest) => {
    const proto = request.headers["x-forwarded-proto"] === "https" ? "https" : request.protocol;
    return `${proto}://${request.host}`;
  };

  const userOf = (id: string): AccountUser | null => {
    const u = q.user.get(id) as { id: string; name: string; avatar: string; color: string; photo_v: number; title: string | null; created_at: number } | undefined;
    if (!u) return null;
    return {
      id: u.id,
      name: u.name,
      avatar: u.avatar,
      color: u.color,
      photo: photoPath(u.id, u.photo_v),
      title: u.title ?? null,
      ...(() => {
        const h = q.handleOf.get(id) as { tag: string; name_changed_at: number | null; must_rename: number };
        const after = h.name_changed_at ? h.name_changed_at + PSEUDO_CHANGE_DAYS * 86_400_000 : null;
        return { tag: h.tag, mustRename: h.must_rename === 1, renameAfter: after && after > Date.now() ? after : null };
      })(),
      createdAt: u.created_at,
      identities: q.identities.all(id) as AccountUser["identities"],
    };
  };

  /** The signed-in player, from "Authorization: Bearer <token>"; extends the session on use. */
  const authenticate = (request: FastifyRequest): { userId: string; tokenHash: Buffer } | null => {
    const header = request.headers.authorization;
    if (!header?.startsWith("Bearer ")) return null;
    const tokenHash = sha256(header.slice(7).trim());
    const row = q.session.get(tokenHash) as { user_id: string; expires_at: number } | undefined;
    if (!row || row.expires_at < Date.now()) return null;
    const now = Date.now();
    q.touchSession.run(now + SESSION_DAYS * 86_400_000, tokenHash);
    q.touchUser.run(now, row.user_id);
    return { userId: row.user_id, tokenHash };
  };

  const signIn = db.transaction((r: LoginRequest, device: string): string => {
    const identity = r.identity!;
    const now = Date.now();
    let userId = (q.identity.get(r.provider, identity.subject) as { user_id: string } | undefined)?.user_id;
    if (r.linkUserId) {
      if (!q.user.get(r.linkUserId)) throw new Error("Ce compte GambitLab n'existe plus.");
      if (userId && userId !== r.linkUserId) {
        throw new Error(`Ce compte ${providers()[r.provider]?.label ?? r.provider} est déjà lié à un autre compte GambitLab. Connecte-toi avec lui pour le délier d'abord.`);
      }
      if (userId) q.updateLogin.run(identity.login, r.provider, identity.subject);
      else q.addIdentity.run(r.provider, identity.subject, identity.login, r.linkUserId);
      r.done = true;
      return "";
    }
    if (userId) {
      q.updateLogin.run(identity.login, r.provider, identity.subject);
    } else {
      userId = randomUUID();
      // A pseudo that breaks the rules (a GitHub login, an old app name) starts as "Joueur"
      const wanted = tidyPseudo(r.name || identity.login);
      const name = pseudoError(wanted) ? DEFAULT_PSEUDO : wanted;
      q.addUser.run(userId, name, now, now, freeTag(db, nameKey(name)), nameKey(name));
      q.addIdentity.run(r.provider, identity.subject, identity.login, userId);
    }
    const token = random();
    q.addSession.run(sha256(token), userId, device, now, now + SESSION_DAYS * 86_400_000);
    return token;
  });

  // Forms of the confirmation page
  if (!app.hasContentTypeParser("application/x-www-form-urlencoded")) {
    app.addContentTypeParser("application/x-www-form-urlencoded", { parseAs: "string", bodyLimit: 2048 }, (_req, body, done) =>
      done(null, Object.fromEntries(new URLSearchParams(String(body)))),
    );
  }

  const failPage = (reply: FastifyReply, text: string) =>
    page(reply.status(400), "Connexion impossible", `<section class="auth"><h1>Connexion impossible</h1><p>${esc(text)}</p><p class="muted">Retourne dans GambitLab et recommence.</p><p><a class="btn ghost" href="/app/">Revenir au jeu</a></p></section>`);

  app.get("/api/auth/providers", async () =>
    Object.entries(providers()).map(([id, p]) => ({ id, label: p!.label })),
  );

  app.post("/api/auth/requests", { config: { rateLimit: { max: 20, timeWindow: "10 minutes" } } }, async (request, reply) => {
    const body = (request.body ?? {}) as { provider?: string; name?: unknown; web?: unknown; link?: unknown };
    const provider = body.provider as Provider;
    if (!providers()[provider]) return reply.status(400).send({ error: "Ce mode de connexion n'est pas disponible." });
    const linking = body.link === true ? authenticate(request) : null;
    if (body.link === true && !linking) return reply.status(401).send({ error: "Connexion expirée : reconnecte-toi." });
    sweep();
    if (requests.size >= MAX_REQUESTS) return reply.status(503).send({ error: "Trop de connexions en cours, réessaie dans une minute." });
    const pollSecret = random();
    const r: LoginRequest = {
      id: random(16),
      provider,
      pollHash: sha256(pollSecret),
      code: displayCode(),
      name: cleanName(body.name),
      web: body.web === true,
      createdAt: Date.now(),
      linkUserId: linking?.userId,
    };
    requests.set(r.id, r);
    if (r.web) {
      // Proves on the way back that the same browser started the sign-in
      const browserSecret = random();
      r.browserHash = sha256(browserSecret);
      const secure = origin(request).startsWith("https:") ? "; Secure" : "";
      reply.header("Set-Cookie", `${LOGIN_COOKIE}=${browserSecret}; Path=/auth; HttpOnly; SameSite=Lax; Max-Age=${REQUEST_MINUTES * 60}${secure}`);
    }
    return { requestId: r.id, pollSecret, code: r.code, url: `${origin(request)}/auth/${provider}/start?r=${r.id}` };
  });

  app.post("/api/auth/requests/poll", { config: { rateLimit: { max: 120, timeWindow: "1 minute" } } }, async (request, reply) => {
    const { requestId, pollSecret } = (request.body ?? {}) as { requestId?: string; pollSecret?: string };
    const r = typeof requestId === "string" ? requests.get(requestId) : undefined;
    if (!r || typeof pollSecret !== "string") return reply.status(404).send({ error: "Connexion expirée : recommence." });
    const given = sha256(pollSecret);
    if (!timingSafeEqual(given, r.pollHash)) return reply.status(404).send({ error: "Connexion expirée : recommence." });
    if (r.error) {
      requests.delete(r.id);
      return reply.status(409).send({ error: r.error });
    }
    if (r.done && r.linkUserId) {
      requests.delete(r.id);
      return { status: "done", linked: true, user: userOf(r.linkUserId) };
    }
    if (!r.token) return { status: "pending" };
    requests.delete(r.id);
    const auth = q.session.get(sha256(r.token)) as { user_id: string };
    return { status: "done", token: r.token, user: userOf(auth.user_id) };
  });

  app.get<{ Params: { provider: string }; Querystring: { r?: string } }>("/auth/:provider/start", async (request, reply) => {
    const r = request.query.r ? requests.get(request.query.r) : undefined;
    const cfg = providers()[request.params.provider as Provider];
    if (!r || !cfg || r.provider !== request.params.provider) return failPage(reply, "Ce lien de connexion a expiré.");
    r.state = random();
    const url = new URL(cfg.authorizeUrl);
    url.searchParams.set("client_id", cfg.clientId);
    url.searchParams.set("redirect_uri", `${origin(request)}/auth/${r.provider}/callback`);
    url.searchParams.set("scope", cfg.scope);
    url.searchParams.set("state", r.state);
    url.searchParams.set("response_type", "code");
    if (r.provider === "github") url.searchParams.set("allow_signup", "true");
    if (r.provider === "google") url.searchParams.set("prompt", "select_account");
    return reply.redirect(url.toString());
  });

  app.get<{ Params: { provider: string }; Querystring: { code?: string; state?: string; error?: string } }>(
    "/auth/:provider/callback",
    async (request, reply) => {
      const r = request.query.state ? byState(request.query.state) : undefined;
      const cfg = providers()[request.params.provider as Provider];
      if (!r || !cfg) return failPage(reply, "Cette connexion a expiré.");
      if (request.query.error || !request.query.code) return failPage(reply, "La connexion a été annulée.");
      r.state = undefined; // one use only
      try {
        r.identity = await cfg.identify(request.query.code, `${origin(request)}/auth/${r.provider}/callback`, cfg);
      } catch (err) {
        request.log.warn({ err }, "sign-in failed");
        return failPage(reply, err instanceof Error ? err.message : "Le fournisseur n'a pas répondu.");
      }
      if (r.web) {
        // Same browser as the one that clicked "Se connecter": straight back to the game
        const cookie = cookieOf(request, LOGIN_COOKIE);
        if (!cookie || !r.browserHash || !timingSafeEqual(sha256(cookie), r.browserHash)) {
          requests.delete(r.id);
          return failPage(reply, "Cette connexion a été lancée depuis un autre navigateur. Clique « Se connecter » dans le jeu, sur ce navigateur.");
        }
        try {
          r.token = signIn(r, "Navigateur");
        } catch (err) {
          r.error = err instanceof Error ? err.message : String(err);
        }
        return reply
          .header("Set-Cookie", `${LOGIN_COOKIE}=; Path=/auth; HttpOnly; SameSite=Lax; Max-Age=0`)
          .redirect(`/app/#auth=${encodeURIComponent(r.id)}`);
      }
      r.confirmNonce = random();
      // Last check before linking: someone could have sent this link to the player
      return page(
        reply.header("Cache-Control", "no-store"),
        "Confirmer la connexion",
        `<section class="auth"><h1>Connexion à GambitLab</h1>
<p>Compte ${esc(cfg.label)} : <strong>${esc(r.identity.login)}</strong></p>
<p>L'app GambitLab doit afficher ce code :</p><p class="auth-code">${esc(r.code)}</p>
<p class="muted">Si tu ne vois pas ce code dans ton app, ou si tu n'as pas lancé cette connexion toi-même, ferme cette page : quelqu'un essaie peut-être d'accéder à ton compte.</p>
<form method="post" action="/auth/confirm"><input type="hidden" name="r" value="${esc(r.id)}"><input type="hidden" name="n" value="${esc(r.confirmNonce)}">
<button class="btn" type="submit">C'est le même code, me connecter</button></form></section>`,
      );
    },
  );

  app.post("/auth/confirm", async (request, reply) => {
    const { r: id, n } = (request.body ?? {}) as { r?: string; n?: string };
    const r = id ? requests.get(id) : undefined;
    if (!r || !r.identity || !r.confirmNonce || n !== r.confirmNonce) return failPage(reply, "Cette connexion a expiré.");
    r.confirmNonce = undefined;
    const ua = String(request.headers["user-agent"] ?? "");
    const device = r.web ? "Navigateur" : /Windows/i.test(ua) ? "App Windows" : /Linux/i.test(ua) ? "App Linux" : "App";
    try {
      r.token = signIn(r, device);
    } catch (err) {
      r.error = err instanceof Error ? err.message : String(err);
      return failPage(reply, r.error);
    }
    return page(
      reply.header("Cache-Control", "no-store"),
      "Connecté",
      `<section class="auth"><h1>C'est fait !</h1><p>${r.linkUserId ? `Ton compte ${esc(providers()[r.provider]?.label ?? "")} est lié à GambitLab.` : "Tu es connecté."} Retourne dans l'app GambitLab : elle se met à jour toute seule.</p><p class="muted">Tu peux fermer cette page.</p></section>`,
    );
  });

  // ------------------------------------------------------------------ The account
  const requireUser = async (request: FastifyRequest, reply: FastifyReply) => {
    const auth = authenticate(request);
    if (!auth) return reply.status(401).send({ error: "Connexion expirée : reconnecte-toi." });
    (request as FastifyRequest & { auth?: typeof auth }).auth = auth;
  };
  const authOf = (request: FastifyRequest) => (request as FastifyRequest & { auth: { userId: string; tokenHash: Buffer } }).auth;

  app.get("/api/me", { preHandler: requireUser }, async (request) => userOf(authOf(request).userId));

  // The profile friends see: pseudo and avatar, kept in step with the app
  // The avatar friends see, kept in step with the app (the pseudo changes only through PUT /api/me/name)
  app.patch("/api/me", { preHandler: requireUser }, async (request) => {
    const body = (request.body ?? {}) as { avatar?: unknown; color?: unknown };
    const current = userOf(authOf(request).userId)!;
    const word = (v: unknown, fallback: string) => (typeof v === "string" && /^[a-z]{2,16}$/.test(v) ? v : fallback);
    q.restyle.run(word(body.avatar, current.avatar), word(body.color, current.color), current.id);
    return userOf(current.id);
  });

  /**
   * A new pseudo: within the rules, once every PSEUDO_CHANGE_DAYS days (leaving "Joueur" or a
   * pseudo that broke the rules is free). The #number stays when it is free with the new pseudo.
   */
  app.put("/api/me/name", { preHandler: requireUser, config: { rateLimit: { max: 10, timeWindow: "10 minutes" } } }, async (request, reply) => {
    const current = userOf(authOf(request).userId)!;
    const name = tidyPseudo(String((request.body as { name?: unknown } | null)?.name ?? ""));
    const problem = pseudoError(name);
    if (problem) return reply.status(400).send({ error: problem });
    if (name === current.name) return current;
    const free = current.mustRename || current.name === DEFAULT_PSEUDO;
    if (!free && current.renameAfter) {
      const day = new Date(current.renameAfter).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
      return reply.status(409).send({ error: `Tu pourras rechanger de pseudo le ${day} (une fois tous les ${PSEUDO_CHANGE_DAYS} jours).` });
    }
    const key = nameKey(name);
    const mine = q.byHandle.get(key, current.tag) as { id: string } | undefined;
    const tag = !mine || mine.id === current.id ? current.tag : freeTag(db, key);
    q.setName.run(name, key, tag, free ? null : Date.now(), current.id);
    return userOf(current.id);
  });

  // Unlinks a provider; at least one way to sign in must remain
  app.delete<{ Params: { provider: string } }>("/api/me/identities/:provider", { preHandler: requireUser }, async (request, reply) => {
    const id = authOf(request).userId;
    const linked = q.identities.all(id) as { provider: string }[];
    if (!linked.some((i) => i.provider === request.params.provider)) return reply.status(404).send({ error: "Ce compte n'est pas lié." });
    if (linked.length < 2) return reply.status(400).send({ error: "Garde au moins un moyen de connexion, ou supprime ton compte." });
    q.unlink.run(id, request.params.provider);
    return userOf(id);
  });

  app.post("/api/auth/logout", { preHandler: requireUser }, async (request) => {
    q.logout.run(authOf(request).tokenHash);
    return { ok: true };
  });

  app.post("/api/auth/logout-all", { preHandler: requireUser }, async (request) => {
    q.logoutAll.run(authOf(request).userId);
    return { ok: true };
  });

  // Everything the server holds about the account (RGPD)
  // ------------------------------------------------- The player's save (games, profile, settings)
  // Kept with the account so that signing in on another device brings everything back.
  // Deleted with the account (ON DELETE CASCADE), included in the data export.
  db.exec(`CREATE TABLE IF NOT EXISTS user_data (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    version INTEGER NOT NULL, data TEXT NOT NULL, updated_at INTEGER NOT NULL
  )`);
  const dataQ = {
    get: db.prepare("SELECT version, data FROM user_data WHERE user_id = ?"),
    put: db.prepare(
      "INSERT INTO user_data (user_id, version, data, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET version = excluded.version, data = excluded.data, updated_at = excluded.updated_at",
    ),
  };
  const SAVE_MAX = 6 * 1024 * 1024;
  const history = createHistory(db);
  app.get("/api/me/data", { preHandler: requireUser, config: { rateLimit: { max: 120, timeWindow: "1 minute" } } }, async (request, reply) => {
    const row = dataQ.get.get(authOf(request).userId) as { version: number; data: string } | undefined;
    return reply.header("Cache-Control", "no-store").send({ version: row?.version ?? 0, data: row ? (JSON.parse(row.data) as unknown) : null });
  });
  app.put<{ Body: { version?: unknown; data?: unknown } }>(
    "/api/me/data",
    { preHandler: requireUser, bodyLimit: SAVE_MAX, config: { rateLimit: { max: 60, timeWindow: "1 minute" } } },
    async (request, reply) => {
      const { version, data } = request.body ?? {};
      const ok =
        typeof version === "number" && Number.isInteger(version) && version >= 0 &&
        typeof data === "object" && data !== null && (data as { v?: unknown }).v === 1 && Array.isArray((data as { games?: unknown }).games);
      if (!ok) return reply.status(400).send({ error: "Données invalides." });
      const id = authOf(request).userId;
      // Another device wrote meanwhile: the client merges and retries
      const row = dataQ.get.get(id) as { version: number } | undefined;
      if ((row?.version ?? 0) !== version) return reply.status(409).send({ error: "Version dépassée." });
      const before = (dataQ.get.get(id) as { data: string } | undefined)?.data ?? null;
      dataQ.put.run(id, version + 1, JSON.stringify(data), Date.now());
      const client = request.headers["x-gl-client"];
      history.record(id, before, data, version + 1, typeof client === "string" ? client.slice(0, 40) : null);
      return { version: version + 1 };
    },
  );

  // ------------------------------------------- Game reviews (one per game, too big for the save)
  db.exec(`CREATE TABLE IF NOT EXISTS user_reviews (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    key TEXT NOT NULL, data TEXT NOT NULL, updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, key)
  )`);
  const reviewQ = {
    keys: db.prepare("SELECT key FROM user_reviews WHERE user_id = ?"),
    get: db.prepare("SELECT data FROM user_reviews WHERE user_id = ? AND key = ?"),
    put: db.prepare(
      "INSERT INTO user_reviews (user_id, key, data, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at",
    ),
    // Keeps the most recent ones
    trim: db.prepare(
      "DELETE FROM user_reviews WHERE user_id = ? AND key NOT IN (SELECT key FROM user_reviews WHERE user_id = ? ORDER BY updated_at DESC LIMIT ?)",
    ),
  };
  const REVIEWS_MAX = 400;
  const keyParams = { params: { type: "object", properties: { key: { type: "string", pattern: "^[a-f0-9]{1,8}-[0-9]{1,6}$" } } } } as const;
  app.get("/api/me/reviews", { preHandler: requireUser }, async (request, reply) =>
    reply.header("Cache-Control", "no-store").send((reviewQ.keys.all(authOf(request).userId) as { key: string }[]).map((r) => r.key)),
  );
  app.get<{ Params: { key: string } }>("/api/me/reviews/:key", { preHandler: requireUser, schema: keyParams }, async (request, reply) => {
    const row = reviewQ.get.get(authOf(request).userId, request.params.key) as { data: string } | undefined;
    if (!row) return reply.status(404).send({ error: "Pas d'analyse." });
    return reply.header("Cache-Control", "no-store").type("application/json").send(row.data);
  });
  app.put<{ Params: { key: string }; Body: { v?: unknown; review?: unknown } }>(
    "/api/me/reviews/:key",
    { preHandler: requireUser, schema: keyParams, bodyLimit: 2 * 1024 * 1024, config: { rateLimit: { max: 120, timeWindow: "1 minute" } } },
    async (request, reply) => {
      const { v, review } = request.body ?? {};
      if (typeof v !== "number" || typeof review !== "object" || review === null || !Array.isArray((review as { plies?: unknown }).plies)) {
        return reply.status(400).send({ error: "Analyse invalide." });
      }
      const id = authOf(request).userId;
      reviewQ.put.run(id, request.params.key, JSON.stringify({ v, review }), Date.now());
      reviewQ.trim.run(id, id, REVIEWS_MAX);
      return { ok: true };
    },
  );

  const alsoExport: AccountsApi["alsoExport"] = {};
  const moreOf = (id: string) => Object.fromEntries(Object.entries(alsoExport).map(([name, of]) => [name, of(id)]));
  app.get("/api/me/export", { preHandler: requireUser }, async (request) => {
    const id = authOf(request).userId;
    const save = dataQ.get.get(id) as { data: string } | undefined;
    return { account: userOf(id), sessions: q.sessions.all(id), save: save ? (JSON.parse(save.data) as unknown) : null, ...moreOf(id), exportedAt: new Date().toISOString() };
  });

  // ------------------------------------------------------------------ Profile picture
  app.put<{ Body: { image?: unknown } }>(
    "/api/me/photo",
    { preHandler: requireUser, bodyLimit: 400 * 1024, config: { rateLimit: { max: 10, timeWindow: "10 minutes" } } },
    async (request, reply) => {
      const raw = request.body?.image;
      const photo = typeof raw === "string" && /^[A-Za-z0-9+/=]+$/.test(raw) ? cleanPhoto(Buffer.from(raw, "base64")) : null;
      if (!photo) return reply.status(400).send({ error: "Image refusée : une photo WebP ou JPEG de moins de 200 Ko." });
      const id = authOf(request).userId;
      removePhotoFiles(id);
      fs.writeFileSync(path.join(photoDir, `${id}.${photo.type}`), photo.bytes, { mode: 0o644 });
      const current = (q.user.get(id) as { photo_v: number }).photo_v;
      q.setPhoto.run(Math.max(current, 0) + 1, id);
      return userOf(id);
    },
  );
  app.delete("/api/me/photo", { preHandler: requireUser }, async (request) => {
    const id = authOf(request).userId;
    removePhotoFiles(id);
    q.setPhoto.run(0, id);
    return userOf(id);
  });
  app.get<{ Params: { id: string } }>(
    "/api/photos/:id",
    { schema: { params: { type: "object", properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" } } } } },
    async (request, reply) => {
      const file = photoFiles(request.params.id).find((f) => fs.existsSync(f));
      if (!file) return reply.status(404).send({ error: "Pas de photo." });
      return reply
        .type(file.endsWith(".webp") ? "image/webp" : "image/jpeg")
        // Versioned address: a new picture has a new ?v=, so the old one can stay cached
        .header("Cache-Control", "public, max-age=604800")
        .header("X-Content-Type-Options", "nosniff")
        .send(fs.readFileSync(file));
    },
  );

  app.delete("/api/me", { preHandler: requireUser }, async (request) => {
    removePhotoFiles(authOf(request).userId);
    q.deleteUser.run(authOf(request).userId); // identities and sessions follow (ON DELETE CASCADE)
    return { ok: true };
  });

  /** The signed-in player of a raw token (multiplayer socket), or null */
  const userIdOfToken = (token: unknown): string | null => {
    if (typeof token !== "string" || token.length > 200) return null;
    const row = q.session.get(sha256(token)) as { user_id: string; expires_at: number } | undefined;
    return row && row.expires_at >= Date.now() ? row.user_id : null;
  };

  return {
    alsoExport,
    db,
    requireUser,
    userIdOf: (request) => authOf(request).userId,
    userOf,
    signedIn: (request) => authenticate(request)?.userId ?? null,
    userIdOfToken,
    byHandle: (name, tag) => (q.byHandle.get(nameKey(name), tag.toUpperCase()) as { id: string } | undefined)?.id ?? null,
    setTag: (id, tag) => {
      const u = userOf(id);
      const t = tag.toUpperCase();
      if (!u || !/^[A-Z0-9]{2,6}$/.test(t)) return false;
      const other = q.byHandle.get(nameKey(u.name), t) as { id: string } | undefined;
      if (other && other.id !== id) return false;
      q.setTag.run(t, id);
      return true;
    },
    history,
    admin: {
      /** Any valid pseudo, no waiting time; the #number stays when it is free with it */
      rename: (id, raw) => {
        const u = userOf(id);
        if (!u) return { ok: false, error: "Compte introuvable." };
        const name = tidyPseudo(raw);
        const problem = pseudoError(name);
        if (problem) return { ok: false, error: problem };
        const key = nameKey(name);
        const other = q.byHandle.get(key, u.tag) as { id: string } | undefined;
        q.setName.run(name, key, !other || other.id === id ? u.tag : freeTag(db, key), null, id);
        return { ok: true };
      },
      /** The player must pick a new pseudo at their next visit */
      forceRename: (id) => void db.prepare("UPDATE users SET must_rename = 1 WHERE id = ?").run(id),
      logoutAll: (id) => void q.logoutAll.run(id),
      remove: (id) => {
        removePhotoFiles(id);
        q.deleteUser.run(id);
      },
      /** Puts back an older save, as a new version (devices merge it at their next sync) */
      restore: (id, data) => {
        const row = dataQ.get.get(id) as { version: number; data: string } | undefined;
        const version = (row?.version ?? 0) + 1;
        dataQ.put.run(id, version, JSON.stringify(data), Date.now());
        history.record(id, row?.data ?? null, data, version, "admin");
        return version;
      },
      exportOf: (id) => {
        const save = dataQ.get.get(id) as { data: string } | undefined;
        return { account: userOf(id), sessions: q.sessions.all(id), save: save ? (JSON.parse(save.data) as unknown) : null, ...moreOf(id), exportedAt: new Date().toISOString() };
      },
    },
    photos: {
      list: () => (q.withPhotos.all() as { id: string; name: string; photo_v: number }[]).map((u) => ({ id: u.id, name: u.name, photo: photoPath(u.id, u.photo_v)! })),
      remove: (id: string) => {
        removePhotoFiles(id);
        q.setPhoto.run(0, id);
      },
    },
  };
}

/** Same pseudo for the #number: case, accents and spaces do not count ("Élodie" = "elodie") */
export const nameKey = (name: string) => tidyPseudo(name).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** A #number nobody with this pseudo has: 4 digits, 5 if the pseudo is very common */
function freeTag(db: Database.Database, key: string): string {
  const taken = db.prepare("SELECT 1 FROM users WHERE name_key = ? AND tag = ?");
  for (let i = 0; i < 200; i++) {
    const tag = String(1000 + (randomBytes(2).readUInt16BE() % 9000));
    if (!taken.get(key, tag)) return tag;
  }
  for (;;) {
    const tag = String(10000 + (randomBytes(3).readUIntBE(0, 3) % 90000));
    if (!taken.get(key, tag)) return tag;
  }
}

export interface AccountsApi {
  /** What the other parts keep about a player, by name: joined to the export of their data */
  alsoExport: Record<string, (userId: string) => unknown>;
  db: Database.Database;
  /** preHandler: 401 unless signed in */
  requireUser: (request: FastifyRequest, reply: FastifyReply) => Promise<unknown>;
  userIdOf: (request: FastifyRequest) => string;
  userOf: (id: string) => AccountUser | null;
  /** Signed-in player of a request ("Authorization: Bearer"), or null */
  signedIn: (request: FastifyRequest) => string | null;
  userIdOfToken: (token: unknown) => string | null;
  /** The player with this pseudo#number, or null */
  byHandle: (name: string, tag: string) => string | null;
  /** Admin: a special #number (letters too, "CEO"); false when someone with that pseudo has it */
  setTag: (id: string, tag: string) => boolean;
  /** What changed at each sync */
  history: History;
  /** Account actions of the admin hub */
  admin: {
    rename: (id: string, name: string) => { ok: true } | { ok: false; error: string };
    forceRename: (id: string) => void;
    logoutAll: (id: string) => void;
    remove: (id: string) => void;
    restore: (id: string, data: unknown) => number;
    exportOf: (id: string) => unknown;
  };
  /** Profile pictures, for the admin (moderation) */
  photos: { list: () => { id: string; name: string; photo: string }[]; remove: (id: string) => void };
}
