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

const FLAVOR_LINES: Record<BotPlaystyle, string[]> = {
  human_balanced: [
    "Continuons naturellement le développement.",
    "Un coup logique dans cette structure.",
    "Voyons comment tu réponds à ça.",
  ],
  aggressive: [
    "L'initiative avant tout — direction ton roi !",
    "Pas question de jouer passif ici.",
    "Ouvrons les lignes vers le roque !",
  ],
  defensive: [
    "Ma structure reste compacte, aucune faille.",
    "Neutralisons d'abord tes pièces actives.",
    "La patience punit toujours les attaques prématurées.",
  ],
  tricky: [
    "Voyons si tu connais cette subtilité tactique...",
    "Un petit sacrifice empoisonné ?",
    "Attention aux pièges cachés dans cette variante !",
  ],
  positional: [
    "Contrôlons les cases clés et le centre.",
    "Chaque pièce gagne en harmonie.",
    "Un avantage durable vaut mieux qu'un feu de paille.",
  ],
  grinder: [
    "Simplifions vers une finale favorable.",
    "Chaque échange rapproche la victoire technique.",
    "La technique pure fera la différence.",
  ],
  chaotic: [
    "Maximum de pièces en prise — que le meilleur calcul gagne !",
    "Pourquoi simplifier quand on peut tout compliquer ?",
    "Le chaos total sur l'échiquier !",
  ],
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

function findKingSquare(pos: Chess, color: "white" | "black"): number | null {
  const kingSet = pos.board.king.intersect(pos.board[color]);
  for (const sq of kingSet) return sq;
  return null;
}

/**
 * Selects a move combining target Elo calibration and Playstyle heuristics over Stockfish MultiPV candidates.
 */
export function selectStyledMove(
  fen: string,
  candidates: CandidateEngineMove[],
  bot: BotConfig,
): { uci: string; san: string; flavorLine: string } | null {
  if (candidates.length === 0) return null;
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const basePos = Chess.fromSetup(setup.value);
  if (basePos.isErr) return null;
  const pos = basePos.value;

  const meta = BOT_PLAYSTYLE_CATALOG[bot.playstyle];
  const bestEval = Math.max(...candidates.map((c) => c.evalCpMover));

  // Elo tolerance window: stronger bots allow only near-optimal moves; lower Elo bots consider wider human choices
  const eloClamped = Math.max(400, Math.min(3200, bot.elo));
  const maxAllowedDropCp = Math.round(360 * Math.pow((3250 - eloClamped) / 2850, 2.1) + 12);

  let pool = candidates.filter((c) => bestEval - c.evalCpMover <= maxAllowedDropCp);
  if (pool.length === 0) {
    pool = [candidates[0]!];
  }

  const mover = pos.turn;
  const enemy = mover === "white" ? "black" : "white";
  const enemyKingSq = findKingSquare(pos, enemy);
  const beforeMyMat = countMaterial(pos, mover);
  const beforeEnemyMat = countMaterial(pos, enemy);
  const beforeTotalMat = beforeMyMat + beforeEnemyMat;

  const scored = pool.map((cand) => {
    const move = parseUci(cand.uci);
    if (!move || !("to" in move) || !pos.isLegal(move)) {
      return { cand, san: cand.uci, score: -9999 };
    }
    const san = makeSan(pos, move);
    const next = pos.clone();
    const isCapture = Boolean(next.board.get(move.to));
    next.play(move);

    const givesCheck = next.isCheck();
    const afterMyMat = countMaterial(next, mover);
    const afterEnemyMat = countMaterial(next, enemy);
    const afterTotalMat = afterMyMat + afterEnemyMat;
    const materialTraded = beforeTotalMat - afterTotalMat;

    // Proximity of destination square to enemy king [0..14]
    let kingProximityBonus = 0;
    if (enemyKingSq !== null) {
      const dist =
        Math.abs(squareFile(move.to) - squareFile(enemyKingSq)) +
        Math.abs(squareRank(move.to) - squareRank(enemyKingSq));
      kingProximityBonus = Math.max(0, 8 - dist) * 6;
    }

    // Center control bonus (d4, e4, d5, e5)
    const f = squareFile(move.to);
    const r = squareRank(move.to);
    const isCenter = f >= 2 && f <= 5 && r >= 2 && r <= 5 ? 12 : 0;

    let styleBonus = 0;
    // King Attack weight
    styleBonus += (meta.weights.kingAttack - 1.0) * (kingProximityBonus + (givesCheck ? 45 : 0));
    // Tactical tension weight (prefers keeping pieces on board & sharp checks/sacrifices)
    styleBonus +=
      (meta.weights.tacticalTension - 1.0) *
      ((givesCheck ? 30 : 0) + (isCapture ? 15 : 10) - materialTraded * 8);
    // Solidity weight (prefers castling, center, avoiding dubious sacrifices)
    const isCastle = san === "O-O" || san === "O-O-O";
    styleBonus += (meta.weights.solidity - 1.0) * ((isCastle ? 45 : 0) + isCenter);
    // Simplification / Grinder weight (prefers clean trades, especially when ahead)
    const aheadBonus = beforeMyMat >= beforeEnemyMat ? 1.4 : 0.7;
    styleBonus += (meta.weights.simplification - 1.0) * (materialTraded * 14 * aheadBonus);

    // Small human jitter inversely proportional to Elo
    const jitterAmplitude = Math.max(4, Math.round((3200 - eloClamped) / 35));
    const jitter = (Math.random() - 0.5) * jitterAmplitude;

    const finalScore = cand.evalCpMover + styleBonus + jitter;
    return { cand, san, score: finalScore };
  });

  scored.sort((a, b) => b.score - a.score);
  const chosen = scored[0]!;
  const lines = FLAVOR_LINES[bot.playstyle];
  const flavorLine = lines[Math.floor(Math.random() * lines.length)]!;

  return {
    uci: chosen.cand.uci,
    san: chosen.san,
    flavorLine,
  };
}
