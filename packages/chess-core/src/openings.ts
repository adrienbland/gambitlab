import type { BotPlaystyle } from "@gambitlab/protocol";
import { LICHESS_OPENINGS } from "./openings-lichess.js";

export interface OpeningEntry {
  eco: string;
  name: string;
  moves: string[];
}

/**
 * Curated ECO Opening dictionary sorted longest-first at lookup time.
 */
export const ECO_OPENINGS: OpeningEntry[] = [
  { eco: "A00", name: "Ouverture Irrégulière", moves: [] },
  { eco: "B00", name: "Ouverture du Pion Roi", moves: ["e4"] },
  { eco: "C20", name: "Début Ouvert (1.e4 e5)", moves: ["e4", "e5"] },
  { eco: "C40", name: "Début du Cavalier Roi", moves: ["e4", "e5", "Nf3"] },
  { eco: "C42", name: "Défense Petroff (Russe)", moves: ["e4", "e5", "Nf3", "Nf6"] },
  { eco: "C42", name: "Gambit Stafford", moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6"] },
  { eco: "C44", name: "Partie Écossaise", moves: ["e4", "e5", "Nf3", "Nc6", "d4"] },
  { eco: "C50", name: "Partie Italienne (Giuoco Piano)", moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"] },
  { eco: "C51", name: "Gambit Evans", moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4"] },
  { eco: "C55", name: "Défense des Deux Cavaliers", moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6"] },
  { eco: "C57", name: "Attaque Fried Liver", moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7"] },
  { eco: "C60", name: "Partie Espagnole (Ruy Lopez)", moves: ["e4", "e5", "Nf3", "Nc6", "Bb5"] },
  { eco: "C65", name: "Espagnole : Défense Berlinoise", moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6"] },
  { eco: "C68", name: "Espagnole : Variante d'Échange", moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Bxc6"] },
  { eco: "C25", name: "Partie Viennoise", moves: ["e4", "e5", "Nc3"] },
  { eco: "C30", name: "Gambit du Roi", moves: ["e4", "e5", "f4"] },
  { eco: "C21", name: "Gambit du Centre / Danois", moves: ["e4", "e5", "d4", "exd4", "c3"] },
  { eco: "B20", name: "Défense Sicilienne", moves: ["e4", "c5"] },
  { eco: "B22", name: "Sicilienne Alapin", moves: ["e4", "c5", "c3"] },
  { eco: "B23", name: "Sicilienne Fermée / Grand Prix", moves: ["e4", "c5", "Nc3"] },
  { eco: "B50", name: "Sicilienne Ouverte", moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4"] },
  { eco: "B70", name: "Sicilienne : Variante du Dragon", moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6"] },
  { eco: "B90", name: "Sicilienne : Variante Najdorf", moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6"] },
  { eco: "C00", name: "Défense Française", moves: ["e4", "e6"] },
  { eco: "C02", name: "Française : Variante d'Avance", moves: ["e4", "e6", "d4", "d5", "e5"] },
  { eco: "B10", name: "Défense Caro-Kann", moves: ["e4", "c6"] },
  { eco: "B12", name: "Caro-Kann : Variante d'Avance", moves: ["e4", "c6", "d4", "d5", "e5"] },
  { eco: "B13", name: "Caro-Kann : Variante d'Échange", moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5"] },
  { eco: "B01", name: "Défense Scandinave", moves: ["e4", "d5"] },
  { eco: "B07", name: "Défense Pirc", moves: ["e4", "d6", "d4", "Nf6"] },
  { eco: "A40", name: "Ouverture du Pion Dame", moves: ["d4"] },
  { eco: "A40", name: "Gambit Englund", moves: ["d4", "e5"] },
  { eco: "D00", name: "Jeu Fermé (1.d4 d5)", moves: ["d4", "d5"] },
  { eco: "D02", name: "Système de Londres", moves: ["d4", "d5", "Bf4"] },
  { eco: "A45", name: "Système de Londres", moves: ["d4", "Nf6", "Bf4"] },
  { eco: "D06", name: "Gambit de la Dame", moves: ["d4", "d5", "c4"] },
  { eco: "D10", name: "Défense Slave", moves: ["d4", "d5", "c4", "c6"] },
  { eco: "D13", name: "Slave : Variante d'Échange", moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5"] },
  { eco: "D20", name: "Gambit Dame Accepté", moves: ["d4", "d5", "c4", "dxc4"] },
  { eco: "D30", name: "Gambit Dame Refusé", moves: ["d4", "d5", "c4", "e6"] },
  { eco: "D08", name: "Contre-Gambit Albin", moves: ["d4", "d5", "c4", "e5"] },
  { eco: "E60", name: "Défense Est-Indienne", moves: ["d4", "Nf6", "c4", "g6"] },
  { eco: "E20", name: "Défense Nimzo-Indienne", moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"] },
  { eco: "E00", name: "Ouverture Catalane", moves: ["d4", "Nf6", "c4", "e6", "g3"] },
  { eco: "A10", name: "Ouverture Anglaise", moves: ["c4"] },
  { eco: "A04", name: "Ouverture Réti", moves: ["Nf3"] },
];

// ------------------------------------------------------------------ Lichess opening data

/** French names of the common families (the rest of the name is translated word by word) */
const FAMILY_FR: Record<string, string> = {
  "Sicilian Defense": "Défense sicilienne",
  "French Defense": "Défense française",
  "Caro-Kann Defense": "Défense Caro-Kann",
  "Ruy Lopez": "Partie espagnole",
  "Italian Game": "Partie italienne",
  "Scotch Game": "Partie écossaise",
  "Queen's Gambit Declined": "Gambit dame refusé",
  "Queen's Gambit Accepted": "Gambit dame accepté",
  "Queen's Gambit": "Gambit dame",
  "King's Gambit Accepted": "Gambit du roi accepté",
  "King's Gambit Declined": "Gambit du roi refusé",
  "King's Gambit": "Gambit du roi",
  "Slav Defense": "Défense slave",
  "Semi-Slav Defense": "Défense semi-slave",
  "King's Indian Defense": "Défense est-indienne",
  "Nimzo-Indian Defense": "Défense nimzo-indienne",
  "Queen's Indian Defense": "Défense ouest-indienne",
  "Bogo-Indian Defense": "Défense bogo-indienne",
  "Old Indian Defense": "Ancienne défense indienne",
  "Indian Defense": "Défense indienne",
  "Grünfeld Defense": "Défense Grünfeld",
  "English Opening": "Ouverture anglaise",
  "Pirc Defense": "Défense Pirc",
  "Modern Defense": "Défense moderne",
  "Scandinavian Defense": "Défense scandinave",
  "Alekhine Defense": "Défense Alekhine",
  "Petrov's Defense": "Défense Petrov",
  "Russian Game": "Défense russe (Petrov)",
  "Philidor Defense": "Défense Philidor",
  "Vienna Game": "Partie viennoise",
  "Four Knights Game": "Partie des quatre cavaliers",
  "Three Knights Opening": "Partie des trois cavaliers",
  "Two Knights Defense": "Défense des deux cavaliers",
  "Dutch Defense": "Défense hollandaise",
  "Benoni Defense": "Défense Benoni",
  "Benko Gambit": "Gambit Benko",
  "London System": "Système de Londres",
  "Catalan Opening": "Ouverture catalane",
  "Réti Opening": "Ouverture Réti",
  "Bishop's Opening": "Partie du fou",
  "Center Game": "Partie du centre",
  "Danish Gambit": "Gambit danois",
  "Evans Gambit": "Gambit Evans",
  "Owen Defense": "Défense Owen",
  "Nimzowitsch Defense": "Défense Nimzowitsch",
  "Bird Opening": "Ouverture Bird",
  "Polish Opening": "Ouverture polonaise",
  "Grob Opening": "Ouverture Grob",
  "King's Pawn Game": "Partie du pion roi",
  "Queen's Pawn Game": "Partie du pion dame",
  "Englund Gambit": "Gambit Englund",
  "Trompowsky Attack": "Attaque Trompowsky",
  "Elephant Gambit": "Gambit de l'éléphant",
  "Latvian Gambit": "Gambit letton",
  "Ponziani Opening": "Ouverture Ponziani",
  "King's Indian Attack": "Attaque est-indienne",
  "Budapest Defense": "Gambit de Budapest",
  "Tarrasch Defense": "Défense Tarrasch",
  "Chigorin Defense": "Défense Tchigorine",
  "Albin Countergambit": "Contre-gambit Albin",
  "Colle System": "Système Colle",
  "Torre Attack": "Attaque Torre",
  "Stonewall Attack": "Attaque Stonewall",
  "Blackmar-Diemer Gambit": "Gambit Blackmar-Diemer",
  "Hippopotamus Defense": "Défense hippopotame",
  "Rat Defense": "Défense du rat",
  "St. George Defense": "Défense Saint-Georges",
  "Zukertort Opening": "Ouverture Zukertort",
  "Hungarian Opening": "Ouverture hongroise",
  "Van't Kruijs Opening": "Ouverture Van't Kruijs",
  "Amar Opening": "Ouverture Amar",
  "Rapport-Jobava System": "Système Rapport-Jobava",
  "Portuguese Opening": "Ouverture portugaise",
  "Mieses Opening": "Ouverture Mieses",
};
/** What a part of a name is ("… Variation"), in French, with its gender */
const KINDS_FR: Array<[RegExp, string, "m" | "f"]> = [
  [/^(.*)\bMain Line$/, "ligne principale", "f"],
  [/^(.*)\bCounter-?gambit$/i, "contre-gambit", "m"],
  [/^(.*)\bCounterattack$/, "contre-attaque", "f"],
  [/^(.*)\bVariation$/, "variante", "f"],
  [/^(.*)\bDefense$/, "défense", "f"],
  [/^(.*)\bAttack$/, "attaque", "f"],
  [/^(.*)\bGambit$/, "gambit", "m"],
  [/^(.*)\bSystem$/, "système", "m"],
  [/^(.*)\bOpening$/, "ouverture", "f"],
  [/^(.*)\bGame$/, "partie", "f"],
  [/^(.*)\bFormation$/, "formation", "f"],
  [/^(.*)\bTrap$/, "piège", "m"],
  [/^(.*)\bInvitation$/, "invitation", "f"],
  [/^(.*)\bSacrifice$/, "sacrifice", "m"],
  [/^(.*)\bLine$/, "ligne", "f"],
];
/** Names that are words, not people: masculine and feminine, or one form for both */
const NAMES_FR: Record<string, string | [string, string]> = {
  "Bishop's": "du fou",
  Bishop: "du fou",
  "Knight's": "du cavalier",
  "King's Knight's": "du cavalier roi",
  "King's Knight": "du cavalier roi",
  "King's Bishop": "du fou roi",
  "Queen's Knight": "du cavalier dame",
  "Queen's Pawn": "du pion dame",
  "King's Pawn": "du pion roi",
  "King's Indian": ["est-indien", "est-indienne"],
  "Queen's Indian": ["ouest-indien", "ouest-indienne"],
  "Two Knights": "des deux cavaliers",
  "Three Knights": "des trois cavaliers",
  "Four Knights": "des quatre cavaliers",
  "Three Pawns": "des trois pions",
  "Four Pawns": "des quatre pions",
  "Poisoned Pawn": "du pion empoisonné",
  Wing: "de l'aile",
  Flank: "de l'aile",
  Center: "du centre",
  Kingside: "de l'aile roi",
  Queenside: "de l'aile dame",
  Fianchetto: "du fianchetto",
  "Double Fianchetto": "du double fianchetto",
  "Fishing Pole": "de la canne à pêche",
  "Berlin Wall": "du mur de Berlin",
  Dragon: "du dragon",
  Exchange: "d'échange",
  Advance: "d'avance",
  "Modern Exchange": "d'échange moderne",
  Classical: "classique",
  Modern: "moderne",
  Symmetrical: "symétrique",
  Orthodox: "orthodoxe",
  Quiet: "calme",
  Accelerated: ["accéléré", "accélérée"],
  "Accelerated Dragon": "du dragon accéléré",
  Closed: ["fermé", "fermée"],
  Open: ["ouvert", "ouverte"],
  Normal: ["normal", "normale"],
  Old: ["ancien", "ancienne"],
  Traditional: ["traditionnel", "traditionnelle"],
  Positional: ["positionnel", "positionnelle"],
  Central: ["central", "centrale"],
  Long: ["long", "longue"],
  English: ["anglais", "anglaise"],
  French: ["français", "française"],
  Spanish: ["espagnol", "espagnole"],
  Italian: ["italien", "italienne"],
  Russian: ["russe", "russe"],
  Scotch: ["écossais", "écossaise"],
  Vienna: ["viennois", "viennoise"],
  Dutch: ["hollandais", "hollandaise"],
  Sicilian: ["sicilien", "sicilienne"],
  Portuguese: ["portugais", "portugaise"],
  Polish: ["polonais", "polonaise"],
  Hungarian: ["hongrois", "hongroise"],
  Swedish: ["suédois", "suédoise"],
  Yugoslav: "yougoslave",
  Czech: "tchèque",
  Baltic: "balte",
  Chigorin: "Tchigorine",
  Lion: "du lion",
  Scandinavian: "scandinave",
  Mexican: ["mexicain", "mexicaine"],
  Declined: ["refusé", "refusée"],
  "Fully Accepted": ["accepté", "acceptée"],
  "Semi-Classical": ["semi-classique", "semi-classique"],
  Endgame: "de la finale",
};
const STATES_FR: Record<string, [string, string]> = { Accepted: ["accepté", "acceptée"], Declined: ["refusé", "refusée"], Deferred: ["différé", "différée"], Reversed: ["inversé", "inversée"] };

/** One part of a name after the family: "Bishop's Gambit" → "gambit du fou" */
function partFr(part: string): string {
  let name = part.trim();
  let state = "";
  const move = /^(.*?),? with (.*)$/.exec(name);
  if (move?.[1]) return `${partFr(move[1])} avec ${move[2]}`;
  if (name.startsWith("with ")) return `avec ${partFr(name.slice(5))}`;
  const last = /^(.+) (Accepted|Declined|Deferred|Reversed)$/.exec(name);
  if (last) [, name = "", state = ""] = last;
  let kind = "";
  let gender: "m" | "f" = "f";
  for (const [re, fr, g] of KINDS_FR) {
    const m = re.exec(name);
    if (!m) continue;
    [kind, gender, name] = [fr, g, m[1]!.trim()];
    break;
  }
  const form = (v: string | [string, string]) => (typeof v === "string" ? v : v[gender === "m" ? 0 : 1]);
  const known = NAMES_FR[name];
  // A name known only with its kind: "Bishop's" alone means nothing
  const said = known && (kind || typeof known !== "string") ? form(known) : name.replace(/\bChigorin\b/g, "Tchigorine").replace(/'s$/, "");
  return [kind, said, state && STATES_FR[state]![gender === "m" ? 0 : 1]].filter(Boolean).join(" ");
}

/** "Sicilian Defense: Najdorf Variation" → "Défense sicilienne : variante Najdorf" */
export function openingNameFr(name: string): string {
  const [family = name, ...rest] = name.split(": ");
  // "Queen's Indian Defense, with e3": the moves come after the family
  const [base = family, ...more] = family.split(", ");
  const own = (f: string) => FAMILY_FR[f] ?? partFr(f).replace(/^./, (c) => c.toUpperCase());
  const last = / (Accepted|Declined|Deferred|Reversed)$/.exec(base);
  const root = last && !FAMILY_FR[base] ? base.slice(0, last.index) : base;
  const head = root !== base && FAMILY_FR[root] ? `${FAMILY_FR[root]} ${STATES_FR[last![1]!]![/^(Défense|Partie|Ouverture|Attaque)/.test(FAMILY_FR[root]!) ? 1 : 0]}` : own(base);
  const tail = [...more, ...rest.join(", ").split(", ")].filter(Boolean).map(partFr).join(", ");
  return tail ? `${head} : ${tail}` : head;
}

let lichessIndex: { byMoves: Map<string, { eco: string; name: string }>; prefixes: Set<string> } | null = null;
/** Built on first use: the lines by their moves, and every move sequence that is still theory */
const lichess = () => {
  if (lichessIndex) return lichessIndex;
  const byMoves = new Map<string, { eco: string; name: string }>();
  const prefixes = new Set<string>();
  for (const [eco, name, moves] of LICHESS_OPENINGS) {
    if (!byMoves.has(moves)) byMoves.set(moves, { eco, name });
    const list = moves.split(" ");
    for (let k = 1; k <= list.length; k++) prefixes.add(list.slice(0, k).join(" "));
  }
  for (const e of ECO_OPENINGS) for (let k = 1; k <= e.moves.length; k++) prefixes.add(e.moves.slice(0, k).join(" "));
  lichessIndex = { byMoves, prefixes };
  return lichessIndex;
};

/** How many of the first moves follow a known opening line (theory), move by move. */
export function bookLength(movesSan: string[]): number {
  const { prefixes } = lichess();
  let n = 0;
  while (n < movesSan.length && prefixes.has(movesSan.slice(0, n + 1).join(" "))) n++;
  return n;
}

export function detectOpening(movesSan: string[]): { eco: string; name: string } | null {
  if (movesSan.length === 0) return null;
  let best: OpeningEntry | null = null;
  for (const entry of ECO_OPENINGS) {
    if (entry.moves.length === 0 || entry.moves.length > movesSan.length) continue;
    let match = true;
    for (let i = 0; i < entry.moves.length; i++) {
      if (movesSan[i] !== entry.moves[i]) {
        match = false;
        break;
      }
    }
    if (match && (!best || entry.moves.length > best.moves.length)) {
      best = entry;
    }
  }
  // The Lichess data set knows far more lines: its name wins when it goes deeper
  const { byMoves } = lichess();
  for (let k = Math.min(movesSan.length, 40); k > (best?.moves.length ?? 0); k--) {
    const hit = byMoves.get(movesSan.slice(0, k).join(" "));
    if (hit) return { eco: hit.eco, name: openingNameFr(hit.name) };
  }
  return best ? { eco: best.eco, name: best.name } : null;
}

/**
 * Playstyle-specific opening repertoire (keyed by space-joined SAN history).
 */
const STYLE_BOOK: Record<string, Partial<Record<BotPlaystyle, string[]>>> = {
  "": {
    aggressive: ["e4"],
    tricky: ["e4", "d4"],
    defensive: ["d4", "Nf3"],
    positional: ["d4", "c4"],
    grinder: ["d4", "Nf3"],
    chaotic: ["e4", "f4"],
    human_balanced: ["e4", "d4"],
  },
  e4: {
    aggressive: ["c5", "e5"],
    tricky: ["e5", "d5"],
    defensive: ["c6", "e6"],
    positional: ["e5", "c5"],
    grinder: ["c6", "e5"],
    chaotic: ["d5", "g6"],
    human_balanced: ["e5", "c5", "c6"],
  },
  d4: {
    aggressive: ["Nf6", "f5"],
    tricky: ["e5", "d5"],
    defensive: ["d5", "Nf6"],
    positional: ["Nf6", "d5"],
    grinder: ["d5", "e6"],
    chaotic: ["e5", "c5"],
    human_balanced: ["d5", "Nf6"],
  },
  "e4 e5": {
    aggressive: ["Nf3", "f4", "Nc3"],
    tricky: ["f4", "d4", "Nf3"],
    defensive: ["Nf3"],
    positional: ["Nf3"],
    grinder: ["Nf3"],
    chaotic: ["f4", "d4"],
  },
  "e4 e5 Nf3": {
    aggressive: ["Nc6"],
    tricky: ["Nf6", "f5"],
    defensive: ["Nc6", "Nf6"],
    positional: ["Nc6"],
    grinder: ["Nf6"],
  },
  "e4 e5 Nf3 Nc6": {
    aggressive: ["Bc4", "d4"],
    tricky: ["Bc4"],
    defensive: ["Bb5", "Nc3"],
    positional: ["Bb5"],
    grinder: ["Bb5"],
  },
  "e4 e5 Nf3 Nc6 Bc4 Bc5": {
    aggressive: ["c3", "d4"],
    tricky: ["b4"],
    defensive: ["d3"],
    positional: ["c3"],
  },
  "e4 e5 Nf3 Nf6 Nxe5": {
    tricky: ["Nc6"],
    chaotic: ["Nc6"],
  },
  "d4 d5": {
    aggressive: ["c4"],
    tricky: ["c4", "Bf4"],
    defensive: ["Bf4", "Nf3"],
    positional: ["c4"],
    grinder: ["Bf4", "c4"],
  },
  "d4 d5 c4": {
    aggressive: ["dxc4", "c6"],
    tricky: ["e5"],
    defensive: ["c6", "e6"],
    positional: ["e6", "c6"],
    grinder: ["c6"],
  },
};

export function pickStyleBookSan(movesSan: string[], playstyle: BotPlaystyle): string | null {
  if (movesSan.length > 8) return null;
  const key = movesSan.join(" ");
  const entry = STYLE_BOOK[key];
  if (!entry) return null;
  const choices = entry[playstyle] ?? entry.human_balanced;
  if (!choices || choices.length === 0) return null;
  const idx = Math.floor(Math.random() * choices.length);
  return choices[idx] ?? null;
}
