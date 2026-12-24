import type { CSSProperties, ReactNode } from "react";
import { serverUrlNow } from "../bridge/serverUrl";
import { Cat, Crown, Flame, Ghost, Rocket, Shield, Star, Swords, Zap } from "lucide-react";

/** lucide 0.468 has no knight. */
export function ChessKnight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6 21h13v-2.2c0-6.3-1.3-12.4-7.6-13.3L10.6 3 9 5.4C6.6 6.6 5 9.6 4.2 12.6l1.9 2.1 3-1.5 1.8.2c-.6 2.2-3.5 3-4.5 5.4z" />
    </svg>
  );
}

/** The GambitLab logo (the blood drop with the bishop). */
export function LogoMark({ className }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" draggable={false} className={className} />;
}

/** Icon avatars (no emoji: they render differently on every OS). "knight" is the default and now shows the logo. */
export const AVATARS = {
  knight: LogoMark,
  crown: Crown,
  shield: Shield,
  swords: Swords,
  flame: Flame,
  zap: Zap,
  rocket: Rocket,
  star: Star,
  ghost: Ghost,
  cat: Cat,
} as const;

export const AVATAR_COLORS: Record<string, string> = {
  // Ivory (was amber): a knight on red looked like the old logo
  amber: "bg-zinc-100 text-zinc-950",
  emerald: "bg-emerald-500 text-zinc-950",
  sky: "bg-sky-500 text-zinc-950",
  violet: "bg-violet-500 text-white",
  rose: "bg-rose-500 text-white",
  slate: "bg-slate-500 text-white",
};

export function Avatar({
  avatar,
  color,
  size = "w-9 h-9",
  photo,
}: {
  avatar: string;
  color: string;
  size?: string;
  /** The player's picture, used when they chose it as avatar ("photo") */
  photo?: string | null;
}) {
  if (avatar === "photo" && photo) {
    // Our own server only (the profile format refuses any other address)
    const src = photo.startsWith("/") ? `${serverUrlNow()}${photo}` : "";
    if (src) return <img src={src} alt="" loading="lazy" className={`${size} rounded-xl object-cover shrink-0 bg-zinc-800`} />;
  }
  const Icon = AVATARS[avatar as keyof typeof AVATARS] ?? LogoMark;
  const logo = Icon === LogoMark;
  return (
    <div
      className={`${size} rounded-xl flex items-center justify-center shrink-0 ${
        logo ? "bg-zinc-800 border border-white/10" : AVATAR_COLORS[color] ?? AVATAR_COLORS.amber
      }`}
    >
      <Icon className={logo ? "w-2/3 h-2/3" : "w-1/2 h-1/2"} />
    </div>
  );
}

/** White/black side marker. */
export function SideDot({ side }: { side: "white" | "black" }) {
  return (
    <span
      className={`inline-block w-3 h-3 rounded-full border shrink-0 ${
        side === "white" ? "bg-white border-zinc-300" : "bg-zinc-950 border-zinc-500"
      }`}
    />
  );
}

export function Card({ children, className = "", tour }: { children: ReactNode; className?: string; tour?: string }) {
  return (
    <div data-tour={tour} className={`rounded-2xl bg-zinc-900/80 border border-white/10 p-5 ${className}`}>
      {children}
    </div>
  );
}

const BTN = {
  primary: "bg-amber-500 hover:bg-amber-600 text-white font-bold",
  secondary: "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold border border-zinc-700",
  /** The second choice next to a primary one, or a main action further down the page */
  ivory: "bg-zinc-100 hover:bg-white text-zinc-950 font-bold",
  ghost: "hover:bg-zinc-800 text-zinc-300 font-medium",
  danger: "bg-red-950/50 hover:bg-red-900/60 text-red-200 font-semibold border border-red-800/60",
} as const;

export function Btn({
  children,
  onClick,
  kind = "secondary",
  disabled,
  title,
  className = "",
}: {
  children: ReactNode;
  onClick: () => void;
  kind?: keyof typeof BTN;
  disabled?: boolean;
  title?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition disabled:opacity-40 disabled:cursor-not-allowed ${BTN[kind]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Toggle({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
      <span>
        <span className="block text-sm text-zinc-100">{label}</span>
        {hint && <span className="block text-xs text-zinc-400">{hint}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="switch"
      />
    </label>
  );
}

/** A slider whose track fills up to its value */
export function Slider({ value, min, max, step, label, onChange }: { value: number; min: number; max: number; step: number; label?: string; onChange: (v: number) => void }) {
  return (
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="slider"
      style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
    />
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5 py-2">
      <span className="block text-sm text-zinc-100">{label}</span>
      {children}
    </label>
  );
}

export const INPUT =
  "w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500";
