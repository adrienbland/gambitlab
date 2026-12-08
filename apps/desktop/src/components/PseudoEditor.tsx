import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { DEFAULT_PSEUDO, PSEUDO_CHANGE_DAYS, PSEUDO_MAX, pseudoError, tidyPseudo } from "@gambitlab/protocol";
import { authed, type Account } from "../bridge/account";
import { Btn, INPUT } from "./ui";

/**
 * The signed-in player's pseudo and #number. Changing it is a deliberate step: checked as you
 * type, then sent once (the server allows one change every PSEUDO_CHANGE_DAYS days).
 */
export function PseudoEditor({
  serverUrl,
  account,
  onChanged,
  forced = false,
}: {
  serverUrl: string;
  account: Account;
  onChanged: (a: Account) => void;
  /** The current pseudo breaks the rules: the editor is open and cannot be closed */
  forced?: boolean;
}) {
  const [editing, setEditing] = useState(forced);
  const [value, setValue] = useState(forced ? "" : account.name);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const free = forced || !!account.mustRename || account.name === DEFAULT_PSEUDO;
  const lockedUntil = !free && account.renameAfter && account.renameAfter > Date.now() ? account.renameAfter : null;
  const problem = value.trim() ? pseudoError(value) : null;

  const save = async () => {
    const name = tidyPseudo(value);
    if (pseudoError(name)) return;
    setBusy(true);
    setError(null);
    try {
      const next = await authed<Account>(serverUrl, "/api/me/name", { method: "PUT", body: JSON.stringify({ name }) });
      onChanged(next);
      setEditing(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Impossible de changer de pseudo.");
    }
    setBusy(false);
  };

  if (!editing)
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-lg font-bold text-white">
          {account.name}
          {account.tag && <span className="font-normal text-zinc-400">#{account.tag}</span>}
        </span>
        <Btn kind="ghost" className="!py-1.5 !text-sm" disabled={!!lockedUntil} onClick={() => (setValue(account.name), setEditing(true))}>
          <Pencil className="w-4 h-4" /> Changer
        </Btn>
        <p className="w-full text-xs text-zinc-500">
          {lockedUntil
            ? `Prochain changement possible le ${new Date(lockedUntil).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}.`
            : `Tes amis t'ajoutent avec ${account.name}#${account.tag ?? "…"}. Un changement de pseudo tous les ${PSEUDO_CHANGE_DAYS} jours.`}
        </p>
      </div>
    );

  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <div className="flex gap-2">
        <input
          className={INPUT}
          autoFocus
          maxLength={PSEUDO_MAX + 4}
          value={value}
          placeholder="Ton nouveau pseudo"
          aria-label="Nouveau pseudo"
          onChange={(e) => setValue(e.target.value)}
        />
        <Btn kind="primary" onClick={() => void save()} disabled={busy || !value.trim() || !!problem || tidyPseudo(value) === account.name}>
          <Check className="w-4 h-4" />
        </Btn>
        {!forced && (
          <Btn kind="ghost" onClick={() => (setEditing(false), setError(null))}>
            <X className="w-4 h-4" />
          </Btn>
        )}
      </div>
      <p className={`text-xs ${problem || error ? "text-red-300" : "text-zinc-500"}`}>
        {error ??
          problem ??
          (free
            ? "3 à 20 caractères. Ce changement est gratuit : il ne compte pas dans la limite."
            : `3 à 20 caractères. Ensuite, plus de changement pendant ${PSEUDO_CHANGE_DAYS} jours. Ton numéro reste le même s'il est libre.`)}
      </p>
    </form>
  );
}

/** Shown over the app when the account's pseudo breaks the rules */
export function MustRename({ serverUrl, account, onChanged }: { serverUrl: string; account: Account; onChanged: (a: Account) => void }) {
  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-label="Nouveau pseudo">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-zinc-900 p-6 space-y-4">
        <h2 className="font-display text-2xl text-white">Choisis un nouveau pseudo</h2>
        <p className="text-sm text-zinc-300">
          « {account.name} » ne respecte pas les règles des pseudos : lettres, chiffres, espace et _ - . ' seulement, de 3 à 20 caractères, sans
          mot réservé ni insulte. Ce changement est gratuit.
        </p>
        <PseudoEditor serverUrl={serverUrl} account={account} onChanged={onChanged} forced />
      </div>
    </div>
  );
}
