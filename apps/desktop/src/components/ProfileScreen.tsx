import { useState } from "react";
import { Link2, RefreshCw, Unlink } from "lucide-react";
import type { AppSettings, SavedGameRecord } from "../bridge/storage";
import { computeStats } from "../bridge/storage";
import { SyncCard } from "./SyncCard";
import { AccountCard } from "./AccountCard";
import { removePhoto, uploadPhoto, type Account } from "../bridge/account";
import { Avatar, AVATAR_COLORS, AVATARS, Btn, Card, Field, INPUT, Toggle } from "./ui";
import { TitleAura, TitleButton, TitlePicker } from "./titles/Titles";
import { PseudoEditor } from "./PseudoEditor";

export function ProfileScreen({
  settings,
  update,
  games,
  onSync,
  serverUrl,
  onDeviceSync,
  account,
  onAccountChange,
  accountNotice,
  onShowPage,
}: {
  /** Opens the player's own page, as their friends see it */
  onShowPage?: () => void;
  accountNotice?: string | null;
  account: Account | null;
  onAccountChange: (a: Account | null) => void;
  settings: AppSettings;
  update: (patch: Partial<AppSettings>) => void;
  games: SavedGameRecord[];
  /** Links/syncs an account; returns how many games are new */
  onSync: (username: string) => Promise<number>;
  serverUrl: string;
  onDeviceSync: () => Promise<void>;
}) {
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoMsg, setPhotoMsg] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [picker, setPicker] = useState(false);
  const stats = computeStats(games);
  const winRate = stats.games ? Math.round(((stats.wins + stats.draws / 2) / stats.games) * 100) : 0;

  const sync = async (name: string) => {
    if (!name.trim()) return;
    setBusy(true);
    setMessage(null);
    try {
      const added = await onSync(name.trim());
      setMessage(
        added > 0 ? `${added} nouvelle(s) partie(s) enregistrée(s).` : "Tout est déjà à jour.",
      );
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Synchronisation impossible.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-full grid md:grid-cols-2 gap-5 items-start">
      {picker && account && (
        <TitlePicker serverUrl={serverUrl} onClose={() => setPicker(false)} onEquipped={(id) => onAccountChange({ ...account, title: id })} />
      )}

      <Card>
        <div className="flex items-center gap-4 mb-3">
          <TitleAura id={account?.title}>
            <Avatar avatar={settings.avatar} color={settings.avatarColor} photo={account?.photo} size="w-16 h-16" />
          </TitleAura>
          <div>
            <h1 className="text-xl font-bold text-white">{settings.name || "Joueur"}</h1>
            {account && <TitleButton id={account.title} onOpen={() => setPicker(true)} />}
            <p className="text-sm text-zinc-400">
              Ton profil, visible par tes adversaires en multijoueur.
            </p>
            {onShowPage && (
              <button type="button" onClick={onShowPage} className="mt-1 text-sm font-semibold text-amber-300 hover:text-amber-200 underline-offset-4 hover:underline">
                Voir ma page
              </button>
            )}
          </div>
        </div>

        <Field label="Pseudo">
          {account ? (
            <PseudoEditor
              serverUrl={serverUrl}
              account={account}
              onChanged={(next) => {
                onAccountChange({ ...account, ...next });
                update({ name: next.name });
              }}
            />
          ) : (
            <input className={INPUT} maxLength={20} value={settings.name} onChange={(e) => update({ name: e.target.value })} />
          )}
        </Field>

        <div className="py-2 space-y-2">
          <span className="block text-sm text-zinc-100">Avatar</span>
          <div className="flex flex-wrap gap-2">
            {account?.photo && (
              <button
                type="button"
                title="Ma photo"
                onClick={() => update({ avatar: "photo" })}
                className={`rounded-xl ring-2 transition ${
                  settings.avatar === "photo" ? "ring-white" : "ring-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Avatar avatar="photo" color={settings.avatarColor} photo={account.photo} />
              </button>
            )}
            {Object.keys(AVATARS).map((id) => (
              <button
                key={id}
                type="button"
                title={id}
                onClick={() => update({ avatar: id })}
                className={`rounded-xl ring-2 transition ${
                  settings.avatar === id ? "ring-white" : "ring-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Avatar avatar={id} color={settings.avatarColor} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {Object.entries(AVATAR_COLORS).map(([id, cls]) => (
              <button
                key={id}
                type="button"
                title={id}
                onClick={() => update({ avatarColor: id })}
                className={`w-7 h-7 rounded-full ring-2 ${cls} ${
                  settings.avatarColor === id ? "ring-white" : "ring-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="py-2 space-y-1.5">
          <span className="block text-sm text-zinc-100">Ma photo</span>
          {account ? (
            <>
              <div className="flex flex-wrap gap-2">
                <label className={`px-3 py-2 rounded-xl text-sm border border-zinc-700 hover:border-zinc-500 cursor-pointer ${photoBusy ? "opacity-50 pointer-events-none" : ""}`}>
                  {account.photo ? "Changer la photo" : "Ajouter une photo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      setPhotoBusy(true);
                      setPhotoMsg(null);
                      void uploadPhoto(serverUrl, file)
                        .then((a) => {
                          onAccountChange(a);
                          update({ avatar: "photo" });
                          setPhotoMsg("Photo enregistrée : tes amis et tes adversaires la voient.");
                        })
                        .catch((err: unknown) => setPhotoMsg(err instanceof Error ? err.message : String(err)))
                        .finally(() => setPhotoBusy(false));
                    }}
                  />
                </label>
                {account.photo && (
                  <button
                    type="button"
                    disabled={photoBusy}
                    onClick={() => {
                      setPhotoBusy(true);
                      void removePhoto(serverUrl)
                        .then((a) => {
                          onAccountChange(a);
                          if (settings.avatar === "photo") update({ avatar: "knight" });
                          setPhotoMsg("Photo retirée.");
                        })
                        .catch((err: unknown) => setPhotoMsg(err instanceof Error ? err.message : String(err)))
                        .finally(() => setPhotoBusy(false));
                    }}
                    className="px-3 py-2 rounded-xl text-sm text-zinc-400 hover:text-red-300"
                  >
                    Retirer
                  </button>
                )}
              </div>
              <p className="text-xs text-zinc-500">
                Recadrée en carré et allégée sur ton appareil ; les informations cachées de la photo (lieu, appareil) sont retirées. Pas de photo choquante ou de quelqu'un d'autre.
              </p>
            </>
          ) : (
            <p className="text-xs text-zinc-500">Connecte-toi (carte Compte, plus bas) pour mettre ta propre photo.</p>
          )}
          {photoMsg && <p className="text-xs text-amber-300">{photoMsg}</p>}
        </div>

        <Field label="Présentation">
          <input
            className={INPUT}
            maxLength={160}
            placeholder="Quelques mots sur toi"
            value={settings.bio}
            onChange={(e) => update({ bio: e.target.value })}
          />
        </Field>
        <Field label="Ouverture préférée">
          <input
            className={INPUT}
            maxLength={60}
            placeholder="Ex : Sicilienne, Londres..."
            value={settings.favoriteOpening}
            onChange={(e) => update({ favoriteOpening: e.target.value })}
          />
        </Field>
      </Card>

      <div className="space-y-5">
        <Card>
          <h2 className="font-bold text-white mb-3">Mes statistiques GambitLab</h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {(
              [
                ["Parties", stats.games],
                ["Victoires", stats.wins],
                ["Nulles", stats.draws],
                ["Défaites", stats.losses],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="rounded-xl bg-zinc-950 p-3">
                <div className="text-xl font-bold text-white">{value}</div>
                <div className="text-xs text-zinc-400">{label}</div>
              </div>
            ))}
          </div>
          {stats.games > 0 && (
            <p className="text-sm text-zinc-400 mt-3">Réussite : {winRate} %</p>
          )}
          <div className="mt-3">
            <Toggle
              label="Montrer mes dernières parties à mes amis"
              value={settings.shareGames !== false}
              onChange={(v) => update({ shareGames: v })}
            />
          </div>
        </Card>

        <AccountCard serverUrl={serverUrl} name={settings.name} account={account} onChange={onAccountChange} notice={accountNotice} />

        <SyncCard serverUrl={serverUrl} onSync={onDeviceSync} />

        <Card>
          <h2 className="font-bold text-white mb-1">Compte Chess.com</h2>
          {settings.chesscom ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {settings.chesscom.avatar && (
                  <img src={settings.chesscom.avatar} alt="" className="w-12 h-12 rounded-xl" />
                )}
                <div>
                  <div className="font-semibold text-white">{settings.chesscom.username}</div>
                  <div className="text-sm text-zinc-400">
                    Bullet {settings.chesscom.ratings.bullet ?? "–"} · Blitz{" "}
                    {settings.chesscom.ratings.blitz ?? "–"} · Rapide{" "}
                    {settings.chesscom.ratings.rapid ?? "–"}
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
                Dernière synchro : {new Date(settings.chesscom.syncedAt).toLocaleString("fr-FR")}.
                Tes parties sont enregistrées sur cet appareil.
              </p>
              <div className="flex gap-2">
                <Btn
                  kind="primary"
                  disabled={busy}
                  onClick={() => void sync(settings.chesscom!.username)}
                >
                  <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> Synchroniser
                </Btn>
                <Btn onClick={() => update({ chesscom: null })}>
                  <Unlink className="w-4 h-4" /> Délier
                </Btn>
              </div>
              <Toggle
                label="Montrer mon compte à mes adversaires"
                value={settings.shareChessCom}
                onChange={(v) => update({ shareChessCom: v })}
              />
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-zinc-400">
                Entre ton pseudo : tes dernières parties et tes classements sont enregistrés ici, sans
                mot de passe.
              </p>
              <div className="flex gap-2">
                <input
                  className={INPUT}
                  placeholder="Pseudo Chess.com"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void sync(username);
                  }}
                />
                <Btn kind="primary" disabled={busy} onClick={() => void sync(username)}>
                  <Link2 className="w-4 h-4" /> {busy ? "..." : "Lier"}
                </Btn>
              </div>
            </div>
          )}
          {message && <p className="text-sm text-amber-300 mt-3">{message}</p>}
        </Card>
      </div>
    </div>
  );
}
