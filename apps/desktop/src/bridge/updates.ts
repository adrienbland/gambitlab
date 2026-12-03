import { Channel as IpcChannel, invoke } from "@tauri-apps/api/core";
import { channel } from "./channel";
import { isDesktop } from "./native";

export interface AvailableUpdate {
  version: string;
  body: string | null;
  /** Back to an older version: the one of the channel just chosen */
  downgrade: boolean;
}

/** Null when up to date or running in a browser. Throws when no address answered. */
export async function findUpdate(server: string): Promise<AvailableUpdate | null> {
  if (!isDesktop) return null;
  return invoke<AvailableUpdate | null>("update_check", { beta: channel().test, server });
}

/** Downloads, verifies the signature, installs, restarts. */
export async function installUpdate(onProgress: (percent: number | null) => void): Promise<void> {
  const events = new IpcChannel<number | null>();
  events.onmessage = onProgress;
  await invoke("update_install", { events });
}
