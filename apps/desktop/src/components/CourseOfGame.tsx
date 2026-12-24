import { useMemo } from "react";
import { ChevronRight } from "lucide-react";
import type { SavedGameRecord } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { MiniBoard } from "./MiniBoard";
import { COURSES } from "./lessons/courses";
import { gameAgainstCourse } from "./lessons/gameReport";
import type { LessonsView } from "./lessons/LessonsScreen";

/** Summary of a game: how far it followed the course of its opening, and the first move out of it. No server needed. */
export function CourseOfGame({
  record,
  side,
  san,
  theme,
  onOpenPly,
  onLessons,
}: {
  record: SavedGameRecord;
  side: "white" | "black";
  san: (s: string) => string;
  theme: BoardTheme;
  onOpenPly: (ply: number) => void;
  onLessons: (view: LessonsView) => void;
}) {
  const r = useMemo(() => gameAgainstCourse(COURSES, record.pgn, side), [record.pgn, side]);
  if (!r) return null;
  const { course, left, followed } = r;
  const mine = left?.by === side;
  const lesson = r.lesson === null ? undefined : course.lessons[r.lesson];
  const moves = Math.ceil(followed / 2);
  const nth = (n: number) => (n === 1 ? "1er" : `${n}e`);
  return (
    <section aria-labelledby="cours-partie" className="space-y-3">
      <h2 id="cours-partie" className="font-display text-2xl text-white">
        Ton ouverture face au cours
      </h2>
      <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5">
        {left && (
          <button type="button" title="Voir dans la partie" onClick={() => onOpenPly(followed + 1)} className="w-full max-w-[16rem] sm:w-48 shrink-0 self-start rounded-lg">
            <MiniBoard
              fen={left.fen}
              theme={theme}
              flipped={side === "black"}
              arrows={[{ uci: left.uci, color: mine ? "#EE8A3A" : "#8E8A84" }, ...(left.taught ? [{ uci: left.taught.uci, color: "#4FA884" }] : [])]}
            />
          </button>
        )}
        <div className="min-w-0 flex-1 flex flex-col gap-2">
          <p className="font-semibold text-lg text-white">{course.title}</p>
          <p className="text-zinc-200">
            {!left
              ? `Tu as suivi le cours jusqu'au bout de sa ligne, soit ${moves} coup${moves > 1 ? "s" : ""}.`
              : mine
                ? `Tu as quitté le cours au ${nth(left.moveNumber)} coup, avec ${san(left.san)}. Le cours joue ${san(left.taught!.san)}.`
                : `Ton adversaire est sorti du cours au ${nth(left.moveNumber)} coup, avec ${san(left.san)}. Jusque-là, tu connaissais la ligne.`}
          </p>
          {left?.taught && (
            <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-zinc-300">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" /> Ton coup
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Le cours
              </span>
            </p>
          )}
          <div className="mt-auto pt-2 flex flex-wrap gap-2">
            {lesson && (
              <button
                type="button"
                onClick={() => onLessons({ at: "lesson", course: course.id, index: r.lesson! })}
                className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-xl bg-zinc-100 hover:bg-white text-left text-sm font-bold text-zinc-950 transition-colors"
              >
                Relire « {lesson.title} » <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            )}
            <button type="button" onClick={() => onLessons({ at: "course", course: course.id })} className="min-h-11 px-4 rounded-xl text-sm font-semibold text-zinc-200 hover:bg-zinc-800 transition-colors">
              Tout le cours
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
