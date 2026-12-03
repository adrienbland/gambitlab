import { apiFetch } from "./identity";
import { isDesktop } from "./native";
import { loadJson, saveJson } from "./storage";

/** Optional account: sign-in goes through a provider, GambitLab never sees a password. */
export interface Account {
  id: string;
  name: string;
  createdAt: number;
  identities: { provider: string; login: string }[];
}
export interface AuthProvider {
  id: string;
  label: string;
}
export interface PendingLogin {
  requestId: string;
  pollSecret: string;
  /** Shown here and in the browser: the player checks they match */
  code: string;
  url: string;
}

/** Per channel, like every save: the test and normal servers have their own accounts. */
const KEY = "gambitlab_account_v1";
const PENDING_KEY = "gambitlab_login_pending";
interface Stored {
  token: string;
  account: Account;
}

export const loadAccount = (): Stored | null => loadJson<Stored>(KEY);
const saveAccount = (s: Stored | null) => saveJson(KEY, s);

const base = (serverUrl: string) => serverUrl.replace(/\/$/, "");
async function call<T>(serverUrl: string, path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const res = await apiFetch(`${base(serverUrl)}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; message?: string; statusCode?: number };
  // Our own errors send { error }, thrown ones arrive as Fastify's { statusCode, error, message }
  const text = data.statusCode ? data.message : data.error;
  if (!res.ok) throw Object.assign(new Error(text ?? `Erreur ${res.status}`), { status: res.status });
  return data;
}

export const fetchProviders = (serverUrl: string) => call<AuthProvider[]>(serverUrl, "/api/auth/providers");

/** Starts a sign-in. The app opens the browser; the website version goes there in the same tab. */
export async function startLogin(serverUrl: string, provider: string, name: string, link = false): Promise<PendingLogin> {
  const web = !isDesktop;
  const login = await call<PendingLogin>(
    serverUrl,
    "/api/auth/requests",
    { method: "POST", body: JSON.stringify({ provider, name, web, link }) },
    // Linking adds the provider to the account signed in here
    link ? loadAccount()?.token : undefined,
  );
  if (isDesktop) {
    const { openUrl } = await import("@tauri-apps/plugin-opener");
    await openUrl(login.url);
  } else {
    // Kept for the return to /app/#auth=...
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(login));
    window.location.assign(login.url);
  }
  return login;
}

/** Null while the player has not confirmed in the browser. */
export async function pollLogin(serverUrl: string, login: PendingLogin): Promise<Account | null> {
  const r = await call<
    { status: "pending" } | { status: "done"; token: string; user: Account } | { status: "done"; linked: true; user: Account }
  >(serverUrl, "/api/auth/requests/poll", {
    method: "POST",
    body: JSON.stringify({ requestId: login.requestId, pollSecret: login.pollSecret }),
  });
  if (r.status !== "done") return null;
  if ("linked" in r) {
    const stored = loadAccount();
    if (stored) saveAccount({ ...stored, account: r.user });
    return r.user;
  }
  saveAccount({ token: r.token, account: r.user });
  return r.user;
}

/** Website version: back from the browser sign-in with #auth=<id>. */
export async function finishWebLogin(serverUrl: string): Promise<Account | null> {
  const match = /^#auth=(.+)$/.exec(window.location.hash);
  if (!match) return null;
  history.replaceState(null, "", window.location.pathname + window.location.search);
  const raw = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  const pending = raw ? (JSON.parse(raw) as PendingLogin) : null;
  if (!pending || pending.requestId !== decodeURIComponent(match[1]!)) return null;
  return pollLogin(serverUrl, pending);
}

/** Refreshes the account; signs out locally if the session is no longer valid. */
export async function refreshAccount(serverUrl: string): Promise<Account | null> {
  const stored = loadAccount();
  if (!stored) return null;
  try {
    const account = await call<Account>(serverUrl, "/api/me", {}, stored.token);
    saveAccount({ ...stored, account });
    return account;
  } catch (err) {
    if ((err as { status?: number }).status === 401) {
      saveAccount(null);
      return null;
    }
    return stored.account; // offline: keep what we know
  }
}

const withToken = async <T>(serverUrl: string, path: string, init: RequestInit = {}): Promise<T> => {
  const stored = loadAccount();
  if (!stored) throw new Error("Pas connecté.");
  return call<T>(serverUrl, path, init, stored.token);
};

export async function logout(serverUrl: string, everywhere = false): Promise<void> {
  await withToken(serverUrl, everywhere ? "/api/auth/logout-all" : "/api/auth/logout", { method: "POST" }).catch(() => {});
  saveAccount(null);
}

export async function deleteAccount(serverUrl: string): Promise<void> {
  await withToken(serverUrl, "/api/me", { method: "DELETE" });
  saveAccount(null);
}

export const exportAccount = (serverUrl: string) => withToken<unknown>(serverUrl, "/api/me/export");

/** Removes a provider from the account (the server keeps at least one). */
export async function unlinkProvider(serverUrl: string, provider: string): Promise<Account> {
  const account = await withToken<Account>(serverUrl, `/api/me/identities/${encodeURIComponent(provider)}`, { method: "DELETE" });
  const stored = loadAccount();
  if (stored) saveAccount({ ...stored, account });
  return account;
}

/** Any call made as the signed-in player. */
export const authed = <T>(serverUrl: string, path: string, init: RequestInit = {}) => withToken<T>(serverUrl, path, init);
