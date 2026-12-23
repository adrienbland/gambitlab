import { attacks, pawnAttacks } from "chessops/attacks";
import { parseFen } from "chessops/fen";
import { SquareSet } from "chessops/squareSet";
import type { Color, Square } from "chessops/types";
import { makeSquare, squareFile, squareRank } from "chessops/util";

export interface PremoveDests {
  /** Every square a premove is accepted on */
  dests: Map<string, string[]>;
  /** Those that need the opponent's move to become possible: behind a piece, on one of ours, an empty diagonal for a pawn */
  unlikely: Map<string, Set<string>>;
}

/**
 * Squares a piece may be premoved to, while it is the other side's turn. Everything the piece can
 * reach by the way it moves is accepted, whatever stands there now: the opponent's move may open
 * the line, or take the piece of ours we want to recapture on. Whether the move is legal is only
 * known, and checked, once the opponent has played. `unlikely` lets the board show those squares
 * more quietly than the ones already within reach.
 */
export function premoveDests(fen: string, color: Color): PremoveDests {
  const out: PremoveDests = { dests: new Map(), unlikely: new Map() };
  const setup = parseFen(fen);
  if (setup.isErr) return out;
  const { board, castlingRights } = setup.value;
  const { occupied } = board;
  const own = board[color];
  const enemy = board[color === "white" ? "black" : "white"];
  for (const sq of own) {
    const piece = board.get(sq)!;
    const all = new Set<Square>();
    const now = new Set<Square>();
    if (piece.role === "pawn") {
      const dir = color === "white" ? 8 : -8;
      const one = sq + dir;
      if (one >= 0 && one < 64) {
        all.add(one);
        if (!occupied.has(one)) now.add(one);
        if (squareRank(sq) === (color === "white" ? 1 : 6)) {
          all.add(one + dir);
          if (!occupied.has(one) && !occupied.has(one + dir)) now.add(one + dir);
        }
      }
      for (const t of pawnAttacks(color, sq)) {
        all.add(t);
        if (enemy.has(t)) now.add(t);
      }
    } else {
      for (const t of attacks(piece, sq, SquareSet.empty())) all.add(t);
      for (const t of attacks(piece, sq, occupied)) if (!own.has(t)) now.add(t);
      if (piece.role === "king" && sq === (color === "white" ? 4 : 60)) {
        // Castling: the king's two squares
        for (const rook of castlingRights) {
          const r = board.get(rook);
          if (r?.color !== color || r.role !== "rook" || squareRank(rook) !== squareRank(sq)) continue;
          const to = squareFile(rook) > squareFile(sq) ? sq + 2 : sq - 2;
          all.add(to);
          now.add(to);
        }
      }
    }
    if (!all.size) continue;
    out.dests.set(makeSquare(sq), [...all].map(makeSquare));
    out.unlikely.set(makeSquare(sq), new Set([...all].filter((t) => !now.has(t)).map(makeSquare)));
  }
  return out;
}
