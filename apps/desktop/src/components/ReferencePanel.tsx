import { useEffect, useState } from "react";
import { BookOpen, Database, Loader2 } from "lucide-react";
import { apiFetch } from "../bridge/identity";
import { Card } from "./ui";

/**
 * Lichess references for the analysed position, through our server: the exact verdict of the
 * endgame tablebases (7 pieces or fewer), else what masters played here (opening explorer).
 */
interface TbMove {
  uci: string;
  san: string;
  category: string;
  dtm: number | null;
  dtz: number | null;
}
interface Tb {
  category: string;
  dtm: number | null;
  dtz: number | null;
  moves: TbMove[];
}
interface Masters {
  white: number;
  draws: number;
  black: number;
  moves: Array<{ uci: string; san: string; white: number; draws: number; black: number; averageRating: number }>;
  opening?: { eco: string; name: string } | null;
}

const pieces = (fen: string) => fen.split(" ")[0]!.replace(/[^a-zA-Z]/g, "").length;
const cache = new Map<string, Tb | Masters | null>();

/** From the side to move: "win" means the side to move wins */
const VERDICT: Record<string, string> = {
  win: "gagné",
  "syzygy-win": "gagné",
  "maybe-win": "gagné (règle des 50 coups à surveiller)",
  "cursed-win": "gagné sans la règle des 50 coups, nul avec",
  draw: "nul",
  "blessed-loss": "perdu sans la règle des 50 coups, nul avec",
  "maybe-loss": "perdu (règle des 50 coups à surveiller)",
  "syzygy-loss": "perdu",
  loss: "perdu",
  unknown: "inconnu",
};
/** A move's category is from the opponent's side after it: flip it for the mover */
const FLIP: Record<string, string> = { win: "loss", loss: "win", "syzygy-win": "syzygy-loss", "syzygy-loss": "syzygy-win", "maybe-win": "maybe-loss", "maybe-loss": "maybe-win", "cursed-win": "blessed-loss", "blessed-loss": "cursed-win", draw: "draw", unknown: "unknown" };
const TONE = (c: string) => (c.includes("win") ? "text-emerald-300" : c.includes("loss") ? "text-red-300" : "text-zinc-300");

export function ReferencePanel({ serverUrl, fen, onPlay }: { serverUrl: string; fen: string; onPlay: (uci: string) => void }) {
  const tb = pieces(fen) <= 7;
  const ply = (Number(fen.split(" ")[5] ?? 1) - 1) * 2 + (fen.split(" ")[1] === "b" ? 1 : 0);
  const masters = !tb && ply <= 30;
  const kind = tb ? "tablebase" : masters ? "masters" : null;
  const key = `${kind}|${fen}`;
  const [data, setData] = useState<Tb | Masters | null | undefined>(cache.get(key));
  useEffect(() => {
    if (!kind) return;
    if (cache.has(key)) return setData(cache.get(key));
    setData(undefined);
    let live = true;
    const t = window.setTimeout(() => {
      apiFetch(`${serverUrl.replace(/\/$/, "")}/api/lichess/${kind}?fen=${encodeURIComponent(fen)}`)
        .then(async (r) => (r.ok ? ((await r.json()) as Tb | Masters) : null))
        .catch(() => null)
        .then((d) => {
          cache.set(key, d);
          if (live) setData(d);
        });
    }, 350);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [kind, key, fen, serverUrl]);
  if (!kind) return null;

  return (
    <Card className="!p-3 space-y-2">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {tb ? <Database className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
        {tb ? "Tables de finales" : "Parties de maîtres"}
      </p>
      {data === undefined && (
        <p className="flex items-center gap-2 text-xs text-zinc-500">
          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Recherche...
        </p>
      )}
      {data === null && <p className="text-xs text-zinc-500">Pas de réponse de la base pour cette position.</p>}
      {data && tb && <TablebaseView tb={data as Tb} turn={fen.split(" ")[1] === "w" ? "Les blancs" : "Les noirs"} onPlay={onPlay} />}
      {data && !tb && <MastersView m={data as Masters} onPlay={onPlay} />}
    </Card>
  );
}

function TablebaseView({ tb, turn, onPlay }: { tb: Tb; turn: string; onPlay: (uci: string) => void }) {
  return (
    <div className="space-y-1.5">
      <p className={`text-sm font-semibold ${TONE(tb.category)}`}>
        {turn} au trait : {VERDICT[tb.category] ?? tb.category}
        {tb.dtm !== null && tb.dtm !== 0 && tb.category.includes("win") && ` · mat en ${Math.ceil(Math.abs(tb.dtm) / 2)}`}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {tb.moves.slice(0, 6).map((m) => {
          const c = FLIP[m.category] ?? m.category;
          return (
            <button
              key={m.uci}
              type="button"
              onClick={() => onPlay(m.uci)}
              title={VERDICT[c]}
              className={`px-2 py-1 rounded-lg bg-zinc-900 border border-white/10 hover:border-white/30 text-xs font-semibold ${TONE(c)}`}
            >
              {m.san}
              {m.dtm !== null && c.includes("win") ? <span className="ml-1 text-[10px] text-zinc-500">#{Math.ceil(Math.abs(m.dtm) / 2)}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MastersView({ m, onPlay }: { m: Masters; onPlay: (uci: string) => void }) {
  const total = m.white + m.draws + m.black;
  if (!total || m.moves.length === 0) return <p className="text-xs text-zinc-500">Aucune partie de maître ici : tu es sorti de la théorie.</p>;
  return (
    <div className="space-y-1">
      {m.opening && <p className="text-xs text-zinc-400">{m.opening.eco} · {m.opening.name}</p>}
      {m.moves.slice(0, 6).map((mv) => {
        const n = mv.white + mv.draws + mv.black;
        const pct = (x: number) => `${Math.round((x / n) * 100)}%`;
        return (
          <button key={mv.uci} type="button" onClick={() => onPlay(mv.uci)} className="w-full flex items-center gap-2 text-left rounded-lg px-1.5 py-1 hover:bg-white/[0.05]">
            <span className="w-12 text-sm font-semibold text-white">{mv.san}</span>
            <span className="w-14 text-[11px] text-zinc-500 tabular-nums">{n.toLocaleString("fr-FR")}</span>
            <span className="flex-1 flex h-3 rounded overflow-hidden text-[9px] leading-3 font-bold text-center">
              <span style={{ width: pct(mv.white) }} className="bg-[#F2EDE3] text-zinc-900">{mv.white / n > 0.15 ? pct(mv.white) : ""}</span>
              <span style={{ width: pct(mv.draws) }} className="bg-zinc-500 text-white">{mv.draws / n > 0.15 ? pct(mv.draws) : ""}</span>
              <span style={{ width: pct(mv.black) }} className="bg-zinc-950 text-zinc-300">{mv.black / n > 0.15 ? pct(mv.black) : ""}</span>
            </span>
          </button>
        );
      })}
      <p className="text-[10px] text-zinc-600">Base des maîtres de Lichess, {total.toLocaleString("fr-FR")} parties.</p>
    </div>
  );
}
