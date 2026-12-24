import { themeCourse } from "../openings/build";
import { real } from "./real";

/** Deeper attacks: centre sacrifices, opposite castling, the king's defenders, quiet moves, cashing in. */

const centerSacs = themeCourse(
  {
    id: "attack-center-sacrifices",
    title: "Sacrifices au centre : d5, e6, f5",
    description: "Quand le roi n'a pas encore roqué, la porte n'est pas en h7 : elle est en e6, en d5 ou en f5.",
    level: "advanced",
    category: "attack",
    card: "r2qk2r/ppp2p1p/1bn1bP2/6B1/8/2p2N2/PP3PPP/R2QR1K1 w kq - 0 16",
    puzzles: [
      real("center-sac-real", "Le centre qui saute", "Des sacrifices en d5, e6 et f5, en vraie partie."),
      real("center-sac-real-2", "Le centre qui saute, expert", "La suite est plus longue. Vois-la avant de donner."),
    ],
  },
  `
# csac-e6 | Prendre en e6 | Retirer la dernière planche devant le roi.
~ w r1bqk2r/pp1nbppp/2p1pn2/6N1/3P4/3B4/PPPBQPPP/R3K1NR b KQkq - 3 8 | Le pion e6 tient la colonne e fermée. Ta dame e2 est derrière, ton fou d3 regarde g6.
* g:g5e6 b:d3g6 b:e2e6
> h6 | Il chasse ton cavalier. Où peut-il aller ? Pas en arrière !
? Nxe6 | Donne-le en avançant. | Le pion e6. | Il attaque la dame, et ouvre deux lignes d'un coup : la colonne e et la case g6.
! N5f3 | Correct, mais il roque. Son dernier coup, ...h6, avait affaibli g6.
> fxe6 | Il doit prendre : sa dame est attaquée.
? Bg6+ | Le pion f7 a disparu. | La case qu'il gardait. | Un échec qu'on ne peut pas boucher. Le roi va perdre le droit de roquer.
> Kf8 | Forcé.
? Qxe6 | Installe-toi. | La dame prend le second pion. | Df7 mat menace. Il doit rendre la pièce tout de suite, et son roi reste à la rue.
q Que gagne-t-on en prenant en e6 ? | Le pion e6 ferme la colonne, le pion f7 garde g6. Une pièce les fait tomber tous les deux.
+ La colonne e, et la case g6
- Toujours le matériel de retour | Pas toujours. Vérifie d'abord ta suite.
- La paire de fous

# csac-rook-e6 | La tour en e6 | La qualité, puis un petit pion.
~ w r2qk2r/ppp2p1p/1bn1bP2/6B1/3p4/2P2N2/PP3PPP/R2QR1K1 b kq - 0 15 | Colonne e ouverte, pion f6 planté dans sa position, fou g5 derrière. Un cru rare.
* g:e1e6 b:g5d8
> dxc3 | Il prend un pion, et ouvre la colonne d entre les dames.
? Rxe6+ | Enlève le bouclier. | La tour prend avec échec. | Le fou e6 était seul entre ta tour et son roi.
! Qxd8+ | L'échange des dames : il reprend avec la tour ou le roi, et l'attaque se dissipe.
> fxe6 | Il reprend. La case f7 est libre...
? f7+ | Un petit pas. | Le pion f6, avec échec. | Il ouvre la diagonale de ton fou vers d8. La dame noire est attaquée !
> Kxf7 | Il n'a pas mieux : s'il bouge en f8, la dame tombe aussi.
? Bxd8 | Encaisse. | Le fou g5. | Une tour et un pion pour la dame. Le pion f6 valait plus que la tour.

# csac-d5 | Le saut en d5 | Une case gardée, un cavalier qui s'y pose quand même.
~ w rnb1k2r/p3qpb1/1p2p1pp/1B1pP3/8/2N2N2/PP2QPPP/2R1R1K1 b kq - 1 14 | Ton fou b5 donne échec. Ta tour c1 regarde c8, à travers ton propre cavalier.
* b:c1c8
> Bd7 | Il bouche. Mais c8 vient de perdre un gardien.
? Nxd5 | Libère ta colonne avec une menace. | Le cavalier prend un pion et attaque la dame. | S'il reprend, il ouvre aussi la colonne e. S'il ne reprend pas, c7 et la dame souffrent.
! Bxd7+ | Tu l'aides à se développer : ...Cxd7 et il va roquer.
> exd5 | Il accepte.
? Rc8+ | La colonne est libre. | Au fond. | Le fou d7 est cloué par ton fou b5 : il ne peut pas prendre.
> Qd8 | Seule parade.
? e6/Rxd8+ | Appuie. | Le pion e5 avance, ou prends la dame. | Avec e6, tout craque : d7 tombe, puis d8. Un cavalier a ouvert trois lignes.
~ w 2r2rk1/1p2bpp1/pq1pbn1p/4p3/2P1P3/PPNQ1P1P/4B1P1/R1B2R1K b - - 2 15 | Cd5 marche aussi sans sacrifier : ici la dame noire est trop aventureuse.
> Qxb3 | Elle grignote un pion, et cloue ton cavalier sur ta dame... enfin presque.
? Nd5 | Découvre l'attaque. | Le cavalier s'écarte, et menace e7. | Les dames se regardent, et ton cavalier donnera échec en e7 quoi qu'il fasse.
> Qxd3 | Il échange.
? Nxe7+ Kh7 Bxd3 | L'échec d'abord. | Le fou e7, puis la dame. | Un coup intermédiaire : une pièce de plus, et la tour c8 est encore attaquée.

# csac-f5 | Le saut en f5 | Contre une dame en e7.
~ w rnb1k2r/1p2qppp/p3p3/3p4/2BNN3/8/PPPQ1PPP/2KR3R b kq - 1 11 | Toutes tes pièces sont dehors. Lui, une dame et un pion d5. Le compte est vite fait.
> dxc4 | Il prend ton fou. La colonne d s'ouvre pour ta tour.
? Nf5 | Attaque la dame et vise d6. | Le cavalier d4 s'écarte de la colonne. | S'il prend, l'autre cavalier donne échec en d6, soutenu par ta dame et ta tour.
! Nd6+ | Il joue ...Rf8 et respire. L'autre cavalier d'abord !
> exf5 | Il prend.
? Nd6+ | L'autre cavalier. | La case que tout le monde soutient. | Le roi va en f8, et Cxc8 attaque sa dame. Il ne se réveillera plus.
q Quel est le vrai prix de ce sacrifice ? | Il avait une dame dehors, toi six pièces. Donner un cavalier te laissait encore cinq attaquants contre une.
+ Presque rien : ses pièces dorment encore
- Une pièce entière, comme toujours
- La partie, s'il roque ensuite | Il ne roquera plus : son roi est déjà en f8.

# csac-f8 | Tirer le roi en e6 | Un sacrifice de tour, une dame au loin.
~ w 2r5/R2nrk1p/4p1pP/3p1p2/3P3Q/2P1R3/5PP1/1q3BK1 b - - 1 34 | Son roi f7 tient e6 et e7. Sa dame b1 est partie à la pêche. La tienne est en h4.
* g:e3e6
> Nf6 | Le cavalier bouche la diagonale de ta dame.
? Rxe6 | Donne la tour au roi. | Le pion e6. | Il était le pilier de tout. La tour e7 est clouée par ta tour a7.
! Rxe7+ | Un échange propre, et ton attaque perd une tour. Tu avais mieux.
> Kxe6 | Il prend.
? Ra6+ | Chasse-le. | L'autre tour, par la sixième rangée. | Le roi doit lâcher son cavalier f6.
> Kd7 | Il recule.
? Qxf6 | Prends. | La dame. | Dame et tour contre un roi au milieu, et sa dame ne peut pas revenir à temps.
`,
);

const opposite = themeCourse(
  {
    id: "attack-opposite-castling",
    title: "Roques opposés : la course",
    description: "Chacun son côté, chacun ses pions : ouvrir le premier, ne pas perdre un temps, et savoir quand sacrifier.",
    level: "advanced",
    category: "attack",
    card: "3rr1k1/5p1p/2p1nqp1/pp5P/3P2R1/2PQ1N2/PP3P2/1K4R1 w - - 0 26",
    puzzles: [
      real("opposite-real", "La course en vrai", "Roques opposés : ouvre la ligne avant lui."),
      real("opposite-real-2", "La course, au sprint", "Des positions tendues, où chaque temps compte."),
    ],
  },
  `
# opp-race | Pourquoi les pions attaquent | Un pion qui avance ne découvre pas ton roi.
~ w 3rr1k1/5ppp/2p1nq2/pp5P/3P2R1/2PQ1N2/PP3P2/1K4R1 b - - 7 25 | Ton roi est en b1, le sien en g8. Tes pions g et h peuvent avancer sans risque pour toi.
* g:h5g6 r:b5b4 r:a5a4
> g6 | Il croit fermer la porte. Il vient d'offrir une prise à ton pion h5.
? hxg6 | Ouvre une ligne. Deux, si possible. | Le pion h5 prend. | Un pion s'échange, la colonne h s'ouvre. C'est tout ce qu'on lui demandait.
! h6 | Tu refermes l'aile où tu voulais attaquer. Il jouera ...b4 en paix.
> fxg6 | Il reprend.
? Rxg6+ | Et maintenant, le mur. | La tour g4, soutenue par l'autre. | Trois pièces lourdes sur une colonne : le pion h7 ne peut pas tenir seul.
> hxg6 | Il accepte.
? Rxg6+ | La seconde. | La tour g1. | La dame noire f6 tombe, et ta dame d3 est toujours là. La course est finie.
q Avec des roques opposés, quels pions avancer ? | Ceux qui protègent ton roi restent à la maison. Ceux d'en face n'ont rien à protéger : ce sont des béliers.
+ Ceux qui sont devant le roi adverse
- Ceux qui sont devant ton roi | Tu ouvrirais la porte à son attaque.
- Aucun, on attaque avec les pièces

# opp-wedge | Le coin en h6 ou g6 | Un pion planté, une porte qui ne ferme plus.
~ w r1bq1r1k/1pp1n1pp/p1np3P/3Np1N1/2B1P3/3P4/PPPK1bP1/R2Q3R b - - 1 12 | Ton pion h6 touche g7. Derrière lui, la tour h1 regarde h7. Ton roi en d2 ? Tranquille.
* g:h6g7 b:h1h7
> Nxd5 | Il prend un cavalier. Tu n'es pas obligé de reprendre.
? hxg7+ | L'échec d'abord. | Le coin. | La colonne h s'ouvre avec un échec. Reprendre en d5 pouvait attendre.
! Bxd5 | Il joue ...gxh6, et le coin n'existe plus.
> Kxg7 | Il prend.
? Rxh7+ | Entre. | La tour, protégée par ton cavalier g5. | Protégée : le roi doit choisir entre f6 et g8, et les deux sont mauvais.
~ w 6rk/pp1b3r/2p2P1P/3p1pB1/2n2P2/2P3R1/P1P5/2K3R1 b - - 0 28 | Autre coin : ton pion f6 enferme son roi, tes tours sont sur la colonne g.
> Be8 | Il défend. Ton fou g5 aimerait donner échec en f6, mais ton pion y est.
? f7 | Fais de la place avec une menace. | Le pion f6 avance et attaque. | Il attaque le fou et la tour g8, et ouvre f6 à ton fou.
> Rxf7 | Il prend le pion.
? Bf6+ Kh7 Rxg8 | Entre. | Le fou, puis la tour. | Le pion s'est effacé pour le fou. Un attaquant se sacrifie aussi pour laisser passer un ami.

# opp-open | Ouvrir avant de reprendre | Une pièce de moins, une colonne de plus.
~ w r5k1/pppbb1q1/n3p3/3RPrBQ/4N2P/P7/1PP3P1/2K3NR b - - 0 20 | Ta tour d5 est en prise, ton fou g5 aussi. Compte plutôt les lignes vers g8.
> Bxg5+ | Il prend avec échec.
? hxg5 | Reprends, et ouvre. | Le pion h4 reprend. | La colonne h est à toi, jusqu'à h8. Ta tour d5 peut bien tomber.
! Nxg5 | Tu reprends, mais la colonne h reste bouchée.
> exd5 | Il prend la tour.
? Nf6+ | Encaisse l'initiative. | Le cavalier e4. | Il attaque le roi, la dame peut entrer en e8 ou h7. Il ne peut que rendre, encore et encore.

# opp-queenside | Quand c'est lui qui a roqué long | b7, c7 et la diagonale a6-c8.
~ w 2kr3r/p1pn1pp1/1b6/3Q3p/5q2/2P4P/PP2BPP1/R4RK1 b - - 0 17 | Le grand roque laisse a7 sans gardien et la case a6 à ton fou.
* g:e2a6 g:d5b7
> Ne5 | Il centralise. Le cavalier ne garde plus b8.
? Ba6+ | Un échec sur les cases blanches. | Le fou e2. | Le pion b7 n'est plus là : c'est le trou classique de ce roque.
> Kb8 | Seule case.
? Qb7# | Finis. | La dame, soutenue par le fou. | Voilà pourquoi beaucoup jouent ...Rb8 tôt après le grand roque.
~ w 1k1r3r/2p2pp1/1p3nq1/pNPPp2p/8/2Q2PN1/PPn3PP/R4R1K b - - 2 21 | Ici il a poussé a5 et b6. Un crochet pour ton pion c5.
> Nxa1 | Il prend ta tour dans le coin. Ce cavalier ne reviendra plus.
? cxb6 | Ouvre pendant qu'il mange. | Le pion c5. | La colonne c s'ouvre sur c7, et ta dame c3 est déjà dessus.
> Nxd5 | Il défend c7.
? bxc7+ | Prends quand même. | Le pion avance avec échec. | La tour, la dame, le roi : tout est au bout de ce pion. Un cavalier en a1 ne défend rien.

# opp-black | Attaquer avec les noirs | La colonne c et les sacrifices sur l'aile dame.
~ b 2r1nrk1/1b3p1p/p2p1b1P/3Pp1NQ/3qP1P1/pP1B1P2/P2B4/1K1R3R w - - 5 24 | Les blancs menacent Dxh7 mat. Mais ta dame et ton fou f6 regardent la grande diagonale noire.
* b:f6a1 g:c8c1 r:h5h7
> Bc1 | Il garde b2. C'est lui qui menace, et c'est toi qui joues.
? Rxc1+ | Élimine le gardien. | La tour c8. | Le fou était le seul à garder b2.
! Bxg5 | Tu prends un attaquant, il lui en reste deux. Tu avais un mat.
> Rxc1 | Il reprend.
? Qb2# | Entre. | Sur la case abandonnée. | Le pion a3 soutient la dame. Dans une course, celui qui donne échec a toujours un temps d'avance.
~ b rn2q2k/2p2pnp/3pb1p1/1N4P1/4P2b/4BP2/1PPQB2P/1K1R2R1 w - - 0 21 | La colonne a est ouverte. Ta dame e8 voit a4 si le cavalier b5 bouge.
> Nxc7 | Il attaque trois pièces... et quitte b5.
? Ra1+ | Attire le roi. | La tour a8 va jusqu'au bout. | Le roi doit la prendre : la dame arrivera avec échec.
> Kxa1 | Forcé.
? Qa4+ Kb1 Qa2+ Kc1 Qa1# | Trois échecs, une seule route. | a4, puis a2, puis a1. | Ton fou e6 garde a2. Attirer le roi au bord, puis entrer par la colonne.
`,
);

const defenders = themeCourse(
  {
    id: "attack-kings-defenders",
    title: "Chasser les gardes du roi",
    description: "Avant le mat, un travail discret : prendre, chasser, dévier ou surcharger les pièces qui défendent le roi.",
    level: "intermediate",
    category: "attack",
    card: "r2qr1k1/3b1pp1/p1pp1n1p/1p1P4/4PP2/2NQ4/PPB3PP/R4RK1 w - - 0 21",
    puzzles: [real("defender-real", "Sans gardes", "Repère le défenseur, et trouve comment t'en débarrasser.")],
  },
  `
# guard-f6 | Le cavalier f6 | Le meilleur garde du roi, et comment le chasser.
~ w r2qr1k1/2pb1pp1/p2p1n1p/1p1P4/4PP2/2NQ4/PPB3PP/R4RK1 b - - 2 20 | Ta dame d3 et ton fou c2 visent h7. Un pion e4 bouche la diagonale, un cavalier garde la case.
* b:c2h7 r:f6h7
> c6 | Il s'occupe du centre.
? e5 | Un coup pour deux problèmes. | Le pion e4 avance sur le cavalier. | La diagonale s'ouvre ET le garde est attaqué. Peu de coups travaillent autant.
! dxc6 | Tu prends un pion, il reprend avec le fou, et son cavalier reste à son poste.
> dxe5 | Il prend.
? fxe5 | Encore. | Le pion f4 reprend. | La colonne f s'ouvre en plus. Le cavalier f6 est attaqué une seconde fois.
> Rxe5 | Il élimine le pion.
? Rxf6 | Alors prends le garde. | La tour f1 a maintenant une colonne. | La qualité contre le meilleur défenseur : une excellente affaire.
> Qxf6 | Il reprend.
? Qh7+ | Entre. | h7 n'a plus personne. | Le roi file en f8, et Dh8+ va cueillir la tour a8. Tout cela pour un cavalier.
q Pourquoi le cavalier f6 est-il si précieux ? | Il garde h7, h5, g4, e4 et d5. Aucune autre pièce ne couvre autant de cases devant un roque.
+ Il garde h7 et h5, les portes de la dame
- Il protège le pion g7
- Il empêche les tours d'attaquer

# guard-take | Prendre le garde | Même au prix d'une pièce plus chère.
~ w r1bq1rk1/pppp1ppp/1bn3n1/6N1/2BPPpQ1/2P5/PP4PP/RNB2RK1 b - - 4 9 | Son cavalier g6 garde h8 et h4. Et g6 est tenu par le pion f7... cloué par ton fou c4 ?
* b:c4f7 r:f7g6
> h6 | Il chasse ton cavalier.
? Nxf7 | Prends le gardien du gardien. | Le pion f7 tient g6. | S'il reprend, la tour f7 est clouée par ton fou : g6 n'a plus de défense.
! Nf3 | Tu recules, et la prise en g6 n'existe plus.
> Rxf7 | Il reprend.
? Qxg6 | Récolte. | La dame. | Une pièce récupérée, une tour clouée en f7, un roi sans gardes.
~ b r2q1rk1/1p2bp1p/p1b1p1p1/4P3/3N1n2/PP1Q4/1B2BPPP/2RR2K1 w - - 6 19 | Avec les noirs : ton cavalier f4 vise e2 et g2. Le cavalier d4 garde e2.
> Qg3 | La dame attaque ton cavalier.
? Qxd4 | Prends le garde, avec la dame ! | d4 tient tout. | S'il reprend, ton cavalier donne échec en e2 et reprend la dame avec une pièce de plus.
> Rxd4 | Il accepte.
? Nxe2+ | L'échec double son rendement. | Le cavalier f4. | Roi, dame, tour c1 : trois cibles. Donner une dame pour en reprendre une, c'est gratuit.

# guard-deflect | Le dévier | Un échec qu'il est obligé de prendre.
~ w 5rk1/ppp2rp1/3p2QP/q1bPp2P/2P1N3/1R6/P7/3K3R b - - 2 28 | La tour f7 garde g7. Elle a l'air inébranlable. Il suffit de lui proposer autre chose.
* r:f7g7
> Qxa2 | Il attaque ta tour b3 et menace ton roi.
? Nf6+ | Offre-lui un cavalier avec échec. | f6 est gardé par la tour. | Prendre, c'est lâcher g7. Ne pas prendre, c'est mat aussi, en h7.
! hxg7 | Il prend le pion avec la tour, et tient. L'échec d'abord.
> Rxf6 | Il prend.
? Qxg7# | La porte est ouverte. | g7. | Le pion h6 soutient la dame. Un garde ne peut pas être à deux endroits.
~ b 5rk1/pp1b4/2p3r1/2Pp4/1P1Pp1pp/P4q2/4BPNP/4QRKR w - - 4 34 | Avec les noirs : sa tour g1... est un roi, entouré de ses pièces. Le cavalier g2 est cloué.
> Bxf3 | Il prend ta dame ! Et le pion f2 reste seul.
? gxf3 | Reprends en menaçant. | Le pion attaque g2. | Le cavalier g2 ne peut pas bouger : ta tour g6 le tient. Il est attaqué deux fois.
> h3 | Il cherche de l'air.
? Rxg2# | Finis. | La tour, soutenue par le pion. | Ses propres tours lui bouchaient les fuites. Une dame rendue, un mat gagné.

# guard-overload | Le surcharger | Un défenseur, deux travaux.
~ w 6k1/1p1qn1p1/1pp2p1p/3r1P2/2Q3P1/PP5P/1BP1R1K1/8 b - - 4 29 | Sa dame d7 garde le cavalier e7 ET la tour d5. Deux métiers, un seul salaire.
* r:d7e7 r:d7d5
> c5 | Il pousse un pion. Le pion c6 gardait aussi d5 !
? Rxe7 | Fais-la choisir. | Prends la première pièce. | Une pièce de plus, et la dame doit décider.
> Qxe7 | Elle reprend.
? Qxd5+ | Prends la seconde. | Avec échec. | Une tour rendue, une tour et un cavalier pris. Le garde n'avait que deux bras.
~ b 5r2/1p5k/2p3pp/p2p2q1/Pn2r3/1BP3P1/2P1QPP1/3RR2K w - - 0 24 | Même idée sur la dernière rangée : la tour d1 garde e1, et bientôt autre chose.
> Qd2 | Il propose l'échange des dames, et attaque la tienne.
? Qxd2 | Accepte ! | La dame prend. | La tour d1 est obligée de reprendre : elle quitte la première rangée.
> Rxd2 | Voilà.
? Rxe1+ | Prends. | La tour e4. | La tour e1 n'avait plus de garde. La dernière rangée se rappelle toujours au souvenir des distraits.
q Comment se débarrasser d'un garde ? | On le prend, on le chasse, on l'attire ailleurs, ou on lui donne un travail de trop.
+ Le prendre, le chasser, le dévier, le surcharger
- Attendre qu'il parte
- Toujours l'échanger contre un fou
`,
);

const quiet = themeCourse(
  {
    id: "attack-quiet-moves",
    title: "L'initiative et le coup calme",
    description: "Les échecs finissent, la menace reste : trouver, en pleine attaque, le coup tranquille qui ne laisse aucune défense.",
    level: "expert",
    category: "attack",
    card: "r2q1rk1/p4p1n/4bb1Q/2pp3N/8/5N2/PPP2PPP/R4RK1 w - - 3 17",
    puzzles: [
      real("quiet-real", "Le coup calme en vrai", "Ni échec, ni prise au premier regard : cherche la menace."),
      real("quiet-real-2", "Le coup calme, niveau maître", "Les coups que les ordinateurs trouvent, et que tu trouveras aussi."),
    ],
  },
  `
# quiet-knight | Un second cavalier | Ajouter une pièce plutôt qu'un échec.
~ w r2q1rk1/p3bp2/4bn1Q/2pp4/8/5NN1/PPP2PPP/R4RK1 b - - 0 15 | Ta dame est au bord du roi. Aucun échec utile. Lui, il va défendre g7 et respirer.
> Nh7 | Il libère f6 pour son fou.
? Nh5 | Vise g7 une deuxième fois. | Le cavalier g3 s'approche. | Dxg7 mat est menacé : il n'a qu'un coup.
! h4 | Trop lent : ...Te8 et ...Ff8, et la dame doit repartir.
> Bf6 | Le fou garde g7.
? Ng5 | Encore un, sans rien prendre. | L'autre cavalier attaque h7. | Il ne menace plus g7 mais h7. Il ne peut pas parer les deux.
! Nxf6+ | L'échange le soulage : la dame ou le cavalier reprend, et l'attaque s'essouffle.
> Nxg5 | Il prend. Le cavalier h7 ne garde plus f6.
? Nxf6+ Qxf6 Qxf6 | Maintenant, prends. | L'échec. | Il doit donner la dame. Deux coups calmes ont fait ce que dix échecs n'auraient pas fait.

# quiet-check | Quand ne pas donner échec | Fermer la fuite d'abord.
~ w r2qk2r/pb1nppb1/1p4B1/2pp3p/3P1BnP/2P1PN2/PPQN1PP1/R3K2R b KQkq - 0 11 | Ton fou vient de se poser en g6, en prise. Qu'y a-t-il derrière ?
> fxg6 | Il prend.
? Qxg6+ Kf8 | Entre. | La dame reprend avec échec. | Le roi est en f8. Tu as encore un échec ou deux... Sont-ils utiles ?
? Ng5 | Plutôt qu'un échec, une menace double. | Le cavalier f3 vise e6 et f7. | Ce6+ et Df7 mat menacent ensemble. Il lui faudrait deux coups.
! Qf7+ | Ce n'est même pas possible sans soutien : f7 est gardé par le roi.
> Qe8 | Il propose l'échange des dames et garde f7.
? Ne6+ Kg8 Qxg7# | L'échec vient à la fin. | Le cavalier d'abord. | Le cavalier garde g7. Un échec ne vaut que s'il améliore ta position.
q En attaque, quand préférer un coup calme à un échec ? | Un échec force un coup, souvent celui qu'il voulait jouer. Une menace imparable ne lui laisse rien.
+ Quand l'échec aide le roi à fuir
- Quand on a peu de temps
- Jamais, un échec est toujours plus fort | Beaucoup d'attaques meurent d'un échec de trop.

# quiet-bishop | Le fou qui recule | Un recul qui menace mat.
~ w 3r2k1/1b4pp/pq6/1pbp1Q2/8/PBN5/1PP3PP/5R1K b - - 1 23 | Ta dame domine les cases blanches. Le pion d5 bouche ton fou b3.
> Qc7 | Il défend b7 et f7 tout ensemble.
? Nxd5 | Dégage la diagonale. | Le cavalier prend. | Il attaque la dame, et ton fou b3 se réveille.
> Bxd5 | Il échange.
? Bxd5+ Kh8 | Reprends avec échec. | Le fou. | Un pion de plus. Le roi est au coin. Et maintenant ?
? Be4 | Recule, pour mieux viser. | La diagonale b1-h7. | Dxh7 mat ! Il doit affaiblir f6, et ta dame y entre. Reculer peut être le coup le plus violent.
> g6 | Seule défense raisonnable.
? Qf6+ | Le trou qu'il vient de creuser. | f6. | Roi et tour d8 : la dame attaque les deux, et le fou revient en d5 avec échec.

# quiet-pawn | Le petit pion qui avance | g4-g5 au milieu de l'attaque.
~ w 2r2r1k/pp3p2/1np1pbp1/2Q1B3/4B3/6P1/q3PP1P/1R2R1K1 b - - 1 21 | Ton fou e5 et le sien se font face. Sa dame est en a2, très loin.
> Nd7 | Une fourchette : dame et fou.
? Bxf6+ | Prends avec échec. | Le fou e5. | L'échec te sauve de la fourchette.
> Nxf6 | Il reprend. Le cavalier est cloué... ou va l'être.
? Qe5 | Cloue-le. | La dame sur la grande diagonale. | Le cavalier f6 est cloué sur le roi. Mais comment le prendre ?
> Kg7 | Il le garde.
? g4 | Fais venir le plus petit attaquant. | Le pion g3 avance, il ira en g5. | Aucune défense contre g5 : le cavalier est cloué, et sa dame est trop loin.
! Qg5 | La dame quitte la diagonale : plus de clouage, plus de gain.
q Contre une pièce clouée, qui attaque le mieux ? | Une pièce clouée ne fuit pas. L'attaquant le moins cher gagne toujours l'échange.
+ Un pion
- La dame
- Une tour

# quiet-black | Offrir la dame sans un bruit | Avec les noirs, deux coups muets.
~ b r4rk1/pp3pp1/1bpp1nnp/8/P2PP3/5N1q/1PBN1P2/R1BQR1K1 w - - 0 17 | Ta dame h3 est chez lui. Il n'a plus de pions g et h. Il ramène ses défenseurs.
> Nh2 | Il garde g4 et prépare Df3 ou Cdf1.
? Nh4 | Amène un renfort sur g2. | Le cavalier g6. | Dg2 mat est la menace. Il ne peut que donner la dame.
! Ng4 | Un renfort aussi, mais sans menace : il échange en g4 et tient.
> Qf3 | Seul moyen : la dame se jette au travers.
? Nxf3+ | Prends. | Le cavalier, avec échec. | Une dame pour un coup de cavalier sans échec ni prise.
~ b 5Bk1/1P3pp1/2Q1p3/p3q3/4p1n1/4P1p1/P4P1P/5RK1 w - - 0 23 | Il va faire dame en b8 ! Il te reste une chance, et elle est belle.
> hxg3 | Il prend, et ouvre la colonne h.
? Qh5 | Profite de cette ouverture. | Sans échec : la dame va sur la colonne h. | Dh2 mat. Il peut faire une dame, mais elle ne garde pas h2.
! Qxg3+ | Le pion f2 reprend ta dame.
> Ra1 | Il fait une fuite à son roi en f1.
? Qh2+ Kf1 Qxf2# | Suis-le. | h2, puis f2. | Le cavalier g4 garde f2 et h2. Il lui manquait un temps : c'est ça, l'initiative.
`,
);

const convert = themeCourse(
  {
    id: "attack-convert",
    title: "Encaisser son attaque",
    description: "Le mat n'est pas la seule récompense : gagner la dame, une pièce ou une finale, et savoir s'arrêter à temps.",
    level: "advanced",
    category: "attack",
    card: "5rk1/ppp3pp/3pr3/2bP1q2/5R2/8/P1P1QPPP/5RK1 w - - 0 22",
    puzzles: [real("convert-real", "Encaisser, en vrai", "L'attaque est là : que rapporte-t-elle, au plus sûr ?")],
  },
  `
# conv-trade | Échanger au bon moment | Quand la finale gagne toute seule.
~ w 4rrk1/ppp3pp/3pN3/2bP1q2/5R2/8/P1P1QPPP/5RK1 b - - 9 21 | Tu as un cavalier en e6 et deux tours sur la colonne f. Sa dame f5 est sous le feu.
* g:f4f5 b:d5e6
> Rxe6 | Il rend la qualité pour s'en sortir. Tu peux prendre en f5, en e6... Que choisir ?
? Qxe6+ | Un échange forcé, avec échec. | La dame prend. | La dame noire doit reprendre : elle quitte la colonne f.
! Rxf5 | ...Txe2 et il a sauvé l'essentiel : il t'a pris la dame aussi.
> Qxe6 | Forcé, sinon il est mat.
? Rxf8+ | Continue la chaîne. | La tour f4. | Le roi doit reprendre, et la dame e6 est attaquée par un simple pion.
> Kxf8 | Il reprend.
? dxe6 | Récolte. | Le pion d5. | Une tour contre un fou, et un pion passé en e6. Plus d'attaque, plus de risque : la partie est gagnée.
q Quand arrêter une attaque pour échanger ? | Une finale gagnée se joue sans danger. Une attaque, même belle, peut toujours s'éteindre.
+ Quand l'échange mène à une finale gagnée
- Quand on est fatigué | Mauvais conseiller !
- Seulement si on ne voit plus d'échec

# conv-loot | La dame plutôt que le mat | Poursuivre le roi pour prendre ce qu'il cache.
~ w 5rk1/ppp1qp2/2b1p1pQ/4P2P/4P1p1/8/PPP5/1K1N3R b - - 0 21 | Dame h6, tour h1, pion h5 : le mat semble tout proche.
> Bxe4 | Il prend un pion, et son fou garde h7 à travers g6.
? hxg6 | Ouvre. | Le pion h5. | La colonne h est ouverte, et g6 coupe aussi son fou.
> fxg6 | Il ouvre une fuite par f7.
? Qh8+ | Chasse-le vers sa dame. | Jusqu'au fond. | Le roi va en f7, et derrière lui, sur la septième rangée : sa dame.
> Kf7 | Forcé.
? Rh7+ Ke8 Rxe7+ | L'enfilade. | La tour sur la septième. | Pas de mat, mais une dame entière. Ne cherche pas plus loin quand la caisse est pleine.
! Qxf8+ | Le roi reprend la dame, tu n'as gagné qu'une tour contre une dame.

# conv-discover | La découverte qui simplifie | Dame contre dame, avec une pièce au passage.
~ b r1b2r1k/1p1pq1pp/p7/4np2/P2RP3/8/BP2QPPP/R1B3K1 w - - 0 19 | Ta dame e7 et la sienne e2 sont sur la même colonne. Entre elles, ton cavalier e5.
* b:e7e2
> exf5 | Il prend un pion et ouvre la colonne e. Merci.
? Nf3+ | Écarte-toi avec échec. | Le cavalier attaque aussi d4. | Trois cibles : le roi, la dame par derrière, la tour d4.
> Kf1 | Il garde sa dame.
? Qxe2+ Kxe2 Nxd4+ | Échange, puis sers-toi. | La dame, puis le cavalier. | Une tour de plus, plus de dames : il ne reste qu'à ranger les verres.
! Nxd4 | Bon, mais il échange les dames à ses conditions. Échange d'abord, avec échec.

# conv-pawn | Finir par un pion passé | Rendre une dame pour en faire une autre.
~ w r6k/ppp4p/3b3q/4BQ2/4pPnp/1P4P1/P2PP3/R4RK1 b - - 0 21 | Ton fou e5 donne échec sur la grande diagonale. Son cavalier g4 peut le prendre.
> Nxe5 | Il prend.
? fxe5 | Reprends avec le bon pion. | Le pion f4. | La colonne f s'ouvre à ta tour, et le pion e5 attaque le fou d6.
> hxg3 | Il contre-attaque : ...Dh2 mat menace !
? Qf6+ | Force l'échange tout de suite. | Un échec au centre. | Les dames partent, et avec elles sa seule menace.
! exd6 | ...Dh2 mat. Toujours regarder sa menace d'abord.
> Qxf6 | Forcé.
? exf6 | Reprends. | Le pion e5. | Le pion f6 court vers f8, soutenu par la tour. Une attaque qui se change en pion passé : la plus sûre des bouteilles.

# conv-stop | Savoir s'arrêter | Trois réflexes.
~ b 6k1/pp1nq2p/2p3pP/4b3/3pNrQ1/3P3P/PPP3B1/4R1K1 w - - 3 24 | Ta tour f4 attaque sa dame. Il a une réponse maligne.
> Qg5 | Il propose l'échange, et ta tour est attaquée. Vite un coup intermédiaire.
? Rxe4 | Prends d'abord, avec une menace. | La tour prend le cavalier. | Ta dame et la sienne sont en prise. Mais regarde qui donne échec.
> Qxe7 | Il prend ta dame.
? Rxe1+ | Rends la monnaie avec échec. | La tour e4. | L'échec l'empêche de sauver sa dame.
> Kf2 | Il attaque ta tour.
? Bg3+ Kxg3 Rxe7 | Un dernier échec, et tout rentre. | Le fou se sacrifie pour gagner un temps. | Une tour de plus, et une finale sans danger.
q Ton attaque a gagné une pièce. Que faire ensuite ? | On échange les pièces, pas les pions, et on met son roi à l'abri. L'attaque a rempli son rôle.
+ Échanger les pièces et rester prudent
- Sacrifier la pièce pour chercher le mat
- Avancer tous ses pions
`,
);

export const ATTACK_DEEP = [centerSacs, opposite, defenders, quiet, convert];
