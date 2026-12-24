import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import type { SavedGameRecord } from "../bridge/storage";
import { COURSES } from "./lessons/courses";
import { openingResults } from "./lessons/gameReport";
import { plural } from "./lessons/parts";
import { SideDot } from "./ui";

/** Green / grey / red bar of a set of results */
export function ResultBar({ c, className = "h-2" }: { c: { games: number; wins: number; draws: number; losses: number }; className?: string }) {
  const w = (n: number) => ({ width: c.games ? `${(n / c.games) * 100}%` : "0%" });
  return (
    <span className={`flex ${className} rounded-full overflow-hidden bg-zinc-800`} role="img" aria-label={`${plural(c.wins, "victoire")}, ${plural(c.draws, "nulle")}, ${plural(c.losses, "défaite")}`}>
      <span className="bg-emerald-500" style={w(c.wins)} />
      <span className="bg-zinc-400" style={w(c.draws)} />
      <span className="bg-loss-500" style={w(c.losses)} />
    </span>
  );
}

const SHOWN = 8;

/** Mes parties › Ouvertures: what each opening brings, by side, with its games and its course. */
export function OpeningTable({ games, onGames, onCourse }: { games: SavedGameRecord[]; onGames: (name: string, side: "white" | "black") => void; onCourse: (course: string) => void }) {
  const rows = useMemo(() => openingResults(COURSES, games), [games]);
  const [all, setAll] = useState<{ white: boolean; black: boolean }>({ white: false, black: false });
  if (rows.length === 0)
    return (
      <p className="rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center text-sm text-zinc-300">
        Aucune ouverture reconnue ici. Elles apparaissent dès qu'une partie terminée dépasse les premiers coups.
      </p>
    );
  return (
    <div className="grid gap-x-8 gap-y-7 lg:grid-cols-2 items-start">
      {(["white", "black"] as const).map((side) => {
        const own = rows.filter((r) => r.side === side);
        const shown = all[side] ? own : own.slice(0, SHOWN);
        return (
          <section key={side} aria-labelledby={`ouvertures-${side}`} className="min-w-0">
            <h2 id={`ouvertures-${side}`} className="flex items-center gap-2 font-display text-xl text-white">
              <SideDot side={side} /> {side === "white" ? "Avec les blancs" : "Avec les noirs"}
            </h2>
            {own.length === 0 ? (
              <p className="py-4 text-sm text-zinc-400">Aucune partie de ce côté.</p>
            ) : (
              <ul className="divide-y divide-white/10">
                {shown.map((r) => (
                  <li key={r.name} className="py-3 flex items-center gap-3">
                    <button type="button" onClick={() => onGames(r.name, side)} title="Voir ces parties" className="group min-w-0 flex-1 text-left space-y-1.5">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-white truncate group-hover:underline underline-offset-4">{r.name}</span>
                        <span className="shrink-0 font-bold text-white tabular-nums">{r.points} %</span>
                      </span>
                      <ResultBar c={r} />
                      <span className="block text-sm text-zinc-400">
                        {plural(r.games, "partie")}
                        {r.accuracy !== null && `, précision ${String(r.accuracy).replace(".", ",")} %`}
                      </span>
                    </button>
                    {r.course && (
                      <button
                        type="button"
                        onClick={() => onCourse(r.course!.id)}
                        title={r.course.title}
                        aria-label={`Ouvrir le cours ${r.course.title}`}
                        className="shrink-0 inline-flex items-center gap-2 h-11 px-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100 transition-colors"
                      >
                        <BookOpen className="w-4 h-4 text-amber-400" /> Cours
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {own.length > SHOWN && (
              <button type="button" onClick={() => setAll((a) => ({ ...a, [side]: !a[side] }))} className="text-sm text-zinc-300 hover:text-white underline underline-offset-4">
                {all[side] ? "Afficher moins" : `Voir les ${own.length} ouvertures`}
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
