import { X } from "lucide-react";
import type { PlayerProfile } from "@gambitlab/protocol";
import { Avatar } from "./ui";

export function ProfileModal({
  name,
  profile,
  onClose,
}: {
  name: string;
  profile: PlayerProfile;
  onClose: () => void;
}) {
  const { games, wins, draws, losses } = profile.stats;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-white/10 p-6 space-y-5 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <Avatar avatar={profile.avatar} color={profile.color} photo={profile.photo} size="w-16 h-16" />
          <div className="min-w-0 flex-1">
            <div className="text-lg font-bold text-white truncate">{name}</div>
            {profile.bio && <p className="text-sm text-zinc-400">{profile.bio}</p>}
          </div>
          <button type="button" title="Fermer" onClick={onClose} className="self-start text-zinc-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {(
            [
              ["Parties", games],
              ["Victoires", wins],
              ["Nulles", draws],
              ["Défaites", losses],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="rounded-xl bg-zinc-950 p-2.5">
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-[11px] text-zinc-400">{label}</div>
            </div>
          ))}
        </div>

        {profile.favoriteOpening && (
          <p className="text-sm text-zinc-300">
            Ouverture préférée : <strong>{profile.favoriteOpening}</strong>
          </p>
        )}
        {profile.chesscom && (
          <p className="text-sm text-zinc-300">
            Chess.com : <strong>{profile.chesscom.username}</strong> · Bullet{" "}
            {profile.chesscom.bullet ?? "–"} · Blitz {profile.chesscom.blitz ?? "–"} · Rapide{" "}
            {profile.chesscom.rapid ?? "–"}
          </p>
        )}
      </div>
    </div>
  );
}
