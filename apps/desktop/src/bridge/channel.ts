/** "Canal de test": same app, separate saves, test server and beta updates. */
export interface Channel {
  test: boolean;
  url: string;
}
export const CHANNEL_KEY = "gambitlab_channel_v1";

let current: Channel = { test: false, url: "" };
export const channel = (): Channel => current;

export function readChannel(raw: string | null): void {
  try {
    const c = raw ? (JSON.parse(raw) as Partial<Channel>) : {};
    current = { test: c.test === true && isTestUrl(c.url ?? ""), url: typeof c.url === "string" ? c.url : "" };
  } catch {
    current = { test: false, url: "" };
  }
}

export function isTestUrl(url: string): boolean {
  try {
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
}

/** Saves of the test channel never mix with the real ones. */
export const scoped = (key: string): string => (current.test && key !== CHANNEL_KEY ? `${key}_test` : key);
