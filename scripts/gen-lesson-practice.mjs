// Generates apps/desktop/src/components/lessons/practice.ts: extra exercises for every lesson and
// the added courses, all real Lichess puzzles (CC0) from apps/server/content/puzzles-v1.tsv.gz,
// chosen by theme and rating, never one already used in the courses. Run: node scripts/gen-lesson-practice.mjs
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "apps/desktop/src/components/lessons");
const rows = zlib
  .gunzipSync(fs.readFileSync(path.join(root, "apps/server/content/puzzles-v1.tsv.gz")))
  .toString()
  .trim()
  .split("\n")
  .slice(1)
  .map((l) => {
    const [id, fen, moves, rating, popularity, plays, themes, opening] = l.split("\t");
    return { id, fen, moves: moves.split(" "), rating: +rating, popularity: +popularity, plays: +plays, themes: themes.split(" "), opening: opening ?? "" };
  });

// Puzzles already in the hand-written courses
const used = new Set();
for (const f of ["courses.ts", "coursesMore.ts"]) for (const m of fs.readFileSync(path.join(dir, f), "utf8").matchAll(/Lichess ([A-Za-z0-9]{5,8})/g)) used.add(m[1]);

/** n puzzles matching, spread from easy to hard across the band, short and well liked */
// Kinds about mating: the others leave mate puzzles out, so the prompt always fits
const MATING = new Set(["mate", "backRank", "smothered", "famousMate", "queenEnd", "rookEnd", "kingside"]);
function pick({ all = [], none = [], opening, band: [lo, hi], n, maxPly = 5 }, kind) {
  if (!MATING.has(kind) && !all.includes("mate")) none = [...none, "mate"];
  const pool = rows
    .filter(
      (r) =>
        !used.has(r.id) &&
        r.rating >= lo &&
        r.rating <= hi &&
        r.popularity >= 85 &&
        r.plays >= 300 &&
        r.moves.length - 1 <= maxPly &&
        all.every((t) => r.themes.includes(t)) &&
        !none.some((t) => r.themes.includes(t)) &&
        (!opening || r.opening.includes(opening)),
    )
    .sort((a, b) => a.rating - b.rating);
  // Too few: widen the band a little, a few times, before giving up
  if (pool.length < n && (arguments[2] ?? 0) < 4) return pick({ all, none, opening, band: [lo - 150, hi + 150], n, maxPly }, kind, (arguments[2] ?? 0) + 1);
  if (pool.length < n) throw new Error(`pas assez de puzzles pour ${JSON.stringify({ all, opening, lo, hi })} : ${pool.length}`);
  const out = [];
  for (let i = 0; i < n; i++) {
    // The most played puzzle around each quantile of the band
    const c = Math.floor(((i + 0.5) * pool.length) / n);
    const near = pool.slice(Math.max(0, c - 15), c + 15).filter((r) => !used.has(r.id));
    const best = near.sort((a, b) => b.plays - a.plays)[0];
    used.add(best.id);
    out.push(best);
  }
  return out;
}

// What Aurèle says for each kind of exercise: [prompt, hint, success]
const TEXT = {
  mate: ["Trouve le mat.", "Cherche les échecs qui laissent le moins de cases au roi.", "Échec et mat !"],
  capture: ["Une pièce est mal protégée. Prends-la.", "Regarde chaque pièce adverse : qui la défend ?", "Bien vu : du matériel gratuit."],
  hanging: ["Quelque chose traîne sans défense. Trouve-le.", "Compte attaquants et défenseurs de chaque pièce.", "Pièce gagnée. Toujours vérifier ce qui est en prise."],
  fork: ["Une fourchette est possible.", "Une pièce peut attaquer deux cibles à la fois.", "Deux cibles, une seule peut fuir."],
  pin: ["Profite du clouage.", "Une pièce ne peut pas bouger sans exposer plus précieux derrière elle.", "Le clouage a payé."],
  discovered: ["Une attaque à la découverte se prépare.", "Bouge la pièce qui bouche une ligne : celle derrière attaque.", "Deux attaques d'un coup : imparable."],
  backRank: ["Le roi est enfermé derrière ses pions.", "Une tour ou une dame sur la dernière rangée.", "Mat du couloir !"],
  opening: ["L'adversaire vient de mal jouer l'ouverture. Punis-le.", "Cherche ce que son dernier coup a laissé sans défense.", "Une erreur d'ouverture se paie tout de suite."],
  exposedKing: ["Le roi n'a pas roqué. Attaque-le.", "Un roi au centre se fait viser par les lignes ouvertes.", "Voilà pourquoi on roque tôt."],
  f7: ["Le point faible f7 (ou f2) est à portée.", "Seul le roi défend ce pion au début.", "Le point faible a cédé."],
  italian: ["Une position de partie italienne. À toi.", "Les fous visent les points faibles près du roi.", "Bien joué dans l'italienne."],
  french: ["Une position de défense française. À toi.", "La chaîne de pions décide du côté où l'on joue.", "Bien joué dans la française."],
  queenEnd: ["Dame contre peu de chose : finis le travail.", "La dame enferme le roi, ton roi vient aider.", "Proprement conclu."],
  rookEnd: ["Une finale de tours. Trouve le meilleur coup.", "Tour active, roi actif : les deux règles d'or.", "Belle technique de finale."],
  pawnEnd: ["Une finale de pions. Chaque temps compte.", "Compte les coups jusqu'à la promotion.", "Juste à temps."],
  promote: ["Un pion est près de la promotion. Fais-le passer.", "Dégage la route ou détourne le gardien.", "Le pion passe."],
  kingside: ["Le roi adverse a roqué. Attaque-le.", "Sacrifie si les lignes s'ouvrent vers le roi.", "L'attaque a percé."],
  quiet: ["Pas d'échec, pas de prise : un coup calme gagne.", "Cherche le coup qui crée une menace qu'on ne peut parer.", "Un coup calme, et tout tombe."],
  defensive: ["L'adversaire menace. Trouve la défense.", "Repère d'abord la menace, puis le seul coup qui la pare.", "Défendu. Penser à son plan d'abord."],
  zugzwang: ["Le trait est un fardeau ici. Joue juste.", "Mets l'adversaire dans l'obligation de jouer.", "Zugzwang : il doit abîmer sa position."],
  deflection: ["Un défenseur fait deux choses. Dévie-le.", "Force-le à quitter sa case.", "Le défenseur est parti, ce qu'il gardait tombe."],
  attraction: ["Attire une pièce sur une mauvaise case.", "Un sacrifice qu'on est obligé de prendre.", "Attirée, puis punie."],
  clearance: ["Une de tes pièces gêne. Libère la ligne.", "Joue la pièce qui bouche le chemin, avec tempo.", "Ligne dégagée, coup gagnant."],
  smothered: ["Le roi est entouré de ses propres pièces.", "Le cavalier saute là où rien ne peut l'arrêter.", "Mat étouffé !"],
  intermezzo: ["Avant de reprendre, il y a mieux.", "Un échec ou une menace d'abord.", "Le coup intermédiaire a tout changé."],
  plan: ["Trouve le coup du plan.", "Quelle pièce, quelle colonne, quelle cible ?", "C'est ça, avoir un plan."],
  skewer: ["Une enfilade est possible.", "Attaque la pièce de devant : celle de derrière tombe.", "Enfilade !"],
  discoveredCheck: ["Un échec à la découverte gagne.", "La pièce qui part peut prendre ce qu'elle veut.", "Échec, et la pièce partie fait des dégâts."],
  doubleCheck: ["Un double échec est possible.", "Contre deux échecs, seul le roi peut bouger.", "Double échec : rien ne se pare."],
  trapped: ["Une pièce adverse n'a plus de case. Prends-la au piège.", "Regarde ses cases de fuite.", "Piégée."],
  capturingDefender: ["Élimine le défenseur.", "Prends la pièce qui protège la cible.", "Plus de défenseur, plus de défense."],
  interference: ["Coupe la ligne entre deux pièces adverses.", "Pose une pièce entre le défenseur et ce qu'il défend.", "Interférence réussie."],
  xray: ["Vois à travers les pièces.", "Une tour ou une dame agit aussi derrière une pièce.", "Le rayon X a frappé."],
  famousMate: ["Ce motif de mat est ici. Trouve-le.", "Cherche le dessin du mat de la leçon.", "Le motif est là, mat !"],
  bishopEnd: ["Une finale de fous. Trouve le coup.", "Le fou garde des cases d'une seule couleur.", "Bien vu."],
  knightEnd: ["Une finale de cavaliers. Trouve le coup.", "Le cavalier est lent : compte ses sauts.", "Bien vu."],
  underPromotion: ["Une dame n'est pas toujours le bon choix.", "Pense au cavalier, ou à éviter le pat.", "Sous-promotion gagnante !"],
};

/** Extra exercises appended to each existing lesson: [kind, filter] */
const EXTRA = {
  "rules-capture": ["capture", { all: ["hangingPiece"], band: [400, 800], n: 2, maxPly: 3 }],
  "rules-mate": ["mate", { all: ["mateIn1"], band: [550, 800], n: 3 }],
  "tactics-hanging": ["hanging", { all: ["hangingPiece"], band: [600, 1100], n: 3 }],
  "tactics-fork": ["fork", { all: ["fork"], band: [600, 1200], n: 3 }],
  "tactics-pin": ["pin", { all: ["pin"], band: [700, 1250], n: 3 }],
  "tactics-double-attack": ["discovered", { all: ["discoveredAttack"], band: [700, 1250], n: 3 }],
  "tactics-back-rank": ["backRank", { all: ["backRankMate"], band: [600, 1200], n: 3 }],
  "opening-center": ["opening", { all: ["opening", "short"], band: [600, 1000], n: 2 }],
  "opening-develop": ["opening", { all: ["opening", "short"], band: [800, 1200], n: 2 }],
  "opening-castle": ["exposedKing", { all: ["opening", "exposedKing"], band: [700, 1300], n: 2 }],
  "opening-traps": ["f7", { all: ["attackingF2F7"], band: [600, 1200], n: 3 }],
  "endgame-queen-mate": ["queenEnd", { all: ["queenEndgame", "mate"], band: [500, 1200], n: 3 }],
  "endgame-rook-mate": ["rookEnd", { all: ["rookEndgame", "mate"], band: [500, 1200], n: 3 }],
  "endgame-square": ["pawnEnd", { all: ["pawnEndgame", "advancedPawn"], band: [700, 1300], n: 3 }],
  "endgame-king-front": ["pawnEnd", { all: ["pawnEndgame"], band: [800, 1400], n: 3 }],
  "italian-moves": ["italian", { opening: "Italian_Game", band: [900, 1300], n: 3 }],
  "italian-plan": ["italian", { opening: "Italian_Game", band: [1100, 1500], n: 3 }],
  "italian-f7": ["f7", { all: ["attackingF2F7"], band: [1000, 1500], n: 3 }],
  "french-defense": ["french", { opening: "French_Defense", band: [1000, 1500], n: 3 }],
  "plan-open-files": ["plan", { all: ["middlegame", "xRayAttack"], band: [1000, 1700], n: 2 }],
  "plan-worst-piece": ["trapped", { all: ["trappedPiece"], band: [1000, 1600], n: 3 }],
  "plan-king-attack": ["kingside", { all: ["kingsideAttack", "sacrifice"], band: [1100, 1600], n: 3 }],
  "combo-deflection": ["deflection", { all: ["deflection"], band: [1300, 1900], n: 3 }],
  "combo-attraction": ["attraction", { all: ["attraction"], band: [1300, 1900], n: 3 }],
  "combo-clearance": ["clearance", { all: ["clearance"], band: [1300, 1900], n: 3 }],
  "combo-smothered": ["smothered", { all: ["smotheredMate"], band: [1100, 1900], n: 3 }],
  "combo-intermezzo": ["intermezzo", { all: ["intermezzo"], band: [1300, 1900], n: 3 }],
  "pawns-weak": ["pawnEnd", { all: ["pawnEndgame"], band: [1400, 1900], n: 3 }],
  "pawns-passed": ["promote", { all: ["advancedPawn", "promotion"], band: [1300, 1900], n: 3 }],
  "pawns-chains": ["promote", { all: ["advancedPawn", "middlegame"], band: [1400, 1900], n: 3 }],
  "rook-lucena": ["rookEnd", { all: ["rookEndgame"], band: [1600, 2000], n: 3 }],
  "rook-philidor": ["rookEnd", { all: ["rookEndgame", "defensiveMove"], band: [1500, 2100], n: 3 }],
  "rook-active": ["rookEnd", { all: ["rookEndgame"], band: [2000, 2300], n: 3 }],
  "prophylaxis-plan": ["defensive", { all: ["defensiveMove"], band: [1600, 2100], n: 3 }],
  "prophylaxis-quiet": ["quiet", { all: ["quietMove"], band: [1600, 2100], n: 3 }],
  "prophylaxis-zugzwang": ["zugzwang", { all: ["zugzwang"], band: [1500, 2100], n: 3 }],
};

/** The added courses: each lesson opens with Aurèle's explanation and ends with a quiz */
const NEW = [
  {
    id: "tactics-plus",
    title: "Tactiques en plus",
    description: "L'enfilade, l'échec à la découverte, le double échec, la pièce piégée, le défenseur éliminé, l'interférence.",
    level: "intermediate",
    category: "tactics",
    lessons: [
      {
        id: "plus-skewer", title: "L'enfilade", summary: "Attaquer la pièce de devant pour prendre celle de derrière.", kind: "skewer",
        filter: { all: ["skewer"], band: [900, 1600], n: 4 },
        intro: "L'enfilade, c'est le clouage à l'envers : la pièce la plus forte est devant. Elle fuit, et celle de derrière tombe.",
        quiz: ["Dans une enfilade, la pièce de devant est...", [["Plus précieuse que celle de derrière", true], ["Moins précieuse que celle de derrière"], ["Toujours un pion"]], "Devant, la plus forte : elle doit fuir. Si elle était la plus faible, ce serait un clouage."],
      },
      {
        id: "plus-discovered-check", title: "L'échec à la découverte", summary: "La pièce qui part frappe pendant que l'autre donne échec.", kind: "discoveredCheck",
        filter: { all: ["discoveredCheck"], band: [900, 1600], n: 4 },
        intro: "Une pièce bouche la ligne d'une tour, d'un fou ou de la dame vers le roi. Elle part : échec ! Et elle-même peut tout prendre.",
        quiz: ["Après un échec à la découverte, l'adversaire...", [["Doit d'abord parer l'échec", true], ["Peut prendre la pièce qui est partie"], ["Peut jouer n'importe quel coup"]], "Il doit parer l'échec : la pièce qui est partie a le temps de faire des dégâts."],
      },
      {
        id: "plus-double-check", title: "Le double échec", summary: "Deux échecs d'un coup : seul le roi peut bouger.", kind: "doubleCheck",
        filter: { all: ["doubleCheck"], band: [1000, 1700], n: 4 },
        intro: "Deux pièces donnent échec en même temps. On ne peut ni prendre les deux ni s'interposer deux fois : le roi doit bouger.",
        quiz: ["Contre un double échec, on peut...", [["Seulement déplacer le roi", true], ["Prendre une des deux pièces"], ["S'interposer devant une des deux"]], "Prendre ou s'interposer ne pare qu'un échec. Seul le roi peut fuir les deux."],
      },
      {
        id: "plus-trapped", title: "La pièce piégée", summary: "Une pièce sans case de fuite est une pièce perdue.", kind: "trapped",
        filter: { all: ["trappedPiece"], band: [1100, 1800], n: 4 },
        intro: "Une pièce s'est aventurée trop loin. Toutes ses cases sont gardées : il suffit de l'attaquer.",
        quiz: ["Pour piéger une pièce, il faut d'abord...", [["Regarder toutes ses cases de fuite", true], ["L'échanger"], ["Donner échec au roi"]], "Si toutes ses cases sont gardées, une seule attaque suffit à la gagner."],
      },
      {
        id: "plus-defender", title: "Éliminer le défenseur", summary: "Prendre la pièce qui protège tout le reste.", kind: "capturingDefender",
        filter: { all: ["capturingDefender"], band: [1100, 1800], n: 4 },
        intro: "Souvent, une seule pièce tient la position. On la prend, même au prix d'un échange, et ce qu'elle gardait tombe.",
        quiz: ["Éliminer le défenseur, c'est...", [["Prendre la pièce qui protège la cible", true], ["Attirer le roi sur une case"], ["Bloquer une ligne"]], "On ne vise pas la cible directement : on enlève d'abord ce qui la protège."],
      },
      {
        id: "plus-interference", title: "L'interférence", summary: "Couper la ligne entre un défenseur et ce qu'il défend.", kind: "interference",
        filter: { all: ["interference"], band: [1300, 2000], n: 4 },
        intro: "Un défenseur protège de loin, par une ligne. Pose une pièce au milieu : la ligne est coupée, la défense aussi.",
        quiz: ["L'interférence coupe...", [["La ligne entre un défenseur et ce qu'il défend", true], ["La retraite du roi"], ["La colonne d'un pion"]], "Une pièce posée au milieu de la ligne et le défenseur ne voit plus sa cible."],
      },
    ],
  },
  {
    id: "famous-mates",
    title: "Les mats célèbres",
    description: "Anastasia, l'Arabe, Boden, l'épaulette, la queue d'aronde, l'Opéra : les dessins de mat à reconnaître d'un coup d'œil.",
    level: "advanced",
    category: "tactics",
    lessons: [
      {
        id: "mate-anastasia", title: "Le mat d'Anastasia", summary: "Cavalier et tour contre le roi au bord.", kind: "famousMate",
        filter: { all: ["anastasiaMate"], band: [900, 1900], n: 4 },
        intro: "Le cavalier coupe la fuite, la tour donne mat sur la colonne du bord. Le roi est coincé par son propre pion.",
        quiz: ["Dans le mat d'Anastasia, le mat est donné par...", [["La tour ou la dame, sur le bord", true], ["Le cavalier"], ["Un pion"]], "Le cavalier garde les cases de fuite ; la tour ou la dame frappe sur la colonne du bord."],
      },
      {
        id: "mate-arabian", title: "Le mat arabe", summary: "Tour et cavalier dans le coin.", kind: "famousMate",
        filter: { all: ["arabianMate"], band: [900, 1900], n: 4 },
        intro: "L'un des plus vieux mats connus. Le roi est dans le coin, la tour à côté, le cavalier la protège et garde la case restante.",
        quiz: ["Dans le mat arabe, le cavalier...", [["Protège la tour et garde une case", true], ["Donne l'échec"], ["Bloque un pion"]], "La tour donne mat collée au roi ; le cavalier la protège et garde la diagonale."],
      },
      {
        id: "mate-boden", title: "Le mat de Boden", summary: "Deux fous en croix contre le grand roque.", kind: "famousMate",
        filter: { all: ["bodenMate"], band: [900, 2000], n: 4 },
        intro: "Deux fous sur des diagonales croisées. Souvent après un sacrifice de dame qui ouvre la route vers le roi qui a fait le grand roque.",
        quiz: ["Le mat de Boden utilise...", [["Deux fous sur des diagonales croisées", true], ["Deux tours sur une colonne"], ["Dame et cavalier"]], "Les fous se croisent : l'un donne mat, l'autre garde les cases de fuite."],
      },
      {
        id: "mate-epaulette", title: "Le mat de l'épaulette", summary: "Le roi gêné par ses deux tours, comme des épaulettes.", kind: "famousMate",
        filter: { all: ["epauletteMate"], band: [900, 2000], n: 4 },
        intro: "Le roi a une pièce à sa gauche et une à sa droite : ses épaulettes. Un échec de face, et il n'a nulle part où aller.",
        quiz: ["Dans le mat de l'épaulette, ce qui bloque le roi, c'est...", [["Ses propres pièces de chaque côté", true], ["Les pions adverses"], ["Le bord de l'échiquier"]], "Ses propres pièces occupent ses cases de fuite latérales."],
      },
      {
        id: "mate-hook", title: "Le mat du crochet", summary: "Tour, cavalier et pion forment un crochet.", kind: "famousMate",
        filter: { all: ["hookMate"], band: [900, 2000], n: 4 },
        intro: "La tour donne mat, protégée par le cavalier, lui-même protégé par un pion. Une chaîne en forme de crochet.",
        quiz: ["Dans le mat du crochet, qui protège le cavalier ?", [["Un pion", true], ["La dame"], ["Le roi"]], "Tour protégée par le cavalier, cavalier protégé par le pion : le crochet."],
      },
      {
        id: "mate-dovetail", title: "La queue d'aronde", summary: "La dame colle au roi, deux cases de fuite bouchées.", kind: "famousMate",
        filter: { all: ["dovetailMate"], band: [900, 2000], n: 4 },
        intro: "La dame se colle en diagonale contre le roi, protégée. Les deux cases derrière lui sont prises par ses propres pièces.",
        quiz: ["La queue d'aronde se donne avec...", [["La dame, collée au roi en diagonale", true], ["Deux tours"], ["Un cavalier seul"]], "La dame protégée, collée en diagonale ; les pièces du roi bloquent sa fuite."],
      },
      {
        id: "mate-opera", title: "Le mat de l'Opéra", summary: "Tour et fou, comme Morphy à Paris en 1858.", kind: "famousMate",
        filter: { all: ["operaMate"], band: [900, 2000], n: 4 },
        intro: "Morphy l'a donné à l'Opéra de Paris : la tour donne mat sur la dernière rangée, protégée par un fou de loin.",
        quiz: ["Le mat de l'Opéra est donné par...", [["Une tour protégée par un fou", true], ["Deux cavaliers"], ["La dame seule"]], "Comme Morphy : Td8#, la tour protégée de loin par le fou."],
      },
    ],
  },
  {
    id: "endgames-plus",
    title: "Finales en plus",
    description: "Finales de fous, de cavaliers, de dames, et la sous-promotion qui sauve ou qui gagne.",
    level: "advanced",
    category: "endgames",
    lessons: [
      {
        id: "end-bishop", title: "Finales de fous", summary: "Une seule couleur de cases : à exploiter, ou à craindre.", kind: "bishopEnd",
        filter: { all: ["bishopEndgame"], band: [1100, 1800], n: 4 },
        intro: "Un fou ne voit qu'une couleur. Mets tes pions sur l'autre, attaque ceux de l'adversaire sur la sienne.",
        quiz: ["Avec un fou de cases blanches, tes pions vont plutôt...", [["Sur des cases noires", true], ["Sur des cases blanches"], ["Peu importe"]], "Le fou garde les cases blanches ; les pions tiennent les noires. Ensemble, tout est couvert."],
      },
      {
        id: "end-knight", title: "Finales de cavaliers", summary: "Le cavalier est lent, mais il saute partout.", kind: "knightEnd",
        filter: { all: ["knightEndgame"], band: [1100, 1800], n: 4 },
        intro: "Les finales de cavaliers ressemblent aux finales de pions : un pion passé loin est terrible, car le cavalier met du temps à revenir.",
        quiz: ["Contre un cavalier, le plus dur à arrêter est...", [["Un pion passé sur le bord, loin de lui", true], ["Un pion au centre, tout près"], ["Un pion bloqué"]], "Le cavalier est lent pour traverser l'échiquier, surtout vers le bord."],
      },
      {
        id: "end-queen", title: "Finales de dames", summary: "Échecs perpétuels et roi qui s'abrite.", kind: "queenEnd",
        filter: { all: ["queenEndgame"], none: ["mate"], band: [1200, 1900], n: 4 },
        intro: "Avec les dames, tout va vite : un roi mal abrité subit des échecs sans fin, et une fourchette de dame gagne tout.",
        quiz: ["En finale de dames, la menace la plus fréquente est...", [["L'échec qui attaque aussi une pièce", true], ["Le roque"], ["La prise en passant"]], "La dame donne échec et attaque en même temps : une fourchette, très souvent."],
      },
      {
        id: "end-promotion", title: "Promotion et sous-promotion", summary: "Pas toujours une dame.", kind: "underPromotion",
        filter: { all: ["underPromotion"], band: [1000, 2300], n: 4, maxPly: 7 },
        intro: "Parfois la dame fait pat, ou arrive trop tard. Un cavalier qui donne échec, ou une tour, gagne à sa place.",
        quiz: ["On sous-promeut le plus souvent pour...", [["Donner échec en cavalier ou éviter le pat", true], ["Économiser des pièces"], ["Garder sa dame pour plus tard"]], "Le cavalier donne des échecs que la dame ne donne pas, et la tour évite le pat."],
      },
    ],
  },
];

// ---------------------------------------------------------------------------- output
const side = (fen) => (fen.split(" ")[1] === "w" ? "black" : "white"); // the player answers the first move
const sideText = (s) => (s === "white" ? "Les blancs jouent." : "Les noirs jouent.");
const q = JSON.stringify;
function step(r, kind) {
  const s = side(r.fen);
  const [prompt, hint, success] = TEXT[kind];
  const mate = r.themes.includes("mate");
  const n = Math.ceil((r.moves.length - 1) / 2);
  const say = `${sideText(s)} ${mate && kind !== "mate" ? `Mat en ${n}. ` : kind === "mate" ? `Mat en ${n}. ` : ""}${kind === "mate" ? "" : prompt}`.trim();
  const fen = r.fen;
  return `  // Lichess ${r.id} (${r.rating})\n  puzzle({ fen: ${q(fen)}, pre: ${q(r.moves[0])}, sol: ${q(r.moves.slice(1))}, side: ${q(s)} }, ${q(say)}, ${q(hint)}, ${q(success)}${mate ? ", true" : ""}),`;
}

let out = `// GENERATED by scripts/gen-lesson-practice.mjs: do not edit by hand, change the script and run it again.
// Extra exercises for every lesson and the added courses; all real Lichess puzzles (CC0, ids noted).
import type { Course, LessonStep, MoveStep } from "./types";

function puzzle(p: { fen: string; pre: string; sol: string[]; side: "white" | "black" }, say: string, hint: string, success: string, mate = false): MoveStep {
  return { type: "move", fen: p.fen, pre: [p.pre], solution: p.sol, orientation: p.side, say, hint, success, ...(mate ? { accept: "mate" as const } : {}) };
}

/** Exercises added to the end of each lesson (before its closing quiz) */
export const PRACTICE: Record<string, MoveStep[]> = {
`;
for (const [id, [kind, f]] of Object.entries(EXTRA)) {
  out += ` ${q(id)}: [\n${pick(f, kind).map((r) => step(r, kind).replace(/^/gm, "  ")).join("\n")}\n  ],\n`;
}
out += "};\n\nexport const PRACTICE_COURSES: Course[] = [\n";
for (const c of NEW) {
  out += `  {\n    id: ${q(c.id)},\n    title: ${q(c.title)},\n    description: ${q(c.description)},\n    level: ${q(c.level)},\n    category: ${q(c.category)},\n    lessons: [\n`;
  for (const l of c.lessons) {
    const ps = pick(l.filter, l.kind);
    const [qs, answers, explain] = l.quiz;
    const steps = [
      `{ type: "say", fen: ${q(ps[0].fen)}, orientation: ${q(side(ps[0].fen))}, say: ${q(l.intro)} }`,
      ...ps.map((r) => step(r, l.kind).trim()),
      `{ type: "quiz", say: ${q(qs)}, answers: ${q(answers.map(([text, correct]) => (correct ? { text, correct: true } : { text })))}, explain: ${q(explain)} }`,
    ];
    out += `      {\n        id: ${q(l.id)},\n        title: ${q(l.title)},\n        summary: ${q(l.summary)},\n        steps: [\n${steps.map((s) => `          ${s.replace(/\n\s*/g, "\n          ")}${s.endsWith(",") ? "" : ","}`).join("\n")}\n        ] as LessonStep[],\n      },\n`;
  }
  out += "    ],\n  },\n";
}
out += "];\n";
fs.writeFileSync(path.join(dir, "practice.ts"), out);
console.log(`practice.ts : ${Object.keys(EXTRA).length} leçons allongées, ${NEW.reduce((n, c) => n + c.lessons.length, 0)} nouvelles leçons, ${used.size} puzzles utilisés au total`);
