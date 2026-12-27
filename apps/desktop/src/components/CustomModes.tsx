import { useState } from "react";
import { Bot, Copy, Pencil, Pin, PinOff, Search, Trash2, Users } from "lucide-react";
import { BOT_PLAYSTYLE_CATALOG } from "@gambitlab/protocol";
import type { AppSettings } from "../bridge/storage";
import { INITIAL_FEN as INITIAL } from "@gambitlab/chess-core";
import type { BoardTheme } from "./Board2D";
import { clockLabel } from "./MatchOptions";
import { MiniBoard } from "./MiniBoard";
import { CHESS960, chess960Fen, MODE_PRESETS, type ModePreset } from "./modePresets";
import { Card, INPUT } from "./ui";

const BOT_KEYS = [
  "botElo",
  "botPlaystyle",
  "botMade",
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

/**
 * The same rules against the other opponent: position, clock and colour carry over. Against a
 * bot, its level and style are the ones currently set on the bot card.
 */
export function asKind(m: CustomMode, kind: CustomMode["kind"]): CustomMode {
  if (m.kind === kind) return m;
  const r = m.rules;
  const rules: Partial<AppSettings> =
    kind === "bot"
      ? { botMinutes: r.mpMinutes, botIncrement: r.mpIncrement, botColor: r.mpColor, botFen: r.mpFen }
      : { mpMinutes: r.botMinutes, mpIncrement: r.botIncrement, mpColor: r.botColor, mpFen: r.botFen };
  for (const k of Object.keys(rules) as Array<keyof AppSettings>) if (rules[k] === undefined) delete rules[k];
  return { ...m, kind, rules };
}

const COLOR = { white: "Blancs", black: "Noirs", random: "Couleur au hasard" } as const;

export function describeMode(m: CustomMode): string {
  const r = m.rules;
  const parts =
    m.kind === "bot"
      ? [
          r.botMade ? r.botMade.name : `${r.botElo} Elo`,
          !r.botMade && r.botPlaystyle ? BOT_PLAYSTYLE_CATALOG[r.botPlaystyle]?.label : undefined,
          clockLabel(r.botMinutes ?? 0, r.botIncrement ?? 0),
          r.botColor ? COLOR[r.botColor] : undefined,
          r.botFen ? (r.botFen === CHESS960 ? "Chess960" : "position perso") : undefined,
          r.botCoach === false ? "sans coach" : undefined,
          r.botHints === false ? "sans indices" : undefined,
          r.botTakeback === false ? "sans reprise" : undefined,
        ]
      : [
          clockLabel(r.mpMinutes ?? 0, r.mpIncrement ?? 0),
          r.mpColor ? COLOR[r.mpColor] : undefined,
          r.mpFen ? (r.mpFen === CHESS960 ? "Chess960" : "position perso") : undefined,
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
                  <button type="submit" className="px-3 rounded-xl bg-amber-500 text-white font-bold text-sm">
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
              <div className="flex items-center justify-end gap-0.5 px-2 pb-2">
                <button
                  type="button"
                  title={m.kind === "bot" ? "Jouer ce mode avec un ami (salle privée)" : "Jouer ce mode contre le bot, à son niveau actuel"}
                  onClick={() => onLaunch(asKind(m, m.kind === "bot" ? "multiplayer" : "bot"))}
                  className="mr-auto ml-2 text-[11px] px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 inline-flex items-center gap-1"
                >
                  {m.kind === "bot" ? <Users className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                  {m.kind === "bot" ? "Avec un ami" : "Contre le bot"}
                </button>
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
      <button type="submit" disabled={!name.trim()} className="px-3 rounded-xl bg-amber-500 text-white font-bold text-sm disabled:opacity-40">
        Enregistrer
      </button>
    </form>
  );
}

/** Rules of a ready-made preset, for the bot or the friend card. */
export function presetMode(p: ModePreset, kind: CustomMode["kind"], s: AppSettings): CustomMode {
  const rules: Partial<AppSettings> =
    kind === "bot"
      ? {
          botFen: p.fen,
          botMinutes: p.minutes ?? s.botMinutes,
          botIncrement: p.increment ?? (p.minutes !== undefined ? 0 : s.botIncrement),
          ...(p.assists && {
            botHints: p.assists.hints,
            botTakeback: p.assists.takeback,
            botCoach: p.assists.coach,
            showEvalInMatch: p.assists.eval,
          }),
        }
      : {
          mpFen: p.fen,
          mpMinutes: p.minutes ?? s.mpMinutes,
          mpIncrement: p.increment ?? (p.minutes !== undefined ? 0 : s.mpIncrement),
        };
  return { id: `mode_${p.id}_${kind}_${Date.now().toString(36)}`, name: p.name, kind, rules, uses: 0, createdAt: Date.now() };
}

const SAMPLE_960 = chess960Fen(() => 0.37);
const PRESETS_SHOWN = 4;

/** Famous fun setups, launched in one click or kept in "Mes modes". */
export function ModeIdeas({
  boardTheme,
  onLaunch,
  onSave,
}: {
  boardTheme: BoardTheme;
  onLaunch: (p: ModePreset, kind: CustomMode["kind"]) => void;
  onSave: (p: ModePreset, kind: CustomMode["kind"]) => void;
}) {
  const [all, setAll] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const shown = all ? MODE_PRESETS : MODE_PRESETS.slice(0, PRESETS_SHOWN);
  return (
    <section className="space-y-3" data-tour="ideas">
      <div>
        <h2 className="font-display text-2xl text-white">Idées de modes</h2>
        <p className="text-sm text-zinc-400">Des variantes connues pour changer des parties habituelles.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {shown.map((p) => {
          const kinds: CustomMode["kind"][] = p.assists ? ["bot"] : ["bot", "multiplayer"];
          return (
            <Card key={p.id} className="!p-0 overflow-hidden flex sm:flex-col">
              {/* On a phone the board is a thumbnail: seven of them full width made the page endless */}
              <div className="w-28 shrink-0 p-3 pr-0 sm:p-0 sm:w-full sm:[&_.mini-board]:rounded-none">
                <MiniBoard fen={p.fen === CHESS960 ? SAMPLE_960 : p.fen || INITIAL} theme={boardTheme} />
              </div>
              <div className="min-w-0 p-3.5 space-y-2 flex-1 flex flex-col">
                <h3 className="font-bold text-white">{p.name}</h3>
                <p className="text-sm text-zinc-400 flex-1">
                  {p.description}
                  {(p.minutes !== undefined || p.fen === CHESS960) && (
                    <span className="block pt-1 text-zinc-300">
                      {p.fen === CHESS960 ? "Position au hasard, " : ""}
                      {p.fen === CHESS960 ? clockLabel(p.minutes ?? 0, p.increment ?? 0).toLowerCase() : clockLabel(p.minutes ?? 0, p.increment ?? 0)}
                    </span>
                  )}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {kinds.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => onLaunch(p, k)}
                      className={`${kinds.length === 1 ? "col-span-2" : ""} py-2 rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-white border border-zinc-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition`}
                    >
                      {k === "bot" ? <Bot className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                      {k === "bot" ? "Contre le bot" : "Avec un ami"}
                    </button>
                  ))}
                </div>
                {saving === p.id ? (
                  <div className="flex gap-1.5 text-xs">
                    {kinds.map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          onSave(p, k);
                          setSaving(null);
                          setSaved(p.id);
                        }}
                        className="flex-1 py-1.5 rounded-lg bg-amber-500 text-white font-bold"
                      >
                        {k === "bot" ? "Pour le bot" : "Pour un ami"}
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => (kinds.length === 1 ? (onSave(p, kinds[0]!), setSaved(p.id)) : setSaving(p.id))}
                    className="text-xs text-zinc-400 hover:text-white underline underline-offset-4"
                  >
                    {saved === p.id ? "Ajouté à Mes modes" : "Ajouter à Mes modes"}
                  </button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      <button type="button" onClick={() => setAll((v) => !v)} className="text-sm text-zinc-400 hover:text-white underline underline-offset-4">
        {all ? "Afficher moins" : `Voir toutes les idées (${MODE_PRESETS.length})`}
      </button>
    </section>
  );
}
