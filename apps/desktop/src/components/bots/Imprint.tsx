import { useState } from "react";
import { BOT_TRAITS, TRAIT_MAX, type BotBrain, type BotLook, type BotTrait } from "@gambitlab/protocol";
import type { Mood } from "../story/chapter1";
import { BotFace, colorOf } from "./BotFace";
import { feeling, TRAITS } from "./traits";

/**
 * The imprint of a bot: its character as a flower around its face. One petal per trait, outwards
 * for what it likes, inwards for what it avoids. No two bots have the same, and it moves with the
 * sliders and with every lesson (`before`: the outline of what it was).
 */
const BASE = 118;
const OUT = 62;
const IN = 26;
const STEP = 360 / BOT_TRAITS.length;
const GAP = 3.2;

const at = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`;
};
/** Square root: a taste learned from games is slight, and still has to show */
const size = (v: number) => Math.sqrt(Math.min(1, Math.abs(v) / TRAIT_MAX));
const reach = (v: number) => (v >= 0 ? BASE + size(v) * OUT : BASE - size(v) * IN);
/** A petal from the ring to `r`, its outer corners rounded */
function petal(i: number, r: number): string {
  const a = i * STEP - STEP / 2 + GAP;
  const b = i * STEP + STEP / 2 - GAP;
  const k = Math.min(7, Math.abs(r - BASE) / 2);
  const s = Math.sign(r - BASE);
  const turn = (k / r) * (180 / Math.PI);
  return `M${at(BASE, a)} L${at(r - s * k, a)} Q${at(r, a)} ${at(r, a + turn)} A${r} ${r} 0 0 1 ${at(r, b - turn)} Q${at(r, b)} ${at(r - s * k, b)} L${at(BASE, b)} A${BASE} ${BASE} 0 0 0 ${at(BASE, a)} Z`;
}

export function Imprint({
  look,
  brain,
  before,
  mood,
  labels = false,
  className = "w-full",
  picked,
  onPick,
}: {
  look: BotLook;
  brain: BotBrain;
  before?: BotBrain | null;
  mood?: Mood;
  /** Names of the traits around the wheel */
  labels?: boolean;
  className?: string;
  picked?: BotTrait | null;
  onPick?: (t: BotTrait) => void;
}) {
  const [over, setOver] = useState<BotTrait | null>(null);
  const c = colorOf(look.color);
  const on = over ?? picked ?? null;
  const live = labels || !!onPick;
  const told = BOT_TRAITS.filter((t) => Math.abs(brain.traits[t] ?? 0) >= 0.3).map((t) => `${TRAITS[t].name} : ${feeling(brain.traits[t]!)}`);
  return (
    <div className={`relative aspect-square ${className}`} role="img" aria-label={`Caractère. ${told.join(", ") || "Neutre"}`}>
      <svg viewBox={labels ? "-22 -6 444 412" : "14 14 372 372"} className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <circle cx="200" cy="200" r={BASE + OUT} fill="none" stroke="#F2EDE3" strokeOpacity=".07" />
        <circle cx="200" cy="200" r={BASE + OUT / 2} fill="none" stroke="#F2EDE3" strokeOpacity=".05" />
        <circle cx="200" cy="200" r={BASE} fill="none" stroke="#F2EDE3" strokeOpacity=".22" />
        {BOT_TRAITS.map((t, i) => {
          const v = brain.traits[t] ?? 0;
          const was = before?.traits[t] ?? 0;
          const dim = on && on !== t;
          return (
            <g
              key={t}
              onPointerEnter={live ? () => setOver(t) : undefined}
              onPointerLeave={live ? () => setOver(null) : undefined}
              onClick={onPick ? () => onPick(t) : undefined}
              className={onPick ? "cursor-pointer" : undefined}
            >
              {live && <path d={`M${at(BASE - IN, i * STEP - STEP / 2)} L${at(BASE + OUT + 34, i * STEP - STEP / 2)} L${at(BASE + OUT + 34, i * STEP + STEP / 2)} L${at(BASE - IN, i * STEP + STEP / 2)} Z`} fill="transparent" />}
              {Math.abs(v) >= 0.05 ? (
                <path d={petal(i, reach(v))} fill={v > 0 ? c.accent : "#5C5A58"} opacity={dim ? 0.35 : v > 0 ? 0.45 + 0.55 * size(v) : 0.95} />
              ) : (
                <circle cx={at(BASE, i * STEP).split(" ")[0]} cy={at(BASE, i * STEP).split(" ")[1]} r="3" fill="#8E8A84" opacity={dim ? 0.35 : 1} />
              )}
              {before && Math.abs(was - v) >= 0.1 && Math.abs(was) >= 0.05 && <path d={petal(i, reach(was))} fill="none" stroke="#F2EDE3" strokeWidth="2" strokeDasharray="4 4" opacity=".75" />}
            </g>
          );
        })}
        {labels &&
          BOT_TRAITS.map((t, i) => {
            const [x, y] = at(BASE + OUT + 13, i * STEP).split(" ").map(Number) as [number, number];
            const words = TRAITS[t].name.split(/ (?=du|des)/);
            return (
              <text key={t} x={x} y={y - (words.length - 1) * 6} textAnchor={Math.abs(x - 200) < 24 ? "middle" : x > 200 ? "start" : "end"} dominantBaseline="middle" className="text-[15px] sm:text-[13px]" fontWeight={on === t ? 700 : 500} fill={on === t ? "#F2EDE3" : "#B5B0A8"} pointerEvents="none">
                {words.map((w, k) => <tspan key={w} x={x} dy={k ? 14 : 0}>{w}</tspan>)}
              </text>
            );
          })}
      </svg>
      <BotFace look={look} mood={mood} className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${labels ? "w-[38%]" : "w-[46%]"}`} />
      {labels && on && (
        <p className="absolute inset-x-0 -bottom-1 text-center text-sm text-zinc-200 pointer-events-none">
          {TRAITS[on].name} : <b>{feeling(brain.traits[on] ?? 0)}</b>
        </p>
      )}
    </div>
  );
}
