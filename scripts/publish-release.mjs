#!/usr/bin/env node
// Signs the installers of a GitHub release and publishes them for the in-app updater.
// Usage: node scripts/publish-release.mjs 0.5.0 [--from <folder with installers>] [--base <url>] [--out <dir>] [--with-source]
// The signing key stays on this machine (~/.tauri/gambitlab.key), never on GitHub.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [version, ...rest] = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = rest.indexOf(name);
  return i === -1 ? fallback : rest[i + 1];
};
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
  console.error("Usage: node scripts/publish-release.mjs <version> [--from folder]");
  process.exit(1);
}
const base = opt("--base", "https://gambitlab.duckdns.org").replace(/\/$/, "");
const out = path.resolve(opt("--out", path.join(root, "apps/server/data/updates")));
const key = process.env.GAMBITLAB_SIGNING_KEY ?? path.join(os.homedir(), ".tauri/gambitlab.key");

const notes = releaseNotes(version);
let from = opt("--from", null);
if (!from) {
  from = fs.mkdtempSync(path.join(os.tmpdir(), "gambitlab-release-"));
  execFileSync(
    "gh",
    ["release", "download", `v${version}`, "--dir", from, "--pattern", "*-setup.exe", "--pattern", "*.AppImage"],
    { cwd: root, stdio: "inherit" },
  );
}

const targets = {
  "windows-x86_64": (f) => f.endsWith("-setup.exe"),
  "linux-x86_64": (f) => f.endsWith(".AppImage"),
};
const files = fs.readdirSync(from).filter((f) => f.includes(`_${version}_`));
const platforms = {};
fs.mkdirSync(path.join(out, "files"), { recursive: true });
for (const [platform, matches] of Object.entries(targets)) {
  const name = files.find(matches);
  if (!name) {
    console.warn(`! pas d'installeur ${platform}`);
    continue;
  }
  const dest = path.join(out, "files", name);
  fs.copyFileSync(path.join(from, name), dest);
  execFileSync(
    "pnpm",
    ["tauri", "signer", "sign", "-f", key, "-p", "", "--app-version", version, dest],
    { cwd: path.join(root, "apps/desktop"), stdio: "ignore" },
  );
  platforms[platform] = {
    signature: fs.readFileSync(`${dest}.sig`, "utf8").trim(),
    url: `${base}/updates/files/${encodeURIComponent(name)}`,
    size: fs.statSync(dest).size,
    sha256: createHash("sha256").update(fs.readFileSync(dest)).digest("hex"),
  };
}
if (Object.keys(platforms).length === 0) {
  console.error(`Aucun installeur ${version} dans ${from}`);
  process.exit(1);
}

// --with-source also publishes the matching source code (GPL components)
let source;
if (!rest.includes("--with-source")) {
  console.warn("! sans --with-source : la GPL demande de fournir le code source aux personnes qui téléchargent");
} else {
  const name = `GambitLab-${version}-source.tar.gz`;
  execFileSync("git", ["archive", "--format=tar.gz", "-o", path.join(out, "files", name), `v${version}`], { cwd: root });
  source = `${base}/updates/files/${name}`;
}

// Manifest last and atomically: players never see a version whose files are missing
const manifest = { version, notes, pub_date: new Date().toISOString(), platforms, source };
fs.writeFileSync(path.join(out, "latest.json.tmp"), JSON.stringify(manifest, null, 2));
fs.renameSync(path.join(out, "latest.json.tmp"), path.join(out, "latest.json"));
console.log(`GambitLab ${version} publiée : ${Object.keys(platforms).join(", ")}`);

/** The "## [x.y.z]" section of CHANGELOG.md */
function releaseNotes(v) {
  const text = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
  const section = text.split(/^## /m).find((s) => s.startsWith(`[${v}]`));
  if (!section) {
    console.error(`Ajoute une section "## [${v}]" dans CHANGELOG.md`);
    process.exit(1);
  }
  return section.slice(section.indexOf("\n") + 1).replace(/^### /gm, "").trim();
}
