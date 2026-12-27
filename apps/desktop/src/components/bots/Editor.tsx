import { useEffect, useMemo, useState } from "react";
import { Dices, Loader2, Play, RotateCcw, Save, Send, Trash2, Undo2 } from "lucide-react";
import { BOT_NATURES, type BotMemory, type BotMoment, type BotNature, type MadeBot, type MadeBotInput } from "@gambitlab/protocol";
import { deleteBot, fetchMemory, resetBot, saveBot } from "../../bridge/bots";
import type { BoardTheme } from "../Board2D";
import { Btn, INPUT, Toggle } from "../ui";
import { BotFace, BOT_COLORS, colorOf, HATS, HEADS, ITEMS, randomLook } from "./BotFace";
import { CountsSwitch } from "./Counts";
import { Growth, LevelBar } from "./Growth";
import { Imprint } from "./Imprint";
import { Openings } from "./Openings";
import { describe, errText } from "./traits";

type Tab = "growth" | "who" | "openings";
const TABS: Array<[Tab, string]> = [["growth", "Progrès"], ["who", "Personnage"], ["openings", "Ouvertures"]];
const MOMENTS: Array<[BotMoment, string, string]> = [
  ["hello", "Au début", "Prépare-toi, je n'ai pas dormi."],
  ["check", "Quand il donne échec", "Ton roi a l'air inquiet."],
  ["capture", "Quand il prend une pièce", "Merci, je la garde."],
  ["hurt", "Quand on lui prend une pièce", "Aïe. Je m'en souviendrai."],
  ["win", "Quand il gagne", "On en refait une ?"],
  ["loss", "Quand il perd", "J'ai glissé, chef."],
];

export const newBot = (): MadeBotInput => ({ name: "", role: "", look: randomLook(), lines: {}, nature: "blank", repertoire: [], shared: true, learning: true });
const inputOf = ({ name, role, look, lines, nature, repertoire, shared, learning }: MadeBotInput): MadeBotInput => ({ name, role, look, lines, nature, repertoire, shared, learning });

/** Changes not saved yet, kept when the page is left for a game or another screen */
const drafts = new Map<string, MadeBotInput>();

/** One bot: its imprint always in sight, its progress, and what the player decides (face, words, openings) */
export function Editor({
  serverUrl,
  bot,
  theme,
  notation,
  phone,
  onSaved,
  onPlay,
  counts,
  onCounts,
  onSend,
  onGone,
}: {
  serverUrl: string;
  /** null: a new one */
  bot: MadeBot | null;
  theme: BoardTheme;
  notation: "fr" | "en";
  phone: boolean;
  onSaved: (b: MadeBot, created?: boolean) => void;
  onPlay: (b: MadeBot) => void;
  /** Whether the next games count */
  counts: boolean;
  onCounts: (counts: boolean) => void;
  /** Sends it to a friend */
  onSend: (b: MadeBot) => void;
  onGone: () => void;
}) {
  const key = bot?.id ?? "new";
  const [draft, setDraft] = useState<MadeBotInput>(() => drafts.get(key) ?? (bot ? inputOf(bot) : newBot()));
  const [tab, setTab] = useState<Tab>(bot ? "growth" : "who");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [memory, setMemory] = useState<BotMemory | null>(null);
  const dirty = !bot || JSON.stringify(inputOf(bot)) !== JSON.stringify(draft);
  const set = (p: Partial<MadeBotInput>) => setDraft((d) => ({ ...d, ...p }));
  const color = colorOf(draft.look.color).accent;
  const born = BOT_NATURES[draft.nature].traits;
  const tastes = bot?.traits ?? born;

  useEffect(() => {
    if (dirty) drafts.set(key, draft);
    else drafts.delete(key);
  }, [draft, dirty, key]);
  useEffect(() => {
    if (!bot) return;
    let gone = false;
    fetchMemory(serverUrl, bot.id).then((m) => !gone && setMemory(m), (e) => !gone && setError(errText(e)));
    return () => {
      gone = true;
    };
  }, [serverUrl, bot?.id, bot?.updatedAt]);

  const save = async (input = draft): Promise<MadeBot | null> => {
    if (input.name.trim().length < 2) {
      setTab("who");
      setError("Donne-lui un nom d'au moins deux lettres.");
      return null;
    }
    setBusy(true);
    setError(null);
    try {
      const b = await saveBot(serverUrl, bot?.id ?? null, input);
      drafts.delete(key);
      // Only what was sent is saved: the rest of what is being written stays
      setDraft((d) => (input === draft ? inputOf(b) : { ...d, learning: b.learning }));
      onSaved(b, !bot);
      return b;
    } catch (e) {
      setError(errText(e));
      return null;
    } finally {
      setBusy(false);
    }
  };

  const saveBar = (
    <div className="flex gap-2">
      {dirty && (
        <Btn kind="primary" className="flex-1 !py-3" disabled={busy} onClick={() => void save()}>
          {busy ? <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> : bot ? <Save className="w-4 h-4" /> : null} {bot ? "Enregistrer" : "Lui donner vie"}
        </Btn>
      )}
      {bot && dirty && (
        <Btn title="Annuler les changements" onClick={() => setDraft(inputOf(bot))}>
          <Undo2 className="w-4 h-4" /> <span className="sr-only">Annuler les changements</span>
        </Btn>
      )}
      {bot && !dirty && (
        <div className="flex-1 min-w-0 space-y-2">
          <CountsSwitch value={counts} onChange={onCounts} />
          <Btn kind="ivory" className="w-full !py-3" disabled={busy} onClick={() => onPlay(bot)}>
            <Play className="w-4 h-4" /> Jouer contre lui
          </Btn>
          <Btn className="w-full !py-3" disabled={busy} onClick={() => onSend(bot)}>
            <Send className="w-4 h-4" /> Envoyer défier un ami
          </Btn>
        </div>
      )}
    </div>
  );
  const more = bot && (
    <>
      <Btn
        kind="ghost"
        onClick={() => {
          if (!window.confirm(`${bot.name} oublie tout et repart au niveau 1 ?`)) return;
          void resetBot(serverUrl, bot.id).then((b) => onSaved(b), (e) => setError(errText(e)));
        }}
      >
        <RotateCcw className="w-4 h-4" /> Repartir de zéro
      </Btn>
      <Btn
        kind="ghost"
        onClick={() => {
          if (!window.confirm(`Supprimer ${bot.name} pour de bon, avec tout ce qu'il a appris ?`)) return;
          void deleteBot(serverUrl, bot.id).then(() => (drafts.delete(bot.id), onGone()), (e) => setError(errText(e)));
        }}
      >
        <Trash2 className="w-4 h-4" /> Supprimer
      </Btn>
    </>
  );

  return (
    <div className="grid lg:grid-cols-[21rem_minmax(0,1fr)] gap-5 lg:gap-8 items-start">
      <aside className="lg:sticky lg:top-4 space-y-4">
        <Imprint look={draft.look} tastes={tastes} before={bot ? born : null} mood="happy" labels className="w-full max-w-[19.5rem] sm:max-w-[21rem] mx-auto" />
        <div className="text-center space-y-1.5">
          <h1 className="font-display text-3xl text-white break-words leading-none pt-3">{draft.name.trim() || "Sans nom"}</h1>
          {draft.role.trim() && <p className="text-zinc-400">{draft.role}</p>}
          <p className="text-sm text-zinc-300 max-w-xs mx-auto">{bot ? describe(tastes) : BOT_NATURES[draft.nature].text}</p>
        </div>
        {bot && <LevelBar xp={bot.xp} color={color} />}
        {error && <p className="text-sm text-red-300 text-center" role="alert">{error}</p>}
        <div className={dirty ? "hidden lg:block" : ""}>{saveBar}</div>
        <div className="hidden lg:flex justify-center gap-1">{more}</div>
      </aside>

      <div className="space-y-5 min-w-0">
        {bot && (
          <div role="tablist" className="sticky top-0 z-20 -mx-4 px-4 lg:mx-0 lg:px-0 bg-zinc-950 lg:bg-transparent lg:static flex gap-1 border-b border-white/10">
            {TABS.map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`shrink-0 px-3 lg:px-4 py-3 text-sm border-b-2 -mb-px transition-colors ${tab === id ? "text-white font-semibold" : "border-transparent text-zinc-400 hover:text-white"}`} style={tab === id ? { borderColor: color } : undefined}>
                {label}
              </button>
            ))}
          </div>
        )}
        {tab === "who" && <Who draft={draft} set={set} color={color} fresh={!bot} />}
        {tab === "growth" && bot && <Growth bot={bot} memory={memory} color={color} theme={theme} french={notation === "fr"} onLearning={(learning) => void save({ ...inputOf(bot), learning })} />}
        {tab === "openings" && <Openings repertoire={draft.repertoire} learned={memory?.book ?? {}} color={color} theme={theme} french={notation === "fr"} phone={phone} onChange={(repertoire) => set({ repertoire })} />}
        <div className="lg:hidden flex justify-center gap-1 pt-2">{more}</div>
      </div>
      {/* On a phone, changes to save stay under the thumb */}
      {dirty && <div className="lg:hidden sticky bottom-3 z-30">{saveBar}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------------ Its character */

function Who({ draft, set, color, fresh }: { draft: MadeBotInput; set: (p: Partial<MadeBotInput>) => void; color: string; /** Not born yet: its nature is still to choose */ fresh: boolean }) {
  const { look } = draft;
  const wear = (p: Partial<typeof look>) => set({ look: { ...look, ...p } });
  const groups = useMemo(() => {
    const g = new Map<string, string[]>();
    for (const [id, h] of Object.entries(HEADS)) g.set(h.group, [...(g.get(h.group) ?? []), id]);
    return [...g];
  }, []);
  const pick = "rounded-full p-0.5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  return (
    <div className="space-y-7">
      <section className="grid sm:grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="text-sm text-zinc-300">Son nom</span>
          <input className={`${INPUT} !text-base`} value={draft.name} maxLength={24} placeholder="Gambito" onChange={(e) => set({ name: e.target.value })} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm text-zinc-300">Son surnom, si tu veux</span>
          <input className={`${INPUT} !text-base`} value={draft.role} maxLength={40} placeholder="le roi du sacrifice" onChange={(e) => set({ role: e.target.value })} />
        </label>
      </section>

      {fresh && (
        <section className="space-y-3">
          <div>
            <h3 className="font-display text-lg text-white">Son tempérament</h3>
            <p className="text-sm text-zinc-400">Ce qu'il a en naissant. Ensuite, c'est en jouant contre toi qu'il change.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2" role="radiogroup" aria-label="Son tempérament">
            {(Object.keys(BOT_NATURES) as BotNature[]).map((id) => {
              const on = draft.nature === id;
              return (
                <button key={id} type="button" role="radio" aria-checked={on} onClick={() => set({ nature: id })} style={on ? { borderColor: color, background: `${color}1f` } : undefined} className={`flex items-center gap-3 rounded-2xl border border-white/10 hover:border-white/25 p-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${id === "blank" ? "sm:col-span-full" : ""}`}>
                  <Imprint look={look} tastes={BOT_NATURES[id].traits} className="w-14 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-zinc-100">{BOT_NATURES[id].label}</span>
                    <span className="block text-xs text-zinc-400">{BOT_NATURES[id].text}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg text-white">Sa tête</h3>
          <Btn onClick={() => set({ look: randomLook() })}>
            <Dices className="w-4 h-4" /> Au hasard
          </Btn>
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Couleur">
          {Object.entries(BOT_COLORS).map(([id, c]) => (
            <button key={id} type="button" role="radio" aria-checked={look.color === id} aria-label={c.label} title={c.label} onClick={() => wear({ color: id })} className={`w-9 h-9 rounded-full border-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${look.color === id ? "border-white scale-110" : "border-transparent"}`} style={{ background: `linear-gradient(135deg, ${c.accent} 50%, ${c.bg} 50%) border-box` }} />
          ))}
        </div>
        {groups.map(([group, ids]) => (
          <div key={group} className="space-y-1.5">
            <p className="text-sm text-zinc-400">{group}</p>
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-9 gap-1.5" role="radiogroup" aria-label={group}>
              {ids.map((id) => (
                <button key={id} type="button" role="radio" aria-checked={look.head === id} aria-label={HEADS[id]!.label} title={HEADS[id]!.label} onClick={() => wear({ head: id })} className={`${pick} ${look.head === id ? "ring-2 ring-white" : "hover:ring-2 hover:ring-white/30"}`}>
                  <BotFace look={{ head: id, color: look.color, hat: "none", item: "none" }} className="w-full aspect-square" />
                </button>
              ))}
            </div>
          </div>
        ))}
        {([["hat", "Sur la tête", HATS], ["item", "Accessoire", ITEMS]] as const).map(([k, title, all]) => (
          <div key={k} className="space-y-1.5">
            <p className="text-sm text-zinc-400">{title}</p>
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-9 gap-1.5" role="radiogroup" aria-label={title}>
              {Object.entries(all).map(([id, x]) => (
                <button key={id} type="button" role="radio" aria-checked={look[k] === id} aria-label={x.label} title={x.label} onClick={() => wear({ [k]: id })} className={`${pick} ${look[k] === id ? "ring-2 ring-white" : "hover:ring-2 hover:ring-white/30"}`}>
                  <BotFace look={{ ...look, [k]: id }} className="w-full aspect-square" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div>
          <h3 className="font-display text-lg text-white">Ses répliques</h3>
          <p className="text-sm text-zinc-400">Il les dira pendant la partie. Laisse vide pour qu'il commente les coups comme les autres bots.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {MOMENTS.map(([id, label, hint]) => (
            <label key={id} className="block space-y-1.5">
              <span className="text-sm text-zinc-300">{label}</span>
              <input className={INPUT} value={draft.lines[id] ?? ""} maxLength={120} placeholder={hint} onChange={(e) => set({ lines: { ...draft.lines, [id]: e.target.value } })} />
            </label>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-white/10 px-4 py-2" style={{ background: `${color}0d` }}>
        <Toggle label="Ouvert aux amis" hint="Tes amis peuvent l'affronter et l'inscrire à leurs tournois. Il gagne des niveaux avec eux, mais ne copie que toi." value={draft.shared} onChange={(shared) => set({ shared })} />
      </section>
    </div>
  );
}
