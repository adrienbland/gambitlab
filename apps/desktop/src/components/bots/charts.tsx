import { useRef, useState } from "react";

/** Win, draw, loss in the colours of the pieces: ivory, grey, ink */
export const SCORE_COLORS = { win: "#F2EDE3", draw: "#8E8A84", loss: "#3A3A40" };

export function ScoreBar({ wins, draws, losses, tall = false }: { wins: number; draws: number; losses: number; tall?: boolean }) {
  const n = wins + draws + losses;
  const told = `${wins} victoire${wins > 1 ? "s" : ""}, ${draws} nulle${draws > 1 ? "s" : ""}, ${losses} défaite${losses > 1 ? "s" : ""}`;
  return (
    <span role="img" aria-label={told} title={told} className={`flex gap-[2px] w-full rounded overflow-hidden ${tall ? "h-4" : "h-2"} ${n ? "" : "bg-white/5"}`}>
      {([["win", wins], ["draw", draws], ["loss", losses]] as const).map(([k, v]) => v > 0 && <span key={k} style={{ flexGrow: v, background: SCORE_COLORS[k] }} />)}
    </span>
  );
}
export const ScoreLegend = () => (
  <span className="flex gap-3 text-xs text-zinc-400">
    {([["win", "Gagnées"], ["draw", "Nulles"], ["loss", "Perdues"]] as const).map(([k, label]) => (
      <span key={k} className="flex items-center gap-1.5">
        <i className="w-2.5 h-2.5 rounded-sm border border-white/15" style={{ background: SCORE_COLORS[k] }} /> {label}
      </span>
    ))}
  </span>
);

export interface CurvePoint {
  value: number;
  /** Under the point, on the axis */
  tick: string;
  /** In the tooltip, under the value */
  note?: string;
}
/** One series over time: a line, a point per step, the value read by pointing at it */
export function Curve({ title, points, format, color, picked, onPick, wide }: { title: string; points: CurvePoint[]; format: (v: number) => string; color: string; picked?: number; onPick?: (i: number) => void; /** Alone on its row: more room, same size of text */ wide?: boolean }) {
  const box = useRef<SVGSVGElement | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const W = wide ? 900 : 520;
  const H = wide ? 180 : 150;
  const L = 58;
  const R = 14;
  const values = points.map((p) => p.value);
  const spread = Math.max(...values) - Math.min(...values) || Math.abs(values[0] ?? 1) * 0.1 || 1;
  const lo = Math.min(...values) - spread * 0.2;
  const hi = Math.max(...values) + spread * 0.2;
  const x = (i: number) => (points.length === 1 ? (L + W - R) / 2 : L + (i / (points.length - 1)) * (W - L - R));
  const y = (v: number) => 12 + (1 - (v - lo) / (hi - lo)) * (H - 36);
  const nearest = (e: React.PointerEvent | React.MouseEvent) => {
    const r = box.current!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    return points.reduce((best, _, i) => (Math.abs(x(i) - px) < Math.abs(x(best) - px) ? i : best), 0);
  };
  const on = over ?? picked ?? null;
  const ticks = points.length > 9 ? Math.ceil(points.length / 8) : 1;
  return (
    <figure className="space-y-1.5 min-w-0">
      <figcaption className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-zinc-300">{title}</span>
        <span className="tabular-nums text-white font-semibold">
          {format(points[on ?? points.length - 1]!.value)}
          {on !== null && points[on]?.note && <span className="font-normal text-zinc-400"> {points[on]!.note}</span>}
        </span>
      </figcaption>
      <svg
        ref={box}
        viewBox={`0 0 ${W} ${H}`}
        className={`w-full ${onPick ? "cursor-pointer" : ""}`}
        role="img"
        aria-label={`${title} : ${points.map((p) => `${p.tick} ${format(p.value)}`).join(", ")}`}
        onPointerMove={(e) => setOver(nearest(e))}
        onPointerLeave={() => setOver(null)}
        onClick={(e) => onPick?.(nearest(e))}
      >
        {[lo + (hi - lo) * 0.15, (lo + hi) / 2, hi - (hi - lo) * 0.15].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#F2EDE3" strokeOpacity=".07" />
            <text x={L - 8} y={y(v)} textAnchor="end" dominantBaseline="middle" className="text-[16px] sm:text-[11px]" fill="#8E8A84">{format(v)}</text>
          </g>
        ))}
        {on !== null && <line x1={x(on)} x2={x(on)} y1={8} y2={H - 22} stroke="#F2EDE3" strokeOpacity=".25" />}
        <path d={points.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.value)}`).join(" ")} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(p.value)} r={on === i ? 6.5 : 4.5} fill={color} stroke="#17171A" strokeWidth="2.5" />
            {(i % ticks === 0 || i === points.length - 1) && <text x={x(i)} y={H - 5} textAnchor="middle" className="text-[16px] sm:text-[11px]" fill="#8E8A84">{p.tick}</text>}
          </g>
        ))}
      </svg>
    </figure>
  );
}

/** Before and after on one line: a hollow dot, a full one, the way between them */
export function BeforeAfter({ label, hint, before, after, max, format, color }: { label: string; hint?: string; before: number; after: number; max: number; format: (v: number) => string; color: string }) {
  const at = (v: number) => `${Math.max(1, Math.min(99, (v / max) * 100))}%`;
  const [a, b] = [Math.min(before, after), Math.max(before, after)];
  return (
    <div className="space-y-1.5" title={hint}>
      <p className="flex justify-between gap-3 text-sm">
        <span className="text-zinc-300">{label}</span>
        <span className="tabular-nums text-zinc-400 whitespace-nowrap">
          {format(before)} <span className="text-zinc-500">puis</span> <b className="text-white">{format(after)}</b>
        </span>
      </p>
      <div className="relative h-4" aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        <span className="absolute top-1/2 h-1 -translate-y-1/2 rounded" style={{ left: at(a), width: `calc(${at(b)} - ${at(a)})`, background: color, opacity: 0.5 }} />
        <span className="absolute top-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-zinc-400 bg-zinc-900" style={{ left: at(before) }} />
        <span className="absolute top-1/2 w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: at(after), background: color }} />
      </div>
    </div>
  );
}
