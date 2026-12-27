import type { ReactNode } from "react";
import { Handshake, RotateCcw, Search, Trophy, X } from "lucide-react";
import { Btn } from "./ui";

export interface GameOverProps {
  result: "win" | "loss" | "draw" | null;
  reason: string;
  details: string[];
  onAnalyze: () => void;
  onNew: () => void;
  /** Label of the onNew button (default "Nouvelle partie") */
  newLabel?: string;
  onClose: () => void;
  rematch?: { label: string; disabled?: boolean; notice?: string; run: () => void };
  /** One extra line (story: the accuracy bonus) */
  badge?: string;
  /** More to read (what a made bot learned) */
  children?: ReactNode;
}

const TITLE = { win: "Victoire !", loss: "Défaite", draw: "Match nul" } as const;

/** Over the board when a game ends; closing it leaves the final position visible. */
export function GameOver({ result, reason, details, onAnalyze, onNew, newLabel, onClose, rematch, badge, children }: GameOverProps) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center rounded-xl bg-black/60 p-3">
      <div
        role="dialog"
        aria-label="Fin de partie"
        className="game-over relative w-full max-w-sm rounded-3xl bg-zinc-900 border border-white/15 p-5 text-center shadow-2xl space-y-3"
      >
        <button
          type="button"
          title="Voir l'échiquier"
          onClick={onClose}
          className="absolute right-3 top-3 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
        <div
          className={`mx-auto w-12 h-12 rounded-2xl flex items-center justify-center ${
            result === "win" ? "bg-amber-500 text-white" : "bg-zinc-800 text-zinc-300"
          }`}
        >
          {result === "draw" ? <Handshake className="w-6 h-6" /> : <Trophy className="w-6 h-6" />}
        </div>
        <div>
          <p className="font-display text-3xl text-white">{result ? TITLE[result] : "Partie terminée"}</p>
          <p className="text-sm text-zinc-300">{reason}</p>
          {details.length > 0 && <p className="text-xs text-zinc-500 mt-1">{details.join(" · ")}</p>}
        </div>
        {badge && <p className="text-sm text-amber-300 rounded-xl bg-amber-500/10 border border-amber-500/20 px-3 py-2">{badge}</p>}
        {children}
        {rematch?.notice && <p className="text-sm text-emerald-300">{rematch.notice}</p>}
        <div className="grid gap-2">
          <Btn kind="primary" onClick={onAnalyze}>
            <Search className="w-4 h-4" /> Analyser la partie
          </Btn>
          {rematch && (
            <Btn disabled={rematch.disabled} onClick={rematch.run}>
              <RotateCcw className="w-4 h-4" /> {rematch.label}
            </Btn>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Btn kind="ghost" onClick={onNew}>
              {newLabel ?? "Nouvelle partie"}
            </Btn>
            <Btn kind="ghost" onClick={onClose}>
              Voir l'échiquier
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
