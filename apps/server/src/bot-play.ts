import type { BotBrain, BotMoveResponse, BotPlaystyle } from "@gambitlab/protocol";
import { bookMove, brainMoves, chooseBotMove, GameTree, phaseElo, phaseOf, pickBrainMove, type AnalyzeFn, type BotBook, type BrainMove } from "@gambitlab/chess-core";
import type { MaiaApi } from "./maia.js";

/** One who plays: a bot made by a player (its brain), or a resident of the domain (its style) */
export type Fighter = { elo: number; brain: BotBrain; books: BotBook[] } | { elo: number; playstyle: BotPlaystyle };

/** Deep enough for the level: a weak bot must not see what a strong one sees */
const depthOf = (elo: number) => (elo < 1200 ? 6 : elo < 2000 ? 8 : elo < 2400 ? 11 : 14);

/** The position as a made bot sees it: Stockfish's best moves and Maia's habits */
export async function look(analyze: AnalyzeFn, maia: MaiaApi, fen: string, brain: BotBrain, elo: number): Promise<{ moves: BrainMove[]; cpWhite: number }> {
  const [found, human] = await Promise.all([
    analyze(fen, depthOf(elo), elo < 2000 ? 12 : 8),
    maia.chances(fen, brain.net ?? elo),
  ]);
  const sign = found.turn === "white" ? 1 : -1;
  return {
    moves: brainMoves(fen, found.lines.map((l) => ({ uci: l.bestUci, cp: l.evalCpWhite * sign })), human),
    cpWhite: found.lines[0]?.evalCpWhite ?? 0,
  };
}

/** The move of a fighter, whoever it is */
export async function fighterMove(analyze: AnalyzeFn, maia: MaiaApi, who: Fighter, fen: string, movesSan: string[]): Promise<BotMoveResponse> {
  if (!("brain" in who)) return chooseBotMove(analyze, { fen, movesSan, bot: { engine: "maia2", elo: who.elo, adaptive: false, playstyle: who.playstyle } });
  const uci = Math.random() < who.brain.loyalty ? bookMove(who.books, fen) : null;
  const known = uci ? new GameTree(fen).playUci(uci) : null;
  if (known?.uci) {
    const after = await analyze(known.fen, 8, 1).catch(() => null);
    return { uci: known.uci, san: known.san ?? "", evalCpWhite: after?.lines[0]?.evalCpWhite ?? 0, source: "opening_book", flavorLine: "" };
  }
  const elo = phaseElo(who.brain, who.elo, phaseOf(fen));
  const { moves, cpWhite } = await look(analyze, maia, fen, who.brain, elo);
  const pick = pickBrainMove(who.brain, who.elo, fen, moves);
  const node = pick ? new GameTree(fen).playUci(pick.uci) : null;
  if (!pick || !node?.uci) throw new Error("Aucun coup possible.");
  return { uci: node.uci, san: node.san ?? "", evalCpWhite: cpWhite - (fen.split(" ")[1] === "b" ? -1 : 1) * pick.loss, source: "style_engine", flavorLine: "" };
}

export interface PlayedGame {
  result: "white" | "black" | "draw";
  reason: string;
  sans: string[];
}
/** Beyond this the game is decided by the engine: bots do not tire */
const MAX_PLIES = 240;

/** A whole game between two fighters; `onMove` after each move (true stops it) */
export async function playGame(analyze: AnalyzeFn, maia: MaiaApi, white: Fighter, black: Fighter, onMove?: (sans: string[]) => boolean | void): Promise<PlayedGame | null> {
  const t = new GameTree();
  const sans: string[] = [];
  for (;;) {
    const st = t.getStatus();
    if (st.isCheckmate) return { result: st.turn === "white" ? "black" : "white", reason: "échec et mat", sans };
    if (st.isGameOver)
      return { result: "draw", reason: st.isStalemate ? "pat" : st.isThreefoldRepetition ? "répétition" : st.isFiftyMoves ? "50 coups" : "matériel insuffisant", sans };
    if (sans.length >= MAX_PLIES) {
      const cp = (await analyze(t.current.fen, 12, 1)).lines[0]?.evalCpWhite ?? 0;
      return { result: cp > 250 ? "white" : cp < -250 ? "black" : "draw", reason: "décision du moteur", sans };
    }
    const move = await fighterMove(analyze, maia, st.turn === "white" ? white : black, t.current.fen, sans);
    const node = t.playUci(move.uci);
    if (!node?.san) throw new Error(`Coup impossible : ${move.uci}`);
    sans.push(node.san);
    if (onMove?.(sans)) return null;
  }
}
