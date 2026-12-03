import { useState, type ReactNode } from "react";
import { GameTree } from "@gambitlab/chess-core";
import { INPUT, SideDot } from "./ui";

const PRESETS: Array<[string, number, number]> = [
  ["1+0", 1, 0],
  ["3+2", 3, 2],
  ["5+0", 5, 0],
  ["10+0", 10, 0],
  ["15+10", 15, 10],
  ["30+0", 30, 0],
];

export const clockLabel = (minutes: number, increment: number) =>
  minutes === 0 ? "Sans pendule" : `${minutes} min${increment ? ` + ${increment} s par coup` : ""}`;

/** Empty or the usual position counts as valid. */
export function isValidFen(fen: string): boolean {
  if (!fen.trim()) return true;
  try {
    return !new GameTree(fen.trim()).getStatus().isGameOver;
  } catch {
    return false;
  }
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm border transition ${
        active
          ? "bg-amber-500 border-amber-500 text-zinc-950 font-bold"
          : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
      }`}
    >
      {children}
    </button>
  );
}

export interface MatchOptionsValue {
  minutes: number;
  increment: number;
  color: "white" | "black" | "random";
  fen: string;
}

export function MatchOptions({
  value,
  onChange,
  extra,
}: {
  value: MatchOptionsValue;
  onChange: (patch: Partial<MatchOptionsValue>) => void;
  extra?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const isPreset = value.minutes === 0 || PRESETS.some(([, m, i]) => m === value.minutes && i === value.increment);
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <span className="flex justify-between text-sm text-zinc-300">
          Cadence <strong className="text-amber-400">{clockLabel(value.minutes, value.increment)}</strong>
        </span>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={value.minutes === 0} onClick={() => onChange({ minutes: 0, increment: 0 })}>
            Sans
          </Chip>
          {PRESETS.map(([label, m, i]) => (
            <Chip
              key={label}
              active={value.minutes === m && value.increment === i}
              onClick={() => onChange({ minutes: m, increment: i })}
            >
              {label}
            </Chip>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <span className="text-sm text-zinc-300">Tu joues</span>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["white", "Blancs"],
              ["random", "Au hasard"],
              ["black", "Noirs"],
            ] as const
          ).map(([id, label]) => (
            <Chip key={id} active={value.color === id} onClick={() => onChange({ color: id })}>
              <span className="inline-flex items-center gap-2">
                {id !== "random" && <SideDot side={id} />} {label}
              </span>
            </Chip>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="text-sm text-zinc-400 hover:text-white underline underline-offset-4"
      >
        {open ? "Moins de réglages" : "Plus de réglages"}
        {!open && (!isPreset || value.fen) ? " (personnalisés)" : ""}
      </button>
      {open && (
        <div className="space-y-2 rounded-xl bg-zinc-950/60 border border-zinc-800 p-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-zinc-300 space-y-1">
              <span className="block">Minutes par joueur</span>
              <input
                type="number"
                min={0}
                max={180}
                className={INPUT}
                value={value.minutes}
                onChange={(e) =>
                  onChange({ minutes: Math.max(0, Math.min(180, Math.round(Number(e.target.value) || 0))) })
                }
              />
            </label>
            <label className="text-sm text-zinc-300 space-y-1">
              <span className="block">Secondes ajoutées par coup</span>
              <input
                type="number"
                min={0}
                max={60}
                disabled={value.minutes === 0}
                className={`${INPUT} disabled:opacity-40`}
                value={value.increment}
                onChange={(e) =>
                  onChange({ increment: Math.max(0, Math.min(60, Math.round(Number(e.target.value) || 0))) })
                }
              />
            </label>
          </div>
          <label className="block text-sm text-zinc-300 space-y-1">
            <span className="block">Position de départ (FEN, vide = normale)</span>
            <input
              className={`${INPUT} font-mono text-xs`}
              maxLength={100}
              placeholder="Position normale"
              value={value.fen}
              onChange={(e) => onChange({ fen: e.target.value })}
            />
            {!isValidFen(value.fen) && <span className="block text-red-300">Position invalide.</span>}
          </label>
          {extra}
        </div>
      )}
    </div>
  );
}

