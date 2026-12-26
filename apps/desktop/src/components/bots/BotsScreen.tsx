import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronRight, Loader2, Play, Plus, Settings2, Swords } from "lucide-react";
import { MAX_BOTS, type BotRun, type BotsState, type MadeBot } from "@gambitlab/protocol";
import { fetchBots, fetchRun } from "../../bridge/bots";
import type { SavedGameRecord } from "../../bridge/storage";
import type { BoardTheme } from "../Board2D";
import { Btn } from "../ui";
import { ArenaSetup, ArenaView, BotAvatar, nameOf, standings } from "./Arena";
import { ScoreBar } from "./charts";
import { colorOf } from "./BotFace";
import { Editor } from "./Editor";
import { Imprint } from "./Imprint";
import { describe, errText, gamesOf, many, nb, pct } from "./traits";

export type BotsView = { at: "list" } | { at: "bot"; id: string } | { at: "new" } | { at: "arena"; first?: string } | { at: "run"; id: string };
type Entry = BotsView & { steps: number };
const entryNow = (): Entry | null => (window.history.state as { bots?: Entry } | null)?.bots ?? null;
const writeEntry = (e: Entry, how: "pushState" | "replaceState") => window.history[how]({ ...(window.history.state as object | null), bots: e }, "", window.location.pathname);

/**
 * The bot workshop: the player's bots, their editor and school, and the arena where bots meet.
 */
export function BotsScreen({
  serverUrl,
  theme,
  notation,
  games,
  phone,
  start,
  onPlay,
  onSaved,
  onGone,
  onAnalyse,
}: {
  serverUrl: string;
  theme: BoardTheme;
  notation: "fr" | "en";
  games: SavedGameRecord[];
  phone: boolean;
  start?: BotsView | null;
  onPlay: (b: MadeBot) => void;
  /** Name, face or level changed: the app may be holding it as its opponent */
  onSaved: (b: MadeBot) => void;
  onGone: (id: string) => void;
  onAnalyse: (pgn: string) => void;
}) {
  const [state, setState] = useState<BotsState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<Entry>(() => entryNow() ?? { ...(start ?? { at: "list" as const }), steps: 0 });
  const root = useRef<HTMLElement | null>(null);

  const load = useCallback(() => fetchBots(serverUrl).then((s) => (setState(s), setError(null)), (e) => setError(errText(e))), [serverUrl]);
  useEffect(() => void load(), [load]);

  // Each view is a step of the browser history, like the courses: the phone's back gesture works
  useEffect(() => {
    if (!entryNow()) writeEntry(view, "replaceState");
    const onPop = () => {
      const e = entryNow();
      if (e) setView(e);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const go = useCallback((next: BotsView, replace = false) => {
    const e: Entry = { ...next, steps: (entryNow()?.steps ?? 0) + (replace ? 0 : 1) };
    writeEntry(e, replace ? "replaceState" : "pushState");
    setView(e);
  }, []);
  const key = `${view.at}:${"id" in view ? view.id : ""}`;
  useLayoutEffect(() => {
    // Braces matter: scrollTo returns a promise in recent browsers, and an effect may not
    root.current?.closest(".app-scroll")?.scrollTo(0, 0);
  }, [key]);

  // A lesson at work: its progress, then what it changed
  const lesson = state?.runs.find((r) => r.kind === "lesson" && (r.status === "waiting" || r.status === "running")) ?? null;
  useEffect(() => {
    if (!lesson) return;
    const t = setTimeout(() => {
      void fetchRun(serverUrl, lesson.id).then(
        (r) => {
          if (r.status !== "waiting" && r.status !== "running") return void load();
          setState((s) => s && { ...s, runs: s.runs.map((x) => (x.id === r.id ? { ...r } : x)) });
        },
        () => setState((s) => s && { ...s, runs: [...s.runs] }),
      );
    }, 1500);
    return () => clearTimeout(t);
  }, [lesson, serverUrl, load]);

  const addRun = (r: BotRun) => setState((s) => s && { ...s, runs: [r, ...s.runs] });
  const put = (b: MadeBot, created?: boolean) => {
    setState((s) => s && { ...s, mine: created ? [...s.mine, b] : s.mine.map((x) => (x.id === b.id ? b : x)) });
    onSaved(b);
    if (created) go({ at: "bot", id: b.id }, view.at === "new");
  };

  const body = () => {
    if (!state)
      return error ? (
        <div className="py-16 text-center space-y-3">
          <p className="text-zinc-300">{error}</p>
          <Btn className="mx-auto" onClick={() => void load()}>Réessayer</Btn>
        </div>
      ) : (
        <p className="py-16 flex justify-center text-zinc-400"><Loader2 className="w-6 h-6 motion-safe:animate-spin" /><span className="sr-only">Chargement</span></p>
      );
    if (view.at === "bot" || view.at === "new") {
      const bot = view.at === "bot" ? (state.mine.find((b) => b.id === view.id) ?? null) : null;
      if (view.at === "bot" && !bot) return <p className="py-16 text-center text-zinc-400">Ce bot n'existe plus.</p>;
      return (
        <Editor
          key={bot?.id ?? "new"}
          serverUrl={serverUrl}
          bot={bot}
          theme={theme}
          games={games}
          runs={state.runs}
          notation={notation}
          phone={phone}
          onSaved={put}
          onRun={addRun}
          onPlay={onPlay}
          onGone={() => {
            if (bot) {
              setState((s) => s && { ...s, mine: s.mine.filter((x) => x.id !== bot.id) });
              onGone(bot.id);
            }
            go({ at: "list" }, true);
          }}
        />
      );
    }
    if (view.at === "arena") return <ArenaSetup serverUrl={serverUrl} mine={state.mine} friends={state.friends} first={view.first} onRun={(r) => (addRun(r), go({ at: "run", id: r.id }, true))} />;
    if (view.at === "run") return <ArenaView key={view.id} serverUrl={serverUrl} id={view.id} theme={theme} notation={notation} onAnalyse={onAnalyse} onDone={() => void load()} onAgain={() => go({ at: "arena" })} />;
    return <Home state={state} go={go} onPlay={onPlay} />;
  };
  return (
    <main ref={root} className={`${view.at === "bot" || view.at === "new" ? "max-w-7xl" : "max-w-6xl"} w-full mx-auto px-4 lg:px-6 py-4 lg:py-8`}>
      {body()}
    </main>
  );
}

const EXAMPLE = {
  look: { head: "automaton", color: "gold", hat: "none", item: "none" },
  brain: { humanity: 1, traits: { attack: 2.2, checks: 1.2, sacrifice: 2.6, trades: -2, pawns: 0.8, flanks: 1.4, center: 0.6, develop: 1.5, queen: 0.9, retreat: -2.4, king: -1 }, phases: { opening: 0, middle: 0, end: 0 }, loyalty: 0.8 },
};

function Home({ state, go, onPlay }: { state: BotsState; go: (v: BotsView) => void; onPlay: (b: MadeBot) => void }) {
  const { mine, friends } = state;
  const arenas = state.runs.filter((r) => r.kind === "arena");
  if (!mine.length && !friends.length)
    return (
      <div className="grid md:grid-cols-2 items-center gap-8 py-6 lg:py-12">
        <Imprint look={EXAMPLE.look} brain={EXAMPLE.brain} mood="happy" labels className="w-full max-w-[26rem] mx-auto" />
        <div className="space-y-4 text-center md:text-left">
          <h1 className="font-display text-4xl lg:text-5xl text-white leading-[1.05]">Fabrique ton adversaire</h1>
          <p className="text-zinc-300 max-w-md mx-auto md:mx-0">
            Donne-lui une tête, un nom et un caractère : chaque pétale est un trait. Puis fais-lui apprendre tes parties ou celles d'un champion, et envoie-le en tournoi.
          </p>
          <Btn kind="primary" className="!px-6 !py-3.5 !text-base mx-auto md:mx-0" onClick={() => go({ at: "new" })}>
            <Plus className="w-5 h-5" /> Créer mon premier bot
          </Btn>
        </div>
      </div>
    );
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Mes bots</h1>
        <div className="flex gap-2 w-full sm:w-auto">
          <Btn kind="primary" className="flex-1 sm:flex-none" disabled={mine.length >= MAX_BOTS} title={mine.length >= MAX_BOTS ? `${MAX_BOTS} bots au plus` : undefined} onClick={() => go({ at: "new" })}>
            <Plus className="w-4 h-4" /> Créer un bot
          </Btn>
          <Btn className="flex-1 sm:flex-none" onClick={() => go({ at: "arena" })}>
            <Swords className="w-4 h-4" /> Tournoi
          </Btn>
        </div>
      </header>
      {mine.length > 0 && (
        <section className="grid md:grid-cols-2 gap-4">
          {mine.map((b) => (
            <BotCard key={b.id} bot={b} lesson={state.runs.find((r) => r.kind === "lesson" && r.bot === b.id && (r.status === "running" || r.status === "waiting"))} onOpen={() => go({ at: "bot", id: b.id })} onPlay={() => onPlay(b)} />
          ))}
        </section>
      )}
      {friends.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl text-white">Chez tes amis</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {friends.map((b) => (
              <BotCard key={b.id} bot={b} onPlay={() => onPlay(b)} />
            ))}
          </div>
        </section>
      )}
      {arenas.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl text-white">Tournois</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {arenas.slice(0, 9).map((r) => {
              const table = r.players ? standings(r) : [];
              const live = r.status === "waiting" || r.status === "running";
              const best = table[0];
              return (
                <li key={r.id}>
                  <button type="button" onClick={() => go({ at: "run", id: r.id })} className="group w-full flex items-center gap-3 rounded-2xl border border-white/10 hover:border-white/25 bg-zinc-900/80 p-3 text-left transition-colors">
                    <span className="flex -space-x-3">
                      {table.slice(0, 3).map((x) => (
                        <BotAvatar key={x.i} player={x.player} className="w-10 h-10 rounded-full ring-2 ring-zinc-900" />
                      ))}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-white truncate">{live ? `En cours, ${pct(r.progress)}` : r.status === "done" && best ? `${nameOf(best.player)} gagne` : "Arrêté"}</span>
                      <span className="block text-xs text-zinc-400">
                        {many(table.length, "bot")}, {new Date(r.at).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function BotCard({ bot, lesson, onOpen, onPlay }: { bot: MadeBot; lesson?: BotRun; onOpen?: () => void; onPlay: () => void }) {
  const c = colorOf(bot.look.color);
  const n = gamesOf(bot.record);
  return (
    <article className="relative rounded-3xl border border-white/10 hover:border-white/20 transition-colors overflow-hidden flex items-center gap-4 p-4 sm:p-5" style={{ background: `radial-gradient(90% 120% at 0% 50%, ${c.bg}, #17171A 75%)` }}>
      <Imprint look={bot.look} brain={bot.brain} mood="happy" className="w-32 sm:w-44 shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <div>
          <h3 className="font-display text-xl sm:text-2xl text-white leading-tight break-words">
            {/* The whole card opens it, under its own buttons */}
            {onOpen ? <button type="button" onClick={onOpen} className="text-left uppercase after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-white">{bot.name}</button> : bot.name}
          </h3>
          <p className="text-sm text-zinc-400 truncate">{bot.owner ? `à ${bot.owner}` : bot.role}</p>
        </div>
        <p className="text-sm text-zinc-300 hidden sm:block">{describe(bot.brain)}</p>
        <p className="text-sm text-zinc-300 tabular-nums">
          <b className="text-white">{nb(bot.elo)}</b> Elo{n > 0 && <>, <b className="text-white">{pct((bot.record.wins + bot.record.draws / 2) / n)}</b> des points</>}
        </p>
        {n > 0 && <ScoreBar {...bot.record} />}
        {lesson ? <p className="flex items-center gap-2 text-sm text-zinc-300"><Loader2 className="w-4 h-4 motion-safe:animate-spin" /> En leçon, {pct(lesson.progress)}</p> : null}
        <div className="relative z-10 flex flex-wrap gap-2 pt-1 w-fit">
          <Btn kind="ivory" className="!py-2" onClick={onPlay}>
            <Play className="w-4 h-4" /> Jouer
          </Btn>
          {onOpen && (
            <Btn className="!py-2" onClick={onOpen}>
              <Settings2 className="w-4 h-4" /> Régler
            </Btn>
          )}
        </div>
      </div>
    </article>
  );
}
