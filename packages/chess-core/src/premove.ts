import { attacks, pawnAttacks } from "chessops/attacks";
import { parseFen } from "chessops/fen";
import type { Color, Square } from "chessops/types";
import { makeSquare, squareFile, squareRank } from "chessops/util";

/**
 * Squares a piece may be premoved to, while it is the other side's turn. Sliders stop at the
 * first piece in their way (that square stays possible: it may be a capture, or a recapture on
 * a square where one of our pieces is about to be taken), instead of the whole line drawn
 * through every piece. Pawns: one step, two from their first rank if the way is clear, and both
 * diagonals. The king: around it and castling while it still has the right.
 */
export function premoveDests(fen: string, color: Color): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const setup = parseFen(fen);
  if (setup.isErr) return out;
  const { board, castlingRights } = setup.value;
  const occupied = board.occupied;
  for (const sq of board[color]) {
    const piece = board.get(sq)!;
    const to: Square[] = [];
    if (piece.role === "pawn") {
      const dir = color === "white" ? 8 : -8;
      const one = sq + dir;
      if (one >= 0 && one < 64) {
        to.push(one);
        const start = color === "white" ? 1 : 6;
        if (squareRank(sq) === start && !occupied.has(one)) to.push(one + dir);
      }
      for (const t of pawnAttacks(color, sq)) to.push(t);
    } else {
      for (const t of attacks(piece, sq, occupied)) to.push(t);
      if (piece.role === "king") {
        const home = color === "white" ? 4 : 60;
        if (sq === home) {
          // Castling: the king's two squares and the rook's own square (as on the board)
          for (const rook of castlingRights) {
            if (board.get(rook)?.color !== color || board.get(rook)?.role !== "rook") continue;
            if (squareRank(rook) !== squareRank(sq)) continue;
            to.push(rook, squareFile(rook) > squareFile(sq) ? sq + 2 : sq - 2);
          }
        }
      }
    }
    if (to.length) out.set(makeSquare(sq), [...new Set(to)].map(makeSquare));
  }
  return out;
}
