import { BookOpen, Puzzle, Radar, Swords } from "lucide-react";
import { Card } from "./ui";

/**
 * The Entraînement space: everything that helps the player progress. For now the diagnostic
 * ("Mes points faibles"); problems, courses and the story mode come next.
 */
export function TrainingScreen({ onDiagnostic, onPuzzles }: { onDiagnostic: () => void; onPuzzles: () => void }) {
  const soon = [
    { icon: BookOpen, title: "Cours", text: "Des leçons guidées par Maître Aurèle, d'« Apprendre à jouer » jusqu'au niveau expert." },
    { icon: Swords, title: "Histoire", text: "Le domaine des Vespera : une carte, des niveaux, des boss et des étoiles à gagner." },
  ];
  return (
    <main className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-3xl lg:text-4xl text-white">Entraînement</h1>
        <p className="text-zinc-400">Tout ce qui te fait progresser, au même endroit.</p>
      </header>

      <Card className="flex flex-wrap items-center gap-4" tour="training-diagnostic">
        <span className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 grid place-items-center shrink-0">
          <Radar className="w-6 h-6" />
        </span>
        <div className="flex-1 min-w-[14rem]">
          <h2 className="text-lg font-bold text-white">Mes points faibles</h2>
          <p className="text-sm text-zinc-400">
            Le diagnostic de tes parties Chess.com : tes ouvertures, tes phases de jeu, les erreurs qui reviennent, et des exercices tirés de tes vraies parties.
          </p>
        </div>
        <button
          type="button"
          onClick={onDiagnostic}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
        >
          Ouvrir le diagnostic
        </button>
      </Card>

      <Card className="flex flex-wrap items-center gap-4 border-amber-500/40" tour="training-puzzles">
        <span className="w-12 h-12 rounded-2xl bg-amber-500 text-white grid place-items-center shrink-0">
          <Puzzle className="w-6 h-6" />
        </span>
        <div className="flex-1 min-w-[14rem]">
          <h2 className="text-lg font-bold text-white">Problèmes</h2>
          <p className="text-sm text-zinc-400">
            Les 5 problèmes du jour avec Nyx, des problèmes à ton niveau qui font bouger ton classement, des séries contre la montre et en survie, et 47 thèmes (fourchette, clouage, mat en 2...).
          </p>
        </div>
        <button type="button" onClick={onPuzzles} className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm">
          Faire les problèmes
        </button>
      </Card>

      <section aria-label="Bientôt" className="grid gap-4 md:grid-cols-2">
        {soon.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="space-y-3 opacity-90">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-zinc-800 text-zinc-300 grid place-items-center">
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-1 rounded-lg bg-zinc-800 text-zinc-300">Bientôt</span>
            </div>
            <h2 className="font-display text-xl text-white">{title}</h2>
            <p className="text-sm text-zinc-400">{text}</p>
          </Card>
        ))}
      </section>
    </main>
  );
}
