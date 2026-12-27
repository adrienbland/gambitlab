import { Swords, X } from "lucide-react";
import { levelOf, type BotInvite } from "@gambitlab/protocol";
import { Btn } from "../ui";
import { BotFace } from "./BotFace";

/** A bot sent by a friend, and the answer to give */
export function BotChallenge({ invite: i, onAnswer, onLater, busy, error, className = "" }: { invite: BotInvite; onAnswer: (play: boolean) => void; onLater?: () => void; /** A game is on: it can wait */ busy?: boolean; error: string | null; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/15 p-3 space-y-2 ${className}`}>
      <div className="flex items-center gap-2.5">
        <BotFace look={i.bot.look} mood="happy" className="w-12 h-12 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-white break-words">
            <strong>{i.from}</strong> t'envoie son bot <strong>{i.bot.name}</strong>
          </p>
          <p className="text-xs text-zinc-400">
            Niveau {levelOf(i.bot.xp)}, {i.counts ? "la partie compte pour lui" : "pour le fun"}
          </p>
        </div>
        {onLater && (
          <button type="button" aria-label="Plus tard" title="Plus tard" onClick={onLater} className="self-start p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-800">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn kind="primary" className="!py-2" disabled={busy} onClick={() => onAnswer(true)}>
          <Swords className="w-4 h-4" /> L'affronter
        </Btn>
        <Btn className="!py-2" onClick={() => onAnswer(false)}>
          Refuser
        </Btn>
      </div>
      {busy && <p className="text-xs text-zinc-400">Termine d'abord ta partie.</p>}
      {error && <p className="text-xs text-red-300" role="alert">{error}</p>}
    </div>
  );
}
