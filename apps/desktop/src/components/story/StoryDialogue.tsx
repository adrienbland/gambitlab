/**
 * Story dialogue: full-screen, over the blurred world backdrop, one line at a time. Always skippable
 * (click on the bubble, Space / Enter, or "Passer"). Bosses get their rule animation behind the bubble.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, FastForward } from "lucide-react";
import { SPEAKER_NAME, type BossAnim, type Line } from "./chapter1";
import { BossIntro } from "./bossIntro";
import { WorldBackdrop } from "./decor";
import { Portrait } from "./portraits";
import { useMedia } from "./storyUi";

export interface DialogueSpec {
  lines: Line[];
  world: number;
  anim?: BossAnim;
  /** Small caption above the bubble ("Monde 1 · Boss") */
  caption?: string;
  /** Label of the last button ("Jouer", "Continuer"...) */
  endLabel?: string;
  onEnd: () => void;
}

export function StoryDialogue({ spec }: { spec: DialogueSpec }) {
  const { lines, world, anim, caption, endLabel = "Continuer", onEnd } = spec;
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const ended = useRef(false);
  const line = lines[i];
  const full = line ? line.text.length : 0;
  const typing = shown < full;

  const end = useCallback(() => {
    if (ended.current) return;
    ended.current = true;
    onEnd();
  }, [onEnd]);

  // Typewriter, fast enough not to bother; instant when the device asks for less motion
  useEffect(() => {
    if (!line) return;
    if (reduced) {
      setShown(line.text.length);
      return;
    }
    setShown(0);
    const t = window.setInterval(() => setShown((n) => (n >= line.text.length ? n : n + 2)), 18);
    return () => window.clearInterval(t);
  }, [line, reduced]);

  const next = useCallback(() => {
    if (typing) {
      setShown(full);
      return;
    }
    if (i + 1 < lines.length) setI(i + 1);
    else end();
  }, [typing, full, i, lines.length, end]);

  useEffect(() => {
    if (!lines.length) end();
  }, [lines.length, end]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        next();
      } else if (e.key === "Escape") end();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, end]);

  if (!line) return null;
  const name = line.name ?? SPEAKER_NAME[line.who];
  const last = i + 1 >= lines.length;

  return (
    <div className="fixed inset-0 z-50 story-root flex flex-col" role="dialog" aria-modal="true" aria-label={`Dialogue : ${name}`}>
      <div className="absolute inset-0 overflow-hidden bg-zinc-950">
        <div className="absolute inset-0" style={{ filter: "blur(6px) brightness(0.6)" }}>
          <WorldBackdrop world={world} />
        </div>
        <WorldBackdrop world={world} lights className="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/10" />
      </div>

      <div className="relative flex justify-end p-4">
        <button
          type="button"
          onClick={end}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950/70 border border-white/10 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900 backdrop-blur"
        >
          <FastForward className="w-4 h-4" /> Passer
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4">
        {anim && <BossIntro key={anim} anim={anim} className="w-full max-w-[min(380px,46dvh)] h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />}
      </div>

      <div className="relative px-4 pb-5 sm:pb-8">
        <button
          type="button"
          onClick={next}
          className="st-rise mx-auto w-full max-w-3xl flex items-end gap-3 sm:gap-5 text-left"
          key={i}
          aria-label={last && !typing ? endLabel : "Suite du dialogue"}
        >
          <Portrait who={line.who} mood={line.mood} look={line.look} className="w-20 h-20 sm:w-28 sm:h-28 drop-shadow-xl" />
          <span className="flex-1 min-w-0 rounded-2xl rounded-bl-sm bg-zinc-950/85 border border-white/10 backdrop-blur px-4 py-3.5 sm:px-5 sm:py-4 shadow-2xl">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">{name}</span>
              {caption && <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 truncate">{caption}</span>}
            </span>
            <span className="block mt-1.5 text-base sm:text-lg leading-snug text-zinc-50 min-h-[3.2em]">
              {line.text.slice(0, shown)}
              <span className="opacity-0">{line.text.slice(shown)}</span>
            </span>
            <span className="mt-2 flex items-center justify-between gap-3">
              <span className="flex gap-1" aria-hidden="true">
                {lines.map((_, k) => (
                  <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-amber-500" : k < i ? "w-1.5 bg-zinc-400" : "w-1.5 bg-zinc-700"}`} />
                ))}
              </span>
              <span className={`inline-flex items-center gap-1 text-sm font-semibold ${last && !typing ? "rounded-lg bg-amber-500 text-white px-3 py-1.5" : "text-zinc-400"}`}>
                {last && !typing ? endLabel : "Suite"} <ChevronRight className="w-4 h-4" />
              </span>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
