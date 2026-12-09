/**
 * Pseudos and their #number ("Adrien#CEO", "Garix#4821"): the pair finds a player to add as a
 * friend. Same rules in the app (checked as you type) and on the server (enforced).
 */

export const PSEUDO_MIN = 3;
export const PSEUDO_MAX = 20;
/** Days between two changes of pseudo (leaving the default "Joueur" does not count) */
export const PSEUDO_CHANGE_DAYS = 30;
export const DEFAULT_PSEUDO = "Joueur";

/** Letters (accents too), digits, space and _ - . ' ; starts with a letter or a digit */
const ALLOWED = /^[\p{L}\p{N}][\p{L}\p{N} _.'-]*$/u;

/** Words a pseudo may not hold: staff, the app itself, and a few insults */
const RESERVED = ["admin", "administrateur", "gambitlab", "moderateur", "modo", "support", "staff", "officiel", "ceo", "systeme", "system", "anthropic"];
const INSULTS = ["connard", "connasse", "salope", "pute", "encule", "enculer", "batard", "nique", "ntm", "fdp", "pd", "tapette", "negro", "nazi", "hitler", "bite", "couille", "merde"];

/** Lowercase, no accents, no separators: "Ad-Min" → "admin" */
export const foldPseudo = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .replace(/0/g, "o")
    .replace(/1/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s");

/** Spaces trimmed and squeezed, invisible characters dropped */
export const tidyPseudo = (raw: string) => raw.replace(/[\p{Cc}\p{Cf}]/gu, "").replace(/\s+/g, " ").trim();

/** Why this pseudo is refused, or null when it is fine */
export function pseudoError(raw: string): string | null {
  const name = tidyPseudo(raw);
  const n = [...name].length;
  if (n < PSEUDO_MIN) return `Au moins ${PSEUDO_MIN} caractères.`;
  if (n > PSEUDO_MAX) return `${PSEUDO_MAX} caractères au plus.`;
  if (!ALLOWED.test(name)) return "Lettres, chiffres, espace et _ - . ' seulement, en commençant par une lettre ou un chiffre.";
  if (/[ _.'-]{2}/.test(name)) return "Pas deux signes ou espaces à la suite.";
  const folded = foldPseudo(name);
  const words = name.split(/[ _.'-]+/).map(foldPseudo);
  // Short words only as a whole word ("modo" but not "Commodore"), long ones anywhere
  const hit = (list: string[], anywhere: string[]) => list.some((w) => words.includes(w)) || anywhere.some((w) => folded.includes(w));
  if (hit(RESERVED, ["admin", "gambitlab", "moderateur", "administrateur", "anthropic"])) return "Ce pseudo est réservé.";
  if (hit(INSULTS, ["connard", "connasse", "salope", "encule", "hitler"])) return "Ce pseudo n'est pas autorisé.";
  return null;
}

/** "Garix#4821" → { name, tag }; also accepts "Garix #4821" and "garix#4821" */
export function parseHandle(raw: string): { name: string; tag: string } | null {
  const m = /^(.+?)\s*#\s*([A-Za-z0-9]{3,6})$/.exec(raw.trim());
  return m ? { name: tidyPseudo(m[1]!), tag: m[2]!.toUpperCase() } : null;
}

export const handleOf = (name: string, tag: string | null | undefined) => (tag ? `${name}#${tag}` : name);
