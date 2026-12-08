import type { BotPlaystyle } from "@gambitlab/protocol";

/** The seven residents of the domain, one per bot style (vault: "Avatars des bots") */
export interface Persona {
  name: string;
  role: string;
  /** One sentence in their voice, shown when they are picked */
  hello: string;
}

export const PERSONAS: Record<BotPlaystyle, Persona> = {
  human_balanced: { name: "Margaux", role: "la sommelière", hello: "Une partie ? Je sers, tu goûtes." },
  aggressive: { name: "Brutus", role: "le molosse du domaine", hello: "Grrr. J'attaque !" },
  defensive: { name: "Dame Pétronille", role: "la gouvernante", hello: "Ici, on ferme les portes à clé." },
  tricky: { name: "Fripon", role: "le chat noir", hello: "Oh, une pièce offerte... prends-la donc." },
  positional: { name: "Cyprien", role: "le bibliothécaire", hello: "Chaque pièce à sa place, comme mes livres." },
  grinder: { name: "Mère Agathe", role: "la cuisinière", hello: "Une bonne finale, ça mijote." },
  chaotic: { name: "Zéphyr", role: "le petit fantôme", hello: "Bouh ! Tu ne l'avais pas vu venir, hein ?" },
};

export const personaOf = (s: BotPlaystyle): Persona => PERSONAS[s] ?? PERSONAS.human_balanced;

export type BotTier = "apprentice" | "confirmed" | "master";
export const tierOf = (elo: number): BotTier => (elo < 1000 ? "apprentice" : elo <= 1800 ? "confirmed" : "master");
export const TIER_LABEL: Record<BotTier, string> = { apprentice: "Apprenti", confirmed: "Confirmé", master: "Maître" };

/** "Margaux, 1 400" */
export const botLabel = (s: BotPlaystyle, elo: number) => `${personaOf(s).name}, ${elo.toLocaleString("fr-FR")}`;

const STYLES = Object.keys(PERSONAS) as BotPlaystyle[];

/** Today's bot: the same for everyone, from the date */
export function botOfTheDay(level: number, date = new Date()): { playstyle: BotPlaystyle; elo: number } {
  const seed = date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate();
  const playstyle = STYLES[seed % STYLES.length]!;
  const elo = Math.max(400, Math.min(2800, Math.round((level + ((seed * 7919) % 5) * 100 - 200) / 50) * 50));
  return { playstyle, elo };
}

/** Suggested bots around the player's level: weaker, even, stronger (styles change every day) */
export function suggestedBots(level: number, date = new Date()): Array<{ playstyle: BotPlaystyle; elo: number; why: string }> {
  const seed = date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate();
  const pick = (k: number) => STYLES[(seed + k * 3) % STYLES.length]!;
  const round = (e: number) => Math.max(400, Math.min(3000, Math.round(e / 50) * 50));
  return [
    { playstyle: pick(1), elo: round(level - 200), why: "Pour gagner" },
    { playstyle: pick(2), elo: round(level), why: "À ton niveau" },
    { playstyle: pick(3), elo: round(level + 200), why: "Pour progresser" },
  ];
}
