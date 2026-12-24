import type { GameNode } from "@gambitlab/chess-core";
import { soundEngine } from "../../audio/sounds";

/** The sound of a move, as in a game (silent when the app is muted). */
export function moveSound(n: GameNode | null | undefined): void {
  if (!n) return;
  if (n.isCheck) soundEngine.playCheck();
  else if (n.isCastle) soundEngine.playCastle();
  else if (n.isCapture) soundEngine.playCapture();
  else soundEngine.playMove();
}
