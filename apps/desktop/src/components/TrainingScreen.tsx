import { BookOpen, Bot, ChevronRight, Puzzle, Radar, Star, Swords } from "lucide-react";
import { getTrainingLevel, loadStoryProgress } from "./story";
import { levelsDone, starTotals } from "./story/progress";
import type { SavedGameRecord } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { COURSES } from "./lessons/courses";
import type { LessonsView } from "./lessons/LessonsScreen";
import { TodayPanel } from "./lessons/TodayPanel";
import { plural } from "./lessons/parts";
import { loadProgress as loadLessonProgress } from "./lessons/progress";

/**
 * The Entraînement space: what to do today, then the story (the app's flagship), the courses, the
 * puzzles and the diagnostic, each with where the player stands.
 */
export function TrainingScreen({
  signedIn,
  games,
  theme,
  onStory,
  onLessons,
  onLessonsAt,
  onPuzzles,
  onDiagnostic,
  onBots,
}: {
  signedIn: boolean;
  games: SavedGameRecord[];
  theme: BoardTheme;
  onStory: () => void;
  onLessons: () => void;
  /** Opens the courses on the review, a course or a lesson */
  onLessonsAt: (view: LessonsView) => void;
  onPuzzles: () => void;
  onDiagnostic: () => void;
  onBots: () => void;
}) {
  const story = loadStoryProgress();
  const stars = starTotals(story);
  const done = levelsDone(story);
  const level = getTrainingLevel();
  const progress = loadLessonProgress();
  const lessons = COURSES.filter((c) => !c.soon).flatMap((c) => c.lessons);
  const total = lessons.length;
  const read = lessons.filter((l) => progress.done[l.id]).length;

  return (
    <main className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-5">
      {/* On a phone the top bar already says it */}
      <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Entraînement</h1>
      <div className="!mt-0 sm:!mt-5">
        <TodayPanel games={games} theme={theme} onOpen={onLessonsAt} />
      </div>

      {/* The story: big, with the chapter's progress */}
      <button
        type="button"
        onClick={onStory}
        data-tour="training-story"
        className="group relative w-full overflow-hidden rounded-3xl border border-amber-500/30 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        style={{ background: "radial-gradient(120% 140% at 85% 10%, #4A0F17 0%, #1E0B0E 45%, #0E0E10 100%)" }}
      >
        <svg aria-hidden="true" viewBox="0 0 400 160" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 w-full h-full opacity-40">
          <path d="M250 160 V90 l20-25 20 25 V160 M300 160 V70 l25-35 25 35 V160 M355 160 V100 l15-20 15 20 V160" fill="#0A0708" />
          <circle cx="330" cy="38" r="16" fill="#F2EDE3" opacity=".18" />
          <path d="M60 140 Q120 100 180 130 T300 120" stroke="#D7263D" strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 6" fill="none" />
        </svg>
        <div className="relative p-5 sm:p-6 lg:p-8 flex flex-wrap items-end gap-4 sm:gap-6">
          <div className="flex-1 min-w-[16rem] space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
              <Swords className="w-3.5 h-3.5" /> Histoire · Chapitre 1
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-white">Le domaine des Vespera</h2>
            <p className="hidden sm:block text-sm text-zinc-300 max-w-xl">
              Cinq mondes, quarante niveaux, des boss aux règles spéciales. Gagne les cinq sceaux du domaine et découvre ce qui est arrivé à ton grand-oncle.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm">
              <span className="flex items-center gap-1 text-zinc-100 tabular-nums">
                <Star className="w-4 h-4 fill-[#F2EDE3] text-[#F2EDE3]" /> {stars.ivory}
              </span>
              <span className="flex items-center gap-1 text-zinc-100 tabular-nums">
                <Star className="w-4 h-4 fill-[#4FA3E0] text-[#4FA3E0]" /> {stars.blue}
              </span>
              <span className="flex items-center gap-1 text-zinc-100 tabular-nums">
                <Star className="w-4 h-4 fill-[#F06FA8] text-[#F06FA8]" /> {stars.pink}
              </span>
              <span className="text-zinc-400">/ {stars.max}</span>
              <span className="text-zinc-400">· {done} niveau{done > 1 ? "x" : ""} sur 40</span>
              {level.set && <span className="text-zinc-400">· Niveau Entraînement {level.r.toLocaleString("fr-FR")}</span>}
            </div>
            <div className="h-1.5 w-full max-w-md rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${(done / 40) * 100}%` }} />
            </div>
          </div>
          <span className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 group-hover:bg-amber-600 text-white font-bold">
            {done > 0 ? "Continuer" : "Commencer l'histoire"} <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </button>

      <section className="grid gap-3 md:gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Tile
          icon={BookOpen}
          title="Cours"
          text={`${COURSES.filter((c) => !c.soon).length} cours avec Maître Aurèle : ouvertures, tactique, milieu de partie, finales.`}
          meta={read ? `${plural(read, "leçon finie", "leçons finies")} sur ${total}` : `${total} leçons`}
          progress={total ? (read / total) * 100 : 0}
          onClick={onLessons}
          tour="training-lessons"
        />
        <Tile
          icon={Puzzle}
          title="Problèmes"
          text="Les 5 du jour avec Nyx, ton classement, les séries chrono et survie, 47 thèmes."
          meta={signedIn ? "Ta flamme t'attend" : "Compte gratuit demandé"}
          onClick={onPuzzles}
          tour="training-puzzles"
        />
        <Tile
          icon={Radar}
          title="Mes points faibles"
          text="Le diagnostic de tes parties Chess.com et des exercices tirés de tes vraies erreurs."
          onClick={onDiagnostic}
          tour="training-diagnostic"
        />
        <Tile
          icon={Bot}
          title="Mes bots"
          text="Fabrique ton adversaire : sa tête, son caractère, ses ouvertures. Il apprend de tes parties et joue des tournois."
          onClick={onBots}
          tour="training-bots"
        />
      </section>
    </main>
  );
}

function Tile({
  icon: Icon,
  title,
  text,
  meta,
  progress,
  onClick,
  tour,
}: {
  icon: typeof BookOpen;
  title: string;
  text: string;
  meta?: string;
  progress?: number;
  onClick: () => void;
  tour?: string;
}) {
  return (
    <button
      type="button"
      data-tour={tour}
      onClick={onClick}
      className="group rounded-2xl bg-zinc-900/80 border border-white/10 hover:border-white/25 p-4 md:p-5 text-left flex md:flex-col gap-4 md:gap-3 transition-colors"
    >
      <span className="shrink-0 w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-400 grid place-items-center">
        <Icon className="w-5 h-5" />
      </span>
      <span className="min-w-0 flex-1 flex flex-col gap-1">
        <span className="flex items-center justify-between gap-2 font-display text-lg md:text-xl text-white">
          {title}
          <ChevronRight className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition motion-reduce:transform-none" />
        </span>
        <span className="text-sm text-zinc-400">{text}</span>
        {meta && <span className="mt-auto pt-1.5 text-sm text-zinc-300">{meta}</span>}
        {progress !== undefined && (
          <span className="block h-1.5 rounded-full bg-white/10 overflow-hidden">
            <span className="block h-full bg-emerald-500" style={{ width: `${progress}%` }} />
          </span>
        )}
      </span>
    </button>
  );
}
