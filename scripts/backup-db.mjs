// Daily backup of GambitLab's production data, on another physical disk than the server's.
//   node scripts/backup-db.mjs            (run every night by gambitlab-backup.timer)
// Copies the database with SQLite's online backup (safe while the server writes), checks it,
// adds the small data files (blocks, contact messages, alert settings, admin account) and the
// profile pictures, in one folder per day. Keeps 14 daily, 8 weekly (Sundays) and 12 monthly
// (the 1st) copies. On failure, posts to the admin's Discord alert channel if one is set.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = process.env.GAMBITLAB_DATA ?? path.join(ROOT, "apps/server/data");
const DEST = process.env.GAMBITLAB_BACKUP_DIR ?? "/mnt/medias/backups/gambitlab";
const KEEP = { daily: 14, weekly: 8, monthly: 12 };
const SMALL = ["admin.json", "alerts.json", "blocks.json", "messages.json", "rooms.json"];

const day = new Date().toISOString().slice(0, 10);
const log = (m) => console.log(`${new Date().toISOString()} ${m}`);

async function notifyFailure(text) {
  try {
    const { discord } = JSON.parse(fs.readFileSync(path.join(DATA, "alerts.json"), "utf8"));
    if (!discord) return;
    await fetch(discord, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: "GambitLab", content: `**Sauvegarde ratée**\n${text}` }), signal: AbortSignal.timeout(8000) });
  } catch {
    // nothing more we can do: the systemd journal keeps the error
  }
}

async function main() {
  const Database = createRequire(path.join(ROOT, "apps/server/package.json"))("better-sqlite3");
  const kind = new Date().getDate() === 1 ? "monthly" : new Date().getDay() === 0 ? "weekly" : "daily";
  const dir = path.join(DEST, kind, day);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  fs.chmodSync(DEST, 0o700);

  // The database, then a check that the copy opens and is whole
  const src = new Database(path.join(DATA, "gambitlab.db"), { readonly: true, fileMustExist: true });
  const target = path.join(dir, "gambitlab.db");
  try {
    await src.backup(target);
  } finally {
    src.close();
  }
  const copy = new Database(target, { readonly: true });
  const check = copy.pragma("integrity_check", { simple: true });
  const users = copy.prepare("SELECT count(*) AS n FROM users").get().n;
  copy.close();
  if (check !== "ok") throw new Error(`copie abîmée (${check})`);

  for (const f of SMALL) if (fs.existsSync(path.join(DATA, f))) fs.copyFileSync(path.join(DATA, f), path.join(dir, f));
  if (fs.existsSync(path.join(DATA, "photos"))) fs.cpSync(path.join(DATA, "photos"), path.join(dir, "photos"), { recursive: true });
  for (const f of fs.readdirSync(dir)) fs.chmodSync(path.join(dir, f), 0o600 | (fs.statSync(path.join(dir, f)).isDirectory() ? 0o100 : 0));

  // Old copies go, per kind
  for (const [k, n] of Object.entries(KEEP)) {
    const base = path.join(DEST, k);
    if (!fs.existsSync(base)) continue;
    const days = fs.readdirSync(base).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().reverse();
    for (const old of days.slice(n)) fs.rmSync(path.join(base, old), { recursive: true, force: true });
  }
  const size = fs.statSync(target).size;
  log(`sauvegarde ${kind} ${day} : ${users} comptes, ${(size / 1048576).toFixed(1)} Mo, intégrité ok`);
}

main().catch(async (e) => {
  log(`ÉCHEC : ${e.message}`);
  await notifyFailure(`${day} : ${e.message}`);
  process.exit(1);
});
