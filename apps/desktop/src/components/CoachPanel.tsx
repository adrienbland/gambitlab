import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Btn, INPUT } from "./ui";

export interface CoachMessage {
  role: "player" | "coach";
  text: string;
}

export function CoachPanel({
  messages,
  loading,
  suggestions,
  legend = false,
  onAsk,
}: {
  messages: CoachMessage[];
  loading: boolean;
  suggestions: string[];
  legend?: boolean;
  onAsk: (question: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const send = (text: string) => {
    if (!text.trim() || loading) return;
    setDraft("");
    onAsk(text.trim());
  };

  return (
    <div className="space-y-3">
      <div ref={listRef} className="max-h-64 overflow-y-auto overscroll-contain space-y-2">
        {messages.length === 0 && (
          <p className="text-sm text-zinc-400">
            Pose une question sur la position, ou choisis une suggestion. Les conseils s'appuient sur
            Stockfish.
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm leading-relaxed whitespace-pre-wrap rounded-xl px-3 py-2 ${
              m.role === "player" ? "bg-amber-500/15 text-amber-100 ml-8" : "bg-zinc-800 text-zinc-100 mr-4"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && <p className="text-sm text-zinc-400 animate-pulse">Le coach réfléchit...</p>}
      </div>
      {legend && (
        <p className="text-xs text-zinc-400">
          Sur l'échiquier : <span className="text-emerald-400">vert</span>, le coup conseillé ;{" "}
          <span className="text-sky-400">bleu</span>, la réponse probable ;{" "}
          <span className="text-amber-300">cercles</span>, les cases citées.
        </p>
      )}
      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            disabled={loading}
            onClick={() => send(s)}
            className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs text-zinc-200 flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-amber-400" /> {s}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className={INPUT}
          maxLength={500}
          placeholder="Ta question au coach..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send(draft);
          }}
        />
        <Btn kind="primary" title="Envoyer" disabled={loading} onClick={() => send(draft)}>
          <Send className="w-4 h-4" />
        </Btn>
      </div>
    </div>
  );
}
