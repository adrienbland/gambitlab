import { useEffect, useMemo, useState } from "react";
import { GraduationCap, Loader2, RotateCcw, Square } from "lucide-react";
import { BOT_TRAITS, type BotRun, type BotVersion, type LessonSource, type MadeBot } from "@gambitlab/protocol";
import { fetchVersions, restoreVersion, startLesson, stopRun } from "../../bridge/bots";
import type { SavedGameRecord } from "../../bridge/storage";
import { Btn, INPUT, Toggle } from "../ui";
import { BeforeAfter, Curve } from "./charts";
import { colorOf } from "./BotFace";
import { Imprint } from "./Imprint";
import { errText, many, nb, pct, TRAITS } from "./traits";

type From = "mine" | "chesscom" | "pgn";
type Which = "all" | "wins" | "people";
const MOST = 300;

/** The school: games to learn from, and what each lesson changed */
export function School({
  serverUrl,
  bot,
  games,
  run,
  dirty,
  onRun,
  onBot,
  onAuto,
}: {
  serverUrl: string;
  bot: MadeBot;
  games: SavedGameRecord[];
  /** Its lesson, waiting, at work or just over */
  run: BotRun | null;
  /** Sliders moved and not saved: a lesson starts from the saved bot */
  dirty: boolean;
  onRun: (r: BotRun) => void;
  onBot: (b: MadeBot) => void;
  onAuto: (on: boolean) => void;
}) {
  const color = colorOf(bot.look.color).accent;
  const [from, setFrom] = useState<From>("mine");
  const [which, setWhich] = useState<Which>("all");
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [player, setPlayer] = useState("winner");
  const [other, setOther] = useState("");
  const [keepLevel, setKeepLevel] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const working = run && (run.status === "waiting" || run.status === "running") ? run : null;

  const usable = useMemo(() => games.filter((g) => !g.inProgress && g.playerColor && g.pgn.length > 30), [games]);
  const chosen = usable.filter((g) => which === "all" || (which === "wins" ? g.playerResult === "win" : g.mode !== "bot")).slice(0, MOST);

  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      const source: LessonSource =
        from === "mine"
          ? { from: "games", games: chosen.map((g) => ({ pgn: g.pgn, side: g.playerColor! })) }
          : from === "chesscom"
            ? { from: "chesscom", username: name.trim() }
            : { from: "pgn", text, player: player === "name" ? other : player };
      onRun(await startLesson(serverUrl, bot.id, source, keepLevel));
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  };
  const ready = from === "mine" ? chosen.length > 0 : from === "chesscom" ? name.trim().length > 1 : text.trim().length > 40 && (player !== "name" || other.trim().length > 1);

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-4">
        <div>
          <h3 className="font-display text-lg text-white">Une leçon</h3>
          <p className="text-sm text-zinc-400">Il lit des parties et règle ses curseurs pour jouer comme le joueur que tu lui montres. Une partie sur cinq sert d'examen : il ne l'étudie pas, on regarde s'il devine les coups.</p>
        </div>
        {working ? (
          <div className="rounded-xl bg-zinc-950/70 p-4 space-y-3" aria-live="polite">
            <p className="flex items-center gap-2 text-sm text-zinc-100">
              <Loader2 className="w-4 h-4 motion-safe:animate-spin" />
              {working.status === "waiting" ? "En file d'attente : une autre leçon ou un tournoi se termine." : `${bot.name} étudie les parties, ${pct(working.progress)}`}
            </p>
            <span className="block h-2 rounded-full bg-white/10 overflow-hidden">
              <span className="block h-full motion-safe:transition-[width] motion-safe:duration-700" style={{ width: `${Math.max(2, working.progress * 100)}%`, background: color }} />
            </span>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-zinc-400">Tu peux quitter la page, ça continue sur le serveur.</p>
              <Btn kind="ghost" onClick={() => void stopRun(serverUrl, working.id).catch(() => {})}>
                <Square className="w-4 h-4" /> Arrêter
              </Btn>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 rounded-xl bg-zinc-950 p-1 text-sm" role="radiogroup" aria-label="Quelles parties">
              {([["mine", "Mes parties"], ["chesscom", "Chess.com"], ["pgn", "Un fichier PGN"]] as const).map(([id, label]) => (
                <button key={id} type="button" role="radio" aria-checked={from === id} onClick={() => setFrom(id)} className={`px-2 py-2 rounded-lg ${from === id ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400"}`}>
                  {label}
                </button>
              ))}
            </div>
            {from === "mine" && (
              <div className="space-y-2">
                <select className={INPUT} value={which} onChange={(e) => setWhich(e.target.value as Which)} aria-label="Quelles parties prendre">
                  <option value="all">Toutes mes parties</option>
                  <option value="wins">Seulement mes victoires</option>
                  <option value="people">Seulement contre de vraies personnes</option>
                </select>
                <p className="text-sm text-zinc-400">
                  {chosen.length ? `${many(chosen.length, "partie")} à lui montrer. Celles qu'il connaît déjà sont sautées.` : "Aucune partie ici : joue-en quelques-unes, ou importe ton compte Chess.com."}
                </p>
              </div>
            )}
            {from === "chesscom" && (
              <label className="block space-y-1.5">
                <span className="text-sm text-zinc-300">Pseudo Chess.com du joueur à imiter (toi, un ami, un champion)</span>
                <input className={INPUT} value={name} onChange={(e) => setName(e.target.value)} placeholder="MagnusCarlsen" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
                <span className="block text-xs text-zinc-400">D'un champion, il prend les goûts et les ouvertures, pas toute la force.</span>
              </label>
            )}
            {from === "pgn" && (
              <div className="space-y-2">
                <textarea className={`${INPUT} min-h-28 font-mono !text-xs`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Colle ici une ou plusieurs parties au format PGN" aria-label="Parties au format PGN" />
                <div className="flex flex-wrap gap-2">
                  <select className={`${INPUT} !w-auto flex-1 min-w-48`} value={player} onChange={(e) => setPlayer(e.target.value)} aria-label="Qui imiter">
                    <option value="winner">Imiter le gagnant de chaque partie</option>
                    <option value="name">Imiter un joueur précis</option>
                    <option value="white">Imiter les blancs</option>
                    <option value="black">Imiter les noirs</option>
                  </select>
                  {player === "name" && <input className={`${INPUT} !w-auto flex-1 min-w-40`} value={other} onChange={(e) => setOther(e.target.value)} placeholder="Nom dans le PGN" aria-label="Nom du joueur" />}
                </div>
              </div>
            )}
            <Toggle label="Garder son niveau" hint="Il apprend le style du joueur, pas sa force." value={keepLevel} onChange={setKeepLevel} />
            {dirty && <p className="text-sm text-amber-300">Enregistre d'abord tes changements : la leçon part du bot enregistré.</p>}
            {(error ?? (run?.status === "failed" ? run.error : null)) && <p className="text-sm text-red-300" role="alert">{error ?? run?.error}</p>}
            <Btn kind="primary" className="w-full !py-3" disabled={!ready || busy || dirty} onClick={() => void start()}>
              {busy ? <Loader2 className="w-4 h-4 motion-safe:animate-spin" /> : <GraduationCap className="w-5 h-5" />} Lancer la leçon
            </Btn>
          </>
        )}
        <div className="border-t border-white/10 pt-1">
          <Toggle label="Apprendre tout seul" hint="Chaque nuit, il étudie tes nouvelles parties (à partir de trois)." value={bot.autoLearn} onChange={onAuto} />
        </div>
      </section>
      <Progress serverUrl={serverUrl} bot={bot} color={color} locked={!!working || dirty} onBot={onBot} />
    </div>
  );
}

function Progress({ serverUrl, bot, color, locked, onBot }: { serverUrl: string; bot: MadeBot; color: string; locked: boolean; onBot: (b: MadeBot) => void }) {
  const [versions, setVersions] = useState<BotVersion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    let gone = false;
    fetchVersions(serverUrl, bot.id).then(
      (v) => !gone && (setVersions(v.sort((a, b) => a.n - b.n)), setN(bot.version)),
      (e) => !gone && setError(errText(e)),
    );
    return () => {
      gone = true;
    };
  }, [serverUrl, bot.id, bot.version, bot.updatedAt]);
  if (error) return <p className="text-sm text-red-300">{error}</p>;
  if (!versions) return null;
  if (versions.length < 2)
    return (
      <p className="rounded-2xl border border-dashed border-white/15 px-4 py-6 text-center text-sm text-zinc-400">
        Après sa première leçon, tu verras ici ses progrès : ce qu'il devine, son niveau, et ce qui a changé dans son caractère.
      </p>
    );
  const at = Math.max(0, versions.findIndex((v) => v.n === n));
  const v = versions[at]!;
  const was = versions[at - 1] ?? null;
  const r = v.report;
  const exams = versions.filter((x) => x.report);
  const changes = was
    ? BOT_TRAITS.map((t) => ({ t, a: was.brain.traits[t] ?? 0, b: v.brain.traits[t] ?? 0 }))
        .filter((c) => Math.abs(c.b - c.a) >= 0.1)
        .sort((x, y) => Math.abs(y.b - y.a) - Math.abs(x.b - x.a))
        .slice(0, 5)
    : [];
  const restore = () => {
    if (!window.confirm(`Revenir à la version ${v.n} ? Ce qu'il a appris depuis reste dans la liste, tu pourras y retourner.`)) return;
    void restoreVersion(serverUrl, bot.id, v.n).then(onBot, (e) => setError(errText(e)));
  };
  return (
    <section className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-5">
      <h3 className="font-display text-lg text-white">Ses leçons</h3>
      <div className="grid md:grid-cols-2 gap-5">
        <Curve title="Coups devinés à l'examen" color={color} format={(x) => pct(x, 1)} picked={exams.indexOf(v) >= 0 ? exams.indexOf(v) : undefined} onPick={(i) => setN(exams[i]!.n)} points={exams.map((x) => ({ value: x.report!.guessed[1], tick: `v${x.n}`, note: `après ${many(x.report!.games, "partie")}` }))} />
        <Curve title="Son niveau" color={color} format={(x) => nb(Math.round(x))} picked={at} onPick={(i) => setN(versions[i]!.n)} points={versions.map((x) => ({ value: x.elo, tick: `v${x.n}`, note: "Elo" }))} />
      </div>
      <div className="grid md:grid-cols-[13rem_minmax(0,1fr)] gap-5 items-center border-t border-white/10 pt-4">
        <Imprint look={bot.look} brain={v.brain} before={was?.brain} className="w-44 md:w-full mx-auto" />
        <div className="space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-white font-semibold">
              Version {v.n} <span className="font-normal text-zinc-400">{new Date(v.at).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}{v.n === bot.version ? ", celle qui joue" : ""}</span>
            </p>
            {v.n !== bot.version && (
              <Btn disabled={locked} onClick={restore}>
                <RotateCcw className="w-4 h-4" /> Revenir à celle-ci
              </Btn>
            )}
          </div>
          {r ? (
            <div className="space-y-3">
              <BeforeAfter label="Coups devinés" hint="Son coup préféré est celui que le joueur a joué" before={r.guessed[0]} after={r.guessed[1]} max={Math.max(0.6, ...r.guessed)} format={(x) => pct(x, 1)} color={color} />
              <BeforeAfter label="Chance donnée au vrai coup" hint="En moyenne, la probabilité qu'il donnait au coup joué" before={r.likely[0]} after={r.likely[1]} max={Math.max(0.3, ...r.likely) * 1.1} format={(x) => pct(x, 1)} color={color} />
              <p className="text-xs text-zinc-400">
                {many(r.games, "partie")}, {many(r.positions, "position")}.{" "}
                {r.exam ? `Mesuré sur ${many(r.exam, "position")} qu'il n'avait pas étudiée${r.exam > 1 ? "s" : ""}. Les meilleurs programmes du monde plafonnent vers 55 % : un humain ne joue jamais deux fois pareil.` : "Trop peu de parties pour un examen : ces chiffres viennent des parties étudiées."}
              </p>
            </div>
          ) : (
            <p className="text-sm text-zinc-400">Sa version de départ, réglée à la main.</p>
          )}
          {changes.length > 0 && (
            <ul className="flex flex-wrap gap-2 text-sm">
              {changes.map((c) => (
                <li key={c.t} className="rounded-lg bg-white/5 px-2.5 py-1 text-zinc-200">
                  {TRAITS[c.t].name} <b className="tabular-nums">{c.b > c.a ? "+" : "−"}{Math.abs(c.b - c.a).toFixed(1).replace(".", ",")}</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
