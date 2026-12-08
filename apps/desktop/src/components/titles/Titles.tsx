import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Check, ChevronDown, Lock, X } from "lucide-react";
import { TITLE_RARITIES, TITLES, titleById, type MyTitlesResponse, type TitleRarity, type TitleStatus } from "@gambitlab/protocol";
import { authed } from "../../bridge/account";
import { AvatarFx, MythicHalo } from "./MythicFx";
import { fxOf, fxVars } from "./fx";

/**
 * Titles: the tag shown under a name (styled by rarity, animated for the rarest), the aura
 * around the avatar of a legendary or mythic title, and the collection to pick one.
 */

const RARITY_LABEL: Record<TitleRarity, string> = Object.fromEntries(TITLE_RARITIES.map((r) => [r.id, r.label])) as Record<TitleRarity, string>;

export const rarityOf = (id: string | null | undefined): TitleRarity | null => titleById(id)?.rarity ?? null;

/** A title under a name: its colours and effects come from its rarity */
export function TitleTag({ id, className = "", locked = false }: { id: string | null | undefined; className?: string; locked?: boolean }) {
  const t = titleById(id);
  if (!t) return null;
  return (
    <span
      className={`title-tag title-${t.rarity} ${locked ? "title-locked" : ""} ${className}`}
      data-text={t.label}
      style={fxVars(fxOf(t.id)) as CSSProperties}
    >
      {t.label}
    </span>
  );
}

/** The aura of the rarest titles around an avatar (profile, friends, games) */
export function TitleAura({ id, children, small = false }: { id: string | null | undefined; children: ReactNode; small?: boolean }) {
  const fx = fxOf(id);
  if (!fx) return <>{children}</>;
  return (
    <span className={`aura aura-${fx.mythic ? "mythique" : "legendaire"}${small ? " aura-sm" : " aura-lg"}`} style={fxVars(fx) as CSSProperties}>
      {children}
      {fx.mythic && <MythicHalo small={small} />}
      {fx.mythic && !small && <span className="mh-ground" aria-hidden="true" />}
      {fx.adorn.length > 0 && <AvatarFx fx={fx} small={small} />}
    </span>
  );
}

/** The name line of the profile: the worn title and the arrow that opens the collection */
export function TitleButton({ id, onOpen }: { id: string | null | undefined; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group inline-flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 -mx-1.5 hover:bg-white/5"
      aria-label="Choisir un titre"
    >
      {id && titleById(id) ? <TitleTag id={id} className="text-sm" /> : <span className="text-sm text-zinc-500">Choisir un titre</span>}
      <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300" />
    </button>
  );
}

/** The whole collection, by rarity: earned ones can be worn, locked ones say how to get them */
export function TitlePicker({
  serverUrl,
  onClose,
  onEquipped,
}: {
  serverUrl: string;
  onClose: () => void;
  onEquipped: (id: string | null) => void;
}) {
  const [data, setData] = useState<MyTitlesResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    authed<MyTitlesResponse>(serverUrl, "/api/me/titles")
      .then((d) => {
        setData(d);
        setSelected(d.equipped);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Titres indisponibles."));
  }, [serverUrl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const status = useMemo(() => new Map((data?.titles ?? []).map((t) => [t.id, t])), [data]);
  const earned = (data?.titles ?? []).filter((t) => t.earned).length;

  const equip = async (id: string | null) => {
    setBusy(true);
    setError(null);
    try {
      await authed(serverUrl, "/api/me/title", { method: "PUT", body: JSON.stringify({ id }) });
      setData((d) => (d ? { ...d, equipped: id } : d));
      onEquipped(id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Impossible d'équiper ce titre.");
    } finally {
      setBusy(false);
    }
  };

  const sel = titleById(selected);
  const selStatus = selected ? status.get(selected) : undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mes titres"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden"
      >
        <header className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <div className="flex-1">
            <h2 className="font-display text-2xl text-white">Mes titres</h2>
            <p className="text-sm text-zinc-400">
              {data ? `${earned} sur ${TITLES.length} obtenus.` : "Chargement..."} Clique sur un titre pour voir comment l'obtenir.
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-white/5 text-zinc-400" aria-label="Fermer">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {error && <p className="text-sm text-red-300">{error}</p>}
          {TITLE_RARITIES.map((r) => {
            const list = TITLES.filter((t) => t.rarity === r.id);
            const got = list.filter((t) => status.get(t.id)?.earned).length;
            return (
              <section key={r.id} className="space-y-2">
                <h3 className="flex items-center gap-2">
                  <span className={`title-tag title-${r.id} text-xs uppercase tracking-[0.16em]`} data-text={r.label}>
                    {r.label}
                  </span>
                  <span className="text-xs text-zinc-500 tabular-nums">
                    {got} / {list.length}
                  </span>
                </h3>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((t) => {
                    const s = status.get(t.id);
                    const on = data?.equipped === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelected(t.id)}
                        className={`title-card title-card-${t.rarity} text-left rounded-2xl border px-3 py-2.5 transition ${
                          selected === t.id ? "border-white/40 bg-white/[0.06]" : "border-white/10 hover:border-white/25 bg-white/[0.02]"
                        } ${s?.earned ? "" : "opacity-60"}`}
                      >
                        <span className="flex items-center gap-2">
                          {!s?.earned && <Lock className="w-3.5 h-3.5 text-zinc-500 shrink-0" />}
                          <TitleTag id={t.id} locked={!s?.earned} className="text-sm truncate" />
                          {on && <Check className="w-4 h-4 text-emerald-400 ml-auto shrink-0" />}
                        </span>
                        <Progress s={s} />
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <footer className="border-t border-white/10 px-5 py-4 flex flex-wrap items-center gap-3 bg-zinc-900/60">
          {sel ? (
            <>
              <div className="flex-1 min-w-[14rem] space-y-0.5">
                <p className="flex items-center gap-2">
                  <TitleTag id={sel.id} className="text-base" />
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                    {RARITY_LABEL[sel.rarity]}
                    {fxOf(sel.id) && ` · effet « ${fxOf(sel.id)!.name} »`}
                  </span>
                </p>
                <p className="text-sm text-zinc-300">
                  {selStatus?.earned ? "Obtenu. " : "Comment l'obtenir : "}
                  {sel.how}
                </p>
              </div>
              {selStatus?.earned &&
                (data?.equipped === sel.id ? (
                  <button type="button" disabled={busy} onClick={() => void equip(null)} className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold text-sm">
                    Retirer le titre
                  </button>
                ) : (
                  <button type="button" disabled={busy} onClick={() => void equip(sel.id)} className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm">
                    Équiper
                  </button>
                ))}
            </>
          ) : (
            <p className="text-sm text-zinc-400">Choisis un titre : il s'affichera sous ton pseudo, sur ta page et en partie.</p>
          )}
        </footer>
      </div>
    </div>
  );
}

function Progress({ s }: { s?: TitleStatus }) {
  if (!s?.progress || s.earned) return null;
  const [cur, goal] = s.progress;
  return (
    <span className="mt-1.5 flex items-center gap-2">
      <span className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
        <span className="block h-full bg-zinc-400" style={{ width: `${Math.round((cur / goal) * 100)}%` }} />
      </span>
      <span className="text-[10px] text-zinc-500 tabular-nums">
        {cur.toLocaleString("fr-FR")} / {goal.toLocaleString("fr-FR")}
      </span>
    </span>
  );
}
