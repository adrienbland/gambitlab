/** The sheet of a level: objective, bonus, speaker, opponent and computed level, modes, stars, best result, "Jouer". */
import { Lock, Play, Shield, Sparkles, Target, TrendingDown, TrendingUp, X } from "lucide-react";
import { MODES, MODE_LABEL, SPEAKER_NAME, type StoryLevel, type StoryMode } from "./chapter1";
import { isLevelUnlocked, isModeUnlocked, layeredStars, levelElo, modeResult, type LastResult, type StoryProgress } from "./progress";
import { Portrait } from "./portraits";
import { STAR_FILL, StarRow, StarSlot, fmt } from "./storyUi";

function modeRules(level: StoryLevel, mode: StoryMode): string {
  if (level.kind !== "game") {
    if (mode === "normal") return "Indices permis.";
    if (mode === "difficile") return "Problèmes plus durs, 1 indice au plus.";
    return "Problèmes encore plus durs, aucun indice.";
  }
  const clock = level.clock ? `pendule ${level.clock.minutes} min + ${level.clock.increment} s` : null;
  if (mode === "normal") return `Indices et reprise de coup permis, ${clock ?? "sans pendule"}.`;
  if (mode === "difficile") return `Adversaire plus fort, indices limités, pas de reprise${clock ? `, ${clock}` : ""}.`;
  return `Adversaire encore plus fort, aucun indice, ${clock ?? "pendule 10 min"}.`;
}

function secondStarText(level: StoryLevel, mode: StoryMode): string {
  if (mode !== "maitre") return "Sans indice";
  if (level.kind === "game") return "Sans grosse erreur (garder ta dame)";
  return level.kind === "series" ? "Au plus une erreur" : "Sans erreur";
}

export function LevelSheet({
  level,
  progress,
  mode,
  onMode,
  onPlay,
  onClose,
  celebrate,
}: {
  level: StoryLevel;
  progress: StoryProgress;
  mode: StoryMode;
  onMode: (m: StoryMode) => void;
  onPlay: () => void;
  onClose?: () => void;
  /** The result just played on this level (animated stars, training level change) */
  celebrate?: LastResult | null;
}) {
  const unlocked = isLevelUnlocked(progress, level.id);
  const modeOpen = isModeUnlocked(progress, level.id, mode);
  const e = levelElo(level.id, mode, progress);
  const layered = layeredStars(progress, level.id);
  const fresh = celebrate && celebrate.levelId === level.id ? layered.map((m, i) => m !== celebrate.before[i]) : undefined;
  const best = modeResult(progress, level.id, mode);
  const big = level.boss === "boss" || level.boss === "final";
  const speakerName = level.speakerName ?? SPEAKER_NAME[level.speaker];
  const quote = level.intro[0];

  return (
    <div className="rounded-2xl bg-zinc-900/95 border border-white/10 overflow-hidden">
      <div className={`relative px-5 pt-5 pb-4 ${big ? "bg-gradient-to-br from-amber-950 via-zinc-900 to-zinc-900" : ""}`}>
        {onClose && (
          <button type="button" onClick={onClose} className="absolute right-3 top-3 p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800" aria-label="Fermer la fiche">
            <X className="w-5 h-5" />
          </button>
        )}
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
          Monde {level.world} · Niveau {level.n} ·{" "}
          <span className={level.boss ? "text-amber-400" : "text-zinc-300"}>{level.kindLabel}</span>
        </p>
        <h3 className="mt-1 font-display text-2xl uppercase text-white leading-tight pr-8">{level.title}</h3>
        <div className="mt-3 flex items-center gap-3">
          <StarRow stars={layered} className="w-7 h-7" fresh={fresh} />
          {celebrate && celebrate.levelId === level.id && celebrate.newStars > 0 && (
            <span className="st-rise inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/40 px-2.5 py-1 text-xs font-semibold text-amber-200">
              <Sparkles className="w-3.5 h-3.5" /> +{celebrate.newStars} étoile{celebrate.newStars > 1 ? "s" : ""}
            </span>
          )}
        </div>
        {celebrate && celebrate.levelId === level.id && celebrate.rAfter !== celebrate.rBefore && (
          <p className="st-rise mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-300" style={{ animationDelay: "0.4s" }}>
            {celebrate.rAfter > celebrate.rBefore ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> : <TrendingDown className="w-3.5 h-3.5 text-red-400" />}
            Niveau Entraînement <strong className="text-white tabular-nums">{fmt(celebrate.rBefore)}</strong> → <strong className="text-white tabular-nums">{fmt(celebrate.rAfter)}</strong>
          </p>
        )}
      </div>

      <div className="px-5 pb-5 space-y-4">
        {quote && (
          <div className="flex items-start gap-3">
            <Portrait who={quote.who} mood={quote.mood} look={quote.look} className="w-12 h-12" />
            <p className="flex-1 rounded-2xl rounded-tl-sm bg-zinc-950/70 border border-white/5 px-3 py-2 text-sm text-zinc-200">
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-amber-400">{quote.name ?? SPEAKER_NAME[quote.who] ?? speakerName}</span>
              « {quote.text} »
            </p>
          </div>
        )}

        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="shrink-0 pt-0.5">
              <Target className="w-4 h-4 text-amber-400" aria-label="Objectif" />
            </dt>
            <dd className="text-zinc-100">{level.objective}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0 pt-0.5">
              <Shield className="w-4 h-4 text-zinc-400" aria-label="Adversaire" />
            </dt>
            <dd className="text-zinc-300">
              {level.kind === "game" ? (
                <>
                  <strong className="text-white">{level.opponentName}</strong> joue à <strong className="text-white tabular-nums">{fmt(e)}</strong> en {MODE_LABEL[mode]}
                </>
              ) : (
                <>
                  {level.kind === "series" ? `${level.slots.length} problèmes` : "Un problème"} autour de <strong className="text-white tabular-nums">{fmt(e)}</strong> en {MODE_LABEL[mode]}
                </>
              )}
            </dd>
          </div>
        </dl>

        {level.kind === "game" && level.rule && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-400">Règle du boss · {level.rule.name}</p>
            <p className="mt-1 text-sm text-zinc-100">{mode === "maitre" ? level.rule.maitre : level.rule.text}</p>
          </div>
        )}

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Difficulté</p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Difficulté">
            {MODES.map((m) => {
              const open = isModeUnlocked(progress, level.id, m);
              const r = modeResult(progress, level.id, m);
              const why = m === "difficile" ? "Gagne 1 étoile en Normal pour l'ouvrir" : m === "maitre" ? "Gagne 1 étoile en Difficile pour l'ouvrir" : "Termine le niveau précédent";
              return (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={mode === m}
                  disabled={!open}
                  title={open ? MODE_LABEL[m] : why}
                  onClick={() => onMode(m)}
                  className={`rounded-xl border px-2 py-2 text-sm font-semibold flex flex-col items-center gap-1 transition ${
                    mode === m ? "bg-zinc-800 text-white" : "bg-zinc-950/60 text-zinc-300 hover:bg-zinc-800"
                  } disabled:opacity-45 disabled:cursor-not-allowed`}
                  style={{ borderColor: mode === m ? STAR_FILL[m] : "rgba(255,255,255,0.08)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    {!open && <Lock className="w-3.5 h-3.5" />}
                    {MODE_LABEL[m]}
                  </span>
                  <span className="inline-flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <StarSlot key={i} mode={r?.stars[i] ? m : null} className="w-3 h-3" />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-zinc-400">{modeRules(level, mode)}</p>
        </div>

        <ul className="space-y-1.5 text-sm">
          {[
            ["Réussir le niveau", 0],
            [secondStarText(level, mode), 1],
            [level.bonusText, 2],
          ].map(([text, i]) => (
            <li key={i as number} className="flex items-center gap-2">
              <StarSlot mode={best?.stars[i as number] ? mode : null} className="w-4 h-4" />
              <span className="text-zinc-500 tabular-nums w-9 shrink-0 text-xs">{"★".repeat((i as number) + 1)}</span>
              <span className={best?.stars[i as number] ? "text-zinc-100" : "text-zinc-400"}>{text as string}</span>
            </li>
          ))}
        </ul>

        {best && (best.bestE || best.bestMoves || best.bestTime) ? (
          <p className="text-xs text-zinc-400 border-t border-white/5 pt-3">
            Meilleur en {MODE_LABEL[mode]} :{" "}
            {best.bestE ? (
              <>
                réussi à <strong className="text-zinc-200 tabular-nums">{fmt(best.bestE)}</strong>
              </>
            ) : null}
            {best.bestMoves && level.kind === "game" ? <> · en {best.bestMoves} coups</> : null}
            {best.bestTime !== undefined && level.kind !== "game" ? <> · en {best.bestTime} s</> : null}
          </p>
        ) : null}

        <button
          type="button"
          disabled={!unlocked || !modeOpen}
          onClick={onPlay}
          className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold py-3 flex items-center justify-center gap-2 text-base"
        >
          {unlocked ? <Play className="w-5 h-5 fill-current" /> : <Lock className="w-5 h-5" />}
          {unlocked ? (best?.stars.some(Boolean) ? "Rejouer" : "Jouer") : "Termine le niveau précédent"}
        </button>
      </div>
    </div>
  );
}
