// Picks the real positions (Lichess, CC0) that close the attack and defence courses and writes
// themes/puzzles.ts. Each set below says which positions show its idea; the hint names the piece that
// moves, the success line names what the moves did.
//   node scripts/theme-puzzles.mjs [puzzles.csv.zst]
import { spawn } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SETS } from "./theme-puzzle-sets.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const FILE = process.argv[2] ?? join(homedir(), "dev/gambitlab-resources/lichess/lichess_db_puzzle.csv.zst");
const LESSONS = join(ROOT, "apps/desktop/src/components/lessons");
const OUT = join(LESSONS, "themes/puzzles.ts");
const load = (from, name) =>
  import(pathToFileURL(createRequire(join(ROOT, from, "package.json")).resolve(name).replace("/dist/cjs/", "/dist/esm/")).href);
const { parseFen } = await load("packages/chess-core", "chessops/fen");
const { Chess } = await load("packages/chess-core", "chessops/chess");
const { GameTree } = await load("apps/desktop", "@gambitlab/chess-core");

/** Positions already explained in a lesson, or used by the opening courses */
const taken = new Set();
for (const f of ["practice.ts", "openings/puzzles.ts", ...readdirSync(join(LESSONS, "themes")).filter((f) => f !== "puzzles.ts").map((f) => `themes/${f}`)])
  for (const m of readFileSync(join(LESSONS, f), "utf8").matchAll(/(?:[1-8pnbrqkPNBRQK]+\/){7}[1-8pnbrqkPNBRQK]+ [wb]/g)) taken.add(m[0]);

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const FR = { K: "R", Q: "D", R: "T", B: "F", N: "C" };
const french = (san) => san.replace(/[KQRBN]/g, (c) => FR[c]);

export function board(fen) {
  const out = {};
  fen.split(" ")[0].split("/").forEach((row, r) => {
    let f = 0;
    for (const c of row) {
      if (/\d/.test(c)) f += Number(c);
      else out["abcdefgh"[f++] + (8 - r)] = c;
    }
  });
  return out;
}
const material = (b, side) => Object.values(b).reduce((s, c) => s + (((c < "a") === (side === "w")) ? 1 : -1) * VALUE[c.toLowerCase()], 0);
const kingOf = (b, side) => Object.keys(b).find((s) => b[s] === (side === "w" ? "K" : "k"));

/** Positions after each legal move of the side to move; `pass`: the other side moves instead */
function after(fen, pass = false) {
  const f = fen.split(" ");
  if (pass) Object.assign(f, { 1: f[1] === "w" ? "b" : "w", 3: "-" });
  const pos = parseFen(f.join(" ")).chain((x) => Chess.fromSetup(x));
  if (pos.isErr) return [];
  const out = [];
  for (const [from, dests] of pos.value.allDests())
    for (const to of dests) {
      const next = pos.value.clone();
      next.play({ from, to });
      out.push(next);
    }
  return out;
}

/** Everything the sets may ask about a position; the slow part (moves in SAN) only when needed. */
function facts(c) {
  const p = { id: c[0], fen: c[1], uci: c[2].split(" "), rating: Number(c[3]), themes: c[7], score: Number(c[5]) + Math.log10(Number(c[6])) * 5 };
  p.has = (t) => ` ${p.themes} `.includes(` ${t} `);
  p.me = p.fen.split(" ")[1] === "w" ? "b" : "w";
  p.move = Number(p.fen.split(" ")[5]);
  p.pieces = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  p.from = p.uci[1].slice(0, 2);
  p.to = p.uci[1].slice(2, 4);
  let deep;
  const more = () => {
    if (deep) return deep;
    const t = new GameTree(p.fen);
    const pre = t.playUci(p.uci[0]);
    const start = board(t.current.fen);
    const fens = [t.current.fen];
    const san = p.uci.slice(1).map((u) => {
      const s = t.playUci(u).san;
      fens.push(t.current.fen);
      return s;
    });
    const end = board(t.current.fen);
    return (deep = { pre: pre.san, start, san, end, fens, status: t.getStatus(), gain: material(end, p.me) - material(board(p.fen), p.me), balance: material(start, p.me), final: material(end, p.me) });
  };
  for (const k of ["pre", "start", "san", "end", "fens", "status", "gain", "balance", "final"]) Object.defineProperty(p, k, { get: () => more()[k] });
  Object.defineProperty(p, "king", { get: () => kingOf(p.start, p.me === "w" ? "b" : "w") });
  Object.defineProperty(p, "myKing", { get: () => kingOf(p.start, p.me) });
  Object.defineProperty(p, "piece", { get: () => (p.start[p.from] ?? "p").toLowerCase() });
  /** He would mate if it were his move */
  Object.defineProperty(p, "mateThreat", { get: () => !p.pre.endsWith("+") && after(p.fens[0], true).some((x) => x.isCheckmate()) });
  /** After the last move, taking the piece would be stalemate */
  Object.defineProperty(p, "stalemateTrick", { get: () => after(p.fens.at(-1)).some((x) => x.isStalemate()) });
  /** A square seen from the player's side: "h7" is h2 when the player is black */
  p.sq = (s) => (p.me === "w" ? s : s[0] + (9 - Number(s[1])));
  /** The first piece on a square seen from the player's side, "own" or "foe" kind */
  p.foe = (s) => {
    const x = p.start[p.sq(s)];
    return x && (x < "a") !== (p.me === "w") ? x.toLowerCase() : "";
  };
  return p;
}

const PIECE = { q: "ta dame", r: "une tour", b: "un fou", n: "un cavalier", p: "un pion", k: "ton roi" };
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function hintOf(p) {
  const s = p.san[0];
  const who = PIECE[p.piece];
  if (/^O-O/.test(s)) return "Un coup où deux pièces bougent à la fois.";
  if (s.includes("x") && /[+#]/.test(s)) return `Une prise avec échec : ${who} s'en charge.`;
  if (/[+#]/.test(s)) return `Un échec, donné par ${who}.`;
  if (s.includes("x")) return `Une prise. ${cap(who)} s'en charge.`;
  return `Ni échec ni prise : c'est ${who} qui bouge, vers la colonne ${p.to[0]}.`;
}
const MOTIF = [
  ["smotheredMate", "Le roi est étouffé par ses propres pièces."],
  ["backRankMate", "La dernière rangée était sans gardien."],
  ["operaMate", "Tour et fou, le mat de l'Opéra."],
  ["anastasiaMate", "Cavalier et tour : le mat d'Anastasia."],
  ["arabianMate", "Tour et cavalier dans le coin : le mat arabe."],
  ["hookMate", "Tour, cavalier et pion : le mat du crochet."],
  ["bodenMate", "Deux fous en croix : le mat de Boden."],
  ["doubleBishopMate", "Deux fous sur deux diagonales voisines."],
  ["epauletteMate", "Le roi est gêné par ses propres tours."],
  ["pillsburysMate", "Le fou ferme le coin, la tour finit."],
  ["morphysMate", "Le fou ferme le coin, la tour ouvre la colonne."],
  ["doubleCheck", "Échec double : seul le roi pouvait bouger."],
  ["discoveredCheck", "La pièce qui s'écarte démasque l'échec."],
  ["interference", "La ligne de défense est coupée."],
  ["deflection", "Le défenseur a dû quitter son poste."],
  ["capturingDefender", "Le défenseur n'est plus là : le reste tombe."],
  ["clearance", "Une pièce s'efface, une autre passe."],
  ["attraction", "La pièce attirée est tombée sur la mauvaise case."],
  ["intermezzo", "Un coup intermédiaire avant de reprendre."],
  ["discoveredAttack", "Attaque à la découverte."],
  ["fork", "Deux cibles d'un seul coup."],
  ["skewer", "L'enfilade : la première s'écarte, la seconde tombe."],
  ["pin", "Le clouage a fait le reste."],
  ["trappedPiece", "La pièce n'avait plus de case."],
  ["promotion", "Le pion va au bout."],
  ["quietMove", "Le coup calme valait tous les échecs."],
];
/** After a mate, only what explains the mate itself */
const NOT_WITH_MATE = new Set(["fork", "skewer", "pin", "trappedPiece", "discoveredAttack", "capturingDefender", "intermezzo", "promotion"]);
function successOf(p, set) {
  const line = p.san.slice(0, 5).map(french).join(" ") + (p.san.length > 5 ? "…" : "");
  const mate = p.san.at(-1).endsWith("#");
  const motif = MOTIF.find(([t]) => p.has(t) && !(mate && NOT_WITH_MATE.has(t)))?.[1];
  const end = set.done?.(p) ?? (mate ? `Mat. ${motif ?? ""}` : `${motif ?? set.idea} ${p.gain > 0 ? `Bilan : +${p.gain} point${p.gain > 1 ? "s" : ""}.` : ""}`);
  const whole = `${line} : ${end.trim()}`;
  return whole.length <= 150 ? whole : end.trim();
}

const found = Object.fromEntries(Object.keys(SETS).map((id) => [id, []]));
const sets = Object.entries(SETS).map(([id, s]) => ({ id, ...s, all: s.themes.split(" ").map((t) => t.split("|")) }));
for await (const l of createInterface({ input: spawn(FILE.endsWith(".zst") ? "zstdcat" : "cat", [FILE]).stdout })) {
  const c = l.split(",");
  const rating = Number(c[3]);
  if (!(rating >= 700) || Number(c[4]) > 100) continue;
  const themes = c[7].split(" ");
  let p;
  for (const s of sets) {
    if (rating < s.from || rating > s.to || Number(c[5]) < (s.pop ?? 90) || Number(c[6]) < (s.plays ?? 500)) continue;
    if (!s.all.every((alt) => alt.some((t) => t === "*" || themes.includes(t)))) continue;
    p ??= facts(c);
    if (s.quick && !s.quick(p)) continue;
    // The best known positions first; no need to keep them all
    const list = found[s.id];
    list.push(p);
    if (list.length > 6000) list.sort((a, b) => b.score - a.score).length = 3000;
  }
}
const used = new Set();
const out = {};
for (const s of sets.sort((a, b) => found[a.id].length - found[b.id].length)) {
  const count = s.count ?? 7;
  const good = [];
  for (const p of found[s.id].sort((a, b) => b.score - a.score)) {
    if (good.length >= count * 40) break;
    if (used.has(p.id) || taken.has(p.fen.split(" ").slice(0, 2).join(" ")) || (s.keep && !s.keep(p))) continue;
    good.push(p);
  }
  // From the easiest to the hardest, not twice the same first move
  const picked = [];
  const seen = {};
  for (let n = 0; n < count; n++) {
    const lo = s.from + ((s.to - s.from) * n) / count;
    const hi = s.from + ((s.to - s.from) * (n + 1)) / count;
    const rank = (p) => p.score - 6 * (seen[`${p.piece}${p.sq(p.to)}`] ?? 0) - 3 * (seen[p.piece] ?? 0) - 2 * (seen[p.me] ?? 0) - (p.rating >= lo && p.rating < hi ? 0 : 40);
    const best = good.filter((p) => !used.has(p.id)).sort((a, b) => rank(b) - rank(a))[0];
    if (!best) break;
    used.add(best.id);
    for (const k of [`${best.piece}${best.sq(best.to)}`, best.piece, best.me]) seen[k] = (seen[k] ?? 0) + 1;
    picked.push(best);
  }
  out[s.id] = picked
    .sort((a, b) => a.rating - b.rating)
    .map((p, i) => [p.id, p.fen, p.uci.join(" "), p.rating, s.say[i % s.say.length], s.hint?.(p) ?? hintOf(p), successOf(p, s)]);
  console.log(s.id, found[s.id].length, good.length, picked.length);
}
const body = Object.keys(SETS)
  .map((id) => `  ${JSON.stringify(id)}: [\n${out[id].map((r) => `    ${JSON.stringify(r)},`).join("\n")}\n  ],`)
  .join("\n");
writeFileSync(
  OUT,
  `import type { ThemePuzzle } from "../openings/build";\n\n/** Real positions of the attack and defence courses, from the Lichess database (CC0). Written by scripts/theme-puzzles.mjs. */\nexport const THEME_PUZZLES: Record<string, ThemePuzzle[]> = {\n${body}\n};\n`,
);
