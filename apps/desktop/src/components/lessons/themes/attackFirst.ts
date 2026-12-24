import { themeCourse } from "../openings/build";
import { real } from "./real";

/** First attacks: what an attack needs, the king in the centre, f7, the queen and her partners. */

const basics = themeCourse(
  {
    id: "attack-basics",
    title: "Construire une attaque",
    description: "Compter les attaquants, inviter une pièce de plus, ouvrir une ligne : ce qu'il faut avant de sacrifier quoi que ce soit.",
    level: "beginner",
    category: "attack",
    card: "3q1rk1/p2b1pbp/5r2/1b6/8/6Q1/PPP2PPP/R1B2RK1 w - - 0 17",
    puzzles: [real("atk-basics-real", "Vraies attaques", "Des attaques de vraies parties : amène la bonne pièce au bon moment.")],
  },
  `
# atk-alone | Une dame seule n'attaque pas | Pourquoi l'attaque du troisième coup échoue.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Un adversaire pressé attaque avec sa dame seule. Regardons ce que ça vaut.
> e4 e5 Qh5 | Il attaque e5 dès le deuxième coup. Une seule pièce est sortie : sa dame.
? Nc6 | Défends e5, en développant. | Ton cavalier dame garde e5. | Une pièce sortie, un pion défendu. Il a sa dame, et rien derrière.
> Bc4 | Deux attaquants sur f7 : la dame et le fou. Il menace mat !
* r:h5f7 r:c4f7 worried
? g6 | Coupe la ligne de la dame, et chasse-la. | Un pion peut l'attaquer. | La dame doit bouger une deuxième fois. Toi, tu avances.
! Nf6 | Dxf7 mat ! La dame est protégée par le fou.
> Qf3 | Il vise encore f7.
? Nf6 | Bouche la colonne f en développant. | Ton cavalier roi. | Encore une pièce sortie avec un gain de temps.
> Qb3 | Troisième coup de dame. f7 est attaqué deux fois. À toi d'attaquer !
? Nd4 | Ton cavalier peut chasser la dame et viser c2. | Il saute au centre. | La dame est attaquée, c2 aussi. Il a attaqué seul, il paie seul.
q Pourquoi son attaque a-t-elle échoué ? | Une dame seule se fait chasser. Chaque fuite donne un coup de développement au défenseur.
+ Il n'avait que deux pièces dehors
- Il a joué trop lentement | Il a joué très vite, au contraire. Trop vite.
- La dame ne sait pas attaquer | Elle attaque très bien, avec de la compagnie.

# atk-count | Compter les attaquants | Une case, deux attaquants, un défenseur.
~ w 3q1rk1/p2bppbp/3r1p2/1B6/8/6Q1/PPP2PPP/R1B2RK1 b - - 9 16 | Une règle simple : pour entrer sur une case, il faut plus d'attaquants que de défenseurs.
> Bxb5 | Il vient de prendre ton fou. Regarde plutôt g7 : ta dame la vise, son fou la garde.
* g:g3g7 r:g7
? Bh6 f5 Qxg7# | Il te manque un attaquant sur g7. Invite-le. | Ton fou de cases noires dort en c1. | Dame et fou contre un seul défenseur : g7 tombe, et le roi avec.
! Bf4 | Joli, mais ce fou regarde d6, pas le roi. Il faut un deuxième attaquant sur g7.
~ w rn3rk1/pp1q1pbp/2p1pp2/5N2/2PP4/6Q1/PP3PPP/R1B1R1K1 b - - 1 14 | Autre partie, même roi derrière son fou g7. Ton cavalier f5 attaque déjà g7.
> exf5 | Il te prend ce cavalier. Perdu, l'attaque ? Compte encore.
? Bh6 f4 Qxg7# | Remplace l'attaquant qui manque. | Encore ce fou c1. | Une pièce part, une autre arrive. Il n'y a toujours qu'un défenseur.
q Combien d'attaquants faut-il sur la case du mat ? | La dame entre, une autre pièce la protège : le roi ne peut pas la prendre.
+ Au moins un de plus que de défenseurs
- Un seul suffit toujours
- Il faut toutes les pièces | Deux ou trois bien placées suffisent.

# atk-invite | La pièce qui manque | Le coup calme qui amène la tour.
~ w 2r2rk1/1pq2p2/p3p1pQ/1b1p4/8/P1P1R3/2P2PPP/R5K1 b - - 4 23 | Ta dame est en h6, au bord du roi. Seule, elle ne peut rien faire.
> Qe7 | Il croit avoir le temps. Aucun de tes échecs ne gagne.
? Rh3 | Amène la pièce qui manque. | Ta tour e3 peut glisser sur la colonne de la dame. | Pas d'échec, pas de prise : une menace imparable, Dh8 ou Dh7 mat.
! Qh7+ | Trop tôt : le roi prend ta dame, rien ne la protège.
> f6 | Il ouvre une case à son roi. C'est sa seule chance.
? Qh8+ Kf7 Rh7+ Ke8 Rxe7+ | Poursuis le roi. | La dame d'abord, la tour ensuite. | La tour passe par h7 et cueille la dame e7. L'attaque a payé.
~ w r1b5/5kPp/p2rp1pQ/Pqpp4/4P3/3P4/1PP3PP/R5K1 b - - 1 21 | Ici ta dame et ton pion g7 enferment presque le roi noir.
> Kg8 | Il bloque ton pion. Quelle pièce ne participe pas ?
? Rf1 Bb7 Rf8+ Rxf8 gxf8=Q# | Invite-la, tout simplement. | Ta tour a1 dort. La colonne f est ouverte. | La dernière bouteille de la cave était la bonne : la tour f1 décide.

# atk-open | Ouvrir une ligne | Un pion s'avance, une porte s'ouvre.
~ w r1bq1rk1/pp3pb1/4p1p1/3p3P/8/P1N1Pp2/1PP4Q/2KR3R b - - 1 18 | Ta dame et ta tour sont sur la colonne h. Entre elles et le roi, ton propre pion h5.
* b:h2h8
> Qa5 | Il attaque de l'autre côté. Tu es plus près de son roi.
? hxg6 fxg6 Qh7+ | Ouvre la colonne. | Ton pion h5 peut prendre. | La colonne est libre, et la dame entre en h7. Un pion a servi de clé.
~ w rnbq1r1k/2p1b1p1/p7/1p1pp1PQ/3P1B2/1BP1P3/PP3PP1/R3K3 b Q - 1 18 | Ici la colonne h est déjà ouverte : il est en échec.
> Kg8 | Il croit pouvoir filer par f7.
? g6 | Ferme-lui cette porte. | Ton pion g avance d'un pas. | Le pion garde f7 et h7. Il n'a plus de sortie : Dh7 est imparable.
! Qh7+ | Il s'échappe par f7. Ferme d'abord la porte.
> Rf5 | Il dégage f8.
? Qh7+ Kf8 Qh8# | Finis. | La dame, protégée par ton pion. | Mat, avec un simple pion comme second.
q À quoi sert un pion dans une attaque ? | Il ouvre une ligne en s'échangeant, ou garde les cases de fuite. Rien de plus, mais c'est souvent décisif.
+ À ouvrir une ligne ou fermer une fuite
- À donner beaucoup d'échecs
- À protéger ton propre roi | En attaque, il a mieux à faire.

# atk-check | Avant de foncer | La même idée, une fois bonne, une fois mauvaise.
~ w rnbq1rk1/pp2bppp/4pn2/3p4/3P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8 | Ton fou vise h7. La tentation de sacrifier est grande. Regarde qui défend.
* g:d3h7 r:f6h7
q Faut-il jouer Fxh7+ ici ? | Le cavalier f6 reprend en h7, et tu n'as plus rien : une pièce perdue pour un pion.
+ Non, le cavalier f6 garde h7
- Oui, un sacrifice donne toujours l'attaque | Seulement s'il reste assez de pièces pour suivre.
- Oui, parce que c'est un échec | Un échec n'est pas une menace. Il faut une suite.
? O-O/Bg5/Ne5/Bf4/Qe2 | Alors prépare : une pièce de plus, ou ton roi à l'abri. | Roque, ou sors le fou c1. | Patience. Le raisin se cueille mûr, l'attaque aussi.
! Bxh7+ | ...Cxh7 et tu as perdu un fou pour un pion.
q Que vérifier avant de sacrifier ? | Les attaquants, les défenseurs, et la suite : si l'un des trois manque, on amène d'abord une pièce.
+ Attaquants, défenseurs, et le coup d'après
- Que l'adversaire a peu de temps
- Que toutes tes pièces sont protégées
`,
);

const centerKing = themeCourse(
  {
    id: "attack-center-king",
    title: "Le roi resté au centre",
    description: "Il n'a pas roqué : ouvre les lignes, empêche-le de partir, et frappe avant qu'il ne se réveille.",
    level: "beginner",
    category: "attack",
    card: "r1b1k1nr/ppp2ppp/3q4/3p4/8/8/3NBPPP/1R1QR1K1 w kq - 2 16",
    puzzles: [
      real("center-king-real", "Rois sans abri", "De vraies parties où le roque est venu trop tard."),
      real("center-king-real-2", "Rois sans abri, plus corsé", "Le même thème, avec un sacrifice ou un coup calme."),
    ],
  },
  `
# center-file | La colonne qui mène au roi | Une tour en face du roi, et un échec double.
~ w r1b1k1nr/ppp2ppp/8/3p4/8/q7/3NBPPP/1R1QR1K1 b kq - 1 15 | Le roi noir est en e8, ta tour en e1. Entre les deux : un seul fou, le tien.
* g:e1e8 b:e2
> Qd6 | Il ramène sa dame. Il a oublié de roquer.
? Bb5+ | Ouvre la colonne avec un échec. | Ton fou s'écarte en attaquant le roi. | Échec double, de la tour et du fou : prendre ou boucher ne suffit plus.
! Bf3+ | Un seul échec : il bouche en e7 avec son cavalier. Il faut frapper deux fois.
> Kf8 | Le roi doit bouger. Aucune autre parade n'existe.
? Re8# | Finis. | La tour descend, protégée. | Le fou b5 garde la tour. Un coup de roque, et rien de tout cela n'arrivait.
q Pourquoi le roque aurait-il tout changé ? | La tour e1 vise la case e8. Un roi en g8 n'est plus sur sa ligne, et la tour noire garde la rangée.
+ Le roi quitte la colonne e
- Le roque donne une pièce de plus
- Le roque attaque la tour e1

# center-back | La dernière rangée d'un roi au centre | Les tours et la case c8.
~ w r3kb1r/p2bpp1p/2Rp2p1/3qP3/Q2P4/5N2/P2B1PPP/2R3K1 b kq - 2 16 | Son fou f8 et ses pions e7, f7 enferment son propre roi. Tes tours doublent sur la colonne c.
> Bg7 | Il veut roquer au prochain coup. Il lui manque un seul temps.
? Rc8+ Rxc8 Rxc8# | N'attends pas. | Ton fou n'a rien à faire ici : ce sont les tours qui entrent. | Son fou d7 est cloué par ta dame a4 : il ne peut pas prendre. Mat.
! Rc7 | Il roque, et l'occasion s'envole.
~ w r3kb1r/pp2pppp/q1bp4/3n4/3P2Q1/8/1P1BNPPP/2R1K2R b Kkq - 1 16 | Même schéma, avec la dame à la place d'une tour.
> Bb5 | Il découvre la colonne c et la case c8 à la fois.
? Rc8+ Rxc8 Qxc8# | Entre. | La tour d'abord, la dame reprend. | Roi au centre, pions e7 et f7 à leur place : la dernière rangée est un piège.

# center-queenless | Une dame donnée pour un mat | Le sacrifice sur d8.
~ w 2r1k1nr/b2n1ppp/p5q1/1p2PpB1/1P6/P2Q4/2P1BPPP/3R1RK1 b k - 6 17 | Ta dame et ta tour sont alignées sur la colonne d. Ton fou g5 garde d8.
* g:d3d8 b:g5d8
> Nxe5 | Il prend un pion et attaque ta dame. Il vient surtout d'ouvrir la colonne d.
? Qd8+ | Compte les attaquants de d8. | Dame, tour et fou visent la même case. | Trois attaquants sur d8, un seul défenseur.
> Rxd8 | Il n'a pas le choix.
? Rxd8# | Reprends. | La tour suit la dame. | Tour et fou : le plus vieux dessin de mat contre un roi au centre.
~ w r1b1kb1r/pp3ppp/2n1pn2/1N6/2P2P2/P3B2P/1P4P1/3RKBNR b Kkq - 1 13 | Sans dames, un roi au centre est-il en sécurité ? Pas toujours.
> Rb8 | Il protège sa tour de la fourchette en c7... et enferme son roi.
? Nc7+ Ke7 Bc5# | L'échec quand même. | Le cavalier, puis le fou de cases noires. | Ta tour d1 garde toute la colonne d. Trois pièces ont suffi, sans dame.

# center-nocastle | L'empêcher de roquer | Un fou qui coupe la route.
~ w rn1qkb1r/1b1p2pp/p3p3/1pp1N3/8/3P4/PPP2PPP/RNBQ1RK1 b kq - 3 9 | Son pion f7 a disparu. La diagonale h5-e8 est ouverte jusqu'au roi.
* g:h5e8 b:d1h5
> Bd6 | Il attaque ton cavalier et prépare le roque. Trop lent d'un coup.
? Qh5+ | Un échec par la porte ouverte. | La diagonale de h5 à e8. | Plus de pion f7, plus de porte : voilà pourquoi on ne le pousse pas à la légère.
! Nf3 | Tu recules, il roque, tout va bien pour lui.
> g6 | Le seul moyen de boucher.
? Nxg6 hxg6 Qxh8+ | Casse le bouchon. | Le pion h7 est cloué devant sa tour. | S'il reprend, ta dame prend la tour en h8. S'il ne reprend pas, tu gagnes tout de même.
q Que faire quand le roi adverse n'a pas encore roqué ? | Chaque coup lent lui donne le temps de roquer. On ouvre une ligne tout de suite, même au prix d'un pion.
+ Ouvrir le centre vite, avec des menaces
- Avancer tranquillement ses pions du bord | Il roque, et tu as laissé passer l'heure.
- Échanger les dames | Sans dames, son roi respire souvent mieux.

# center-black | Et avec les noirs | Un roi blanc qui a poussé ses pions.
~ b rnbq1rk1/pp1p1pp1/2p4p/2bnp3/2P1PP2/P1NP3P/1P1B2P1/R2QKBNR w KQ - 1 9 | Les blancs ont joué cinq coups de pion. Leur roi est en e1, la diagonale h4-e1 est vide.
* r:e1 b:h4e1
> cxd5 | Il prend ton cavalier, tout content.
? Qh4+ | Laisse le cavalier. Regarde le roi. | La diagonale h4-e1. | Une pièce donnée, un roi pris au piège : c'est un bon marché.
! cxd5 | Correct, mais tu laisses passer un mat.
> g3 | Il bouche.
? Qxg3+ Ke2 Qf2# | Poursuis. | Ta dame et ton fou c5 travaillent ensemble. | Le fou garde f2. Un roi qui n'a pas roqué, dans une position ouverte, a froid.
`,
);

const f7 = themeCourse(
  {
    id: "attack-f7",
    title: "Frapper f7 (et f2)",
    description: "La case que seul le roi défend : fou, cavalier et dame s'y donnent rendez-vous.",
    level: "beginner",
    category: "attack",
    card: "r2qkb1r/ppp2ppp/2np4/4N3/2B5/PPP5/2P2PPP/R1BbK2R w KQkq - 0 9",
    puzzles: [
      real("f7-real", "f7 dans la vraie vie", "Des coups sur f7 et f2, joués en partie."),
      real("f7-real-2", "f7, le grand cru", "Les mêmes cases, avec des suites plus longues."),
    ],
  },
  `
# f7-lure | Attirer le roi hors de chez lui | Fxf7+ et la dame n'est plus gardée.
~ w rnbqkbnr/ppp2ppp/3p4/4P3/2B5/5PP1/PB5P/RN1QK1NR b KQkq - 0 8 | Les deux dames se regardent sur la colonne d. Un seul gardien pour la dame noire : son roi.
* b:d1d8 r:e8d8
> dxe5 | La colonne d est ouverte. Le roi e8 garde la dame.
? Bxf7+ | Occupe le roi ailleurs. | Seul le roi défend f7. | Le roi est surchargé : il garde f7 et d8.
! Qxd8+ | L'échange tout simple. Tu laisses passer une dame entière.
> Kxf7 | Il prend, et lâche sa dame.
? Qxd8 | Encaisse. | La colonne d. | Un fou contre une dame. f7 a servi d'hameçon.
~ w 1nbqkb1r/r3pppp/p2p1n2/1pPB4/4P3/P4N2/1PP2PPP/RNBQK2R b KQk - 0 7 | Le même hameçon, dans une sicilienne. Retiens le dessin plutôt que les coups.
> dxc5 | Il ouvre la colonne d, sans regarder.
? Bxf7+ Kxf7 Qxd8 | Même recette. | Le fou, puis la dame. | Une fois vu, on le voit partout.

# f7-knight | Le cavalier en f7 | La fourchette que la dame ne peut pas éviter.
~ w 3qk1nr/1p3pp1/2pPb2p/p3N3/P7/4Q3/1PP3PP/5R1K b k - 2 22 | Ta tour f1 regarde f7, ton cavalier e5 aussi. Deux attaquants.
> Qxd6 | Il prend un pion et attaque ton cavalier.
? Nxf7 | Entre en f7. | Le cavalier est protégé par la tour f1. | Il attaque la dame d6 et la tour h8 en même temps.
! Nf3 | Tu recules, alors que tu pouvais entrer.
> Qe7 | La dame se sauve.
? Nxh8 | Prends l'autre. | Le coin. | Une tour et un pion gagnés, et le roi noir reste au centre.
~ w r1bqkb1r/pp1n1pp1/2n1p2p/2ppP1NQ/3P4/2PB4/PP3PPP/RNB1K2R b KQkq - 1 8 | Ici f7 est attaqué par la dame et le cavalier, et ton fou d3 regarde g6.
* g:h5f7 g:g5f7 b:d3g6
> Qe7 | Il défend f7 avec la dame. Suffisant ?
? Nxf7 Qxf7 Bg6 | Prends quand même. | Quand la dame reprend, elle est sur la diagonale de son roi. | La dame est clouée sur f7 : elle ne peut que mourir. Un vrai piège à renard.

# f7-legal | Le mat qui coûte une dame | Fxf7+, puis Fg5 mat.
~ w r2qkb1r/ppp2ppp/2np4/4N3/2B3b1/PPP5/2P2PPP/R1BQK2R b KQkq - 0 8 | Ton cavalier a quitté f3 : son fou g4 peut prendre ta dame. L'as-tu oubliée ? Pas du tout.
> Bxd1 | Il se jette dessus.
? Bxf7+ | Laisse la dame. Regarde le roi. | Le fou frappe, le cavalier e5 le protège. | Protégé par le cavalier : le roi ne peut pas prendre.
! Nxc6 | Tu reprends une pièce, mais tu as perdu la dame.
> Ke7 | La seule case.
? Bg5# | Termine. | Ton autre fou. | Deux fous et un cavalier : le mat de Légal. La dame valait moins que le roi.
q Quand le sacrifice de la dame marche-t-il ici ? | Le cavalier e5 garde f7 et d7, le fou c1 a la case g5 libre. Sans l'un des deux, tu perds une dame.
+ Si f7 et g5 sont accessibles tout de suite
- Toujours, contre un fou en g4 | Si le cavalier noir peut prendre en e5, tu perds une pièce.
- Quand le roi noir a roqué | Alors f7 est aussi gardé par la tour.

# f7-castled | Quand il a roqué | f7 et la dernière rangée.
~ w 4r1k1/ppp3pp/3p4/3P4/2B1q3/2P1r3/PP3QPP/5R1K b - - 2 23 | Le roi est en g8, la colonne f est à toi. Dame et tour alignées.
* g:f2f8
> Qxc4 | Il prend ton fou : une pièce de plus pour lui. Mais qui garde f7 ?
? Qf7+ | Entre par f7. | La dame et la tour visent la même colonne. | Le roi n'a que h8.
! Qxe3 | Une tour, mais ...Txe3 prend ta dame. Compte les gardiens.
> Kh8 | Forcé.
? Qf8+ Rxf8 Rxf8# | La dernière rangée. | Donne la dame, la tour reprend. | Un seul défenseur sur f8, deux attaquants : toujours le même calcul.

# f2-black | f2, le jumeau | Les mêmes coups, avec les noirs.
~ b rnbqk2r/1pp1nppp/p2P4/2b3N1/8/8/PPP1PPPP/RNBQKB1R w KQkq - 0 6 | Ton fou c5 vise f2. Seul le roi blanc défend cette case.
* g:c5f2
> dxe7 | Il prend un cavalier et attaque ta dame. Aïe ? Non.
? Bxf2+ Kxf2 Qxd1 | L'hameçon, à l'envers. | Le roi blanc garde sa dame. Occupe-le. | Le roi prend en f2, la dame d1 n'a plus personne.
! Qxd1+ | Il reprend, et il a une pièce de plus.
~ b r1b1k1r1/pppp1p1p/1b1np3/7B/4PB1q/1QN5/PP2NP1P/R3K2R w KQq - 2 15 | Ici ta dame et ton fou b6 visent f2 ensemble.
> Bf3 | Il croit défendre. Il vient de poser son fou devant ta dame.
? Qxf2+ Kd2 Qxf3 | Prends avec échec. | La dame, protégée par le fou b6. | Un pion avec échec, puis une pièce. f2 paie toujours deux fois.
`,
);

const batteries = themeCourse(
  {
    id: "attack-batteries",
    title: "La dame et ses partenaires",
    description: "Dame et fou, dame et cavalier, dame et tour, dame et pion : les duos qui matent, et comment les accorder.",
    level: "beginner",
    category: "attack",
    card: "r2qrbk1/pp1b1p2/1n1ppn1Q/6N1/3P4/2NB4/PPP2PPP/R4RK1 w - - 3 16",
    puzzles: [real("battery-real", "Duos de mat", "Trouve le bon partenaire de la dame, dans de vraies parties.")],
  },
  `
# battery-bishop | Dame et fou | La diagonale b1-h7.
~ w r1bq2r1/pp3p1k/1npbpn2/6Q1/3P4/2P2N2/PPB2PPP/R4RK1 b - - 2 16 | Ton fou c2 donne échec sur la grande diagonale. Ta dame est tout près.
* g:c2h7
> Kh8 | Le roi se cache dans le coin.
? Qh6+ Nh7 Qxh7# | La dame sur la colonne h. | Elle donne échec, le fou garde h7. | La dame entre, le fou la protège : le duo le plus fréquent de tous.
~ w r2qr1k1/pp1bbp2/1n1ppn1Q/6N1/3P4/2NB4/PPP2PPP/R4RK1 b - - 2 15 | Ici la dame est devant, le fou derrière. h7 est visé trois fois, gardé par le cavalier f6.
> Bf8 | Il chasse ta dame.
? Bh7+ Nxh7 Qxh7# | Qui entre le premier ? | Le fou d'abord, avec échec. | Le défenseur f6 doit prendre, et il ne garde plus rien. La dame finit.
! Qxf6 | Une pièce, mais la dame noire reprend : ce cavalier était gardé.
q Pourquoi commencer par le fou ? | Le fou force le cavalier à prendre. Si la dame entre la première, le cavalier la prend et l'attaque est finie.
+ Pour que le cavalier prenne le fou, pas la dame
- Parce que le fou vaut moins cher | C'est vrai, mais ce n'est pas la raison du mat.
- Pour ouvrir la colonne h

# battery-knight | Dame et cavalier | Le couple préféré des attaquants.
~ w r2q1rk1/p2n1p2/1p2pbNp/8/3p4/3QPP2/PPB2P1P/R3K2R b KQ - 0 16 | Ton cavalier est en g6, en prise sur le pion f7. Mais ta dame est derrière lui.
* b:d3h7
> Nc5 | Il attaque ta dame. Le cavalier peut s'en aller avec échec.
? Ne7+ | Dégage la diagonale. | Un échec qui ouvre la route de la dame. | Il prend g8 au roi, et libère d3-h7.
! Nxf8 | Tu gagnes une tour, mais il y avait mat.
> Kg7 | S'il prend le cavalier avec le fou, c'est Dh7 mat aussi.
? Qh7# | Entre. | La diagonale est libre. | Le cavalier garde g8, le fou c2 garde la dame.
~ w r2r2k1/b5p1/p2qp2p/7N/5P2/6QP/1P4PK/8 b - - 0 36 | Une dame et un cavalier contre un roi sans pions : souvent plus fort qu'une dame et un fou.
> g6 | Il attaque ton cavalier.
? Qxg6+ | Prends avec échec. | Le pion n'est gardé par personne. | Le cavalier garde g7 et f6 : le roi est serré.
> Kf8 | Il fuit vers le centre.
? Qg7+ Ke8 Nf6# | La dame coupe, le cavalier achève. | Chaque coup est un échec. | Ils ne gênent jamais leurs lignes : voilà pourquoi ils s'entendent si bien.

# battery-swap | Le sacrifice du cavalier | Écarter le gardien de h7.
~ w r1r3kq/pp3p1p/3bp1nQ/3p1pNN/3P4/8/PPP2PPP/R3R1K1 b - - 7 18 | Dame h6, cavaliers g5 et h5 : trois attaquants. La dame h8 garde h7.
> Bf8 | Il attaque ta dame. Il faut agir avec échec.
? Nf6+ Qxf6 Qxh7# | Force la dame noire à partir. | Un cavalier donne échec en f6. | Elle prend, h7 n'a plus de gardien. La dame et l'autre cavalier suffisent.
! Qxf8+ | Tu perds la dame pour un fou.
~ b r4rk1/1pp1bppp/p1np4/8/3PP2n/5PNq/PPB1QP1P/R1BR2K1 w - - 1 16 | À ton tour avec les noirs : ta dame h3 veut entrer en h2 ou g2.
> Qf1 | Il propose l'échange des dames.
? Nxf3+ Kh1 Qxh2# | Un échec d'abord. | Le cavalier h4 prend un pion et garde h2. | Le cavalier donne échec ET soutient la dame. Deux métiers à la fois.

# battery-rook | Dame et tour, dame et pion | Attirer le roi, puis entrer.
~ w 3R1bk1/p1q1rp1p/2p3p1/8/2BQ1pP1/1PP4P/P4PK1/8 b - - 6 31 | Ta tour d8 cloue le fou f8. Ta dame d4 regarde la grande diagonale, jusqu'à h8.
* g:d4h8 g:d8f8
> c5 | Il attaque ta dame. Tant mieux : elle voulait bouger.
? Rxf8+ | Donne la tour. | Le fou f8 est cloué, prends-le. | Le roi doit venir en f8 : g8 et g7 sont sans gardien.
> Kxf8 | Forcé : Rg7 ? Ta dame y arrive.
? Qh8# | Au bout de la diagonale. | La case h8. | Ton fou c4 garde f7 et g8. Encore un partenaire discret.
~ w r4rk1/1bq2pp1/2pbp3/1p4NR/pnPP1B2/8/PP3PPP/R2Q2K1 b - - 3 22 | Tour h5, cavalier g5, dame d1. La dame aimerait être en h5, à la place de la tour.
> Bxf4 | Il prend ton fou.
? Rh8+ Kxh8 Qh5+ Kg8 Qh7# | Échange leurs places, avec gain de temps. | Donne la tour en h8 : la case h5 se libère. | La tour s'efface pour la dame. Le cavalier garde h7 : le duo est formé.
q Qui peut tenir compagnie à la dame pour mater ? | N'importe qui. La dame mate, l'autre la garde : fou, cavalier, tour, et même un pion.
+ Toutes les pièces, même un pion
- Seulement un fou ou une tour
- Il lui faut deux partenaires
`,
);

export const ATTACK_FIRST = [basics, centerKing, f7, batteries];
