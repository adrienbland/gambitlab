import type { BotPlaystyle } from "@gambitlab/protocol";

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
