import { Channel as IpcChannel, invoke } from "@tauri-apps/api/core";
import { channel } from "./channel";
import { isDesktop } from "./native";

export interface AvailableUpdate {
  version: string;
  body: string | null;
  /** Back to an older version: the one of the channel just chosen */
  downgrade: boolean;
}

/** Null when up to date, offline, or running in a browser. */
export async function findUpdate(): Promise<AvailableUpdate | null> {
  if (!isDesktop) return null;
  try {
    return await invoke<AvailableUpdate | null>("update_check", { beta: channel().test });
  } catch (err) {
    console.error("Vérification des mises à jour impossible", err);
    return null;
  }
}

/** Downloads, verifies the signature, installs, restarts. */
export async function installUpdate(onProgress: (percent: number | null) => void): Promise<void> {
  const events = new IpcChannel<number | null>();
  events.onmessage = onProgress;
  await invoke("update_install", { events });
}
