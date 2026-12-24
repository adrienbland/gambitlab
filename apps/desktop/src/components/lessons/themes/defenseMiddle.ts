import { themeCourse } from "../openings/build";
import { real } from "./real";

/** Middlegame defences: trades and material given back, counterplay, blockade, pawn storms. */

const exchange = themeCourse(
  {
    id: "defense-exchange",
    title: "Échanger et rendre",
    description: "Une attaque a besoin de pièces, et un cadeau peut se rendre : proposer l'échange, supprimer l'attaquant, rendre au bon moment.",
    level: "intermediate",
    category: "defense",
    card: "5r2/p2kbp2/4p3/P2q4/1P3PQ1/3b2P1/6K1/3R3R w - - 0 38",
    puzzles: [real("exch-real", "Faire tomber les dames", "De vraies parties : trouve l'échange qui éteint l'attaque.")],
  },
  `
# exch-queens | Proposer l'échange des dames | Sans sa dame, l'attaque n'a plus de dents.
~ w 5r2/p2kbp2/4p3/P2B4/1P1q1PQ1/3b2P1/6K1/3R3R b - - 2 37 | Ton roi est à découvert, le sien aussi. Tu as deux tours et un fou contre une tour et deux fous.
> Qxd5+ | Il prend ton fou avec échec. Bouger le roi, ou boucher ?
? Qf3 | Mets ta dame en face de la sienne. | Sur la même diagonale que ton roi. | Il doit échanger, ou perdre du terrain. Et ton roi va s'approcher de la bataille.
! Kf2 | Il garde sa dame, et ses deux fous tournent autour de ton roi.
> Qxf3+ | Il échange.
? Kxf3 | Reprends. | Le roi. | Plus de dames : son fou d3 est attaqué par ta tour d1, avec échec. Il va tomber.
~ w r5k1/ppp2ppp/3q4/1B1pr3/4n1b1/2PQ1P2/PB4PP/R3R1K1 b - - 0 16 | La même idée, avec un cadeau au bout.
> Qc5+ | Échec, et ton fou b5 est attaqué. Il croit gagner une pièce.
? Qd4 | Encore face à face. | La case entre sa dame et ton roi. | Tu bouches, tu proposes l'échange, et tu gardes un œil sur e5.
! Kh1 | ...Cg3+ ! hxg3 Th5 mat. Tant que sa dame vit, ton roi est en danger.
> Qxd4+ | Il prend.
? cxd4 | Reprends avec la pièce qui attaque le plus. | Un pion. | Sa tour e5, son cavalier e4, son fou g4 : tous attaqués par un pion. Il ne sauvera pas tout.

# exch-attacker | Échanger la bonne pièce | Pas n'importe laquelle : celle qui mène l'attaque.
~ w r1bqr1k1/ppp2ppp/2p5/2b1p3/4n3/2P2N1P/PP1PNPP1/R1BQ1RK1 b - - 0 9 | Ses deux fous et son cavalier regardent ton roi. Lequel est dangereux maintenant ?
> Ng5 | Le cavalier vient échanger ton défenseur f3 et prendre h3.
* r:g5f3 r:g5h3 r:c8h3
? Nxg5 | N'attends pas qu'il choisisse. | Prends-le toi-même. | L'attaquant numéro un disparaît, et sa dame est attirée en g5.
! Ng3 | ...Cxf3+, Dxf3 Dd5 : il a échangé quand cela l'arrangeait, et tes pièces sont coincées.
> Qxg5 | Il reprend. Regarde ton fou c1.
? d4 | Ouvre-lui la diagonale, avec une fourchette. | Le pion dame avance de deux cases. | Le fou c1 attaque la dame, le pion attaque le fou c5. Deux menaces d'un seul pion.
> Qg6 | La dame s'en va.
? dxc5 | Prends. | Le fou. | Une pièce de plus. Il prendra h3, mais Cg3 bouche tout.
q Quelle pièce échanger en premier quand on est attaqué ? | Un fou lointain peut attendre. La pièce qui donne les menaces, non.
+ Celle qui participe le plus à l'attaque
- N'importe laquelle, pourvu qu'on échange | Échanger ton défenseur contre une pièce passive aide l'attaquant.
- La plus chère, toujours

# exch-return | Rendre pour se sauver | Le matériel gagné sert à payer la sortie.
~ b r1b5/ppp1b2r/1k2q1pB/8/3pQ3/N7/PPP3PP/R3R1K1 w - - 9 24 | Tu as une pièce de plus. Ton roi, lui, est en b6, sans manteau.
> Qxd4+ | Échec. Pousser c5, reculer, boucher ?
? Bc5 | Cloue sa dame. | Ton fou e7, devant ton roi. | La dame d4 est clouée sur le roi g1. Il doit rendre coup pour coup.
! c5 | Txe6+ ! Ta dame tombe, et ton roi reste dehors.
> Rxe6+ | Il prend ta dame avec échec.
? Bxe6 | Reprends. | Le fou c8. | Ta dame est partie, mais la sienne est toujours clouée en d4.
> Qxc5+ | Elle se vend au mieux.
? Kxc5 | Prends. | Le roi lui-même. | Compte : une tour, deux fous... Ta tour h7 attaque h6. Tu as rendu, et tu es resté devant.
~ b 5r2/6kp/p2p2p1/2p2q2/3n4/2Q4R/PP4PP/4R1K1 w - - 0 32 | Autre roi inquiet, autre manière de rendre.
> Re7+ | Échec. Ton cavalier d4 est cloué par sa dame.
? Kg8 | Sors du clouage. | Le roi recule vers sa place. | Le cavalier d4 est libre, et il regarde e2 et f3.
! Rf7 | Txf7+ et le cavalier reste cloué : tu défends encore longtemps.
> Qe1 | Sa dame garde la première rangée. Ses pièces se tiennent toutes. Vraiment ?
? Qxh3 gxh3 Nf3+ | Donne la dame, reprends-la. | La tour h3, puis une fourchette de cavalier. | Roi et dame sur la même fourchette. Le compte y est, et il reste une finale gagnante.

# exch-danish | Rendre dans l'ouverture | Le gambit danois, et la réponse la plus tranquille.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Les blancs offrent deux pions pour deux fous superbes. Prends-les... et rends-les.
> e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 | Deux pions de plus, aucun développement. Ses fous visent f7 et g7.
* r:c4f7 r:b2g7
? d5/Nf6/Nc6/Bb4+ | Rends un pion pour respirer. | Le pion de la dame, deux cases. | Tu ouvres ton fou c8 et tu attires le sien. Le but : arriver vite à une finale tranquille.
! Qg5 | Cf3 ! Dxg2, Tg1 : ta dame court, ses pièces sortent, et f7 attend.
> Bxd5 | Il prend.
? Nf6/Nc6 | Développe en attaquant ce fou. | Le cavalier roi. | Il peut gagner ta dame... c'est exactement ce que tu as préparé.
> Bxf7+ | Il découvre l'attaque sur ta dame.
? Kxf7 | Prends. | Le roi. | Laisse-le prendre d8.
> Qxd8 | Ta dame est tombée. Un échec la ramène.
? Bb4+ | Le coup qui explique tout. | Le fou f8 sort avec échec. | Ta tour h8 regarde d8. Il doit rendre la dame.
> Qd2 | Il la rend.
? Bxd2+ | Prends. | Le fou. | Partie égale, dames échangées, et trois pions contre un à l'aile dame. L'attaque danoise s'est évaporée.

# exch-lasker | La défense de Lasker | Contre le gambit Evans, le pion revient, la tranquillité aussi.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Emanuel Lasker n'aimait pas souffrir pour un pion. Il préférait le rendre.
> e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6 O-O | Les blancs veulent le centre et Db3. Tu as un pion de plus.
? Bb6/Bg4/Nf6 | Recule le fou d'avance. | Une case plus haut, sur la diagonale. | Le pion d4 est attaqué une fois de plus, et le pion c3 ne gêne plus ton fou.
! Nge7 | Cg5 ! et f7 est déjà en danger : après ...d5, Cxf7 ! et ton roi sort de force.
> dxe5 | Il reprend son dû.
? dxe5/Bg4 | Accepte d'échanger les dames. | Le pion. | Tu laisses e5 à prendre : c'est le prix.
> Qxd8+ | Il échange, sinon il n'a rien.
? Nxd8 | Le cavalier garde f7. | Pas le roi : il veut roquer. | Une seule pièce, deux travaux : reprendre et tenir f7.
> Nxe5 | Le matériel est égal.
? Nf6/Be6/Ne7/f6 | Développe tranquillement. | Un cavalier ou un fou. | Il a deux pions isolés en a2 et c3, toi aucun. Son gambit est devenu ta finale.
q Quand rendre le matériel gagné ? | Un pion de plus et une position qui tremble valent moins qu'une position saine à égalité.
+ Quand cela tue l'attaque et te laisse bien placé
- Jamais, un pion est un pion
- Dès le coup suivant, par politesse
`,
);

const counter = themeCourse(
  {
    id: "defense-counterattack",
    title: "Contre-attaquer",
    description: "Frapper au centre, menacer plus gros, glisser un échec : quand la meilleure défense va de l'avant.",
    level: "intermediate",
    category: "defense",
    card: "r1b2rk1/1pq1bppp/p2pp3/2n5/P1BBPPQ1/2N5/1PP3PP/R4RK1 b - - 2 14",
    puzzles: [real("ctr-real", "Répondre plus fort", "De vraies parties : sa menace est réelle, la tienne est plus rapide.")],
  },
  `
# ctr-center | Une attaque de flanc, un coup au centre | La règle la plus sûre du milieu de jeu.
~ b r1b2rk1/1pq1bppp/p2pp3/2n5/P1BBPP2/2N5/1PP1Q1PP/R4RK1 w - - 1 14 | Une sicilienne. Les blancs regardent ton roi, ton pion e6 est prêt à bondir.
> Qg4 | Dame et fou d4 visent g7 : c'est mat au prochain coup.
* r:g4g7 r:d4g7 worried
? e5 | Un seul coup de pion règle tout. | Au centre. | Tu coupes la diagonale, tu attaques le fou d4, et ton fou c8 attaque la dame g4. Trois effets.
! g6 | Mat paré, mais f5 ouvre tout, et ton fou c8 dort toujours.
> f5 | Il cache sa dame et attaque de plus belle.
? exd4 | Sers-toi. | Le pion avance en prenant. | Son fou est tombé. Une attaque de flanc ne tient que si le centre est fermé.
> Nd5 | Il attaque ta dame et ton fou e7.
? Qd8 | Garde tout. | La dame rentre près de ses pièces. | Le fou e7 est défendu. Une pièce de plus, et son attaque n'a plus de fou.
q Il attaque sur l'aile roi. Que regarder en premier ? | Si le centre s'ouvre, ses pièces de l'aile sont loin de tout, et son propre roi est exposé.
+ Peux-tu ouvrir le centre ?
- Peux-tu avancer les pions devant ton roi ? | Ce sont tes murs.
- Peux-tu attaquer sur l'autre aile sans compter ? | Il faut être plus rapide. Parfois oui, mais on compte d'abord.

# ctr-take | Prends pendant qu'il prend | Une pièce attaquée peut en valoir une autre.
~ b 1r1q1rk1/2p2ppp/p2b2n1/2p5/3BP3/2N2Q1P/PPP2PP1/R4RK1 w - - 0 14 | Son fou d4 est attaqué par ton pion c5.
> e5 | Au lieu de bouger son fou, il attaque le tien. Le réflexe : le sauver.
? cxd4 | Et si tu prenais d'abord ? | Le pion c5. | Il a contre-attaqué, tu contre-contre-attaques : ton pion menace maintenant le cavalier c3.
! Re8 | Tu défends poliment. Il prend d6, et tout s'équilibre.
> exd6 | Il prend ton fou. Un partout.
? dxc3 | À toi. | Le pion continue. | Deux pièces contre une. Celui qui prend en dernier a gagné la course : on la compte avant de partir.

# ctr-bigger | Menacer plus gros | Il attaque une pièce, tu attaques le roi.
~ w r2q2k1/ppp2ppp/3p4/3P1P2/2r5/7P/PP1Q4/1K1RR3 b - - 0 20 | Une seule chose compte ici : sa dernière rangée. Son pion h7 n'a pas bougé.
> Qf6 | Il attaque f5 et regarde b2. Il a quitté la huitième rangée.
* g:e1e8
? Qe2 | Attaque deux choses, dont une finit la partie. | Ta dame sur la colonne e. | De8+ et mat menace, et la tour c4 est attaquée. Il ne peut pas parer les deux.
! Qd3 | Tu défends f5, il défend tout avec ...Tf4.
> Qxf5+ | Il prend, avec échec.
? Ka1 | Le coin. | Hors de sa diagonale. | Tes deux menaces sont toujours là.
> Re4 | Il bouche la colonne en protégeant sa tour avec la dame.
? Qxe4 | Prends quand même. | La dame. | S'il reprend, ta tour reprend, et la dernière rangée est à toi.
> Qxe4 | Il reprend.
? Rxe4 | Et maintenant ? | La tour e1. | Une tour de plus, et Te8+ menace encore.
~ b r4r2/p1q2pk1/4pp2/1pp5/3P1b1Q/1BP2P2/PP3P1P/R3R1K1 w - - 3 19 | Avec les noirs. Ton roi n'a plus de pion h : c'est un trou... ou une route.
> Bc2 | Dh7 mat est menacé.
* r:h4h7 r:c2h7 worried
? Rh8 | Pare et attaque du même geste. | Ta tour sur la colonne ouverte. | h7 est gardé, sa dame est attaquée, et h2 est au bout de la colonne.
! Rg8 | d5 ! et ton roi reste en danger. Ta tour vaut mieux ailleurs.
> Qg4+ | Elle fuit avec échec.
? Kf8 | Un pas de côté. | Loin de la colonne g. | Fou, tour et dame visent h2. Son attaque est devenue la tienne.

# ctr-inter | L'échec qui s'intercale | Avant de répondre, un coup qu'il ne peut pas ignorer.
~ b 2r1r1k1/pp4p1/2p5/5p1b/4B2q/1P2Q2P/PB6/R3R1K1 w - - 0 26 | Son fou e4 est attaqué. Il ne le retire pas.
> Qd4 | Dxg7 mat est menacé. Défendre g7, ou trouver mieux ?
* r:d4g7 r:b2g7 worried
? Qg3+ | Un échec d'abord. | Ta dame s'approche de son roi. | Il doit boucher ou bouger, et tu gardes la main.
! Qf6 | Il échange les dames, puis Fxf5 : il a gardé sa pièce de plus.
> Bg2 | Il bouche, et le fou quitte la colonne e.
? Rxe1+ Rxe1 Qxe1+ | Continue avec échec. | La colonne e est ouverte. | Tant qu'il est en échec, Dxg7 attend.
> Kh2 | Plus d'échec utile. Et maintenant g7.
? Qe7 | Reviens. | La dame rentre avec une tour de plus. | Tu as gagné une tour pendant qu'il attendait de te mater. C'est cela, un coup intermédiaire.
~ w 6k1/p1r3pp/6n1/1q3p2/7Q/3PPP2/4KP1P/2B3R1 b - - 2 28 | Avec les blancs.
> Rxc1 | Il prend ton fou, et ta dame h4 est attaquée par son cavalier. Reprendre tout de suite la perdrait.
? Qd8+ | Mets d'abord ta dame à l'abri... avec échec. | La dernière rangée. | Ta dame est sauvée et c'est encore à toi de jouer.
! Rxc1 | ...Db2+ puis ...Cxh4 : ta dame est restée en prise.
> Nf8 | Il bouche.
? Rxc1 | Maintenant. | La tour. | Le compte est bon, une tour de plus.
> Qb2+ | Un échec double de sens : roi et tour.
? Kd1 | Garde la tour. | Le roi à côté d'elle. | La tour c1 est protégée. Il n'a plus que des échecs.

# ctr-active | Rendre ses pièces méchantes | Une pièce menacée qui attaque n'est plus menacée.
~ b 2k5/ppp4B/2r2p2/8/2n4B/Pb6/1P3PPP/1K2R3 w - - 7 25 | Ses fous sont loin l'un de l'autre, sa tour est seule en e1.
> g4 | Il prépare Ff5+. Défensive, ou fourchette ?
? Nd2+ | Va chercher le roi. | Ton cavalier. | L'échec gagne le temps qu'il faut.
! b6 | Ff5+ Rb7, et ses fous dominent.
> Ka1 | Il se cache.
? Nf3 | La fourchette. | Une case qui touche e1 et h4. | Tour et fou sont attaqués. Il va donner son échec, mais il ne sauvera pas les deux.
> Bf5+ | Le voilà.
? Kd8 | Simplement. | Pas de bouchon : il prendrait. | Son échec est passé, ta fourchette reste. Tu gagnes au moins la qualité.
~ w r5k1/1bq3pp/pp1p1p2/5P2/P2N2Q1/2P5/2P3PP/4R1K1 b - - 0 21 | Dernière leçon de courage.
> Qxc3 | Il prend un pion et attaque ta tour e1 et ton cavalier d4. Deux pièces à la fois !
* r:c3e1 r:c3d4 worried
? Re7 | La tour attaquée part... où cela fait le plus mal. | La septième rangée. | Dxg7 est mat. Il n'a pas le temps de prendre le cavalier tranquillement.
! Re2 | Tu gardes la tour, il défend g7 par ...Fd5 et ...Ff7. L'occasion est passée.
> Qa1+ | Il cherche un échec.
? Kf2 | Avance. | Une case où il n'a plus rien d'utile. | Il devra donner sa dame pour ton cavalier, sinon c'est mat.
`,
);

const blockade = themeCourse(
  {
    id: "defense-blockade",
    title: "Boucher et bloquer",
    description: "Arrêter un pion passé, s'interposer avec profit, se cacher derrière un pion ennemi, rendre une pièce pour le dernier pion.",
    level: "intermediate",
    category: "defense",
    card: "8/3P4/1bK5/7p/p4p2/B5kP/6P1/8 b - - 5 76",
    puzzles: [real("blk-real", "Devant le pion", "De vraies finales : trouve la pièce qui doit se mettre devant.")],
  },
  `
# blk-front | La case devant le pion | « Un pion passé est un criminel, il faut l'enfermer. » L'idée est de Nimzowitsch.
~ b 8/3P4/1b1K4/7p/p4p2/B5kP/6P1/8 w - - 4 76 | Son pion est à un pas de la dame. Ton fou b6 garde d8.
> Kc6 | Il attaque ton fou. Le déplacer, mais où ?
* r:d7d8 worried
? Bd8 | Mets-toi devant le pion. | La case de promotion elle-même. | Un pion bloqué ne vaut plus grand-chose. Et ton fou, là, ne craint plus son roi.
! f3 | Il prend ton fou, et son pion passe avant les tiens.
> Kd6 | Il revient chercher une autre route.
? Kxg2 | Le pion est arrêté : profite du temps. | Ton roi mange. | Un bon bloqueur libère toutes les autres pièces.
> Ke6 | Il veut Fe7, pour déloger ton gardien.
? f3 | Cours. | Le pion f, sans regarder derrière. | Fe7 f2, Fxd8 f1=D. Le fou aura tenu juste assez longtemps.
q Quelle pièce bloque le mieux un pion ? | Il attaque encore par-dessus le pion, et rester immobile ne lui coûte rien. La dame, elle, doit fuir à la moindre attaque.
+ Un cavalier
- La dame | Trop précieuse : n'importe quelle pièce la chasse.
- Une tour | Elle bloque, mais elle s'ennuie : une tour veut des colonnes.

# blk-king | Le roi bloqueur | En finale, le meilleur gardien porte une couronne.
~ b 8/1k6/8/Pp1p2p1/3Pp1P1/2K1P3/8/8 w - - 1 60 | Finale de pions. Son pion a5 est passé, le tien en b5 aussi.
> Kb4 | Il attaque b5 et soutient a5.
? Ka6 | Un seul coup garde ton pion ET arrête le sien. | Juste devant son pion. | Le roi bloque a5 et protège b5. Les deux travaux d'un coup.
! Kc6 | Il pousse a6 : ton roi doit y retourner, et b5 tombe.
> Kc5 | Il abandonne a5 pour aller chercher ton centre.
? Kxa5 | Prends. | Le roi. | Ton pion b est maintenant plus rapide que tout ce qu'il a.
> Kxd5 | Il prend à son tour.
? b4 | Compte les cases, puis cours. | Pas le roi : le pion. | Trois coups encore jusqu'à la dame. Il lui en faut bien plus.
~ b 5R2/2k5/1p6/1PP5/5P1P/2K3P1/p1P5/1r6 w - - 2 43 | Cette fois c'est ton pion a2 qui veut passer.
> cxb6+ | Il te donne un pion... avec échec. Le prendre ?
? Kb7 | Où ton roi empêche-t-il sa tour de venir en a8 et en a7 ? | Une case qui garde a8 et a7. | Ta8 et Ta7 sont gardées : rien n'arrête plus a1.
! Kxb6 | Ta8 ! Sa tour passe derrière ton pion, et c'est elle qui bloque.
> Rf7+ | Un échec.
? Kxb6 | Maintenant tu peux. | Le pion b6. | Sa tour f7 n'atteint plus la colonne a à temps.

# blk-inter | S'interposer avec profit | Le bouchon qui cloue.
~ b 5R2/5p1b/1k3P1p/p1p3p1/2K3P1/P1P4P/8/8 w - - 0 34 | Une tour contre un fou. Pas brillant. Mais elle a faim.
> Rxf7 | Elle attaque ton fou et ouvre la route à son pion f6.
? Bg8 | Regarde la ligne entre g8 et son roi. | Le fou recule dans le coin. | La tour f7 est clouée sur le roi c4. Elle ne peut plus partir.
! Bg6 | Te7, et le pion f passe.
> Kd5 | Il la défend.
? Bxf7+ | Prends. | Le fou. | Il reste une finale de pions et de fou où tu as une pièce de plus.
> Kd6 | Il va soutenir f6.
? Kb5 | Laisse-le : ton fou garde. À toi de manger. | Le roi file vers ses pions. | Ton fou garde f7 à lui seul. Le roi, libre, ira chercher les pions a3 et c3.
~ w 7k/4PR2/7p/4K3/4B2q/1Pp2P2/4r3/8 b - - 3 42 | Avec les blancs : une case te sépare d'une dame.
> Qh5+ | Échec sur la cinquième rangée.
? Rf5 | Le seul bouchon qui garde tout. | La tour, protégée par ton fou e4. | Ton roi est couvert, et Tf8+ arrive.
! Kf6 | Ses échecs reprennent, et ton pion attend toujours.
> Qg6 | Il surveille e8 et f5.
? Rf8+ Kg7 e8=Q | Et maintenant, passe. | Un échec, puis la promotion. | La case e8 est protégée par ta tour. Il devra donner sa dame.

# blk-give | Une pièce pour le dernier pion | Quand il n'a plus de pions dangereux, il ne gagne plus.
~ b 8/2p5/8/p1PP4/2n1P1k1/3N4/P5K1/8 w - - 0 50 | Trois pions passés contre toi. Ton cavalier est seul.
> e5 | d6 menace. Ils avancent ensemble, protégés l'un par l'autre.
* r:d5d6 r:e5e6 worried
? Ne3+ | Attrape la base de la chaîne avec un échec. | Le cavalier fait une fourchette : le roi, et d5. | Le pion d5 était celui qui protégeait tout.
! Kf5 | d6 ! et les pions passent en force.
> Kf2 | Il attaque ton cavalier.
? Nxd5 | Prends et bloque. | Le pion d. | Ton cavalier s'installe en d5 : e5 et c5 sont isolés, et la partie est égale.
q Pourquoi casser la base d'une chaîne de pions ? | Un pion isolé se bloque avec une seule pièce. Deux pions liés, non.
+ Les pions restants ne se protègent plus
- Pour gagner un pion, c'est tout
- Parce que le pion de tête est imprenable

# blk-shield | Se cacher derrière un pion ennemi | L'abri le plus drôle des échecs.
~ b 6rr/Pkp5/4p3/8/2P3pq/3P4/5PP1/R2Q1RK1 w - - 0 28 | Ton attaque en h est écrasante. Lui a un pion en a7 et un échec.
> Qb3+ | Où aller ? Trois cases, une bonne.
? Ka8 | Regarde qui te protégerait de ses tours. | Le coin, juste devant son pion. | Son propre pion a7 ferme la colonne a. Il ne peut pas le prendre !
! Kc6 | Db5+ et ton roi court au centre sous les échecs.
! Kc8 | a8=D+ : le pion n'est plus un bouclier, c'est une dame.
> Qb8+ | Il donne tout pour ouvrir.
? Rxb8 | Prends. | La tour g8. | Il ne lui reste que des tours, et toi ta dame.
> axb8=Q+ | Encore un.
? Kxb8 | Prends aussi. | Le roi. | Ses tours donneront deux échecs, pas trois. Ta dame et tes pions feront le reste.
q Pourquoi un pion ennemi est-il un bon bouclier ? | Un pion à toi peut être pris. Le sien, il faudrait qu'il l'enlève lui-même.
+ L'adversaire ne peut pas prendre son propre pion
- Parce qu'il recule parfois
- Il n'attaque jamais rien | Si : ici, il touche b8.
`,
);

const storm = themeCourse(
  {
    id: "defense-pawn-storm",
    title: "Contre l'avalanche de pions",
    description: "Roques opposés, pions g et h lancés : fermer, échanger les dames, courir au centre, installer un cavalier en e5.",
    level: "advanced",
    category: "defense",
    card: "2rq1rk1/pp1bppb1/3p1np1/4n2p/3NP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 0 13",
    puzzles: [real("storm-real", "Tenir sous l'avalanche", "De vraies attaques de pions. Pare la vraie menace, pas les autres.")],
  },
  `
# storm-stop | Arrêter le pion h | Dans la sicilienne dragon, un seul coup de pion freine tout.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Roques opposés, l'attaque yougoslave. Les blancs veulent h4, h5, hxg6, mat. Tu joueras contre ce plan.
> e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4 | h5 arrive. Ton cavalier e5 est beau, ta tour c8 aussi : il te manque un temps.
* r:h4h5 r:h5g6 worried
? h5 | Prends la case avant lui. | Un pion devant ton roi, pour une fois. | Le pion h4 est arrêté net. Pour ouvrir, il devra maintenant sacrifier avec g4.
! a6 | h5 ! et la colonne h s'ouvre sans rien lui coûter.
q Pourquoi ce coup de pion est-il bon ici, alors qu'il affaiblit le roi ? | Une faiblesse que personne ne peut exploiter vite n'en est pas une. Et ton fou g7 tient les cases noires.
+ Il ferme la colonne qu'il voulait ouvrir
- Il prépare ...h4 | Son pion est déjà en h4.
- Parce qu'il attaque la tour h1
> Kb1 | Il prépare la suite. À ton tour d'attaquer.
? Nc4 | Ouvre la colonne c. | Ton cavalier e5 fonce sur la dame et le fou. | Il doit échanger son beau fou b3.
> Bxc4 | Il échange.
? Rxc4 | Reprends sur la colonne ouverte. | La tour. | Ton attaque a maintenant de l'avance. Freiner d'un côté, courir de l'autre : c'est toute la recette.

# storm-queens | Jeter la dame dans ses pattes | Il attaque avec des pions, mais il mate avec la dame.
~ b r4rk1/5p1p/2n2Pp1/3qPb1P/p7/2P2N2/P1Q1B3/2K3RR w - - 1 24 | Son pion f6 est une épine, h5 arrive. Tu as une pièce de plus, si tu survis.
> Qd2 | Dh6 et Dg7 mat : tu ne pourras plus le parer après.
* r:d2h6 r:h6g7 worried
? Qe4 | Une dame au centre, qui menace aussi. | La case e4, protégée par ton fou. | Elle attaque le fou e2, et si Dh6, ...Dc2 est mat le premier !
! Qxd2+ | L'échange simple est jouable, mais hxg6 ensuite garde de l'initiative et reprend un pion.
> Bd3 | Il attaque la dame et le fou d'un coup. Un piège ?
? Qxd3 | Elle peut se donner : compte. | Prends le fou. | Si sa dame reprend, ton fou f5 reprend la dame.
> Qxd3 | Forcé.
? Bxd3 | Reprends. | Le fou. | Plus de dame blanche, plus de mat en g7. Il te reste une pièce de plus et une partie calme.

# storm-pin | La réponse à longue portée | Son roi est aussi sur une diagonale.
~ b r3r1k1/2q1bp2/p1bpp2Q/1p2n2P/4PPP1/1BN5/PPP5/2KR3R w - - 1 22 | Sa dame est déjà en h6, g5 et g6 arrivent. Ton fou e7 a l'air passif.
> fxe5 | Il prend ton cavalier. Reprendre, par réflexe ?
* b:e7g5 b:g5c1
? Qd8 | Regarde h6, puis c1. | La dame soutient une case. | ...Fg5+ menace : sa dame et son roi sont sur la même diagonale.
! dxe5 | Cd5 ! exd5, exd5 et le pion d6 arrive : la ligne vers ton roi s'ouvre.
> Rxd6 | Il attaque ta dame et croit gagner du temps.
? Bg5+ | L'embrochade. | Le fou. | Le roi doit bouger, la dame h6 tombe. Le fou passif était le défenseur le plus fort.
q Que cherche-t-on contre une dame très avancée ? | Une dame seule dans ton camp a peu de cases, et souvent son roi derrière elle.
+ Une ligne qui passe par elle et par son roi
- Un pion à avancer contre elle, toujours
- Rien, elle est trop forte

# storm-run | Quitter la maison qui brûle | Le roi marche vers le centre quand les colonnes s'ouvrent ailleurs.
~ b 5rkb/pq1b3p/3pp1p1/3N2Pn/2pNP3/5P2/PPPQ4/1K1R3R w - - 0 23 | Tes deux fous sont forts, mais ses cavaliers sautent partout et la colonne h est à lui.
> Ne7+ | Échec. Deux cases.
? Kf7 | Vers le centre, pas vers le coin. | Le roi s'approche du cavalier. | Il attaque e7 et garde g6. Un roi peut défendre lui-même.
! Kg7 | e5 ! ouvre la diagonale et le centre d'un coup : ton roi est du mauvais côté.
> Nxg6 | Il se jette sur ton mur.
? hxg6 | Reprends avec le pion. | Pas avec le roi. | La colonne h s'ouvre, mais ton roi n'est déjà plus dessus : il ira en e7.
! Kxg6 | Dh2 ! et ton roi est seul sur la route de tout le monde.
q Quand le roi doit-il s'enfuir vers le centre ? | Un centre fermé ou tenu par tes pièces est plus sûr qu'une aile sans pions.
+ Quand l'aile s'ouvre et que ton centre tient
- Dès le premier échec
- Jamais au milieu de jeu

# storm-e5 | Le cavalier au centre | Une seule case, et tout est gardé.
~ b 6k1/pbpp1rp1/1pn4p/3N3P/2Pp2R1/3QPq2/PP6/2K3R1 w - - 0 24 | Tour, tour, dame : tout regarde g7.
> Qg6 | Il cloue g7 et attaque f7.
* r:g6g7 r:g6f7 worried
? Ne5 | Une fourchette au milieu de l'orage. | Ton cavalier c6, au centre. | Il touche la dame g6 et la tour g4, et il garde f7. Il doit tout donner maintenant.
! Nb4 | Cxb4 et il n'y a plus personne pour garder f7.
> Qxg7+ | Il donne sa dame.
? Rxg7 | Prends. | La tour. | L'attaque a dépensé sa dame.
> Rxg7+ | Un échec encore.
? Kf8 | Vers le centre. | Le roi s'éloigne de la colonne. | Dame, fou et cavalier contre deux tours et un cavalier. L'orage est passé.
~ b 2r4k/q2npp1p/3r2p1/2pP2P1/1pQ5/1P3R1P/P4P2/1KNR4 w - - 0 36 | Encore une fois, pour l'œil.
> Rxf7 | Il prend un pion et vise h7. Dh4 suivrait.
? Ne5 | La même case. | Ton cavalier d7. | Dame c4, tour f7 : une fourchette au centre. Un cavalier en e5 garde et attaque à la fois.
! Re8 | De2 ! et tes pions e et h tombent l'un après l'autre.
> Rxh7+ | Il se jette.
? Kxh7 | Prends. | Le roi. | Une tour entière, et la dame c4 est toujours attaquée.
`,
);

export const DEFENSE_MIDDLE = [exchange, counter, blockade, storm];
