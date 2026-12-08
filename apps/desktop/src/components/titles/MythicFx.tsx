import { useId, useMemo, type CSSProperties } from "react";
import { fxOf, fxVars, type Adorn, type Particles, type TitleFx } from "./fx";

/**
 * The effects of legendary and mythic titles, in SVG and CSS only (classes "mfx-" / "fx-" in
 * index.css). Colours come from the title (fx.ts) through --fx-1..--fx-4.
 * AvatarFx: what surrounds the avatar (flames, lightning, crown, orbiting lights, petals), wherever
 * the avatar shows. TitleStage: over a profile card, the entrance played once and the particles.
 */

/** One flame tongue, its base at (0,0), pointing up */
const TONGUE = "M0 0 C-7 -6 -9 -16 -4 -27 C-3 -20 0 -18 1 -22 C2 -30 -1 -36 2 -44 C8 -34 10 -22 7 -12 C9 -15 10 -18 10 -21 C14 -12 9 -3 0 0 Z";

/** Flames all around the avatar box (viewBox 0..100), pointing outward: [x, y, angle, scale] */
const SPOTS: Array<[number, number, number, number]> = (() => {
  const out: Array<[number, number, number, number]> = [];
  for (let i = 0; i < 6; i++) out.push([8 + i * 16.8, 100, (i - 2.5) * 6, 0.95 + (i % 2) * 0.25]);
  for (let i = 0; i < 4; i++) {
    out.push([0, 82 - i * 22, -70 - i * 4, 0.7 - i * 0.08]);
    out.push([100, 82 - i * 22, 70 + i * 4, 0.7 - i * 0.08]);
  }
  for (let i = 0; i < 4; i++) out.push([20 + i * 20, 0, (i - 1.5) * 18, 0.42]);
  return out;
})();

function Flames({ small }: { small: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="-40 -40 180 180" className="absolute inset-0 w-full h-full overflow-visible">
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--fx-1)" }} />
          <stop offset="0.35" style={{ stopColor: "var(--fx-2)" }} />
          <stop offset="0.7" style={{ stopColor: "var(--fx-3)" }} />
          <stop offset="1" style={{ stopColor: "var(--fx-4)" }} />
        </linearGradient>
      </defs>
      <g className="mfx-fire-back">
        {SPOTS.filter((_, i) => !small || i % 2 === 0).map(([x, y, a, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${small ? s * 0.8 : s})`}>
            <path
              d={TONGUE}
              fill={`url(#f${id})`}
              className="mfx-tongue"
              style={{ animationDelay: `${(i * 0.137) % 0.9}s`, animationDuration: `${0.7 + ((i * 7) % 5) * 0.09}s` }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Bolts() {
  return (
    <svg viewBox="-40 -40 180 180" className="absolute inset-0 w-full h-full overflow-visible">
      <polyline points="-18,-30 6,2 -6,8 14,30" className="mfx-bolt" style={{ animationDelay: "0.4s" }} />
      <polyline points="126,-22 98,10 110,16 88,40" className="mfx-bolt" style={{ animationDelay: "2.1s" }} />
      <polyline points="130,120 104,96 112,88 92,70" className="mfx-bolt" style={{ animationDelay: "3.3s" }} />
    </svg>
  );
}

function Crown() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 40" className="fx-crown" aria-hidden="true">
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--fx-2)" }} />
          <stop offset="0.6" style={{ stopColor: "var(--fx-3)" }} />
          <stop offset="1" style={{ stopColor: "var(--fx-4)" }} />
        </linearGradient>
      </defs>
      <path d="M6 34 L2 10 L18 22 L32 4 L46 22 L62 10 L58 34 Z" fill={`url(#c${id})`} stroke="var(--fx-1)" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="6" y="33" width="52" height="5" rx="1.5" fill="var(--fx-2)" />
      <circle cx="32" cy="4" r="3" fill="var(--fx-4)" className="fx-gem" />
      <circle cx="2" cy="10" r="2.2" fill="var(--fx-4)" className="fx-gem" style={{ animationDelay: "0.4s" }} />
      <circle cx="62" cy="10" r="2.2" fill="var(--fx-4)" className="fx-gem" style={{ animationDelay: "0.8s" }} />
    </svg>
  );
}

function Orbit() {
  return (
    <span className="fx-orbit">
      <i style={{ transform: "rotate(0deg)" }} />
      <i style={{ transform: "rotate(120deg)" }} />
      <i style={{ transform: "rotate(240deg)" }} />
    </span>
  );
}

function Petals() {
  return (
    <span className="fx-petals">
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} style={{ left: `${8 + i * 21}%`, animationDelay: `${i * 0.7}s`, animationDuration: `${3 + (i % 3) * 0.6}s` }} />
      ))}
    </span>
  );
}

const ADORN: Record<Adorn, (p: { small: boolean }) => JSX.Element> = {
  flames: Flames,
  bolts: Bolts,
  crown: Crown,
  orbit: Orbit,
  petals: Petals,
};

/**
 * Every mythic avatar, whatever its title: god rays turning behind it, a spark running round the
 * frame, a shockwave every few seconds and four twinkles at the corners.
 */
export function MythicHalo({ small }: { small: boolean }) {
  return (
    <>
      <span className="mh-rays" aria-hidden="true" />
      <span className="mh-comet" aria-hidden="true">
        <i />
      </span>
      <span className="mh-pulse" aria-hidden="true" />
      {!small && <span className="mh-pulse mh-pulse-2" aria-hidden="true" />}
      {!small &&
        [
          [-12, -10, 0],
          [104, -6, 0.9],
          [-8, 102, 1.7],
          [102, 98, 2.5],
        ].map(([x, y, d], i) => (
          <svg key={i} viewBox="-10 -10 20 20" className="mh-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }}>
            <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" />
          </svg>
        ))}
    </>
  );
}

/** Around an avatar. `small`: lists and game bars (fewer flames) */
export function AvatarFx({ fx, small = false }: { fx: TitleFx & { mythic?: boolean }; small?: boolean }) {
  return (
    <span className="mfx-flames" aria-hidden="true">
      {fx.adorn.map((a) => {
        const C = ADORN[a];
        return <C key={a} small={small} />;
      })}
    </span>
  );
}

/** Particles over a whole card, forever (positions fixed per mount) */
function ParticleField({ kind, count }: { kind: Particles; count: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 3.5,
        delay: Math.random() * 6,
        duration: 3.5 + Math.random() * 4,
        drift: (Math.random() - 0.5) * 60,
        spin: Math.round((Math.random() - 0.5) * 720),
        hue: i % 3,
      })),
    [count],
  );
  return (
    <>
      {items.map((e, i) => (
        <span
          key={i}
          className={`fx-p fx-p-${kind} fx-h${e.hue}`}
          style={
            {
              left: `${e.left}%`,
              ...(kind === "stars" ? { top: `${e.top}%` } : {}),
              width: kind === "confetti" ? e.size * 1.6 : kind === "petals" ? e.size * 2.4 : e.size,
              height: kind === "confetti" ? e.size * 0.8 : kind === "sparks" ? e.size * 4 : kind === "petals" ? e.size * 1.6 : e.size,
              animationDelay: `${e.delay}s`,
              animationDuration: `${kind === "sparks" ? e.duration * 0.45 : e.duration}s`,
              "--drift": `${e.drift}px`,
              "--spin": `${e.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}

/**
 * Over a profile card (the parent is relative, overflow hidden). `ax`/`ay`: where the avatar is,
 * in % of the card (lightning, flash and shockwave aim there).
 */
export function TitleStage({ id, ax = 7, ay = 45 }: { id: string | null | undefined; ax?: number; ay?: number }) {
  const fx = fxOf(id);
  if (!fx) return null;
  const style = { ...fxVars(fx), "--ax": `${ax}%`, "--ay": `${ay}%` } as CSSProperties;
  return (
    <div className={fx.mythic ? "mfx-stage" : "gfx-stage"} aria-hidden="true" style={style}>
      {fx.mythic && (
        <>
          <div className="mfx-hearth" />
          <div className="mh-border" />
          <div className="mh-sheen" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="mh-bokeh"
              style={{ left: `${10 + i * 15}%`, top: `${20 + ((i * 37) % 60)}%`, animationDelay: `${i * 1.1}s`, width: 40 + (i % 3) * 30 }}
            />
          ))}
          <div className="mh-stamp">
            <span>✦ Mythique ✦</span>
          </div>
        </>
      )}
      <ParticleField kind={fx.particles} count={fx.mythic ? 30 : 12} />
      {fx.entrance === "sweep" && <div className="gfx-sweep" />}
      {fx.entrance === "aurora" && (
        <>
          <div className="fx-aurora" />
          <div className="fx-aurora fx-aurora-2" />
        </>
      )}
      {(fx.entrance === "strike" || fx.entrance === "burst") && (
        <>
          <div className="mfx-flash" />
          <div className="mfx-shock" />
        </>
      )}
      {fx.entrance === "burst" && <div className="fx-rays" />}
      {fx.entrance === "strike" && (
        <svg className="mfx-strike" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points={`${ax - 14},-5 ${ax - 6},18 ${ax - 11},24 ${ax - 1},${ay - 8}`} />
          <polyline points={`${ax + 30},-5 ${ax + 16},20 ${ax + 22},26 ${ax + 4},${ay - 6}`} style={{ animationDelay: "0.12s" }} />
          <polyline points={`${ax + 70},-5 ${ax + 62},14 ${ax + 66},18 ${ax + 55},34`} style={{ animationDelay: "0.3s" }} />
        </svg>
      )}
    </div>
  );
}
