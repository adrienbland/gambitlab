import { Chess } from "chessops/chess";
import { INITIAL_FEN, makeFen, parseFen } from "chessops/fen";
import { makeSan } from "chessops/san";
import { makeUci, parseUci, squareRank } from "chessops/util";
import { GameTree } from "./index.js";

/** Openings a player can teach a bot by hand, in SAN; the bot's side is the one that chooses the line. */
export interface RepertoireLine {
  id: string;
  side: "white" | "black";
  name: string;
  /** In one word, for whoever does not know it */
  mood: string;
  lines: string[];
}

export const REPERTOIRE: RepertoireLine[] = [
  { id: "italian", side: "white", name: "Partie italienne", mood: "classique", lines: ["e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3", "e4 e5 Nf3 Nc6 Bc4 Nf6 d3"] },
  { id: "spanish", side: "white", name: "Partie espagnole", mood: "patient", lines: ["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1", "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O"] },
  { id: "scotch", side: "white", name: "Partie écossaise", mood: "ouvert", lines: ["e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6", "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3"] },
  { id: "vienna", side: "white", name: "Partie viennoise", mood: "offensif", lines: ["e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3", "e4 e5 Nc3 Nc6 Bc4"] },
  { id: "kings", side: "white", name: "Gambit du roi", mood: "romantique", lines: ["e4 e5 f4 exf4 Nf3 g5 h4", "e4 e5 f4 exf4 Nf3 d6 d4", "e4 e5 f4 d5 exd5"] },
  { id: "evans", side: "white", name: "Gambit Evans", mood: "romantique", lines: ["e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4"] },
  { id: "danish", side: "white", name: "Gambit danois", mood: "fou", lines: ["e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2"] },
  { id: "wayward", side: "white", name: "Attaque de la dame", mood: "gonflé", lines: ["e4 e5 Qh5 Nc6 Bc4 g6 Qf3", "e4 c5 Qh5"] },
  { id: "smith", side: "white", name: "Gambit Smith-Morra", mood: "offensif", lines: ["e4 c5 d4 cxd4 c3 dxc3 Nxc3"] },
  { id: "advance", side: "white", name: "Variantes d'avance", mood: "espace", lines: ["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3", "e4 c6 d4 d5 e5 Bf5 Nf3"] },
  { id: "queens", side: "white", name: "Gambit dame", mood: "solide", lines: ["d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3", "d4 d5 c4 dxc4 Nf3 Nf6 e3", "d4 d5 c4 c6 Nf3 Nf6 Nc3"] },
  { id: "london", side: "white", name: "Système de Londres", mood: "tranquille", lines: ["d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2", "d4 Nf6 Bf4 g6 e3 Bg7 Nf3", "d4 e6 Bf4 d5 e3"] },
  { id: "trompowsky", side: "white", name: "Trompowsky", mood: "piquant", lines: ["d4 Nf6 Bg5 Ne4 Bf4", "d4 Nf6 Bg5 e6 e4"] },
  { id: "english", side: "white", name: "Partie anglaise", mood: "positionnel", lines: ["c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2", "c4 c5 Nc3 Nc6 g3", "c4 Nf6 Nc3 e6 e4"] },
  { id: "reti", side: "white", name: "Début Réti", mood: "souple", lines: ["Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3", "Nf3 d5 c4"] },
  { id: "bird", side: "white", name: "Début Bird", mood: "original", lines: ["f4 d5 Nf3 g6 e3 Bg7 Be2", "f4 e5 fxe5 d6 exd6 Bxd6 Nf3"] },
  { id: "grob", side: "white", name: "Attaque Grob", mood: "fou", lines: ["g4 d5 Bg2 Bxg4 c4", "g4 e5 Bg2 d5 h3"] },
  { id: "open", side: "black", name: "Début ouvert (1...e5)", mood: "classique", lines: ["e4 e5 Nf3 Nc6 Bc4 Bc5", "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6", "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6"] },
  { id: "sicilian", side: "black", name: "Sicilienne Najdorf", mood: "offensif", lines: ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6", "e4 c5 Nc3 Nc6"] },
  { id: "dragon", side: "black", name: "Sicilienne Dragon", mood: "tranchant", lines: ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7"] },
  { id: "french", side: "black", name: "Défense française", mood: "solide", lines: ["e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7", "e4 e6 d4 d5 e5 c5 c3 Nc6", "e4 e6 d4 d5 exd5 exd5"] },
  { id: "caro", side: "black", name: "Caro-Kann", mood: "muraille", lines: ["e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6", "e4 c6 d4 d5 e5 Bf5", "e4 c6 d4 d5 exd5 cxd5"] },
  { id: "scandinavian", side: "black", name: "Scandinave", mood: "direct", lines: ["e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5"] },
  { id: "pirc", side: "black", name: "Pirc et Moderne", mood: "contre-attaque", lines: ["e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7", "e4 g6 d4 Bg7 Nc3 d6"] },
  { id: "alekhine", side: "black", name: "Défense Alekhine", mood: "provocateur", lines: ["e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4"] },
  { id: "stafford", side: "black", name: "Gambit Stafford", mood: "piégeur", lines: ["e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5"] },
  { id: "englund", side: "black", name: "Gambit Englund", mood: "piégeur", lines: ["d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4"] },
  { id: "qgd", side: "black", name: "Gambit dame refusé", mood: "solide", lines: ["d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O", "d4 d5 Bf4 Nf6 e3 c5"] },
  { id: "slav", side: "black", name: "Défense slave", mood: "muraille", lines: ["d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5"] },
  { id: "kingsindian", side: "black", name: "Est-indienne", mood: "offensif", lines: ["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5"] },
  { id: "nimzo", side: "black", name: "Nimzo-indienne", mood: "positionnel", lines: ["d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5"] },
  { id: "dutch", side: "black", name: "Défense hollandaise", mood: "ambitieux", lines: ["d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O"] },
  { id: "benoni", side: "black", name: "Gambit Benko", mood: "dynamique", lines: ["d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6"] },
];

/** Opening book: by position, how many times each move (UCI) was seen */
export type BotBook = Record<string, Record<string, number>>;
export const bookKey = (fen: string) => fen.split(" ").slice(0, 4).join(" ");

/** Adds the first moves of one side, from a line of SAN moves */
export function addToBook(book: BotBook, sans: string[], side: "white" | "black", weight = 1, plies = 16): void {
  const t = new GameTree(INITIAL_FEN);
  for (const san of sans.slice(0, plies)) {
    const fen = t.current.fen;
    const node = t.playSan(san);
    if (!node?.uci) return;
    if ((fen.split(" ")[1] === "w") !== (side === "white")) continue;
    const at = (book[bookKey(fen)] ??= {});
    at[node.uci] = (at[node.uci] ?? 0) + weight;
  }
}

/** The openings chosen by hand, as a book: they weigh more than what was seen in games */
export function repertoireBook(ids: string[]): BotBook {
  const book: BotBook = {};
  for (const r of REPERTOIRE) if (ids.includes(r.id)) for (const l of r.lines) addToBook(book, l.split(" "), r.side, 20, 40);
  return book;
}

/** A move of the books for this position, by how often it was played, or null */
export function bookMove(books: BotBook[], fen: string, random = Math.random): string | null {
  const all: Record<string, number> = {};
  for (const b of books) for (const [uci, n] of Object.entries(b[bookKey(fen)] ?? {})) all[uci] = (all[uci] ?? 0) + n;
  let roll = random() * Object.values(all).reduce((a, b) => a + b, 0);
  for (const [uci, n] of Object.entries(all)) if ((roll -= n) <= 0) return uci;
  return null;
}

export interface BookNode {
  uci: string;
  san: string;
  fen: string;
  /** Moves from the start, this one included */
  line: string[];
  /** Share of the bot's games that reach it: 0 to 1 */
  share: number;
  children: BookNode[];
}

/**
 * The books as a tree of moves, for one side. A book only knows the bot's own moves; those of the
 * opponent are the ones that lead to a position it knows, weighed by how often it met it.
 */
export function bookTree(books: BotBook[], side: "white" | "black", depth = 10, least = 0.012): BookNode[] {
  const all = new Map<string, Record<string, number>>();
  for (const b of books)
    for (const [key, moves] of Object.entries(b)) {
      const at = all.get(key) ?? {};
      for (const [uci, n] of Object.entries(moves)) at[uci] = (at[uci] ?? 0) + n;
      all.set(key, at);
    }
  const sum = (m: Record<string, number>) => Object.values(m).reduce((a, b) => a + b, 0);
  const grow = (pos: Chess, share: number, line: string[]): BookNode[] => {
    if (line.length >= depth) return [];
    const next: Array<{ uci: string; san: string; pos: Chess; fen: string; n: number }> = [];
    const add = (uci: string, n?: number) => {
      const move = parseUci(uci);
      if (!move || !pos.isLegal(move)) return;
      const after = pos.clone();
      after.play(move);
      const fen = makeFen(after.toSetup());
      const weight = n ?? sum(all.get(bookKey(fen)) ?? {});
      if (weight > 0) next.push({ uci, san: makeSan(pos, move), pos: after, fen, n: weight });
    };
    if (pos.turn === side) for (const [uci, n] of Object.entries(all.get(bookKey(makeFen(pos.toSetup()))) ?? {})) add(uci, n);
    else
      for (const [from, dests] of pos.allDests())
        for (const to of dests) {
          const promotes = pos.board.get(from)?.role === "pawn" && (squareRank(to) === 0 || squareRank(to) === 7);
          add(makeUci({ from, to, ...(promotes ? { promotion: "queen" as const } : {}) }));
        }
    const total = next.reduce((a, x) => a + x.n, 0);
    return next
      .map((x) => ({ x, share: (share * x.n) / total }))
      .filter((c) => c.share >= least)
      .sort((a, b) => b.share - a.share)
      .map(({ x, share: s }) => {
        const path = [...line, x.san];
        return { uci: x.uci, san: x.san, fen: x.fen, line: path, share: s, children: grow(x.pos, s, path) };
      });
  };
  return grow(Chess.fromSetup(parseFen(INITIAL_FEN).unwrap()).unwrap(), 1, []);
}
