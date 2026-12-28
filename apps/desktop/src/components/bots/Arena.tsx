import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Loader2, Minus, Plus, Search, Square, Swords, X } from "lucide-react";
import { ARENA_MAX_GAMES, BOT_TOP_LEVEL, eloOfLevel, levelOf, levelOfElo, type ArenaGame, type ArenaPlayer, type BotPlaystyle, type BotRun, type Contestant, type MadeBot } from "@gambitlab/protocol";
import { frenchSan, GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import { fetchRun, startArena, stopRun } from "../../bridge/bots";
import type { BoardTheme } from "../Board2D";
import { MiniBoard } from "../MiniBoard";
import { Btn, Slider } from "../ui";
import { BotFace } from "./BotFace";
import { BotPortrait } from "./BotPortrait";
import { ScoreBar } from "./charts";
import { CountsSwitch } from "./Counts";
import { PERSONAS, personaOf } from "./personas";
import { errText, many, nb, pct } from "./traits";

export const nameOf = (p: ArenaPlayer) => (p.look ? p.name : personaOf(p.playstyle ?? "human_balanced").name);
export const BotAvatar = ({ player, className }: { player: Pick<ArenaPlayer, "look" | "playstyle" | "elo">; className?: string }) =>
  player.look ? <BotFace look={player.look} className={className} /> : <BotPortrait playstyle={player.playstyle ?? "human_balanced"} elo={player.elo} className={className} />;

/** Points of each contestant, best first (then by wins) */
export function standings(run: BotRun) {
  const rows = (run.players ?? []).map((player, i) => ({ i, player, w: 0, d: 0, l: 0, points: 0 }));
  for (const g of run.games ?? []) {
    if (!g.result) continue;
    const [a, b] = [rows[g.white]!, rows[g.black]!];
    if (g.result === "draw") a.d++, b.d++;
    else (g.result === "white" ? a : b).w++, (g.result === "white" ? b : a).l++;
  }
  for (const r of rows) r.points = r.w + r.d / 2;
  return rows.sort((a, b) => b.points - a.points || b.w - a.w);
}
const half = (n: number) => String(n).replace(".", ",").replace("0,5", "½").replace(/(\d),5/, "$1½");

/* --------------------------------------------------------------------------------- Setup */

type Entrant = Contestant & { key: string };

export function ArenaSetup({ serverUrl, mine, friends, rival, counts, onCounts, onRun }: { serverUrl: string; mine: MadeBot[]; friends: MadeBot[]; /** A friend's bot to meet: only the player's champion is left to choose */ rival?: string; counts: boolean; onCounts: (v: boolean) => void; onRun: (r: BotRun) => void }) {
  const foe = friends.find((b) => b.id === rival);
  const [picks, setPicks] = useState<Entrant[]>(() => {
    const best = [...mine].sort((a, b) => b.xp - a.xp);
    return (foe ? [...best.slice(0, 1), foe] : best.slice(0, 2)).map((b) => ({ key: b.id, made: b.id }));
  });
  const [level, setLevel] = useState(() => levelOf(mine[0]?.xp ?? 0));
  const [each, setEach] = useState(4);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pairs = (picks.length * (picks.length - 1)) / 2;
  const total = pairs * each;
  const most = pairs ? Math.min(20, Math.floor(ARENA_MAX_GAMES / pairs)) : 20;
  const elo = eloOfLevel(level);
  const toggle = (p: Entrant) => setPicks((all) => (all.some((x) => x.key === p.key) ? all.filter((x) => x.key !== p.key) : all.length < 8 ? [...all, p] : all));
  useEffect(() => {
    if (each > most) setEach(Math.max(1, most));
  }, [each, most]);
  const face = (p: Entrant, className: string) => {
    if ("made" in p) {
      const b = [...mine, ...friends].find((x) => x.id === p.made);
      return b ? <BotFace look={b.look} className={className} /> : null;
    }
    return <BotPortrait playstyle={p.playstyle} elo={p.elo} className={className} />;
  };
  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      onRun(await startArena(serverUrl, { players: picks.map((p) => ("made" in p ? { made: p.made } : { playstyle: p.playstyle, elo: p.elo })), games: each, counts }));
    } catch (e) {
      setError(errText(e));
      setBusy(false);
    }
  };
  const tile = (key: string, on: boolean, art: React.ReactNode, name: string, under: string, onClick: () => void) => (
    <button key={key} type="button" role="checkbox" aria-checked={on} onClick={onClick} className={`rounded-2xl border p-2.5 text-center space-y-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white min-w-0 ${on ? "border-zinc-100 bg-white/10" : "border-white/10 hover:border-white/25"}`}>
      <span className={`block transition-opacity ${on ? "" : "opacity-80"}`}>{art}</span>
      <span className="block text-sm font-semibold text-zinc-100 truncate">{name}</span>
      <span className="block text-xs text-zinc-400 truncate tabular-nums">{under}</span>
    </button>
  );
  const grid = "grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-2";
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-3xl lg:text-4xl text-white">{foe ? `Duel contre ${foe.name}` : "Tournoi"}</h1>
        <p className="text-zinc-400">{foe ? `Le bot de ${foe.owner}, niveau ${levelOf(foe.xp)}. Choisis lequel des tiens l'affronte, et regarde en direct. ${counts ? "Le tien gagne des points, et le résultat s'écrit dans le journal des deux." : "Pour le fun : rien ne change pour eux."}` : "Choisis de deux à huit bots : chacun rencontre tous les autres, et tu regardes en direct. " + (counts ? "Tes bots y gagnent quelques points, mais c'est contre toi qu'ils apprennent." : "Pour le fun : rien ne change pour eux.")}</p>
      </header>
      {mine.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-zinc-300 text-sm">Tes bots</h2>
          <div className={grid}>{mine.map((b) => tile(b.id, picks.some((p) => p.key === b.id), <BotFace look={b.look} className="w-14 h-14 mx-auto" />, b.name, `Niveau ${levelOf(b.xp)}`, () => (foe ? setPicks([{ key: b.id, made: b.id }, { key: foe.id, made: foe.id }]) : toggle({ key: b.id, made: b.id }))))}</div>
        </section>
      )}
      {!foe && friends.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-zinc-300 text-sm">Ceux de tes amis</h2>
          <div className={grid}>{friends.map((b) => tile(b.id, picks.some((p) => p.key === b.id), <BotFace look={b.look} className="w-14 h-14 mx-auto" />, b.name, `Niveau ${levelOf(b.xp)}, à ${b.owner}`, () => toggle({ key: b.id, made: b.id })))}</div>
        </section>
      )}
      {!foe && <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <h2 className="text-zinc-300 text-sm">Les habitants du domaine, niveau <b className="text-white tabular-nums">{level}</b></h2>
          <div className="w-full sm:w-64">
            <Slider label="Niveau des habitants" min={1} max={BOT_TOP_LEVEL} step={1} value={level} onChange={setLevel} />
          </div>
        </div>
        <div className={grid}>
          {(Object.keys(PERSONAS) as BotPlaystyle[]).map((s) => {
            const key = `${s}-${elo}`;
            return tile(key, picks.some((p) => p.key === key), <BotPortrait playstyle={s} elo={elo} className="w-14 h-14 mx-auto" />, PERSONAS[s].name, `Niveau ${level}`, () => toggle({ key, playstyle: s, elo }));
          })}
        </div>
      </section>}
      <section className="sticky bottom-0 lg:bottom-4 z-20 -mx-4 lg:mx-0 px-4 py-3 lg:rounded-2xl border-t lg:border border-white/15 bg-zinc-900 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex -space-x-2 min-h-10">
          {picks.map((p) => (
            <button key={p.key} type="button" disabled={!!foe} title={foe ? undefined : "Retirer"} aria-label="Retirer ce bot" onClick={() => toggle(p)} className="group relative rounded-full ring-2 ring-zinc-900">
              {face(p, "w-10 h-10")}
              {!foe && <X className="absolute inset-0 m-auto w-5 h-5 text-white opacity-0 [@media(hover:none)]:opacity-70 group-hover:opacity-100 group-focus-visible:opacity-100 drop-shadow" />}
            </button>
          ))}
          {picks.length === 0 && <span className="self-center text-sm text-zinc-400">Personne pour l'instant</span>}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <button type="button" aria-label="Moins de parties" disabled={each <= 1} onClick={() => setEach(each - 1)} className="w-9 h-9 rounded-lg bg-zinc-800 grid place-items-center disabled:opacity-40"><Minus className="w-4 h-4" /></button>
          <span className="tabular-nums text-center min-w-[7.5rem]"><b className="text-white">{each}</b> {each > 1 ? "parties" : "partie"}{foe ? "" : " par duel"}</span>
          <button type="button" aria-label="Plus de parties" disabled={each >= most} onClick={() => setEach(each + 1)} className="w-9 h-9 rounded-lg bg-zinc-800 grid place-items-center disabled:opacity-40"><Plus className="w-4 h-4" /></button>
        </div>
        <CountsSwitch value={counts} onChange={onCounts} hint={false} className="w-full sm:w-56" />
        <div className="flex-1 min-w-[12rem] flex items-center justify-end gap-3">
          {error ? <span className="text-sm text-red-300" role="alert">{error}</span> : <span className="hidden sm:inline text-sm text-zinc-400 tabular-nums">{total && !foe ? many(total, "partie") : ""}</span>}
          <Btn kind="primary" className="flex-1 sm:flex-none !px-6" disabled={picks.length < 2 || busy} onClick={() => void start()}>
            {busy ? <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> : <Swords className="w-4 h-4" />} Lancer
          </Btn>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------------- Watching */

/** The positions of a game, worked out once per state of its moves */
const lines = new Map<string, string[]>();
function fensOf(moves: string): string[] {
  let fens = lines.get(moves);
  if (!fens) {
    const t = new GameTree();
    fens = [INITIAL_FEN];
    for (const san of moves.split(" ").filter(Boolean)) {
      const n = t.playSan(san);
      if (!n) break;
      fens.push(n.fen);
    }
    if (lines.size > 200) lines.clear();
    lines.set(moves, fens);
  }
  return fens;
}
const pgnOf = (run: BotRun, g: ArenaGame) => {
  const [w, b] = [run.players![g.white]!, run.players![g.black]!];
  const result = g.result === "white" ? "1-0" : g.result === "black" ? "0-1" : g.result === "draw" ? "1/2-1/2" : "*";
  const text = g.moves.split(" ").map((m, i) => (i % 2 ? m : `${i / 2 + 1}. ${m}`)).join(" ");
  return `[Event "Tournoi de bots"]\n[White "${nameOf(w).replace(/"/g, "'")}"]\n[Black "${nameOf(b).replace(/"/g, "'")}"]\n[WhiteElo "${w.elo}"]\n[BlackElo "${b.elo}"]\n[Result "${result}"]\n\n${text} ${result}`;
};

export function ArenaView({ serverUrl, id, theme, notation, onAnalyse, onDone, onAgain }: { serverUrl: string; id: string; theme: BoardTheme; notation: "fr" | "en"; onAnalyse: (pgn: string) => void; onDone: () => void; onAgain: () => void }) {
  const [run, setRun] = useState<BotRun | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const live = run?.status === "waiting" || run?.status === "running";
  useEffect(() => {
    let gone = false;
    let timer: ReturnType<typeof setTimeout>;
    const look = () =>
      void fetchRun(serverUrl, id).then(
        (r) => {
          if (gone) return;
          setRun(r);
          setError(null);
          const busy = r.status === "waiting" || r.status === "running";
          if (busy) timer = setTimeout(look, 1200);
          // Even over at the first look: the list behind may still say it is on
          else onDone();
        },
        (e) => {
          if (gone) return;
          setError(errText(e));
          timer = setTimeout(look, 5000);
        },
      );
    look();
    return () => {
      gone = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverUrl, id]);
  const table = useMemo(() => (run?.players ? standings(run) : []), [run]);
  if (!run?.players || !run.games) return <p className="py-16 text-center text-zinc-400">{error ?? "On installe les échiquiers..."}</p>;
  const { players, games } = run;
  const done = games.filter((g) => g.result).length;
  const now = games.map((g, i) => ({ g, i })).filter(({ g }) => !g.result && g.moves);
  const shown = open !== null ? games[open]! : null;
  const winner = table[0];
  const duel = players.length === 2;
  const cross = (a: number, b: number) => {
    let points = 0;
    let n = 0;
    for (const g of games) {
      if (!g.result || !((g.white === a && g.black === b) || (g.white === b && g.black === a))) continue;
      n++;
      points += g.result === "draw" ? 0.5 : (g.result === "white") === (g.white === a) ? 1 : 0;
    }
    return { points, n };
  };
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center gap-4">
        {!live && run.status === "done" && winner && <BotAvatar player={winner.player} className="w-16 h-16 sm:w-20 sm:h-20" />}
        <div className="flex-1 min-w-[12rem]">
          <h1 className="font-display text-3xl lg:text-4xl text-white break-words">
            {live ? (duel ? "Duel en cours" : "Tournoi en cours") : run.status === "done" && winner ? (table[1]?.points === winner.points && table[1].w === winner.w ? "Égalité" : `${nameOf(winner.player)} gagne`) : run.status === "stopped" ? "Arrêté" : "Interrompu"}
          </h1>
          <p className="text-zinc-400">
            {run.status === "waiting" ? "En file d'attente, ça commence bientôt." : `${nb(done)} ${done > 1 ? "parties jouées" : "partie jouée"} sur ${games.length}`}{run.counts === false ? ", pour le fun" : ""}
            {run.error ? ` ${run.error}` : ""}
          </p>
        </div>
        {live ? (
          <Btn onClick={() => void stopRun(serverUrl, id).catch(() => {})}>
            <Square className="w-4 h-4" /> Arrêter
          </Btn>
        ) : (
          <Btn kind="ivory" onClick={onAgain}>
            <Swords className="w-4 h-4" /> {duel ? "Autre rencontre" : "Autre tournoi"}
          </Btn>
        )}
      </header>
      {live && (
        <span className="block h-1.5 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={Math.round(run.progress * 100)}>
          <span className="block h-full bg-zinc-100 motion-safe:transition-[width] motion-safe:duration-1000" style={{ width: pct(run.progress).replace(",", ".").replace(" ", "") }} />
        </span>
      )}

      {shown && <Replay run={run} game={shown} n={open!} theme={theme} french={notation === "fr"} onClose={() => setOpen(null)} onAnalyse={() => onAnalyse(pgnOf(run, shown))} />}

      {!shown && now.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-display text-lg text-white">Sur les échiquiers</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {now.map(({ g, i }) => {
              const fens = fensOf(g.moves);
              return (
                <button key={i} type="button" onClick={() => setOpen(i)} className="space-y-1.5 text-left min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-xl">
                  <Side player={players[g.black]!} />
                  <MiniBoard fen={fens[fens.length - 1]!} theme={theme} />
                  <Side player={players[g.white]!} />
                </button>
              );
            })}
          </div>
        </section>
      )}

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className={`rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-2 ${duel ? "lg:col-span-2" : ""}`}>
          <h2 className="font-display text-lg text-white">Classement</h2>
          <ol>
            {table.map((r, rank) => {
              const xp = r.player.xp;
              const up = xp ? levelOf(xp[1]) - levelOf(xp[0]) : 0;
              return (
                <li key={r.i} className="flex items-center gap-3 py-2 border-t border-white/5 first:border-0">
                  <span className="w-4 text-right tabular-nums text-zinc-500 text-sm">{rank + 1}</span>
                  <BotAvatar player={r.player} className="w-10 h-10" />
                  <span className="flex-1 min-w-0 space-y-1">
                    <span className="flex justify-between gap-2">
                      <span className="text-sm font-semibold text-white truncate">{nameOf(r.player)}</span>
                      {xp && xp[1] > xp[0] && <span className="text-xs tabular-nums shrink-0 text-zinc-300">{up ? <b className="text-emerald-400">niveau {levelOf(xp[1])}</b> : `+${xp[1] - xp[0]} points`}</span>}
                    </span>
                    <ScoreBar score={[r.w, r.d, r.l]} />
                  </span>
                  <b className="font-display text-xl text-white tabular-nums w-12 text-right">{half(r.points)}</b>
                </li>
              );
            })}
          </ol>
        </section>

        {!duel && <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-3">
          <h2 className="font-display text-lg text-white">Qui bat qui</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-[3px] text-sm" aria-label="Points de chaque ligne contre chaque colonne">
              <thead>
                <tr>
                  <td />
                  {table.map((c) => (
                    <th key={c.i} scope="col" title={nameOf(c.player)}>
                      <BotAvatar player={c.player} className="w-7 h-7 mx-auto" />
                      <span className="sr-only">{nameOf(c.player)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.map((r) => (
                  <tr key={r.i}>
                    <th scope="row" className="pr-1">
                      <span className="flex items-center gap-2 font-normal text-left">
                        <BotAvatar player={r.player} className="w-7 h-7" />
                        <span className="hidden sm:block truncate max-w-[7rem] text-zinc-300">{nameOf(r.player)}</span>
                      </span>
                    </th>
                    {table.map((c) => {
                      if (c.i === r.i) return <td key={c.i} className="rounded-md bg-white/[0.03]" />;
                      const { points, n } = cross(r.i, c.i);
                      const share = n ? points / n : 0;
                      return (
                        <td
                          key={c.i}
                          title={n ? `${nameOf(r.player)} contre ${nameOf(c.player)} : ${half(points)} sur ${n}` : "Pas encore joué"}
                          className="rounded-md h-10 min-w-10 text-center tabular-nums font-semibold"
                          style={{ background: n ? `color-mix(in oklab, #F2EDE3 ${Math.round(8 + share * 84)}%, #17171A)` : "#1c1c20", color: share > 0.45 ? "#0E0E10" : "#ECE7DD" }}
                        >
                          {n ? half(points) : ""}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-400">Points de la ligne contre la colonne. Plus c'est clair, plus elle domine.</p>
        </section>}
      </div>

      {done > 0 && (
        <section className="space-y-2">
          <h2 className="font-display text-lg text-white">Les parties</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {games.map((g, i) =>
              g.result ? (
                <li key={i}>
                  <button type="button" onClick={() => (setOpen(i), document.querySelector(".app-scroll")?.scrollTo({ top: 0, behavior: "smooth" }))} className={`w-full flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${open === i ? "border-zinc-100" : "border-white/10 hover:border-white/25"}`}>
                    <BotAvatar player={players[g.white]!} className={`w-7 h-7 ${g.result === "black" ? "opacity-40" : ""}`} />
                    <b className="tabular-nums text-white whitespace-nowrap">{g.result === "white" ? "1 – 0" : g.result === "black" ? "0 – 1" : "½ – ½"}</b>
                    <BotAvatar player={players[g.black]!} className={`w-7 h-7 ${g.result === "white" ? "opacity-40" : ""}`} />
                    <span className="min-w-0 truncate text-zinc-400">{g.reason}, {Math.ceil(g.moves.split(" ").length / 2)} coups</span>
                  </button>
                </li>
              ) : null,
            )}
          </ul>
        </section>
      )}
    </div>
  );
}

const Side = ({ player }: { player: ArenaPlayer }) => (
  <span className="flex items-center gap-2 text-sm min-w-0">
    <BotAvatar player={player} className="w-7 h-7" />
    <span className="truncate font-semibold text-zinc-100">{nameOf(player)}</span>
    <span className="ml-auto text-xs tabular-nums text-zinc-500">niv. {levelOfElo(player.elo)}</span>
  </span>
);

/** One game move by move; while it is being played, it follows the last move */
function Replay({ run, game, n, theme, french, onClose, onAnalyse }: { run: BotRun; game: ArenaGame; n: number; theme: BoardTheme; french: boolean; onClose: () => void; onAnalyse: () => void }) {
  const fens = fensOf(game.moves);
  const last = fens.length - 1;
  const [ply, setPly] = useState<number | null>(null);
  useEffect(() => setPly(null), [n]);
  const at = Math.min(ply ?? last, last);
  const go = (p: number) => setPly(p >= last ? null : Math.max(0, p));
  const sans = game.moves.split(" ").filter(Boolean);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowLeft") go(at - 1);
      if (e.key === "ArrowRight") go(at + 1);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });
  return (
    <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 grid md:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] gap-5">
      <div className="space-y-2">
        <Side player={run.players![game.black]!} />
        <MiniBoard fen={fens[at]!} theme={theme} />
        <Side player={run.players![game.white]!} />
      </div>
      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm text-zinc-300">
            {game.result ? <><b className="text-white">{game.result === "draw" ? "Nulle" : `${nameOf(run.players![game[game.result]]!)} gagne`}</b>, {game.reason}</> : "Partie en direct"}
          </p>
          <button type="button" title="Fermer" aria-label="Fermer la partie" onClick={onClose} className="p-1.5 -m-1.5 rounded-lg text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 max-h-40 md:max-h-72 overflow-y-auto rounded-xl bg-zinc-950/60 p-3 text-sm leading-7">
          {sans.map((s, i) => (
            <span key={i}>
              {i % 2 === 0 && <span className="text-zinc-500 tabular-nums">{i / 2 + 1}. </span>}
              <button type="button" onClick={() => go(i + 1)} className={`px-1 rounded ${at === i + 1 ? "bg-zinc-100 text-zinc-950 font-semibold" : "text-zinc-200 hover:bg-white/10"}`}>
                {french ? frenchSan(s) : s}
              </button>{" "}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Btn title="Coup précédent" disabled={at === 0} onClick={() => go(at - 1)}><ChevronLeft className="w-5 h-5" /></Btn>
          <div className="flex-1"><Slider label="Coup" min={0} max={Math.max(1, last)} step={1} value={at} onChange={go} /></div>
          <Btn title="Coup suivant" disabled={at === last} onClick={() => go(at + 1)}><ChevronRight className="w-5 h-5" /></Btn>
        </div>
        {game.result && (
          <Btn kind="ivory" onClick={onAnalyse}>
            <Search className="w-4 h-4" /> Analyser cette partie
          </Btn>
        )}
      </div>
    </section>
  );
}
