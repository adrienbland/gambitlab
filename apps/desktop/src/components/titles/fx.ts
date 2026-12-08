import { titleById } from "@gambitlab/protocol";

/**
 * The look of each legendary and mythic title: its colours (dark to light), what surrounds the
 * avatar, the particles over the profile card and the entrance played when the page opens.
 */
export type Adorn = "flames" | "bolts" | "crown" | "orbit" | "petals";
export type Particles = "embers" | "sparks" | "petals" | "stars" | "confetti";
export type Entrance = "strike" | "burst" | "aurora" | "sweep";

export interface TitleFx {
  /** Name of the effect, shown in the collection */
  name: string;
  colors: [string, string, string, string];
  adorn: Adorn[];
  particles: Particles;
  entrance: Entrance;
}

const FX: Record<string, TitleFx> = {
  // Mythic
  gm: { name: "Aura du Grand Maître", colors: ["#3A2A00", "#E0B000", "#FFF0A0", "#FFFFFF"], adorn: ["crown", "bolts"], particles: "sparks", entrance: "burst" },
  fondateur: { name: "Brasier et foudre", colors: ["#7A0F1E", "#D7263D", "#FF6B4A", "#FFD9A8"], adorn: ["flames", "bolts"], particles: "embers", entrance: "strike" },
  legende: { name: "Tempête", colors: ["#0B1E4A", "#2F6BFF", "#7FD4FF", "#F2FBFF"], adorn: ["bolts", "orbit"], particles: "sparks", entrance: "strike" },
  champion: { name: "Couronne d'or", colors: ["#7A5200", "#D4A017", "#F5C542", "#FFF6D0"], adorn: ["crown", "orbit"], particles: "confetti", entrance: "burst" },
  pionnier: { name: "Aurore", colors: ["#0A3D3A", "#1FBF8F", "#7CF5D0", "#E8FFF8"], adorn: ["orbit"], particles: "stars", entrance: "aurora" },
  mecene: { name: "Améthyste", colors: ["#2A0F4A", "#8E3BFF", "#D49BFF", "#F6EBFF"], adorn: ["flames", "orbit"], particles: "sparks", entrance: "burst" },
  // Legendary
  im: { name: "Éclat d'argent", colors: ["#2A2F3A", "#9FB3C8", "#DCE7F2", "#FFFFFF"], adorn: ["orbit"], particles: "stars", entrance: "sweep" },
  "maitre-domaine": { name: "Sceau du domaine", colors: ["#5A0A16", "#B8860B", "#F5C542", "#FFF6D0"], adorn: ["crown"], particles: "embers", entrance: "sweep" },
  "brise-comtesse": { name: "Chandelles", colors: ["#2A0508", "#9E1B2E", "#E8A040", "#FFE3B0"], adorn: ["flames"], particles: "embers", entrance: "sweep" },
  "pluie-roses": { name: "Pluie de pétales", colors: ["#5E1239", "#F06FA8", "#FFB3D2", "#FFF0F6"], adorn: ["petals"], particles: "petals", entrance: "sweep" },
  "flamme-eternelle": { name: "Flamme bleue", colors: ["#0B2A5A", "#2F7BFF", "#7FC8FF", "#E6F6FF"], adorn: ["flames"], particles: "embers", entrance: "sweep" },
  voyant: { name: "Ciel étoilé", colors: ["#1B1040", "#6B4BFF", "#B8A6FF", "#F2EEFF"], adorn: ["orbit"], particles: "stars", entrance: "sweep" },
  "maitre-salle": { name: "Or pur", colors: ["#7A5200", "#D4A017", "#F5C542", "#FFF6D0"], adorn: [], particles: "stars", entrance: "sweep" },
  "briseur-machines": { name: "Surtension", colors: ["#04323A", "#12B5C9", "#7BF3FF", "#E8FEFF"], adorn: ["bolts"], particles: "sparks", entrance: "sweep" },
};

const DEFAULT_MYTHIC: TitleFx = FX.fondateur!;
const DEFAULT_LEGENDARY: TitleFx = { name: "Or", colors: ["#7A5200", "#D4A017", "#F5C542", "#FFF6D0"], adorn: [], particles: "stars", entrance: "sweep" };

/** The effect of a title, or null below legendary */
export function fxOf(id: string | null | undefined): (TitleFx & { mythic: boolean }) | null {
  const t = titleById(id);
  if (!t || (t.rarity !== "mythique" && t.rarity !== "legendaire")) return null;
  const fx = FX[t.id] ?? (t.rarity === "mythique" ? DEFAULT_MYTHIC : DEFAULT_LEGENDARY);
  return { ...fx, mythic: t.rarity === "mythique" };
}

/** CSS variables carrying a title's colours (--fx-1 dark ... --fx-4 light) */
export function fxVars(fx: TitleFx | null): Record<string, string> {
  if (!fx) return {};
  const [a, b, c, d] = fx.colors;
  return { "--fx-1": a, "--fx-2": b, "--fx-3": c, "--fx-4": d };
}
