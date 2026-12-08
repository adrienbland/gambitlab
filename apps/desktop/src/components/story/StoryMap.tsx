/** The map of a world: illustrated backdrop, winding path, 8 level nodes (boss bigger), stars, the player's token. */
import { Crown, Lock, Puzzle, Swords } from "lucide-react";
import type { StoryLevel, StoryWorld } from "./chapter1";
import { WorldBackdrop, mapLayout, smoothPath } from "./decor";
import { hasStar, isLevelUnlocked, layeredStars, type StoryProgress } from "./progress";
import { StarRow } from "./storyUi";

function LevelIcon({ level, className }: { level: StoryLevel; className: string }) {
  if (level.boss === "boss" || level.boss === "final") return <Crown className={className} />;
  if (level.kind === "game") return <Swords className={className} />;
  return <Puzzle className={className} />;
}

/** The player's token: a small ivory pawn on a red drop, above the current node */
function Token() {
  return (
    <span className="st-bob pointer-events-none absolute left-1/2 top-0 z-20 block w-9 h-11" style={{ transform: "translate(-50%,-100%)" }} aria-hidden="true">
      <svg viewBox="0 0 36 44" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.7)]">
        <path d="M18 2 C26 12 32 20 32 28 A14 14 0 0 1 4 28 C4 20 10 12 18 2 Z" fill="#D7263D" stroke="#F2EDE3" strokeWidth="1.5" />
        <circle cx="18" cy="21" r="4" fill="#F2EDE3" />
        <path d="M14 34 Q14 28 18 25 Q22 28 22 34 Z M12 34 h12 v2.5 H12 Z" fill="#F2EDE3" />
      </svg>
    </span>
  );
}

export function StoryMap({
  world,
  progress,
  selectedId,
  currentId,
  locked,
  lockText,
  tall,
  onSelect,
}: {
  world: StoryWorld;
  progress: StoryProgress;
  selectedId: string | null;
  currentId: string | null;
  locked: boolean;
  lockText: string;
  tall: boolean;
  onSelect: (id: string) => void;
}) {
  const pts = mapLayout(world.index, tall);
  const path = smoothPath(pts);
  const currentIdx = Math.max(0, world.levels.findIndex((l) => l.id === currentId));
  const donePath = smoothPath(pts.slice(0, currentIdx + 1));
  const { decor } = world;

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 ${tall ? "aspect-[3/4]" : "aspect-[16/10]"}`}>
      <WorldBackdrop world={world.index} className={locked ? "blur-[3px] brightness-50" : ""} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(14,14,16,0.65)_100%)]" />

      {/* Path */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d={path} fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        <path d={path} fill="none" stroke={decor.path} strokeOpacity="0.45" strokeWidth="3" strokeDasharray="2 9" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        {!locked && currentIdx > 0 && <path d={donePath} fill="none" stroke={decor.path} strokeOpacity="0.95" strokeWidth="3.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" />}
      </svg>

      {/* World caption */}
      <div className="absolute left-3 top-3 sm:left-4 sm:top-4 max-w-[70%] pointer-events-none">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-zinc-300/80">Monde {world.index}</p>
        <h2 className="font-display text-lg sm:text-2xl uppercase text-white leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">{world.name}</h2>
        <p className="hidden sm:block mt-1 text-xs text-zinc-300/90 drop-shadow">{world.learn}</p>
      </div>

      {/* Nodes */}
      {world.levels.map((level, i) => {
        const [x, y] = pts[i]!;
        const unlocked = !locked && isLevelUnlocked(progress, level.id);
        const done = hasStar(progress, level.id, "normal");
        const current = !locked && level.id === currentId;
        const selected = level.id === selectedId;
        const big = level.boss === "boss" || level.boss === "final";
        const size = big ? "w-14 h-14 sm:w-[72px] sm:h-[72px]" : "w-10 h-10 sm:w-12 sm:h-12";
        const label = `Niveau ${level.n} : ${level.title}${unlocked ? "" : " (verrouillé)"}`;
        return (
          <div key={level.id} className="absolute z-10" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}>
            <div className="relative flex flex-col items-center">
              {current && <Token />}
              <button
                type="button"
                onClick={() => onSelect(level.id)}
                aria-label={label}
                aria-pressed={selected}
                title={label}
                className={`relative ${size} rounded-full flex items-center justify-center transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  !unlocked
                    ? "bg-zinc-900/90 border-2 border-zinc-700 text-zinc-500"
                    : big
                      ? "bg-gradient-to-b from-amber-500 to-amber-800 border-[3px] border-white text-white shadow-[0_0_24px_rgba(215,38,61,0.7)]"
                      : done
                        ? "bg-zinc-100 border-2 border-zinc-300 text-zinc-950 shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                        : "bg-zinc-900 border-2 border-amber-500 text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                } ${selected ? "ring-4 ring-white/70 ring-offset-2 ring-offset-transparent scale-110" : ""}`}
              >
                {current && <span className="st-pulse absolute inset-0 rounded-full border-2 border-amber-400" aria-hidden="true" />}
                {!unlocked ? (
                  <Lock className={big ? "w-6 h-6" : "w-4 h-4"} />
                ) : big ? (
                  <LevelIcon level={level} className="w-7 h-7 sm:w-8 sm:h-8" />
                ) : (
                  <span className="font-display text-base sm:text-lg leading-none">{level.n}</span>
                )}
                {unlocked && !big && (
                  <span className={`absolute -right-1 -bottom-1 w-5 h-5 rounded-full flex items-center justify-center border ${done ? "bg-zinc-950 border-zinc-600 text-zinc-200" : "bg-zinc-950 border-amber-600 text-amber-300"}`}>
                    <LevelIcon level={level} className="w-3 h-3" />
                  </span>
                )}
              </button>
              {unlocked && (
                <span className="mt-1 rounded-full bg-zinc-950/75 px-1.5 py-0.5 backdrop-blur-sm">
                  <StarRow stars={layeredStars(progress, level.id)} className={big ? "w-3.5 h-3.5 sm:w-4 sm:h-4" : "w-3 h-3 sm:w-3.5 sm:h-3.5"} />
                </span>
              )}
            </div>
          </div>
        );
      })}

      {locked && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-6">
          <div className="max-w-sm text-center rounded-2xl bg-zinc-950/85 border border-white/10 px-5 py-4 backdrop-blur">
            <Lock className="w-7 h-7 mx-auto text-zinc-400" />
            <p className="mt-2 font-display text-lg text-white uppercase">{world.name}</p>
            <p className="mt-1 text-sm text-zinc-300">{lockText}</p>
          </div>
        </div>
      )}
    </div>
  );
}
