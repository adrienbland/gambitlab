import { useEffect, useState } from "react";
import { BookOpen, Crown, Flame, Star } from "lucide-react";
import { STORY_LEVEL_COUNT, type PuzzleStats, type StorySummary } from "@gambitlab/protocol";
import { loadStoryProgress } from "../story";
import { levelsDone, starTotals } from "../story/progress";
import { COURSES } from "../lessons/courses";
import { loadProgress as loadLessonProgress } from "../lessons/progress";
import { authed } from "../../bridge/account";
import { Card } from "../ui";

const BOSSES: Array<[string, string]> = [
  ["c1.m1.n8", "Grimault"],
  ["c1.m2.n8", "Séraphine"],
  ["c1.m3.n8", "Odilon"],
  ["c1.m4.n8", "Frère Malachie"],
  ["c1.m5.n6", "Lucien"],
  ["c1.m5.n8", "la Comtesse"],
];

/** The story, lessons and daily streak of this device's player, as on their page */
export function TrainingCard({ serverUrl, signedIn }: { serverUrl?: string; signedIn?: boolean }) {
  const p = loadStoryProgress();
  const stars = starTotals(p);
  const won = (id: string) => (["normal", "difficile", "maitre"] as const).some((m) => p.story[id]?.[m]?.stars?.[0]);
  const summary: StorySummary = {
    ...stars,
    levelsDone: levelsDone(p),
    levelCount: STORY_LEVEL_COUNT,
    bosses: BOSSES.filter(([id]) => won(id)).map(([, n]) => n),
    level: p.entrainementLevel.set ? p.entrainementLevel.r : null,
    lessonsDone: Object.keys(loadLessonProgress().done).length,
    lessonCount: COURSES.reduce((n, c) => n + (c.soon ? 0 : c.lessons.length), 0),
  };
  const [puzzles, setPuzzles] = useState<PuzzleStats | null>(null);
  useEffect(() => {
    if (!serverUrl || !signedIn) return;
    authed<PuzzleStats>(serverUrl, "/api/puzzles/me")
      .then(setPuzzles)
      .catch(() => setPuzzles(null));
  }, [serverUrl, signedIn]);
  return <StorySummaryCard summary={summary} puzzles={puzzles} />;
}

/** Story stars, bosses beaten, lessons and the daily puzzle streak */
export function StorySummaryCard({ summary, puzzles }: { summary: StorySummary; puzzles?: PuzzleStats | null }) {
  const pct = Math.round((summary.levelsDone / Math.max(1, summary.levelCount)) * 100);
  const streak = puzzles?.dailyStreak ?? 0;
  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="font-display text-xl text-white">Entraînement</h2>
        {summary.level !== null && <span className="text-sm text-zinc-400">Niveau Entraînement {summary.level.toLocaleString("fr-FR")}</span>}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Histoire · chapitre 1</p>
          <div className="flex items-center gap-3 text-sm tabular-nums">
            <span className="flex items-center gap-1 text-zinc-100">
              <Star className="w-4 h-4 fill-[#F2EDE3] text-[#F2EDE3]" /> {summary.ivory}
            </span>
            <span className="flex items-center gap-1 text-zinc-100">
              <Star className="w-4 h-4 fill-[#4FA3E0] text-[#4FA3E0]" /> {summary.blue}
            </span>
            <span className="flex items-center gap-1 text-zinc-100">
              <Star className="w-4 h-4 fill-[#F06FA8] text-[#F06FA8]" /> {summary.pink}
            </span>
            <span className="text-zinc-500">/ {summary.max}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-xs text-zinc-400">
            {summary.levelsDone} niveau{summary.levelsDone > 1 ? "x" : ""} sur {summary.levelCount}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Boss battus</p>
          {summary.bosses.length ? (
            <ul className="flex flex-wrap gap-1.5">
              {summary.bosses.map((b) => (
                <li key={b} className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 text-amber-200 px-2 py-0.5 text-xs font-semibold">
                  <Crown className="w-3 h-3" /> {b}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">Aucun pour l'instant.</p>
          )}
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Séries et cours</p>
          <p className="flex items-center gap-2 text-sm text-zinc-100">
            <Flame className={`w-4 h-4 ${streak > 0 ? "text-orange-400" : "text-zinc-500"}`} />
            {streak > 0 ? `${streak} jour${streak > 1 ? "s" : ""} d'affilée` : "Pas de série en cours"}
            {puzzles && puzzles.dailyBest > 0 && <span className="text-xs text-zinc-500">· record {puzzles.dailyBest}</span>}
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-100">
            <BookOpen className="w-4 h-4 text-zinc-400" /> {summary.lessonsDone} leçon{summary.lessonsDone > 1 ? "s" : ""} sur {summary.lessonCount}
          </p>
        </div>
      </div>
    </Card>
  );
}
