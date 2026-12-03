import type { CriticalBlunderPuzzle } from "@gambitlab/protocol";
import { describeMove, frenchSan, GameTree } from "@gambitlab/chess-core";

/** The move played in a diagnostic position (older reports only kept its notation). */
export function playedUciOf(p: CriticalBlunderPuzzle): string | null {
  if (p.playedUci) return p.playedUci;
  return new GameTree(p.fenBefore).playSan(p.playedSan)?.uci ?? null;
}

/** That move in plain words, e.g. "La dame d1 prend le pion en a4". */
export function playedTextOf(p: CriticalBlunderPuzzle): string {
  const uci = playedUciOf(p);
  return uci ? describeMove(p.fenBefore, uci) : frenchSan(p.playedSan);
}

/** What the mistake cost, in chances of winning when known. */
export function costOf(p: CriticalBlunderPuzzle): string {
  if (p.winBefore != null && p.winAfter != null) return `Tes chances de gagner : ${p.winBefore} % → ${p.winAfter} %`;
  return p.evalDropPawns >= 20 ? "Une position gagnante laissée filer" : "Un gros écart avec le meilleur coup";
}
