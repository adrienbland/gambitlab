import { invoke } from "@tauri-apps/api/core";
import { relaunch } from "@tauri-apps/plugin-process";
import { check, type Update } from "@tauri-apps/plugin-updater";
import { isDesktop } from "./native";

export type AvailableUpdate = Update;

/** Null when up to date, offline, or running in a browser. */
export async function findUpdate(): Promise<AvailableUpdate | null> {
  if (!isDesktop) return null;
  try {
    return await check({ timeout: 30_000 });
  } catch (err) {
    console.error("Vérification des mises à jour impossible", err);
    return null;
  }
}

/** Downloads, verifies the signature, installs, restarts. */
export async function installUpdate(
  update: AvailableUpdate,
  onProgress: (percent: number | null) => void,
): Promise<void> {
  let total = 0;
  let done = 0;
  await update.download((e) => {
    if (e.event === "Started") total = e.data.contentLength ?? 0;
    if (e.event === "Progress") done += e.data.chunkLength;
    onProgress(total ? Math.min(100, Math.round((done / total) * 100)) : null);
  });
  await invoke("engine_stop");
  await update.install();
  await relaunch();
}
