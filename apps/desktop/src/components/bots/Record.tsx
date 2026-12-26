import type { BotRun, MadeBot } from "@gambitlab/protocol";
import { BotAvatar, nameOf } from "./Arena";
import { Curve, ScoreBar, ScoreLegend } from "./charts";
import { gamesOf, many, nb, pct } from "./traits";

/** What it did in tournaments: its rating over time, and who it beats */
export function Record({ bot, runs, color }: { bot: MadeBot; runs: BotRun[]; color: string }) {
  const played = gamesOf(bot.record);
  const events = runs.filter((r) => r.kind === "arena" && r.status === "done" && r.players?.some((p) => p.made === bot.id && p.rating)).reverse();
  if (!played)
    return (
      <p className="rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center text-sm text-zinc-400">
        Pas encore de tournoi. Inscris-le dans l'arène contre tes autres bots ou les habitants du domaine : son classement se mesure là.
      </p>
    );
  const points = events.flatMap((r, i) => {
    const [before, after] = r.players!.find((p) => p.made === bot.id)!.rating!;
    const day = new Date(r.at).toLocaleDateString("fr-FR", { day: "numeric", month: "numeric" });
    return i === 0 ? [{ value: before, tick: "", note: "au départ" }, { value: after, tick: day }] : [{ value: after, tick: day }];
  });
  const foes = new Map<string, { player: NonNullable<BotRun["players"]>[number]; w: number; d: number; l: number }>();
  for (const r of events)
    for (const g of r.games ?? []) {
      const side = r.players![g.white]!.made === bot.id ? "white" : r.players![g.black]!.made === bot.id ? "black" : null;
      if (!side || !g.result) continue;
      const foe = r.players![side === "white" ? g.black : g.white]!;
      const key = foe.made ?? `${foe.playstyle}-${foe.elo}`;
      const s = foes.get(key) ?? { player: foe, w: 0, d: 0, l: 0 };
      s[g.result === "draw" ? "d" : g.result === side ? "w" : "l"]++;
      foes.set(key, s);
    }
  const { wins, draws, losses } = bot.record;
  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-4">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
          <p>
            <span className="block text-sm text-zinc-400">Classement mesuré</span>
            <span className="font-display text-4xl text-white tabular-nums">{nb(bot.rating)}</span>
          </p>
          <p className="text-sm text-zinc-300 max-w-xs">
            {played < 20 ? "Encore peu de parties : il en faut une vingtaine pour un chiffre fiable." : Math.abs(bot.rating - bot.elo) < 60 ? "Il joue à son niveau affiché." : bot.rating > bot.elo ? "Il fait mieux que son niveau affiché." : "Il fait moins bien que son niveau affiché : son caractère lui coûte des points."}
          </p>
        </div>
        {points.length > 1 && <Curve wide title="Classement, tournoi après tournoi" points={points} format={(v) => nb(Math.round(v))} color={color} />}
        <div className="space-y-2">
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-zinc-300">
              {many(played, "partie")}, {pct((wins + draws / 2) / played)} des points
            </span>
            <ScoreLegend />
          </div>
          <ScoreBar wins={wins} draws={draws} losses={losses} tall />
        </div>
      </section>
      {foes.size > 0 && (
        <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-3">
          <h3 className="font-display text-lg text-white">Contre qui</h3>
          <table className="w-full text-sm">
            <thead className="sr-only">
              <tr>
                <th>Adversaire</th>
                <th>Bilan</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              {[...foes.values()]
                .sort((a, b) => b.w + b.d + b.l - (a.w + a.d + a.l))
                .map(({ player, w, d, l }) => (
                  <tr key={player.made ?? `${player.playstyle}-${player.elo}`} className="border-t border-white/5">
                    <td className="py-2 pr-3">
                      <span className="flex items-center gap-2.5 min-w-0">
                        <BotAvatar player={player} className="w-8 h-8" />
                        <span className="min-w-0">
                          <span className="block text-zinc-100 truncate">{nameOf(player)}</span>
                          <span className="block text-xs text-zinc-500 tabular-nums">{nb(player.elo)}</span>
                        </span>
                      </span>
                    </td>
                    <td className="w-[40%]">
                      <ScoreBar wins={w} draws={d} losses={l} />
                    </td>
                    <td className="pl-3 text-right tabular-nums text-zinc-200 whitespace-nowrap">
                      {String(w + d / 2).replace(".", ",")} sur {w + d + l}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
