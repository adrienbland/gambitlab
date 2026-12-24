// What players rated 900 to 1900 really answer in the opening, from a public monthly file of
// Lichess games (CC0, https://database.lichess.org). Two uses:
//   node scripts/amateur-tree.mjs build <games.pgn.zst>      counts the moves of every common position
//   node scripts/amateur-tree.mjs show "e4 c6 d4 d5" [n=8]    the moves played there, with Stockfish's
//        opinion of each and its best answer (add "deep" for a longer look)
//   node scripts/amateur-tree.mjs export                      the common part, for the app
//        (apps/desktop/src/components/lessons/amateurs.json): the opponent of the training games
// The counted tree is kept next to the games file (LICHESS_DIR), never in the repository.
import { spawn, spawnSync } from "node:child_process";
import { createReadStream, createWriteStream, existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIR = process.env.LICHESS_DIR ?? join(homedir(), "dev/gambitlab-resources/lichess");
const TREE = join(DIR, "amateur-tree.json");
const BIN = process.env.STOCKFISH_BIN_PATH ?? join(ROOT, "apps/desktop/src-tauri/binaries/stockfish-x86_64-unknown-linux-gnu");
const PLIES = 22;
const MIN = 4;
const { GameTree } = await import(pathToFileURL(createRequire(join(ROOT, "apps/desktop/package.json")).resolve("@gambitlab/chess-core")).href);
const key = (fen) => fen.split(" ").slice(0, 4).join(" ");

async function build(file) {
  const raw = join(DIR, "amateur-lines.tmp");
  const out = createWriteStream(raw);
  const zst = spawn("zstdcat", [file]);
  let white = 0, black = 0, slow = false, games = 0;
  for await (const l of createInterface({ input: zst.stdout })) {
    if (l.startsWith("[WhiteElo")) white = Number(l.slice(11, -2));
    else if (l.startsWith("[BlackElo")) black = Number(l.slice(11, -2));
    else if (l.startsWith("[TimeControl")) slow = Number(/"(\d+)/.exec(l)?.[1] ?? 0) >= 180;
    else if (l.startsWith("1. ") && slow && white > 900 && black > 900 && white < 1900 && black < 1900) {
      const sans = l.replace(/\{[^}]*\}/g, "").split(/\s+/).filter((w) => /^[a-hKQRBNO]/.test(w)).slice(0, PLIES).map((w) => w.replace(/[?!+#]+$/, ""));
      if (sans.length < 6) continue;
      games++;
      if (!out.write(`${sans.join(" ")}\n`)) await new Promise((r) => out.once("drain", r));
    }
  }
  await new Promise((r) => out.end(r));
  const sorted = `${raw}.sorted`;
  spawnSync("sort", ["-o", sorted, raw], { env: { ...process.env, LC_ALL: "C" }, stdio: "inherit" });
  // Sorted lines: games sharing a beginning follow each other, one counter per depth is enough
  const tree = {};
  let path = [];
  const close = (depth) => {
    while (path.length > depth) {
      const { san, n } = path.pop();
      if (n < MIN) continue;
      const t = new GameTree();
      for (const p of path) t.playSan(p.san);
      const k = key(t.current.fen);
      const uci = t.playSan(san)?.uci;
      if (uci) ((tree[k] ??= {})[uci] = (tree[k][uci] ?? 0) + n);
    }
  };
  for await (const l of createInterface({ input: createReadStream(sorted) })) {
    const sans = l.split(" ");
    let d = 0;
    while (d < path.length && d < sans.length && path[d].san === sans[d]) path[d++].n++;
    close(d);
    for (; d < sans.length; d++) path.push({ san: sans[d], n: 1 });
  }
  close(0);
  writeFileSync(TREE, JSON.stringify(tree));
  unlinkSync(raw);
  unlinkSync(sorted);
  console.log(`${games} parties, ${Object.keys(tree).length} positions`);
}

/** Same hash as amateurs.ts: a position in 32 bits is enough here, a clash only gives an illegal move, ignored. */
const hash = (k) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < k.length; i++) h = Math.imul(h ^ k.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
};
function exportTree() {
  const tree = JSON.parse(readFileSync(TREE, "utf8"));
  const out = {};
  for (const [k, moves] of Object.entries(tree)) {
    const total = Object.values(moves).reduce((a, b) => a + b, 0);
    if (total < 25) continue;
    const kept = Object.entries(moves).filter(([, n]) => n / total >= 0.02).sort((a, b) => b[1] - a[1]).slice(0, 9);
    // Move and share in hundredths: "e7e5 45 c7c5 20"
    out[hash(k)] = kept.map(([u, n]) => `${u} ${Math.round((100 * n) / total)}`).join(" ");
  }
  const file = join(ROOT, "apps/desktop/src/components/lessons/amateurs.json");
  writeFileSync(file, JSON.stringify(out));
  console.log(Object.keys(out).length, "positions", Math.round(readFileSync(file).length / 1024), "Kio");
}

function engine() {
  const p = spawn("nice", ["-n", "15", BIN]);
  let onLine;
  createInterface({ input: p.stdout }).on("line", (l) => onLine?.(l));
  return {
    quit: () => p.stdin.write("quit\n"),
    ask: (fen, depth) =>
      new Promise((done) => {
        let cp = "0", pv = [];
        onLine = (l) => {
          const m = / score (cp|mate) (-?\d+).* pv (.*)/.exec(l);
          if (m && !l.includes("bound")) (cp = m[1] === "cp" ? Number(m[2]) : `mat ${m[2]}`), (pv = m[3].split(" "));
          if (l.startsWith("bestmove")) done({ cp, pv });
        };
        p.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`);
      }),
  };
}

async function show(line, n, depth) {
  if (!existsSync(TREE)) throw new Error(`${TREE} absent : lancer « build » d'abord`);
  const tree = JSON.parse(readFileSync(TREE, "utf8"));
  const t = new GameTree();
  for (const s of line.split(/\s+/).filter(Boolean)) if (!t.playSan(s)) throw new Error(`${s} illégal`);
  const moves = Object.entries(tree[key(t.current.fen)] ?? {}).sort((a, b) => b[1] - a[1]);
  const total = moves.reduce((s, [, c]) => s + c, 0);
  const here = t.current.id;
  const sf = engine();
  const sans = (from, pv) => {
    const g = new GameTree(from);
    return pv.map((u) => g.playUci(u)?.san).filter(Boolean).join(" ");
  };
  const best = await sf.ask(t.current.fen, depth);
  console.log(`${total} parties. Stockfish ici : ${best.cp} pour le camp au trait, ${sans(t.current.fen, best.pv.slice(0, 6))}`);
  for (const [uci, c] of moves.slice(0, n)) {
    t.selectNode(here);
    const node = t.playUci(uci);
    const r = await sf.ask(node.fen, depth);
    console.log(`${node.san.padEnd(7)} ${((100 * c) / total).toFixed(1).padStart(5)} %  réponse (${r.cp} pour celui qui répond) : ${sans(node.fen, r.pv.slice(0, 8))}`);
  }
  sf.quit();
}

const [cmd, arg = "", ...rest] = process.argv.slice(2);
if (cmd === "build") await build(arg);
else if (cmd === "show") await show(arg, Number(rest.find((r) => /^\d+$/.test(r)) ?? 8), rest.includes("deep") ? 20 : 15);
else if (cmd === "export") exportTree();
else console.log("export | build <fichier.pgn.zst> | show \"<coups>\" [n] [deep]");
