import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Copy, Dices, GraduationCap, Loader2, Play, Save, Trash2, Undo2 } from "lucide-react";
import { BOT_TRAITS, DEFAULT_BRAIN, TRAIT_MAX, type BotBrain, type BotMoment, type BotRun, type BotTrait, type MadeBot, type MadeBotInput } from "@gambitlab/protocol";
import type { BotBook } from "@gambitlab/chess-core";
import { copyBot, deleteBot, fetchBook, saveBot } from "../../bridge/bots";
import type { SavedGameRecord } from "../../bridge/storage";
import type { BoardTheme } from "../Board2D";
import { Btn, INPUT, Slider, Toggle } from "../ui";
import { Bench } from "./Bench";
import { BotFace, BOT_COLORS, colorOf, HATS, HEADS, ITEMS, randomLook } from "./BotFace";
import { Imprint } from "./Imprint";
import { Openings } from "./Openings";
import { Record } from "./Record";
import { School } from "./School";
import { describe, errText, feeling, nb, PRESETS, TRAITS } from "./traits";

type Tab = "who" | "style" | "openings" | "school" | "record";
const TABS: Array<[Tab, string]> = [["who", "Personnage"], ["style", "Style"], ["openings", "Ouvertures"], ["school", "École"], ["record", "Palmarès"]];
const MOMENTS: Array<[BotMoment, string, string]> = [
  ["hello", "Au début", "Prépare-toi, je n'ai pas dormi."],
  ["check", "Quand il donne échec", "Ton roi a l'air inquiet."],
  ["capture", "Quand il prend une pièce", "Merci, je la garde."],
  ["hurt", "Quand on lui prend une pièce", "Aïe. Je m'en souviendrai."],
  ["win", "Quand il gagne", "On en refait une ?"],
  ["loss", "Quand il perd", "J'ai glissé, chef."],
];

export const newBot = (): MadeBotInput => ({ name: "", role: "", look: randomLook(), lines: {}, elo: 1200, brain: DEFAULT_BRAIN, repertoire: [], shared: true, autoLearn: false });
const inputOf = ({ name, role, look, lines, elo, brain, repertoire, shared, autoLearn }: MadeBotInput): MadeBotInput => ({ name, role, look, lines, elo, brain, repertoire, shared, autoLearn });

/** Changes not saved yet, kept when the page is left for a game or another screen */
const drafts = new Map<string, MadeBotInput>();
/** Just created: its page opens where the player was */
let openOn: Tab | null = null;

/** One bot: its imprint always in sight, and what makes it, by tab */
export function Editor({
  serverUrl,
  bot,
  theme,
  games,
  runs,
  notation,
  phone,
  onSaved,
  onRun,
  onPlay,
  onGone,
}: {
  serverUrl: string;
  /** null: a new one */
  bot: MadeBot | null;
  theme: BoardTheme;
  games: SavedGameRecord[];
  runs: BotRun[];
  notation: "fr" | "en";
  phone: boolean;
  onSaved: (b: MadeBot, created?: boolean) => void;
  onRun: (r: BotRun) => void;
  onPlay: (b: MadeBot) => void;
  onGone: () => void;
}) {
  const key = bot?.id ?? "new";
  const [draft, setDraft] = useState<MadeBotInput>(() => drafts.get(key) ?? (bot ? inputOf(bot) : newBot()));
  const [tab, setTab] = useState<Tab>(openOn ?? "who");
  useEffect(() => {
    openOn = null;
  }, []);
  const [picked, setPicked] = useState<BotTrait | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [learned, setLearned] = useState<BotBook>({});
  const dirty = !bot || JSON.stringify(inputOf(bot)) !== JSON.stringify(draft);
  const set = (p: Partial<MadeBotInput>) => setDraft((d) => ({ ...d, ...p }));
  const brain = draft.brain;
  const tune = (p: Partial<BotBrain>) => setDraft((d) => ({ ...d, brain: { ...d.brain, ...p } }));
  const color = colorOf(draft.look.color).accent;

  useEffect(() => {
    if (dirty) drafts.set(key, draft);
    else drafts.delete(key);
  }, [draft, dirty, key]);
  // Changed elsewhere (a lesson, an older version): the brain and the level follow, the rest of the draft stays
  const [shown, setShown] = useState(bot?.updatedAt);
  if (bot && bot.updatedAt !== shown) {
    setShown(bot.updatedAt);
    setDraft((d) => ({ ...d, elo: bot.elo, brain: bot.brain }));
  }
  useEffect(() => {
    if (!bot) return;
    let gone = false;
    fetchBook(serverUrl, bot.id).then((b) => !gone && setLearned(b), () => {});
    return () => {
      gone = true;
    };
  }, [serverUrl, bot?.id, bot?.version]);

  const save = async (): Promise<MadeBot | null> => {
    if (draft.name.trim().length < 2) {
      setTab("who");
      setError("Donne-lui un nom d'au moins deux lettres.");
      return null;
    }
    setBusy(true);
    setError(null);
    try {
      const b = await saveBot(serverUrl, bot?.id ?? null, draft);
      drafts.delete(key);
      if (!bot) openOn = tab;
      setDraft(inputOf(b));
      setShown(b.updatedAt);
      onSaved(b, !bot);
      return b;
    } catch (e) {
      setError(errText(e));
      return null;
    } finally {
      setBusy(false);
    }
  };
  const play = async () => {
    const b = dirty ? await save() : bot;
    if (b) onPlay(b);
  };
  const run = bot ? (runs.find((r) => r.kind === "lesson" && r.bot === bot.id) ?? null) : null;

  const saveBar = (
    <div className="flex gap-2">
      {dirty && (
        <Btn kind="primary" className="flex-1" disabled={busy} onClick={() => void save()}>
          {busy ? <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> : <Save className="w-4 h-4" />} {bot ? "Enregistrer" : "Créer ce bot"}
        </Btn>
      )}
      {bot && dirty && (
        <Btn title="Annuler les changements" onClick={() => setDraft(inputOf(bot))}>
          <Undo2 className="w-4 h-4" /> <span className="sr-only">Annuler les changements</span>
        </Btn>
      )}
      {bot && !dirty && (
        <Btn kind="ivory" className="flex-1" disabled={busy} onClick={() => void play()}>
          <Play className="w-4 h-4" /> Jouer contre lui
        </Btn>
      )}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[21rem_minmax(0,1fr)] gap-5 lg:gap-8 items-start">
      <aside className="lg:sticky lg:top-4 space-y-4">
        <Imprint look={draft.look} brain={brain} before={bot && dirty ? bot.brain : null} mood="happy" labels className="w-full max-w-[19.5rem] sm:max-w-[21rem] mx-auto" picked={picked} onPick={(t) => (setTab("style"), setPicked(t))} />
        <div className="text-center space-y-1.5">
          <h1 className="font-display text-3xl text-white break-words leading-none pt-3">{draft.name.trim() || "Sans nom"}</h1>
          {draft.role.trim() && <p className="text-zinc-400">{draft.role}</p>}
          <p className="text-sm text-zinc-300 max-w-xs mx-auto">{describe(brain)}</p>
          <p className="text-sm tabular-nums text-zinc-400">
            Niveau <b className="text-white">{nb(draft.elo)}</b>{bot && bot.learned > 0 ? `, ${nb(bot.learned)} parties étudiées` : ""}
          </p>
        </div>
        {error && <p className="text-sm text-red-300 text-center" role="alert">{error}</p>}
        <div className={dirty ? "hidden lg:block" : ""}>{saveBar}</div>
        {bot && (
          <div className="hidden lg:flex justify-center gap-1">
            <More bot={bot} serverUrl={serverUrl} onSaved={onSaved} onGone={onGone} onError={setError} />
          </div>
        )}
      </aside>

      <div className="space-y-5 min-w-0">
        <div className="sticky top-0 z-20 -mx-4 px-4 lg:mx-0 lg:px-0 bg-zinc-950 lg:bg-transparent lg:static">
          {/* On a phone the sliders are far below the imprint: a small one stays in sight */}
          <div className="flex items-center gap-2">
          {tab === "style" && <Imprint look={draft.look} brain={brain} className="w-14 shrink-0 lg:hidden" />}
          <div role="tablist" className="flex-1 min-w-0 flex gap-1 overflow-x-auto border-b border-white/10 [scrollbar-width:none]">
            {TABS.map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`shrink-0 px-3 lg:px-4 py-3 text-sm border-b-2 -mb-px transition-colors ${tab === id ? "text-white font-semibold" : "border-transparent text-zinc-400 hover:text-white"}`} style={tab === id ? { borderColor: color } : undefined}>
                {label}
              </button>
            ))}
          </div>
          </div>
        </div>

        {tab === "who" && <Who draft={draft} set={set} color={color} />}
        {tab === "style" && (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_24rem] gap-5 items-start">
            <div className="xl:order-2 xl:sticky xl:top-4">
              <Bench serverUrl={serverUrl} brain={brain} elo={draft.elo} color={color} theme={theme} french={notation === "fr"} />
            </div>
            <Style draft={draft} set={set} tune={tune} color={color} picked={picked} onPicked={setPicked} />
          </div>
        )}
        {tab === "openings" && (
          <div className="space-y-6">
            <Dial label="Fidélité à son livre" value={brain.loyalty} min={0} max={1} step={0.05} onChange={(loyalty) => tune({ loyalty })} say={(v) => (v === 0 ? "Il improvise toujours" : v >= 0.95 ? "Il récite" : `Il suit son livre ${Math.round(v * 100)} fois sur 100`)} />
            <Openings repertoire={draft.repertoire} learned={learned} color={color} theme={theme} french={notation === "fr"} phone={phone} onChange={(repertoire) => set({ repertoire })} />
          </div>
        )}
        {tab === "school" &&
          (bot ? (
            <School
              serverUrl={serverUrl}
              bot={bot}
              games={games}
              run={run}
              dirty={dirty}
              onRun={onRun}
              onBot={(b) => onSaved(b)}
              onAuto={(autoLearn) => {
                setDraft((d) => ({ ...d, autoLearn }));
                void saveBot(serverUrl, bot.id, { ...inputOf(bot), autoLearn }).then((b) => onSaved(b), (e) => setError(errText(e)));
              }}
            />
          ) : (
            <Later icon={<GraduationCap className="w-8 h-8 mx-auto text-zinc-500" />} text="Crée-le d'abord : il pourra ensuite apprendre de tes parties, de celles d'un ami ou d'un champion." />
          ))}
        {tab === "record" && (bot ? <Record bot={bot} runs={runs} color={color} /> : <Later text="Son palmarès commence à son premier tournoi." />)}

        {bot && (
          <div className="lg:hidden flex justify-center gap-1 pt-2">
            <More bot={bot} serverUrl={serverUrl} onSaved={onSaved} onGone={onGone} onError={setError} />
          </div>
        )}
      </div>
      {/* On a phone, changes to save stay under the thumb */}
      {dirty && <div className="lg:hidden sticky bottom-3 z-30">{saveBar}</div>}
    </div>
  );
}

const Later = ({ text, icon }: { text: string; icon?: ReactNode }) => (
  <div className="rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center space-y-3">
    {icon}
    <p className="text-sm text-zinc-400 max-w-sm mx-auto">{text}</p>
  </div>
);

function More({ bot, serverUrl, onSaved, onGone, onError }: { bot: MadeBot; serverUrl: string; onSaved: (b: MadeBot, created?: boolean) => void; onGone: () => void; onError: (m: string) => void }) {
  return (
    <>
      <Btn kind="ghost" onClick={() => void copyBot(serverUrl, bot.id).then((b) => onSaved(b, true), (e) => onError(errText(e)))}>
        <Copy className="w-4 h-4" /> Dupliquer
      </Btn>
      <Btn
        kind="ghost"
        onClick={() => {
          if (!window.confirm(`Supprimer ${bot.name} pour de bon ? Ses versions et ce qu'il a appris partent avec lui.`)) return;
          void deleteBot(serverUrl, bot.id).then(() => (drafts.delete(bot.id), onGone()), (e) => onError(errText(e)));
        }}
      >
        <Trash2 className="w-4 h-4" /> Supprimer
      </Btn>
    </>
  );
}

/* ------------------------------------------------------------------------ Its character */

function Who({ draft, set, color }: { draft: MadeBotInput; set: (p: Partial<MadeBotInput>) => void; color: string }) {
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
        <Toggle label="Ouvert aux amis" hint="Tes amis peuvent jouer contre lui et l'inscrire à leurs tournois. Eux ne peuvent pas le modifier." value={draft.shared} onChange={(shared) => set({ shared })} />
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------------------- Its style */

/** Fills from the middle, in the bot's colour towards the right and grey towards the left */
const twoWay = (at: number, color: string) => ({ "--from": `${Math.min(50, at)}%`, "--to": `${Math.max(50, at)}%`, "--accent": at < 50 ? "#8E8A84" : color }) as CSSProperties;

/** A slider with what its value means; `color`: one that goes both ways */
function Dial({ label, value, min, max, step, onChange, say, color }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; say: (v: number) => string; color?: string }) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 text-sm">
        <span className="text-zinc-100">{label}</span>
        <span className="text-zinc-400 text-right">{say(value)}</span>
      </span>
      {color ? (
        <input type="range" aria-label={label} aria-valuetext={say(value)} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="slider slider-two" style={twoWay(((value - min) / (max - min)) * 100, color)} />
      ) : (
        <Slider label={label} value={value} min={min} max={max} step={step} onChange={onChange} />
      )}
    </label>
  );
}

function Style({ draft, set, tune, color, picked, onPicked }: { draft: MadeBotInput; set: (p: Partial<MadeBotInput>) => void; tune: (p: Partial<BotBrain>) => void; color: string; picked: BotTrait | null; onPicked: (t: BotTrait | null) => void }) {
  const { brain, elo } = draft;
  const same = (a: BotBrain["traits"], b: BotBrain["traits"]) => BOT_TRAITS.every((t) => Math.abs((a[t] ?? 0) - (b[t] ?? 0)) < 0.05);
  useEffect(() => {
    if (picked) document.getElementById(`trait-${picked}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [picked]);
  const phase = (v: number) => (v === 0 ? "égal à lui-même" : `${v > 0 ? "plus fort" : "plus faible"}, ${v > 0 ? "+" : "−"}${Math.abs(v)}`);
  return (
    <div className="space-y-7">
      <section className="space-y-3">
        <h3 className="font-display text-lg text-white">Sa force</h3>
        <Dial label="Niveau" value={elo} min={400} max={3000} step={50} onChange={(v) => set({ elo: v })} say={(v) => `${nb(v)} Elo`} />
        <Dial label="Humain ou machine" value={brain.humanity} min={0} max={2} step={0.05} onChange={(humanity) => tune({ humanity })} say={(v) => (v < 0.3 ? "Calcule comme une machine" : v < 0.8 ? "Plutôt machine" : v <= 1.2 ? "Joue comme les gens de son niveau" : "Ne joue que des coups d'humain")} />
        <div>
          {([["opening", "Dans l'ouverture"], ["middle", "En milieu de partie"], ["end", "En finale"]] as const).map(([k, label]) => (
            <Dial key={k} color={color} label={label} value={brain.phases[k]} min={-600} max={600} step={50} onChange={(v) => tune({ phases: { ...brain.phases, [k]: v } })} say={phase} />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h3 className="font-display text-lg text-white">Son caractère</h3>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => {
            const on = same(p.traits, brain.traits);
            return (
              <button key={p.name} type="button" aria-pressed={on} onClick={() => tune({ traits: p.traits })} className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${on ? "border-zinc-100 bg-zinc-100 text-zinc-950 font-semibold" : "border-white/15 text-zinc-300 hover:border-white/40"}`}>
                {p.name}
              </button>
            );
          })}
        </div>
        <div className="space-y-2.5">
          {BOT_TRAITS.map((t) => {
            const v = brain.traits[t] ?? 0;
            return (
              <label key={t} id={`trait-${t}`} className={`block rounded-xl px-2 py-1.5 -mx-2 transition-colors ${picked === t ? "bg-white/5" : ""}`} onPointerEnter={() => onPicked(null)}>
                <span className="flex justify-between text-sm">
                  <b className="font-semibold text-zinc-100">{TRAITS[t].name}</b>
                  <span className="text-zinc-400">{feeling(v)}</span>
                </span>
                <input
                  type="range"
                  min={-TRAIT_MAX}
                  max={TRAIT_MAX}
                  step={0.1}
                  value={v}
                  aria-label={TRAITS[t].name}
                  aria-valuetext={feeling(v)}
                  // The middle holds a little: "neutre" is easy to find again
                  onChange={(e) => tune({ traits: { ...brain.traits, [t]: Math.abs(Number(e.target.value)) < 0.15 ? 0 : Number(e.target.value) } })}
                  onDoubleClick={() => tune({ traits: { ...brain.traits, [t]: 0 } })}
                  className="slider slider-two"
                  style={twoWay(50 + (v / TRAIT_MAX) * 50, color)}
                />
                <span className="flex justify-between gap-3 text-xs text-zinc-500 -mt-1">
                  <span>{TRAITS[t].less}</span>
                  <span className="text-right">{TRAITS[t].more}</span>
                </span>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
