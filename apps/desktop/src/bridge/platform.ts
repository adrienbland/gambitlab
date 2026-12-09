/** Multiplayer, Chess.com and coach server used by the installed app. */
const PUBLIC_SERVER_URL = "https://gambitlab.fr";

export type RuntimeEnvironment = "tauri_desktop" | "tauri_mobile" | "web_mirror";

export function detectRuntime(): RuntimeEnvironment {
  if (typeof window !== "undefined" && "__TAURI_INTERNALS__" in window) {
    // The Android app: no bundled Stockfish, no self-update (the engine runs on the server)
    return /Android|iPhone|iPad/i.test(navigator.userAgent) ? "tauri_mobile" : "tauri_desktop";
  }
  return "web_mirror";
}

/**
 * Automatically resolves the GambitLab Backend URL based on how the user opened the app
 * (VPN, LAN, custom domain, or localhost).
 */
export function resolveDefaultServerUrl(): string {
  const envUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (typeof window !== "undefined") {
    // Web version: served by the server itself
    if (window.location.pathname.startsWith("/app")) return window.location.origin;
    const host = window.location.hostname;
    if (host && host !== "localhost" && host !== "127.0.0.1" && host !== "tauri.localhost") {
      const protocol = window.location.protocol === "https:" ? "https:" : "http:";
      return `${protocol}//${host}:4100`;
    }
  }
  if (envUrl) return envUrl;
  return detectRuntime() !== "web_mirror" ? PUBLIC_SERVER_URL : "http://127.0.0.1:4100";
}

export function resolveWsUrl(httpServerUrl: string): string {
  const base = httpServerUrl.replace(/\/$/, "");
  if (base.startsWith("https://")) {
    return `${base.replace("https://", "wss://")}/ws`;
  }
  return `${base.replace("http://", "ws://")}/ws`;
}
