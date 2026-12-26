import { useEffect, useMemo, useState } from "react";
import { brainScores, frenchSan, GameTree, phaseOf, softmax, type BrainMove } from "@gambitlab/chess-core";
import type { BotBrain } from "@gambitlab/protocol";
import { lookAt } from "../../bridge/bots";
import type { BoardTheme } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import { errText, pct } from "./traits";

/** Six moments where characters part: the bot has White in all of them */
export const SPOTS = [
  { id: "start", name: "Premier coup", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" },
  { id: "italian", name: "Partie italienne", fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4" },
  { id: "gift", name: "Un fou à donner", fen: "rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 5 7" },
  { id: "queens", name: "Échanger les dames ?", fen: "r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq - 1 8" },
  { id: "quiet", name: "Position calme", fen: "r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 4 8" },
  { id: "ending", name: "Finale de pions", fen: "8/pp3pkp/4p1p1/3p4/3P4/2P1K1P1/PP3P1P/8 w - - 0 30" },
];

/** What the bot would play, worked out here from the sliders: it follows them at once */
export function Bench({ serverUrl, brain, elo, color, theme, french }: { serverUrl: string; brain: BotBrain; elo: number; color: string; theme: BoardTheme; french: boolean }) {
  const [spot, setSpot] = useState(1);
  const [seen, setSeen] = useState<BrainMove[][] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const level = Math.round(elo / 200) * 200;
  useEffect(() => {
    let gone = false;
    const t = setTimeout(() => {
      lookAt(serverUrl, SPOTS.map((s) => s.fen), level, brain.net).then(
        (s) => !gone && (setSeen(s), setError(null)),
        (e) => !gone && setError(errText(e)),
      );
    }, 250);
    return () => {
      gone = true;
      clearTimeout(t);
    };
  }, [serverUrl, level, brain.net]);

  const best = useMemo(
    () =>
      SPOTS.map((s, i) => {
        const moves = seen?.[i];
        if (!moves?.length) return [];
        const p = softmax(brainScores(brain, elo, phaseOf(s.fen), moves));
        return moves
          .map((m, k) => ({ uci: m.uci, p: p[k]! }))
          .sort((a, b) => b.p - a.p)
          .slice(0, 5)
          .map((m) => ({ ...m, san: new GameTree(s.fen).playUci(m.uci)?.san ?? m.uci }));
      }),
    [seen, brain, elo],
  );
  const now = SPOTS[spot]!;
  const list = best[spot]!;
  return (
    <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-4" aria-label="Banc d'essai">
      <div>
        <h3 className="font-display text-lg text-white">Banc d'essai</h3>
        <p className="text-sm text-zinc-400">Ce qu'il jouerait avec les blancs. Bouge un curseur, ses envies changent.</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4 items-center">
        <MiniBoard fen={now.fen} theme={theme} arrows={list.slice(0, 3).filter((m) => m.p >= 0.05).map((m, i) => ({ uci: m.uci, color: `${color}${["ff", "99", "55"][i]}` })).reverse()} />
        <div className="space-y-2.5 min-w-0">
          <p className="font-semibold text-white">{now.name}</p>
          {error ? (
            <p className="text-sm text-red-300">{error}</p>
          ) : list.length === 0 ? (
            <p className="text-sm text-zinc-400">Il regarde la position...</p>
          ) : (
            <ol className="space-y-2">
              {list.map((m) => (
                <li key={m.uci} className="text-sm">
                  <span className="flex justify-between gap-2 tabular-nums">
                    <b className="text-zinc-100">{french ? frenchSan(m.san) : m.san}</b>
                    <span className="text-zinc-400">{m.p < 0.01 ? "moins de 1 %" : pct(m.p)}</span>
                  </span>
                  <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <span className="block h-full rounded-full motion-safe:transition-[width] motion-safe:duration-200" style={{ width: `${Math.max(1, m.p * 100)}%`, background: color }} />
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Position">
        {SPOTS.map((s, i) => (
          <button key={s.id} type="button" role="radio" aria-checked={i === spot} aria-label={s.name} title={s.name} onClick={() => setSpot(i)} className={`rounded-lg p-0.5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${i === spot ? "ring-2 ring-zinc-100" : "opacity-60 hover:opacity-100"}`}>
            <MiniBoard fen={s.fen} theme={theme} arrows={best[i]![0] ? [{ uci: best[i]![0]!.uci, color }] : []} />
          </button>
        ))}
      </div>
    </section>
  );
}
