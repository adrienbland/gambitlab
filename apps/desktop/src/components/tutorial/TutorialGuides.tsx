import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Lightbulb, X } from "lucide-react";
import { ALL_GUIDES, GUIDE_CATEGORIES, type GuideBlock } from "./guides";

const imgUrl = (name: string) => `${import.meta.env.BASE_URL}tuto/${name}.webp`;

function Block({ b, onZoom }: { b: GuideBlock; onZoom: (img: string, caption: string) => void }) {
  if ("p" in b) return <p className="text-sm text-zinc-200 leading-relaxed">{b.p}</p>;
  if ("tip" in b)
    return (
      <p className="text-sm text-amber-100 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2.5 flex gap-2">
        <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
        {b.tip}
      </p>
    );
  if ("steps" in b)
    return (
      <ol className="space-y-1.5">
        {b.steps.map((s, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-zinc-200">
            <span className="w-5 h-5 shrink-0 rounded-full bg-amber-500 text-zinc-950 text-xs font-bold grid place-items-center">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    );
  if ("list" in b)
    return (
      <ul className="space-y-1.5">
        {b.list.map((s, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-zinc-200">
            <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-amber-400 mt-2" />
            {s}
          </li>
        ))}
      </ul>
    );
  return (
    <figure className="space-y-1.5">
      <button type="button" title="Agrandir" onClick={() => onZoom(b.img, b.caption)} className="block w-full rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition">
        <img src={imgUrl(b.img)} alt={b.caption} loading="lazy" className="w-full h-auto block" />
      </button>
      <figcaption className="text-xs text-zinc-500">{b.caption}</figcaption>
    </figure>
  );
}

/**
 * The Tuto tab of the settings: a written guide per feature, by category, with screenshots.
 * "Suivant" walks through every guide in order, so the whole app can be reviewed at once.
 */
export function TutorialGuides({ initial, onStartTour }: { initial?: string; onStartTour?: () => void }) {
  const [id, setId] = useState(initial && ALL_GUIDES.some((g) => g.id === initial) ? initial : ALL_GUIDES[0]!.id);
  const [zoom, setZoom] = useState<{ img: string; caption: string } | null>(null);
  const index = ALL_GUIDES.findIndex((g) => g.id === id);
  const guide = ALL_GUIDES[index]!;
  const category = GUIDE_CATEGORIES.find((c) => c.id === guide.category)!;
  const prev = ALL_GUIDES[index - 1];
  const next = ALL_GUIDES[index + 1];
  const top = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [id]);

  return (
    <div className="space-y-4" ref={top}>
      {onStartTour && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3">
          <Compass className="w-6 h-6 text-amber-400 shrink-0" />
          <p className="text-sm text-zinc-200 flex-1 min-w-[12rem]">
            <strong className="text-white">Visite guidée</strong> : fais le tour de l'app pas à pas, directement sur les vrais écrans.
          </p>
          <button type="button" onClick={onStartTour} className="px-3 py-2 rounded-xl bg-amber-500 text-zinc-950 text-sm font-bold hover:bg-amber-400">
            Lancer la visite
          </button>
        </div>
      )}
      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {GUIDE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setId(c.guides[0]!.id)}
            className={`px-3 py-1.5 rounded-xl text-sm border transition ${
              c.id === category.id ? "border-amber-500 bg-amber-500/15 text-amber-200 font-semibold" : "border-white/10 bg-zinc-900 text-zinc-300 hover:text-white"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[14rem_1fr] gap-4">
        {/* Guides of the category */}
        <nav className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0" aria-label={`Guides : ${category.label}`}>
          {category.guides.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setId(g.id)}
              className={`shrink-0 text-left rounded-xl px-3 py-2 transition ${g.id === id ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"}`}
            >
              <span className="block text-sm font-semibold">{g.title}</span>
              <span className="hidden md:block text-[11px] text-zinc-500 leading-snug">{g.summary}</span>
            </button>
          ))}
        </nav>

        {/* The guide */}
        <article className="min-w-0 space-y-4">
          <header>
            <p className="text-xs uppercase tracking-wide text-zinc-500">
              {category.label} · guide {index + 1} sur {ALL_GUIDES.length}
            </p>
            <h2 className="text-xl font-bold text-white">{guide.title}</h2>
            <p className="text-sm text-zinc-400">{guide.summary}</p>
          </header>
          {guide.blocks.map((b, i) => (
            <Block key={`${guide.id}-${i}`} b={b} onZoom={(img, caption) => setZoom({ img, caption })} />
          ))}
          <div className="flex gap-2 pt-2 border-t border-white/10">
            {prev && (
              <button type="button" onClick={() => setId(prev.id)} className="flex-1 text-left rounded-xl bg-zinc-900 hover:bg-zinc-800 px-3 py-2.5 transition min-w-0">
                <span className="flex items-center gap-1 text-[11px] text-zinc-500">
                  <ChevronLeft className="w-3 h-3" /> Précédent
                </span>
                <span className="block text-sm text-zinc-200 truncate">{prev.title}</span>
              </button>
            )}
            {next && (
              <button type="button" onClick={() => setId(next.id)} className="flex-1 text-right rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 px-3 py-2.5 transition min-w-0">
                <span className="flex items-center justify-end gap-1 text-[11px] text-amber-300">
                  Suivant <ChevronRight className="w-3 h-3" />
                </span>
                <span className="block text-sm text-white truncate">{next.title}</span>
              </button>
            )}
          </div>
        </article>
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[80] bg-black/85 p-4 flex flex-col items-center justify-center gap-2" onClick={() => setZoom(null)} role="dialog" aria-label={zoom.caption}>
          <button type="button" title="Fermer" className="absolute top-3 right-3 p-2 rounded-xl bg-zinc-900 text-zinc-200 hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
          <img src={imgUrl(zoom.img)} alt={zoom.caption} className="max-w-full max-h-[85vh] rounded-xl shadow-2xl" />
          <p className="text-sm text-zinc-300">{zoom.caption}</p>
        </div>
      )}
    </div>
  );
}
