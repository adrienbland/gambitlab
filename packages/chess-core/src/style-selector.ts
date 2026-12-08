import { Chess } from "chessops/chess";
import { parseFen } from "chessops/fen";
import { makeSan } from "chessops/san";
import { parseUci, squareFile, squareRank } from "chessops/util";
import {
  BOT_PLAYSTYLE_CATALOG,
  type BotConfig,
  type BotPlaystyle,
} from "@gambitlab/protocol";

export interface CandidateEngineMove {
  uci: string;
  /** Centipawn score from SIDE-TO-MOVE's perspective */
  evalCpMover: number;
}

const PIECE_VALUE: Record<string, number> = {
  pawn: 1,
  knight: 3,
  bishop: 3,
  rook: 5,
  queen: 9,
  king: 0,
};

/** What each resident of the domain says after its move (vault: "Avatars des bots") */
const FLAVOR_LINES: Record<BotPlaystyle, string[]> = {
  // Margaux, the sommelier: polite, encouraging
  human_balanced: ["Joli coup. À moi.", "Un coup bien servi, j'espère.", "Je goûte la position... pas mal.", "Ton tour. Prends ton temps."],
  // Brutus, the estate's mastiff: impatient
  aggressive: ["Grrr. J'attaque !", "Ton roi sent bon. J'arrive.", "Ouaf ! Pas d'échange, je fonce.", "Grr... la colonne est ouverte."],
  // Dame Pétronille, the housekeeper: careful
  defensive: ["Ici, on ferme les portes à clé.", "Tout est bien rangé chez moi.", "On n'entre pas sans frapper.", "Patience, jeune homme. Patience."],
  // Fripon, the black cat: sly
  tricky: ["Oh, une pièce offerte... prends-la donc.", "Miaou. Tu es sûr de ton coup ?", "Je ronronne. Méfie-toi.", "Un petit cadeau pour toi."],
  // Cyprien, the librarian: calm
  positional: ["Chaque pièce à sa place, comme mes livres.", "Un bon plan s'écrit lentement.", "Je range ce cavalier au bon rayon.", "Page suivante."],
  // Mère Agathe, the cook: slow, stubborn
  grinder: ["Une bonne finale, ça mijote.", "On échange, on réduit, comme une sauce.", "Encore un peu sur le feu.", "Pas de précipitation en cuisine."],
  // Zéphyr, the little ghost: prankster
  chaotic: ["Bouh ! Tu ne l'avais pas vu venir, hein ?", "Hi hi, tout se complique !", "Je passe à travers les murs, moi.", "Oups ! Ou pas oups ?"],
};

function countMaterial(pos: Chess, color: "white" | "black"): number {
  const subset = pos.board[color];
  let total = 0;
  for (const sq of subset) {
    const piece = pos.board.get(sq);
    if (piece) total += PIECE_VALUE[piece.role] ?? 0;
  }
  return total;
}

function countQueens(pos: Chess): number {
  return pos.board.queen.size();
}

function findKingSquare(pos: Chess, color: "white" | "black"): number | null {
  const kingSet = pos.board.king.intersect(pos.board[color]);
  for (const sq of kingSet) return sq;
  return null;
}

/**
 * Selects a move combining target Elo calibration and strongly differentiated Playstyle heuristics.
 * Pass `deterministic = true` in unit tests to disable random jitter.
 */
export function selectStyledMove(
  fen: string,
  candidates: CandidateEngineMove[],
  bot: BotConfig,
  deterministic = false,
): { uci: string; san: string; flavorLine: string } | null {
  if (candidates.length === 0) return null;
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const basePos = Chess.fromSetup(setup.value);
  if (basePos.isErr) return null;
  const pos = basePos.value;

  const meta = BOT_PLAYSTYLE_CATALOG[bot.playstyle];
  const bestEval = Math.max(...candidates.map((c) => c.evalCpMover));

  // Elo tolerance window: ensures even aggressive/chaotic bots stay true to their Elo rating
  const eloClamped = Math.max(400, Math.min(3200, bot.elo));
  const maxAllowedDropCp = Math.round(370 * Math.pow((3250 - eloClamped) / 2850, 2.0) + 28);

  // Deterministic (tests): the old Elo window; otherwise every candidate, the human pick weighs them
  let pool = deterministic ? candidates.filter((c) => bestEval - c.evalCpMover <= maxAllowedDropCp) : [...candidates];
  if (pool.length === 0) {
    pool = [candidates[0]!];
  }

  const mover = pos.turn;
  const enemy = mover === "white" ? "black" : "white";
  const enemyKingSq = findKingSquare(pos, enemy);
  const beforeMyMat = countMaterial(pos, mover);
  const beforeEnemyMat = countMaterial(pos, enemy);
  const beforeTotalMat = beforeMyMat + beforeEnemyMat;
  const beforeQueens = countQueens(pos);

  const scored = pool.map((cand) => {
    const move = parseUci(cand.uci);
    if (!move || !("from" in move) || !pos.isLegal(move)) {
      return { cand, san: cand.uci, score: -99999 };
    }
    const san = makeSan(pos, move);
    const movingPiece = pos.board.get(move.from);
    const capturedPiece = pos.board.get(move.to);
    const isCapture = Boolean(capturedPiece);

    const next = pos.clone();
    next.play(move);

    const givesCheck = next.isCheck();
    const afterMyMat = countMaterial(next, mover);
    const afterEnemyMat = countMaterial(next, enemy);
    const afterTotalMat = afterMyMat + afterEnemyMat;
    const materialTraded = beforeTotalMat - afterTotalMat;
    const tradedQueens = countQueens(next) < beforeQueens;

    // 1. King Attack feature [0..160]
    let kingAttackFeature = givesCheck ? 85 : 0;
    if (enemyKingSq !== null) {
      const dist =
        Math.abs(squareFile(move.to) - squareFile(enemyKingSq)) +
        Math.abs(squareRank(move.to) - squareRank(enemyKingSq));
      kingAttackFeature += Math.max(0, 8 - dist) * 10;
    }
    const destRankForMover = mover === "white" ? squareRank(move.to) : 7 - squareRank(move.to);
    if (destRankForMover >= 4) {
      kingAttackFeature += 28;
    }

    // 2. Solidity & King Safety feature [0..150]
    const isCastle = san === "O-O" || san === "O-O-O";
    const f = squareFile(move.to);
    const r = squareRank(move.to);
    const isCenter = f >= 2 && f <= 5 && r >= 2 && r <= 5;
    const isSafeDevelopment =
      (movingPiece?.role === "knight" || movingPiece?.role === "bishop") && destRankForMover <= 3;
    const solidityFeature =
      (isCastle ? 115 : 0) + (isCenter ? 26 : 0) + (isSafeDevelopment ? 30 : 0);

    // 3. Simplification / Endgame Grinder feature [-80..180]
    const simplificationFeature =
      materialTraded * 24 + (tradedQueens ? 95 : 0) - (!isCapture ? 10 : 0);

    // 4. Tactical Tension / Complexity feature [-60..140]
    const tensionFeature =
      (givesCheck ? 45 : 0) +
      (tradedQueens ? -90 : 25) +
      (materialTraded === 0 && destRankForMover >= 3 ? 35 : 0);

    let styleBonus = 0;
    styleBonus += (meta.weights.kingAttack - 1.0) * kingAttackFeature;
    styleBonus += (meta.weights.solidity - 1.0) * solidityFeature;
    styleBonus += (meta.weights.simplification - 1.0) * simplificationFeature;
    styleBonus += (meta.weights.tacticalTension - 1.0) * tensionFeature;

    const jitterAmplitude = deterministic ? 0 : Math.max(3, Math.round((3200 - eloClamped) / 45));
    const jitter = deterministic ? 0 : (Math.random() - 0.5) * jitterAmplitude;

    // Dampen raw centipawn difference inside the valid Elo pool so Playstyle truly shapes personality
    const evalComponent = (cand.evalCpMover - bestEval) * 0.55;
    const finalScore = evalComponent + styleBonus + jitter;
    return { cand, san, score: finalScore };
  });

  let chosen = scored.sort((a, b) => b.score - a.score)[0]!;
  if (!deterministic) chosen = humanPick(bot, bestEval, scored) ?? chosen;
  const lines = FLAVOR_LINES[bot.playstyle];
  const flavorLine = lines[deterministic ? 0 : Math.floor(Math.random() * lines.length)]!;

  return {
    uci: chosen.cand.uci,
    san: chosen.san,
    flavorLine,
  };
}

/* ------------------------------------------------------------------------------------------ */
/* Human-like strength: a bot at a given Elo loses about as many centipawns per move as a     */
/* player of that Elo, and now and then makes a real mistake.                                  */
/* ------------------------------------------------------------------------------------------ */

const lerp = (table: Array<[number, number]>, x: number): number => {
  if (x <= table[0]![0]) return table[0]![1];
  for (let i = 1; i < table.length; i++) {
    const [x1, y1] = table[i]!;
    const [x0, y0] = table[i - 1]!;
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return table[table.length - 1]![1];
};

/** Softmax temperature in centipawns: about the average loss per move at that Elo */
const TEMPERATURE: Array<[number, number]> = [
  [400, 400], [800, 260], [1100, 140], [1400, 100], [1700, 70], [2000, 45], [2400, 22], [2800, 9], [3200, 3],
];
/** Chance per move of a real mistake (a move that drops at least a pawn) */
const MISTAKE: Array<[number, number]> = [
  [400, 0.25], [800, 0.16], [1100, 0.08], [1400, 0.05], [1700, 0.03], [2000, 0.012], [2400, 0.003], [2800, 0],
];

export function botTemperature(elo: number): number {
  return lerp(TEMPERATURE, elo);
}

function humanPick(
  bot: BotConfig,
  bestEval: number,
  scored: Array<{ cand: CandidateEngineMove; san: string; score: number }>,
): { cand: CandidateEngineMove; san: string; score: number } | null {
  const elo = Math.max(400, Math.min(3200, bot.elo));
  const legal = scored.filter((s) => s.score > -99999);
  if (legal.length === 0) return null;
  const loss = (s: { cand: CandidateEngineMove }) => Math.max(0, bestEval - s.cand.evalCpMover);

  // A real mistake now and then: a move that loses between a pawn and a cap that shrinks with Elo
  if (Math.random() < lerp(MISTAKE, elo)) {
    const cap = elo < 1000 ? 900 : elo < 1600 ? 500 : 300;
    const bad = legal.filter((s) => loss(s) >= 100 && loss(s) <= cap);
    if (bad.length > 0) return bad[Math.floor(Math.random() * bad.length)]!;
  }

  // Otherwise a softmax on the loss, nudged by the playstyle (the style part of the score)
  const t = botTemperature(elo);
  const weights = legal.map((s) => {
    const style = s.score - (s.cand.evalCpMover - bestEval) * 0.55; // style bonus + jitter
    return Math.exp((-loss(s) + Math.max(-60, Math.min(60, style)) * 0.5) / t);
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < legal.length; i++) {
    roll -= weights[i]!;
    if (roll <= 0) return legal[i]!;
  }
  return legal[legal.length - 1]!;
}
