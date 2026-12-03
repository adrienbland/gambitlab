/** Fun starting positions and ready-made rule sets, launched in one click. */

/** Stored instead of a FEN: a new Chess960 position is drawn for each game. */
export const CHESS960 = "chess960";

/**
 * Fischer Random: bishops on opposite colours, king between the rooks. Castling rights are left
 * out: the board follows standard castling rules, which do not fit every 960 position.
 */
export function chess960Fen(random: () => number = Math.random): string {
  const rank: (string | null)[] = Array(8).fill(null);
  const pick = (squares: number[]) => squares[Math.floor(random() * squares.length)]!;
  const free = () => rank.flatMap((p, i) => (p ? [] : [i]));
  rank[pick([0, 2, 4, 6])] = "b";
  rank[pick([1, 3, 5, 7])] = "b";
  rank[pick(free())] = "q";
  rank[pick(free())] = "n";
  rank[pick(free())] = "n";
  const [a, b, c] = free();
  rank[a!] = "r";
  rank[b!] = "k";
  rank[c!] = "r";
  const black = rank.join("");
  return `${black}/pppppppp/8/8/8/8/PPPPPPPP/${black.toUpperCase()} w - - 0 1`;
}

/** The real starting position of a game (draws the Chess960 one). */
export const resolveStartFen = (fen: string): string => (fen.trim() === CHESS960 ? chess960Fen() : fen.trim());

export interface ModePreset {
  id: string;
  name: string;
  description: string;
  fen: string;
  minutes?: number;
  increment?: number;
  /** Bot games only */
  assists?: { hints: boolean; takeback: boolean; coach: boolean; eval: boolean };
}

const NO_HELP = { hints: false, takeback: false, coach: false, eval: false };
const ALL_HELP = { hints: true, takeback: true, coach: true, eval: true };

export const MODE_PRESETS: ModePreset[] = [
  {
    id: "chess960",
    name: "Chess960",
    description: "Le « Fischer Random » : les pièces de la dernière rangée sont mélangées au hasard à chaque partie. Fini la théorie des ouvertures. Sans roque.",
    fen: CHESS960,
    minutes: 10,
    increment: 5,
  },
  {
    id: "peasants",
    name: "Révolte paysanne",
    description: "Huit pions et un roi se soulèvent contre trois cavaliers. Un classique des cours d'échecs.",
    fen: "1nn1k1n1/4p3/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
  },
  {
    id: "pawns",
    name: "Guerre des pions",
    description: "Que des pions et les rois : le premier qui va à dame a souvent gagné. Parfait pour apprendre les finales.",
    fen: "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
  },
  {
    id: "cavalry",
    name: "Charge de cavalerie",
    description: "Seulement les cavaliers et les pions. Fourchettes garanties.",
    fen: "1n2k1n1/pppppppp/8/8/8/8/PPPPPPPP/1N2K1N1 w - - 0 1",
  },
  {
    id: "bishops-vs-knights",
    name: "Fous contre cavaliers",
    description: "Le grand débat : la paire de fous des Blancs contre les deux cavaliers des Noirs.",
    fen: "1n2k1n1/pppppppp/8/8/8/8/PPPPPPPP/2B1KB2 w - - 0 1",
  },
  {
    id: "bishop-army",
    name: "Armée de fous",
    description: "Sept fous de chaque côté, comme si tous les pions avaient déjà été promus. Ça tire dans tous les sens.",
    fen: "bbbbkbbb/pppppppp/8/8/8/8/PPPPPPPP/BBBBKBBB w - - 0 1",
  },
  {
    id: "queen-duel",
    name: "Duel de dames",
    description: "Une dame, un roi et des pions chacun. Chaque coup de dame peut tout changer.",
    fen: "3qk3/pppppppp/8/8/8/8/PPPPPPPP/3QK3 w - - 0 1",
  },
  {
    id: "no-queens",
    name: "Sans dames",
    description: "La position normale sans les dames : une partie plus lente, plus stratégique.",
    fen: "rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1",
  },
  {
    id: "queen-odds",
    name: "Avantage d'une dame",
    description: "La partie à avantage d'autrefois : les Blancs jouent sans dame. Pour qu'un fort joueur affronte un débutant.",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1",
  },
  {
    id: "rook-odds",
    name: "Avantage d'une tour",
    description: "Les Blancs jouent sans la tour a1. Un handicap plus léger que la dame.",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/1NBQKBNR w Kkq - 0 1",
  },
  {
    id: "rook-endgame",
    name: "Finale de tours",
    description: "Tour et trois pions chacun : la finale la plus fréquente aux échecs, à maîtriser absolument.",
    fen: "4k3/r4ppp/8/8/8/8/R4PPP/4K3 w - - 0 1",
  },
  {
    id: "bullet",
    name: "Bullet",
    description: "Une minute par joueur, pas une seconde de plus. Réflexes avant tout.",
    fen: "",
    minutes: 1,
    increment: 0,
  },
  {
    id: "no-net",
    name: "Sans filet",
    description: "Contre le bot : ni indices, ni reprise, ni coach, ni barre d'évaluation. Comme en tournoi.",
    fen: "",
    minutes: 5,
    increment: 3,
    assists: NO_HELP,
  },
  {
    id: "training",
    name: "Entraînement tranquille",
    description: "Contre le bot : pas de pendule, et toutes les aides allumées pour apprendre en jouant.",
    fen: "",
    minutes: 0,
    increment: 0,
    assists: ALL_HELP,
  },
];
