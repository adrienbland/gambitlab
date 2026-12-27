import { Loader2, RotateCcw } from "lucide-react";
import { levelOf, type BotLesson } from "@gambitlab/protocol";
import type { MadeRef } from "../../bridge/bots";
import { BotFace, colorOf } from "./BotFace";
import { learnedLines, LevelBar } from "./Growth";

/** A game against a made bot is over: what it takes from it */
export type AfterGameState = { game: string; bot: MadeRef; lesson?: BotLesson; error?: string; retry?: () => void };

export function AfterGame({ state: { bot, lesson, error, retry } }: { state: AfterGameState }) {
  const up = lesson ? levelOf(lesson.day.xp[1]) - levelOf(lesson.day.xp[0]) : 0;
  const lines = lesson ? learnedLines(lesson.day) : [];
  return (
    <div className="rounded-2xl bg-zinc-950/70 border border-white/10 p-3 text-left flex gap-3" aria-live="polite">
      <BotFace look={bot.look} mood={up ? "happy" : undefined} className="w-14 h-14 shrink-0" />
      <div className="flex-1 min-w-0 space-y-2 text-sm">
        {lesson ? (
          <>
            {up > 0 && <p className="font-semibold text-white">{up > 1 ? `${up} niveaux de plus !` : "Un niveau de plus !"}</p>}
            {/* A new level starts its bar from empty: nothing of it was there before */}
            <LevelBar xp={lesson.day.xp[1]} from={up ? undefined : lesson.day.xp[0]} color={colorOf(bot.look.color).accent} />
            {lines.length > 0 && (
              <ul className="space-y-0.5 text-zinc-300">
                {lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </>
        ) : error ? (
          <div className="min-h-14 flex flex-col justify-center gap-1">
            <p className="text-zinc-300">{error}</p>
            {retry && (
              <button type="button" onClick={retry} className="flex items-center gap-1.5 text-white font-semibold">
                <RotateCcw className="w-4 h-4" /> Réessayer
              </button>
            )}
          </div>
        ) : (
          <p className="min-h-14 flex items-center gap-2 text-zinc-300">
            <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> {bot.name} repense à la partie
          </p>
        )}
      </div>
    </div>
  );
}
