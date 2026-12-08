/**
 * World backdrops of chapter 1 (one illustrated SVG per world, colours from the world notes) and
 * the level node layouts of each map. The same backdrop, blurred and darkened, sits behind the
 * games of the world; its lights (flames, moon, windows) can be drawn alone on top, kept sharp.
 */
import { createContext, useContext, useId, type ReactNode } from "react";

/** Gradient ids are unique per backdrop (several backdrops can be on screen, some hidden) */
const HaloCtx = createContext<(name: string) => string>((n) => `url(#st-${n})`);
const useHalo = () => useContext(HaloCtx);

/** 8 node positions in % of the map (x, y), level 1 first, boss last */
type Layout = Array<[number, number]>;

const WIDE: Record<number, Layout> = {
  1: [[9, 82], [23, 68], [14, 48], [30, 36], [44, 56], [62, 72], [80, 56], [53, 33]],
  2: [[8, 86], [22, 74], [37, 82], [50, 67], [36, 50], [52, 42], [66, 52], [80, 33]],
  3: [[8, 80], [21, 64], [35, 77], [49, 66], [62, 80], [78, 72], [88, 52], [66, 42]],
  4: [[8, 84], [22, 74], [12, 60], [28, 50], [72, 50], [88, 62], [76, 76], [50, 80]],
  5: [[10, 88], [17, 68], [32, 54], [43, 38], [57, 38], [68, 54], [83, 68], [50, 82]],
};
const TALL: Layout = [[28, 91], [68, 84], [78, 71], [42, 66], [22, 53], [58, 47], [78, 34], [50, 22]];

export function mapLayout(world: number, tall: boolean): Layout {
  if (!tall) return WIDE[world] ?? WIDE[1]!;
  // Mirror every other world so the maps do not all look alike on phones
  return world % 2 === 0 ? TALL.map(([x, y]) => [100 - x, y] as [number, number]) : TALL;
}

/** Smooth path (Catmull-Rom to Bézier) through points, in the map's 0-100 space */
export function smoothPath(points: Array<[number, number]>): string {
  if (points.length < 2) return "";
  let d = `M${points[0]![0]} ${points[0]![1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]!.toFixed(2)} ${c1[1]!.toFixed(2)} ${c2[0]!.toFixed(2)} ${c2[1]!.toFixed(2)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/* ------------------------------------------------------------------------------------------ */

const Halo = ({ id, color }: { id: string; color: string }) => (
  <radialGradient id={id}>
    <stop offset="0" stopColor={color} stopOpacity="0.55" />
    <stop offset="0.4" stopColor={color} stopOpacity="0.18" />
    <stop offset="1" stopColor={color} stopOpacity="0" />
  </radialGradient>
);

function Candle({ x, y, h = 46, k }: { x: number; y: number; h?: number; k: number }) {
  const u = useHalo();
  return (
    <g>
      <circle cx={x} cy={y - h - 8} r="90" fill={u("flame")} className="story-glow" style={{ animationDelay: `${k * 0.7}s` }} />
      <rect x={x - 7} y={y - h} width="14" height={h} rx="2" fill="#E8DCC0" />
      <path d={`M${x - 7} ${y - h + 4} q4 8 0 14`} stroke="#C9B890" strokeWidth="2" fill="none" />
      <ellipse cx={x} cy={y} rx="16" ry="5" fill="#3A2A1C" />
      <path
        d={`M${x} ${y - h - 24} Q${x + 8} ${y - h - 10} ${x} ${y - h - 2} Q${x - 8} ${y - h - 10} ${x} ${y - h - 24} Z`}
        fill="#F7C25A"
        className="story-flame"
        style={{ animationDelay: `${k * 0.37}s` }}
      />
    </g>
  );
}

function Barrel({ x, y, s = 1, side }: { x: number; y: number; s?: number; side?: boolean }) {
  if (side)
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-60" y="-42" width="120" height="84" rx="30" fill="#4A2E1A" />
        <path d="M-30 -42 v84 M30 -42 v84" stroke="#2A1A0E" strokeWidth="7" />
        <ellipse cx="60" cy="0" rx="20" ry="42" fill="#5A3A22" stroke="#2A1A0E" strokeWidth="6" />
        <circle cx="60" cy="0" r="5" fill="#2A1A0E" />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 -55 Q-52 0 -40 55 L40 55 Q52 0 40 -55 Z" fill="#4A2E1A" />
      <path d="M-46 -30 H46 M-46 30 H46" stroke="#2A1A0E" strokeWidth="7" />
      <ellipse cx="0" cy="-55" rx="40" ry="9" fill="#5A3A22" stroke="#2A1A0E" strokeWidth="5" />
    </g>
  );
}

function Cave({ lights }: { lights?: boolean }) {
  const candles = [
    <Candle key="c1" x={210} y={300} k={0} />,
    <Candle key="c2" x={735} y={260} h={56} k={1} />,
    <Candle key="c3" x={905} y={420} h={38} k={2} />,
  ];
  if (lights) return <g>{candles}</g>;
  return (
    <g>
      {/* Four stone vaults */}
      {[0, 1, 2, 3].map((i) => {
        const x = -40 + i * 270;
        return (
          <g key={i}>
            <path d={`M${x} 625 V250 Q${x + 140} 30 ${x + 280} 250 V625`} fill="#120C08" stroke="#3A2A1C" strokeWidth="8" />
            <path d={`M${x + 24} 625 V262 Q${x + 140} 76 ${x + 256} 262 V625`} fill="none" stroke="#2A1E14" strokeWidth="3" strokeDasharray="18 14" />
          </g>
        );
      })}
      {/* Iron grid at the back */}
      <g transform="translate(500 0)">
        <path d="M-90 380 V210 Q0 130 90 210 V380 Z" fill="#070504" stroke="#3A2A1C" strokeWidth="6" />
        {[-60, -30, 0, 30, 60].map((x) => (
          <line key={x} x1={x} y1={380} x2={x} y2={x === 0 ? 162 : 180 + Math.abs(x) * 0.5} stroke="#4A4E52" strokeWidth="5" />
        ))}
        <path d="M-90 250 H90 M-90 320 H90" stroke="#4A4E52" strokeWidth="4" />
      </g>
      {/* Floor */}
      <path d="M0 470 Q500 430 1000 470 V625 H0 Z" fill="#0D0907" />
      {/* Barrels, two rows in front */}
      <Barrel x={70} y={470} s={0.9} />
      <Barrel x={160} y={480} s={0.9} />
      <Barrel x={300} y={560} s={1.05} side />
      <Barrel x={860} y={470} s={0.95} />
      <Barrel x={950} y={480} s={0.95} />
      <Barrel x={680} y={570} s={1.1} side />
      <Barrel x={60} y={600} s={1.2} />
      <Barrel x={950} y={610} s={1.25} />
      {candles}
    </g>
  );
}

const STARS: Array<[number, number, number]> = Array.from({ length: 46 }, (_, i) => [((i * 389) % 997) + 2, ((i * 151) % 260) + 8, (i % 3) + 1]);

function Vineyard({ lights }: { lights?: boolean }) {
  const u = useHalo();
  const moon = (
    <g>
      <circle cx="790" cy="120" r="200" fill={u("red")} />
      <circle cx="790" cy="120" r="54" fill="#D7263D" />
      <circle cx="772" cy="106" r="10" fill="#B01E32" opacity="0.6" />
      <circle cx="806" cy="138" r="6" fill="#B01E32" opacity="0.6" />
    </g>
  );
  const windows = (
    <g fill="#D7263D">
      <rect x="742" y="228" width="7" height="12" />
      <rect x="778" y="214" width="7" height="12" />
      <rect x="812" y="236" width="7" height="12" />
    </g>
  );
  if (lights)
    return (
      <g>
        {moon}
        {windows}
      </g>
    );
  return (
    <g>
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * 0.9} fill="#F2EDE3" opacity={0.25 + (i % 4) * 0.12} />
      ))}
      {moon}
      {/* Castle far away */}
      <path d="M700 270 V214 h14 v-14 h10 v14 h18 V176 l14 -22 l14 22 v28 h16 v-40 l16 -26 l16 26 v40 h16 v-14 h10 v14 h14 V270 Z" fill="#0E080C" />
      {windows}
      {/* Hills */}
      <path d="M0 300 Q200 230 420 280 Q640 320 820 262 Q920 236 1000 258 V625 H0 Z" fill="#17121A" />
      <path d="M0 380 Q260 320 520 360 Q760 396 1000 340 V625 H0 Z" fill="#130E15" />
      {/* Vine rows, converging towards the castle */}
      {[-6, -3, 0, 3, 6, 9, 12].map((k) => (
        <path key={k} d={`M${500 + k * 30} 360 L${500 + k * 160} 640`} stroke="#3A1A22" strokeWidth="7" strokeDasharray="3 14" strokeLinecap="round" opacity="0.55" />
      ))}
      {/* Scarecrow */}
      <g transform="translate(170 360)" fill="#0A0709">
        <rect x="-4" y="-70" width="8" height="120" />
        <rect x="-52" y="-52" width="104" height="7" />
        <path d="M-30 -48 L30 -48 L22 10 L-22 10 Z" />
        <circle cx="0" cy="-80" r="16" />
        <path d="M-26 -88 H26 L12 -104 H-12 Z" />
      </g>
      {/* Mist */}
      <ellipse cx="260" cy="590" rx="380" ry="40" fill="#F2EDE3" opacity="0.05" />
      <ellipse cx="760" cy="560" rx="360" ry="34" fill="#F2EDE3" opacity="0.06" />
    </g>
  );
}

function House({ x, w, h, roof, win }: { x: number; w: number; h: number; roof: number; win: Array<[number, number]> }) {
  const base = 440;
  return (
    <g>
      <path d={`M${x} ${base} V${base - h} L${x + w / 2} ${base - h - roof} L${x + w} ${base - h} V${base} Z`} fill="#0A0D16" />
      {win.map(([dx, dy], i) => (
        <rect key={i} x={x + dx} y={base - h + dy} width="14" height="18" rx="2" fill="#E8A040" className="story-window" style={{ animationDelay: `${(x + i * 37) % 5}s` }} />
      ))}
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  const u = useHalo();
  return (
    <g>
      <circle cx={x} cy={y} r="70" fill={u("amber")} className="story-glow" />
      <rect x={x - 3} y={y} width="6" height={520 - y} fill="#06080E" />
      <path d={`M${x - 11} ${y - 6} h22 l-4 22 h-14 Z`} fill="#E8A040" />
      <path d={`M${x - 13} ${y - 8} h26 l-13 -10 Z`} fill="#06080E" />
    </g>
  );
}

function Village({ lights }: { lights?: boolean }) {
  const u = useHalo();
  const lanterns = (
    <g>
      <Lantern x={300} y={400} />
      <Lantern x={720} y={392} />
    </g>
  );
  if (lights) return lanterns;
  return (
    <g>
      {STARS.slice(0, 30).map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y * 0.8} r={r * 0.7} fill="#F2EDE3" opacity={0.2 + (i % 3) * 0.1} />
      ))}
      <circle cx="170" cy="96" r="70" fill={u("pale")} />
      <circle cx="170" cy="96" r="26" fill="#E6E2D8" />
      <House x={-20} w={150} h={150} roof={90} win={[[30, 40], [90, 40], [60, 100]]} />
      <House x={120} w={120} h={110} roof={80} win={[[24, 30], [80, 64]]} />
      <House x={232} w={140} h={170} roof={100} win={[[30, 36], [96, 36], [62, 104]]} />
      {/* Town hall with its clock (Odilon's) */}
      <g>
        <path d="M560 440 V250 L660 170 L760 250 V440 Z" fill="#0A0D16" />
        <rect x="640" y="140" width="40" height="60" fill="#0A0D16" />
        <path d="M632 142 L660 104 L688 142 Z" fill="#0A0D16" />
        <circle cx="660" cy="230" r="20" fill="#C9B890" opacity="0.85" />
        <path d="M660 230 v-12 M660 230 h9" stroke="#0A0D16" strokeWidth="3" />
        {[[586, 290], [636, 290], [690, 290], [736, 290], [586, 360], [736, 360]].map(([x, y], i) => (
          <rect key={i} x={x! - 4} y={y} width="16" height="24" rx="2" fill="#E8A040" className="story-window" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}
        <path d="M640 440 V390 Q660 370 680 390 V440 Z" fill="#E8A040" opacity="0.6" />
      </g>
      <House x={372} w={110} h={130} roof={70} win={[[20, 34], [70, 70]]} />
      <House x={470} w={100} h={100} roof={64} win={[[40, 40]]} />
      <House x={770} w={130} h={140} roof={86} win={[[24, 30], [86, 30], [56, 90]]} />
      <House x={890} w={140} h={180} roof={110} win={[[30, 40], [90, 100]]} />
      {/* Paved square */}
      <path d="M0 440 H1000 V625 H0 Z" fill="#11141C" />
      {[470, 510, 560, 620].map((y) => (
        <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#1B2030" strokeWidth="2" strokeDasharray="22 10" />
      ))}
      {/* Fountain */}
      <g transform="translate(500 560)">
        <ellipse cx="0" cy="0" rx="110" ry="26" fill="#1B2030" />
        <ellipse cx="0" cy="-6" rx="96" ry="18" fill="#22314F" />
        <rect x="-10" y="-70" width="20" height="64" fill="#1B2030" />
        <ellipse cx="0" cy="-70" rx="40" ry="9" fill="#1B2030" />
        <path d="M0 -76 Q-20 -110 -34 -70 M0 -76 Q20 -110 34 -70" stroke="#8FB0D0" strokeOpacity="0.5" strokeWidth="3" fill="none" />
      </g>
      {lanterns}
    </g>
  );
}

function Crow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path d={`M${x - 16 * s} ${y} Q${x - 8 * s} ${y - 8 * s} ${x} ${y} Q${x + 8 * s} ${y - 8 * s} ${x + 16 * s} ${y}`} stroke="#07060A" strokeWidth={3 * s} fill="none" className="story-crow" />;
}

function TiltedCross({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="#0C0A10">
      <rect x="-5" y="-60" width="10" height="70" />
      <rect x="-22" y="-44" width="44" height="9" />
    </g>
  );
}

function Chapel({ lights }: { lights?: boolean }) {
  const u = useHalo();
  const glass = (
    <g>
      <circle cx="500" cy="300" r="170" fill={u("red")} className="story-glow" />
      <circle cx="500" cy="300" r="40" fill="#D7263D" />
      <g stroke="#3A0E16" strokeWidth="3">
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1="500" y1="260" x2="500" y2="340" transform={`rotate(${a} 500 300)`} />
        ))}
        <circle cx="500" cy="300" r="14" fill="none" />
      </g>
      <path d="M418 420 V370 Q430 344 442 370 V420 Z M558 420 V370 Q570 344 582 370 V420 Z" fill="#B01E32" />
    </g>
  );
  if (lights) return glass;
  return (
    <g>
      <Crow x={210} y={110} />
      <Crow x={260} y={140} s={0.7} />
      <Crow x={820} y={90} s={0.9} />
      {/* Chapel and bell tower */}
      <path d="M380 500 V280 L500 190 L620 280 V500 Z" fill="#0C0A10" />
      <path d="M470 196 V96 h60 V196 Z" fill="#0C0A10" />
      <path d="M462 100 L500 40 L538 100 Z" fill="#0C0A10" />
      <path d="M497 4 h6 v36 h-6 Z M486 14 h28 v6 h-28 Z" fill="#0C0A10" />
      {glass}
      <path d="M470 500 V450 Q500 420 530 450 V500 Z" fill="#1E1420" />
      {/* Ground and graves */}
      <path d="M0 470 Q500 440 1000 470 V625 H0 Z" fill="#110F16" />
      <TiltedCross x={110} y={520} a={-8} />
      <TiltedCross x={250} y={600} a={6} s={1.2} />
      <TiltedCross x={330} y={500} a={-14} s={0.8} />
      <TiltedCross x={700} y={510} a={10} s={0.9} />
      <TiltedCross x={820} y={590} a={-6} s={1.15} />
      <TiltedCross x={920} y={500} a={12} s={0.8} />
      {[[170, 560], [620, 600], [760, 540]].map(([x, y], i) => (
        <path key={i} d={`M${x! - 24} ${y} V${y! - 34} Q${x} ${y! - 60} ${x! + 24} ${y! - 34} V${y} Z`} fill="#0C0A10" />
      ))}
      {/* Mist */}
      <ellipse cx="300" cy="600" rx="420" ry="46" fill="#B5B0C0" opacity="0.07" />
      <ellipse cx="780" cy="580" rx="380" ry="40" fill="#B5B0C0" opacity="0.08" />
    </g>
  );
}

function Chandelier({ x }: { x: number }) {
  const u = useHalo();
  return (
    <g>
      <circle cx={x} cy={110} r="120" fill={u("ivory")} className="story-glow" />
      <line x1={x} y1="0" x2={x} y2="80" stroke="#C8CCD2" strokeWidth="2" />
      <path d={`M${x - 70} 110 Q${x} 150 ${x + 70} 110`} stroke="#C8CCD2" strokeWidth="4" fill="none" />
      {[-70, -35, 0, 35, 70].map((dx) => (
        <g key={dx}>
          <rect x={x + dx - 3} y={dx === 0 ? 112 : 96 + Math.abs(dx) * 0.1} width="6" height="14" fill="#F2EDE3" />
          <circle cx={x + dx} cy={dx === 0 ? 106 : 90 + Math.abs(dx) * 0.1} r="4" fill="#F7E7A6" className="story-flame" />
        </g>
      ))}
    </g>
  );
}

function Castle({ lights }: { lights?: boolean }) {
  const chandeliers = (
    <g>
      <Chandelier x={260} />
      <Chandelier x={740} />
    </g>
  );
  if (lights) return chandeliers;
  // Giant chessboard in perspective on the floor
  const rows = 6;
  const cols = 10;
  const top = 470;
  const bottom = 640;
  const cells: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const y0 = top + ((bottom - top) * r) / rows;
    const y1 = top + ((bottom - top) * (r + 1)) / rows;
    const w0 = 520 + (1400 - 520) * (r / rows);
    const w1 = 520 + (1400 - 520) * ((r + 1) / rows);
    for (let c = 0; c < cols; c++) {
      const x00 = 500 - w0 / 2 + (w0 * c) / cols;
      const x01 = 500 - w0 / 2 + (w0 * (c + 1)) / cols;
      const x10 = 500 - w1 / 2 + (w1 * c) / cols;
      const x11 = 500 - w1 / 2 + (w1 * (c + 1)) / cols;
      cells.push(<path key={`${r}-${c}`} d={`M${x00} ${y0} L${x01} ${y0} L${x11} ${y1} L${x10} ${y1} Z`} fill={(r + c) % 2 ? "#1A1A1E" : "#E8E3DA"} opacity={(r + c) % 2 ? 1 : 0.55} />);
    }
  }
  return (
    <g>
      {/* Columns */}
      {[70, 240, 760, 930].map((x) => (
        <g key={x} fill="#1A1014">
          <rect x={x - 26} y="40" width="52" height="440" />
          <rect x={x - 36} y="30" width="72" height="20" />
          <rect x={x - 36} y="470" width="72" height="20" />
          <rect x={x - 14} y="60" width="6" height="400" fill="#24161B" />
        </g>
      ))}
      {/* Mirror without reflection */}
      <ellipse cx="500" cy="132" rx="62" ry="84" fill="#0C0C10" stroke="#C8CCD2" strokeWidth="6" />
      <ellipse cx="500" cy="132" rx="50" ry="72" fill="none" stroke="#3A3A40" strokeWidth="2" />
      {/* Grand staircase with its red carpet */}
      {Array.from({ length: 9 }, (_, i) => {
        const y = 230 + i * 27;
        const half = 90 + i * 22;
        return <rect key={i} x={500 - half} y={y} width={half * 2} height="27" fill={i % 2 ? "#160D10" : "#1C1115"} />;
      })}
      <path d="M470 230 L530 230 L590 473 L410 473 Z" fill="#7A1F2B" />
      <path d="M470 230 L410 473 M530 230 L590 473" stroke="#C8A04A" strokeOpacity="0.5" strokeWidth="3" />
      {cells}
      {chandeliers}
    </g>
  );
}

const WORLDS: Record<number, { sky: [string, string]; Draw: (p: { lights?: boolean }) => ReactNode }> = {
  1: { sky: ["#1E140D", "#0A0807"], Draw: Cave },
  2: { sky: ["#2A0E14", "#0B0B0D"], Draw: Vineyard },
  3: { sky: ["#101A2E", "#0B0B10"], Draw: Village },
  4: { sky: ["#1E1A28", "#0B0B0D"], Draw: Chapel },
  5: { sky: ["#120A0C", "#0A0A0C"], Draw: Castle },
};

/** The illustrated background of a world. `lights` draws only its light sources (kept sharp over a blurred copy). */
export function WorldBackdrop({ world, lights, className = "" }: { world: number; lights?: boolean; className?: string }) {
  const w = WORLDS[world] ?? WORLDS[1]!;
  const Draw = w.Draw;
  const uid = useId().replace(/:/g, "");
  const ref = (name: string) => `url(#${uid}-${name})`;
  return (
    <svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 w-full h-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={w.sky[0]} />
          <stop offset="1" stopColor={w.sky[1]} />
        </linearGradient>
        <Halo id={`${uid}-flame`} color="#F7A23A" />
        <Halo id={`${uid}-red`} color="#D7263D" />
        <Halo id={`${uid}-amber`} color="#E8A040" />
        <Halo id={`${uid}-pale`} color="#E6E2D8" />
        <Halo id={`${uid}-ivory`} color="#F2E6C0" />
      </defs>
      {!lights && <rect width="1000" height="625" fill={ref("sky")} />}
      <HaloCtx.Provider value={ref}>
        <Draw lights={lights} />
      </HaloCtx.Provider>
    </svg>
  );
}

/** A small decorated thumbnail of a world (chapter card, world tabs) */
export function WorldThumb({ world, className = "" }: { world: number; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <WorldBackdrop world={world} />
    </div>
  );
}
