import { Sparkles } from "lucide-react";
import { BOT_PLAYSTYLE_CATALOG, type BotPlaystyle } from "@gambitlab/protocol";
import { BotPortrait } from "./BotPortrait";
import { botOfTheDay, PERSONAS, personaOf, suggestedBots, TIER_LABEL, tierOf } from "./personas";

/**
 * Picking a bot: the chosen resident (portrait in the outfit of its Elo, name, one line), the
 * seven residents to pick from, and the suggested bots (weaker, even, stronger, bot of the day).
 */
export function BotPicker({
  playstyle,
  elo,
  level,
  onPick,
  human,
  onHuman,
}: {
  /** Human-like bot (Maia): null when the server does not have it */
  human?: boolean | null;
  onHuman?: (on: boolean) => void;
  playstyle: BotPlaystyle;
  elo: number;
  /** The player's level, for the suggestions */
  level: number;
  onPick: (patch: { botPlaystyle?: BotPlaystyle; botElo?: number }) => void;
}) {
  const p = personaOf(playstyle);
  const day = botOfTheDay(level);
  const suggestions = [...suggestedBots(level), { ...day, why: "Bot du jour" }];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 rounded-2xl bg-zinc-950/60 border border-white/10 p-3">
        <BotPortrait playstyle={playstyle} elo={elo} mood="happy" className="w-20 h-20" />
        <div className="min-w-0">
          <p className="font-display text-xl text-white leading-tight">
            {p.name} <span className="text-zinc-400 font-sans text-sm">{p.role}</span>
          </p>
          <p className="text-xs text-zinc-400">
            {BOT_PLAYSTYLE_CATALOG[playstyle].label} · {TIER_LABEL[tierOf(elo)]} · {elo.toLocaleString("fr-FR")} Elo
          </p>
          <p className="text-sm text-zinc-200 mt-1">« {p.hello} »</p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5" role="radiogroup" aria-label="Personnage">
        {(Object.keys(PERSONAS) as BotPlaystyle[]).map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={s === playstyle}
            title={`${PERSONAS[s].name} : ${BOT_PLAYSTYLE_CATALOG[s].label}`}
            onClick={() => onPick({ botPlaystyle: s })}
            className={`rounded-full p-0.5 transition ${s === playstyle ? "ring-2 ring-amber-500" : "opacity-60 hover:opacity-100"}`}
          >
            <BotPortrait playstyle={s} elo={elo} className="w-full aspect-square" />
          </button>
        ))}
      </div>

      {human !== null && human !== undefined && onHuman && (
        <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 cursor-pointer">
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-zinc-100">Bot humain (Maia)</span>
            <span className="block text-xs text-zinc-400">
              {elo >= 1050 && elo <= 1950
                ? "Joue comme un vrai joueur de ce niveau : mêmes réflexes, mêmes erreurs. Un réseau de neurones entraîné sur des millions de parties humaines."
                : "Possible de 1 100 à 1 900 Elo seulement : ici, c'est le bot habituel qui joue."}
            </span>
          </span>
          <input type="checkbox" role="switch" checked={human} onChange={(e) => onHuman(e.target.checked)} className="switch ml-auto" />
        </label>
      )}

      <div className="space-y-1.5">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500">Conseillés pour toi</p>
        <div className="grid grid-cols-2 gap-2">
          {suggestions.map((s) => {
            const on = s.playstyle === playstyle && s.elo === elo;
            return (
              <button
                key={s.why}
                type="button"
                onClick={() => onPick({ botPlaystyle: s.playstyle, botElo: s.elo })}
                className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 text-left transition ${
                  on ? "border-amber-500 bg-amber-500/10" : "border-white/10 hover:border-white/25 bg-white/[0.02]"
                }`}
              >
                <BotPortrait playstyle={s.playstyle} elo={s.elo} className="w-8 h-8" />
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-zinc-500">
                    {s.why === "Bot du jour" && <Sparkles className="w-3 h-3 text-amber-400" />}
                    {s.why}
                  </span>
                  <span className="block text-xs font-semibold text-zinc-100 truncate">
                    {PERSONAS[s.playstyle].name}, {s.elo.toLocaleString("fr-FR")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
