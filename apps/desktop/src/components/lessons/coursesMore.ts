/**
 * The courses after the first two: openings, endgames, plans, combinations, structures,
 * rook endgames and prophylaxis. Tactical exercises are real Lichess puzzles (CC0, ids noted);
 * every move is checked by the validation test and against Stockfish.
 */
import type { Course, Lesson, MoveStep } from "./types";

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

/** A Lichess puzzle as a lesson step: its first move is the opponent's, played before. */
function puzzle(
  p: { fen: string; pre: string; sol: string[]; side: "white" | "black" },
  say: string,
  hint: string,
  success: string,
  mate = false,
): MoveStep {
  return {
    type: "move",
    fen: p.fen,
    pre: [p.pre],
    solution: p.sol,
    orientation: p.side,
    say,
    hint,
    success,
    ...(mate ? { accept: "mate" as const } : {}),
  };
}

// =============================================================== Bien commencer une partie

const center: Lesson = {
  id: "opening-center",
  title: "Le centre",
  summary: "Les quatre cases qui comptent le plus.",
  steps: [
    {
      type: "say",
      fen: START,
      marks: [{ from: "d4" }, { from: "e4" }, { from: "d5" }, { from: "e5" }],
      say: "Les quatre cases du milieu : d4, e4, d5, e5. Qui tient le centre a plus de place pour ses pièces.",
    },
    {
      type: "move",
      fen: START,
      say: "Premier coup : avance un pion au centre, de deux cases.",
      solution: ["e2e4|d2d4"],
      hint: "Le pion e2 ou le pion d2.",
      wrong: { a2a4: "Un pion au bord ne contrôle presque rien. Vise le milieu.", h2h4: "Le bord, c'est pour les tonneaux. Vise le centre." },
      success: "Un pion au centre, et deux diagonales qui s'ouvrent pour la dame et le fou.",
    },
    {
      type: "say",
      fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
      marks: [{ from: "e4", to: "d5", color: "green" }, { from: "e5", to: "d4", color: "red" }],
      say: "Les noirs font pareil. Chacun pose son pion, chacun regarde le centre de l'autre.",
    },
    {
      type: "quiz",
      say: "Pourquoi jouer au centre au début ?",
      answers: [
        { text: "Pour donner de la place et des cases à ses pièces", correct: true },
        { text: "Pour attaquer le roi tout de suite" },
        { text: "Parce que les pions du bord sont interdits" },
      ],
      explain: "Le centre, c'est l'espace. Une pièce au centre voit plus de cases qu'une pièce au bord.",
    },
  ],
};

const develop: Lesson = {
  id: "opening-develop",
  title: "Sortir ses pièces",
  summary: "Cavaliers et fous d'abord, une pièce à la fois.",
  steps: [
    {
      type: "say",
      fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
      marks: [{ from: "g1", to: "f3", color: "green" }, { from: "b1", to: "c3", color: "green" }, { from: "f1", to: "c4", color: "green" }],
      say: "Ensuite, on sort les pièces : les cavaliers et les fous. Chaque coup doit amener une nouvelle pièce.",
    },
    {
      type: "move",
      say: "Sors une pièce mineure vers le centre.",
      solution: ["g1f3|b1c3|f1c4"],
      hint: "Un cavalier ou un fou, vers le milieu du plateau.",
      wrong: {
        d1h5: "La dame sort trop tôt : les cavaliers et les fous adverses vont la chasser.",
        g1h3: "Un cavalier au bord voit quatre cases au lieu de huit. Vise f3.",
      },
      success: "Une pièce de plus en jeu. Et le cavalier f3 attaque déjà le pion e5.",
    },
    {
      type: "move",
      fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
      say: "Les noirs défendent e5 avec leur cavalier. Sors une autre pièce, pas la même.",
      solution: ["f1c4|f1b5|b1c3"],
      hint: "Le fou f1 ou le cavalier b1.",
      wrong: { f3g5: "Ce cavalier a déjà bougé. Deux coups pour une pièce, c'est une pièce de retard." },
      success: "Deux pièces sorties, et bientôt le roque.",
    },
    {
      type: "quiz",
      say: "Quelles pièces sort-on d'habitude en premier ?",
      answers: [
        { text: "Les cavaliers et les fous", correct: true },
        { text: "La dame, la pièce la plus forte" },
        { text: "Les tours, pour tenir le centre" },
      ],
      explain: "Les pièces mineures d'abord. La dame et les tours attendent que le plateau s'ouvre.",
    },
  ],
};

const castleEarly: Lesson = {
  id: "opening-castle",
  title: "Roquer tôt",
  summary: "Mettre le roi à l'abri et relier les tours.",
  steps: [
    {
      type: "say",
      fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
      marks: [{ from: "c5", to: "f2", color: "red" }, { from: "e1", color: "yellow" }],
      mood: "worried",
      say: "Un roi qui reste au centre prend les coups. Le fou c5 vise déjà f2, juste à côté.",
    },
    {
      type: "move",
      say: "Les cases entre ton roi et ta tour sont libres. Roque !",
      solution: ["e1g1"],
      hint: "Le roi va de deux cases vers la tour h1.",
      success: "Le roi est à l'abri, et ta tour arrive au centre.",
    },
    {
      type: "move",
      fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 0 5",
      orientation: "black",
      say: "Côté noir maintenant. Mets ton roi à l'abri lui aussi.",
      solution: ["e8g8"],
      hint: "Petit roque : le roi va en g8.",
      success: "Les deux rois sont au chaud. La partie peut commencer pour de vrai.",
    },
    {
      type: "quiz",
      say: "Pourquoi roque-t-on tôt ?",
      answers: [
        { text: "Pour abriter le roi et sortir une tour", correct: true },
        { text: "Pour gagner un pion" },
        { text: "Parce qu'on n'a plus le droit après le 10e coup" },
      ],
      explain: "Le roque fait deux choses d'un coup : le roi part du centre, la tour y arrive.",
    },
  ],
};

const openingTraps: Lesson = {
  id: "opening-traps",
  title: "Les pièges de l'ouverture",
  summary: "Le coup du berger, et la case f7.",
  steps: [
    {
      type: "say",
      fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
      orientation: "black",
      marks: [{ from: "h5", to: "f7", color: "red" }, { from: "c4", to: "f7", color: "red" }],
      mood: "worried",
      say: "Le coup du berger : la dame et le fou visent f7, défendu seulement par le roi.",
    },
    {
      type: "move",
      orientation: "black",
      say: "Défends f7 sans perdre de temps.",
      solution: ["g7g6|d8e7|d8f6"],
      hint: "Ta dame peut garder f7, ou un pion peut chasser la dame blanche.",
      wrong: { g8f6: "Cf6 ?? attaque la dame, mais Dxf7, c'est mat. Le berger a gagné." },
      success: "f7 tient. Et la dame blanche, sortie trop tôt, va devoir reculer.",
    },
    // Lichess RB6LF (749)
    puzzle(
      { fen: "r1bqk2r/pp1p1ppp/2n5/3Qp3/2B1n3/5N2/PPP2RPP/RNB3K1 b kq - 0 8", pre: "e4f2", sol: ["d5f7"], side: "white" },
      "Les noirs ont oublié f7. Punis-les.",
      "La dame et le fou visent la même case.",
      "Mat. La case f7 ne pardonne pas.",
      true,
    ),
    // Lichess 93M9P (964)
    puzzle(
      { fen: "rnb1k2r/pp2ppbp/1qp3p1/3p4/2P1n3/1P1P1NP1/PB2PPBP/RN1QK2R w KQkq - 1 8", pre: "b2g7", sol: ["b6f2"], side: "black" },
      "Chez les blancs, c'est f2 la case faible. Mat en un.",
      "Ta dame et ton cavalier e4 regardent tous les deux f2.",
      "Mat en f2. Les blancs ont pris un fou et oublié leur roi.",
      true,
    ),
    {
      type: "quiz",
      say: "Quelle case est la plus fragile des noirs au début ?",
      answers: [{ text: "f7", correct: true }, { text: "e5" }, { text: "a7" }],
      explain: "f7 n'est défendu que par le roi. Chez les blancs, c'est f2.",
    },
  ],
};

// ======================================================================= Finales de base

const queenMate: Lesson = {
  id: "endgame-queen-mate",
  title: "Mater avec la dame",
  summary: "Pousser le roi au bord, et attention au pat.",
  steps: [
    {
      type: "say",
      fen: "8/8/8/4k3/8/8/8/K6Q w - - 0 1",
      marks: [{ from: "h1", to: "e4", color: "blue" }],
      say: "Dame et roi contre roi : on gagne toujours. La dame enferme le roi, ton roi vient l'aider.",
    },
    {
      type: "move",
      fen: "k7/8/1K6/8/8/8/7Q/8 w - - 0 1",
      say: "Le roi noir est au coin. Mat en un.",
      solution: ["h2h8"],
      accept: "mate",
      hint: "Ta dame peut donner échec sur toute la 8e rangée.",
      success: "Mat. Le roi blanc garde a7 et b7, la dame fait le reste.",
    },
    {
      type: "move",
      fen: "k7/8/2K5/8/8/8/8/1Q6 w - - 0 1",
      mood: "worried",
      say: "Attention au pat ! Trouve le mat, pas le coup qui bloque tout.",
      solution: ["b1b7"],
      accept: "mate",
      hint: "Une case collée au roi noir, protégée par ton roi.",
      wrong: { b1b6: "Pat ! Le roi noir n'a plus de coup mais n'est pas en échec. C'est nulle." },
      success: "Mat, défendu par ton roi. Pas de pat cette fois.",
    },
    {
      type: "quiz",
      say: "Le pat, c'est quand le roi...",
      answers: [
        { text: "n'est pas en échec mais ne peut plus bouger", correct: true },
        { text: "est en échec et ne peut plus bouger" },
        { text: "a perdu toutes ses pièces" },
      ],
      explain: "Pas d'échec, pas de coup légal : partie nulle. Laisse toujours une case au roi avant de mater.",
    },
    {
      type: "game",
      fen: "8/8/8/4k3/8/8/8/K6Q w - - 0 1",
      mood: "happy",
      say: "À toi pour de vrai : le bot défend son roi. Mate-le en 15 coups au plus, sans pat !",
      goal: "mate",
      moves: 15,
      botElo: 1500,
      success: "Mat contre un vrai adversaire. Cette finale est à toi.",
    },
  ],
};

const rookMate: Lesson = {
  id: "endgame-rook-mate",
  title: "Mater avec la tour",
  summary: "La tour coupe, le roi pousse.",
  steps: [
    {
      type: "say",
      fen: "8/8/8/3k4/8/8/8/R3K3 w - - 0 1",
      marks: [{ from: "a1", to: "a8", color: "blue" }],
      say: "Avec une tour, il faut ton roi en face du roi adverse. La tour coupe une rangée, ton roi le repousse.",
    },
    {
      type: "move",
      fen: "k7/8/1K6/8/8/8/8/7R w - - 0 1",
      say: "Les rois sont face à face. Mat en un.",
      solution: ["h1h8"],
      accept: "mate",
      hint: "La 8e rangée est libre.",
      success: "Mat du bord : ton roi tient la 7e rangée, la tour la 8e.",
    },
    {
      type: "move",
      fen: "6k1/8/6K1/8/8/8/8/R7 w - - 0 1",
      say: "Même idée, de l'autre côté.",
      solution: ["a1a8"],
      accept: "mate",
      hint: "Ta tour remonte jusqu'en haut.",
      success: "Mat. Le schéma est toujours le même.",
    },
    // Lichess CCe77 (625)
    puzzle(
      { fen: "1k6/p5R1/2K5/7p/2P5/8/P3r2P/8 b - - 2 40", pre: "e2a2", sol: ["g7g8"], side: "white" },
      "En vraie partie maintenant. Les noirs viennent de prendre un pion. Mat en un.",
      "Ton roi garde déjà b7 et c7.",
      "Mat. Même avec des pions partout, le dessin ne change pas.",
      true,
    ),
    {
      type: "game",
      fen: "8/8/8/3k4/8/8/8/R3K3 w - - 0 1",
      mood: "happy",
      say: "Mini-partie : mate le bot avec roi et tour, en 25 coups au plus. La tour coupe, le roi pousse.",
      goal: "mate",
      moves: 25,
      botElo: 1500,
      success: "Mat à la tour ! Tu sais maintenant gagner ces finales.",
    },
  ],
};

const square: Lesson = {
  id: "endgame-square",
  title: "La règle du carré",
  summary: "Le roi rattrape-t-il le pion ?",
  steps: [
    {
      type: "say",
      fen: "8/8/8/P4k2/8/8/8/7K w - - 0 1",
      marks: [{ from: "a5" }, { from: "d5" }, { from: "d8" }, { from: "a8" }],
      say: "Trace un carré du pion jusqu'à la dernière rangée : a5, d5, d8, a8. Si le roi n'y entre pas, le pion passe.",
    },
    {
      type: "move",
      say: "Le roi noir est en f5, hors du carré. Fonce !",
      solution: ["a5a6"],
      hint: "Ton roi est trop loin pour aider. Le pion y va seul.",
      success: "Le carré rétrécit à chaque pas. Le roi noir ne le rattrapera jamais.",
    },
    {
      type: "quiz",
      fen: "8/8/8/P2k4/8/8/8/7K w - - 0 1",
      say: "Et si le roi noir est en d5, le pion peut-il aller à dame tout seul ?",
      answers: [
        { text: "Non, le roi est dans le carré", correct: true },
        { text: "Oui, il avance trop vite" },
        { text: "Oui, si les blancs jouent d'abord" },
      ],
      explain: "d5 est dans le carré a5-d8. Le roi noir rattrapera le pion, même si les blancs jouent en premier.",
    },
    {
      type: "quiz",
      say: "Le roi blanc peut-il aider le pion à gagner du temps ?",
      answers: [
        { text: "Non, il est bien trop loin du pion", correct: true },
        { text: "Oui, un roi arrive toujours à temps" },
        { text: "Oui, s'il avance vers le pion noir" },
      ],
      explain: "Compte les coups : le roi h1 ne rattrape rien. Le carré te dit tout de suite si le pion passe seul.",
    },
  ],
};

const kingInFront: Lesson = {
  id: "endgame-king-front",
  title: "Le roi devant le pion",
  summary: "Roi et pion contre roi.",
  steps: [
    {
      type: "say",
      fen: "4k3/8/8/4K3/4P3/8/8/8 w - - 0 1",
      marks: [{ from: "e5", to: "e6", color: "green" }],
      say: "Roi et pion contre roi : le roi doit passer devant son pion. Un roi derrière le pion ne gagne rien.",
    },
    {
      type: "move",
      say: "Avance ton roi sur la 6e rangée, devant le pion.",
      solution: ["e5e6|e5d6|e5f6"],
      hint: "Ton roi monte d'une case, juste devant ou à côté.",
      success: "Roi sur la 6e rangée, devant son pion : c'est gagné, quoi que fassent les noirs.",
    },
    // Lichess Xb8Z1 (1375)
    puzzle(
      { fen: "8/8/5kp1/7p/5P1P/6K1/8/8 w - - 3 63", pre: "g3f3", sol: ["f6f5", "f3g3", "f5e4"], side: "black" },
      "Une vraie finale de pions. Ton roi doit être le plus actif.",
      "Avance ton roi, il veut le pion f4.",
      "Le roi noir entre partout. En finale, le roi est une pièce d'attaque.",
    ),
    {
      type: "quiz",
      say: "En finale, le roi doit...",
      answers: [
        { text: "monter au centre et attaquer", correct: true },
        { text: "rester caché derrière ses pions" },
        { text: "attendre que l'adversaire joue" },
      ],
      explain: "Quand les dames sont parties, le roi ne craint plus le mat. Il devient une pièce forte.",
    },
    {
      type: "game",
      fen: "4k3/8/8/4K3/4P3/8/8/8 w - - 0 1",
      mood: "happy",
      say: "Mini-partie : fais une dame avec ce pion, en 12 coups au plus. Le bot va tout faire pour l'arrêter.",
      goal: "promote",
      moves: 12,
      botElo: 1500,
      success: "Dame ! Le roi devant le pion, et le tour est joué.",
    },
  ],
};

// ============================================================= L'italienne et la française

const italian: Lesson = {
  id: "italian-moves",
  title: "L'italienne",
  summary: "1.e4 e5 2.Cf3 Cc6 3.Fc4.",
  steps: [
    {
      type: "say",
      fen: START,
      play: ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4"],
      say: "L'italienne, la plus vieille bouteille de la cave : le centre, un cavalier, puis le fou en c4 qui vise f7.",
    },
    {
      type: "move",
      fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
      say: "Joue le coup de l'italienne.",
      solution: ["f1c4"],
      hint: "Le fou f1 vise la case f7.",
      wrong: { f1b5: "Fb5, c'est l'espagnole. Une belle bouteille, mais pas celle d'aujourd'hui." },
      success: "Le fou italien est en place, braqué sur f7.",
    },
    {
      type: "move",
      fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
      orientation: "black",
      say: "Côté noir : réponds en sortant une pièce.",
      solution: ["f8c5|g8f6"],
      hint: "Ton fou en c5 comme les blancs, ou ton cavalier en f6.",
      success: "Fc5, c'est le Giuoco Piano. Cf6, les deux cavaliers. Deux bons choix.",
    },
    {
      type: "quiz",
      say: "Que vise le fou blanc en c4 ?",
      answers: [{ text: "La case f7", correct: true }, { text: "La dame noire" }, { text: "Le pion e5" }],
      explain: "f7, défendu seulement par le roi. Toute l'italienne tourne autour de cette case.",
    },
  ],
};

const italianPlan: Lesson = {
  id: "italian-plan",
  title: "Le plan c3 et d4",
  summary: "Préparer d4 pour prendre le centre.",
  steps: [
    {
      type: "say",
      fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
      marks: [{ from: "c3", color: "green" }, { from: "d4", color: "green" }],
      say: "Le plan blanc : c3 d'abord, puis d4. Deux pions au centre, et le fou c5 devra reculer.",
    },
    {
      type: "move",
      say: "Prépare d4.",
      solution: ["c2c3"],
      hint: "Un pion qui soutiendra d4.",
      wrong: { b2b4: "Le gambit Evans ! Joli, mais c'est pour un autre cours." },
      success: "c3 : le pion d4 aura un soutien.",
    },
    {
      type: "move",
      fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
      say: "Les noirs attaquent e4. Avance au centre.",
      solution: ["d2d4|d2d3"],
      hint: "Le pion d2.",
      success: "d4 frappe le centre, d3 le tient calmement. Les deux se jouent chez les maîtres.",
    },
    {
      type: "quiz",
      say: "À quoi sert c3 dans l'italienne ?",
      answers: [
        { text: "À préparer d4", correct: true },
        { text: "À attaquer le cavalier c6" },
        { text: "À ouvrir la colonne c pour la tour" },
      ],
      explain: "Avec c3, le pion d4 sera défendu. Sans c3, d4 se ferait prendre.",
    },
  ],
};

const defendF7: Lesson = {
  id: "italian-f7",
  title: "Défendre f7",
  summary: "Quand le cavalier saute en g5.",
  steps: [
    {
      type: "say",
      fen: "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
      orientation: "black",
      marks: [{ from: "g5", to: "f7", color: "red" }, { from: "c4", to: "f7", color: "red" }],
      mood: "worried",
      say: "Le cavalier g5 et le fou c4 attaquent f7. Cxf7 ferait une fourchette sur ta dame et ta tour.",
    },
    {
      type: "move",
      orientation: "black",
      say: "Coupe la diagonale du fou.",
      solution: ["d7d5"],
      hint: "Un pion du centre peut se placer entre c4 et f7.",
      wrong: { h7h6: "Trop lent : Cxf7 fourchette dame et tour." },
      success: "d5 ! Le fou ne voit plus f7. Les noirs donnent un pion, mais gagnent du temps.",
    },
    // Lichess sRp20 (1467)
    puzzle(
      { fen: "r2qk2r/ppp1np1p/3p1p2/2b1N3/2BpP1b1/P7/1PP2PPP/R1BQ1RK1 b kq - 1 10", pre: "g4d1", sol: ["c4f7", "e8f8", "c1h6"], side: "white" },
      "Les noirs ont pris ta dame. Mais f7 est faible : mat en deux.",
      "Commence par un échec sur f7.",
      "Fxf7+, puis Fh6 mat. La dame valait moins que f7.",
      true,
    ),
    {
      type: "quiz",
      say: "Dans l'italienne, quelle case faut-il surveiller chez soi ?",
      answers: [
        { text: "f7 côté noir, f2 côté blanc", correct: true },
        { text: "a7 côté noir, a2 côté blanc" },
        { text: "e5 côté noir, e4 côté blanc" },
      ],
      explain: "Les deux cases défendues seulement par le roi. Le premier coup d'œil, c'est pour elles.",
    },
  ],
};

const french: Lesson = {
  id: "french-defense",
  title: "La française",
  summary: "1.e4 e6 2.d4 d5 et la chaîne de pions.",
  steps: [
    {
      type: "say",
      fen: START,
      play: ["e2e4", "e7e6", "d2d4", "d7d5"],
      say: "La française : e6, puis d5. Un vin solide, qui se garde longtemps. Les noirs attaquent e4 tout de suite.",
    },
    {
      type: "move",
      fen: "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
      orientation: "black",
      say: "Les blancs ont pris le centre. Attaque e4.",
      solution: ["d7d5"],
      hint: "Ton pion d7 avance de deux cases, soutenu par e6.",
      success: "d5, soutenu par e6. C'est toute l'idée de la française.",
    },
    {
      type: "move",
      fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
      orientation: "black",
      marks: [{ from: "d4", color: "red" }],
      say: "Les blancs avancent e5. Attaque la base de leur chaîne de pions.",
      solution: ["c7c5"],
      hint: "La base, c'est d4. Quel pion peut le toucher ?",
      wrong: { f7f6: "Possible plus tard. D'abord la base de la chaîne : d4." },
      success: "c5 ! On attaque une chaîne par sa base, pas par sa tête.",
    },
    // Lichess 1kWp8 (1289)
    puzzle(
      { fen: "r1bqk1nr/pp3ppp/4p3/3p4/1b1PP3/5P2/PP1N2PP/R1BQKB1R b KQkq - 0 8", pre: "d5e4", sol: ["d1a4", "c8d7", "a4b4"], side: "white" },
      "Une française en vraie partie. Le fou b4 n'est pas défendu.",
      "Ta dame peut donner échec en attaquant b4.",
      "Échec, puis le fou. La fourchette de dame, toujours elle.",
    ),
    {
      type: "quiz",
      say: "Quelle est la pièce difficile des noirs dans la française ?",
      answers: [
        { text: "Le fou c8, bloqué par ses pions e6 et d5", correct: true },
        { text: "Le cavalier g8, qui n'a pas de bonne case" },
        { text: "La tour h8, coincée dans son coin" },
      ],
      explain: "Les pions noirs sont sur cases blanches, comme le fou c8. Il faudra lui trouver une sortie.",
    },
  ],
};

// ======================================================================== Trouver un plan

const openFiles: Lesson = {
  id: "plan-open-files",
  title: "Les colonnes ouvertes",
  summary: "Les tours vont où il n'y a plus de pions.",
  steps: [
    {
      type: "say",
      fen: "r4rk1/ppp2ppp/2n5/8/8/2N5/PPP2PPP/R4RK1 w - - 0 1",
      marks: [{ from: "d1", to: "d8", color: "green" }, { from: "e1", to: "e8", color: "green" }],
      say: "Rien à prendre ? Améliore tes pièces. Les tours veulent les colonnes sans pions : ici d et e.",
    },
    {
      type: "move",
      say: "Place une tour sur une colonne ouverte.",
      solution: ["a1d1|f1d1|f1e1|a1e1"],
      hint: "Les colonnes d et e n'ont plus de pions.",
      success: "La tour respire. Une tour enfermée derrière ses pions ne sert à rien.",
    },
    {
      type: "move",
      fen: "6k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1",
      say: "Ta tour tient la colonne d. Va plus loin : la 7e rangée.",
      solution: ["d1d7"],
      hint: "Au bout de la colonne, la rangée des pions noirs.",
      success: "Une tour en 7e attaque les pions et enferme le roi. Un vrai cochon sur la 7e, disent les anciens.",
    },
    {
      type: "quiz",
      say: "Quelle est la meilleure place pour une tour ?",
      answers: [
        { text: "Une colonne ouverte", correct: true },
        { text: "Derrière ses propres pions" },
        { text: "Dans un coin, à l'abri" },
      ],
      explain: "Une tour veut voir loin. Colonne ouverte d'abord, puis la 7e rangée.",
    },
  ],
};

const worstPiece: Lesson = {
  id: "plan-worst-piece",
  title: "La pièce mal placée",
  summary: "Améliorer la sienne, piéger celle de l'autre.",
  steps: [
    {
      type: "say",
      fen: "r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/N1P2N2/P3BPPP/R1BQ1RK1 w - - 0 1",
      marks: [{ from: "a3", color: "red" }, { from: "a3", to: "c2", color: "green" }],
      say: "Le plan le plus simple : trouve ta pire pièce et améliore-la. Ici, le cavalier a3 ne voit presque rien.",
    },
    {
      type: "move",
      say: "Ramène le cavalier a3 vers le centre.",
      solution: ["a3c2"],
      hint: "Une case qui le rapproche du centre.",
      success: "Le cavalier reprend du service. Une pièce de plus qui travaille.",
    },
    // Lichess 6Ilkc (1477)
    puzzle(
      { fen: "rn3rk1/pb4pp/1p2p3/3nP3/1P1q4/PQ3B2/6PP/RNB2R1K b - - 2 17", pre: "d4a1", sol: ["c1b2", "a1b2", "b3b2"], side: "white" },
      "La dame noire est allée prendre ta tour a1. Elle est mal placée : enferme-la.",
      "Coupe sa sortie par la diagonale.",
      "La dame noire est tombée. Une pièce partie trop loin se paie cher.",
    ),
    {
      type: "quiz",
      say: "Quand il n'y a rien à prendre, que faire ?",
      answers: [
        { text: "Améliorer sa pièce la moins active", correct: true },
        { text: "Pousser un pion au hasard" },
        { text: "Échanger toutes les pièces" },
      ],
      explain: "Chaque pièce doit avoir un rôle. Celle qui n'en a pas, c'est elle qu'on bouge.",
    },
  ],
};

const kingAttack: Lesson = {
  id: "plan-king-attack",
  title: "Attaquer le roi",
  summary: "Amener des pièces près du roi adverse.",
  steps: [
    {
      type: "say",
      fen: "r1bq1rk1/pp3ppp/2n1p3/3n4/3P4/2PB1N2/P4PPP/R1BQR1K1 w - - 0 1",
      marks: [{ from: "d3", to: "h7", color: "red" }, { from: "d1", color: "yellow" }],
      say: "Une attaque, c'est plus de pièces près du roi adverse que de défenseurs. Ici, le fou d3 vise déjà h7.",
    },
    // Lichess BCrvj (1062)
    puzzle(
      { fen: "r3r3/p1p4k/1p1p3p/3P1p2/2P1p3/6q1/PP2QN2/R3R2K w - - 0 28", pre: "e1g1", sol: ["g3h4", "f2h3", "h4h3"], side: "black" },
      "Ta dame est près du roi blanc. Continue l'attaque.",
      "Un échec qui attaque aussi le cavalier.",
      "Le roi blanc est tout nu. Quand ta dame entre, garde-la près du roi.",
    ),
    // Lichess zQU2Z (1396)
    puzzle(
      { fen: "r4rk1/6p1/p1pp3p/1p2bp2/4P3/1PNP3q/1PP1Q2N/R4RK1 w - - 0 24", pre: "f1f3", sol: ["e5h2", "e2h2", "h3f3"], side: "black" },
      "Le défenseur du roi blanc, c'est le cavalier h2. Élimine-le.",
      "Ton fou peut prendre en h2 avec échec.",
      "Le défenseur parti, la tour f3 tombe. On attaque ce qui défend.",
    ),
    {
      type: "quiz",
      say: "Pour attaquer le roi, il faut d'abord...",
      answers: [
        { text: "Plus d'attaquants que de défenseurs près du roi", correct: true },
        { text: "Que ta dame soit déjà près du roi adverse" },
        { text: "Avoir roqué du même côté que l'adversaire" },
      ],
      explain: "Compte les pièces de chaque camp autour du roi. Si tu en as plus, l'attaque peut passer.",
    },
  ],
};

// ======================================================================== Combinaisons

const deflection: Lesson = {
  id: "combo-deflection",
  title: "La déviation",
  summary: "Forcer un défenseur à quitter son poste.",
  steps: [
    {
      type: "say",
      fen: "2r4k/2qR2p1/p3Qp1p/1pp5/4P3/5P1P/1P4P1/6K1 w - - 0 33",
      marks: [{ from: "c8", to: "c6", color: "blue" }],
      say: "Une pièce qui défend deux choses en défend souvent une de trop. La dévier, c'est l'obliger à partir.",
    },
    // Lichess Jcv7e (1488)
    puzzle(
      { fen: "2r4k/2qR2p1/p3Qp1p/1pp5/4P3/5P1P/1P4P1/6K1 b - - 4 32", pre: "c7c6", sol: ["d7d8", "c8d8", "e6c6"], side: "white" },
      "La tour c8 défend la dame c6. Dévie-la.",
      "Un échec sur la 8e rangée que la tour doit prendre.",
      "La tour a quitté c6. La dame tombe.",
    ),
    // Lichess HIYZl (1337)
    puzzle(
      { fen: "1Q3bk1/5pp1/b3p2P/4P3/4B3/8/p4PK1/3r4 b - - 2 37", pre: "a2a1q", sol: ["h6h7", "g8h8", "b8f8"], side: "white" },
      "Les noirs ont fait dame. Mais leur fou f8 garde tout. Mat en deux.",
      "Un pion qui donne échec attire le roi.",
      "h7+ a chassé le roi, le fou f8 tombe avec mat.",
      true,
    ),
    {
      type: "quiz",
      say: "Une déviation force une pièce à...",
      answers: [
        { text: "Quitter une case ou une ligne qu'elle défendait", correct: true },
        { text: "Venir sur une case où elle sera prise" },
        { text: "Rester clouée devant une pièce plus forte" },
      ],
      explain: "Dévier, c'est éloigner. Attirer, c'est faire venir : c'est la leçon suivante.",
    },
  ],
};

const attraction: Lesson = {
  id: "combo-attraction",
  title: "L'attraction",
  summary: "Attirer le roi sur une case mortelle.",
  steps: [
    {
      type: "say",
      fen: "5rk1/3pQp1p/p4Pp1/1p5q/8/1Pr4P/P3R1P1/4R2K w - - 0 35",
      marks: [{ from: "e7", to: "f8", color: "red" }],
      say: "L'attraction : on sacrifie pour forcer une pièce, souvent le roi, à venir sur une case où on la mate.",
    },
    // Lichess k9qiZ (1366)
    puzzle(
      { fen: "5rk1/3pQp1p/p4Pp1/1p5q/8/1Pr4P/P3R1P1/4R2K b - - 4 34", pre: "h5d5", sol: ["e7f8", "g8f8", "e2e8"], side: "white" },
      "Sacrifie ta dame pour attirer le roi en f8. Mat en deux.",
      "Ta dame prend la tour f8.",
      "Le roi est venu en f8, la tour e8 le mate. Un grand cru.",
      true,
    ),
    // Lichess horHc (1334)
    puzzle(
      { fen: "8/1p4pk/p5np/2P5/2Q2r2/P4pNq/5P1P/4R1RK w - - 6 33", pre: "c4d3", sol: ["h3h2", "h1h2", "f4h4"], side: "black" },
      "Ta dame et ta tour visent h2. Mat en deux.",
      "Ta dame se sacrifie en h2.",
      "Le roi a pris, la tour h4 ferme la porte. Mat.",
      true,
    ),
    {
      type: "quiz",
      say: "Quelle pièce attire-t-on le plus souvent ?",
      answers: [
        { text: "Le roi, vers une case où il sera maté", correct: true },
        { text: "Un pion, pour ouvrir la colonne du roi" },
        { text: "Une tour, vers un coin où elle s'enferme" },
      ],
      explain: "On sacrifie sur une case, le roi doit prendre, et la case devient son piège.",
    },
  ],
};

const clearance: Lesson = {
  id: "combo-clearance",
  title: "Le dégagement",
  summary: "Libérer une case ou une ligne pour une autre pièce.",
  steps: [
    {
      type: "say",
      fen: "r3qrk1/ppp2p2/5b1R/3p2p1/3P2P1/2PB4/PP5Q/2K5 w - - 0 25",
      marks: [{ from: "h2", to: "h7", color: "red" }, { from: "h6", color: "yellow" }],
      say: "Parfois une de tes pièces gêne l'autre. Le dégagement : la sacrifier pour libérer la ligne.",
    },
    // Lichess hDz5u (1410)
    puzzle(
      { fen: "r3qrk1/ppp2p2/5b1R/3p2p1/3P2P1/2PBn3/PP5Q/2K5 b - - 1 24", pre: "e3g4", sol: ["h6h8", "f6h8", "h2h7"], side: "white" },
      "La tour h6 bouche la colonne de ta dame. Mat en deux.",
      "La tour se sacrifie avec échec.",
      "La colonne h est libre : Dh7 mat.",
      true,
    ),
    // Lichess 18GEz (1438)
    puzzle(
      { fen: "2r4r/8/2R5/1p2p1pk/4P3/1BKP4/1PP4N/8 w - - 1 38", pre: "b3d5", sol: ["c8c6", "d5c6", "h8c8"], side: "black" },
      "La tour c6 et le fou d5 sont alignés avec le roi blanc. Profites-en.",
      "Prends en c6 avec échec, puis ton autre tour arrive.",
      "Le fou est cloué sur le roi. Il va tomber.",
    ),
    {
      type: "quiz",
      say: "Un dégagement sert à...",
      answers: [
        { text: "Libérer une ligne pour une autre pièce", correct: true },
        { text: "Échanger les dames pour calmer le jeu" },
        { text: "Mettre son roi à l'abri avant d'attaquer" },
      ],
      explain: "La pièce qui gêne se sacrifie, souvent avec échec, pour ouvrir la route.",
    },
  ],
};

const smothered: Lesson = {
  id: "combo-smothered",
  title: "Le mat à l'étouffée",
  summary: "Le roi étouffé par ses propres pièces.",
  steps: [
    {
      type: "say",
      fen: "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",
      marks: [{ from: "g5", to: "f7", color: "red" }],
      say: "Le roi entouré de ses propres pièces ne peut plus fuir. Un cavalier en f7 suffit alors : mat.",
    },
    // Lichess Bt8Lg (1515)
    puzzle(
      { fen: "r1b4k/ppp2Bpp/2n5/2b5/4n3/3p4/PPP2qPP/RNBQ1R1K w - - 1 14", pre: "c2d3", sol: ["f2g1", "f1g1", "e4f2"], side: "black" },
      "Le mat de Philidor. Sacrifie ta dame pour enfermer le roi blanc.",
      "Ta dame donne échec en g1. La tour doit la prendre.",
      "La tour bouche g1, le cavalier mate en f2. L'étouffée parfaite.",
      true,
    ),
    // Lichess wcvkt (1519)
    puzzle(
      { fen: "k1q5/ppQ3pR/2p1Np2/3p4/2nP4/2P3P1/PPK2PP1/r7 b - - 12 27", pre: "c8c7", sol: ["h7h8", "c7b8", "e6c7"], side: "white" },
      "Le roi noir est dans son coin. Mat en deux.",
      "Un échec de la tour oblige la dame à boucher b8.",
      "La dame noire a bouché la dernière case. Cc7 mat.",
      true,
    ),
    {
      type: "quiz",
      say: "Pourquoi le roi ne peut-il pas fuir dans un mat à l'étouffée ?",
      answers: [
        { text: "Ses propres pièces l'entourent", correct: true },
        { text: "La dame adverse garde tout" },
        { text: "Il est cloué" },
      ],
      explain: "Le cavalier saute par-dessus tout le monde. Les pièces du roi deviennent sa prison.",
    },
  ],
};

const intermezzo: Lesson = {
  id: "combo-intermezzo",
  title: "Le coup intermédiaire",
  summary: "Avant de reprendre, un coup plus fort.",
  steps: [
    {
      type: "say",
      fen: "rnb2rk1/ppq1b1pp/3p4/2p2b2/2P5/5N1B/PP3P1P/RN1QK2R w KQ - 0 13",
      marks: [{ from: "c8", to: "f5", color: "blue" }],
      say: "Une pièce vient d'être prise ? Avant de reprendre, cherche un échec ou une menace plus forte.",
    },
    // Lichess 4eIfy (1445)
    puzzle(
      { fen: "rnb2rk1/ppq1b1pp/3p4/2p2P2/2P5/5N1B/PP3P1P/RN1QK2R b KQ - 0 12", pre: "c8f5", sol: ["d1d5", "g8h8", "h3f5"], side: "white" },
      "Les noirs ont pris en f5. Ne reprends pas tout de suite.",
      "Un échec de la dame d'abord, qui attaque aussi la tour a8.",
      "Échec d'abord, et tu reprends le fou ensuite. Un temps de gagné.",
    ),
    // Lichess Z2Da9 (1489)
    puzzle(
      { fen: "r5k1/1pq1bpp1/p1p2n1p/4p2P/4P1bB/2N3Q1/PPP1BPP1/2KR4 b - - 0 17", pre: "g4h5", sol: ["h4f6", "e7f6", "e2h5"], side: "white" },
      "Le fou noir a pris en h5. Reprendre tout de suite serait une erreur.",
      "Élimine d'abord le cavalier f6, qui défend h5.",
      "Le défenseur parti, tu reprends h5 sans risque.",
    ),
    {
      type: "quiz",
      say: "Avant de reprendre une pièce, on cherche...",
      answers: [
        { text: "Un échec ou une menace plus forte", correct: true },
        { text: "Rien, on reprend toujours" },
        { text: "Un coup de pion" },
      ],
      explain: "La reprise attendra un coup. Si l'adversaire doit répondre à une menace, tu gagnes un temps.",
    },
  ],
};

// ================================================================== Structures de pions

const weakPawns: Lesson = {
  id: "pawns-weak",
  title: "Pions doublés et isolés",
  summary: "Les pions qui ne se défendent plus.",
  steps: [
    {
      type: "say",
      fen: "4k3/pp3ppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1",
      marks: [{ from: "c2" }, { from: "c3" }],
      say: "Deux pions sur la même colonne : des pions doublés. Ils se gênent et ne peuvent pas se défendre.",
    },
    {
      type: "say",
      fen: "4k3/pp3ppp/4p3/8/3P4/8/PP3PPP/4K3 w - - 0 1",
      marks: [{ from: "d4" }, { from: "d5", color: "red" }],
      say: "Un pion sans voisin sur les colonnes d'à côté : un pion isolé. La case devant lui est un trou pour l'adversaire.",
    },
    {
      type: "quiz",
      fen: "4k3/pp3ppp/4p3/8/3P4/8/PP3PPP/4K3 w - - 0 1",
      say: "Le pion d4 est isolé. Qui peut le défendre ?",
      answers: [
        { text: "Seulement ses pièces", correct: true },
        { text: "Le pion b2, en venant en c3" },
        { text: "Le pion f2, en montant en e3" },
      ],
      explain: "Plus de pion en c ni en e : seules les pièces peuvent le garder. C'est pour ça qu'il est faible.",
    },
    {
      type: "quiz",
      say: "Un pion isolé, c'est toujours mauvais ?",
      answers: [
        { text: "Non : il donne aussi de l'espace", correct: true },
        { text: "Oui, il faut l'échanger tout de suite" },
        { text: "Oui, la finale est perdue d'avance" },
      ],
      explain: "Faible en finale, mais actif en milieu de partie. Tout dépend des pièces qui restent.",
    },
  ],
};

const passedPawn: Lesson = {
  id: "pawns-passed",
  title: "Le pion passé",
  summary: "Le pion que plus aucun pion ne peut arrêter.",
  steps: [
    {
      type: "say",
      fen: "6k1/8/8/1P6/8/8/8/6K1 w - - 0 1",
      marks: [{ from: "b5", to: "b8", color: "green" }],
      say: "Un pion passé : aucun pion adverse devant lui, ni sur les colonnes voisines. Il ne demande qu'à avancer.",
    },
    {
      type: "move",
      say: "Le roi noir est trop loin. Pousse ton pion.",
      solution: ["b5b6"],
      hint: "Le roi noir n'est pas dans le carré du pion.",
      success: "Les pions passés doivent avancer, disait un vieux maître. Il avait raison.",
    },
    // Lichess NHH1j (1127)
    puzzle(
      { fen: "8/3B4/5p2/p7/8/5K1p/5P1k/8 w - - 0 45", pre: "f3e2", sol: ["h2g2", "e2e3", "h3h2"], side: "black" },
      "Ton pion h3 est passé. Écarte le roi blanc de son chemin.",
      "Ton roi va garder la case h1.",
      "Le pion file à dame, le fou blanc ne peut rien.",
    ),
    // Lichess ALGsV (1171)
    puzzle(
      { fen: "8/8/6p1/8/4k2P/1prp2P1/1R3P2/4K3 w - - 0 46", pre: "e1d2", sol: ["c3c2", "b2c2", "b3c2"], side: "black" },
      "Deux pions passés liés : ils se soutiennent. Sacrifie pour les faire avancer.",
      "Ta tour c3 donne échec.",
      "Après l'échange, le pion c2 va à dame.",
    ),
  ],
};

const pawnChains: Lesson = {
  id: "pawns-chains",
  title: "Les chaînes de pions",
  summary: "Attaquer la base, pas la tête.",
  steps: [
    {
      type: "say",
      fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
      orientation: "black",
      marks: [{ from: "d4", to: "e5", color: "blue" }, { from: "d4", color: "red" }],
      say: "Une chaîne : des pions en diagonale qui se protègent. La base, d4 ici, ne tient que par les pièces.",
    },
    {
      type: "move",
      orientation: "black",
      say: "Attaque la base de la chaîne blanche.",
      solution: ["c7c5"],
      hint: "La base, c'est d4.",
      success: "c5 frappe la base. Si d4 tombe, e5 perd son soutien.",
    },
    {
      type: "quiz",
      say: "De quel côté jouer quand ses pions forment une chaîne ?",
      answers: [
        { text: "Du côté où la chaîne pointe", correct: true },
        { text: "Toujours à l'aile dame" },
        { text: "Du côté opposé" },
      ],
      explain: "La chaîne d4-e5 pointe vers l'aile roi : c'est là que les blancs ont de la place pour attaquer.",
    },
    {
      type: "quiz",
      say: "Que devient e5 si la base d4 tombe ?",
      answers: [
        { text: "Il n'est plus défendu par un pion", correct: true },
        { text: "Il devient un pion passé, encore plus fort" },
        { text: "Rien, la tour le protège toujours" },
      ],
      explain: "Chaque maillon tient par celui d'en dessous. Casse la base, toute la chaîne vacille.",
    },
  ],
};

// ====================================================================== Finales de tours

const lucena: Lesson = {
  id: "rook-lucena",
  title: "La position de Lucena",
  summary: "Construire le pont pour faire dame.",
  steps: [
    {
      type: "say",
      fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",
      marks: [{ from: "b8", color: "yellow" }, { from: "b7", to: "b8", color: "green" }],
      say: "Lucena : ton pion est en 7e, ton roi devant lui. Le roi doit sortir, mais la tour noire l'attend avec des échecs.",
    },
    {
      type: "move",
      say: "D'abord, repousse le roi noir d'une colonne avec un échec.",
      solution: ["c1d1", "d8e7", "d1d4"],
      hint: "Échec par la colonne d, puis ta tour monte en 4e rangée.",
      success: "La tour est en d4 : c'est elle qui fera le pont.",
    },
    {
      type: "move",
      fen: "1K6/1P2k3/8/8/3R4/8/8/r7 w - - 0 1",
      say: "Sors ton roi. Quand les échecs arrivent, ta tour viendra s'interposer.",
      solution: ["b8c7", "a1c1", "c7b6", "c1b1", "b6c6", "b1c1", "c6b5", "c1b1", "d4b4"],
      hint: "Le roi sort en c7, puis descend en zigzag vers ta tour.",
      success: "Le pont est construit. Plus d'échecs, le pion fera dame.",
    },
    {
      type: "quiz",
      say: "Dans Lucena, à quoi sert la tour sur la 4e rangée ?",
      answers: [
        { text: "À bloquer les échecs : c'est le pont", correct: true },
        { text: "À attaquer la tour noire de côté" },
        { text: "À protéger le pion par derrière" },
      ],
      explain: "Le roi sort, la tour noire donne des échecs, ta tour vient se placer entre les deux.",
    },
  ],
};

const philidor: Lesson = {
  id: "rook-philidor",
  title: "La défense Philidor",
  summary: "Tenir la nulle avec la tour en 6e rangée.",
  steps: [
    {
      type: "say",
      fen: "4k3/7R/8/3KP3/8/8/8/r7 b - - 0 1",
      orientation: "black",
      marks: [{ from: "a6", color: "green" }],
      say: "Philidor : ton roi devant le pion, ta tour sur la 6e rangée. Le roi blanc ne peut plus avancer.",
    },
    {
      type: "move",
      orientation: "black",
      say: "Mets ta tour sur la 6e rangée.",
      solution: ["a1a6"],
      hint: "La rangée devant le pion blanc.",
      success: "Le roi blanc est coupé. Il ne passe plus.",
    },
    {
      type: "move",
      fen: "4k3/7R/r3P3/3K4/8/8/8/8 b - - 0 2",
      orientation: "black",
      say: "Le pion a avancé en e6. Il ne protège plus son roi : donne des échecs par derrière.",
      solution: ["a6a1"],
      hint: "Ta tour descend tout en bas, loin du roi.",
      success: "Le roi blanc n'a plus d'abri. Échec après échec : c'est nulle.",
    },
    {
      type: "quiz",
      say: "Quand doit-on descendre la tour pour donner des échecs ?",
      answers: [
        { text: "Quand le pion est arrivé en 6e", correct: true },
        { text: "Tout de suite, avant que le roi approche" },
        { text: "Jamais, elle doit rester en 6e" },
      ],
      explain: "Tant que le pion est en 5e, la tour tient la 6e. Dès qu'il avance, il ne cache plus son roi.",
    },
  ],
};

const activeRook: Lesson = {
  id: "rook-active",
  title: "La tour active",
  summary: "Une tour qui attaque vaut plus qu'une tour qui défend.",
  steps: [
    {
      type: "say",
      fen: "3k4/8/2r2p1R/8/5P2/5KP1/5P2/8 b - - 0 71",
      marks: [{ from: "c6", to: "h6", color: "red" }],
      say: "En finale de tours, la tour active gagne souvent. Elle attaque les pions et coupe le roi.",
    },
    // Lichess eLanu (1311)
    puzzle(
      { fen: "3k4/8/2r2p1R/8/5P2/5KP1/5P2/8 w - - 3 71", pre: "f3e4", sol: ["f6f5", "e4e5", "c6h6"], side: "black" },
      "Ta tour et la tour h6 sont sur la même rangée. Ouvre la ligne.",
      "Ton pion f6 avance avec échec.",
      "Le pion a ouvert la 6e rangée. La tour blanche tombe.",
    ),
    // Lichess s0bvu (1313)
    puzzle(
      { fen: "3R4/8/4P3/8/3P4/5k2/r5p1/6K1 w - - 1 52", pre: "d8g8", sol: ["a2a1", "g1h2", "a1h1"], side: "black" },
      "Ton roi et ton pion g2 enferment le roi blanc. Mat en deux.",
      "Échec par la 1re rangée.",
      "Mat. La tour active a fini le travail.",
      true,
    ),
    // Lichess Lsi7V (1337)
    puzzle(
      { fen: "8/1p4p1/pk1R1p2/1P1p4/K2P1P1p/6r1/8/8 b - - 1 46", pre: "b6a7", sol: ["b5b6", "a7b8", "d6d8"], side: "white" },
      "Le roi noir est coincé au bord. Mat en deux.",
      "Un pion donne échec et enferme le roi.",
      "Mat sur la 8e rangée.",
      true,
    ),
  ],
};

// ======================================================================== La prophylaxie

const opponentPlan: Lesson = {
  id: "prophylaxis-plan",
  title: "Que veut l'adversaire ?",
  summary: "La question à se poser avant chaque coup.",
  steps: [
    {
      type: "say",
      fen: "3r2k1/5ppp/8/8/Q7/8/5PPP/6K1 w - - 0 1",
      marks: [{ from: "d8", to: "d1", color: "red" }],
      mood: "worried",
      say: "La prophylaxie : avant de jouer ton plan, demande-toi ce que veut l'adversaire. Ici, Td1 serait mat.",
    },
    // Lichess X8cEJ (1415)
    puzzle(
      { fen: "8/2N5/3k4/3p2p1/1b1P4/4PK2/8/8 w - - 4 54", pre: "c7d5", sol: ["d6d5", "f3g4", "b4e7"], side: "black" },
      "Prends le cavalier. Puis pense au plan blanc : le roi veut ton pion g5.",
      "Après la prise, ton fou peut garder g5.",
      "Le roi blanc arrive, mais g5 est défendu. Tu as vu son plan avant lui.",
    ),
    // Lichess 62rXy (1344)
    puzzle(
      { fen: "8/p3r3/4P1p1/8/2k3B1/P1ppK3/6P1/2R5 w - - 0 39", pre: "c1b1", sol: ["c3c2", "b1c1", "c4c3"], side: "black" },
      "Tes pions c3 et d3 sont tout près. Avance sans laisser de prise à la tour.",
      "Le pion c3 avance et attaque la tour.",
      "Ton roi soutient les pions. La tour blanche ne peut plus rien.",
    ),
    {
      type: "quiz",
      say: "Avant chaque coup, la première question est...",
      answers: [
        { text: "Que menace mon adversaire ?", correct: true },
        { text: "Quelle pièce n'a pas encore bougé ?" },
        { text: "Combien de temps me reste-t-il ?" },
      ],
      explain: "Voir sa menace d'abord. Un bon plan ne sert à rien si on se fait mater pendant ce temps.",
    },
  ],
};

const quietMove: Lesson = {
  id: "prophylaxis-quiet",
  title: "Le coup tranquille",
  summary: "Le coup sans échec ni prise qui gagne.",
  steps: [
    {
      type: "say",
      fen: "4q1k1/5pp1/4p3/2p3P1/3p4/1p3P1R/P1P3P1/2KR4 w - - 0 31",
      marks: [{ from: "d1", to: "h1", color: "green" }],
      say: "Le coup le plus fort n'est pas toujours un échec. Parfois, on prépare calmement, et l'adversaire ne peut rien.",
    },
    // Lichess rbivE (1579)
    puzzle(
      { fen: "4q1k1/5pp1/4p3/2p3P1/p2p4/1P3P1R/P1P3P1/2KR4 b - - 1 30", pre: "a4b3", sol: ["d1h1", "f7f6", "h3h8"], side: "white" },
      "Ne reprends pas le pion. Double tes tours sur la colonne h.",
      "Ta tour d1 rejoint l'autre sur la colonne h.",
      "Deux tours sur la colonne h, le roi noir est perdu.",
    ),
    // Lichess HIEi8 (1626)
    puzzle(
      { fen: "8/1kpK4/3p4/4p3/1PP5/3P4/8/8 w - - 1 48", pre: "c4c5", sol: ["d6d5", "d7e6", "e5e4"], side: "black" },
      "Finale de pions. Ne prends pas : avance au centre.",
      "Ton pion d6 avance d'une case.",
      "Tes pions centraux filent. Un coup calme, et la finale est gagnée.",
    ),
    {
      type: "quiz",
      say: "Un coup tranquille, c'est...",
      answers: [
        { text: "Un coup calme qui renforce la position", correct: true },
        { text: "Un coup qui attend sans rien changer" },
        { text: "Un coup de roi pour éviter les échecs" },
      ],
      explain: "Pas de bruit, mais l'adversaire n'a plus de bonne réponse. Les grands joueurs adorent ça.",
    },
  ],
};

const zugzwang: Lesson = {
  id: "prophylaxis-zugzwang",
  title: "Le zugzwang",
  summary: "Quand jouer devient une obligation qui coûte.",
  steps: [
    {
      type: "say",
      fen: "8/8/4k3/4p3/4K3/8/8/8 w - - 0 1",
      marks: [{ from: "e4", color: "red" }],
      say: "Zugzwang : chaque coup possible abîme ta position. Ici, le roi blanc doit bouger et céder une case.",
    },
    // Lichess MDK0k (1471)
    puzzle(
      { fen: "3k4/5p2/1p3P2/1Pp1P3/4K3/8/8/8 w - - 3 49", pre: "e4d5", sol: ["d8d7", "d5c4", "d7e6"], side: "black" },
      "Prends l'opposition avec ton roi : c'est le roi blanc qui devra céder.",
      "Ton roi se met face au roi blanc.",
      "Le roi blanc a dû reculer, le tien entre. Le zugzwang a joué pour toi.",
    ),
    // Lichess ogHzq (1437)
    puzzle(
      { fen: "8/8/1p1k4/1P2pK2/P1p2p2/2P2P2/8/8 w - - 16 47", pre: "f5e4", sol: ["d6e6", "a4a5", "b6a5"], side: "black" },
      "Les deux rois se regardent. Garde l'opposition : les blancs n'auront plus que des mauvais coups.",
      "Ton roi se place juste en face.",
      "Les blancs ont dû lâcher un pion. Le zugzwang, c'est gagner sans rien faire.",
    ),
    {
      type: "quiz",
      say: "Le zugzwang arrive surtout...",
      answers: [
        { text: "En finale, quand il reste peu de coups utiles", correct: true },
        { text: "Dans l'ouverture, avant le roque" },
        { text: "Quand il reste encore beaucoup de pièces" },
      ],
      explain: "Avec peu de pièces, chaque coup compte. C'est là qu'on peut être obligé de se faire du mal.",
    },
  ],
};

// =========================================================================== Catalogue

export const MORE_COURSES: Course[] = [
  {
    id: "opening-principles",
    title: "Bien commencer une partie",
    description: "Le centre, le développement, le roque, et les pièges à éviter.",
    level: "beginner",
    category: "openings",
    lessons: [center, develop, castleEarly, openingTraps],
  },
  {
    id: "basic-endgames",
    title: "Finales de base",
    description: "Mater avec la dame, avec la tour, et pousser un pion jusqu'au bout.",
    level: "beginner",
    category: "endgames",
    lessons: [queenMate, rookMate, square, kingInFront],
  },
  {
    id: "italian",
    title: "L'italienne et la française",
    description: "Les deux ouvertures préférées de Maître Aurèle, coup par coup.",
    level: "intermediate",
    category: "openings",
    lessons: [italian, italianPlan, defendF7, french],
  },
  {
    id: "middlegame-plans",
    title: "Trouver un plan",
    description: "Que faire quand il n'y a rien à prendre ? Colonnes, pièces mal placées, attaque du roi.",
    level: "intermediate",
    category: "middlegame",
    lessons: [openFiles, worstPiece, kingAttack],
  },
  {
    id: "combinations",
    title: "Combinaisons",
    description: "Déviation, attraction, dégagement, étouffée, coup intermédiaire : les tactiques en plusieurs coups.",
    level: "advanced",
    category: "tactics",
    lessons: [deflection, attraction, clearance, smothered, intermezzo],
  },
  {
    id: "pawn-structures",
    title: "Structures de pions",
    description: "Pions doublés, isolés, passés, chaînes : lire une position à ses pions.",
    level: "advanced",
    category: "strategy",
    lessons: [weakPawns, passedPawn, pawnChains],
  },
  {
    id: "rook-endgames",
    title: "Finales de tours",
    description: "Lucena, Philidor et la tour active. Les finales les plus fréquentes.",
    level: "expert",
    category: "endgames",
    lessons: [lucena, philidor, activeRook],
  },
  {
    id: "prophylaxis",
    title: "La prophylaxie",
    description: "Voir le plan adverse, le coup tranquille, le zugzwang.",
    level: "expert",
    category: "strategy",
    lessons: [opponentPlan, quietMove, zugzwang],
  },
];
