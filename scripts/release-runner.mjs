#!/usr/bin/env node
// Runs the releases asked from the admin page. Lives outside the web container, as a user service:
//   node scripts/release-runner.mjs            watch for requests
//   node scripts/release-runner.mjs --status   print the state
// Only six fixed actions exist, and a version must match what this script already knows.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STATE_DIR = process.env.GAMBITLAB_STATE ?? path.join(os.homedir(), ".local/state/gambitlab");
const DATA = process.env.GAMBITLAB_DATA ?? path.join(ROOT, "apps/server/data");
const CONTROL = path.join(DATA, "control");
const REQUESTS = path.join(CONTROL, "requests");
const STATUS = path.join(CONTROL, "status");
const UPDATES = path.join(DATA, "updates");
const BASE = "https://gambitlab.fr/updates";
const COMPOSE = ["compose", "-f", path.join(ROOT, "docker/docker-compose.yml")];
const PORTS = {
  prod: process.env.GAMBITLAB_PROD_URL ?? "http://127.0.0.1:4100",
  test: process.env.GAMBITLAB_TEST_URL ?? `http://${testBind()}:4102`,
};
const VERSION = /^\d{1,3}\.\d{1,3}\.\d{1,3}$/;
const BUILD_TIMEOUT_MS = 45 * 60_000;

function testBind() {
  try {
    return /^GAMBITLAB_TEST_BIND=([0-9.]+)\s*$/m.exec(fs.readFileSync(path.join(ROOT, ".env"), "utf8"))?.[1] ?? "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

const stateFile = path.join(STATE_DIR, "state.json");
/** Trusted state: never inside a folder the web container can write. */
const state = {
  prod: null,
  previous: null,
  test: null,
  /** version -> { builtAt } */
  releases: {},
  job: null,
  ...(fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf8")) : {}),
};

/** Never follows a link planted in a shared folder. */
function writeSafe(file, text) {
  const tmp = `${file}.tmp`;
  fs.rmSync(tmp, { force: true });
  fs.writeFileSync(tmp, text, { flag: "wx" });
  fs.renameSync(tmp, file);
}

function headVersion() {
  return JSON.parse(git("show", "HEAD:apps/desktop/src-tauri/tauri.conf.json")).version;
}

function publish() {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  writeSafe(stateFile, JSON.stringify(state, null, 2));
  fs.mkdirSync(STATUS, { recursive: true });
  let head = null;
  try {
    head = { version: headVersion(), clean: git("status", "--porcelain") === "" };
  } catch {
    // shown as unknown
  }
  let published = null;
  try {
    published = JSON.parse(fs.readFileSync(path.join(UPDATES, "latest.json"), "utf8")).version;
  } catch {
    // nothing published yet
  }
  writeSafe(path.join(STATUS, "status.json"), JSON.stringify({ ...state, head, published, testUrl: PORTS.test, at: Date.now() }));
}

function log(line) {
  console.log(line);
  if (state.job) {
    state.job.log = [...state.job.log, `${new Date().toLocaleTimeString("fr-FR")} ${line}`].slice(-40);
    publish();
  }
}

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024, ...opts }).trim();
const git = (...args) => run("git", args);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Set while a build runs: the admin's "Arrêter" aborts it. Tests and production switches are never cut. */
let stopper = null;
const STOPPED = "Arrêtée à ta demande.";
function checkStop() {
  if (stopper?.signal.aborted) throw new Error(STOPPED);
}
const pause = async (ms) => {
  for (let left = ms; left > 0; left -= 1000) {
    checkStop();
    await sleep(Math.min(1000, left));
  }
  checkStop();
};

/** Long commands: do not block the status updates. */
const runLong = (cmd, args, opts = {}) =>
  new Promise((resolve, reject) => {
    checkStop();
    const p = spawn(cmd, args, { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"], ...(stopper ? { signal: stopper.signal } : {}), ...opts });
    let tail = "";
    const keep = (d) => (tail = (tail + d).slice(-2000));
    p.stdout.on("data", keep);
    p.stderr.on("data", keep);
    p.on("error", (err) => reject(stopper?.signal.aborted ? new Error(STOPPED) : err));
    p.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} : ${tail.trim().split("\n").slice(-3).join(" | ")}`))));
  });

const releaseDir = (v) => path.join(STATE_DIR, "releases", v);

async function build(version) {
  if (git("rev-parse", "--abbrev-ref", "HEAD") !== "dev") throw new Error("Le dépôt n'est pas sur la branche dev.");
  if (git("status", "--porcelain") !== "") throw new Error("Des modifications ne sont pas commitées.");
  if (headVersion() !== version) throw new Error(`Le code est en version ${headVersion()}, pas ${version}.`);
  const tag = `v${version}`;

  if (git("ls-remote", "--tags", "origin", tag) === "") {
    log("Envoi du code sur GitHub");
    git("push", "origin", "dev");
    if (git("tag", "--list", tag) === "") git("tag", "-a", tag, "-m", `GambitLab ${tag}`);
    git("push", "origin", tag);
  } else if (git("rev-parse", `${tag}^{commit}`) !== git("rev-parse", "HEAD")) {
    throw new Error(`${tag} existe déjà pour un autre code : monte le numéro de version.`);
  }

  log("Compilation Windows et Linux par GitHub (10 à 20 minutes)");
  const latestRun = () =>
    JSON.parse(
      run("gh", ["run", "list", "--workflow", "release-desktop.yml", "--branch", tag, "--limit", "1", "--json", "databaseId,status,conclusion"]),
    )[0];
  // Building again after a stop or a failure: start that compilation over
  const before = latestRun();
  if (before?.status === "completed" && before.conclusion !== "success") {
    run("gh", ["run", "rerun", String(before.databaseId)]);
    log("Compilation GitHub relancée");
    await pause(10_000);
  }
  const until = Date.now() + BUILD_TIMEOUT_MS;
  for (;;) {
    if (Date.now() > until) throw new Error("GitHub met trop de temps.");
    const job = latestRun();
    if (job?.status === "completed") {
      if (job.conclusion !== "success") throw new Error(`La compilation GitHub a échoué (${job.conclusion}).`);
      break;
    }
    await pause(20_000);
  }

  log("Téléchargement et signature des installeurs");
  const dir = releaseDir(version);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, "in"), { recursive: true });
  await runLong("gh", ["release", "download", tag, "--dir", path.join(dir, "in"), "--pattern", "*-setup.exe", "--pattern", "*.AppImage"]);
  await runLong("node", ["scripts/publish-release.mjs", version, "--from", path.join(dir, "in"), "--out", path.join(dir, "out"), "--with-source"]);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, "out/latest.json"), "utf8"));
  for (const p of ["windows-x86_64", "linux-x86_64"]) if (!manifest.platforms[p]) throw new Error(`Installeur ${p} manquant.`);
  fs.rmSync(path.join(dir, "in"), { recursive: true, force: true });

  log("Construction du serveur");
  // From the tagged code, not from the working folder
  const src = fs.mkdtempSync(path.join(os.tmpdir(), "gambitlab-src-"));
  try {
    const tar = path.join(src, "src.tar");
    git("archive", "-o", tar, tag);
    run("tar", ["xf", tar, "-C", src]);
    fs.rmSync(tar);
    const bin = "apps/desktop/src-tauri/binaries/stockfish-x86_64-unknown-linux-gnu";
    fs.copyFileSync(path.join(ROOT, bin), path.join(src, bin));
    // Maia bots (lc0 + weights), kept out of git like Stockfish
    const engines = "apps/server/engines";
    if (fs.existsSync(path.join(ROOT, engines, "lc0"))) fs.cpSync(path.join(ROOT, engines), path.join(src, engines), { recursive: true });
    await runLong("docker", ["build", "-f", "docker/Dockerfile.server", "-t", `gambitlab-server:${version}`, "."], { cwd: src });
  } finally {
    fs.rmSync(src, { recursive: true, force: true });
  }
  checkStop();
  // Not for players yet: GitHub must not offer it as the latest version
  try {
    run("gh", ["release", "edit", tag, "--prerelease"]);
  } catch {
    // shown as a normal release
  }
  state.releases[version] = { builtAt: Date.now() };
  log(`Version ${version} prête à être testée`);
}

/** Copies the installers, then switches the manifest: players never see missing files. */
function putUpdates(version, dest, prefix) {
  const out = path.join(releaseDir(version), "out");
  fs.mkdirSync(path.join(dest, "files"), { recursive: true });
  for (const f of fs.readdirSync(path.join(out, "files"))) {
    if (f.endsWith(".sig")) continue;
    fs.copyFileSync(path.join(out, "files", f), path.join(dest, "files", f));
  }
  const text = fs.readFileSync(path.join(out, "latest.json"), "utf8").replaceAll(`${BASE}/files/`, `${prefix}/files/`);
  writeSafe(path.join(dest, "latest.json"), text);
}

async function healthy(base, version) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(3000) });
      const h = await res.json();
      if (h.status === "ok" && h.version === version && h.stockfishAvailable) return true;
    } catch {
      // starting
    }
    await sleep(2000);
  }
  return false;
}

const compose = (service, env) =>
  runLong("docker", [...COMPOSE, ...(service === "test" ? ["--profile", "test"] : []), "up", "-d", "--no-build", service], {
    env: { ...process.env, GAMBITLAB_TEST_BIND: testBind(), ...env },
  });

const imageExists = (v) => {
  try {
    run("docker", ["image", "inspect", `gambitlab-server:${v}`]);
    return true;
  } catch {
    return false;
  }
};

async function toTest(version) {
  if (!state.releases[version]) throw new Error("Version jamais construite.");
  log(`Mise en test de ${version}`);
  fs.mkdirSync(path.join(ROOT, "apps/server/data-test"), { recursive: true });
  await compose("test", { GAMBITLAB_TEST_VERSION: version });
  if (!(await healthy(PORTS.test, version))) throw new Error("Le serveur de test ne répond pas.");
  putUpdates(version, path.join(UPDATES, "beta"), `${BASE}/beta`);
  state.test = version;
  log(`${version} est en test : ${PORTS.test}`);
}

async function serve(version) {
  await compose("server", { GAMBITLAB_VERSION: version });
  return healthy(PORTS.prod, version);
}

/**
 * A copy of the live database before production changes (SQLite's online backup: safe while the
 * server writes). In data/backups, the 15 most recent kept; the admin hub lists them.
 */
async function backupDatabase(label) {
  const file = path.join(DATA, "gambitlab.db");
  if (!fs.existsSync(file)) return;
  const dir = path.join(DATA, "backups");
  fs.mkdirSync(dir, { recursive: true });
  const Database = createRequire(path.join(ROOT, "apps/server/package.json"))("better-sqlite3");
  const db = new Database(file, { readonly: true, fileMustExist: true });
  const name = `gambitlab-${label}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.db`;
  try {
    await db.backup(path.join(dir, name));
  } finally {
    db.close();
  }
  const all = fs.readdirSync(dir).filter((f) => f.endsWith(".db")).map((f) => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs })).sort((a, b) => b.t - a.t);
  for (const old of all.slice(15)) fs.rmSync(path.join(dir, old.f), { force: true });
  log(`Base sauvegardée : backups/${name}`);
}

async function toProd(version) {
  if (!state.releases[version]) throw new Error("Version jamais construite.");
  if (state.test !== version) throw new Error("Seule la version actuellement en test peut passer en production.");
  const current = state.prod;
  await backupDatabase(`avant-${version}`);
  log(`Passage de ${version} en production`);
  if (!(await serve(version))) {
    if (current) await serve(current);
    throw new Error(`${version} ne démarre pas en production${current ? `, retour à ${current}` : ""}.`);
  }
  const latest = path.join(UPDATES, "latest.json");
  const snapshot = path.join(STATE_DIR, "previous-latest.json");
  if (current !== version && fs.existsSync(latest)) fs.copyFileSync(latest, snapshot);
  putUpdates(version, UPDATES, BASE);
  if (current !== version) state.previous = current;
  state.prod = version;
  log(`${version} est en production`);
  showOnGitHub(version);
}

/** The public repository shows what players have: main holds that code and its release is "Latest". */
function showOnGitHub(version) {
  const tag = `v${version}`;
  try {
    // A merge commit keeps main's history: no force push
    git("fetch", "-q", "origin", "main");
    if (git("rev-parse", "origin/main^{tree}") !== git("rev-parse", `${tag}^{tree}`)) {
      const commit = git("commit-tree", `${tag}^{tree}`, "-p", "origin/main", "-p", `${tag}^{commit}`, "-m", `chore(release): main follows the version in production (${version})`);
      git("push", "origin", `${commit}:refs/heads/main`);
    }
    run("gh", ["release", "edit", tag, "--prerelease=false", "--latest"]);
  } catch (err) {
    log(`GitHub non mis à jour : ${err instanceof Error ? err.message.split("\n")[0] : err}`);
  }
}

async function rollback(version) {
  if (!state.previous || version !== state.previous) throw new Error("Pas de version précédente connue.");
  if (!imageExists(version)) throw new Error(`L'image ${version} n'existe plus.`);
  await backupDatabase(`avant-retour-${version}`);
  log(`Retour à ${version}`);
  const current = state.prod;
  if (!(await serve(version))) {
    await serve(current);
    throw new Error(`${version} ne démarre plus, ${current} remise.`);
  }
  const snapshot = path.join(STATE_DIR, "previous-latest.json");
  if (fs.existsSync(snapshot)) writeSafe(path.join(UPDATES, "latest.json"), fs.readFileSync(snapshot, "utf8"));
  state.prod = version;
  state.previous = null;
  log(`${version} est de retour en production`);
}

/** A build can be stopped from the admin: a "stop" request is taken while the build runs. */
async function stoppable(fn) {
  stopper = new AbortController();
  const timer = setInterval(() => {
    if (takeStopRequest()) {
      log("Arrêt demandé");
      stopper.abort();
    }
  }, 3000);
  try {
    await fn();
  } finally {
    clearInterval(timer);
    // The GitHub compilation of a stopped build is cancelled too
    if (stopper.signal.aborted && state.job?.version) {
      try {
        const [job] = JSON.parse(
          run("gh", ["run", "list", "--workflow", "release-desktop.yml", "--branch", `v${state.job.version}`, "--limit", "1", "--json", "databaseId,status"]),
        );
        if (job && job.status !== "completed") run("gh", ["run", "cancel", String(job.databaseId)]);
      } catch {
        // nothing to cancel
      }
    }
    stopper = null;
  }
}

function takeStopRequest() {
  for (const name of fs.existsSync(REQUESTS) ? fs.readdirSync(REQUESTS) : []) {
    if (!/^\d+-[a-f0-9]{8}\.json$/.test(name)) continue;
    const file = path.join(REQUESTS, name);
    try {
      const st = fs.lstatSync(file);
      if (!st.isFile() || st.size > 500) continue;
      if (JSON.parse(fs.readFileSync(file, "utf8")).action !== "stop") continue;
      fs.rmSync(file, { force: true });
      return true;
    } catch {
      // not a stop request
    }
  }
  return false;
}

const ACTIONS = {
  build: (v) => stoppable(() => build(v)),
  /** One click from the admin: build, then send the same version straight to the test server (that step is never cut). */
  buildtest: async (v) => {
    await stoppable(() => build(v));
    await toTest(v);
  },
  test: toTest,
  prod: toProd,
  rollback,
};

function nextRequest() {
  fs.mkdirSync(REQUESTS, { recursive: true });
  for (const name of fs.readdirSync(REQUESTS).sort()) {
    const file = path.join(REQUESTS, name);
    if (!/^\d+-[a-f0-9]{8}\.json$/.test(name)) continue;
    const st = fs.lstatSync(file);
    const text = st.isFile() && st.size < 500 ? fs.readFileSync(file, "utf8") : "";
    fs.rmSync(file, { force: true, recursive: true });
    try {
      const { action, version } = JSON.parse(text);
      // "stop" only means something while a build runs (see takeStopRequest)
      if (action === "stop") continue;
      if (Object.hasOwn(ACTIONS, action) && typeof version === "string" && VERSION.test(version)) return { action, version };
    } catch {
      // ignored below
    }
    console.error("Demande ignorée :", name);
  }
  return null;
}

export async function handle({ action, version }) {
  state.job = { action, version, startedAt: Date.now(), running: true, error: null, log: [] };
  publish();
  try {
    await ACTIONS[action](version);
  } catch (err) {
    state.job.error = err instanceof Error ? err.message : String(err);
    log(`Échec : ${state.job.error}`);
  }
  state.job.running = false;
  state.job.endedAt = Date.now();
  publish();
}

if (process.argv.includes("--status")) {
  console.log(JSON.stringify(state, null, 2));
} else {
  // A job cut by a restart is not resumed silently
  if (state.job?.running) Object.assign(state.job, { running: false, error: "Interrompu par un redémarrage." });
  // First start: remember what already runs
  if (!state.prod) {
    try {
      const h = await (await fetch(`${PORTS.prod}/api/health`)).json();
      if (VERSION.test(h.version)) state.prod = h.version;
    } catch {
      // unknown
    }
  }
  publish();
  // The test address only exists once Tailscale is up, possibly after Docker
  if (state.test) await compose("test", { GAMBITLAB_TEST_VERSION: state.test }).catch((e) => console.error(String(e)));
  console.log("En attente de demandes");
  for (let tick = 0; ; tick++) {
    const req = nextRequest();
    if (req) await handle(req);
    else if (tick % 10 === 0) publish();
    await sleep(3000);
  }
}
