import { useState } from "react";

/**
 * Small charts drawn in SVG, without a library: lines over days (with a hover readout), and
 * horizontal bars for shares. Colours are passed in, text stays in the page's own greys.
 */

export interface Line {
  label: string;
  color: string;
  values: number[];
}

const shortDay = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

export function LineChart({ days, lines, height = 180 }: { days: string[]; lines: Line[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = height;
  const pad = { l: 30, r: 8, t: 10, b: 22 };
  const max = Math.max(1, ...lines.flatMap((l) => l.values));
  const nice = max <= 5 ? max : Math.ceil(max / 5) * 5;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, days.length - 1);
  const y = (v: number) => pad.t + (1 - v / nice) * (H - pad.t - pad.b);
  const ticks = [0, nice / 2, nice].map((v) => Math.round(v));
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label={lines.map((l) => `${l.label} : ${l.values.reduce((a, b) => a + b, 0)} au total`).join(", ")}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          setHover(Math.max(0, Math.min(days.length - 1, Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (days.length - 1)))));
        }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.07)" />
            <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#71717a">
              {t}
            </text>
          </g>
        ))}
        {[0, Math.floor((days.length - 1) / 2), days.length - 1].map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === days.length - 1 ? "end" : "middle"} fontSize="10" fill="#71717a">
            {days[i] ? shortDay(days[i]!) : ""}
          </text>
        ))}
        {lines.map((l) => (
          <polyline key={l.label} fill="none" stroke={l.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" points={l.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
        ))}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="rgba(255,255,255,0.25)" />
            {lines.map((l) => (
              <circle key={l.label} cx={x(hover)} cy={y(l.values[hover] ?? 0)} r="3.5" fill={l.color} stroke="#09090b" strokeWidth="1.5" />
            ))}
          </g>
        )}
      </svg>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 mt-1">
        {lines.map((l) => (
          <span key={l.label} className="flex items-center gap-1.5">
            <i className="inline-block w-3 h-0.5 rounded" style={{ background: l.color }} />
            {l.label}
            {hover !== null && <b className="text-zinc-100 font-semibold tabular-nums">{l.values[hover] ?? 0}</b>}
          </span>
        ))}
        {hover !== null && <span className="ml-auto text-zinc-500">{days[hover] ? shortDay(days[hover]!) : ""}</span>}
      </div>
    </div>
  );
}

/** Shares as horizontal bars, biggest first */
export function Bars({ items, color = "#d7263d", empty = "Rien pour l'instant." }: { items: [string, number][]; color?: string; empty?: string }) {
  if (!items.length) return <p className="text-sm text-zinc-500">{empty}</p>;
  const max = Math.max(1, ...items.map(([, n]) => n));
  return (
    <ul className="space-y-1.5">
      {items.map(([label, n]) => (
        <li key={label} className="grid grid-cols-[minmax(0,8rem)_1fr_auto] items-center gap-2 text-sm">
          <span className="truncate text-zinc-300">{label}</span>
          <span className="h-2 rounded-full bg-white/5 overflow-hidden">
            <span className="block h-full rounded-full" style={{ width: `${(n / max) * 100}%`, background: color }} />
          </span>
          <span className="tabular-nums text-zinc-400 text-xs">{n}</span>
        </li>
      ))}
    </ul>
  );
}

/** One square per day (last 13 weeks), filled on the days the player was active */
export function ActivityGrid({ days }: { days: string[] }) {
  const set = new Set(days);
  const today = new Date();
  const cells = Array.from({ length: 91 }, (_, i) => {
    const d = new Date(today.getTime() - (90 - i) * 86_400_000).toISOString().slice(0, 10);
    return { d, on: set.has(d) };
  });
  return (
    <div>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max" role="img" aria-label={`${days.length} jour(s) actif(s) sur 90`}>
        {cells.map((c) => (
          <i key={c.d} title={`${shortDay(c.d)}${c.on ? " · actif" : ""}`} className={`block w-2.5 h-2.5 rounded-[2px] ${c.on ? "bg-red-500" : "bg-white/[0.06]"}`} />
        ))}
      </div>
      <p className="text-xs text-zinc-500 mt-1.5">{days.length} jour(s) actif(s) sur les 90 derniers (compté depuis la mise en place du hub)</p>
    </div>
  );
}
