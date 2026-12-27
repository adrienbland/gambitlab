import { useMemo, useState } from "react";
import { bookTree, detectOpening, frenchSan, INITIAL_FEN, REPERTOIRE, repertoireBook, type BookNode, type BotBook } from "@gambitlab/chess-core";
import type { BoardTheme } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import { many, pct } from "./traits";

/** The openings of a bot: those taught by hand, and the map of all it knows */
export function Openings({ repertoire, learned, color, theme, french, phone, onChange }: { repertoire: string[]; learned: BotBook; color: string; theme: BoardTheme; french: boolean; phone: boolean; onChange: (ids: string[]) => void }) {
  const books = useMemo(() => [learned, repertoireBook(repertoire)], [learned, repertoire]);
  const toggle = (id: string) => onChange(repertoire.includes(id) ? repertoire.filter((x) => x !== id) : [...repertoire, id]);
  return (
    <div className="space-y-6">
      <BookMap books={books} color={color} theme={theme} french={french} depth={phone ? 5 : 8} />
      {(["white", "black"] as const).map((side) => (
        <section key={side} className="space-y-2.5">
          <h3 className="font-display text-lg text-white">{side === "white" ? "Lui en souffler une avec les blancs" : "Lui en souffler une avec les noirs"}</h3>
          <div className="grid gap-2 grid-cols-2 lg:grid-cols-3">
            {REPERTOIRE.filter((r) => r.side === side).map((r) => {
              const on = repertoire.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  disabled={!on && repertoire.length >= 24}
                  onClick={() => toggle(r.id)}
                  style={on ? { borderColor: color, background: `${color}1f` } : undefined}
                  className="rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.02] px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-40"
                >
                  <span className="block text-sm font-semibold text-zinc-100 leading-tight">{r.name}</span>
                  <span className="block text-xs text-zinc-400">{r.mood}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

const ROW = 380;
/**
 * The map of the book: one column per move, each move as tall as the bot plays it often. Ivory for
 * White's moves, ink for Black's. Pointing at a move shows its position.
 */
function BookMap({ books, color, theme, french, depth }: { books: BotBook[]; color: string; theme: BoardTheme; french: boolean; depth: number }) {
  const trees = useMemo(() => ({ white: bookTree(books, "white", depth), black: bookTree(books, "black", depth) }), [books, depth]);
  const [side, setSide] = useState<"white" | "black">("white");
  const [node, setNode] = useState<BookNode | null>(null);
  const tree = trees[side];
  const cells: Array<{ n: BookNode; col: number; y: number; h: number }> = [];
  const lay = (nodes: BookNode[], col: number, y: number) => {
    for (const n of nodes) {
      const h = n.share * ROW;
      cells.push({ n, col, y, h });
      lay(n.children, col + 1, y);
      y += h;
    }
  };
  lay(tree, 0, 0);
  const say = (san: string) => (french ? frenchSan(san) : san);
  const shown = node && cells.some((c) => c.n.fen === node.fen && c.n.line.length === node.line.length) ? node : null;
  const name = shown ? detectOpening(shown.line)?.name : null;
  const W = 100 / depth;
  return (
    <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-white">Son livre d'ouvertures</h3>
          <p className="text-sm text-zinc-400">Plus une case est haute, plus il joue souvent ce coup.</p>
        </div>
        <div className="flex rounded-xl bg-zinc-950 p-1 text-sm" role="radiogroup" aria-label="Côté">
          {(["white", "black"] as const).map((s) => (
            <button key={s} type="button" role="radio" aria-checked={side === s} onClick={() => (setSide(s), setNode(null))} className={`px-3 py-1.5 rounded-lg ${side === s ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400"}`}>
              {s === "white" ? "Avec les blancs" : "Avec les noirs"}
            </button>
          ))}
        </div>
      </div>
      {tree.length === 0 ? (
        <p className="rounded-xl bg-zinc-950/60 px-4 py-6 text-center text-sm text-zinc-400">Aucune ouverture ici pour l'instant : il improvise dès le premier coup. Joue contre lui : il retiendra les tiennes. Ou coche-en une plus bas.</p>
      ) : (
        <div className="grid sm:grid-cols-[minmax(0,1fr)_11rem] gap-4 items-start">
          <div className="relative" style={{ height: ROW }} onPointerLeave={(e) => e.pointerType === "mouse" && setNode(null)}>
            {cells.map(({ n, col, y, h }) => {
              const white = n.line.length % 2 === 1;
              const inPath = shown && n.line.every((s, i) => shown.line[i] === s);
              return (
                <button
                  key={n.line.join(" ")}
                  type="button"
                  aria-label={`${n.line.map(say).join(" ")}, ${pct(n.share)}`}
                  onPointerEnter={() => setNode(n)}
                  onFocus={() => setNode(n)}
                  onClick={() => setNode(n)}
                  className="absolute overflow-hidden rounded-[3px] text-left px-1.5 focus:outline-none"
                  style={{
                    left: `${col * W}%`,
                    width: `calc(${W}% - 2px)`,
                    top: y,
                    height: Math.max(1, h - 2),
                    background: white ? "#DDD8CF" : "#2E2E34",
                    color: white ? "#0E0E10" : "#ECE7DD",
                    boxShadow: inPath ? `inset 0 0 0 2px ${color}` : undefined,
                    opacity: shown && !inPath ? 0.55 : 1,
                  }}
                >
                  {h >= 15 && <span className="block text-xs font-semibold truncate leading-4">{say(n.san)}</span>}
                </button>
              );
            })}
          </div>
          <div className="flex sm:block gap-3 sm:space-y-2">
            <div className="w-28 sm:w-full shrink-0">
              <MiniBoard fen={shown?.fen ?? INITIAL_FEN} theme={theme} flipped={side === "black"} arrows={shown ? [{ uci: shown.uci, color }] : []} />
            </div>
            <div className="text-sm min-h-[4.5rem]">
              {shown ? (
                <>
                  <p className="font-semibold text-white leading-tight">{name ?? "Ligne à lui"}</p>
                  <p className="text-zinc-400">{shown.line.map((s, i) => (i % 2 ? say(s) : `${i / 2 + 1}. ${say(s)}`)).join(" ")}</p>
                  <p className="text-zinc-300">{pct(shown.share, shown.share < 0.1 ? 1 : 0)} de ses parties</p>
                </>
              ) : (
                <p className="text-zinc-400">{many(cells.length, "coup connu", "coups connus")} sur {Math.ceil(depth / 2)} tours. Touche une case pour voir la position.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
