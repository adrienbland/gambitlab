import type { Course, Lesson } from "./types";

/**
 * The lessons, written for GambitLab (never taken from another site). Every position and move is
 * checked by lessons.validate.test.ts: FENs parse, moves are legal, stars can be reached.
 */

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

// ---------------------------------------------------------------------------- Apprendre à jouer

const board: Lesson = {
  id: "rules-board",
  title: "Le plateau",
  summary: "Les cases, leurs noms, et qui commence.",
  steps: [
    {
      type: "say",
      fen: START,
      mood: "happy",
      say: "Bienvenue au domaine. Voici l'échiquier : 64 cases, claires et foncées, comme les carreaux de la cave.",
    },
    {
      type: "say",
      marks: [{ from: "h1", color: "green" }, { from: "a8", color: "green" }],
      say: "Un repère : la case en bas à droite est toujours claire. Si elle est foncée, tourne le plateau.",
    },
    {
      type: "say",
      marks: [
        { from: "a1", to: "h1", color: "blue" },
        { from: "a1", to: "a8", color: "blue" },
        { from: "e4", color: "green" },
      ],
      say: "Les colonnes vont de a à h, les rangées de 1 à 8. Chaque case a un nom : celle-ci, c'est e4.",
    },
    {
      type: "quiz",
      marks: [{ from: "d5", color: "yellow" }],
      say: "À toi. Comment s'appelle la case entourée ?",
      answers: [{ text: "d5", correct: true }, { text: "e4" }, { text: "5d" }, { text: "d4" }],
      explain: "D'abord la colonne (la lettre), puis la rangée (le chiffre) : d5.",
    },
    {
      type: "say",
      marks: [{ from: "a2", to: "h2", color: "green" }, { from: "a1", to: "h1", color: "green" }],
      say: "Les blancs commencent en bas, sur les rangées 1 et 2. Les noirs leur font face, sur les rangées 7 et 8.",
    },
    {
      type: "quiz",
      say: "Qui joue le premier coup de la partie ?",
      answers: [{ text: "Les blancs", correct: true }, { text: "Les noirs" }, { text: "Celui qui veut" }],
      explain: "Toujours les blancs. Puis chacun joue un coup, à tour de rôle, jusqu'à la fin.",
    },
  ],
};

const rook: Lesson = {
  id: "rules-rook",
  title: "La tour",
  summary: "Tout droit, aussi loin qu'elle veut.",
  steps: [
    {
      type: "say",
      fen: "7k/8/8/8/3R4/8/8/K7 w - - 0 1",
      marks: [
        { from: "d4", to: "d8", color: "green" },
        { from: "d4", to: "d1", color: "green" },
        { from: "d4", to: "a4", color: "green" },
        { from: "d4", to: "h4", color: "green" },
      ],
      say: "La tour va en ligne droite : en avant, en arrière, sur les côtés. Aussi loin qu'elle veut, d'un seul coup.",
    },
    {
      type: "free",
      fen: "7k/8/8/8/8/2R5/8/K7 w - - 0 1",
      targets: ["c7"],
      par: 1,
      say: "Ramasse l'étoile avec ta tour. Un seul coup suffit.",
    },
    {
      type: "free",
      fen: "7k/8/8/8/8/2R5/8/K7 w - - 0 1",
      targets: ["c7", "f7", "f2"],
      par: 3,
      say: "Maintenant trois étoiles. Ramasse-les toutes, dans l'ordre que tu veux.",
      success: "Trois étoiles, trois coups. Voilà un coup de tour qui a du corps.",
    },
    {
      type: "say",
      fen: "7k/8/3P4/8/3R2p1/8/8/K7 w - - 0 1",
      marks: [{ from: "d4", to: "d5", color: "green" }, { from: "d4", to: "g4", color: "red" }],
      say: "La tour ne saute jamais. Devant ton pion, elle s'arrête. Devant une pièce adverse, elle peut la prendre.",
    },
    {
      type: "move",
      say: "Prends le pion noir avec ta tour.",
      solution: ["d4g4"],
      hint: "Le pion noir est sur la même rangée que ta tour.",
      wrong: { d4d5: "Ta tour avance, mais le pion noir t'attend en g4." },
      success: "Le pion quitte le plateau. Ta tour prend sa place.",
    },
    {
      type: "free",
      fen: "7k/8/8/1P6/8/8/1R6/K7 w - - 0 1",
      roles: ["rook"],
      targets: ["b7", "g7"],
      par: 3,
      say: "Ton pion bloque le chemin. Contourne-le pour ramasser les étoiles.",
    },
    {
      type: "quiz",
      fen: "7k/8/8/8/3R4/8/8/K7 w - - 0 1",
      say: "Sur un plateau vide, combien de cases une tour en d4 peut-elle atteindre ?",
      answers: [{ text: "14", correct: true }, { text: "8" }, { text: "7" }, { text: "28" }],
      explain: "Toujours 14 : 7 sur sa colonne, 7 sur sa rangée. Où qu'elle soit, si rien ne la gêne.",
    },
  ],
};

const bishop: Lesson = {
  id: "rules-bishop",
  title: "Le fou",
  summary: "Les diagonales, et une seule couleur de cases.",
  steps: [
    {
      type: "say",
      fen: "k7/8/8/8/3B4/8/8/7K w - - 0 1",
      marks: [
        { from: "d4", to: "h8", color: "green" },
        { from: "d4", to: "a1", color: "green" },
        { from: "d4", to: "a7", color: "green" },
        { from: "d4", to: "g1", color: "green" },
      ],
      say: "Le fou glisse en diagonale, aussi loin qu'il veut. Il reste toute sa vie sur la même couleur de cases.",
    },
    {
      type: "free",
      fen: "k7/8/8/8/8/8/8/2B4K w - - 0 1",
      targets: ["e3", "g5", "d8"],
      par: 3,
      say: "Ramasse les trois étoiles avec ton fou.",
    },
    {
      type: "quiz",
      fen: "k7/8/8/8/8/8/8/2B4K w - - 0 1",
      marks: [{ from: "c2", color: "yellow" }],
      say: "Ce fou en c1 pourra-t-il un jour aller en c2 ?",
      answers: [{ text: "Non, jamais", correct: true }, { text: "Oui, en deux coups" }, { text: "Oui, en un coup" }],
      explain: "c1 est foncée, c2 est claire. Le fou ne change jamais de couleur de cases.",
    },
    {
      type: "move",
      fen: "k7/6r1/8/8/8/8/1B6/7K w - - 0 1",
      say: "Une tour noire traîne sur ta diagonale. Prends-la.",
      solution: ["b2g7"],
      hint: "Suis la grande diagonale de ton fou, case après case.",
      success: "Une tour pour rien. Ton fou a bon nez.",
    },
    {
      type: "say",
      fen: "k7/8/8/8/8/8/8/2B2B1K w - - 0 1",
      marks: [{ from: "c1", color: "blue" }, { from: "f1", color: "blue" }],
      say: "Chaque camp a deux fous : un pour les cases claires, un pour les foncées. À deux, ils couvrent tout le plateau.",
    },
  ],
};

const queen: Lesson = {
  id: "rules-queen",
  title: "La dame",
  summary: "La tour et le fou réunis.",
  steps: [
    {
      type: "say",
      fen: "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
      marks: [
        { from: "d4", to: "d8", color: "green" },
        { from: "d4", to: "d1", color: "green" },
        { from: "d4", to: "a4", color: "green" },
        { from: "d4", to: "h4", color: "green" },
        { from: "d4", to: "h8", color: "green" },
        { from: "d4", to: "a1", color: "green" },
        { from: "d4", to: "a7", color: "green" },
        { from: "d4", to: "g1", color: "green" },
      ],
      say: "La dame, c'est la tour et le fou réunis : lignes droites et diagonales. La pièce la plus forte.",
    },
    {
      type: "free",
      fen: "k7/8/8/8/8/8/8/3Q3K w - - 0 1",
      targets: ["d4", "g7", "c3"],
      par: 3,
      say: "Ramasse les étoiles avec ta dame. Elle va vite, profites-en.",
    },
    {
      type: "move",
      fen: "k7/8/5n2/8/8/8/1Q6/7K w - - 0 1",
      say: "Prends le cavalier noir avec ta dame.",
      solution: ["b2f6"],
      hint: "La dame prend aussi en diagonale.",
      success: "Exactement. En diagonale, comme un fou.",
    },
    {
      type: "quiz",
      say: "Combien vaut la dame, en points ?",
      answers: [{ text: "9", correct: true }, { text: "3" }, { text: "5" }, { text: "1" }],
      explain: "Pion 1, cavalier et fou 3, tour 5, dame 9. Le roi, lui, n'a pas de prix.",
    },
    {
      type: "say",
      fen: START,
      marks: [{ from: "d1", color: "red" }],
      say: "Ne la sors pas trop tôt : elle se ferait chasser. Une grande bouteille, ça se garde pour le bon moment.",
    },
  ],
};

const king: Lesson = {
  id: "rules-king",
  title: "Le roi",
  summary: "Une case à la fois, et toujours à l'abri.",
  steps: [
    {
      type: "say",
      fen: "k7/8/8/8/4K3/8/8/8 w - - 0 1",
      marks: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"].map((s) => ({ from: s, color: "green" as const })),
      say: "Le roi se déplace d'une seule case, dans toutes les directions. Lent, mais c'est lui qu'il faut protéger.",
    },
    {
      type: "free",
      fen: "k7/8/8/8/8/8/8/4K3 w - - 0 1",
      roles: ["king"],
      targets: ["g4"],
      par: 3,
      say: "Emmène ton roi jusqu'à l'étoile. Une case à la fois.",
    },
    {
      type: "say",
      fen: "8/8/8/3k4/8/3K4/8/8 w - - 0 1",
      marks: [{ from: "c4", color: "red" }, { from: "d4", color: "red" }, { from: "e4", color: "red" }],
      say: "Les deux rois ne se touchent jamais : il reste toujours au moins une case entre eux. Les cases rouges sont interdites.",
    },
    {
      type: "move",
      fen: "k7/8/8/5p2/4p3/4K3/3p4/8 w - - 0 1",
      marks: [{ from: "e4", color: "red" }],
      say: "Le roi peut prendre, s'il ne se met pas en danger. Le pion e4 est protégé. Prends l'autre.",
      solution: ["e3d2"],
      hint: "Un pion noir est seul, tout près de ton roi, en bas.",
      success: "Bien. Le roi prend comme il se déplace : une case.",
    },
    {
      type: "quiz",
      say: "Peut-on prendre le roi adverse ?",
      answers: [
        { text: "Non : on le menace, mais on ne le prend jamais", correct: true },
        { text: "Oui, comme les autres pièces" },
        { text: "Seulement avec la dame" },
      ],
      explain: "On met le roi en échec, puis échec et mat. La partie s'arrête avant qu'il soit pris.",
    },
  ],
};

const knight: Lesson = {
  id: "rules-knight",
  title: "Le cavalier",
  summary: "Le saut en L, par-dessus tout le monde.",
  steps: [
    {
      type: "say",
      fen: "k7/8/8/8/3N4/8/8/7K w - - 0 1",
      marks: [
        { from: "d4", to: "e6", color: "green" },
        { from: "d4", to: "c6", color: "green" },
        { from: "d4", to: "f5", color: "green" },
        { from: "d4", to: "b3", color: "green" },
        ...["b5", "f3", "c2", "e2"].map((s) => ({ from: s, color: "green" as const })),
      ],
      say: "Le cavalier saute en L : deux cases tout droit, puis une sur le côté. C'est la seule pièce qui saute par-dessus les autres.",
    },
    {
      type: "free",
      fen: "k7/8/8/8/8/8/8/1N5K w - - 0 1",
      targets: ["c3", "e4", "f6"],
      par: 3,
      say: "Saute d'étoile en étoile avec ton cavalier.",
    },
    {
      type: "say",
      fen: START,
      marks: [{ from: "g1", to: "f3", color: "green" }, { from: "b1", to: "c3", color: "green" }],
      say: "Regarde : au début de la partie, il sort même de derrière ses pions. Personne d'autre ne sait faire ça.",
    },
    {
      type: "move",
      fen: "k7/8/8/8/8/5q2/6PP/6NK w - - 0 1",
      say: "La dame noire s'est approchée. Fais sauter ton cavalier pour la prendre.",
      solution: ["g1f3"],
      hint: "De g1, le cavalier saute en L vers f3.",
      wrong: { g2f3: "Ton pion pourrait la prendre aussi. Mais ici, je veux voir ton cavalier sauter !" },
      success: "Hop, par-dessus les pions. Une dame pour un saut, bel échange.",
    },
    {
      type: "quiz",
      say: "Quand un cavalier saute, sur quelle couleur de case arrive-t-il ?",
      answers: [{ text: "Toujours l'autre couleur", correct: true }, { text: "Toujours la même couleur" }, { text: "Ça dépend" }],
      explain: "Case claire, puis foncée, puis claire... Le cavalier change de couleur à chaque saut.",
    },
  ],
};

const pawn: Lesson = {
  id: "rules-pawn",
  title: "Le pion et la promotion",
  summary: "Un pas en avant, une prise en diagonale, et la transformation.",
  steps: [
    {
      type: "say",
      fen: "k7/8/8/8/8/8/4P3/7K w - - 0 1",
      marks: [{ from: "e2", to: "e3", color: "green" }, { from: "e2", to: "e4", color: "green" }],
      say: "Le pion avance tout droit, d'une case. Pour son tout premier pas, il peut avancer de deux.",
    },
    {
      type: "move",
      say: "Avance ton pion de deux cases.",
      solution: ["e2e4"],
      hint: "Depuis sa case de départ, le pion peut faire un grand pas.",
      wrong: { e2e3: "C'est permis, mais ce premier pas peut être double. Essaie deux cases." },
    },
    {
      type: "say",
      fen: "k7/8/8/3pp3/4P3/8/8/7K w - - 0 1",
      marks: [{ from: "e4", to: "d5", color: "red" }, { from: "e5", color: "yellow" }],
      say: "Le pion prend en diagonale, une case en avant. Jamais tout droit : le pion e5 le bloque.",
    },
    {
      type: "move",
      say: "Prends le pion noir.",
      solution: ["e4d5"],
      hint: "La prise du pion se fait en diagonale.",
      success: "Voilà. Les pions prennent en biais, comme des serveurs pressés.",
    },
    {
      type: "say",
      fen: "k7/4P3/8/8/8/8/8/7K w - - 0 1",
      marks: [{ from: "e7", to: "e8", color: "green" }],
      say: "Arrivé au bout, le pion se transforme : dame, tour, fou ou cavalier. On choisit presque toujours la dame.",
    },
    {
      type: "move",
      say: "Mène ton pion à la promotion.",
      solution: ["e7e8q|e7e8r|e7e8b|e7e8n"],
      hint: "Une case devant, c'est la dernière rangée.",
      success: "Une nouvelle pièce ! Et regarde : elle donne déjà échec au roi noir.",
    },
    {
      type: "free",
      fen: "8/8/8/8/7k/8/2P5/K7 w - - 0 1",
      roles: ["pawn", "queen"],
      targets: ["c8"],
      par: 5,
      say: "La course : amène ton pion jusqu'au bout du plateau. Le plus vite possible.",
      success: "Cinq coups, une dame. Ton pion a bien vieilli.",
    },
  ],
};

const capture: Lesson = {
  id: "rules-capture",
  title: "La prise",
  summary: "Prendre, et savoir ce que vaut chaque pièce.",
  steps: [
    {
      type: "say",
      fen: "7k/8/2p2p2/8/8/2R2p2/8/K7 w - - 0 1",
      marks: [{ from: "c3", to: "c6", color: "red" }],
      say: "Pour prendre, on va sur la case d'une pièce adverse : elle quitte le plateau. On ne prend jamais ses propres pièces.",
    },
    {
      type: "free",
      targets: ["c6", "f6", "f3"],
      roles: ["rook"],
      par: 3,
      say: "Mange tous les pions noirs avec ta tour.",
      success: "Plateau nettoyé. Pas une miette.",
    },
    {
      type: "say",
      fen: START,
      say: "Ce que vaut chaque pièce : pion 1, cavalier 3, fou 3, tour 5, dame 9. Le roi, lui, n'a pas de prix.",
    },
    {
      type: "move",
      fen: "k7/3p4/8/8/3R2r1/8/8/7K w - - 0 1",
      say: "Tu peux prendre deux pièces. Choisis la plus précieuse.",
      solution: ["d4g4"],
      hint: "Compte les points : un pion, ou une tour ?",
      wrong: { d4d7: "Un pion, c'est bien. Mais en g4, une tour vaut cinq pions !" },
    },
    {
      type: "move",
      fen: "k7/8/4p3/3n3b/8/8/8/3Q3K w - - 0 1",
      say: "Attention : une pièce protégée peut se venger. Prends celle qui est seule.",
      solution: ["d1h5"],
      hint: "Regarde qui protège chaque pièce noire. Le pion e6 garde d5.",
      wrong: { d1d5: "Aïe : le pion e6 reprend, et tu perds ta dame pour un cavalier." },
      success: "Le fou était seul. Personne ne peut te le reprendre.",
    },
  ],
};

const check: Lesson = {
  id: "rules-check",
  title: "L'échec",
  summary: "Le roi attaqué, et les trois façons de le sauver.",
  steps: [
    {
      type: "say",
      fen: "k3r3/8/8/8/8/8/8/4K3 w - - 0 1",
      marks: [{ from: "e8", to: "e1", color: "red" }],
      mood: "worried",
      say: "Quand le roi est attaqué, il est en échec. On doit réagir tout de suite, avant tout le reste.",
    },
    {
      type: "move",
      say: "Ton roi est en échec. Mets-le à l'abri, hors de la colonne de la tour.",
      solution: ["e1d1|e1d2|e1f1|e1f2"],
      hint: "Fais un pas de côté avec ton roi.",
      success: "À l'abri. Première façon de sortir d'échec : bouger le roi.",
    },
    {
      type: "move",
      fen: "k7/8/8/8/2BR4/8/5PPP/r5K1 w - - 0 1",
      marks: [{ from: "a1", to: "g1", color: "red" }],
      say: "Ici, ton roi ne peut pas bouger. Mets une pièce entre lui et la tour noire.",
      solution: ["d4d1|c4f1"],
      hint: "Une de tes pièces peut se glisser sur la première rangée.",
      success: "Bloqué. Deuxième façon : s'interposer.",
    },
    {
      type: "move",
      fen: "k7/8/8/8/8/5N2/5PPP/4r1K1 w - - 0 1",
      say: "Et la plus forte : prends la pièce qui fait échec.",
      solution: ["f3e1"],
      hint: "Ton cavalier atteint e1 d'un saut.",
      success: "Plus d'attaquant, plus d'échec. Et une tour en plus.",
    },
    {
      type: "quiz",
      say: "A-t-on le droit de laisser son roi en échec ?",
      answers: [{ text: "Jamais", correct: true }, { text: "Oui, si on prend une pièce" }, { text: "Oui, une fois par partie" }],
      explain: "C'est interdit. Un coup qui laisse son roi en échec n'est même pas un coup permis.",
    },
    {
      type: "move",
      fen: "4k3/8/8/8/8/8/8/R5K1 w - - 0 1",
      say: "À ton tour d'attaquer : donne échec au roi noir.",
      solution: ["a1a8|a1e1"],
      accept: "check",
      hint: "Ta tour peut viser le roi par sa rangée ou par sa colonne.",
      success: "Échec ! Le roi noir doit maintenant se sauver.",
    },
  ],
};

const mate: Lesson = {
  id: "rules-mate",
  title: "L'échec et mat",
  summary: "Le roi pris au piège : la partie est gagnée.",
  steps: [
    {
      type: "say",
      fen: "R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1",
      marks: [{ from: "a8", to: "g8", color: "red" }, { from: "f7", color: "yellow" }, { from: "g7", color: "yellow" }, { from: "h7", color: "yellow" }],
      say: "Échec et mat : le roi est en échec et ne peut pas s'en sortir. La partie est finie, c'est gagné.",
    },
    {
      type: "move",
      fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
      say: "À toi : donne le mat en un coup.",
      solution: ["a1a8"],
      accept: "mate",
      hint: "Les pions noirs enferment leur propre roi. Vise la dernière rangée.",
    },
    {
      type: "move",
      fen: "6k1/8/6K1/8/8/8/8/3Q4 w - - 0 1",
      say: "Ton roi aide ta dame. Trouve le mat.",
      solution: ["d1d8"],
      accept: "mate",
      hint: "Ton roi garde f7, g7 et h7. Il reste la dernière rangée.",
    },
    {
      type: "quiz",
      fen: "7k/6Q1/6K1/8/8/8/8/8 b - - 0 1",
      say: "Le roi noir est en échec. Est-ce mat ?",
      answers: [{ text: "Oui, c'est mat", correct: true }, { text: "Non, le roi prend la dame" }, { text: "Non, le roi va en h7" }],
      explain: "La dame est protégée par le roi blanc : impossible de la prendre. Et toutes les cases sont gardées.",
    },
    {
      type: "move",
      fen: "k7/7R/8/8/8/8/8/6RK w - - 0 1",
      say: "Deux tours qui se relaient : l'une ferme une rangée, l'autre frappe. Donne le mat.",
      solution: ["g1g8"],
      accept: "mate",
      hint: "La tour h7 ferme déjà la septième rangée.",
    },
    {
      type: "move",
      fen: "4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1",
      say: "Plus long : mat en deux coups. D'abord, enferme le roi sur sa dernière rangée.",
      solution: ["b1b7", "e8f8", "a2a8"],
      accept: "mate",
      hint: "Une tour sur la septième rangée, et le roi ne peut plus monter.",
      success: "L'escalier des tours : un grand classique. Il vieillira bien.",
    },
  ],
};

const castling: Lesson = {
  id: "rules-castling",
  title: "Le roque",
  summary: "Le seul coup où deux pièces bougent.",
  steps: [
    {
      type: "say",
      fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1",
      marks: [{ from: "e1", to: "g1", color: "green" }, { from: "h1", to: "f1", color: "blue" }],
      say: "Le roque : le roi va de deux cases vers une tour, et la tour saute de l'autre côté du roi.",
    },
    {
      type: "move",
      say: "Fais le petit roque, côté roi : glisse ton roi de deux cases vers la droite.",
      solution: ["e1g1"],
      hint: "Prends ton roi et pose-le en g1. La tour suit toute seule.",
      wrong: { e1c1: "C'est le grand roque. Ici, je veux le petit, côté roi." },
      success: "Le roi est au chaud, la tour est au centre. Deux pièces d'un coup.",
    },
    {
      type: "say",
      fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1",
      marks: [{ from: "e1", to: "c1", color: "green" }, { from: "a1", to: "d1", color: "blue" }],
      say: "Le grand roque se fait côté dame : le roi va en c1, la tour en d1.",
    },
    {
      type: "move",
      say: "Fais le grand roque.",
      solution: ["e1c1"],
      hint: "Le roi va de deux cases vers la gauche, en c1.",
      wrong: { e1g1: "Ça, c'est le petit roque. Le grand, c'est de l'autre côté." },
    },
    {
      type: "say",
      fen: "r3k2r/8/8/8/2b5/8/8/R3K2R w KQkq - 0 1",
      marks: [{ from: "c4", to: "f1", color: "red" }],
      say: "Interdit de roquer si le roi ou la tour a déjà bougé, si le roi est en échec, ou s'il passe sur une case attaquée.",
    },
    {
      type: "quiz",
      say: "Peux-tu faire le petit roque ici ?",
      answers: [
        { text: "Non : le roi passerait par f1, attaquée", correct: true },
        { text: "Oui, rien ne gêne" },
        { text: "Oui, mais seulement le grand roque" },
      ],
      explain: "Le fou noir surveille f1. Le roi ne traverse jamais une case attaquée.",
    },
    {
      type: "move",
      say: "Alors roque de l'autre côté.",
      solution: ["e1c1"],
      hint: "Côté dame, aucune case n'est attaquée.",
      success: "Bien vu. Quand une porte est fermée, on prend l'autre.",
    },
  ],
};

const enPassant: Lesson = {
  id: "rules-en-passant",
  title: "La prise en passant",
  summary: "La règle la plus étrange du jeu.",
  steps: [
    {
      type: "say",
      fen: "k7/3p4/8/4P3/8/8/8/7K b - - 0 1",
      play: ["d7d5"],
      marks: [{ from: "d7", to: "d5", color: "blue" }],
      say: "Le pion noir avance de deux cases et se pose juste à côté du tien, comme pour l'éviter.",
    },
    {
      type: "say",
      fen: "k7/8/8/3pP3/8/8/8/7K w - d6 0 2",
      marks: [{ from: "e5", to: "d6", color: "green" }, { from: "d5", color: "red" }],
      say: "Tu peux le prendre comme s'il n'avait avancé que d'une case : ton pion va en d6, et le pion d5 disparaît.",
    },
    {
      type: "move",
      fen: "k7/3p4/8/4P3/8/8/8/7K b - - 0 1",
      pre: ["d7d5"],
      say: "À toi : prends-le en passant !",
      solution: ["e5d6"],
      hint: "Ton pion va en diagonale, derrière le pion noir.",
      wrong: { e5e6: "Ton pion avance, mais l'occasion file. La prise en passant, c'est maintenant ou jamais." },
      success: "En passant ! Peu de joueurs débutants la connaissent.",
    },
    {
      type: "quiz",
      fen: "k7/8/8/3pP3/8/8/8/7K w - - 0 1",
      say: "Ce pion noir était déjà en d5 depuis longtemps. Peux-tu le prendre en passant ?",
      answers: [{ text: "Non, c'est trop tard", correct: true }, { text: "Oui, toujours" }],
      explain: "La prise en passant ne vaut qu'au coup juste après le double pas. Après, l'occasion est passée.",
    },
    {
      type: "move",
      fen: "k7/8/8/8/5p2/8/4P3/7K w - - 0 1",
      orientation: "black",
      pre: ["e2e4"],
      say: "Avec les noirs, cette fois. Le pion blanc vient de faire un double pas.",
      solution: ["f4e3"],
      hint: "Ton pion f4 prend en diagonale, vers e3.",
      success: "Parfait. Ça marche pour les deux camps.",
    },
  ],
};

const stalemate: Lesson = {
  id: "rules-stalemate",
  title: "Le pat",
  summary: "Aucun coup permis, pas d'échec : partie nulle.",
  steps: [
    {
      type: "say",
      fen: "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
      marks: [{ from: "g8", color: "red" }, { from: "g7", color: "red" }, { from: "h7", color: "red" }],
      mood: "worried",
      say: "Les noirs doivent jouer. Leur roi n'est pas en échec, mais n'a aucune case. C'est pat : la partie est nulle.",
    },
    {
      type: "quiz",
      say: "Les blancs ont une dame en plus. Qui gagne ?",
      answers: [{ text: "Personne : c'est nul", correct: true }, { text: "Les blancs" }, { text: "Les noirs" }],
      explain: "Le pat donne une partie nulle, même avec une dame en plus. Une victoire qui s'évapore.",
    },
    {
      type: "move",
      fen: "7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",
      say: "Donne le mat, sans faire pat !",
      solution: ["f1f8"],
      accept: "mate",
      hint: "Le roi noir doit être en échec. Vise la dernière rangée.",
      wrong: { f1f7: "Aïe, c'est pat ! Le roi noir n'a plus de case, mais il n'est pas en échec." },
    },
    {
      type: "say",
      fen: "5Q1k/8/6K1/8/8/8/8/8 b - - 0 1",
      mood: "happy",
      say: "Retiens bien : quand tu gagnes largement, vérifie toujours que le roi adverse peut encore bouger... jusqu'au mat.",
    },
  ],
};

// ---------------------------------------------------------------------------- Premières tactiques

const hanging: Lesson = {
  id: "tactics-hanging",
  title: "La pièce en prise",
  summary: "Repérer ce qui n'est pas défendu.",
  steps: [
    {
      type: "say",
      fen: "rnb1kbnr/pppp1ppp/8/4p1q1/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
      marks: [{ from: "g5", color: "red" }],
      say: "Une pièce en prise, c'est une pièce attaquée que personne ne défend. Une bouteille oubliée sur la table.",
    },
    {
      type: "move",
      say: "La dame noire est sortie trop tôt. Personne ne la défend. Prends-la.",
      solution: ["f3g5"],
      hint: "Ton cavalier f3 saute vers la dame.",
      wrong: { f3e5: "Un pion, c'est bien. Mais une dame entière t'attend en g5 !" },
      success: "Une dame dès le troisième coup. Voilà pourquoi on ne la sort pas trop tôt.",
    },
    {
      type: "say",
      fen: "3rk2r/ppp2ppp/2n5/3q4/8/2N5/PPP2PPP/R2QK2R w KQk - 0 1",
      marks: [{ from: "d8", to: "d5", color: "blue" }],
      say: "Ici, la dame noire est défendue par la tour d8. Si tu la prends, on te reprend. Alors compte les points.",
    },
    {
      type: "move",
      say: "Prends la dame noire avec la pièce qui vaut le moins.",
      solution: ["c3d5"],
      hint: "Un cavalier vaut 3, ta dame vaut 9.",
      wrong: { d1d5: "La tour reprend : dame contre dame, rien de gagné. Ton cavalier, lui, ne vaut que 3." },
      success: "Cavalier contre dame : 3 contre 9. Un échange qui a du corps.",
    },
    {
      type: "quiz",
      say: "Une pièce attaquée deux fois et défendue une seule fois est...",
      answers: [{ text: "En danger", correct: true }, { text: "À l'abri" }, { text: "Ça ne change rien" }],
      explain: "Compte les attaquants et les défenseurs. S'il y a plus d'attaquants, la pièce risque de tomber.",
    },
  ],
};

const fork: Lesson = {
  id: "tactics-fork",
  title: "La fourchette",
  summary: "Une pièce, deux cibles.",
  steps: [
    {
      type: "say",
      fen: "r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1",
      marks: [{ from: "c7", to: "a8", color: "red" }, { from: "c7", to: "e8", color: "red" }],
      say: "Une fourchette : une pièce qui attaque deux cibles à la fois. L'adversaire ne peut en sauver qu'une.",
    },
    {
      type: "move",
      fen: "r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
      say: "Trouve la fourchette du cavalier : attaque le roi et la tour en même temps.",
      solution: ["d5c7", "e8d7", "c7a8"],
      hint: "Cherche la case d'où ton cavalier touche e8 et a8.",
      success: "Le roi devait fuir, la tour tombe. La fourchette, c'est ça.",
    },
    {
      type: "say",
      fen: "4k3/8/8/2n1b3/8/3PP3/8/4K3 w - - 0 1",
      marks: [{ from: "d4", to: "c5", color: "red" }, { from: "d4", to: "e5", color: "red" }],
      say: "Le pion aussi sait fourcher : il attaque en diagonale des deux côtés.",
    },
    {
      type: "move",
      say: "Trouve la fourchette de pion.",
      solution: ["d3d4"],
      hint: "Un pion en d4 toucherait c5 et e5.",
      success: "Un petit pion contre deux pièces. Le meilleur rapport qualité-prix.",
    },
    {
      type: "move",
      fen: "6k1/8/8/8/8/8/r7/3Q2K1 w - - 0 1",
      say: "La dame adore les fourchettes. Donne échec au roi en attaquant la tour.",
      solution: ["d1d5|d1b3", "g8h8", "d5a2|b3a2"],
      hint: "Une case sur la diagonale du roi... qui voit aussi a2.",
      wrong: { d1d8: "Échec, mais la tour reste tranquille. Il faut attaquer les deux." },
      success: "Échec, puis la tour. Une fourchette de dame.",
    },
    {
      type: "quiz",
      say: "Pourquoi une fourchette gagne-t-elle souvent une pièce ?",
      answers: [
        { text: "L'adversaire ne joue qu'un coup : il ne sauve qu'une pièce", correct: true },
        { text: "Parce que le cavalier vaut plus" },
        { text: "Parce que c'est toujours échec" },
      ],
      explain: "Un coup pour l'adversaire, deux menaces pour toi. Une des deux passe.",
    },
  ],
};

const pin: Lesson = {
  id: "tactics-pin",
  title: "Le clouage",
  summary: "Une pièce qui ne peut plus bouger.",
  steps: [
    {
      type: "say",
      fen: "4k3/8/2n5/1B6/8/8/8/4K3 w - - 0 1",
      marks: [{ from: "b5", to: "e8", color: "red" }],
      say: "Un clouage : le cavalier protège son roi, derrière lui. S'il bouge, le roi serait en échec. Il est cloué.",
    },
    {
      type: "move",
      fen: "4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1",
      say: "Cloue le cavalier noir contre son roi.",
      solution: ["f1b5"],
      hint: "Ton fou doit se placer sur la diagonale qui passe par c6 et e8.",
      success: "Cloué. Le cavalier ne peut plus bouger.",
    },
    {
      type: "move",
      fen: "4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1",
      say: "Le cavalier est cloué. Attaque-le avec ton pion : il ne pourra pas s'enfuir.",
      solution: ["d4d5"],
      hint: "Ton pion d4 peut avancer et viser c6.",
      success: "Le cavalier est perdu : s'il bouge, son roi serait en échec.",
    },
    {
      type: "say",
      fen: "4r1k1/8/8/8/4n3/8/5P2/4R1K1 w - - 0 1",
      marks: [{ from: "e1", to: "e8", color: "red" }],
      say: "Si c'est une tour derrière, la pièce clouée a le droit de bouger... mais elle le regrettera.",
    },
    {
      type: "move",
      say: "Le cavalier e4 cache la tour e8. Attaque-le.",
      solution: ["f2f3"],
      hint: "Un de tes pions peut toucher e4.",
      success: "S'il fuit, tu prends la tour e8. S'il reste, tu prends le cavalier.",
    },
    {
      type: "quiz",
      say: "Une pièce clouée contre son roi peut-elle bouger ?",
      answers: [{ text: "Non, son roi serait en échec", correct: true }, { text: "Oui, si elle prend" }, { text: "Oui, d'une case" }],
      explain: "Jamais : aucun coup ne doit laisser son roi en échec. Le clouage contre le roi est absolu.",
    },
  ],
};

const discovered: Lesson = {
  id: "tactics-double-attack",
  title: "L'attaque double",
  summary: "Deux menaces d'un seul coup.",
  steps: [
    {
      type: "say",
      fen: "r3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1",
      marks: [{ from: "e1", to: "e8", color: "blue" }, { from: "e4", color: "yellow" }],
      say: "Une attaque double peut venir de deux pièces : tu en bouges une, et celle de derrière attaque à son tour.",
    },
    {
      type: "move",
      say: "Bouge ton fou : la tour donne échec, et le fou attaque la tour a8.",
      solution: ["e4b7|e4c6", "e8d8", "b7a8|c6a8"],
      hint: "Ton fou doit viser a8 en quittant la colonne e.",
      success: "Échec à la découverte. Le roi fuit, la tour tombe.",
    },
    {
      type: "move",
      fen: "6k1/5ppp/8/b6n/8/8/5PPP/3Q2K1 w - - 0 1",
      say: "Deux pièces noires ne sont pas défendues. Attaque-les toutes les deux avec ta dame.",
      solution: ["d1d5"],
      hint: "Le fou a5 et le cavalier h5 sont sur la même rangée.",
      wrong: { d1d8: "Échec, oui... mais le fou a5 prend ta dame en d8 !" },
      success: "Deux cibles, un seul coup pour se défendre. Une des deux tombera.",
    },
    {
      type: "say",
      fen: "6k1/5ppp/8/b2Q3n/8/8/5PPP/6K1 b - - 1 1",
      marks: [{ from: "d5", to: "a5", color: "red" }, { from: "d5", to: "h5", color: "red" }],
      say: "Retiens : une menace se pare, deux menaces se paient. Avant chaque coup, cherche ce qui attaque deux choses.",
    },
    {
      type: "quiz",
      say: "Qu'est-ce qu'une attaque à la découverte ?",
      answers: [
        { text: "Bouger une pièce pour libérer l'attaque d'une autre", correct: true },
        { text: "Attaquer une pièce cachée" },
        { text: "Un échec avec le cavalier" },
      ],
      explain: "La pièce qui bouge crée sa propre menace, et celle de derrière attaque aussi. Deux coups en un.",
    },
  ],
};

const backRank: Lesson = {
  id: "tactics-back-rank",
  title: "Le mat du couloir",
  summary: "Le roi enfermé derrière ses pions.",
  steps: [
    {
      type: "say",
      fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
      marks: [{ from: "d1", to: "d8", color: "red" }],
      say: "Le roi a roqué, ses pions sont restés devant lui... il est enfermé. Une tour sur la dernière rangée, et c'est mat.",
    },
    {
      type: "move",
      say: "Mat en un !",
      solution: ["d1d8"],
      accept: "mate",
      hint: "La huitième rangée n'est gardée par personne.",
    },
    {
      type: "move",
      fen: "r2r2k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1",
      say: "Ici, la tour d8 garde la rangée. Élimine-la d'abord : mat en deux.",
      solution: ["d2d8", "a8d8", "d1d8"],
      accept: "mate",
      hint: "Tes deux tours sont alignées. La première prend, la seconde finit.",
      success: "Deux tours alignées, le couloir est forcé. Grand cru.",
    },
    {
      type: "say",
      fen: "6k1/5pp1/7p/8/8/7P/5PP1/6K1 w - - 0 1",
      marks: [{ from: "h2", color: "green" }, { from: "h7", color: "green" }],
      say: "Pour s'en protéger : un pion avancé devant le roi, et il peut respirer. Comme une bouteille, il faut le laisser respirer.",
    },
    {
      type: "move",
      fen: "3r2k1/5ppp/8/8/Q7/8/5PPP/6K1 w - - 0 1",
      marks: [{ from: "d8", to: "d1", color: "red" }],
      mood: "worried",
      say: "Les noirs menacent Td1, mat du couloir. Donne de l'air à ton roi.",
      solution: ["h2h3|g2g3|h2h4|g2g4|f2f3|f2f4"],
      hint: "Avance un pion devant ton roi pour lui ouvrir une case.",
      wrong: { a4d1: "Ta dame bloque, mais la tour la prend : Txd1, et c'est mat quand même.", a4d4: "La tour prend ta dame en d4. Trop cher." },
      success: "Ton roi respire. La menace tombe à l'eau.",
    },
  ],
};

// ---------------------------------------------------------------------------- Catalogue

/** A course announced in the catalogue, without lessons yet. */
const soon = (id: string, title: string, description: string, level: Course["level"], category: Course["category"]): Course => ({
  id,
  title,
  description,
  level,
  category,
  lessons: [],
  soon: true,
});

export const COURSES: Course[] = [
  {
    id: "learn-to-play",
    title: "Apprendre à jouer",
    description: "Les pièces, la prise, l'échec et le mat, et les règles spéciales. Tout pour jouer ta première partie.",
    level: "learn",
    category: "rules",
    lessons: [board, rook, bishop, queen, king, knight, pawn, capture, check, mate, castling, enPassant, stalemate],
  },
  {
    id: "first-tactics",
    title: "Premières tactiques",
    description: "Les coups qui gagnent du matériel : pièce en prise, fourchette, clouage, attaque double, mat du couloir.",
    level: "beginner",
    category: "tactics",
    lessons: [hanging, fork, pin, discovered, backRank],
  },
  soon("opening-principles", "Bien commencer une partie", "Le centre, le développement, le roque : les trois idées de toute ouverture.", "beginner", "openings"),
  soon("basic-endgames", "Finales de base", "Mater avec la dame, avec la tour, et pousser un pion jusqu'au bout.", "beginner", "endgames"),
  soon("italian", "L'italienne et la française", "Les deux ouvertures préférées de Maître Aurèle, coup par coup.", "intermediate", "openings"),
  soon("middlegame-plans", "Trouver un plan", "Que faire quand il n'y a rien à prendre ?", "intermediate", "middlegame"),
  soon("combinations", "Combinaisons", "Sacrifices, déviations et attraction : les tactiques en plusieurs coups.", "advanced", "tactics"),
  soon("pawn-structures", "Structures de pions", "Pions isolés, doublés, passés : lire une position à ses pions.", "advanced", "strategy"),
  soon("rook-endgames", "Finales de tours", "Lucena, Philidor et les autres. Les finales les plus fréquentes.", "expert", "endgames"),
  soon("prophylaxis", "La prophylaxie", "Empêcher les plans adverses avant qu'ils naissent.", "expert", "strategy"),
];

export function findLesson(lessonId: string): { course: Course; lesson: Lesson; index: number } | null {
  for (const course of COURSES) {
    const index = course.lessons.findIndex((l) => l.id === lessonId);
    if (index >= 0) return { course, lesson: course.lessons[index]!, index };
  }
  return null;
}
