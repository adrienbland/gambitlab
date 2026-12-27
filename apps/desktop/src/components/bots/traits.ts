import { BOT_TRAITS, type BotDay, type BotScore, type BotTrait, type BotTraits } from "@gambitlab/protocol";

/** Its tastes in plain words: the name on the wheel, "il aime ...", "plus de ..." */
export const TRAITS: Record<BotTrait, { name: string; does: string; of: string }> = {
  attack: { name: "Attaque", does: "attaquer", of: "d'attaque" },
  checks: { name: "Échecs au roi", does: "donner des échecs", of: "d'échecs au roi" },
  sacrifice: { name: "Sacrifices", does: "sacrifier", of: "de sacrifices" },
  trades: { name: "Échanges", does: "échanger", of: "d'échanges" },
  pawns: { name: "Pions du centre", does: "pousser ses pions du centre", of: "de pions au centre" },
  flanks: { name: "Pions des bords", does: "pousser ses pions du bord", of: "de pions sur les bords" },
  center: { name: "Centre", does: "occuper le centre", of: "de pièces au centre" },
  develop: { name: "Développement", does: "sortir ses pièces", of: "de pièces sorties" },
  queen: { name: "Dame", does: "jouer sa dame", of: "de coups de dame" },
  retreat: { name: "Recul", does: "reculer", of: "de reculs" },
  king: { name: "Roi", does: "faire marcher son roi", of: "de balades du roi" },
};

/** "Plus d'attaque", "moins d'échanges" */
export const change = (t: { trait: BotTrait; from: number; to: number }) => `${t.to > t.from ? "plus" : "moins"} ${TRAITS[t.trait].of}`;

export const feeling = (v: number) =>
  v >= 2 ? "adore" : v >= 1 ? "aime" : v >= 0.3 ? "aime un peu" : v > -0.3 ? "neutre" : v > -1 ? "évite un peu" : v > -2 ? "évite" : "déteste";

const vowel = (s: string) => /^[aeéêiouyh]/i.test(s);
/** "Adore sacrifier et attaquer, déteste échanger." */
export function describe(tastes: BotTraits): string {
  const all = BOT_TRAITS.map((t) => ({ t, v: tastes[t] ?? 0 })).filter((x) => Math.abs(x.v) >= 0.2);
  const likes = all.filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 2);
  const hates = all.filter((x) => x.v < 0).sort((a, b) => a.v - b.v)[0];
  const verb = (v: number) => (Math.abs(v) >= 2 ? (v > 0 ? "adore" : "déteste") : Math.abs(v) >= 0.6 ? (v > 0 ? "aime" : "évite") : v > 0 ? "aime un peu" : "évite un peu");
  const parts = [
    likes.length ? `${verb(likes[0]!.v)} ${likes.map((x) => TRAITS[x.t].does).join(" et ")}` : "",
    hates ? (hates.v > -2 ? `${verb(hates.v)} ${vowel(TRAITS[hates.t].does) ? "d'" : "de "}${TRAITS[hates.t].does}` : `déteste ${TRAITS[hates.t].does}`) : "",
  ].filter(Boolean);
  if (!parts.length) return "Pas encore de caractère : il attend de te voir jouer.";
  const text = parts.join(", ");
  return `${text[0]!.toUpperCase()}${text.slice(1)}.`;
}

export const count = (s: BotScore) => s[0] + s[1] + s[2];
export const add = (...all: BotScore[]): BotScore => all.reduce<BotScore>((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], [0, 0, 0]);
/** Won, drawn or lost, for a single game of its diary */
export const outcome = (d: BotDay) => (d.score[0] ? "win" : d.score[1] ? "draw" : "loss");
export const nb = (n: number) => n.toLocaleString("fr-FR");
export const pct = (x: number, digits = 0) => `${(x * 100).toFixed(digits).replace(".", ",")} %`;
export const many = (n: number, one: string, more = `${one}s`) => `${nb(n)} ${n > 1 ? more : one}`;
/** "3 victoires, 1 défaite" */
export const results = (s: BotScore) => ["victoire", "nulle", "défaite"].flatMap((w, i) => (s[i] ? [many(s[i]!, w)] : [])).join(", ");
export const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));
