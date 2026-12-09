// Fills the story puzzle pools of chapter 1 (chapter1.ts, between /*__PUZZLES__*/ and /*__END__*/)
// from the Lichess CC0 database shipped with the server. Each slot has a pool of puzzles of spread
// ratings, 400 to 2 900; the app picks by the level's rating E and the mode (Normal, Difficile,
// Maître each get a harder one). Puzzles already in a pool are kept, the gaps are filled.
// Run: node scripts/gen-story-puzzles.mjs
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHESSOPS = path.join(root, "packages/chess-core/node_modules/chessops/dist/esm");
const { Chess } = await import(`${CHESSOPS}/chess.js`);
const { parseFen } = await import(`${CHESSOPS}/fen.js`);
const { parseUci } = await import(`${CHESSOPS}/util.js`);

const TSV = path.join(root, "apps/server/content/puzzles-v1.tsv.gz");
const FILE = path.join(root, "apps/desktop/src/components/story/chapter1.ts");
// Every 100 points up to 2 900, so each mode finds its own puzzle at any player rating
const TARGETS = Array.from({ length: 25 }, (_, i) => 450 + i * 100);

const rows = zlib.gunzipSync(fs.readFileSync(TSV)).toString("utf8").trim().split("\n").slice(1);
const all = rows.map((line) => {
  const [id, fen, moves, rating, popularity, plays, themes] = line.split("\t");
  return { id, fen, moves: moves.split(" "), rating: +rating, popularity: +popularity, plays: +plays, themes: themes.split(" ").filter(Boolean) };
});

/** Facts about the player's moves (the first move of a puzzle is the opponent's). */
function analyse(p) {
  const pos = Chess.fromSetup(parseFen(p.fen).unwrap()).unwrap();
  const player = [];
  let hasCaptureAtStart = false;
  for (let i = 0; i < p.moves.length; i++) {
    const m = parseUci(p.moves[i]);
    if (!m || !pos.isLegal(m)) return null;
    if (i === 1) {
      // Is any capture available to the player at the start?
      for (const [from, dests] of pos.allDests()) {
        for (const to of dests) if (pos.board.get(to) && pos.board.get(to).color !== pos.turn) hasCaptureAtStart = true;
      }
    }
    const piece = pos.board.get(m.from);
    const captured = pos.board.get(m.to);
    if (i % 2 === 1) player.push({ role: piece.role, captured: captured?.role ?? null, promotion: m.promotion ?? null });
    pos.play(m);
  }
  return { player, hasCaptureAtStart, mate: pos.isCheckmate() };
}

const has = (p, ...t) => t.some((x) => p.themes.includes(x));
const SLOTS = {
  "c1.m1.n1": [(p, a) => has(p, "hangingPiece") && p.moves.length <= 4 && a.player[0].captured && !has(p, "mate")],
  "c1.m1.n2": [(p, a) => has(p, "mateIn1") && a.player[0].role === "queen"],
  "c1.m1.n3": [
    (p, a) => has(p, "mateIn1") && has(p, "backRankMate"),
    (p, a) => has(p, "mateIn1") && ["knight", "bishop", "pawn"].includes(a.player[0].role),
    (p, a) => has(p, "mateIn1") && a.player[0].role === "rook" && !has(p, "backRankMate"),
  ],
  "c1.m1.n5": [(p, a) => has(p, "fork") && p.moves.length === 4 && a.player[0].role === "knight" && a.player[1].captured === "queen"],
  "c1.m2.n1": [(p, a) => has(p, "promotion") && p.moves.length <= 4 && a.player.some((m) => m.promotion === "queen")],
  "c1.m2.n2": [
    (p, a) => has(p, "advancedPawn") && a.player[0].role === "pawn" && p.moves.length <= 4,
    (p, a) => has(p, "advancedPawn") && a.player[0].role === "pawn" && p.moves.length <= 4,
    (p, a) => has(p, "advancedPawn") && a.player[0].role === "pawn" && p.moves.length <= 6,
  ],
  "c1.m2.n6": [(p, a) => has(p, "pawnEndgame") && has(p, "promotion", "advancedPawn") && a.player[0].role === "pawn"],
  "c1.m3.n1": [(p, a) => has(p, "pin") && !has(p, "mate")],
  "c1.m3.n2": [
    (p, a) => has(p, "fork") && a.player[0].role === "knight",
    (p, a) => has(p, "fork") && a.player[0].role === "pawn",
    (p, a) => has(p, "fork") && a.player[0].role === "queen",
  ],
  "c1.m3.n3": [(p, a) => has(p, "skewer") && p.moves.length <= 4],
  "c1.m3.n5": Array.from({ length: 5 }, () => (p, a) => has(p, "defensiveMove", "quietMove") && a.hasCaptureAtStart && !a.player[0].captured && p.moves.length <= 4),
  "c1.m4.n2": Array.from({ length: 3 }, () => (p, a) => has(p, "pawnEndgame") && a.player[0].role === "king"),
  "c1.m4.n3": [(p, a) => has(p, "pawnEndgame") && has(p, "promotion", "advancedPawn") && a.player.some((m) => m.role === "king")],
  "c1.m5.n1": [(p, a) => p.moves.length === 6 && has(p, "sacrifice", "mateIn3")],
  "c1.m5.n3": [
    (p, a) => has(p, "fork"),
    (p, a) => has(p, "pin"),
    (p, a) => has(p, "mateIn2"),
    (p, a) => has(p, "skewer", "discoveredAttack"),
    (p, a) => has(p, "endgame") && has(p, "advancedPawn", "promotion"),
  ],
  "c1.m5.n7": [(p, a) => has(p, "defensiveMove") && !a.player[0].captured],
};

// Deterministic shuffle so reruns give the same selection
let seed = 1234567;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

const chapter = fs.readFileSync(FILE, "utf8");
const marked = chapter.match(/\/\*__PUZZLES__\*\/([\s\S]*?)\/\*__END__\*\//);
const current = Function(`return (${marked[1]})`)();
const used = new Set();
for (const slots of Object.values(current)) for (const pool of slots) for (const p of pool) used.add(p.id);
// Puzzles of the lessons stay out of the story
for (const f of ["courses.ts", "coursesMore.ts", "practice.ts"])
  for (const m of fs.readFileSync(path.join(root, "apps/desktop/src/components/lessons", f), "utf8").matchAll(/Lichess ([A-Za-z0-9]{5,8})/g)) used.add(m[1]);

const facts = new Map();
const out = {};
let added = 0;
for (const [levelId, slots] of Object.entries(SLOTS)) {
  out[levelId] = slots.map((test, si) => {
    const pool = [...(current[levelId]?.[si] ?? [])];
    const ok = all.filter((p) => {
      if (used.has(p.id) || p.popularity < 80 || p.plays < 300) return false;
      let a = facts.get(p.id);
      if (a === undefined) facts.set(p.id, (a = analyse(p)));
      return a !== null && test(p, a);
    });
    for (const t of TARGETS) {
      if (pool.some((q) => Math.abs(q.rating - t) < 50)) continue;
      const near = ok.filter((p) => !used.has(p.id) && Math.abs(p.rating - t) <= 60);
      if (!near.length) continue;
      near.sort((x, y) => y.popularity * Math.log(y.plays) - x.popularity * Math.log(x.plays));
      const p = near[Math.floor(rnd() * Math.min(6, near.length))];
      if (pool.some((q) => Math.abs(q.rating - p.rating) < 45)) continue;
      used.add(p.id);
      added++;
      pool.push({ id: p.id, fen: p.fen, moves: p.moves, rating: p.rating, themes: p.themes });
    }
    pool.sort((x, y) => x.rating - y.rating);
    console.log(levelId, si, `${ok.length} candidats -> ${pool.length} :`, pool.map((p) => p.rating).join(" "));
    return pool;
  });
}
const body = `{\n${Object.entries(out)
  .map(([id, slots]) => `  ${JSON.stringify(id)}: [\n${slots.map((pool) => `    [\n${pool.map((p) => `      { id: ${JSON.stringify(p.id)}, fen: ${JSON.stringify(p.fen)}, moves: ${JSON.stringify(p.moves)}, rating: ${p.rating}, themes: ${JSON.stringify(p.themes)} },`).join("\n")}\n    ],`).join("\n")}\n  ],`)
  .join("\n")}\n}`;
fs.writeFileSync(FILE, chapter.replace(marked[0], `/*__PUZZLES__*/ ${body} /*__END__*/`));
console.log(`${added} puzzles ajoutés`);
