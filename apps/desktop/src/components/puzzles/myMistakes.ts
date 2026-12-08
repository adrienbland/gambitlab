import type { PuzzleData } from "@gambitlab/protocol";
import { loadSavedGames, type SavedGameRecord } from "../../bridge/storage";
import { allCachedReviews, keyOf } from "../../bridge/reviewCache";

/**
 * "Mes erreurs": every mistake and blunder of the player in their analysed games becomes a
 * puzzle. It starts on the opponent's move before the mistake; the answer is Stockfish's best
 * move. Solved ones are remembered on this device and come back last.
 */
export interface MistakePuzzle extends PuzzleData {
  /** Where it comes from, shown under the board */
  source: string;
  /** What the player played in the game */
  played: string;
  kind: "mistake" | "blunder";
}

const KEY = "gambitlab_my_mistakes_v1";

function solvedSet(): Record<string, number> {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, number>) ?? {};
  } catch {
    return {};
  }
}

export function markMistakeSolved(id: string): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...solvedSet(), [id]: Date.now() }));
  } catch {
    // not kept: it will come back
  }
}

export function myMistakes(games: SavedGameRecord[] = loadSavedGames()): { list: MistakePuzzle[]; solved: number } {
  const reviews = allCachedReviews();
  const done = solvedSet();
  const out: MistakePuzzle[] = [];
  for (const g of games) {
    if (!g.pgn || !g.playerColor || g.inProgress) continue;
    const review = reviews.get(keyOf(g.pgn));
    if (!review) continue;
    review.plies.forEach((p, i) => {
      if (p.mover !== g.playerColor || (p.classification !== "mistake" && p.classification !== "blunder")) return;
      const before = review.plies[i - 1];
      if (!before || !p.bestUci || p.bestUci === p.uci) return;
      const opp = g.playerColor === "white" ? g.blackName : g.whiteName;
      out.push({
        id: `m-${keyOf(g.pgn).slice(0, 10)}-${p.ply}`,
        fen: before.fenBefore,
        moves: [before.uci, p.bestUci],
        rating: 0,
        themes: [],
        source: `${opp ? `contre ${opp}` : "ta partie"}${g.playedAt ? `, le ${g.playedAt.split(" ")[0]}` : ""}, coup ${Math.floor(p.ply / 2) + 1}`,
        played: p.san,
        kind: p.classification,
      });
    });
  }
  // Not solved yet first (blunders before mistakes), then the oldest solved
  out.sort((a, b) => (done[a.id] ?? 0) - (done[b.id] ?? 0) || (a.kind === b.kind ? 0 : a.kind === "blunder" ? -1 : 1));
  return { list: out, solved: out.filter((p) => done[p.id]).length };
}

export const isSolved = (id: string) => !!solvedSet()[id];
