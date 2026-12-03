import { isDesktop } from "./native";

/** True while the player is not looking at the app (another window, minimised, other tab). */
export const appInBackground = () => document.hidden || !document.hasFocus();

/** Asked once, from a click (browsers refuse otherwise). */
export async function askNotifyPermission(): Promise<void> {
  try {
    if (isDesktop) {
      const n = await import("@tauri-apps/plugin-notification");
      if (!(await n.isPermissionGranted())) await n.requestPermission();
    } else if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
  } catch {
    // no notifications on this system: the badges in the app remain
  }
}

/**
 * Unread count outside the app: in the window title ("(2) GambitLab") and, on the desktop,
 * the taskbar button flashes (Windows) or the dock icon shows the number (macOS, Linux).
 */
export async function showUnread(count: number, attention: boolean): Promise<void> {
  const title = count > 0 ? `(${count}) GambitLab` : "GambitLab";
  document.title = title;
  if (!isDesktop) return;
  try {
    const { getCurrentWindow, UserAttentionType } = await import("@tauri-apps/api/window");
    const w = getCurrentWindow();
    await w.setTitle(title);
    await w.setBadgeCount(count > 0 ? count : undefined).catch(() => {});
    if (attention && count > 0) await w.requestUserAttention(UserAttentionType.Informational);
  } catch {
    // older systems: the title is enough
  }
}

/** A system notification; silently nothing if not allowed. */
export async function notify(title: string, body: string): Promise<void> {
  try {
    if (isDesktop) {
      const n = await import("@tauri-apps/plugin-notification");
      if (await n.isPermissionGranted()) n.sendNotification({ title, body });
    } else if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, icon: "/app/icon-192.png" });
    }
  } catch {
    // ignore
  }
}
