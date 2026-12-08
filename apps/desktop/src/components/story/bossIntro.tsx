/**
 * Boss intro animations (2 to 4 s, behind the dialogue): each one shows the boss's rule on a small
 * board (Mécaniques des boss). Pure SVG + CSS keyframes (see STORY_CSS); they play once and hold.
 */
import type { CSSProperties, ReactNode } from "react";
import type { BossAnim } from "./chapter1";

type Role = "p" | "n" | "b" | "r" | "q" | "k";

/** A simple piece silhouette in a 40x40 box */
export function PieceGlyph({ role, white, x = 0, y = 0, className, style }: { role: Role; white: boolean; x?: number; y?: number; className?: string; style?: CSSProperties }) {
  const fill = white ? "#F7F3EC" : "#1A1A1E";
  const stroke = white ? "#1F1B16" : "#B5B0A8";
  const base = <path d="M9 34 h22 a2 2 0 0 1 2 2 v2 H7 v-2 a2 2 0 0 1 2 -2 Z" />;
  let body: ReactNode;
  switch (role) {
    case "p":
      body = (
        <>
          <circle cx="20" cy="13" r="5.5" />
          <path d="M15 34 Q15 24 20 19 Q25 24 25 34 Z" />
        </>
      );
      break;
    case "r":
      body = <path d="M12 8 h3 v3 h3 v-3 h4 v3 h3 v-3 h3 v8 l-2 2 v14 h-12 v-14 l-2 -2 Z" />;
      break;
    case "b":
      body = (
        <>
          <path d="M20 6 Q28 14 25 22 Q24 27 26 34 H14 Q16 27 15 22 Q12 14 20 6 Z" />
          <path d="M22 12 l-4 5" stroke={white ? "#D7263D" : "#D7263D"} strokeWidth="1.6" />
        </>
      );
      break;
    case "n":
      body = <path d="M14 34 h14 c0 -9 0 -18 -6 -22 l-2 -5 l-2 4 c-4 2 -7 7 -8 12 l3 2 l4 -2 l2 1 c-1 3 -4 4 -5 10 Z" />;
      break;
    case "q":
      body = <path d="M10 12 l4 8 l2 -11 l4 10 l4 -10 l2 11 l4 -8 l-3 22 H13 Z" />;
      break;
    case "k":
      body = <path d="M18.5 4 h3 v4 h3.5 v3 h-3.5 v3 c5 0 8 3 8 7 c0 4 -3 6 -4 13 H14 c-1 -7 -4 -9 -4 -13 c0 -4 3 -7 8 -7 v-3 h-3.5 v-3 h3.5 Z" />;
      break;
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* CSS animations go on an inner group: a CSS transform would replace the translate */}
      <g className={className} style={{ transformOrigin: "20px 20px", ...style }}>
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          {body}
          {base}
        </g>
      </g>
    </g>
  );
}

const SQ = 40;
const BACK: Role[] = ["r", "n", "b", "q", "k", "b", "n", "r"];

function Board({ children, light = "#EDE6D6", dark = "#3A3A40" }: { children?: ReactNode; light?: string; dark?: string }) {
  const cells: ReactNode[] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) cells.push(<rect key={`${r}${c}`} x={c * SQ} y={r * SQ} width={SQ} height={SQ} fill={(r + c) % 2 ? dark : light} />);
  return (
    <g transform="translate(40 40)">
      <rect x="-6" y="-6" width={8 * SQ + 12} height={8 * SQ + 12} rx="6" fill="#0E0E10" stroke="#3A3A40" strokeWidth="2" />
      {cells}
      {children}
    </g>
  );
}

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Padlock({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x + 26} ${y + 2})`}>
      <g className="st-pop" style={{ ...d(delay), transformOrigin: "6px 8px", transformBox: "fill-box" }}>
        <path d="M2 7 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#C8CCD2" strokeWidth="2" />
        <rect x="0" y="6" width="12" height="10" rx="2" fill="#E8A040" stroke="#2A1A0E" strokeWidth="1" />
        <circle cx="6" cy="11" r="1.5" fill="#2A1A0E" />
      </g>
    </g>
  );
}

function RollingBarrel({ y, delay, s = 1 }: { y: number; delay: number; s?: number }) {
  return (
    <g className="st-roll" style={d(delay)}>
      <g transform={`translate(0 ${y}) scale(${s})`}>
        <g className="st-spin-fast" style={{ transformOrigin: "0px 0px" }}>
          <circle r="22" fill="#4A2E1A" stroke="#2A1A0E" strokeWidth="4" />
          <circle r="13" fill="none" stroke="#2A1A0E" strokeWidth="3" />
          <path d="M-22 0 H22 M0 -22 V22" stroke="#2A1A0E" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
}

function Hourglass({ delay }: { delay: number }) {
  return (
    <g transform="translate(200 200)">
      <g className="st-fade-in" style={d(delay)}>
        <circle r="58" fill="#0E0E10" opacity="0.75" />
        <g className="st-flip" style={{ ...d(delay + 0.3), transformOrigin: "0px 0px" }}>
          <path d="M-24 -38 h48 M-24 38 h48" stroke="#C8CCD2" strokeWidth="5" strokeLinecap="round" />
          <path d="M-18 -34 Q-18 -6 0 0 Q18 -6 18 -34 Z M-18 34 Q-18 6 0 0 Q18 6 18 34 Z" fill="none" stroke="#F2EDE3" strokeWidth="3" />
          <path d="M-14 -30 Q-12 -10 0 -3 Q12 -10 14 -30 Z" fill="#F7C25A" className="st-drain" style={d(delay + 0.9)} />
          <path d="M-14 32 L14 32 L0 22 Z" fill="#F7C25A" className="st-fill" style={d(delay + 0.9)} />
        </g>
      </g>
    </g>
  );
}

/** Grimault: barrels roll past the board, the lantern is set down, a padlock appears on each of his pieces, an hourglass turns */
function GrimaultAnim() {
  return (
    <>
      <Board>
        {BACK.map((r, i) => (
          <PieceGlyph key={`b${i}`} role={r} white={false} x={i * SQ} y={0} />
        ))}
        {BACK.map((_, i) => (
          <PieceGlyph key={`bp${i}`} role="p" white={false} x={i * SQ} y={SQ} />
        ))}
        {BACK.map((r, i) => (
          <PieceGlyph key={`w${i}`} role={r} white x={i * SQ} y={7 * SQ} />
        ))}
        {BACK.map((_, i) => (
          <PieceGlyph key={`wp${i}`} role="p" white x={i * SQ} y={6 * SQ} />
        ))}
        {BACK.map((_, i) => (
          <Padlock key={`l${i}`} x={i * SQ} y={0} delay={1.5 + i * 0.07} />
        ))}
        {BACK.map((_, i) => (
          <Padlock key={`lp${i}`} x={i * SQ} y={SQ} delay={1.9 + i * 0.07} />
        ))}
      </Board>
      <RollingBarrel y={386} delay={0} />
      <RollingBarrel y={392} delay={0.45} s={0.8} />
      <RollingBarrel y={22} delay={0.25} s={0.7} />
      <g transform="translate(3 176)">
        <g className="st-drop-in" style={d(1.1)}>
        <circle cx="16" cy="18" r="16" fill="#E8A040" opacity="0.3" />
        <rect x="4" y="0" width="24" height="5" rx="2" fill="#3A2A1C" />
        <rect x="6" y="5" width="20" height="26" rx="3" fill="#E8A040" />
        <path d="M6 12 h20 M6 22 h20 M16 5 v26" stroke="#3A2A1C" strokeWidth="2" />
        <rect x="4" y="31" width="24" height="5" rx="2" fill="#3A2A1C" />
        </g>
      </g>
      <Hourglass delay={2.7} />
    </>
  );
}

function Clock({ x, delay }: { x: number; delay: number }) {
  return (
    <g transform={`translate(${x} 200)`} className="st-fade-in" style={d(delay)}>
      <circle r="46" fill="#0E0E10" stroke="#F2EDE3" strokeWidth="4" />
      <g className="st-spin-stop" style={{ ...d(delay), transformOrigin: "0px 0px" }}>
        <line x1="0" y1="0" x2="0" y2="-34" stroke="#D7263D" strokeWidth="4" strokeLinecap="round" />
      </g>
      <text y="26" textAnchor="middle" fontSize="15" fontWeight="800" fill="#F2EDE3" className="st-fade-in" style={d(delay + 1.4)}>
        5:00
      </text>
    </g>
  );
}

/** Séraphine: vines grow from the edges, grapes fall, both clocks race then freeze on 5:00 */
function SeraphineAnim() {
  return (
    <>
      <Board />
      {["M0 420 Q60 300 30 200 Q10 120 60 40", "M400 420 Q340 320 372 220 Q392 120 340 30", "M0 0 Q120 40 200 10 Q300 -10 400 30"].map((p, i) => (
        <path key={i} d={p} fill="none" stroke="#3E6B2E" strokeWidth="7" strokeLinecap="round" className="st-grow" style={d(i * 0.2)} pathLength={1} />
      ))}
      {[60, 130, 210, 280, 340].map((x, i) => (
        <g key={x} className="st-fall" style={d(0.6 + i * 0.18)}>
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={x + (k - 1) * 7} cy={60 + (k === 1 ? 8 : 0)} r="6" fill="#5A1A3A" stroke="#2A0E1A" />
          ))}
        </g>
      ))}
      <Clock x={130} delay={1.4} />
      <Clock x={270} delay={1.5} />
    </>
  );
}

/** Odilon: stalls go up, gold coins fall and turn the pieces into pawns (his) and knights (yours) */
function OdilonAnim() {
  return (
    <>
      <Board>
        {BACK.map((r, i) => (
          <g key={`w${i}`}>
            <PieceGlyph role={r} white x={i * SQ} y={7 * SQ} className={i === 4 ? "" : "st-fade-out"} style={d(1.6 + i * 0.05)} />
            <PieceGlyph role="p" white x={i * SQ} y={6 * SQ} className="st-fade-in" style={d(1.8 + i * 0.05)} />
          </g>
        ))}
        {BACK.map((r, i) => (
          <PieceGlyph key={`b${i}`} role={r} white={false} x={i * SQ} y={0} className={[1, 2, 4, 6].includes(i) ? "" : "st-fade-out"} style={d(1.7 + i * 0.05)} />
        ))}
        {[1, 2, 6].map((i) => (
          <PieceGlyph key={`n${i}`} role="n" white={false} x={i * SQ} y={0} className="st-fade-in" style={d(2.1)} />
        ))}
      </Board>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k ? 230 : 10} 0)`}>
          <g className="st-drop-in" style={d(k * 0.2)}>
          <rect x="0" y="0" width="160" height="16" fill="#0A0D16" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M${i * 20} 16 h20 v14 a10 10 0 0 1 -20 0 Z`} fill={i % 2 ? "#E8A040" : "#3A4E7A"} />
          ))}
          </g>
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} className="st-fall" style={d(0.8 + (i % 6) * 0.12)}>
          <circle cx={30 + ((i * 67) % 340)} cy={40 + (i % 3) * 14} r="8" fill="#E8C060" stroke="#8A6E2A" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

/** Malachie: the pieces turn to ghosts and fade one by one; the endgame stays, lit by a red window */
function MalachieAnim() {
  const keep = new Set(["b0", "w4", "w6", "b6"]);
  return (
    <>
      <defs>
        <radialGradient id="st-vitrail">
          <stop offset="0" stopColor="#D7263D" stopOpacity="0.55" />
          <stop offset="1" stopColor="#D7263D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Board>
        {BACK.map((r, i) => {
          const k = `b${i}`;
          return <PieceGlyph key={k} role={k === "b0" ? "r" : k === "b6" ? "k" : r} white={false} x={i * SQ} y={0} className={keep.has(k) ? "" : "st-ghost"} style={d(0.4 + i * 0.12)} />;
        })}
        {BACK.map((r, i) => {
          const k = `w${i}`;
          return <PieceGlyph key={k} role={k === "w4" ? "r" : k === "w6" ? "k" : r} white x={i * SQ} y={7 * SQ} className={keep.has(k) ? "" : "st-ghost"} style={d(0.5 + i * 0.12)} />;
        })}
        {BACK.map((_, i) => (
          <PieceGlyph key={`bp${i}`} role="p" white={false} x={i * SQ} y={SQ} className={i >= 5 ? "" : "st-ghost"} style={d(1.2 + i * 0.1)} />
        ))}
        {BACK.map((_, i) => (
          <PieceGlyph key={`wp${i}`} role="p" white x={i * SQ} y={6 * SQ} className={i >= 5 || i === 0 ? "" : "st-ghost"} style={d(1.3 + i * 0.1)} />
        ))}
      </Board>
      <circle cx="200" cy="200" r="198" fill="url(#st-vitrail)" className="st-fade-in" style={d(2.2)} />
    </>
  );
}

/** Lucien: a giant mirror crosses the board; when it is gone, the back ranks are shuffled */
function LucienAnim() {
  const shuffled: Role[] = ["b", "r", "q", "n", "k", "r", "n", "b"];
  return (
    <>
      <Board>
        {BACK.map((r, i) => (
          <g key={i}>
            <PieceGlyph role={r} white={false} x={i * SQ} y={0} className="st-fade-out" style={d(1.2)} />
            <PieceGlyph role={r} white x={i * SQ} y={7 * SQ} className="st-fade-out" style={d(1.2)} />
            <PieceGlyph role={shuffled[i]!} white={false} x={i * SQ} y={0} className="st-twirl" style={d(1.5 + i * 0.06)} />
            <PieceGlyph role={shuffled[i]!} white x={i * SQ} y={7 * SQ} className="st-twirl" style={d(1.5 + i * 0.06)} />
          </g>
        ))}
      </Board>
      <g className="st-sweep">
        <ellipse cx="0" cy="200" rx="70" ry="170" fill="#0C0C10" stroke="#C8CCD2" strokeWidth="8" opacity="0.92" />
        <ellipse cx="0" cy="200" rx="56" ry="154" fill="none" stroke="#3A3A40" strokeWidth="2" />
      </g>
    </>
  );
}

/** The Countess: the candles go out, a piece glows red and an eye opens above it */
function ComtesseAnim() {
  return (
    <>
      <Board>
        {BACK.map((r, i) => (
          <PieceGlyph key={`b${i}`} role={r} white={false} x={i * SQ} y={0} />
        ))}
        {BACK.map((r, i) => (
          <PieceGlyph key={`w${i}`} role={r} white x={i * SQ} y={7 * SQ} />
        ))}
        <circle cx={3 * SQ + 20} cy={20} r="26" fill="#D7263D" opacity="0" className="st-curse" style={d(1.6)} />
        <PieceGlyph role="q" white={false} x={3 * SQ} y={0} />
      </Board>
      <rect x="34" y="34" width="332" height="332" rx="6" fill="#000" className="st-darken" style={d(0.9)} />
      {[16, 384].map((x, i) => (
        <g key={x}>
          <rect x={x - 6} y="300" width="12" height="60" fill="#E8DCC0" />
          <path d={`M${x} 276 Q${x + 8} 290 ${x} 298 Q${x - 8} 290 ${x} 276 Z`} fill="#F7C25A" className="st-out" style={{ ...d(0.6 + i * 0.3), transformOrigin: `${x}px 298px` }} />
        </g>
      ))}
      <g transform={`translate(${40 + 3 * SQ + 20} 30)`}>
        <g className="st-eye" style={{ ...d(2.2), transformOrigin: "0px 0px" }}>
          <path d="M-34 0 Q0 -26 34 0 Q0 26 -34 0 Z" fill="#F2EDE3" stroke="#D7263D" strokeWidth="3" />
          <circle r="11" fill="#D7263D" />
          <circle r="4" fill="#0E0E10" />
        </g>
      </g>
    </>
  );
}

const ANIMS: Record<BossAnim, () => ReactNode> = {
  grimault: GrimaultAnim,
  seraphine: SeraphineAnim,
  odilon: OdilonAnim,
  malachie: MalachieAnim,
  lucien: LucienAnim,
  comtesse: ComtesseAnim,
};

/** The boss's rule shown as a short animation (keyed by `play` to replay) */
export function BossIntro({ anim, className = "" }: { anim: BossAnim; className?: string }) {
  const Anim = ANIMS[anim];
  return (
    <svg viewBox="0 0 400 420" className={className} aria-hidden="true">
      <Anim />
    </svg>
  );
}

/** Keyframes of the story screen (maps, nodes, boss intros). Reduced motion: everything jumps to its end. */
export const STORY_CSS = `
.story-flame{animation:st-flicker 1.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
.story-glow{animation:st-glow 3.2s ease-in-out infinite alternate}
.story-window{animation:st-window 6s ease-in-out infinite}
.story-crow{animation:st-crow 7s ease-in-out infinite}
@keyframes st-flicker{0%{transform:scale(1,1) skewX(0)}40%{transform:scale(.9,1.08) skewX(3deg)}100%{transform:scale(1.06,.94) skewX(-3deg)}}
@keyframes st-glow{from{opacity:.75}to{opacity:1}}
@keyframes st-window{0%,100%{opacity:1}50%{opacity:.75}}
@keyframes st-crow{0%,100%{transform:translate(0,0)}50%{transform:translate(18px,-8px)}}
.st-pulse{animation:st-pulse 1.8s ease-out infinite}
@keyframes st-pulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.9);opacity:0}}
.st-bob{animation:st-bob 2.4s ease-in-out infinite}
@keyframes st-bob{0%,100%{transform:translate(-50%,-100%) translateY(0)}50%{transform:translate(-50%,-100%) translateY(-5px)}}
.st-star-in{animation:st-star-in .6s cubic-bezier(.2,1.6,.4,1) both}
@keyframes st-star-in{0%{transform:scale(0) rotate(-90deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.st-rise{animation:st-rise .45s ease-out both}
@keyframes st-rise{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}
.st-roll{animation:st-roll 1.9s cubic-bezier(.3,.1,.3,1) both}
@keyframes st-roll{from{transform:translateX(-60px)}to{transform:translateX(470px)}}
.st-spin-fast{animation:st-spin .5s linear infinite}
@keyframes st-spin{to{transform:rotate(360deg)}}
.st-pop{animation:st-pop .4s cubic-bezier(.2,1.7,.4,1) both}
@keyframes st-pop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
.st-fade-in{animation:st-fade-in .5s ease-out both}
@keyframes st-fade-in{from{opacity:0}to{opacity:1}}
.st-fade-out{animation:st-fade-out .4s ease-in both}
@keyframes st-fade-out{from{opacity:1}to{opacity:0}}
.st-drop-in{animation:st-drop-in .6s cubic-bezier(.3,1.4,.5,1) both}
@keyframes st-drop-in{from{transform:translateY(-60px);opacity:0}to{transform:none;opacity:1}}
.st-flip{animation:st-flip .7s ease-in-out both}
@keyframes st-flip{from{transform:rotate(0)}to{transform:rotate(180deg)}}
.st-drain{animation:st-drain 1.6s linear both;transform-box:fill-box;transform-origin:50% 100%}
@keyframes st-drain{from{transform:scaleY(1)}to{transform:scaleY(.25)}}
.st-fill{animation:st-fill 1.6s linear both;transform-box:fill-box;transform-origin:50% 100%}
@keyframes st-fill{from{transform:scaleY(.2)}to{transform:scaleY(1.4)}}
.st-grow{stroke-dasharray:1;stroke-dashoffset:1;animation:st-grow 1.4s ease-out forwards}
@keyframes st-grow{to{stroke-dashoffset:0}}
.st-fall{animation:st-fall 1.1s cubic-bezier(.5,0,.8,.6) both}
@keyframes st-fall{from{transform:translateY(-80px);opacity:0}20%{opacity:1}to{transform:translateY(300px);opacity:0}}
.st-spin-stop{animation:st-spin-stop 1.6s cubic-bezier(.2,.8,.3,1) both}
@keyframes st-spin-stop{from{transform:rotate(0)}to{transform:rotate(1800deg)}}
.st-ghost{animation:st-ghost .9s ease-in both}
@keyframes st-ghost{0%{opacity:1;transform:none}100%{opacity:.06;transform:translateY(-10px)}}
.st-sweep{animation:st-sweep 1.8s ease-in-out both}
@keyframes st-sweep{from{transform:translateX(-90px)}to{transform:translateX(500px)}}
.st-twirl{animation:st-twirl .6s ease-out both}
@keyframes st-twirl{from{transform:rotate(-360deg) scale(0);opacity:0}to{transform:none;opacity:1}}
.st-darken{opacity:0;animation:st-darken 1s ease-in forwards}
@keyframes st-darken{to{opacity:.45}}
.st-out{animation:st-out .5s ease-in both}
@keyframes st-out{to{transform:scale(0);opacity:0}}
.st-curse{animation:st-curse 1.2s ease-in-out infinite alternate}
@keyframes st-curse{from{opacity:.15}to{opacity:.7}}
.st-eye{animation:st-eye .5s ease-out both}
@keyframes st-eye{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){
  .story-root *{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important}
}
`;
