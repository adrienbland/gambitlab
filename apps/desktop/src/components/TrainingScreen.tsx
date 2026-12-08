import { BookOpen, ChevronRight, Puzzle, Radar, Star, Swords } from "lucide-react";
import { getTrainingLevel, loadStoryProgress } from "./story";
import { levelsDone, starTotals } from "./story/progress";
import { globalPercent, loadProgress as loadLessonProgress } from "./lessons/progress";
import { Card } from "./ui";

/**
 * The Entraînement space: the story first (the app's flagship), then the courses, the puzzles and
 * the diagnostic, each with where the player stands.
 */
export function TrainingScreen({
  signedIn,
  onStory,
  onLessons,
  onPuzzles,
  onDiagnostic,
}: {
  signedIn: boolean;
  onStory: () => void;
  onLessons: () => void;
  onPuzzles: () => void;
  onDiagnostic: () => void;
}) {
  const story = loadStoryProgress();
  const stars = starTotals(story);
  const done = levelsDone(story);
  const level = getTrainingLevel();
  const lessons = globalPercent(loadLessonProgress());

  return (
    <main className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-5">
      <header className="space-y-1">
        <h1 className="font-display text-3xl lg:text-4xl text-white">Entraînement</h1>
        <p className="text-zinc-400">Une histoire à vivre, des cours, des problèmes : tout ce qui te fait progresser.</p>
      </header>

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
        <div className="relative p-6 lg:p-8 flex flex-wrap items-end gap-6">
          <div className="flex-1 min-w-[16rem] space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
              <Swords className="w-3.5 h-3.5" /> Histoire · Chapitre 1
            </span>
            <h2 className="font-display text-3xl lg:text-4xl text-white">Le domaine des Vespera</h2>
            <p className="text-sm text-zinc-300 max-w-xl">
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
              <span className="text-zinc-500">/ {stars.max}</span>
              <span className="text-zinc-500">· {done} niveau{done > 1 ? "x" : ""} sur 40</span>
              {level.set && <span className="text-zinc-500">· Niveau Entraînement {level.r.toLocaleString("fr-FR")}</span>}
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

      <section className="grid gap-4 md:grid-cols-3">
        <Tile
          icon={BookOpen}
          title="Cours"
          text="Les leçons de Maître Aurèle : apprendre les règles, puis les premières tactiques."
          meta={`${lessons} % terminé`}
          progress={lessons}
          action="Ouvrir les cours"
          onClick={onLessons}
          tour="training-lessons"
        />
        <Tile
          icon={Puzzle}
          title="Problèmes"
          text="Les 5 du jour avec Nyx, ton classement, les séries chrono et survie, 47 thèmes."
          meta={signedIn ? "Ta flamme t'attend" : "Compte gratuit demandé"}
          action="Faire les problèmes"
          onClick={onPuzzles}
          tour="training-puzzles"
        />
        <Tile
          icon={Radar}
          title="Mes points faibles"
          text="Le diagnostic de tes parties Chess.com et des exercices tirés de tes vraies erreurs."
          action="Ouvrir le diagnostic"
          onClick={onDiagnostic}
          tour="training-diagnostic"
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
  action,
  onClick,
  tour,
}: {
  icon: typeof BookOpen;
  title: string;
  text: string;
  meta?: string;
  progress?: number;
  action: string;
  onClick: () => void;
  tour?: string;
}) {
  return (
    <Card tour={tour} className="flex flex-col gap-3">
      <span className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-400 grid place-items-center">
        <Icon className="w-5 h-5" />
      </span>
      <div className="space-y-1 flex-1">
        <h2 className="font-display text-xl text-white">{title}</h2>
        <p className="text-sm text-zinc-400">{text}</p>
      </div>
      {meta && <p className="text-xs text-zinc-500">{meta}</p>}
      {progress !== undefined && (
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
        </div>
      )}
      <button type="button" onClick={onClick} className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold text-sm">
        {action}
      </button>
    </Card>
  );
}
