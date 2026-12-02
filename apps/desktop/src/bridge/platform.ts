export type RuntimeEnvironment = "tauri_desktop" | "web_mirror";

export function detectRuntime(): RuntimeEnvironment {
  if (typeof window !== "undefined" && "__TAURI_INTERNALS__" in window) {
    return "tauri_desktop";
  }
  return "web_mirror";
}

/**
 * Automatically resolves the GambitLab Backend URL based on how the user opened the app
 * (Tailscale 100.64.0.10, LAN 192.168.1.10, custom domain, or localhost).
 */
export function resolveDefaultServerUrl(): string {
  const envUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host && host !== "localhost" && host !== "127.0.0.1" && host !== "tauri.localhost") {
      const protocol = window.location.protocol === "https:" ? "https:" : "http:";
      return `${protocol}//${host}:4100`;
    }
  }
  return envUrl || "http://127.0.0.1:4100";
}

export function resolveWsUrl(httpServerUrl: string): string {
  const base = httpServerUrl.replace(/\/$/, "");
  if (base.startsWith("https://")) {
    return `${base.replace("https://", "wss://")}/ws`;
  }
  return `${base.replace("http://", "ws://")}/ws`;
}
