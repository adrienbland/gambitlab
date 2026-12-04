import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import type { RoomChatLine } from "@gambitlab/protocol";

/**
 * The chat of an online game: kept by the room, so it carries on across rematches. Players
 * write, spectators only read.
 */
export function RoomChat({
  lines,
  canWrite,
  onSend,
  className = "",
}: {
  lines: RoomChatLine[];
  canWrite: boolean;
  onSend: (text: string) => void;
  className?: string;
}) {
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement | null>(null);
  // Follow the conversation as it grows
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines.length]);
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text.slice(0, 200));
    setDraft("");
  };
  return (
    <section className={`rounded-2xl border border-white/10 bg-zinc-900/80 p-3 flex flex-col gap-2 ${className}`} aria-label="Discussion de la partie">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
        <MessageCircle className="w-4 h-4 text-amber-400" /> Discussion
      </h3>
      <div ref={box} className="flex-1 min-h-[8rem] max-h-[22rem] overflow-y-auto overscroll-contain space-y-1.5 pr-1">
        {lines.length === 0 ? (
          <p className="text-xs text-zinc-500">Dis bonjour à ton adversaire. Les messages restent pendant les revanches.</p>
        ) : (
          lines.map((l) => (
            <div key={l.id} className={`flex ${l.mine ? "justify-end" : "justify-start"}`}>
              <p
                className={`max-w-[85%] rounded-xl px-2.5 py-1.5 text-sm break-words ${
                  l.mine ? "bg-amber-500/20 text-amber-50" : "bg-zinc-800 text-zinc-100"
                }`}
              >
                {!l.mine && <span className="block text-[10px] text-zinc-400">{l.name}</span>}
                {l.text}
              </p>
            </div>
          ))
        )}
      </div>
      {canWrite && (
        <form
          className="flex gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            value={draft}
            maxLength={200}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Écrire un message..."
            aria-label="Message à ton adversaire"
            className="flex-1 min-w-0 rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/60"
          />
          <button type="submit" title="Envoyer" className="px-3 rounded-xl bg-amber-500 text-zinc-950 hover:bg-amber-400 disabled:opacity-40" disabled={!draft.trim()}>
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </section>
  );
}
