import { BOT_TOP_LEVEL, levelOf, xpAt, type BotDay, type BotMemory, type BotTrap, type MadeBot } from "@gambitlab/protocol";
import { frenchSan } from "@gambitlab/chess-core";
import type { BoardTheme } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import { Toggle } from "../ui";
import { Curve, ScoreBar, ScoreLegend } from "./charts";
import { change, count, many, nb, outcome, results } from "./traits";

/** Its level, and how far the next one is */
export function LevelBar({ xp, color, from, className = "" }: { xp: number; color: string; /** Points before the game: the part just won is brighter */ from?: number; className?: string }) {
  const level = levelOf(xp);
  const top = level >= BOT_TOP_LEVEL;
  const [a, b] = [xpAt(level), xpAt(level + 1)];
  const at = (v: number) => (top ? 100 : Math.max(0, Math.min(100, ((v - a) / (b - a)) * 100)));
  const was = from === undefined ? at(xp) : at(from);
  return (
    <span className={`block space-y-1 ${className}`}>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-zinc-100 whitespace-nowrap">
          Niveau <b className="font-display text-2xl text-white tabular-nums">{level}</b>
        </span>
        <span className="text-xs text-zinc-400 tabular-nums text-right">{top ? "le plus haut, mais il apprend encore" : `encore ${nb(b - xp)} pt${b - xp > 1 ? "s" : ""}`}</span>
      </span>
      <span className="relative block h-2 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-label="Vers le niveau suivant" aria-valuenow={Math.round(at(xp))}>
        <span className="bot-xp absolute inset-y-0 left-0 rounded-full" style={{ width: `${at(xp)}%`, background: color }} />
        {from !== undefined && <span className="absolute inset-y-0 left-0 rounded-l-full bg-black/40" style={{ width: `${was}%` }} />}
      </span>
    </span>
  );
}

const Trap = ({ trap, theme, french }: { trap: BotTrap; theme: BoardTheme; french: boolean }) => (
  <figure className="space-y-1 min-w-0">
    <MiniBoard fen={trap.fen} theme={theme} flipped={trap.fen.split(" ")[1] === "b"} arrows={[{ uci: trap.uci, color: "#e0364c" }]} />
    <figcaption className="text-xs text-zinc-400 text-center">
      Plus jamais <b className="text-zinc-100">{french ? frenchSan(trap.san) : trap.san}</b>
    </figcaption>
  </figure>
);

/** What a game changed in it, in a few words each */
export function learnedLines(day: BotDay): string[] {
  const tastes = (day.tastes ?? []).map(change);
  return [
    ...(day.opening ? [`Ton ouverture : ${day.opening}`] : []),
    ...(tastes.length ? [`Comme toi : ${tastes.join(", ")}`] : []),
    ...(day.traps?.length ? [`${many(day.traps.length, "erreur")} qu'il ne refera plus`] : []),
  ];
}

const told = (d: BotDay) => {
  if (d.who === "arena") {
    const what = d.rival === undefined ? "Tournoi" : d.rival ? `Duel contre ${d.rival}` : "Duel";
    return `${what}${d.name ? `, lancé par ${d.name}` : ""} : ${results(d.score)}`;
  }
  const o = outcome(d);
  const who = d.who === "owner" ? "toi" : d.name || "un ami";
  return o === "draw" ? `Nulle contre ${who}` : o === "win" ? `Il a battu ${who === "toi" ? "son maître" : who}` : who === "toi" ? "Tu l'as battu" : `Battu par ${who}`;
};

/** Its progress: the level over time, who it beats, its diary and the mistakes it remembers */
export function Growth({ bot, memory, color, theme, french, onLearning }: { bot: MadeBot; memory: BotMemory | null; color: string; theme: BoardTheme; french: boolean; onLearning: (on: boolean) => void }) {
  if (!memory) return null;
  const { days, traps } = memory;
  const pause = (
    <section className="rounded-2xl border border-white/10 px-4 py-2">
      <Toggle label="Il apprend" hint={bot.learning ? "Chaque partie contre lui le change." : "En pause : il joue tel qu'il est, rien ne change."} value={bot.learning} onChange={onLearning} />
    </section>
  );
  if (!days.length)
    return (
      <div className="space-y-5">
        <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-5 sm:p-6 space-y-5">
          <h3 className="font-display text-xl text-white">Il ne sait encore rien</h3>
          <ul className="space-y-4">
            {[
              ["Joue contre lui", "C'est le seul entraînement. Il gagne des niveaux à chaque partie, et plus vite quand tu le bats."],
              ["Il prend tes habitudes", "Tes ouvertures, ta façon d'attaquer ou d'attendre : au bout de cinq parties, tu te reconnaîtras."],
              ["Il retient ses erreurs", "Le même piège ne marche pas deux fois."],
            ].map(([title, text]) => (
              <li key={title}>
                <p className="font-semibold text-white">{title}</p>
                <p className="text-sm text-zinc-300">{text}</p>
              </li>
            ))}
          </ul>
        </section>
        {pause}
      </div>
    );
  const level = (xp: number) => {
    // Between two levels too, so that every game shows on the curve
    const l = levelOf(xp);
    return l >= BOT_TOP_LEVEL ? l : l + (xp - xpAt(l)) / (xpAt(l + 1) - xpAt(l));
  };
  const last = days.slice(-40);
  const { owner, friends, bots } = bot.record;
  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-5">
        <Curve
          wide
          title="Son niveau, partie après partie"
          color={color}
          format={(v) => String(Math.max(1, Math.floor(v)))}
          points={[{ value: level(last[0]!.xp[0]), tick: "", note: "au début" }, ...last.map((d) => ({ value: level(d.xp[1]), tick: new Date(d.at).toLocaleDateString("fr-FR", { day: "numeric", month: "numeric" }), note: told(d).toLowerCase() }))]}
        />
        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="text-sm text-zinc-300">Ses résultats</h3>
            <ScoreLegend />
          </div>
          {([["Contre toi", owner], ["Contre tes amis", friends], ["Contre des bots", bots]] as const).map(([label, s]) =>
            count(s) ? (
              <div key={label} className="grid grid-cols-[7.5rem_minmax(0,1fr)_auto] items-center gap-3 text-sm">
                <span className="text-zinc-100">{label}</span>
                <ScoreBar score={s} tall />
                <span className="tabular-nums text-zinc-400">{s.join(" / ")}</span>
              </div>
            ) : null,
          )}
        </div>
      </section>

      {pause}

      {traps.length > 0 && (
        <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-3">
          <div>
            <h3 className="font-display text-lg text-white">Il ne se fera plus avoir</h3>
            <p className="text-sm text-zinc-400">{traps.length > 1 ? `${nb(traps.length)} erreurs retenues, les dernières ici.` : "Sa première erreur retenue."}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{traps.slice(-4).reverse().map((t) => <Trap key={`${t.fen}${t.uci}`} trap={t} theme={theme} french={french} />)}</div>
        </section>
      )}

      <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4">
        <h3 className="font-display text-lg text-white mb-1">Son journal</h3>
        <ol>
          {[...days].reverse().slice(0, 25).map((d) => {
            const [a, b] = [levelOf(d.xp[0]), levelOf(d.xp[1])];
            return (
              <li key={d.at} className="flex gap-4 py-3 border-t border-white/5 first:border-0">
                <span className="w-14 shrink-0 text-sm text-zinc-500 tabular-nums">{new Date(d.at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-100">{told(d)}</p>
                  {learnedLines(d).map((l) => (
                    <p key={l} className="text-sm text-zinc-400">{l}</p>
                  ))}
                </div>
                <span className={`shrink-0 text-sm tabular-nums ${b > a ? "font-semibold text-white" : "text-zinc-400"}`}>{b > a ? `niveau ${b}` : d.xp[1] > d.xp[0] ? `+${d.xp[1] - d.xp[0]}` : ""}</span>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
