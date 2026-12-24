import { ChevronRight, Repeat } from "lucide-react";
import { MiniBoard } from "../MiniBoard";
import type { BoardTheme } from "../Board2D";
import { SideDot } from "../ui";
import { AurelePortrait } from "./Aurele";
import { cardFen } from "./catalogue";
import { plural } from "./parts";
import { REVIEW_SIZE } from "./repertoire";
import type { Course } from "./types";

/** "Mon répertoire": the review of the day, and the starred openings of each side. */
export function RepertoirePanel({
  starred,
  due,
  nextIn,
  theme,
  onReview,
  onOpen,
  onChoose,
}: {
  starred: Course[];
  due: number;
  /** Days before the next review; null when no line has been learned yet */
  nextIn: number | null;
  theme: BoardTheme;
  onReview: () => void;
  onOpen: (course: Course) => void;
  onChoose: (side: "white" | "black") => void;
}) {
  const today = Math.min(due, REVIEW_SIZE);
  const says =
    starred.length === 0
      ? "Mets une étoile sur les ouvertures que tu veux jouer. Je te ferai réviser leurs lignes, juste avant que tu les oublies."
      : due > 0
        ? due > REVIEW_SIZE
          ? `${due} lignes ont pris la poussière. On en rouvre ${REVIEW_SIZE} aujourd'hui, le reste attendra.`
          : `${due > 1 ? `${due} lignes sont prêtes` : "Une ligne est prête"} à être rejouée${due > 1 ? "s" : ""} de mémoire.`
        : nextIn === null
          ? "Finis une première leçon : sa ligne reviendra ici le lendemain."
          : `Tout est à jour. Prochaine révision ${nextIn <= 1 ? "demain" : `dans ${nextIn} jours`}.`;
  return (
    <section aria-labelledby="repertoire" className="rounded-3xl border border-white/10 bg-zinc-900/80 p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex items-start gap-3.5">
        <AurelePortrait mood={due > 0 ? "happy" : "neutral"} size="w-14 h-14" />
        <div className="min-w-0">
          <h2 id="repertoire" className="font-display text-xl text-white">
            Mon répertoire
          </h2>
          <p className="text-sm text-zinc-300 leading-snug">{says}</p>
        </div>
      </div>
      {due > 0 && (
        <button type="button" onClick={onReview} className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors">
          <Repeat className="w-4 h-4" /> Réviser {plural(today, "ligne")}
        </button>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {(["white", "black"] as const).map((side) => {
          const own = starred.filter((c) => c.side === side);
          return (
            <div key={side} className="min-w-0 space-y-1.5">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-zinc-300">
                <SideDot side={side} /> {side === "white" ? "Avec les blancs" : "Avec les noirs"}
              </h3>
              {own.length === 0 ? (
                <button
                  type="button"
                  onClick={() => onChoose(side)}
                  className="w-full flex items-center justify-between gap-2 rounded-xl border border-dashed border-white/20 px-3 h-12 text-sm text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
                >
                  Choisir une ouverture <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <ul className="space-y-1.5 max-h-[10.5rem] overflow-y-auto">
                  {own.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => onOpen(c)} className="w-full flex items-center gap-2.5 rounded-xl bg-white/[0.04] hover:bg-white/10 p-1.5 pr-3 text-left transition-colors">
                        <span className="w-9 shrink-0">
                          <MiniBoard fen={cardFen(c)} theme={theme} flipped={side === "black"} />
                        </span>
                        <span className="text-sm font-semibold text-white truncate">{c.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
