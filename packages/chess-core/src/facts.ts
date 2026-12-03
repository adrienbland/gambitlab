import { attacks } from "chessops/attacks";
import { Chess } from "chessops/chess";
import { parseFen } from "chessops/fen";
import type { Color, Role, Square } from "chessops/types";
import { makeSquare, opposite, parseSquare } from "chessops/util";

const VALUE: Record<Role, number> = { pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 100 };
const NAME: Record<Role, string> = {
  pawn: "pion",
  knight: "cavalier",
  bishop: "fou",
  rook: "tour",
  queen: "dame",
  king: "roi",
};

function load(fen: string): Chess | null {
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  return pos.isErr ? null : pos.value;
}

function attackersOf(pos: Chess, target: Square, by: Color): Square[] {
  return [...pos.board[by]].filter((sq) =>
    attacks(pos.board.get(sq)!, sq, pos.board.occupied).has(target),
  );
}

/**
 * Verified facts about a position, computed (never guessed), so the LLM only has to phrase them.
 */
export function positionFacts(fen: string, player: Color): string[] {
  const pos = load(fen);
  if (!pos) return [];
  const facts: string[] = [];
  const foe = opposite(player);
  const label = (sq: Square) => `${NAME[pos.board.get(sq)!.role]} ${makeSquare(sq)}`;
  const whose = (c: Color) => (c === player ? "du joueur" : "adverse");

  if (pos.isCheck()) {
    facts.push(`Le roi ${whose(pos.turn)} est en échec.`);
  }

  const material = (c: Color) =>
    [...pos.board[c]].reduce((sum, sq) => {
      const role = pos.board.get(sq)!.role;
      return role === "king" ? sum : sum + VALUE[role];
    }, 0);
  const diff = material(player) - material(foe);
  facts.push(
    diff === 0
      ? "Matériel égal."
      : `Le joueur a ${Math.abs(diff)} point(s) de matériel ${diff > 0 ? "de plus" : "de moins"}.`,
  );

  for (const owner of [player, foe]) {
    const enemy = opposite(owner);
    for (const sq of pos.board[owner]) {
      const role = pos.board.get(sq)!.role;
      if (role === "king") continue;
      const hitters = attackersOf(pos, sq, enemy);
      if (hitters.length === 0) continue;
      const cheapest = Math.min(...hitters.map((h) => VALUE[pos.board.get(h)!.role]));
      const defended = attackersOf(pos, sq, owner).length > 0;
      const by = hitters.map(label).join(" et ");
      if (!defended) facts.push(`Pièce ${whose(owner)} attaquée et non défendue : ${label(sq)} (par ${by}).`);
      else if (cheapest < VALUE[role]) {
        facts.push(`Pièce ${whose(owner)} attaquée par une pièce moins chère : ${label(sq)} (par ${by}).`);
      }
    }
    for (const sq of pos.board[owner]) {
      const piece = pos.board.get(sq)!;
      const targets = [...attacks(piece, sq, pos.board.occupied).intersect(pos.board[enemy])].filter((t) => {
        const role = pos.board.get(t)!.role;
        return VALUE[role] > VALUE[piece.role] || (role !== "pawn" && attackersOf(pos, t, enemy).length === 0);
      });
      if (targets.length >= 2 && piece.role !== "king") {
        facts.push(`Fourchette ${whose(owner)} : ${label(sq)} attaque ${targets.map(label).join(" et ")}.`);
      }
    }
    // Absolute pins: lifting the piece exposes its own king to a slider
    const king = pos.board.kingOf(owner);
    if (king !== undefined) {
      for (const slider of pos.board[enemy]) {
        const piece = pos.board.get(slider)!;
        if (!["bishop", "rook", "queen"].includes(piece.role)) continue;
        if (attacks(piece, slider, pos.board.occupied).has(king)) continue;
        for (const sq of attacks(piece, slider, pos.board.occupied).intersect(pos.board[owner])) {
          if (attacks(piece, slider, pos.board.occupied.without(sq)).has(king)) {
            facts.push(`Pièce ${whose(owner)} clouée sur son roi : ${label(sq)} (par ${label(slider)}).`);
          }
        }
      }
    }
    if (pos.fullmoves <= 14) {
      const rank = owner === "white" ? 0 : 7;
      const asleep = [...pos.board[owner]].filter((sq) => {
        const role = pos.board.get(sq)!.role;
        return (role === "knight" || role === "bishop") && sq >> 3 === rank;
      });
      if (asleep.length > 0) facts.push(`Pièces ${whose(owner)} encore à développer : ${asleep.map(label).join(", ")}.`);
      if (king !== undefined && king === parseSquare(owner === "white" ? "e1" : "e8")) {
        facts.push(`Le roi ${whose(owner)} est encore au centre.`);
      }
    }
  }
  return facts.slice(0, 14);
}

/**
 * Finds piece/square claims in a coach answer that are false. `moves` are the moves the coach was
 * told about (uci, with the position before each), whose squares it may legitimately mention.
 */
export function findCoachErrors(
  text: string,
  fen: string,
  moves: Array<{ fenBefore: string; uci: string }>,
): string[] {
  const pos = load(fen);
  if (!pos) return [];
  const allowed = new Set<string>();
  const ucis = new Set<string>();
  for (const sq of pos.board.occupied) allowed.add(`${NAME[pos.board.get(sq)!.role]} ${makeSquare(sq)}`);
  for (const m of moves) {
    const before = load(m.fenBefore);
    const from = parseSquare(m.uci.slice(0, 2));
    const piece = before && from !== undefined ? before.board.get(from) : undefined;
    if (!piece) continue;
    allowed.add(`${NAME[piece.role]} ${m.uci.slice(0, 2)}`).add(`${NAME[piece.role]} ${m.uci.slice(2, 4)}`);
    ucis.add(m.uci.slice(0, 4));
  }
  const errors: string[] = [];
  const lower = text.toLowerCase();
  for (const m of lower.matchAll(
    /\b(roi|dame|tour|fou|cavalier|pion)s?\s+(?:(?:blanc|noir)(?:he|s|hes|es|e)?\s+)?(?:(?:en|de|sur|à|vers|depuis)\s+)?([a-h][1-8])\b/g,
  )) {
    const claim = `${m[1]} ${m[2]}`;
    if (!allowed.has(claim)) errors.push(claim);
  }
  for (const m of lower.matchAll(/\b([a-h][1-8])\s?[-–]\s?([a-h][1-8])\b/g)) {
    if (!ucis.has(`${m[1]}${m[2]}`)) errors.push(m[0]);
  }
  return [...new Set(errors)];
}
