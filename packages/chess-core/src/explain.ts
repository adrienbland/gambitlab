import { attacks } from "chessops/attacks";
import { Chess } from "chessops/chess";
import { makeFen, parseFen } from "chessops/fen";
import { makeSan } from "chessops/san";
import type { Color, Role, Square } from "chessops/types";
import { makeSquare, opposite, parseUci } from "chessops/util";
import type { MoveClassification, ReviewedPly } from "@gambitlab/protocol";
import { describeMove, evalInWords } from "./review-helpers.js";

/**
 * The comment of each move in the step-by-step review, worked out from the position (never from
 * an LLM): WHY a move is bad, from the opponent's best answer (it takes a piece, forks, mates)
 * and from what the best move did (mate, fork, free piece, promotion); for good moves, what the
 * move does (takes, checks, threatens, develops, castles). The wording changes from move to
 * move, so that the same sentence does not come back every time.
 */

const VALUE: Record<Role, number> = { pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 100 };
const NAME: Record<Role, string> = { pawn: "pion", knight: "cavalier", bishop: "fou", rook: "tour", queen: "dame", king: "roi" };
const FEMININE = new Set<Role>(["rook", "queen"]);
const COLOR_WORD = (role: Role, color: Color) => (FEMININE.has(role) ? (color === "white" ? "blanche" : "noire") : color === "white" ? "blanc" : "noir");
/** "le cavalier noir en c6" */
const piece = (role: Role, color: Color, sq: Square) => `${FEMININE.has(role) ? "la" : "le"} ${NAME[role]} ${COLOR_WORD(role, color)} en ${makeSquare(sq)}`;
/** "la dame" (no colour, when it is obvious) */
const plain = (role: Role) => `${FEMININE.has(role) ? "la" : "le"} ${NAME[role]}`;
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

function load(fen: string): Chess | null {
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  return pos.isErr ? null : pos.value;
}

function after(pos: Chess, uci: string | null | undefined): { pos: Chess; from: Square; to: Square; san: string; role: Role; taken: Role | null } | null {
  if (!uci) return null;
  const m = parseUci(uci);
  if (!m || !("from" in m) || !pos.isLegal(m)) return null;
  const role = pos.board.get(m.from)?.role;
  if (!role) return null;
  const enPassant = role === "pawn" && m.from % 8 !== m.to % 8 && !pos.board.get(m.to);
  const taken = enPassant ? "pawn" : (pos.board.get(m.to)?.role ?? null);
  const san = makeSan(pos, m);
  const next = pos.clone();
  next.play(m);
  return { pos: next, from: m.from, to: m.to, san, role, taken };
}

/** Pieces of `by` that attack `sq` */
function attackersOf(pos: Chess, sq: Square, by: Color): Square[] {
  const out: Square[] = [];
  for (const from of pos.board[by]) {
    const p = pos.board.get(from)!;
    if (attacks(p, from, pos.board.occupied).has(sq)) out.push(from);
  }
  return out;
}

/** What `color` stands to lose on `sq` (0 when it is safe): attacked and not defended, or attacked by something cheaper */
function hanging(pos: Chess, sq: Square, color: Color): number {
  const p = pos.board.get(sq);
  if (!p || p.color !== color || p.role === "king") return 0;
  const foes = attackersOf(pos, sq, opposite(color));
  if (!foes.length) return 0;
  const cheapest = Math.min(...foes.map((f) => VALUE[pos.board.get(f)!.role]));
  const defended = attackersOf(pos, sq, color).length > 0;
  if (!defended) return VALUE[p.role];
  return Math.max(0, VALUE[p.role] - cheapest);
}

/** Targets a piece on `sq` hits: the king, anything worth more, or anything loose */
function targets(pos: Chess, sq: Square): Square[] {
  const p = pos.board.get(sq);
  if (!p) return [];
  const foe = opposite(p.color);
  return [...attacks(p, sq, pos.board.occupied).intersect(pos.board[foe])].filter((t) => {
    const q = pos.board.get(t)!;
    return q.role === "king" || VALUE[q.role] > VALUE[p.role] || hanging(pos, t, foe) > 0;
  });
}

/** Same input, same sentence: varied from move to move but stable for a given move */
function pick<T>(list: T[], seed: number): T {
  return list[Math.abs(seed) % list.length]!;
}
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

export interface ExplainInput {
  fenBefore: string;
  played: string;
  /** Stockfish's move in the position before */
  best: string;
  /** Stockfish's answer for the opponent after the move played (null at the end of the game) */
  reply: string | null;
  classification: MoveClassification;
  isEngineBest: boolean;
  evalBeforeWhiteCp: number | null;
  mateBefore: number | null;
  evalAfterWhiteCp: number;
  mateAfter: number | null;
  ply: number;
}

/** Why the move played was bad: what the opponent can do now */
function punishment(fenBefore: string, played: NonNullable<ReturnType<typeof after>>, reply: string | null, me: Color, mateAfter: number | null): string | null {
  const foe = opposite(me);
  const r = after(played.pos, reply);
  // A mate for the opponent
  if (r?.pos.isCheckmate()) return `Ce coup laisse un mat immédiat : ${lower(describeMove(makeFen(played.pos.toSetup()), reply!))}.`;
  const foeMates = mateAfter !== null && (foe === "white" ? mateAfter > 0 : mateAfter < 0);
  if (foeMates && r) return `L'adversaire a maintenant un mat forcé en ${Math.abs(mateAfter!)}, qui commence par ${frenchSanText(r.san)}.`;
  if (!r) return null;
  // The opponent takes something
  if (r.taken) {
    const lost = r.taken;
    const victimSq = r.to;
    const it = FEMININE.has(played.role) ? "elle" : "il";
    if (victimSq === played.to) {
      return pick(
        [
          `${cap(plain(played.role))} arrive en ${makeSquare(played.to)}, une case où ${it} se fait prendre : ${frenchSanText(r.san)}.`,
          `En ${makeSquare(played.to)}, ${plain(played.role)} n'est pas assez ${FEMININE.has(played.role) ? "protégée" : "protégé"} : l'adversaire répond ${frenchSanText(r.san)}.`,
        ],
        played.to,
      );
    }
    // Did the move take away the defence of the piece that falls?
    const before = load(fenBefore);
    const wasDefendedByMover = before ? attackersOf(before, victimSq, me).includes(played.from) : false;
    if (wasDefendedByMover)
      return `${cap(plain(played.role))} protégeait ${piece(lost, me, victimSq)} : en partant, ${it} ${FEMININE.has(lost) ? "la" : "le"} laisse à l'adversaire (${frenchSanText(r.san)}).`;
    if (VALUE[lost] >= 3 || lost === "pawn") {
      return pick(
        [
          `Ce coup oublie ${piece(lost, me, victimSq)}, qui tombe : ${frenchSanText(r.san)}.`,
          `${cap(piece(lost, me, victimSq))} n'était plus assez ${FEMININE.has(lost) ? "défendue" : "défendu"} : l'adversaire répond ${frenchSanText(r.san)}.`,
        ],
        victimSq,
      );
    }
  }
  // A fork, a double attack
  const hits = targets(r.pos, r.to);
  if (hits.length >= 2) {
    const [a, b] = hits.map((sq) => plain(r.pos.board.get(sq)!.role));
    return `L'adversaire répond ${frenchSanText(r.san)} et attaque à la fois ${a} et ${b}.`;
  }
  if (r.role === "pawn" && (r.to >> 3 === 7 || r.to >> 3 === 0)) return `Le pion adverse va à dame : ${frenchSanText(r.san)}.`;
  if (r.san.includes("+")) return `L'adversaire répond par un échec, ${frenchSanText(r.san)}, et prend l'initiative.`;
  return null;
}

/** What the best move would have won */
function missed(fenBefore: string, best: string, me: Color, mateBefore: number | null): string | null {
  const pos = load(fenBefore);
  if (!pos) return null;
  const b = after(pos, best);
  if (!b) return null;
  const text = lower(describeMove(fenBefore, best));
  if (b.pos.isCheckmate()) return `Il y avait mat en un : ${text}.`;
  const iMate = mateBefore !== null && (me === "white" ? mateBefore > 0 : mateBefore < 0);
  if (iMate) return `Il y avait un mat forcé en ${Math.abs(mateBefore!)}, qui commençait par ${frenchSanText(b.san)}.`;
  if (b.role === "pawn" && (b.to >> 3 === 7 || b.to >> 3 === 0)) return `Le pion pouvait aller à dame : ${text}.`;
  const hits = targets(b.pos, b.to);
  if (hits.length >= 2 && hanging(b.pos, b.to, me) === 0) {
    const [x, y] = hits.map((sq) => plain(b.pos.board.get(sq)!.role));
    return `Il y avait ${frenchSanText(b.san)} : ${plain(b.role)} y attaquait à la fois ${x} et ${y}.`;
  }
  if (b.taken && hanging(pos, b.to, opposite(me)) >= 2) return `Il y avait ${frenchSanText(b.san)}, qui gagnait ${plain(b.taken)} : ${FEMININE.has(b.taken) ? "elle" : "il"} n'était pas assez ${FEMININE.has(b.taken) ? "défendue" : "défendu"}.`;
  return null;
}

/** What a sound move does, in a few words */
function doing(fenBefore: string, played: NonNullable<ReturnType<typeof after>>, me: Color): string | null {
  const pos = load(fenBefore);
  if (played.pos.isCheckmate()) return "Échec et mat !";
  if (played.san.startsWith("O-O")) return pick(["Le roi se met à l'abri et la tour entre en jeu.", "Roque : le roi est en sécurité.", "Le roi part se cacher, bonne habitude."], played.to);
  const threats = targets(played.pos, played.to).filter((sq) => played.pos.board.get(sq)!.role !== "king");
  if (played.taken) {
    const won = pos ? hanging(pos, played.to, opposite(me)) : 0;
    const who = cap(plain(played.role));
    return won >= 2 ? `${who} gagne ${plain(played.taken)}, qui était sans défense.` : pick([`${who} prend ${plain(played.taken)}.`, `Échange en ${makeSquare(played.to)}.`], played.to);
  }
  if (played.san.includes("+")) return threats.length ? `Échec, et ${plain(played.pos.board.get(threats[0]!)!.role)} est menacé${FEMININE.has(played.pos.board.get(threats[0]!)!.role) ? "e" : ""} en même temps.` : pick(["Échec : l'adversaire doit répondre.", "Un échec qui gagne du temps."], played.to);
  if (threats.length) {
    const t = played.pos.board.get(threats[0]!)!;
    return `${cap(plain(played.role))} menace maintenant ${piece(t.role, opposite(me), threats[0]!)}.`;
  }
  const fullmoves = pos?.fullmoves ?? 99;
  if (fullmoves <= 12) {
    const backRank = me === "white" ? 0 : 7;
    if ((played.role === "knight" || played.role === "bishop") && played.from >> 3 === backRank) return pick(["Une pièce de plus en jeu.", "Développement : la pièce quitte sa case de départ.", "Encore une pièce sortie, c'est le bon réflexe."], played.to);
    if (played.role === "pawn" && ["d4", "e4", "d5", "e5", "c4", "c5"].includes(makeSquare(played.to))) return pick(["Un pion de plus au centre.", "Le centre, toujours le centre."], played.to);
  }
  return null;
}

/** Nf3 → Cf3, with a little space so it reads in a sentence */
function frenchSanText(san: string): string {
  const map: Record<string, string> = { K: "R", Q: "D", R: "T", B: "F", N: "C" };
  return san.replace(/[KQRBN]/g, (l) => map[l]!);
}
const HEAD: Record<MoveClassification, string[]> = {
  brilliant: ["Coup brillant !", "Superbe trouvaille !", "Coup de génie !"],
  great: ["Très fort !", "Le seul bon coup, bien trouvé.", "Excellent, et pas facile à voir."],
  best: ["Le meilleur coup.", "Précis.", "Exactement ce qu'il fallait.", "Le coup de l'ordinateur.", "Parfait."],
  good: ["Bon coup.", "Solide.", "Correct.", "Un coup sain."],
  book: ["Coup de théorie.", "Un coup connu de l'ouverture.", "Classique dans cette ouverture.", "Tout droit sorti des livres."],
  inaccuracy: ["Un peu imprécis.", "Il y avait mieux.", "Pas le plus précis.", "Jouable, mais pas idéal."],
  mistake: ["Une erreur.", "Ce coup coûte cher.", "Attention : erreur.", "Ça abîme la position."],
  blunder: ["Grosse erreur !", "Gaffe !", "Aïe, ce coup perd beaucoup.", "Erreur grave."],
  missed_win: ["La victoire s'échappe.", "Il y avait un gain.", "Occasion manquée !"],
};

export function explainMove(p: ExplainInput): string {
  const pos = load(p.fenBefore);
  if (!pos) return "";
  const me = pos.turn;
  const played = after(pos, p.played);
  if (!played) return "";
  const seed = p.ply * 7 + hash(p.played);
  const head = pick(HEAD[p.classification] ?? HEAD.good, seed);
  const bestText = lower(describeMove(p.fenBefore, p.best));
  const shift = () => {
    if (p.evalBeforeWhiteCp === null) return "";
    const a = evalInWords(p.evalBeforeWhiteCp, p.mateBefore);
    const b = evalInWords(p.evalAfterWhiteCp, p.mateAfter);
    return a === b ? "" : ` (${a} → ${b})`;
  };

  switch (p.classification) {
    case "book": {
      const what = doing(p.fenBefore, played, me);
      return [head, what].filter(Boolean).join(" ");
    }
    case "brilliant":
    case "great":
    case "best": {
      const what = doing(p.fenBefore, played, me);
      const sac = hanging(played.pos, played.to, me) >= 3 && !played.pos.isCheckmate();
      if (sac) return `${head} ${cap(plain(played.role))} se laisse prendre en ${makeSquare(played.to)}, mais c'est bien le bon coup.`;
      const state = pick([cap(evalInWords(p.evalAfterWhiteCp, p.mateAfter)) + ".", "", ""], seed >> 3);
      return [head, what, what ? "" : state].filter(Boolean).join(" ");
    }
    case "good": {
      const what = doing(p.fenBefore, played, me);
      const alt = p.best && p.best !== p.played ? pick([`Un poil mieux : ${bestText}.`, `L'ordinateur préférait ${frenchSanText(after(pos, p.best)?.san ?? "")}.`, ""], seed >> 2) : "";
      return [head, what, alt].filter(Boolean).join(" ");
    }
    default: {
      // Inaccuracy, mistake, blunder, missed win: the reason first, then what to play instead
      const why = punishment(p.fenBefore, played, p.reply, me, p.mateAfter);
      const chance = missed(p.fenBefore, p.best, me, p.mateBefore);
      const parts = [head];
      if (p.classification === "missed_win" || (!why && chance)) {
        if (chance) parts.push(chance);
        if (why) parts.push(why);
      } else {
        if (why) parts.push(why);
        if (chance) parts.push(chance);
      }
      if (!why && !chance) {
        // No trap to show: say what it costs, in pawns of advantage
        const sign = me === "white" ? 1 : -1;
        const clamp = (cp: number) => Math.max(-1500, Math.min(1500, cp));
        const loss = p.evalBeforeWhiteCp === null || p.mateBefore !== null || p.mateAfter !== null ? 0 : ((clamp(p.evalBeforeWhiteCp) - clamp(p.evalAfterWhiteCp)) * sign) / 100;
        const pawns = Math.round(loss * 2) / 2;
        if (pawns >= 0.5)
          parts.push(
            pick(
              [
                `Pas de piège immédiat, mais ce coup coûte environ ${String(pawns).replace(".", ",")} pion${pawns >= 2 ? "s" : ""} d'avantage.`,
                `Rien ne tombe tout de suite, mais la position perd l'équivalent de ${String(pawns).replace(".", ",")} pion${pawns >= 2 ? "s" : ""}.`,
              ],
              seed >> 4,
            ),
          );
        else parts.push(pick(["Pas de piège direct : c'est plutôt une question de plan.", "La position devient un peu moins agréable."], seed >> 4));
      }
      if (!chance) parts.push(pick([`Mieux : ${bestText}.`, `Il fallait plutôt : ${bestText}.`, `Le bon coup était ${frenchSanText(after(pos, p.best)?.san ?? "")}.`], seed >> 1));
      return parts.filter(Boolean).join(" ") + shift();
    }
  }
}

/** The comment of each move of a stored review, worked out again (older reviews included) */
export function explainReview<T extends { plies: ReviewedPly[] }>(review: T): T {
  const plies = review.plies.map((ply, i) => {
    const prev = review.plies[i - 1];
    const next = review.plies[i + 1];
    try {
      const commentFr = explainMove({
        fenBefore: ply.fenBefore,
        played: ply.uci,
        best: ply.bestUci,
        reply: next?.bestUci ?? null,
        classification: ply.classification,
        isEngineBest: ply.uci === ply.bestUci,
        evalBeforeWhiteCp: prev ? prev.evalCpWhite : null,
        mateBefore: prev ? prev.mateWhite : null,
        evalAfterWhiteCp: ply.evalCpWhite,
        mateAfter: ply.mateWhite,
        ply: ply.ply,
      });
      return commentFr ? { ...ply, commentFr } : ply;
    } catch {
      return ply;
    }
  });
  return { ...review, plies };
}
