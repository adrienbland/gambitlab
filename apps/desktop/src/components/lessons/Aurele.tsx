import type { ReactNode } from "react";
import { AURELE_ART, type AureleLine, type AureleMood } from "./aureleArt";

export function AurelePortrait({ mood, size = "w-14 h-14" }: { mood: AureleMood; size?: string }) {
  // Static drawing shipped with the app (no user content)
  return <span className={`${size} shrink-0 block`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: AURELE_ART[mood] }} />;
}

/** Aurèle's speech bubble, the teacher's voice in every lesson. */
export function AureleSays({ line, size, children }: { line: AureleLine; size?: string; children?: ReactNode }) {
  return (
    <div className="flex items-start gap-3" aria-live="polite">
      <AurelePortrait mood={line.mood} size={size} />
      <div className="flex-1 min-w-0 rounded-2xl rounded-tl-sm bg-zinc-900 border border-white/10 px-3.5 py-2.5 text-base text-zinc-100 leading-relaxed">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-amber-400">Maître Aurèle</span>
        {line.text}
        {children}
      </div>
    </div>
  );
}
