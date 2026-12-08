import { attacks } from "chessops/attacks";
import { Chess } from "chessops/chess";
import { parseFen } from "chessops/fen";
import type { Color, Role, Square } from "chessops/types";
import { opposite, parseUci } from "chessops/util";

/**
 * What a mistake was about, guessed from the position (computed, never from an LLM): the
 * targeted exercises of the review train the matching Lichess puzzle theme.
 */
export type ErrorMotif =
  | "missedMate" // the best move mated, or started a forced mate
  | "missedFork" // the best move attacked two pieces at once
  | "missedCapture" // the best move took a piece left without enough defence
  | "hungPiece" // the move played left a piece to be taken for free
  | "allowedMate" // the move played let the opponent mate
  | "promotion" // the best move pushed a pawn to promote
  | "endgame" // a slip in an endgame
  | "opening" // a slip in the first moves
  | "other";

/** The Lichess puzzle theme that trains each motif */
export const MOTIF_THEME: Record<ErrorMotif, string> = {
  missedMate: "mate",
  missedFork: "fork",
  missedCapture: "hangingPiece",
  hungPiece: "defensiveMove",
  allowedMate: "defensiveMove",
  promotion: "advancedPawn",
  endgame: "endgame",
  opening: "opening",
  other: "middlegame",
};

/** French label of each motif, for "Tes erreurs viennent surtout de..." */
export const MOTIF_LABEL: Record<ErrorMotif, string> = {
  missedMate: "Mats ratés",
  missedFork: "Fourchettes ratées",
  missedCapture: "Pièces gratuites pas prises",
  hungPiece: "Pièces laissées en prise",
  allowedMate: "Mats laissés à l'adversaire",
  promotion: "Promotions ratées",
  endgame: "Erreurs de finale",
  opening: "Erreurs d'ouverture",
  other: "Erreurs de milieu de partie",
};

const VALUE: Record<Role, number> = { pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 100 };

function load(fen: string): Chess | null {
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  return pos.isErr ? null : pos.value;
}

function play(pos: Chess, uci: string): Chess | null {
  const m = parseUci(uci);
  if (!m || !pos.isLegal(m)) return null;
  const next = pos.clone();
  next.play(m);
  return next;
}

const attackersOf = (pos: Chess, target: Square, by: Color): Square[] =>
  [...pos.board[by]].filter((sq) => attacks(pos.board.get(sq)!, sq, pos.board.occupied).has(target));

/** A piece of `owner` that the other side can take and come out ahead */
function looseValue(pos: Chess, sq: Square, owner: Color): number {
  const piece = pos.board.get(sq);
  if (!piece || piece.role === "king") return 0;
  const foes = attackersOf(pos, sq, opposite(owner));
  if (foes.length === 0) return 0;
  const friends = attackersOf(pos, sq, owner);
  const cheapest = Math.min(...foes.map((f) => VALUE[pos.board.get(f)!.role]));
  if (friends.length === 0) return VALUE[piece.role];
  return cheapest < VALUE[piece.role] ? VALUE[piece.role] - cheapest : 0;
}

/** Does any reply of the side to move mate at once? */
function hasMateInOne(pos: Chess): boolean {
  for (const [from, dests] of pos.allDests()) {
    for (const to of dests) {
      const next = pos.clone();
      const role = pos.board.get(from)?.role;
      const promo = role === "pawn" && (to >> 3 === 7 || to >> 3 === 0) ? ("queen" as const) : undefined;
      next.play({ from, to, promotion: promo });
      if (next.isCheckmate()) return true;
    }
  }
  return false;
}

/**
 * Why `played` was a mistake in `fenBefore`, knowing Stockfish's `best`. The order matters: the
 * most concrete reason wins. `mateSoon` tells that the engine saw a forced mate for the mover.
 */
export function errorMotif(fenBefore: string, best: string, played?: string, mateSoon = false): ErrorMotif {
  const pos = load(fenBefore);
  if (!pos) return "other";
  const me = pos.turn;
  const foe = opposite(me);
  const afterBest = play(pos, best);
  const afterPlayed = played ? play(pos, played) : null;

  if (afterBest?.isCheckmate() || mateSoon) return "missedMate";
  if (afterPlayed && hasMateInOne(afterPlayed)) return "allowedMate";

  if (afterBest) {
    const m = parseUci(best);
    if (m && "from" in m) {
      const mover = pos.board.get(m.from);
      const taken = pos.board.get(m.to);
      if (mover?.role === "pawn" && (m.promotion || m.to >> 3 === (me === "white" ? 6 : 1))) return "promotion";
      // Two targets at once from the square the piece lands on (the king counts as a target)
      const landed = afterBest.board.get(m.to);
      if (landed) {
        const hits = [...attacks(landed, m.to, afterBest.board.occupied).intersect(afterBest.board[foe])].filter((sq) => {
          const t = afterBest.board.get(sq)!;
          return t.role === "king" || VALUE[t.role] > VALUE[landed.role] || looseValue(afterBest, sq, foe) > 0;
        });
        if (hits.length >= 2 && looseValue(afterBest, m.to, me) === 0) return "missedFork";
      }
      if (taken && looseValue(pos, m.to, foe) >= 2) return "missedCapture";
    }
  }

  if (afterPlayed) {
    const worst = Math.max(0, ...[...afterPlayed.board[me]].map((sq) => looseValue(afterPlayed, sq, me)));
    const before = Math.max(0, ...[...pos.board[me]].map((sq) => looseValue(pos, sq, me)));
    if (worst >= 3 && worst > before) return "hungPiece";
  }

  const pieces = [...pos.board.occupied].filter((sq) => {
    const r = pos.board.get(sq)!.role;
    return r !== "pawn" && r !== "king";
  }).length;
  if (pieces <= 4) return "endgame";
  if (pos.fullmoves <= 10) return "opening";
  return "other";
}

export interface WeakSpot {
  motif: ErrorMotif;
  count: number;
  theme: string;
  label: string;
}

/** The player's most frequent motifs, most frequent first ("other" last) */
export function weakSpots(motifs: ErrorMotif[], max = 3): WeakSpot[] {
  const count = new Map<ErrorMotif, number>();
  for (const m of motifs) count.set(m, (count.get(m) ?? 0) + 1);
  return [...count.entries()]
    .sort((a, b) => (a[0] === "other" ? 1 : 0) - (b[0] === "other" ? 1 : 0) || b[1] - a[1])
    .slice(0, max)
    .map(([motif, n]) => ({ motif, count: n, theme: MOTIF_THEME[motif], label: MOTIF_LABEL[motif] }));
}
