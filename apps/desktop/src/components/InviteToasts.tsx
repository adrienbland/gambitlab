import { Swords, X } from "lucide-react";
import type { SocialInvite } from "../bridge/social";
import { Avatar, Btn } from "./ui";

/** Game invites from friends, in a corner: they never cover the board for long. */
export function InviteToasts({
  invites,
  onJoin,
  onDecline,
}: {
  invites: SocialInvite[];
  onJoin: (i: SocialInvite) => void;
  onDecline: (i: SocialInvite) => void;
}) {
  if (!invites.length) return null;
  return (
    <div className="fixed z-[60] bottom-20 sm:bottom-4 right-3 left-3 sm:left-auto sm:w-80 space-y-2" aria-live="polite">
      {invites.slice(0, 3).map((i) => (
        <div key={i.id} className="rounded-2xl bg-zinc-900 border border-amber-500/40 shadow-2xl p-3 space-y-2">
          <div className="flex items-center gap-2.5">
            <Avatar avatar={i.from.avatar} color={i.from.color} photo={i.from.photo} size="w-9 h-9" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white">
                <strong>{i.from.name}</strong> t'invite à jouer
              </p>
              <p className="text-xs text-zinc-400 truncate">
                Salle {i.roomCode}
                {i.modeName ? ` · ${i.modeName}` : ""}
              </p>
            </div>
            <button type="button" title="Refuser" className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-800" onClick={() => onDecline(i)}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Btn kind="primary" className="!py-2" onClick={() => onJoin(i)}>
              <Swords className="w-4 h-4" /> Rejoindre
            </Btn>
            <Btn className="!py-2" onClick={() => onDecline(i)}>
              Refuser
            </Btn>
          </div>
        </div>
      ))}
    </div>
  );
}
