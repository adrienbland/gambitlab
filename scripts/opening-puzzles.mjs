// Picks real puzzles (Lichess, CC0) for the « Pièges et tactiques » lesson of each opening course and
// writes openings/puzzles.ts. The solver is always the side the course teaches.
//   node scripts/opening-puzzles.mjs [puzzles.csv.zst]
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const FILE = process.argv[2] ?? join(homedir(), "dev/gambitlab-resources/lichess/lichess_db_puzzle.csv.zst");
const OUT = fileURLToPath(new URL("../apps/desktop/src/components/lessons/openings/puzzles.ts", import.meta.url));
const COUNT = 8;

/** Course: the side it teaches, then the start of the Lichess opening tags it covers */
const COURSES = {
  italian: "w Italian_Game_Giuoco Italian_Game_Classical Italian_Game_Two_Knights Italian_Game_Anti-Fried",
  "ruy-lopez": "w Ruy_Lopez",
  scotch: "w Scotch_Game",
  vienna: "w Vienna_Game",
  "kings-gambit": "w Kings_Gambit",
  "anti-sicilian": "w Sicilian_Defense_Alapin Sicilian_Defense_Closed Sicilian_Defense_Nyezhmetdinov Sicilian_Defense_Moscow",
  "open-sicilian": "w Sicilian_Defense_Open Sicilian_Defense_Najdorf Sicilian_Defense_Dragon Sicilian_Defense_Classical Sicilian_Defense_Old Sicilian_Defense_Modern Sicilian_Defense_French",
  "white-vs-semi-open": "w Caro-Kann French_Defense Scandinavian Pirc Alekhine",
  london: "w Queens_Pawn_Game_Accelerated_London Queens_Pawn_Game_London London_System Indian_Defense_London",
  "queens-gambit": "w Queens_Gambit_Declined Queens_Gambit_Accepted Slav",
  catalan: "w Catalan",
  english: "w English_Opening",
  "reti-kia": "w Reti_Opening Kings_Indian_Attack Hungarian_Opening",
  "trompowsky-jobava": "w Trompowsky Rapport-Jobava Richter-Veresov Queens_Pawn_Game_Levitsky",
  "offbeat-white": "w Nimzo-Larsen Bird_Opening Queens_Pawn_Game_Colle Queens_Pawn_Game_Stonewall",
  "black-e5": "b Italian_Game Ruy_Lopez Scotch_Game Four_Knights",
  french: "b French_Defense",
  "caro-kann": "b Caro-Kann",
  scandinavian: "b Scandinavian",
  "pirc-modern": "b Pirc Modern_Defense",
  alekhine: "b Alekhine",
  petroff: "b Russian_Game Petrovs",
  philidor: "b Philidor",
  najdorf: "b Sicilian_Defense_Najdorf",
  dragon: "b Sicilian_Defense_Dragon",
  "sicilian-others": "b Sicilian_Defense_Lasker-Pelikan Sicilian_Defense_Taimanov Sicilian_Defense_Kan Sicilian_Defense_Classical Sicilian_Defense_Four_Knights",
  "black-vs-antisicilians": "b Sicilian_Defense_Alapin Sicilian_Defense_Closed Sicilian_Defense_Smith-Morra Sicilian_Defense_Grand_Prix Sicilian_Defense_McDonnell Sicilian_Defense_Bowdler",
  "kings-indian": "b Kings_Indian_Defense",
  "nimzo-indian": "b Nimzo-Indian",
  "queens-indian": "b Queens_Indian Bogo-Indian",
  gruenfeld: "b Grunfeld",
  slav: "b Slav_Defense",
  "semi-slav": "b Semi-Slav",
  qgd: "b Queens_Gambit_Declined",
  qga: "b Queens_Gambit_Accepted",
  "benoni-benko": "b Benoni_Defense Benko_Gambit",
  dutch: "b Dutch_Defense",
  "black-vs-systems": "b Queens_Pawn_Game_Accelerated_London Queens_Pawn_Game_London London_System Queens_Pawn_Game_Colle Trompowsky Rapport-Jobava",
  "black-vs-flank": "b English_Opening Reti_Opening Bird_Opening Nimzo-Larsen Polish_Opening Grob",
  "blackmar-diemer": "w Blackmar-Diemer",
  evans: "w Italian_Game_Evans",
  danish: "w Danish_Gambit Scotch_Game_Goring Four_Knights_Game_Halloween Englund_Gambit",
  "smith-morra": "w Sicilian_Defense_Smith-Morra",
  "wild-gambits": "w Zukertort_Opening_Tennison Sicilian_Defense_Wing French_Defense_Wing Bishops_Opening_Urusov Scotch_Game_Scotch_Gambit",
  budapest: "b Indian_Defense_Budapest",
  "albin-englund": "b Queens_Gambit_Declined_Albin Englund_Gambit",
  "latvian-elephant": "b Latvian Elephant Italian_Game_Blackburne",
  // Second series
  ponziani: "w Ponziani_Opening",
  "four-knights": "w Four_Knights_Game Three_Knights",
  "bishops-opening": "w Bishops_Opening",
  "center-game": "w Center_Game",
  "scotch-gambit": "w Scotch_Game_Scotch_Gambit Italian_Game_Scotch_Gambit",
  "vienna-gambit": "w Vienna_Game_Vienna_Gambit Vienna_Gambit",
  "fried-liver": "w Italian_Game_Two_Knights Italian_Game_Anti-Fried",
  "grand-prix": "w Sicilian_Defense_Grand_Prix Sicilian_Defense_McDonnell",
  alapin: "w Sicilian_Defense_Alapin Sicilian_Defense_Delayed_Alapin",
  rossolimo: "w Sicilian_Defense_Nyezhmetdinov Sicilian_Defense_Moscow",
  "closed-sicilian": "w Sicilian_Defense_Closed",
  "beat-caro": "w Caro-Kann",
  "beat-french": "w French_Defense",
  "beat-scandinavian": "w Scandinavian",
  "beat-pirc": "w Pirc Modern_Defense",
  colle: "w Queens_Pawn_Game_Colle Queens_Pawn_Game_Zukertort",
  torre: "w Queens_Pawn_Game_Torre Queens_Pawn_Game_Anti-Torre Indian_Defense_Torre",
  veresov: "w Richter-Veresov Queens_Pawn_Game_Chigorin",
  "nimzo-larsen": "w Nimzo-Larsen",
  bird: "w Bird_Opening",
  orangutan: "w Polish_Opening",
  "odd-white": "w Grob_Opening Van_Geet Saragossa Hungarian_Opening Mieses Vant_Kruijs",
  "kings-indian-attack": "w Kings_Indian_Attack",
  "accelerated-dragon": "b Sicilian_Defense_Accelerated Sicilian_Defense_Hyperaccelerated",
  sveshnikov: "b Sicilian_Defense_Lasker-Pelikan",
  kalashnikov: "b Sicilian_Defense_Lowenthal Sicilian_Defense_Kalashnikov",
  "taimanov-kan": "b Sicilian_Defense_Taimanov Sicilian_Defense_Kan",
  "sicilian-surprises": "b Sicilian_Defense_OKelly Sicilian_Defense_Nimzowitsch Sicilian_Defense_Pin",
  nimzowitsch: "b Nimzowitsch_Defense",
  owen: "b Owen_Defense English_Defense Horwitz",
  hippo: "b Modern_Defense Rat_Defense",
  "old-indian": "b Old_Indian Czech_Defense",
  "modern-benoni": "b Benoni_Defense",
  benko: "b Benko_Gambit",
  tarrasch: "b Tarrasch_Defense",
  chigorin: "b Queens_Gambit_Declined_Chigorin",
  "odd-qgd": "b Queens_Gambit_Declined_Baltic Queens_Gambit_Declined_Marshall Queens_Gambit_Declined_Austrian Mikenas",
  "leningrad-dutch": "b Dutch_Defense",
  "stonewall-dutch": "b Dutch_Defense",
  berlin: "b Ruy_Lopez_Berlin",
  "two-knights": "b Italian_Game_Two_Knights Italian_Game_Anti-Fried",
  ragozin: "b Queens_Gambit_Declined_Ragozin Queens_Gambit_Declined_Vienna",
  schliemann: "b Ruy_Lopez_Schliemann",
  rousseau: "b Italian_Game_Rousseau",
  stafford: "b Russian_Game_Stafford Petrovs_Defense_Stafford",
  latvian: "b Latvian",
  elephant: "b Elephant",
  "from-gambit": "b Bird_Opening_Froms",
  "marshall-attack": "b Ruy_Lopez_Marshall Ruy_Lopez_Closed",
  "icelandic-portuguese": "b Scandinavian_Defense_Icelandic Scandinavian_Defense_Portuguese Scandinavian_Defense_Modern",
  "englund": "b Englund_Gambit",
  "falkbeer": "b Kings_Gambit_Declined_Falkbeer Kings_Gambit_Declined",
  "kings-gambit-wild": "w Kings_Gambit_Accepted_Muzio Kings_Gambit_Accepted_Kieseritzky Kings_Gambit_Accepted_Allgaier Kings_Gambit_Accepted_Bishops Kings_Gambit_Accepted",
  "cochrane-halloween": "w Russian_Game_Cochrane Petrovs_Defense_Cochrane Four_Knights_Game_Halloween",
  "french-gambits": "w French_Defense_Milner French_Defense_Wing French_Defense_Alapin French_Defense_Advance French_Defense_Diemer",
  "sicilian-wing": "w Sicilian_Defense_Wing Sicilian_Defense_Morphy",
  staunton: "w Dutch_Defense_Staunton Dutch_Defense",
  tennison: "w Zukertort_Opening_Tennison",
  "goring-gambit": "w Scotch_Game_Goring",
  "urusov-nakhmanson": "w Bishops_Opening_Urusov Bishops_Opening_Ponziani_Gambit",
  "geller-gambit": "w Slav_Defense_Geller",
  "petits-gambits-blancs": "w Italian_Game_Jerome Alekhine_Defense_Krejcik Dutch_Defense_Krejcik Grob_Opening_Grob_Gambit",
  "schara-hennig": "b Tarrasch_Defense_Schara Tarrasch_Defense",
  blumenfeld: "b Blumenfeld_Countergambit",
  "fajarowicz-gambit": "b Indian_Defense_Budapest",
  "petits-gambits-noirs": "b Duras_Gambit Bishops_Opening_Calabrese",
};
const want = Object.entries(COURSES).map(([id, s]) => {
  const [side, ...tags] = s.split(" ");
  return { id, side, tags, found: [] };
});
const input = createInterface({ input: spawn("zstdcat", [FILE]).stdout });
for await (const l of input) {
  const c = l.split(",");
  const tags = c[9];
  if (!tags) continue;
  const rating = Number(c[3]);
  if (rating < 800 || rating > 1900 || Number(c[4]) > 110 || Number(c[5]) < 85 || Number(c[6]) < 150) continue;
  const f = c[1].split(" ");
  if (Number(f[5]) > 16) continue;
  const list = tags.split(" ");
  for (const w of want) {
    // In the file the opponent moves first
    if ((f[1] === "w" ? "b" : "w") !== w.side) continue;
    const rank = w.tags.findIndex((t) => list.some((x) => x.startsWith(t)));
    if (rank < 0) continue;
    w.found.push({ id: c[0], fen: c[1], moves: c[2], rating, themes: c[7], move: Number(f[5]), score: Number(c[5]) + Math.log10(Number(c[6])) * 4 - Number(f[5]) * 1.5 });
  }
}
/** One idea per puzzle as far as possible, from the easiest to the hardest */
const IDEAS = ["mate", "fork", "pin", "discoveredAttack", "trappedPiece", "sacrifice", "attackingF2F7", "hangingPiece", "skewer", "deflection", "kingsideAttack", "advantage"];
const used = new Set();
const out = {};
for (const w of want.sort((a, b) => a.found.length - b.found.length)) {
  const picked = [];
  const bands = [[800, 1100], [1100, 1350], [1350, 1600], [1600, 1900]];
  const seen = {};
  for (let n = 0; n < COUNT; n++) {
    const [lo, hi] = bands[Math.floor((n * bands.length) / COUNT)];
    const rank = (p) => p.score - 12 * Math.min(...IDEAS.filter((i) => p.themes.split(" ").includes(i)).map((i) => seen[i] ?? 0), 5);
    const pool = w.found.filter((p) => !used.has(p.id) && p.rating >= lo && p.rating < hi);
    const best = (pool.length ? pool : w.found.filter((p) => !used.has(p.id))).sort((a, b) => rank(b) - rank(a))[0];
    if (!best) break;
    used.add(best.id);
    for (const i of IDEAS) if (best.themes.split(" ").includes(i)) seen[i] = (seen[i] ?? 0) + 1;
    picked.push(best);
  }
  if (picked.length >= 4) out[w.id] = picked.sort((a, b) => a.rating - b.rating);
  console.log(w.id, w.found.length, picked.length);
}
const body = Object.keys(COURSES)
  .filter((id) => out[id])
  .map((id) => `  ${JSON.stringify(id)}: [\n${out[id].map((p) => `    ${JSON.stringify([p.id, p.fen, p.moves, p.rating, p.themes])},`).join("\n")}\n  ],`)
  .join("\n");
writeFileSync(OUT, `/** Real puzzles by opening course, from the Lichess database (CC0). Written by scripts/opening-puzzles.mjs. */\n/** [Lichess id, FEN, moves (the opponent's first), rating, themes] */\nexport type OpeningPuzzle = readonly [id: string, fen: string, moves: string, rating: number, themes: string];\nexport const OPENING_PUZZLES: Record<string, OpeningPuzzle[]> = {\n${body}\n};\n`);
