import { Chess } from "chessops/chess";
import { parseFen } from "chessops/fen";
import type { NormalMove, Role, Square } from "chessops/types";
import { makeUci, squareFile, squareRank } from "chessops/util";
import { BOT_TRAITS, TRAIT_MAX, type BotBrain, type BotTrait } from "@gambitlab/protocol";

/**
 * The brain of a bot made by a player. Every legal move gets a score:
 *
 *   humanity x ln(chance a human of this level plays it)     (Maia, a neural network)
 *   - what the move loses / tolerance of the level            (Stockfish)
 *   + the bot's own traits x what the move does               (attack, trades, pawns...)
 *
 * and the move is drawn with a softmax. The traits are the sliders of the workshop, and also what
 * training changes: learning = finding the sliders under which the moves of the given games are
 * the most likely (conditional logit). One model, so what a bot learned can be read and tweaked.
 */

export type Phase = "opening" | "middle" | "end";
export interface BrainMove {
  uci: string;
  /** Castling, the other way to write it (e1h1) */
  alias?: string;
  /** Centipawns lost against the best move */
  loss: number;
  /** ln of the human probability (0 when unknown: every move alike) */
  human: number;
  /** One number per trait, between -1 and 1 */
  traits: number[];
}

const VALUE: Record<Role, number> = { pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 100 };
/** A losing move is a losing move: beyond this the loss no longer matters */
const LOSS_CAP = 900;

function position(fen: string): Chess | null {
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  return pos.isErr ? null : pos.value;
}

export function phaseOf(fen: string): Phase {
  const [board = "", , , , , move = "1"] = fen.split(" ");
  let pieces = 0;
  for (const c of board) pieces += { n: 3, b: 3, r: 5, q: 9 }[c.toLowerCase()] ?? 0;
  if (pieces <= 26) return "end";
  return Number(move) <= 10 ? "opening" : "middle";
}

/** Every legal move, promotions to a queen or a knight only */
function legalMoves(pos: Chess): NormalMove[] {
  const out: NormalMove[] = [];
  for (const [from, dests] of pos.allDests()) {
    const pawn = pos.board.get(from)?.role === "pawn";
    for (const to of dests) {
      const last = squareRank(to) === 0 || squareRank(to) === 7;
      if (pawn && last) for (const promotion of ["queen", "knight"] as const) out.push({ from, to, promotion });
      else out.push({ from, to });
    }
  }
  return out;
}

const distance = (a: Square, b: Square) => Math.max(Math.abs(squareFile(a) - squareFile(b)), Math.abs(squareRank(a) - squareRank(b)));

/** Castling is written e1g1 like the engines do, not e1h1 (king takes rook) */
function uciOf(pos: Chess, m: NormalMove): string {
  if (pos.board.get(m.from)?.role !== "king" || pos.board.get(m.to)?.color !== pos.turn) return makeUci(m);
  const side = squareFile(m.to) > squareFile(m.from) ? 6 : 2;
  return makeUci({ from: m.from, to: squareRank(m.from) * 8 + side });
}

/** What a move does, in the terms of the sliders. Order: BOT_TRAITS. */
function traitsOf(pos: Chess, move: NormalMove): number[] {
  const me = pos.turn;
  const foe = me === "white" ? "black" : "white";
  const piece = pos.board.get(move.from)!;
  const target = pos.board.get(move.to);
  const castle = piece.role === "king" && (target?.color === me || Math.abs(squareFile(move.from) - squareFile(move.to)) > 1);
  const taken = castle ? undefined : target;
  const next = pos.clone();
  next.play(move);
  const foeKing = next.board.kingOf(foe);
  const rank = (s: Square) => (me === "white" ? squareRank(s) : 7 - squareRank(s));
  const file = squareFile(move.to);
  const minor = piece.role === "knight" || piece.role === "bishop";

  // Can the foe take back, and what would it cost?
  let cheapest = Infinity;
  if (!castle) for (const s of next.kingAttackers(move.to, foe, next.board.occupied)) cheapest = Math.min(cheapest, VALUE[next.board.get(s)!.role]);
  const guarded = !castle && next.kingAttackers(move.to, me, next.board.occupied).nonEmpty();
  const mine = move.promotion ? VALUE[move.promotion] : VALUE[piece.role];
  const gain = taken ? VALUE[taken.role] : 0;
  const risk = piece.role === "king" || cheapest === Infinity ? 0 : guarded ? Math.max(0, mine - cheapest) : mine;
  const given = risk - gain;

  const f: Record<BotTrait, number> = {
    attack: foeKing === undefined || castle || piece.role === "king" ? 0 : (distance(move.from, foeKing) - distance(move.to, foeKing)) / 4,
    checks: next.isCheck() ? 1 : 0,
    sacrifice: given >= 1 && piece.role !== "king" ? Math.min(1, given / 3) : 0,
    trades: taken && gain >= mine - 1 && cheapest < Infinity ? (taken.role === "queen" ? 1 : 0.7) : 0,
    pawns: piece.role === "pawn" && !taken && file >= 2 && file <= 5 ? 1 : 0,
    flanks: piece.role === "pawn" && !taken && (file < 2 || file > 5) ? 1 : 0,
    center: file >= 3 && file <= 4 && rank(move.to) >= 3 && rank(move.to) <= 4 ? 1 : 0,
    develop: castle ? 1 : minor && rank(move.from) === 0 && rank(move.to) > 0 ? 0.8 : 0,
    queen: piece.role === "queen" ? 1 : 0,
    retreat: !castle && piece.role !== "pawn" && piece.role !== "king" && rank(move.to) < rank(move.from) ? 1 : 0,
    king: piece.role === "king" && !castle ? 1 : 0,
  };
  return BOT_TRAITS.map((t) => f[t]);
}

/**
 * The legal moves with all the brain looks at. `evals`: Stockfish's best moves (centipawns, for the
 * side to move); the moves it did not list lose a little more than the worst one listed.
 */
export function brainMoves(fen: string, evals: Array<{ uci: string; cp: number }>, human?: Map<string, number> | null): BrainMove[] {
  const pos = position(fen);
  if (!pos) return [];
  const best = evals.length ? Math.max(...evals.map((e) => e.cp)) : 0;
  const cp = new Map(evals.map((e) => [e.uci, e.cp]));
  const worst = evals.length ? best - Math.min(...evals.map((e) => e.cp)) : 0;
  return legalMoves(pos).map((m) => {
    const uci = uciOf(pos, m);
    const known = cp.get(uci);
    const other = makeUci(m);
    return {
      uci,
      ...(other !== uci ? { alias: other } : {}),
      loss: Math.min(LOSS_CAP, known !== undefined ? best - known : evals.length ? worst + 60 : 0),
      human: human ? Math.log(Math.max(0.001, human.get(uci) ?? human.get(other) ?? 0)) : 0,
      traits: traitsOf(pos, m),
    };
  });
}

/**
 * Centipawns a level lets go: the engine's say in the choice. Wider than for the house bots, as
 * Maia already leaves out most of the bad moves. Measured against them: 64 games per level, within
 * 120 Elo from 500 to 1700.
 */
const TOLERANCE: Array<[number, number]> = [
  [400, 1600], [800, 1050], [1100, 310], [1400, 225], [1700, 103], [2000, 41], [2300, 23], [2700, 10], [3200, 2],
];
export function tolerance(elo: number): number {
  if (elo <= TOLERANCE[0]![0]) return TOLERANCE[0]![1];
  for (let i = 1; i < TOLERANCE.length; i++) {
    const [x1, y1] = TOLERANCE[i]!;
    const [x0, y0] = TOLERANCE[i - 1]!;
    if (elo <= x1) return y0 * (y1 / y0) ** ((elo - x0) / (x1 - x0));
  }
  return TOLERANCE[TOLERANCE.length - 1]![1];
}

/**
 * Maia knows the players from 1100 to 1900. Below, its habits are only half learned; above, its
 * voice fades and the engine decides.
 */
const humanWeight = (brain: BotBrain, elo: number) =>
  brain.humanity * (elo < 1100 ? 0.62 + 0.38 * Math.max(0, (elo - 800) / 300) : Math.max(0.1, Math.min(1, 1 - (elo - 1900) / 900)));

/** The level in this phase of the game */
export const phaseElo = (brain: BotBrain, elo: number, phase: Phase) => Math.max(400, Math.min(3200, elo + (brain.phases[phase] ?? 0)));

export function brainScores(brain: BotBrain, elo: number, phase: Phase, moves: BrainMove[]): number[] {
  const level = phaseElo(brain, elo, phase);
  const t = tolerance(level);
  const h = humanWeight(brain, level);
  return moves.map((m) => h * m.human - m.loss / t + BOT_TRAITS.reduce((sum, k, i) => sum + (brain.traits[k] ?? 0) * m.traits[i]!, 0));
}

export function softmax(scores: number[]): number[] {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / sum);
}

/** The bot's move, drawn from its chances */
export function pickBrainMove(brain: BotBrain, elo: number, fen: string, moves: BrainMove[], random = Math.random): BrainMove | null {
  if (!moves.length) return null;
  const chances = softmax(brainScores(brain, elo, phaseOf(fen), moves));
  let roll = random();
  for (let i = 0; i < moves.length; i++) if ((roll -= chances[i]!) <= 0) return moves[i]!;
  return moves[moves.length - 1]!;
}

/* ------------------------------------------------------------------------------------------ */
/* Learning                                                                                    */
/* ------------------------------------------------------------------------------------------ */

/** One position of a game to learn from: the moves there were, and the one played */
export interface Lesson {
  phase: Phase;
  moves: BrainMove[];
  played: number;
}

export interface Mark {
  /** Share of the moves guessed (its likeliest move is the one played) */
  guessed: number;
  /** Mean ln-likelihood of the moves played: closer to 0 is better */
  fit: number;
}

export function markOf(brain: BotBrain, elo: number, lessons: Lesson[]): Mark {
  let hits = 0;
  let fit = 0;
  for (const l of lessons) {
    const p = softmax(brainScores(brain, elo, l.phase, l.moves));
    if (p.indexOf(Math.max(...p)) === l.played) hits++;
    fit += Math.log(Math.max(1e-9, p[l.played]!));
  }
  const n = Math.max(1, lessons.length);
  return { guessed: hits / n, fit: fit / n };
}

const PHASES: Phase[] = ["opening", "middle", "end"];
/** The level whose tolerance is `t` centipawns */
function eloOfTolerance(t: number): number {
  let lo = 400;
  let hi = 3200;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (tolerance(mid) > t) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * Trains the brain on a batch of positions, starting from what it is: few games move it a little,
 * many games move it for good (a pull towards the present sliders, worth a fixed number of
 * positions). Gradient descent (Adam) on 15 numbers; the level is learned too, by phase.
 * `pause` runs between rounds: a big lesson takes seconds, the server has players to answer.
 */
export async function learn(
  brain: BotBrain,
  elo: number,
  lessons: Lesson[],
  { rounds = 250, pause }: { rounds?: number; pause?: () => Promise<void> } = {},
): Promise<{ brain: BotBrain; elo: number }> {
  if (!lessons.length) return { brain, elo };
  const nT = BOT_TRAITS.length;
  // [humanity, ln(1/tolerance) by phase, traits]
  const start = [
    humanWeight(brain, elo),
    ...PHASES.map((p) => Math.log(100 / tolerance(phaseElo(brain, elo, p)))),
    ...BOT_TRAITS.map((t) => brain.traits[t] ?? 0),
  ];
  const spread = [0.35, 0.5, 0.5, 0.5, ...BOT_TRAITS.map(() => 0.8)];
  const w = [...start];
  const m = w.map(() => 0);
  const v = w.map(() => 0);
  for (let round = 1; round <= rounds; round++) {
    await pause?.();
    const g = w.map((x, i) => (x - start[i]!) / (spread[i]! * spread[i]!));
    for (const l of lessons) {
      const k = 1 + PHASES.indexOf(l.phase);
      const care = Math.exp(w[k]!);
      const p = softmax(l.moves.map((x) => {
        let s = w[0]! * x.human - (care * x.loss) / 100;
        for (let i = 0; i < nT; i++) s += w[4 + i]! * x.traits[i]!;
        return s;
      }));
      l.moves.forEach((x, j) => {
        const d = p[j]! - (j === l.played ? 1 : 0);
        if (Math.abs(d) < 1e-6) return;
        g[0]! += d * x.human;
        g[k]! -= (d * care * x.loss) / 100;
        for (let i = 0; i < nT; i++) g[4 + i]! += d * x.traits[i]!;
      });
    }
    const lr = 0.06 * (1 - round / (rounds + 1)) + 0.005;
    for (let i = 0; i < w.length; i++) {
      m[i] = 0.9 * m[i]! + 0.1 * g[i]!;
      v[i] = 0.999 * v[i]! + 0.001 * g[i]! * g[i]!;
      w[i]! -= (lr * (m[i]! / (1 - 0.9 ** round))) / (Math.sqrt(v[i]! / (1 - 0.999 ** round)) + 1e-8);
    }
  }
  const levels = PHASES.map((_, i) => eloOfTolerance(100 / Math.exp(w[1 + i]!)));
  const count = PHASES.map((p) => lessons.filter((l) => l.phase === p).length);
  const level = levels.reduce((s, e, i) => s + e * count[i]!, 0) / lessons.length;
  const nextElo = Math.round(Math.max(400, Math.min(2800, level)) / 10) * 10;
  const clamp = (x: number, max: number) => Math.max(-max, Math.min(max, x));
  return {
    elo: nextElo,
    brain: {
      ...brain,
      humanity: Math.round(Math.max(0, Math.min(2, w[0]! / humanWeight({ ...brain, humanity: 1 }, nextElo))) * 100) / 100,
      phases: Object.fromEntries(PHASES.map((p, i) => [p, Math.round(clamp(levels[i]! - nextElo, 600) / 10) * 10])) as BotBrain["phases"],
      traits: Object.fromEntries(BOT_TRAITS.map((t, i) => [t, Math.round(clamp(w[4 + i]!, TRAIT_MAX) * 100) / 100])),
    },
  };
}
