/**
 * Titles a player can equip under their name. The server checks who earned what (titles.ts in
 * the server); the app shows the collection by rarity, with how to get each one.
 * Mythic titles, and the ones marked `grant`, are given by hand from the admin page.
 */

export type TitleRarity = "commun" | "rare" | "epique" | "legendaire" | "mythique";

export const TITLE_RARITIES: Array<{ id: TitleRarity; label: string }> = [
  { id: "mythique", label: "Mythique" },
  { id: "legendaire", label: "Légendaire" },
  { id: "epique", label: "Épique" },
  { id: "rare", label: "Rare" },
  { id: "commun", label: "Commun" },
];

export type StoryModeId = "normal" | "difficile" | "maitre";

/** How a title is earned (checked on the server from the account's save and stats) */
export type TitleRule =
  | { kind: "account" }
  | { kind: "games"; n: number }
  | { kind: "wins"; n: number }
  | { kind: "friendWins"; n: number }
  | { kind: "botWin"; elo: number }
  | { kind: "accuracy"; n: number }
  | { kind: "friends"; n: number }
  | { kind: "puzzleRating"; n: number }
  | { kind: "puzzlesSolved"; n: number }
  | { kind: "dailyStreak"; n: number }
  | { kind: "storm"; n: number }
  | { kind: "survival"; n: number }
  | { kind: "lessons"; n: number; prefix?: string }
  | { kind: "storyLevel"; level: string; mode: StoryModeId }
  | { kind: "storyWorld"; world: number; mode: StoryModeId }
  | { kind: "storyAll"; mode: StoryModeId }
  | { kind: "storyStars"; color: "ivory" | "blue" | "pink"; n: number }
  | { kind: "chesscom"; n: number }
  | { kind: "grant" };

export interface TitleDef {
  id: string;
  label: string;
  rarity: TitleRarity;
  /** How to get it, in a sentence */
  how: string;
  rule: TitleRule;
}

/** Chapter 1: 5 worlds of 8 levels, ids "c1.m<world>.n<level>" */
export const STORY_WORLDS = 5;
export const STORY_LEVELS_PER_WORLD = 8;
export const STORY_LEVEL_COUNT = STORY_WORLDS * STORY_LEVELS_PER_WORLD;
/** Lessons in the app, for « x leçons sur y » (checked by catalogue-size.test.ts in the app) */
export const LESSON_COUNT = 1511;

export const TITLES: TitleDef[] = [
  // ------------------------------------------------------------------------ Mythique (donnés)
  { id: "gm", label: "Grand Maître · GM", rarity: "mythique", how: "Avoir le titre FIDE de Grand Maître international. Donné par Adrien après vérification.", rule: { kind: "grant" } },
  { id: "fondateur", label: "Fondateur", rarity: "mythique", how: "Réservé au créateur de GambitLab.", rule: { kind: "grant" } },
  { id: "legende", label: "Légende de la cave", rarity: "mythique", how: "Donné par Adrien pour un exploit hors du commun.", rule: { kind: "grant" } },
  { id: "champion", label: "Champion GambitLab", rarity: "mythique", how: "Gagner un tournoi organisé par Adrien.", rule: { kind: "grant" } },
  { id: "pionnier", label: "Pionnier", rarity: "mythique", how: "Avoir joué à GambitLab avant sa sortie publique. Donné par Adrien.", rule: { kind: "grant" } },
  { id: "mecene", label: "Mécène", rarity: "mythique", how: "Avoir soutenu le projet. Donné par Adrien.", rule: { kind: "grant" } },

  // ------------------------------------------------------------------------------ Légendaire
  { id: "im", label: "Maître International · IM", rarity: "legendaire", how: "Avoir le titre FIDE de Maître International. Donné par Adrien après vérification.", rule: { kind: "grant" } },
  { id: "maitre-domaine", label: "Maître du domaine", rarity: "legendaire", how: "Finir tout le chapitre 1 de l'histoire en Maître.", rule: { kind: "storyAll", mode: "maitre" } },
  { id: "brise-comtesse", label: "Brise-Comtesse", rarity: "legendaire", how: "Battre la Comtesse Isolde en Maître.", rule: { kind: "storyLevel", level: "c1.m5.n8", mode: "maitre" } },
  { id: "pluie-roses", label: "Pluie de roses", rarity: "legendaire", how: "Gagner les 120 étoiles roses du chapitre 1.", rule: { kind: "storyStars", color: "pink", n: 120 } },
  { id: "flamme-eternelle", label: "Flamme éternelle", rarity: "legendaire", how: "Faire les problèmes du jour 100 jours d'affilée.", rule: { kind: "dailyStreak", n: 100 } },
  { id: "voyant", label: "Voyant", rarity: "legendaire", how: "Atteindre 2 400 aux problèmes classés.", rule: { kind: "puzzleRating", n: 2400 } },
  { id: "maitre-salle", label: "Maître de salle", rarity: "legendaire", how: "Atteindre 2 200 sur Chess.com (compte lié dans ton profil).", rule: { kind: "chesscom", n: 2200 } },
  { id: "memoire-aurele", label: "Mémoire d'Aurèle", rarity: "legendaire", how: "Terminer 300 leçons.", rule: { kind: "lessons", n: 300 } },
  { id: "grand-livre", label: "Grand livre des ouvertures", rarity: "legendaire", how: "Terminer 700 leçons.", rule: { kind: "lessons", n: 700 } },
  { id: "briseur-machines", label: "Briseur de machines", rarity: "legendaire", how: "Battre un bot réglé à 3 000 ou plus.", rule: { kind: "botWin", elo: 3000 } },

  // ----------------------------------------------------------------------------------- Épique
  { id: "nm", label: "Maître National · NM", rarity: "epique", how: "Avoir le titre de Maître National (ou Maître FIDE). Donné par Adrien après vérification.", rule: { kind: "grant" } },
  { id: "chasseur-bugs", label: "Chasseur de bugs", rarity: "epique", how: "Avoir signalé un vrai bug. Donné par Adrien.", rule: { kind: "grant" } },
  { id: "heritier", label: "Héritier des Vespera", rarity: "epique", how: "Finir le chapitre 1 de l'histoire.", rule: { kind: "storyAll", mode: "normal" } },
  { id: "sans-pitie", label: "Sans pitié", rarity: "epique", how: "Finir tout le chapitre 1 en Difficile.", rule: { kind: "storyAll", mode: "difficile" } },
  { id: "flamme-tenace", label: "Flamme tenace", rarity: "epique", how: "Faire les problèmes du jour 30 jours d'affilée.", rule: { kind: "dailyStreak", n: 30 } },
  { id: "disciple", label: "Disciple d'Aurèle", rarity: "epique", how: "Terminer 47 leçons.", rule: { kind: "lessons", n: 47 } },
  { id: "bibliothecaire", label: "Bibliothécaire de la cave", rarity: "epique", how: "Terminer 120 leçons.", rule: { kind: "lessons", n: 120 } },
  { id: "oeil-lynx", label: "Œil de lynx", rarity: "epique", how: "Atteindre 2 000 aux problèmes classés.", rule: { kind: "puzzleRating", n: 2000 } },
  { id: "eclair", label: "Éclair", rarity: "epique", how: "Résoudre 25 problèmes en contre-la-montre.", rule: { kind: "storm", n: 25 } },
  { id: "survivant", label: "Survivant", rarity: "epique", how: "Tenir 30 problèmes en survie.", rule: { kind: "survival", n: 30 } },
  { id: "tombeur", label: "Tombeur de géants", rarity: "epique", how: "Battre un bot réglé à 2 400 ou plus.", rule: { kind: "botWin", elo: 2400 } },
  { id: "lame-affutee", label: "Lame affûtée", rarity: "epique", how: "Atteindre 1 800 sur Chess.com (compte lié).", rule: { kind: "chesscom", n: 1800 } },
  { id: "horloger", label: "Horloger", rarity: "epique", how: "Gagner une partie analysée avec au moins 95 % de précision.", rule: { kind: "accuracy", n: 95 } },

  // ------------------------------------------------------------------------------------- Rare
  { id: "gardien-chai", label: "Gardien du chai", rarity: "rare", how: "Battre Grimault, le boss du monde 1.", rule: { kind: "storyLevel", level: "c1.m1.n8", mode: "normal" } },
  { id: "vendangeur", label: "Vendangeur", rarity: "rare", how: "Battre Séraphine, la boss du vignoble.", rule: { kind: "storyLevel", level: "c1.m2.n8", mode: "normal" } },
  { id: "roi-marche", label: "Roi du marché", rarity: "rare", how: "Battre Odilon, le boss du village.", rule: { kind: "storyLevel", level: "c1.m3.n8", mode: "normal" } },
  { id: "pelerin", label: "Pèlerin", rarity: "rare", how: "Battre Frère Malachie, le boss de la chapelle.", rule: { kind: "storyLevel", level: "c1.m4.n8", mode: "normal" } },
  { id: "ciel-bleu", label: "Ciel bleu", rarity: "rare", how: "Gagner 30 étoiles bleues dans l'histoire.", rule: { kind: "storyStars", color: "blue", n: 30 } },
  { id: "flamme-vive", label: "Flamme vive", rarity: "rare", how: "Faire les problèmes du jour 7 jours d'affilée.", rule: { kind: "dailyStreak", n: 7 } },
  { id: "erudit", label: "Érudit", rarity: "rare", how: "Terminer 25 leçons.", rule: { kind: "lessons", n: 25 } },
  { id: "fin-limier", label: "Fin limier", rarity: "rare", how: "Atteindre 1 500 aux problèmes classés.", rule: { kind: "puzzleRating", n: 1500 } },
  { id: "chasseur", label: "Chasseur de bots", rarity: "rare", how: "Battre un bot réglé à 1 800 ou plus.", rule: { kind: "botWin", elo: 1800 } },
  { id: "centurion", label: "Centurion", rarity: "rare", how: "Gagner 100 parties.", rule: { kind: "wins", n: 100 } },
  { id: "duelliste", label: "Duelliste", rarity: "rare", how: "Gagner 10 parties contre des amis.", rule: { kind: "friendWins", n: 10 } },
  { id: "confirme", label: "Joueur confirmé", rarity: "rare", how: "Atteindre 1 200 sur Chess.com (compte lié).", rule: { kind: "chesscom", n: 1200 } },

  // ----------------------------------------------------------------------------------- Commun
  { id: "apprenti", label: "Apprenti", rarity: "commun", how: "Créer ton compte GambitLab.", rule: { kind: "account" } },
  { id: "premier-cru", label: "Premier cru", rarity: "commun", how: "Gagner ta première partie.", rule: { kind: "wins", n: 1 } },
  { id: "habitue", label: "Habitué de la cave", rarity: "commun", how: "Jouer 50 parties.", rule: { kind: "games", n: 50 } },
  { id: "eleve", label: "Élève d'Aurèle", rarity: "commun", how: "Terminer le cours « Apprendre à jouer ».", rule: { kind: "lessons", n: 13, prefix: "rules-" } },
  { id: "tacticien", label: "Tacticien en herbe", rarity: "commun", how: "Terminer le cours « Premières tactiques ».", rule: { kind: "lessons", n: 5, prefix: "tactics-" } },
  { id: "curieux", label: "Curieux", rarity: "commun", how: "Terminer 10 leçons.", rule: { kind: "lessons", n: 10 } },
  { id: "chercheur", label: "Chercheur de problèmes", rarity: "commun", how: "Résoudre 100 problèmes.", rule: { kind: "puzzlesSolved", n: 100 } },
  { id: "leve-tot", label: "Lève-tôt", rarity: "commun", how: "Faire les problèmes du jour 3 jours d'affilée.", rule: { kind: "dailyStreak", n: 3 } },
  { id: "bon-camarade", label: "Bon camarade", rarity: "commun", how: "Avoir 3 amis.", rule: { kind: "friends", n: 3 } },
  { id: "visiteur", label: "Visiteur de la cave", rarity: "commun", how: "Finir le monde 1 de l'histoire.", rule: { kind: "storyWorld", world: 1, mode: "normal" } },
  { id: "dompteur", label: "Dompteur de bots", rarity: "commun", how: "Battre un bot réglé à 1 200 ou plus.", rule: { kind: "botWin", elo: 1200 } },
];

export const titleById = (id: string | null | undefined): TitleDef | undefined => (id ? TITLES.find((t) => t.id === id) : undefined);

/** One title for the signed-in player: earned or not, and how far they are */
export interface TitleStatus {
  id: string;
  earned: boolean;
  /** [current, goal] when it makes sense (wins, streak, rating...) */
  progress?: [number, number];
}

export interface MyTitlesResponse {
  equipped: string | null;
  titles: TitleStatus[];
}

/** Story summary shown on profiles (computed on the server from the account save) */
export interface StorySummary {
  ivory: number;
  blue: number;
  pink: number;
  max: number;
  levelsDone: number;
  levelCount: number;
  /** Bosses beaten, in order (names) */
  bosses: string[];
  /** Training level, when the player answered the first question */
  level: number | null;
  lessonsDone: number;
  lessonCount: number;
}
