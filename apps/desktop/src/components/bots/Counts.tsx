/** Do the next games of made bots count? One choice, shown wherever a game can start. */
export function CountsSwitch({ value, onChange, hint = true, className = "" }: { value: boolean; onChange: (counts: boolean) => void; hint?: boolean; className?: string }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-zinc-950/70 border border-white/10 p-1" role="radiogroup" aria-label="Est-ce que les points comptent ?">
        {([[true, "Ça compte"], [false, "Pour le fun"]] as const).map(([v, label]) => (
          <button key={label} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)} className={`rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${value === v ? "bg-zinc-700 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}>
            {label}
          </button>
        ))}
      </div>
      {hint && <p className="text-xs text-zinc-400">{value ? "Points, résultats et apprentissage sont gardés." : "Rien ne change : ni points, ni résultats, ni apprentissage."}</p>}
    </div>
  );
}
