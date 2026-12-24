// Asks Stockfish about every move of the written lessons, and lists those worth a second look:
// a move taught that loses more than 0.6, an answer refused though it is as good, an opponent's
// blunder the text may not mention. Gambits are expected in the list.
//   [PROCS=6] node scripts/check-lessons.mjs [depth=14] [categories=openings,attack,defense] [courseId,courseId…]
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const BIN = process.env.STOCKFISH_BIN_PATH ?? join(ROOT, "apps/desktop/src-tauri/binaries/stockfish-x86_64-unknown-linux-gnu");
const [depth = "14", cats = "openings,attack,defense", only = ""] = process.argv.slice(2);
const DIR = join(ROOT, "node_modules/.cache/lessons");
mkdirSync(DIR, { recursive: true });
const OUT = join(DIR, `moves-${process.pid}.json`);
const CACHE = join(DIR, `eval-${depth}.json`);
const r = spawnSync("npx", ["vitest", "run", "src/components/lessons/export.test.ts"], { cwd: join(ROOT, "apps/desktop"), env: { ...process.env, LESSONS_OUT: OUT, CATS: cats, COURSES: only }, encoding: "utf8" });
if (r.status) throw new Error(r.stdout + r.stderr);
const { lessons, bad, moves } = JSON.parse(readFileSync(OUT, "utf8"));
unlinkSync(OUT);
const cached = () => (existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, "utf8")) : {});
const seen = cached();
const key = (fen) => fen.split(" ").slice(0, 4).join(" ");
const todo = [...new Map(moves.flatMap((m) => [m.fen, m.after]).map((f) => [key(f), f])).values()].filter((f) => !seen[key(f)]);
console.error(`${lessons} leçons, ${moves.length} coups, ${todo.length} positions à évaluer`);

async function engine() {
  const p = spawn("nice", ["-n", "15", BIN]);
  let buf = "";
  let onLine;
  p.stdout.on("data", (d) => {
    buf += d;
    for (let i; (i = buf.indexOf("\n")) >= 0; buf = buf.slice(i + 1)) onLine?.(buf.slice(0, i));
  });
  p.stdin.write("setoption name Hash value 64\n");
  while (todo.length) {
    const fen = todo.pop();
    seen[key(fen)] = await new Promise((done) => {
      let score = 0;
      let pv = "";
      onLine = (l) => {
        const m = / score (cp|mate) (-?\d+)/.exec(l);
        if (m && !l.includes("bound")) {
          score = m[1] === "cp" ? Number(m[2]) : Number(m[2]) > 0 ? 10000 - Number(m[2]) * 10 : -10000 - Number(m[2]) * 10;
          pv = / pv (.*)/.exec(l)?.[1].split(" ").slice(0, 6).join(" ") ?? "";
        }
        if (l.startsWith("bestmove")) done([score, pv]);
      };
      p.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`);
    });
  }
  p.stdin.write("quit\n");
}
await Promise.all(Array.from({ length: Number(process.env.PROCS ?? 6) }, engine));
// Another check may have written in the meantime
writeFileSync(`${CACHE}.${process.pid}`, JSON.stringify({ ...cached(), ...seen }));
renameSync(`${CACHE}.${process.pid}`, CACHE);

const LIMIT = { moi: 60, alt: 70, adv: 130 };
const rows = moves.flatMap((m) => {
  const [before, best] = seen[key(m.fen)];
  const [reply, next] = seen[key(m.after)];
  const after = m.san.endsWith("#") ? 10000 : -reply;
  const loss = before - after;
  if (m.who === "faux" ? loss >= 45 : loss <= LIMIT[m.who]) return [];
  return [`${m.l}#${m.i} ${m.who} ${m.san} perte ${loss} (${before} → ${after}) mieux : ${best} | suite : ${next} | ${m.text.slice(0, 100)}`];
});
console.log([...bad.map((b) => `ERREUR ${b}`), ...new Set(rows)].join("\n"));
