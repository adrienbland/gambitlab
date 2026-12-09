import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, EyeOff, Pencil, RotateCcw } from "lucide-react";
import { GameTree } from "@gambitlab/chess-core";
import { MiniBoard } from "../components/MiniBoard";
import { COURSES } from "../components/lessons/courses";
import { ALL_LEVELS } from "../components/story/chapter1";
import { api } from "./api";
import { Button, Dialog, FIELD, Panel } from "./parts";
import { Loading, useLoad } from "./pages";

/**
 * Content: the puzzle base (search, look, take out a wrong one), the daily puzzles (see the
 * coming days, choose one by hand) and how players get on with the lessons and the story.
 */

interface Puzzle {
  id: string;
  fen: string;
  moves: string | string[];
  rating: number;
  popularity?: number;
  themes: string | string[];
  opening?: string;
  disabled?: string | null;
  chosen?: boolean;
  stats?: { tries?: number; ok?: number | null; players?: number; n?: number } | null;
}
const movesOf = (p: Puzzle) => (Array.isArray(p.moves) ? p.moves : p.moves.split(" "));
/** Lichess's bookkeeping tags (length, size of the win, players' level) say nothing about the idea */
const META = new Set(["short", "long", "veryLong", "oneMove", "crushing", "advantage", "equality", "master", "masterVsMaster", "superGM"]);
const themesOf = (p: Puzzle) => (Array.isArray(p.themes) ? p.themes : p.themes.split(" ")).filter((t) => t && !META.has(t));
/** French names of the Lichess themes (from the server), filled once */
let THEME_FR: Record<string, string> = {};
const fr = (t: string) => THEME_FR[t] ?? t;

export function Content() {
  const [tab, setTab] = useState<"puzzles" | "daily" | "progress">("puzzles");
  const labels = useLoad<Record<string, string>>("hub/puzzle-themes");
  if (labels.data) THEME_FR = labels.data;
  return (
    <div className="space-y-4">
      <div className="flex gap-1">
        {(
          [
            ["puzzles", "Problèmes"],
            ["daily", "Problèmes du jour"],
            ["progress", "Cours et histoire"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold ${tab === id ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5"}`}>
            {label}
          </button>
        ))}
      </div>
      {tab === "puzzles" && <Puzzles />}
      {tab === "daily" && <Daily />}
      {tab === "progress" && <Progress />}
    </div>
  );
}

// ---------------------------------------------------------------------------- the puzzle base
function Puzzles() {
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Puzzle | null>(null);
  const query = `hub/puzzles?q=${encodeURIComponent(q)}&theme=${encodeURIComponent(theme)}&min=${min}&max=${max}&disabled=${disabled ? 1 : 0}&page=${page}`;
  const { data, error, reload } = useLoad<{ total: number; rows: Puzzle[] }>(query, [query]);
  return (
    <Panel>
      <div className="flex flex-wrap gap-2 mb-3">
        <input className={`${FIELD} max-w-[14rem]`} placeholder="Identifiant ou ouverture" value={q} onChange={(e) => (setQ(e.target.value.trim()), setPage(0))} />
        <select className={`${FIELD} max-w-[14rem]`} value={theme} onChange={(e) => (setTheme(e.target.value), setPage(0))} aria-label="Thème">
          <option value="">Tous les thèmes</option>
          {Object.entries(THEME_FR)
            .sort((a, b) => a[1].localeCompare(b[1], "fr"))
            .map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
        </select>
        <input className={`${FIELD} max-w-[7rem]`} placeholder="Elo min" inputMode="numeric" value={min} onChange={(e) => (setMin(e.target.value.replace(/\D/g, "")), setPage(0))} />
        <input className={`${FIELD} max-w-[7rem]`} placeholder="Elo max" inputMode="numeric" value={max} onChange={(e) => (setMax(e.target.value.replace(/\D/g, "")), setPage(0))} />
        <label className="flex items-center gap-2 text-sm text-zinc-300">
          <input type="checkbox" className="accent-red-600" checked={disabled} onChange={(e) => (setDisabled(e.target.checked), setPage(0))} />
          Retirés seulement
        </label>
      </div>
      {!data ? (
        <Loading error={error} />
      ) : (
        <>
          <p className="text-xs text-zinc-500 mb-2">
            {data.total.toLocaleString("fr-FR")} problème(s) · page {page + 1} / {Math.max(1, Math.ceil(data.total / 50))}
          </p>
          <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {data.rows.map((p) => {
              const tries = p.stats?.tries ?? 0;
              return (
                <li key={p.id}>
                  <button type="button" onClick={() => setOpen(p)} className={`w-full text-left flex gap-3 rounded-xl p-2 border ${p.disabled ? "border-red-900/50 bg-red-950/20" : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]"}`}>
                    <span className="w-20 shrink-0">
                      <MiniBoard fen={p.fen} theme="ink" flipped={p.fen.split(" ")[1] === "w"} />
                    </span>
                    <span className="min-w-0 text-sm">
                      <b className="tabular-nums">{p.rating}</b> <span className="text-zinc-500 text-xs">{p.id}</span>
                      <span className="block text-xs text-zinc-400 truncate">{themesOf(p).slice(0, 4).map(fr).join(", ")}</span>
                      <span className="block text-xs text-zinc-500">{tries ? `${tries} essai(s), ${Math.round(((p.stats?.ok ?? 0) / tries) * 100)} % réussis` : "jamais joué ici"}</span>
                      {p.disabled !== null && p.disabled !== undefined && <span className="block text-xs text-red-300">retiré{p.disabled ? ` : ${p.disabled}` : ""}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex justify-center gap-2 mt-3">
            <Button kind="ghost" disabled={page === 0} onClick={() => setPage((n) => n - 1)}>
              <ChevronLeft className="w-4 h-4" /> Précédents
            </Button>
            <Button kind="ghost" disabled={(page + 1) * 50 >= data.total} onClick={() => setPage((n) => n + 1)}>
              Suivants <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </>
      )}
      {open && <PuzzleDialog puzzle={open} onClose={() => setOpen(null)} onChanged={() => (setOpen(null), reload())} />}
    </Panel>
  );
}

/** A puzzle played back: its first move is the opponent's, then the solution */
function PuzzleDialog({ puzzle, onClose, onChanged }: { puzzle: Puzzle; onClose: () => void; onChanged?: () => void }) {
  const moves = movesOf(puzzle);
  const line = useMemo(() => {
    const tree = new GameTree(puzzle.fen);
    const fens = [puzzle.fen];
    const sans: string[] = [];
    for (const m of moves) {
      const n = tree.playUci(m);
      if (!n) break;
      fens.push(n.fen);
      sans.push(n.san ?? m);
    }
    return { fens, sans };
  }, [puzzle.fen, moves]);
  const [ply, setPly] = useState(1);
  const [reason, setReason] = useState("");
  const solver = puzzle.fen.split(" ")[1] === "w" ? "black" : "white";
  return (
    <Dialog title={`Problème ${puzzle.id} · ${puzzle.rating}`} onClose={onClose} wide>
      <div className="grid md:grid-cols-[minmax(0,1fr)_16rem] gap-4">
        <div className="max-w-[28rem] w-full">
          <MiniBoard fen={line.fens[ply] ?? puzzle.fen} theme="ink" flipped={solver === "black"} />
          <div className="flex justify-center gap-1 mt-2">
            <Button kind="ghost" onClick={() => setPly((p) => Math.max(0, p - 1))}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="px-2 py-1.5 text-sm text-zinc-400 tabular-nums">
              {ply} / {line.sans.length}
            </span>
            <Button kind="ghost" onClick={() => setPly((p) => Math.min(line.sans.length, p + 1))}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="text-sm space-y-2">
          <p className="text-zinc-400">
            Les {solver === "white" ? "Blancs" : "Noirs"} jouent après {line.sans[0]}.
          </p>
          <p>
            Solution : <b>{line.sans.slice(1).join(" ")}</b>
          </p>
          <p className="text-xs text-zinc-400">{themesOf(puzzle).map(fr).join(", ")}</p>
          {puzzle.opening && <p className="text-xs text-zinc-500">{puzzle.opening.replace(/_/g, " ")}</p>}
          <a className="text-xs text-red-300 hover:underline" href={`https://lichess.org/training/${puzzle.id}`} target="_blank" rel="noreferrer">
            Voir sur Lichess
          </a>
          {onChanged && (
            <div className="pt-2 border-t border-white/10 space-y-2">
              {puzzle.disabled !== null && puzzle.disabled !== undefined ? (
                <Button onClick={() => api(`hub/puzzles/${puzzle.id}/disable`, { disabled: false }).then(onChanged)}>
                  <RotateCcw className="w-4 h-4" /> Remettre ce problème
                </Button>
              ) : (
                <>
                  <input className={FIELD} placeholder="Pourquoi le retirer ?" value={reason} onChange={(e) => setReason(e.target.value)} />
                  <Button kind="danger" onClick={() => api(`hub/puzzles/${puzzle.id}/disable`, { disabled: true, reason }).then(onChanged)}>
                    <EyeOff className="w-4 h-4" /> Retirer de partout
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------- daily puzzles
function Daily() {
  const [from, setFrom] = useState(() => new Date(Date.now() - 3 * 86_400_000).toISOString().slice(0, 10));
  const { data, error, reload } = useLoad<{ bands: number[]; days: { date: string; puzzles: Puzzle[] }[] }>(`hub/daily?from=${from}&days=14`, [from]);
  const [open, setOpen] = useState<Puzzle | null>(null);
  const [edit, setEdit] = useState<{ date: string; idx: number } | null>(null);
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const shift = (days: number) => setFrom(new Date(Date.parse(`${from}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10));
  if (!data) return <Loading error={error} />;
  return (
    <Panel
      title="Les 5 problèmes de chaque jour"
      right={
        <div className="flex gap-1">
          <Button kind="ghost" onClick={() => shift(-14)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button kind="ghost" onClick={() => shift(14)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      }
    >
      <p className="text-xs text-zinc-500 mb-3">Tirés au sort par la date dans chaque tranche ({data.bands.join(", ")}), les mêmes pour tout le monde. Tu peux en choisir un à la main pour un jour donné.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[46rem]">
          <tbody>
            {data.days.map((d) => (
              <tr key={d.date} className={`border-t border-white/[0.06] ${d.date === today ? "bg-red-950/20" : ""}`}>
                <td className="py-2 pr-3 whitespace-nowrap text-zinc-300">
                  {new Date(`${d.date}T12:00:00Z`).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}
                  {d.date === today && <span className="block text-[10px] uppercase text-red-300">aujourd'hui</span>}
                </td>
                {d.puzzles.map((p, idx) => (
                  <td key={idx} className="px-1">
                    <div className={`rounded-lg px-2 py-1.5 ${p.chosen ? "bg-amber-500/10 border border-amber-500/30" : "bg-white/[0.03]"}`}>
                      <button type="button" className="text-left w-full" onClick={() => setOpen(p)}>
                        <b className="tabular-nums">{p.rating}</b> <span className="text-[11px] text-zinc-500">{p.id}</span>
                        <span className="block text-[11px] text-zinc-400 truncate max-w-[8rem]">{themesOf(p).filter((t) => !["middlegame", "endgame", "opening"].includes(t)).map(fr)[0] ?? ""}</span>
                        {p.stats && (
                          <span className="block text-[11px] text-zinc-500">
                            {p.stats.ok ?? 0}/{p.stats.n} réussi(s)
                          </span>
                        )}
                      </button>
                      <button type="button" className="text-[11px] text-red-300 hover:underline flex items-center gap-1 mt-0.5" onClick={() => (setEdit({ date: d.date, idx }), setId(""), setMsg(""))}>
                        <Pencil className="w-3 h-3" /> {p.chosen ? "choisi" : "choisir"}
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open && <PuzzleDialog puzzle={open} onClose={() => setOpen(null)} />}
      {edit && (
        <Dialog title={`Problème n°${edit.idx + 1} du ${edit.date}`} onClose={() => setEdit(null)}>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              api("hub/daily", { date: edit.date, idx: edit.idx, puzzleId: id.trim() })
                .then(() => (setEdit(null), reload()))
                .catch((err: Error) => setMsg(err.message));
            }}
          >
            <label className="block text-sm text-zinc-300">
              Identifiant du problème (trouvé dans l'onglet Problèmes), vide pour revenir au tirage
              <input autoFocus className={`${FIELD} mt-1.5`} value={id} onChange={(e) => setId(e.target.value)} placeholder={`tranche ${data.bands[edit.idx]}`} />
            </label>
            {msg && <p className="text-sm text-red-400">{msg}</p>}
            <div className="flex justify-end gap-2">
              <Button kind="ghost" onClick={() => setEdit(null)}>
                Annuler
              </Button>
              <button type="submit" className="px-3 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white">
                {id.trim() ? "Choisir" : "Tirage normal"}
              </button>
            </div>
          </form>
        </Dialog>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------------------- progression
function Progress() {
  const { data, error } = useLoad<{ saves: number; lessons: Record<string, { done: number; perfect: number }>; story: Record<string, Record<string, { players: number; stars: number }>> }>("hub/progress");
  if (!data) return <Loading error={error} />;
  const pct = (n: number) => (data.saves ? Math.round((n / data.saves) * 100) : 0);
  return (
    <div className="grid xl:grid-cols-2 gap-4">
      <Panel title="Cours" right={<span className="text-xs text-zinc-500">sur {data.saves} sauvegarde(s)</span>}>
        <div className="space-y-4 max-h-[40rem] overflow-y-auto pr-1">
          {COURSES.map((c) => (
            <div key={c.id}>
              <p className="text-sm font-semibold mb-1">{c.title}</p>
              <ul className="space-y-1">
                {c.lessons.map((l) => {
                  const s = data.lessons[l.id];
                  return (
                    <li key={l.id} className="grid grid-cols-[minmax(0,1fr)_6rem_3rem] items-center gap-2 text-xs">
                      <span className="truncate text-zinc-300">{l.title}</span>
                      <span className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <span className="block h-full bg-red-500" style={{ width: `${pct(s?.done ?? 0)}%` }} />
                      </span>
                      <span className="text-right text-zinc-400 tabular-nums">{s?.done ?? 0}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Histoire, niveau par niveau">
        <div className="overflow-x-auto max-h-[40rem] overflow-y-auto">
          <table className="w-full text-xs">
            <thead className="text-zinc-500 text-left sticky top-0 bg-zinc-900">
              <tr>
                <th className="font-medium py-1">Niveau</th>
                <th className="font-medium text-right">Normal</th>
                <th className="font-medium text-right">Difficile</th>
                <th className="font-medium text-right">Maître</th>
              </tr>
            </thead>
            <tbody>
              {ALL_LEVELS.map((l) => {
                const s = data.story[l.id] ?? {};
                const cell = (m: string) => (s[m] ? `${s[m]!.players} · ${(s[m]!.stars / s[m]!.players).toFixed(1)}★` : "–");
                return (
                  <tr key={l.id} className="border-t border-white/[0.06]">
                    <td className="py-1 pr-2">
                      <span className="text-zinc-500">
                        {l.world}.{l.n}
                      </span>{" "}
                      {l.title}
                    </td>
                    <td className="text-right tabular-nums">{cell("normal")}</td>
                    <td className="text-right tabular-nums">{cell("difficile")}</td>
                    <td className="text-right tabular-nums">{cell("maitre")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-zinc-500 mt-2">Joueurs ayant joué le niveau · étoiles moyennes. Un niveau où beaucoup s'arrêtent est peut-être trop dur.</p>
      </Panel>
    </div>
  );
}
