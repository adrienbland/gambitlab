import { attacks, pawnAttacks } from "chessops/attacks";
import { parseFen } from "chessops/fen";
import type { Color, Square } from "chessops/types";
import { makeSquare, squareFile, squareRank } from "chessops/util";

/**
 * Squares a piece may be premoved to, while it is the other side's turn. Sliders stop at the
 * first piece in their way (an enemy there may be taken), instead of the whole line drawn
 * through every piece. Squares held by our own pieces are never offered (Adrien found the ring
 * on them confusing). Pawns: one step onto an empty square, two from their first rank if both are, and a
 * diagonal only where an enemy piece stands: an empty one would almost never be possible. The king: around it and castling while it still has the right.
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
      // Straight ahead only onto empty squares (a pawn never takes forward)
      if (one >= 0 && one < 64 && !occupied.has(one)) {
        to.push(one);
        const start = color === "white" ? 1 : 6;
        if (squareRank(sq) === start && !occupied.has(one + dir)) to.push(one + dir);
      }
      for (const t of pawnAttacks(color, sq)) if (board[color === "white" ? "black" : "white"].has(t)) to.push(t);
    } else {
      for (const t of attacks(piece, sq, occupied)) to.push(t);
      if (piece.role === "king") {
        const home = color === "white" ? 4 : 60;
        if (sq === home) {
          // Castling: the king's two squares
          for (const rook of castlingRights) {
            if (board.get(rook)?.color !== color || board.get(rook)?.role !== "rook") continue;
            if (squareRank(rook) !== squareRank(sq)) continue;
            to.push(squareFile(rook) > squareFile(sq) ? sq + 2 : sq - 2);
          }
        }
      }
    }
    // Never onto our own pieces (castling keeps the king's two squares)
    const own = board[color];
    const ok = [...new Set(to)].filter((t) => !own.has(t));
    if (ok.length) out.set(makeSquare(sq), ok.map(makeSquare));
  }
  return out;
}
