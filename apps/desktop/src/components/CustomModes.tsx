import { useState } from "react";
import { Bot, Copy, Pencil, Pin, PinOff, Search, Trash2, Users } from "lucide-react";
import { BOT_PLAYSTYLE_CATALOG } from "@gambitlab/protocol";
import type { AppSettings } from "../bridge/storage";
import { clockLabel } from "./MatchOptions";
import { Card, INPUT } from "./ui";

const BOT_KEYS = [
  "botElo",
  "botPlaystyle",
  "botMinutes",
  "botIncrement",
  "botColor",
  "botFen",
  "botHints",
  "botTakeback",
  "botCoach",
  "botDelayMs",
  "showEvalInMatch",
] as const;
const MP_KEYS = ["mpMinutes", "mpIncrement", "mpColor", "mpFen"] as const;

export interface CustomMode {
  id: string;
  name: string;
  kind: "bot" | "multiplayer";
  /** The rules: the same fields as the settings of the launch screen */
  rules: Partial<AppSettings>;
  uses: number;
  pinned?: boolean;
  createdAt: number;
}

/** Today's settings of the bot or friend card, as a new mode. */
export function newMode(kind: CustomMode["kind"], name: string, s: AppSettings): CustomMode {
  const keys = kind === "bot" ? BOT_KEYS : MP_KEYS;
  return {
    id: `mode_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim().slice(0, 40),
    kind,
    rules: Object.fromEntries(keys.map((k) => [k, s[k]])) as Partial<AppSettings>,
    uses: 0,
    createdAt: Date.now(),
  };
}

const COLOR = { white: "Blancs", black: "Noirs", random: "Couleur au hasard" } as const;

export function describeMode(m: CustomMode): string {
  const r = m.rules;
  const parts =
    m.kind === "bot"
      ? [
          `${r.botElo} Elo`,
          r.botPlaystyle ? BOT_PLAYSTYLE_CATALOG[r.botPlaystyle]?.label : undefined,
          clockLabel(r.botMinutes ?? 0, r.botIncrement ?? 0),
          r.botColor ? COLOR[r.botColor] : undefined,
          r.botFen ? "position perso" : undefined,
          r.botCoach === false ? "sans coach" : undefined,
          r.botHints === false ? "sans indices" : undefined,
          r.botTakeback === false ? "sans reprise" : undefined,
        ]
      : [
          clockLabel(r.mpMinutes ?? 0, r.mpIncrement ?? 0),
          r.mpColor ? COLOR[r.mpColor] : undefined,
          r.mpFen ? "position perso" : undefined,
        ];
  return parts.filter(Boolean).join(" · ");
}

/** Pinned first, then the most played; the rest folds away once there are many. */
const SHOWN = 6;

export function MyModes({
  modes,
  onLaunch,
  onChange,
}: {
  modes: CustomMode[];
  onLaunch: (m: CustomMode) => void;
  onChange: (modes: CustomMode[]) => void;
}) {
  const [all, setAll] = useState(false);
  const [query, setQuery] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  if (modes.length === 0) return null;

  const sorted = [...modes].sort(
    (a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.uses - a.uses || b.createdAt - a.createdAt,
  );
  const q = query.trim().toLowerCase();
  const filtered = q ? sorted.filter((m) => m.name.toLowerCase().includes(q)) : sorted;
  const shown = all || q ? filtered : filtered.slice(0, SHOWN);
  const patch = (id: string, p: Partial<CustomMode>) => onChange(modes.map((m) => (m.id === id ? { ...m, ...p } : m)));

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-white">Mes modes</h2>
        {modes.length > SHOWN && (
          <label className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              className={`${INPUT} !pl-9 !py-1.5 w-56`}
              placeholder="Chercher un mode"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {shown.map((m) => {
          const Icon = m.kind === "bot" ? Bot : Users;
          return (
            <Card key={m.id} className="!p-0 flex flex-col">
              {renaming === m.id ? (
                <form
                  className="p-4 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (draft.trim()) patch(m.id, { name: draft.trim().slice(0, 40) });
                    setRenaming(null);
                  }}
                >
                  <input autoFocus className={INPUT} maxLength={40} value={draft} onChange={(e) => setDraft(e.target.value)} />
                  <button type="submit" className="px-3 rounded-xl bg-amber-500 text-zinc-950 font-bold text-sm">
                    OK
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  title={`Lancer « ${m.name} »`}
                  onClick={() => onLaunch(m)}
                  className="text-left p-4 flex-1 rounded-t-2xl hover:bg-zinc-800/60 transition min-w-0"
                >
                  <span className="flex items-center gap-2 font-bold text-white min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${m.kind === "bot" ? "text-amber-400" : "text-emerald-400"}`} />
                    <span className="truncate">{m.name}</span>
                    {m.pinned && <Pin className="w-3.5 h-3.5 shrink-0 text-zinc-500" />}
                  </span>
                  <span className="block text-xs text-zinc-400 mt-1 line-clamp-2">{describeMode(m)}</span>
                </button>
              )}
              <div className="flex justify-end gap-0.5 px-2 pb-2">
                {(
                  [
                    [m.pinned ? PinOff : Pin, m.pinned ? "Désépingler" : "Épingler", () => patch(m.id, { pinned: !m.pinned })],
                    [Pencil, "Renommer", () => (setRenaming(m.id), setDraft(m.name))],
                    [
                      Copy,
                      "Dupliquer",
                      () =>
                        onChange([
                          ...modes,
                          { ...m, id: `${m.id}_${Date.now().toString(36)}`, name: `${m.name} (copie)`.slice(0, 40), uses: 0, pinned: false, createdAt: Date.now() },
                        ]),
                    ],
                    [Trash2, "Supprimer", () => window.confirm(`Supprimer le mode « ${m.name} » ?`) && onChange(modes.filter((x) => x.id !== m.id))],
                  ] as const
                ).map(([I, label, run]) => (
                  <button
                    key={label}
                    type="button"
                    title={label}
                    aria-label={`${label} « ${m.name} »`}
                    onClick={run}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800"
                  >
                    <I className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
      {!q && modes.length > SHOWN && (
        <button type="button" onClick={() => setAll((v) => !v)} className="text-sm text-zinc-400 hover:text-white underline underline-offset-4">
          {all ? "Afficher moins" : `Voir tous les modes (${modes.length})`}
        </button>
      )}
    </section>
  );
}

/** Small form under the launch button: saves the current settings under a name. */
export function SaveMode({ onSave }: { onSave: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="w-full text-sm text-zinc-400 hover:text-white underline underline-offset-4">
        Enregistrer ces règles comme mode
      </button>
    );
  }
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onSave(name);
        setName("");
        setOpen(false);
      }}
    >
      <input autoFocus className={INPUT} maxLength={40} placeholder="Nom du mode (ex. Blitz du midi)" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit" disabled={!name.trim()} className="px-3 rounded-xl bg-amber-500 text-zinc-950 font-bold text-sm disabled:opacity-40">
        Enregistrer
      </button>
    </form>
  );
}
