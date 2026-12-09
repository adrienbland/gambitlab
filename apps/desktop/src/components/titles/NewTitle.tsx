import { useEffect, useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { TITLE_RARITIES, titleById, type MyTitlesResponse } from "@gambitlab/protocol";
import { authed } from "../../bridge/account";
import { TitleStage } from "./MythicFx";
import { TitleAura, TitleTag } from "./Titles";

/**
 * "Nouveau titre !": titles are earned on the server from the account save, so after each sync
 * the app asks which ones are earned and celebrates those it had not seen yet. The first check
 * on a device only remembers what is already earned (no flood of old titles).
 */
const seenKey = (accountId: string) => `gambitlab_titles_seen_v1:${accountId}`;
const loadSeen = (accountId: string): string[] | null => {
  try {
    const raw = localStorage.getItem(seenKey(accountId));
    return raw ? (JSON.parse(raw) as string[]) : null;
  } catch {
    return null;
  }
};
const saveSeen = (accountId: string, ids: string[]) => {
  try {
    localStorage.setItem(seenKey(accountId), JSON.stringify(ids));
  } catch {
    // shown again next time
  }
};

export function NewTitlePopup({
  serverUrl,
  accountId,
  check,
  avatar,
  onEquipped,
}: {
  serverUrl: string;
  accountId: string | null;
  /** Bumped after each sync: time to look again */
  check: number;
  /** The player's avatar, shown with the new title's aura */
  avatar: ReactNode;
  onEquipped: (id: string) => void;
}) {
  const [queue, setQueue] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!accountId) return;
    let stop = false;
    void authed<MyTitlesResponse>(serverUrl, "/api/me/titles")
      .then((r) => {
        if (stop) return;
        const earned = r.titles.filter((t) => t.earned).map((t) => t.id);
        const seen = loadSeen(accountId);
        if (!seen) return saveSeen(accountId, earned);
        const fresh = earned.filter((id) => !seen.includes(id) && titleById(id));
        if (fresh.length) setQueue((q) => [...q, ...fresh.filter((id) => !q.includes(id))]);
      })
      .catch(() => {});
    return () => {
      stop = true;
    };
  }, [serverUrl, accountId, check]);

  const id = queue[0];
  const t = titleById(id);
  if (!accountId || !id || !t) return null;
  const done = () => {
    saveSeen(accountId, [...(loadSeen(accountId) ?? []), id]);
    setQueue((q) => q.slice(1));
  };
  const wear = async () => {
    setBusy(true);
    try {
      await authed(serverUrl, "/api/me/title", { method: "PUT", body: JSON.stringify({ id }) });
      onEquipped(id);
    } catch {
      // the collection can still equip it
    }
    setBusy(false);
    done();
  };
  const rare = t.rarity === "mythique" || t.rarity === "legendaire";
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-label="Nouveau titre">
      <div className={`new-title new-title-${t.rarity} relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 p-6 text-center shadow-2xl`}>
        {rare && <TitleStage key={id} id={id} ax={50} ay={34} />}
        <div className="relative z-10 space-y-4">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
            <Sparkles className="w-4 h-4" /> Nouveau titre
          </p>
          <div className="flex justify-center py-2">
            <TitleAura id={id}>{avatar}</TitleAura>
          </div>
          <div className="space-y-1">
            <TitleTag id={id} className="text-2xl" />
            <p className="text-xs uppercase tracking-wider text-zinc-500">{TITLE_RARITIES.find((r) => r.id === t.rarity)?.label}</p>
          </div>
          <p className="text-sm text-zinc-300">{t.how}</p>
          <div className="grid gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void wear()}
              className="w-full rounded-xl bg-amber-500 px-4 py-3 font-bold text-white hover:bg-amber-600 disabled:opacity-60"
            >
              Porter ce titre
            </button>
            <button type="button" onClick={done} className="w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:bg-white/5">
              {queue.length > 1 ? `Plus tard (encore ${queue.length - 1})` : "Plus tard"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
