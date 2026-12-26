import { BOT_TRAITS, type BotBrain, type BotTrait, type MadeBot } from "@gambitlab/protocol";

/** The sliders in plain words: the short name on the wheel, and what each end means */
export const TRAITS: Record<BotTrait, { name: string; less: string; more: string; does: string }> = {
  attack: { name: "Attaque", less: "Garde ses distances", more: "Fonce vers ton roi", does: "attaquer" },
  checks: { name: "Échecs", less: "Évite les échecs", more: "Donne des échecs", does: "donner des échecs" },
  sacrifice: { name: "Sacrifices", less: "Garde son matériel", more: "Donne ses pièces", does: "sacrifier" },
  trades: { name: "Échanges", less: "Garde la tension", more: "Échange tout", does: "échanger" },
  pawns: { name: "Pions du centre", less: "Les laisse chez eux", more: "Les pousse", does: "pousser ses pions du centre" },
  flanks: { name: "Pions des bords", less: "Les laisse chez eux", more: "Les pousse", does: "pousser ses pions du bord" },
  center: { name: "Centre", less: "Joue sur les côtés", more: "Occupe le centre", does: "occuper le centre" },
  develop: { name: "Développement", less: "Prend son temps", more: "Sort ses pièces, roque", does: "sortir ses pièces" },
  queen: { name: "Dame", less: "La cache", more: "La joue souvent", does: "jouer sa dame" },
  retreat: { name: "Recul", less: "Jamais en arrière", more: "Recule volontiers", does: "reculer" },
  king: { name: "Roi", less: "Le laisse à l'abri", more: "Le fait marcher", does: "faire marcher son roi" },
};

export const PRESETS: Array<{ name: string; traits: BotBrain["traits"] }> = [
  { name: "Neutre", traits: {} },
  { name: "Attaquant", traits: { attack: 1.6, checks: 1.4, sacrifice: 0.8, flanks: 0.8, trades: -1, retreat: -1.2 } },
  { name: "Romantique", traits: { sacrifice: 2.4, attack: 1.4, checks: 1, develop: 1, trades: -1.4 } },
  { name: "Muraille", traits: { attack: -0.8, sacrifice: -1.8, retreat: 1, develop: 0.8, trades: 0.6, queen: -0.8 } },
  { name: "Stratège", traits: { center: 1.4, develop: 1.4, pawns: 0.7, queen: -1, checks: -0.6, sacrifice: -0.8 } },
  { name: "Simplificateur", traits: { trades: 2.4, sacrifice: -1.2, attack: -0.4 } },
  { name: "Tout-fou", traits: { queen: 1.6, flanks: 1.8, king: 1.6, develop: -1.6, checks: 1.2, sacrifice: 1.2 } },
];

export const feeling = (v: number) =>
  v >= 2 ? "adore" : v >= 1 ? "aime" : v >= 0.3 ? "aime un peu" : v > -0.3 ? "neutre" : v > -1 ? "évite un peu" : v > -2 ? "évite" : "déteste";

const vowel = (s: string) => /^[aeéêiouyh]/i.test(s);
/** "Adore sacrifier et attaquer, déteste échanger." */
export function describe(brain: BotBrain): string {
  const all = BOT_TRAITS.map((t) => ({ t, v: brain.traits[t] ?? 0 })).filter((x) => Math.abs(x.v) >= 0.2);
  const likes = all.filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 2);
  const hates = all.filter((x) => x.v < 0).sort((a, b) => a.v - b.v)[0];
  const verb = (v: number) => (Math.abs(v) >= 2 ? (v > 0 ? "adore" : "déteste") : Math.abs(v) >= 0.6 ? (v > 0 ? "aime" : "évite") : v > 0 ? "aime un peu" : "évite un peu");
  const parts = [
    likes.length ? `${verb(likes[0]!.v)} ${likes.map((x) => TRAITS[x.t].does).join(" et ")}` : "",
    hates ? (hates.v > -2 ? `${verb(hates.v)} ${vowel(TRAITS[hates.t].does) ? "d'" : "de "}${TRAITS[hates.t].does}` : `déteste ${TRAITS[hates.t].does}`) : "",
  ].filter(Boolean);
  if (!parts.length) return brain.humanity < 0.3 ? "Joue comme une machine, sans préférence." : "Pas encore de caractère : il joue comme tout le monde.";
  const text = parts.join(", ");
  return `${text[0]!.toUpperCase()}${text.slice(1)}.`;
}

export const gamesOf = (r: MadeBot["record"]) => r.wins + r.draws + r.losses;
export const nb = (n: number) => n.toLocaleString("fr-FR");
export const pct = (x: number, digits = 0) => `${(x * 100).toFixed(digits).replace(".", ",")} %`;
export const many = (n: number, one: string, more = `${one}s`) => `${nb(n)} ${n > 1 ? more : one}`;
export const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));
