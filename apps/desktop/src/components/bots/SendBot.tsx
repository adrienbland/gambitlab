import { useEffect, useState } from "react";
import { Check, Loader2, Send, X } from "lucide-react";
import { levelOf, type MadeBot } from "@gambitlab/protocol";
import { sendBot } from "../../bridge/bots";
import type { SocialFriend } from "../../bridge/social";
import { Avatar, Btn } from "../ui";
import { BotFace } from "./BotFace";
import { CountsSwitch } from "./Counts";
import { errText } from "./traits";

/** Sends a bot to friends: each gets it as a challenge, and plays it when they like */
export function SendBot({ serverUrl, bot, friends, counts, onCounts, onClose }: { serverUrl: string; bot: MadeBot; friends: SocialFriend[]; counts: boolean; onCounts: (v: boolean) => void; onClose: () => void }) {
  const [sent, setSent] = useState<Record<string, "busy" | "done">>({});
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  const send = async (f: SocialFriend) => {
    setSent((s) => ({ ...s, [f.id]: "busy" }));
    setError(null);
    try {
      await sendBot(serverUrl, bot.id, f.id, counts);
      setSent((s) => ({ ...s, [f.id]: "done" }));
    } catch (e) {
      setSent(({ [f.id]: _, ...rest }) => rest);
      setError(errText(e));
    }
  };
  return (
    <div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`Envoyer ${bot.name} défier un ami`} onClick={onClose}>
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <BotFace look={bot.look} mood="happy" className="w-14 h-14 shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-xl text-white break-words leading-tight">Envoyer {bot.name}</h2>
            <p className="text-sm text-zinc-400">Niveau {levelOf(bot.xp)}. Ton ami l'affronte quand il veut, pendant 7 jours.</p>
          </div>
          <button type="button" aria-label="Fermer" onClick={onClose} className="self-start p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        {friends.length > 0 ? (
          <>
            <CountsSwitch value={counts} onChange={onCounts} />
            {counts && !bot.learning && <p className="text-sm text-amber-300">Son apprentissage est en pause : la partie ne comptera pas.</p>}
            <ul className="divide-y divide-white/5">
              {friends.map((f) => (
                <li key={f.id} className="flex items-center gap-3 py-2">
                  <Avatar avatar={f.avatar} color={f.color} photo={f.photo} size="w-9 h-9" />
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold text-white truncate">{f.name}</span>
                    {f.status !== "offline" && <span className="block text-xs text-emerald-400">En ligne</span>}
                  </span>
                  <Btn className="!py-2" disabled={!!sent[f.id]} onClick={() => void send(f)}>
                    {sent[f.id] === "busy" ? <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> : sent[f.id] ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />} {sent[f.id] === "done" ? "Envoyé" : "Envoyer"}
                  </Btn>
                </li>
              ))}
            </ul>
            {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
          </>
        ) : (
          <p className="text-sm text-zinc-300">Tu n'as pas encore d'ami ici. Ajoute-en un depuis le bouton Amis, en haut de l'écran.</p>
        )}
      </div>
    </div>
  );
}
