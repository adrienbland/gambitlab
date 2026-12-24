import { useMemo } from "react";
import { Play, Repeat } from "lucide-react";
import type { SavedGameRecord } from "../../bridge/storage";
import type { BoardTheme } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import { AurelePortrait } from "./Aurele";
import { cardFen } from "./catalogue";
import { COURSES } from "./courses";
import type { LessonsView } from "./LessonsScreen";
import { plural } from "./parts";
import { loadProgress } from "./progress";
import { loadRepertoire, REVIEW_SIZE } from "./repertoire";
import { lastDays, rhythm, todayPlan, type ActiveDay } from "./today";

/** Read when the screen opens: nothing here changes while it is shown */
function useToday(games: SavedGameRecord[]) {
  return useMemo(() => {
    const now = Date.now();
    const p = loadProgress();
    const r = loadRepertoire();
    return { plan: todayPlan(COURSES, games, p, r, now), days: lastDays(games, p, r, now) };
  }, [games]);
}

/** Entraînement: the review of the day, the course to go on with, and the last seven days. */
export function TodayPanel({ games, theme, onOpen }: { games: SavedGameRecord[]; theme: BoardTheme; onOpen: (view: LessonsView) => void }) {
  const { plan, days } = useToday(games);
  const { course, due } = plan;
  const review = Math.min(due, REVIEW_SIZE);
  return (
    <section aria-label="Aujourd'hui" className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="bg-zinc-900 p-4 sm:p-5 flex gap-4 sm:gap-5">
        <span className="w-24 sm:w-32 shrink-0 self-start">
          <MiniBoard fen={cardFen(course)} theme={theme} flipped={course.side === "black"} />
        </span>
        <div className="min-w-0 flex-1 flex flex-col gap-1">
          <h2 className="font-display text-xl sm:text-2xl leading-tight text-white text-balance">{course.title}</h2>
          <p className="text-sm text-zinc-300">
            {plan.started
              ? `Leçon ${plan.index + 1} sur ${course.lessons.length} : ${course.lessons[plan.index]!.title}`
              : plan.advice
                ? `Vue dans ${plural(plan.advice.games, "partie")}, pour ${Math.round(plan.advice.points * 100)} % des points.`
                : `Un cours de ${plural(course.lessons.length, "leçon")} pour commencer.`}
          </p>
          <button
            type="button"
            onClick={() => onOpen(plan.started ? { at: "lesson", course: course.id, index: plan.index } : { at: "course", course: course.id })}
            className={`mt-auto self-start inline-flex items-center gap-2 h-11 px-4 rounded-xl text-sm font-bold transition-colors ${due > 0 ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-100" : "bg-amber-500 hover:bg-amber-600 text-white"}`}
          >
            <Play className="w-4 h-4 fill-current" /> {plan.started ? "Reprendre" : "Voir le cours"}
          </button>
        </div>
      </div>
      <div className="bg-zinc-900 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center gap-3.5">
          <AurelePortrait mood={due > 0 ? "happy" : "neutral"} size="w-12 h-12" />
          <p className="min-w-0 flex-1 text-sm text-zinc-200 leading-snug">
            {due > 0
              ? `${plural(due, "ligne")} de ton répertoire à rejouer de mémoire.`
              : plan.starred === 0
                ? "Mets une étoile sur tes ouvertures : je te ferai réviser leurs lignes."
                : plan.nextIn === null
                  ? "Finis une leçon de ton répertoire : sa ligne reviendra ici demain."
                  : `Répertoire à jour. Prochaine révision ${plan.nextIn <= 1 ? "demain" : `dans ${plan.nextIn} jours`}.`}
          </p>
          {due > 0 ? (
            <button type="button" onClick={() => onOpen({ at: "review" })} className="shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-colors">
              <Repeat className="w-4 h-4" /> Réviser{review < due ? ` ${review}` : ""}
            </button>
          ) : null}
        </div>
        <Week days={days} />
      </div>
    </section>
  );
}

const dayName = (day: number, weekday: "narrow" | "long") => new Date(day * 86_400_000).toLocaleDateString("fr-FR", { weekday, timeZone: "UTC" });

/** Seven days, filled when something was played or learned */
function Week({ days }: { days: ActiveDay[] }) {
  const streak = rhythm(days);
  const active = days.filter((d) => d.games + d.lessons > 0).length;
  return (
    <div className="mt-auto space-y-2">
      <ol className="flex gap-1.5">
        {days.map((d, i) => {
          const on = d.games + d.lessons > 0;
          const today = i === days.length - 1;
          const what = [d.games ? plural(d.games, "partie") : null, d.lessons ? "du travail dans les cours" : null].filter(Boolean).join(", ") || "rien";
          return (
            <li key={d.day} title={`${today ? "Aujourd'hui" : dayName(d.day, "long")} : ${what}`} className="flex-1 text-center">
              <span className={`block h-7 rounded-md ${on ? "bg-emerald-500" : "bg-white/[0.07]"} ${today ? "ring-2 ring-offset-2 ring-offset-zinc-900 ring-zinc-400" : ""}`} />
              <span aria-hidden="true" className={`block pt-1.5 text-xs uppercase ${today ? "text-white font-semibold" : "text-zinc-400"}`}>
                {dayName(d.day, "narrow")}
              </span>
              <span className="sr-only">{`${today ? "Aujourd'hui" : dayName(d.day, "long")} : ${what}`}</span>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-zinc-400">
        {streak >= 2 ? `${streak >= days.length ? `${streak} jours d'affilée ou plus` : `${streak} jours d'affilée`}.` : active === 0 ? "Rien ces sept derniers jours : une partie ou une leçon suffit pour repartir." : `${plural(active, "jour")} sur les sept derniers.`}
      </p>
    </div>
  );
}

/** Home: one line each for the review of the day and the course under way. Nothing to do, nothing shown. */
export function TodayStrip({ games, theme, onOpen }: { games: SavedGameRecord[]; theme: BoardTheme; onOpen: (view: LessonsView) => void }) {
  const { plan } = useToday(games);
  const { course, due } = plan;
  // One lost game proves nothing: an opening is named here once it has cost points several times
  const advice = plan.advice && plan.advice.games >= 3 && plan.advice.points < 0.5 ? plan.advice : null;
  if (!due && !plan.started && !advice) return null;
  const row = "flex items-center gap-3.5 rounded-2xl border border-white/10 bg-zinc-900/80 hover:border-white/25 p-3 pr-4 text-left transition-colors min-w-0";
  return (
    <section aria-label="Entraînement du jour" className="grid gap-3 md:grid-cols-2 [&>:only-child]:md:col-span-2">
      {due > 0 && (
        <button type="button" onClick={() => onOpen({ at: "review" })} className={row}>
          <AurelePortrait mood="happy" size="w-12 h-12" />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-white">Révision du jour</span>
            <span className="block text-sm text-zinc-400 truncate">{plural(due, "ligne")} à rejouer de mémoire</span>
          </span>
          <Repeat className="w-5 h-5 shrink-0 text-amber-400" />
        </button>
      )}
      {(plan.started || advice) && (
        <button type="button" onClick={() => onOpen(plan.started ? { at: "lesson", course: course.id, index: plan.index } : { at: "course", course: course.id })} className={row}>
          <span className="w-12 shrink-0">
            <MiniBoard fen={cardFen(course)} theme={theme} flipped={course.side === "black"} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-white truncate">{course.title}</span>
            <span className="block text-sm text-zinc-400 truncate">
              {plan.started
                ? `Leçon ${plan.index + 1} : ${course.lessons[plan.index]!.title}`
                : `Tu perds des points dans cette ouverture : ${Math.round(advice!.points * 100)} % en ${plural(advice!.games, "partie")}`}
            </span>
          </span>
          <Play className="w-5 h-5 shrink-0 text-amber-400" />
        </button>
      )}
    </section>
  );
}
