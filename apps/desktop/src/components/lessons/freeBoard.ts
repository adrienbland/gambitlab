/**
 * Moves for the "free" lesson steps (collect the stars): the same side plays every move, so the
 * rules are handled here instead of by a game tree. The position keeps both kings (the board
 * needs a legal FEN) and stays legal after every move: no move may attack either king, and only
 * target pieces may be taken.
 */
export type FreeColor = "white" | "black";
export type FreeRole = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";
export interface FreePiece {
  color: FreeColor;
  role: FreeRole;
}
export type FreeBoard = Map<string, FreePiece>;

const ROLE_OF: Record<string, FreeRole> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const LETTER: Record<FreeRole, string> = { pawn: "p", knight: "n", bishop: "b", rook: "r", queen: "q", king: "k" };

const sq = (f: number, r: number) => (f >= 0 && f < 8 && r >= 0 && r < 8 ? `${"abcdefgh"[f]}${r + 1}` : null);
const fileOf = (s: string) => s.charCodeAt(0) - 97;
const rankOf = (s: string) => Number(s[1]) - 1;

export function parseBoard(fen: string): FreeBoard {
  const board: FreeBoard = new Map();
  const rows = (fen.split(" ")[0] ?? "").split("/");
  rows.forEach((row, i) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) f += Number(ch);
      else {
        const s = sq(f, 7 - i);
        const role = ROLE_OF[ch.toLowerCase()];
        if (s && role) board.set(s, { color: ch === ch.toLowerCase() ? "black" : "white", role });
        f++;
      }
    }
  });
  return board;
}

export function boardFen(board: FreeBoard, turn: FreeColor): string {
  const rows: string[] = [];
  for (let r = 7; r >= 0; r--) {
    let row = "";
    let empty = 0;
    for (let f = 0; f < 8; f++) {
      const p = board.get(sq(f, r)!);
      if (!p) {
        empty++;
        continue;
      }
      if (empty) row += empty;
      empty = 0;
      const l = LETTER[p.role];
      row += p.color === "white" ? l.toUpperCase() : l;
    }
    rows.push(row + (empty ? empty : ""));
  }
  return `${rows.join("/")} ${turn === "white" ? "w" : "b"} - - 0 1`;
}

const LINES: Record<string, Array<[number, number]>> = {
  rook: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  bishop: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
};
LINES.queen = [...LINES.rook!, ...LINES.bishop!];
const JUMPS: Record<string, Array<[number, number]>> = {
  knight: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]],
  king: [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]],
};

/** Squares a piece attacks (pawns: their two diagonals), sliders stopping at the first piece. */
export function attacksFrom(board: FreeBoard, from: string): string[] {
  const p = board.get(from);
  if (!p) return [];
  const f0 = fileOf(from);
  const r0 = rankOf(from);
  const out: string[] = [];
  if (p.role === "pawn") {
    const dir = p.color === "white" ? 1 : -1;
    for (const df of [-1, 1]) {
      const s = sq(f0 + df, r0 + dir);
      if (s) out.push(s);
    }
    return out;
  }
  for (const [df, dr] of JUMPS[p.role] ?? []) {
    const s = sq(f0 + df, r0 + dr);
    if (s) out.push(s);
  }
  for (const [df, dr] of LINES[p.role] ?? []) {
    for (let k = 1; ; k++) {
      const s = sq(f0 + df * k, r0 + dr * k);
      if (!s) break;
      out.push(s);
      if (board.has(s)) break;
    }
  }
  return out;
}

function kingAttacked(board: FreeBoard, color: FreeColor): boolean {
  const king = [...board].find(([, p]) => p.role === "king" && p.color === color)?.[0];
  if (!king) return false;
  for (const [s, p] of board) if (p.color !== color && attacksFrom(board, s).includes(king)) return true;
  return false;
}

export function applyFree(board: FreeBoard, uci: string): FreeBoard {
  const from = uci.slice(0, 2);
  const to = uci.slice(2, 4);
  const next = new Map(board);
  const p = next.get(from);
  if (!p) return next;
  next.delete(from);
  const promo = ROLE_OF[uci[4] ?? ""];
  const last = p.color === "white" ? 7 : 0;
  next.set(to, p.role === "pawn" && rankOf(to) === last ? { color: p.color, role: promo ?? "queen" } : p);
  return next;
}

/**
 * Legal destinations for `color`'s pieces of the given roles (all but the king by default).
 * Enemy pieces block, unless they stand on a target: those may be taken.
 */
export function freeDests(board: FreeBoard, color: FreeColor, targets: ReadonlySet<string>, roles?: readonly FreeRole[]): Map<string, string[]> {
  const dests = new Map<string, string[]>();
  for (const [from, p] of board) {
    if (p.color !== color) continue;
    if (roles ? !roles.includes(p.role) : p.role === "king") continue;
    const cands: string[] = [];
    if (p.role === "pawn") {
      const dir = color === "white" ? 1 : -1;
      const f0 = fileOf(from);
      const r0 = rankOf(from);
      const one = sq(f0, r0 + dir);
      if (one && !board.has(one)) {
        cands.push(one);
        const two = sq(f0, r0 + 2 * dir);
        if (r0 === (color === "white" ? 1 : 6) && two && !board.has(two)) cands.push(two);
      }
      for (const s of attacksFrom(board, from)) if (board.get(s)?.color !== color && board.has(s)) cands.push(s);
    } else cands.push(...attacksFrom(board, from));
    const ok = cands.filter((to) => {
      const there = board.get(to);
      if (there && (there.color === color || there.role === "king" || !targets.has(to))) return false;
      const after = applyFree(board, `${from}${to}`);
      return !kingAttacked(after, "white") && !kingAttacked(after, "black");
    });
    if (ok.length) dests.set(from, ok);
  }
  return dests;
}
