import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { GameTree } from "@gambitlab/chess-core";
import type { AppSettings } from "../bridge/storage";
import { Board2D } from "./Board2D";
import { moveSound } from "./lessons/sound";

const opening = () => {
  const t = new GameTree();
  for (const san of ["e4", "e5", "Nf3", "Nc6", "Bc4"]) t.playSan(san);
  return t;
};

/** Paramètres › Échiquier: a real board with the settings as they are, to try a move on. */
export function BoardPreview({ settings }: { settings: AppSettings }) {
  const [tree, setTree] = useState(opening);
  const [, bump] = useState(0);
  const node = tree.current;
  const status = useMemo(() => tree.getStatus(), [tree, node]);
  const dests = useMemo(() => tree.getLegalDests(), [tree, node]);
  return (
    <div className="flex sm:flex-col items-center gap-4 sm:gap-3">
      <div className="[--board:11rem] sm:[--board:20rem] w-[--board] shrink-0">
        <Board2D
          fen={node.fen}
          turnColor={status.turn}
          movableColor="both"
          orientation="white"
          dests={dests}
          lastMove={node.uci ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined}
          isCheck={status.isCheck}
          theme={settings.boardTheme}
          coordinates={settings.coordinates}
          showDests={settings.showDests}
          highlightLastMove={settings.highlightLastMove}
          animationMs={settings.animationMs}
          autoQueen={settings.autoQueen}
          marksOwner={tree}
          onMove={(uci) => {
            moveSound(tree.playUci(uci));
            bump((n) => n + 1);
          }}
        />
      </div>
      <div className="min-w-0 flex flex-col sm:flex-row sm:w-full items-start sm:items-center sm:justify-between gap-2 text-sm text-zinc-300">
        <span>Joue un coup pour essayer tes réglages.</span>
        <button type="button" onClick={() => setTree(opening())} className="inline-flex items-center gap-1.5 h-9 px-2.5 -ml-2.5 sm:ml-0 rounded-lg hover:bg-zinc-800 hover:text-white">
          <RotateCcw className="w-4 h-4" /> Remettre
        </button>
      </div>
    </div>
  );
}
