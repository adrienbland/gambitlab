import { loadJson, loadSettings, saveJson } from "./storage";

const KEY = "gambitlab_client_v1";

declare const __APP_VERSION__: string;
export const APP_VERSION = __APP_VERSION__;

let cached: string | null = null;

/** Random id of this installation (not tied to a person), used by the server's activity journal. */
export function clientId(): string {
  if (cached) return cached;
  cached = loadJson<string>(KEY);
  if (!cached) {
    const bytes = crypto.getRandomValues(new Uint8Array(12));
    cached = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
    saveJson(KEY, cached);
  }
  return cached;
}

export const clientHeaders = (): Record<string, string> => {
  const name = loadSettings().name.trim().slice(0, 32);
  // Signed in: the session goes with every call (bots and rooms need an account)
  const token = loadJson<{ token?: string }>("gambitlab_account_v1")?.token;
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    "X-GL-Client": clientId(),
    "X-GL-Version": APP_VERSION,
    // Headers are ASCII only: accents and emoji travel encoded
    ...(name ? { "X-GL-Name": encodeURIComponent(name) } : {}),
  };
};

export const apiFetch = (url: string, init: RequestInit = {}): Promise<Response> =>
  fetch(url, { ...init, headers: { ...(init.headers as Record<string, string>), ...clientHeaders() } });
