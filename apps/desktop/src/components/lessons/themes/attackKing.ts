import { themeCourse } from "../openings/build";
import { real } from "./real";

/** Breaking the castled king's shelter: h7, both bishops, g7 h6 f6, the rook lift, the fianchetto. */

const greek = themeCourse(
  {
    id: "attack-greek-gift",
    title: "Le cadeau grec : Fxh7+",
    description: "Le sacrifice le plus célèbre des échecs : ses conditions, les trois fuites du roi, et les fois où il échoue.",
    level: "intermediate",
    category: "attack",
    card: "r1bq1rk1/1p1nbppp/p1n1p3/3pP3/5P1P/2NB1N2/PPP3P1/R1BQK2R w KQ - 0 11",
    puzzles: [real("greek-real", "Le cadeau grec en vrai", "Des Fxh7+ et ...Fxh2+ de vraies parties, du plus simple au plus fin.")],
  },
  `
# greek-idea | Les ingrédients | Fou d3, cavalier f3, dame d1, pion e5.
~ w r1b1k2r/1p2nppp/pqn1p3/3pP3/3P4/P2B1N2/1P3PPP/R1BQK2R b KQkq - 0 11 | Ton pion e5 interdit f6 à ses cavaliers. Ton fou vise h7. Ton cavalier peut aller en g5.
* g:d3h7 g:f3g5 g:d1h5 b:e5f6
> O-O | Il roque, droit dans la gueule du loup. Personne ne garde h7, sauf le roi.
? Bxh7+ | Offre le cadeau. | Le fou prend h7 avec échec. | Un fou contre un roi sans abri : la dame et le cavalier arrivent avec échec.
! Ng5 | Une menace, et il répond ...Cf5 ou ...h6 à temps. Le sacrifice d'abord.
> Kxh7 | Il accepte.
? Ng5+ | La suite, sans perdre un temps. | Le cavalier, avec échec. | Il ouvre aussi la route de ta dame vers h5.
> Kg8 | La fuite la plus naturelle.
? Qh5 | La dame arrive. | La case h5, pour viser h7. | Dh7 mat est menacé. Pas d'échec, mais aucune défense simple : f6 est interdit.
> Rd8 | Il fait une place à son roi en f8.
? Qxf7+ | Entre par f7. | Deux attaquants, un seul défenseur : le roi. | Il fuit dans le coin, et ta dame revient en h5 avec échec quand elle veut. Gagné.
q Quel pion rend tout cela possible ? | Sans lui, un cavalier noir en f6 garderait h7 et h5 : le cadeau serait gratuit.
+ Le pion e5, qui chasse le cavalier de f6
- Le pion d4
- Le pion h7

# greek-decline | S'il refuse le cadeau | ...Rh8 : ton fou est en prise, et alors ?
~ w rnbqk2r/pp1n1ppp/4p3/3pP3/1b6/2NB1N2/PPP2PPP/R1BQK2R b KQkq - 4 8 | Mêmes ingrédients : pion e5, fou d3, cavalier f3. Son fou est loin de g5.
> O-O | Il roque.
? Bxh7+ | Tu connais le geste. | Le fou. | Le cadeau est sur la table.
> Kh8 | Il se méfie, et refuse. Ton fou est attaqué.
? Ng5 | Inutile de fuir. Fais venir du monde. | Le cavalier vient garder le fou et ouvre la route à la dame. | Tu as déjà un pion, et Dh5 arrive. Refuser ne sauve rien.
! Bd3 | Tu gardes ton pion, c'est honnête. Mais avec Cg5, tu gardes aussi l'attaque.
! O-O | Trop calme : il a le temps de souffler, et ...g6 menace d'enfermer ton fou.
> g6 | Il enferme ton fou, mais il ouvre sa grande diagonale noire.
? Qg4/f4 | Soutiens l'attaque. | La dame veut rejoindre la colonne h. | Elle passe en g4, puis en h4 ou h3. Trois pièces contre un roi qui étouffe.

# greek-kg8 | Le roi en g8, et le pion h4 | Quand la tour h1 aide aussi.
~ w r1bq1rk1/pp1nbppp/2n1p3/3pP3/5P1P/2NB1N2/PPP3P1/R1BQK2R b KQ - 0 10 | Son fou e7 garde g5 cette fois. Mais ton pion h4 protège la case, et la tour h1 est derrière.
* g:h4g5 g:h1h7 r:e7g5
> a6 | Un coup d'attente. Il ne voit rien venir.
? Bxh7+ | Vas-y. | Le fou. | Avec h4 et la tour h1, le cadeau est encore plus fort.
> Kxh7 | Il prend.
? Ng5+ | La suite. | Le cavalier. | S'il le prend, hxg5 ouvre la colonne h à la tour, avec échec.
> Kg8 | Il recule.
? Qh5 | La dame. | Vers h7. | Dh7 mat est menacé.
> Bxg5 | Le fou élimine le cavalier. Il faut bien.
? hxg5 | Reprends dans le bon sens. | Avec le pion, pour la tour. | La colonne h s'ouvre : dame et tour regardent h7 et h8.
> f5 | Il ouvre une sortie à son roi par f7.
? g6 | Referme-la. | Le pion g5 avance d'un pas. | Le pion garde f7 : plus de sortie, le mat en h8 ou h7 est imparable.

# greek-kg6 | Le roi en g6 | La fuite courageuse, et Dg4.
~ w 2r2rk1/1p1bnppp/1q2p3/pPPpP3/P7/3BPN2/4Q1PP/R4RK1 b - - 0 19 | Dame e2, tour f1 sur la colonne ouverte, pion e5 : tout est prêt.
> Rxc5 | Il gagne un pion à l'autre bout du monde.
? Bxh7+ Kxh7 Ng5+ | Les deux premiers coups, tu les connais. | Fou, puis cavalier. | Et maintenant, il doit choisir où aller.
> Kg6 | Il avance ! C'est souvent la meilleure défense : g5 et h7 sont sous ses yeux.
? Qg4 | Approche la dame. | En g4, derrière ton cavalier. | Tu menaces la découverte Cxe6+, avec échec de la dame. Il n'a plus le temps.
! Nxf7 | Tu échanges ton meilleur attaquant. Garde le cavalier, il va sauter avec échec.
> Rc4 | Il attaque ta dame. Le cavalier va répondre avec échec.
? Ne4+ | À la découverte. | Le cavalier s'écarte, la dame donne échec. | Double usage : l'échec vient de la dame, et le cavalier coupe la tour c4.
> Kh7 | Il recule.
? Qh3+ | Un échec sur la colonne h. Mais choisis bien ta case. | Pas sur la quatrième rangée : la tour c4 y veille. | Puis Cg5 revient, et le mat en h7 menace. Une seule case de la dame était la bonne.
! Qh4+ | La tour c4 te vise à travers ton cavalier : s'il bouge, elle prend ta dame.
q Contre ...Rg6, quel est ton réflexe ? | Dg4 (ou Dd3+) garde le cavalier et prépare la découverte. h4-h5+ est l'autre arme, si la tour est en h1.
+ Dg4, ou h4 et h5+
- Reculer le cavalier
- Échanger les dames

# greek-kh6 | Le roi en h6 | La découverte du fou c1.
~ w r1bq1rk1/pp1nbppp/2n1p3/3pP3/5P1P/2NB1N2/PPP3P1/R1BQK2R b KQ - 0 10 | La même position que tout à l'heure. Suivons l'autre fuite.
> a6 | Tu sais quoi faire.
? Bxh7+ Kxh7 Ng5+ | Le début, sans réfléchir. | Fou, cavalier. | Regarde bien ton fou c1, derrière le pion f4.
* b:c1h6
> Kh6 | Le roi se met sur la diagonale de ton fou c1. Entre eux, ton pion f4 et ton cavalier.
? f5 | Dégage la diagonale. | Le pion f4 avance d'un pas. | Ton fou c1 menace un échec à la découverte terrible, et f5 frappe déjà e6.
! Nxf7+ | Un échec trop tôt : la tour prend, et le roi respire.
> Ndxe5 | Il prend un pion et ouvre d7.
? Nxf7+ | Maintenant, oui. | Échec double, avec le fou c1. | Échec double : le roi doit bouger, et la dame d8 est attaquée.
> Kh7 | Forcé.
? Nxd8 | Sers-toi. | Le coin noir de l'échiquier. | La dame. Le roi en h6 est la fuite la plus fragile, dès que ton fou c1 voit clair.

# greek-fail | Quand le cadeau échoue | Passe du côté du défenseur.
~ b r1bq1rk1/pp1nbppp/2n1p3/3pP3/3P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 10 | Cette fois tu défends. Presque la même position, mais son pion h est resté en h2.
* g:e7g5
> Bxh7+ | Il joue le cadeau par habitude.
? Kxh7 | Accepte. | Le roi prend. | N'aie pas peur. Compte plutôt ses attaquants.
> Ng5+ | Le refrain habituel.
? Bxg5 | Regarde qui garde g5. | Ton fou e7. | Aucun pion h4 ne soutenait g5, aucune colonne ne s'ouvre : l'attaque s'arrête là.
! Kg8 | Tu lui rends l'attaque. Pourquoi, puisque g5 était gardé ?
> Qh5+ | Un dernier échec, qui vise aussi ton fou g5.
? Bh6 | Pare et garde ton fou. | Entre la dame et le roi. | Le fou se met à l'abri en bouchant. Deux pièces de plus pour toi, et pas de mat.
! Kg8 | Tu rends le fou g5. En h6, il était sauvé avec un tempo.
q Dans quel cas Fxh7+ échoue-t-il ? | Si g5 est gardé sans que h4 le soutienne, si un cavalier va en f6 ou f8, si un fou tient b1-h7.
+ Si une pièce garde g5, h7 ou h5 à temps
- Si le roi noir a roqué
- Si les dames sont sur l'échiquier | Sans dame, il n'y aurait pas d'attaque du tout.
`,
);

const doubleBishop = themeCourse(
  {
    id: "attack-double-bishop",
    title: "Le double sacrifice de fous",
    description: "Fxh7+ puis Fxg7 : raser l'abri du roi d'un seul élan, comme Emanuel Lasker en 1889.",
    level: "advanced",
    category: "attack",
    card: "r1b2rk1/p1qn1ppp/2p1p3/3p4/3B1P2/2PB4/P1P3PP/1R1Q1RK1 w - - 6 15",
    puzzles: [real("double-bishop-real", "Les deux fous en vrai", "Des doubles sacrifices joués en partie. Regarde aussi les refus.")],
  },
  `
# dbl-idea | Deux fous, une dame, une tour | L'idée complète, du premier fou au mat.
~ w r1b2rk1/p1q2ppp/2p1pn2/3p4/3B1P2/2PB4/P1P3PP/1R1Q1RK1 b - - 5 14 | Tes deux fous visent h7 et g7. Ta dame va en h5, ta tour f1 peut monter en f3.
* g:d3h7 g:d4g7 g:d1h5 g:f1f3
> Nd7 | Le cavalier quitte f6 : h7 et h5 ne sont plus gardés. C'est le signal.
? Bxh7+ | Le premier fou. | h7, avec échec. | Comme dans le cadeau grec... mais sans cavalier. Il faudra l'autre fou.
> Kxh7 | Il prend.
? Qh5+ | La dame. | La colonne h. | Le roi n'a que g8.
> Kg8 | Forcé.
? Bxg7 | Le second fou ! | L'autre pion du roque. | Il menace Dh8 mat. Si le roi le prend, il n'a plus un seul pion autour de lui.
! Rf3 | Trop lent : ...f5 ou ...f6 lui rend de l'air.
> Kxg7 | Deux pièces de plus pour lui, et pas un pion devant son roi.
? Qg4+/Qg5+ | Empêche-le de s'enfuir par f6 et e7. | Un échec sur la colonne g. | Il doit retourner sur la colonne h, là où ta tour l'attend.
> Kh7 | Il revient.
? Rf3 | Amène le renfort. | La tour f1 monte sur la troisième rangée. | Th3 est imparable. Il ne peut que rendre la dame.
q Pourquoi faut-il une tour prête à monter ? | La dame seule donne des échecs sans fin. C'est la tour en h3 ou g3 qui transforme l'échec perpétuel en mat.
+ Sans elle, il n'y a qu'un échec perpétuel
- Pour protéger la dame
- Pour défendre ton propre roi

# dbl-refuse | S'il refuse le second fou | ...f6 ou ...f5, et la réponse.
~ w r3k2r/1p1b1ppp/p1q1p3/2bp4/P4P2/2BB4/1PP1Q1PP/R4R1K b kq - 2 14 | Les mêmes fous, en d3 et c3. Ta dame en e2 rejoint h5 aussi vite.
> O-O | Il roque sous le feu croisé.
? Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 | Le double sacrifice, d'un trait. | Fou, dame, fou. | Les deux pions sont tombés. À lui de choisir.
> f6 | Il refuse, et ouvre la septième rangée à son roi et à sa tour.
? Bh6/Rf3 | Retire ton fou sans perdre l'attaque. | Il garde g7 et ouvre la colonne g. | Un fou contre deux pions, et la tour f8 va tomber. Refuser ne sauve rien : Dg6+ arrive.
! Bxf8 | Tu prends une tour et il respire : son fou reprend, et ton attaque ralentit.
> Kh8 | Il cherche un coin.
? Bxf8+ | Maintenant, prends la tour. | À la découverte. | Échec de la dame, tour gagnée. Refuser coûte aussi cher qu'accepter.

# dbl-rook | La tour monte, la dame tombe | Rendre du matériel ne le sauve pas.
~ w r3k2r/1p1b1ppp/p1q1p3/2bp4/P4P2/2BB4/1PP1Q1PP/R4R1K b kq - 2 14 | Même position : voyons maintenant s'il accepte tout.
> O-O | Allons-y.
? Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 Kxg7 Qg4+ | Jusqu'à l'échec sur la colonne g. | Fou, dame, fou, dame. | Le roi est nu. Il n'a que la colonne h.
> Kh7 | Il attend.
? Rf3 | Le renfort. | La tour f1. | Th3 mat est la menace. Une seule défense.
> e5 | Il ouvre la ligne de sa dame vers h6.
? Rh3+ Qh6 Qxd7 | Prends ton dû. | L'échec, puis regarde le fou d7. | Il a deux tours pour une dame à venir et des pièces éparpillées : tu gagnes.
q Après le double sacrifice, que surveiller ? | Le double sacrifice laisse souvent une pièce noire non gardée : la dame la ramasse avec échec ou menace.
+ Les pièces noires sans défense, comme d7 ou b7
- Le nombre d'échecs donnés
- La sécurité de tes pions

# dbl-lasker | Lasker contre Bauer | Amsterdam, 1889 : le modèle de tous les autres.
@ f4 d5 e3 Nf6 b3 e6 Bb2 Be7 Bd3 b6 Nc3 Bb7 Nf3 Nbd7 O-O O-O Ne2 c5 Ng3 Qc7 Ne5 Nxe5 Bxe5 Qc6 Qe2 a6 | Emanuel Lasker a vingt ans. Ses deux fous d3 et e5 regardent le roque noir.
* g:d3h7 g:e5g7
? Nh5 | Élimine le défenseur f6. | Le cavalier g3 saute. | S'il s'échange, h7 perd son gardien et la dame trouve la case h5.
! Bxh7+ | Le cavalier f6 reprend. Il faut l'échanger d'abord.
> Nxh5 | Il échange.
? Bxh7+ | Le coup que tu attendais. | Le fou d3, avant de reprendre le cavalier. | Avant de reprendre ! Le roi est tiré dehors avec un temps de plus.
! Qxh5 | Il répond ...f5, et le roque tient encore.
> Kxh7 | Il prend.
? Qxh5+ Kg8 Bxg7 | Le second fou. | La dame reprend avec échec, puis g7. | La première fois que ce double sacrifice est devenu célèbre.
> Kxg7 | Refuser par ...f6 perd aussi, après Tf3 et Tg3.
? Qg4+ Kh7 Rf3 | Coupe la fuite, amène la tour. | La dame en g4, puis la tour f1. | Th3 mat est menacé.
> e5 | Seule défense : la dame c6 pourra se mettre en h6.
? Rh3+ Qh6 Rxh6+ Kxh6 | Prends la dame. | Échec de la tour, puis la prise. | Dame contre tour et deux fous : le compte est à peu près égal. Mais il y a une suite.
? Qd7 | Le vrai but de la combinaison. | Une attaque double, sur la septième rangée. | Les deux fous b7 et e7 sont attaqués : l'un tombe. Lasker gagna au 38e coup.

# dbl-black | La même avec les noirs | ...Fxh2+ et ...Fxg2.
~ b r2qk2r/ppp2p2/2nb3p/3p4/1P1Pb1p1/P3PN2/1B2BPPP/R2Q1RK1 w kq - 0 13 | Ton pion g4 attaque le cavalier f3, tes fous d6 et e4 visent son roi.
* g:d6h2 g:e4g2
> Nd2 | Le cavalier quitte f3 : h2 et h4 ne sont plus gardés. Le même signal.
? Bxh2+ Kxh2 Qh4+ | Commence. | Le fou d6, puis la dame. | Le roi n'a que g1.
> Kg1 | Forcé.
? Bxg2 | L'autre fou. | Le pion g2. | Dh1 mat est menacé. Et ton pion g4 est déjà en route.
! Bf5 | Tu recules, il joue g3 et ton attaque s'éteint.
> Kxg2 | Il accepte.
? Qh3+ Kg1 g3 | Ici, pas besoin de tour : tu as mieux. | L'échec, puis le pion g avance. | Le pion remplace la tour. Dh2 mat arrive, et prendre en g3 ouvre tout à ta dame.
`,
);

const castleSacs = themeCourse(
  {
    id: "attack-castle-sacrifices",
    title: "Casser le roque : g7, h6, f6",
    description: "Tour en g7, fou en h6, cavalier en f6, tour en h7 : chaque pion du roque a son sacrifice.",
    level: "advanced",
    category: "attack",
    card: "r1bq1r1k/pp2b1p1/2n1p1Qp/3p4/3PN3/4BN2/PP3PPP/R2R2K1 w - - 0 18",
    puzzles: [
      real("castle-sac-real", "Briser l'abri", "Des sacrifices contre le roque, en vraie partie."),
      real("castle-sac-real-2", "Briser l'abri, haute voltige", "Les mêmes idées, avec des calculs plus longs."),
    ],
  },
  `
# sac-h6 | Prendre en h6 | Le pion h6 est une poignée pour ouvrir la porte.
~ w r1bq1r1k/pp2b1p1/2npp1Qp/8/3PN3/4BN2/PP3PPP/R2R2K1 b - - 5 17 | Il a joué ...h6 et ...f6 ou ...f5 : ta dame s'est installée en g6, une case qu'aucun pion ne garde.
* b:e3h6
> d5 | Il attaque ton cavalier e4. Laisse-le faire.
? Bxh6 | Frappe le crochet. | Le fou e3 prend un pion. | Dxg7 mat est menacé : il doit prendre.
! Ned2 | Tu recules, et il se défend par ...Tf6. L'heure était venue.
> gxh6 | Forcé, ou presque.
? Qxh6+ Kg8 | Reprends avec échec. | La dame. | Deux pions pour un fou, et plus aucun pion devant le roi.
? Qg6+/Neg5 | Ne le laisse pas respirer. | Un échec sur la colonne g, ou un cavalier. | Les cavaliers entrent en g5, la tour d1 monte en d3. Trois renforts contre un roi nu.
q Quand Fxh6 est-il bon ? | On échange un fou contre deux pions et des lignes : il faut aussitôt une dame et deux renforts.
+ Quand la dame et deux autres pièces suivent
- Dès que ...h6 est joué
- Quand il reste peu de pièces

# sac-h6-rook | La tour en h6 | Un clou dans la dernière rangée.
~ w 5r1k/r5p1/p2qp1Qp/3p1pR1/7R/P1p2P1P/2P2P2/5K2 b - - 1 30 | Tes deux tours et ta dame sont là. Lui a une dame, et une tour en f8 gardée une seule fois.
> Qe7 | Il garde f8 avec la dame, et attaque ta tour g5.
? Rxh6+ | La poignée, encore. | La tour h4. | Le pion g7 est obligé de prendre : il est le seul.
> gxh6 | Forcé.
? Qxh6+ Qh7 Qxf8+ | Regarde derrière la dame. | La tour f8 n'avait qu'un gardien. | La dame noire est venue parer en h7 : elle ne garde plus f8. Et l'attaque continue.

# sac-g7 | Prendre en g7 | Attirer le roi au milieu de la mêlée.
~ w r2q1rk1/2p1bpp1/p3pn1p/8/Np1P4/5P2/PPBQ1P1P/R5RK b - - 3 17 | Ta tour g1 a une colonne ouverte, ta dame d2 regarde h6, ton fou c2 regarde h7.
* g:g1g7 g:d2h6
> Kh8 | Il quitte la colonne g. Trop tard.
? Rxg7 | Quand même ! | La tour g1. | S'il refuse, Dxh6+ suit. S'il accepte, l'autre tour arrive avec échec.
! Qxh6+ | Le pion g7 prend ta dame. D'abord le pion g7 !
> Kxg7 | Il prend.
? Rg1+ | La relève. | L'autre tour. | S'il retourne en h8, Dxh6+ mate en h7. Il doit rendre du bois.
> Ng4 | Il interpose son cavalier.
? Rxg4+ | Prends. | La colonne g reste à toi. | Une tour pour deux pièces et tous ses pions du roque : ton attaque est gagnante.

# sac-g7-pawn | La tour ouvre, le pion ferme | Txg7+ suivi de f6+.
~ w 4rrk1/1pb2ppp/p1p5/4pP2/1P2B2Q/P5RP/6PK/q7 b - - 1 26 | Tour g3, dame h4, fou e4 et un pion f5 prêt à bondir.
> Bb6 | Son fou part à la chasse à ton roi. Il lui manque un coup.
? Rxg7+ | Ouvre. | La tour g3. | Le roi doit prendre : en h8, la dame prend h7.
> Kxg7 | Forcé.
? f6+ | Ferme. | Le pion f5, avec échec. | Le pion coupe la dame noire et garde g7 : le roi n'a plus que h8 ou g8.
! Qxh7+ | Le roi fuit par f6. Ferme-lui cette porte d'abord.
> Kh8 | Ou ...Rg8, c'est pareil.
? Qxh7# | Finis. | Le fou e4 soutient. | Ouvrir une porte, en fermer une autre : c'est le rythme de toutes les attaques.
~ w 2r2rk1/1p3ppp/1pn5/p7/3P4/2PQB3/PP4qP/1K4RR b - - 1 19 | Autre usage de g7 : attirer le roi pour gagner la dame.
> Qf3 | Sa dame est face à la tienne sur la troisième rangée. Ton fou e3 est entre les deux.
? Rxg7+ Kxg7 Bh6+ | Vide la ligne avec échec. | La tour attire le roi, le fou s'écarte. | Échec du fou, et ta dame regarde la sienne. Elle tombe au coup suivant.

# sac-f6 | Le cavalier en f6 | Ouvrir la colonne g ou la diagonale.
~ w r4rk1/pp1b1ppp/1q2p3/2b5/3pN2B/3Q4/PP3PPP/R4RK1 b - - 0 16 | Aucune pièce noire ne garde f6. Ton cavalier e4 et ton fou h4 la visent.
* g:e4f6 g:h4f6
> Bb5 | Il attaque ta dame. Elle va bouger avec gain de temps.
? Nf6+ | Un échec d'abord. | Le cavalier prend la case f6. | S'il refuse, Dxh7 est mat : la dame d3 regarde h7.
> gxf6 | Forcé.
? Qg3+ Kh8 Bxf6# | La colonne g est ouverte. | La dame passe en g3, le fou finit. | Le fou f6 reprend la place du cavalier. Un sacrifice, deux lignes ouvertes.
~ w r4rk1/5ppp/p2bpq2/1p1b3N/8/P1PB3Q/1P3PPP/1R2R1K1 b - - 3 22 | Ici, dame et fou visent déjà h7. Le cavalier h5 attaque la dame noire.
> Qg5 | Elle se sauve, et garde g7. A-t-elle tout vu ?
? Nf6+ gxf6 Qxh7# | Le cavalier libère la colonne h avec échec. | La case f6. | Si le roi bouge en h8, c'est Dxh7 mat aussi.

# sac-h7-rook | La tour en h7 | Le roi tiré au grand jour.
~ w r2q1r1k/pppn2pp/3b1p2/3Q4/3P4/3PP1P1/PP1N2P1/2KR3R b - - 0 15 | Ta tour h1 voit h7. L'autre tour est en d1 : elle peut prendre sa place.
> Nb6 | Il attaque ta dame.
? Rxh7+ | Oublie la dame. | La tour prend un pion et le roi. | Le roi doit venir : sa case g8 est surveillée par ta dame d5.
! Qh5 | Il répond ...h6, et son roi tient. Frappe pendant que g8 est interdit.
> Kxh7 | Forcé.
? Rh1+ | La seconde tour. | La même colonne. | Le roi doit monter : ta dame d5 garde toujours g8.
> Kg6 | Seule case.
? Qh5# | Referme. | La dame arrive par la cinquième rangée. | Mat au milieu de sa propre maison. Une tour a suffi à l'en faire sortir.
`,
);

const rookLift = themeCourse(
  {
    id: "attack-rook-lift",
    title: "La tour qui monte",
    description: "Troisième ou cinquième rangée, puis colonne g ou h : comment une tour rejoint l'attaque sans ouvrir de colonne.",
    level: "intermediate",
    category: "attack",
    card: "2rqr1k1/pp3p1p/1b2p1p1/3pPP2/8/PP5R/1BPQ2PP/R6K b - - 0 19",
    puzzles: [real("rook-lift-real", "Des tours en voyage", "Trouve l'échelon par où ta tour rejoint l'attaque.")],
  },
  `
# lift-idea | L'ascenseur | Une rangée, puis une colonne.
~ w 5r1k/4qp1p/2r2p1Q/p3pR2/Pp1pP1P1/1B1P3P/1PP5/6K1 b - - 0 27 | Ta dame est en h6, h7 n'est gardé que par le roi. Il faut un deuxième attaquant.
> Rd6 | Il attend. Ta tour f5 a devant elle toute la cinquième rangée.
* g:f5h5
? Rh5 | Fais-la glisser. | Vers la colonne de ta dame. | Dame et tour l'une devant l'autre : h7 est perdu, et le roi avec.
! Rxf6 | Tu prends un pion, il échange tes attaquants.
> f5 | Il ouvre f6 à sa dame. Trop tard.
? Qxh7# | Entre. | h7. | Une tour n'a pas besoin de colonne ouverte : une rangée libre lui suffit.
~ w r4rk1/p1q2p1p/2p2p2/3pbQ2/8/5R2/PPP3P1/RN5K b - - 3 18 | Ta tour f3 est déjà sur la troisième rangée. L'ascenseur est appelé.
> Kh8 | Le roi quitte la colonne g.
? Rh3 | Change de colonne. | Vise h7. | Dxh7 mat est la menace.
> h6 | Il avance le pion. Ta tour s'en moque.
? Rxh6+ Kg7 Qh7# | Prends, avec échec. | La tour d'abord. | Première rangée, troisième rangée, colonne h : trois étages, et le mat.

# lift-attack | Monter en attaquant | La tour gagne un temps sur la dame.
~ w r4rk1/pp3ppp/2p1p2q/4R3/3P4/2nB1Q2/P1P2PPP/R5K1 b - - 1 22 | Ta tour e5 est au milieu de l'échiquier, sa dame h6 est en face de h5.
* g:e5h5
> Nd5 | Il ramène son cavalier. Il a oublié sa dame.
? Rh5 | Attaque-la en rejoignant la colonne h. | La cinquième rangée est libre. | La dame doit fuir, et h7 n'a plus que le roi.
> Qf4 | Elle propose l'échange.
? Bxh7+ | Avant tout échange, prends. | Le fou d3. | Le roi va en h8, et ton fou se retire avec un échec à la découverte. Monter avec une menace vaut deux coups.
! Qxf4 | L'échange le sauve : ton attaque n'a plus de dame.

# lift-pinned | La tour en g3 | Le clouage qui rend g7 intenable.
~ w 1r3bk1/pr1n1ppp/4p2B/q1ppP3/N5Q1/1PP1R2P/P4PP1/2R3K1 b - - 1 22 | Ton fou h6 et ta dame g4 visent g7. Ta tour e3 est à deux pas de g3.
> c4 | Il joue à l'aile dame.
? Bxg7 | Ouvre avant de monter. | Le pion g7 est cloué sur la colonne de ta dame. | Il reprend forcément avec le fou : un défenseur est échangé.
! Rg3 | L'idée est bonne, mais il a ...g6. Prends d'abord en g7.
> Bxg7 | Le fou reprend. Il est maintenant cloué devant son roi.
? Rg3 | Maintenant, l'ascenseur. | La tour e3 double sur la colonne g. | Deux attaquants sur une pièce clouée. Rien ne peut la garder.
> Kf8 | Il s'échappe.
? Qxg7+ | Prends. | La dame. | La pièce est regagnée, le roi noir court. La tour a fait le travail en un seul coup.

# lift-clear | Libérer l'étage | Un pion s'efface, la tour et la dame passent.
~ w 2rq1rk1/pp3p1p/1b2p1p1/3pP3/5P2/PP5R/1BPQ2PP/R6K b - - 3 18 | Ta tour est déjà en h3. Ta dame d2 veut aller en h6, mais ton pion f4 bouche le chemin.
* r:f4 b:d2h6
> Re8 | Il donne f8 à son roi.
? f5 | Pousse-toi, pion ! | Un coup de pion qui libère la diagonale. | La dame voit h6. Et f5 attaque e6 et g6 en même temps.
> exf5 | Il prend.
? Qh6 | Passe. | Au bord du roi. | Dxh7+ est menacé, et e6 ouvrira la grande diagonale à ton fou b2.
> Rc7 | Il garde f7.
? Qxh7+ | Entre. | h7. | Le roi part en f8, la dame h8 le poursuit. Un pion donné, une autoroute ouverte.
q Quel est le chemin habituel d'une tour vers l'attaque ? | On avance d'abord le pion f ou h (ou il a disparu), puis on glisse sur la troisième rangée.
+ f1-f3-h3, sur la troisième rangée
- a1-a8
- h1-g1

# lift-lure | La tour en h8 | Le roi attiré dans le coin.
~ w 5rk1/1p1n1pp1/4p1p1/3pn1N1/8/1Prq2P1/P4PK1/R3Q2R b - - 7 29 | Ta tour h1 a la colonne h, ton cavalier g5 garde h7. Ta dame e1 est loin.
> Nf3 | Il attaque ta dame, et ton cavalier. Il faut des échecs.
? Rh8+ | Attire le roi. | La tour va jusqu'au bout. | La case h1 est libérée pour la dame, avec échec !
! Nxf3 | Tu reprends une pièce et tu perds l'initiative : ...Txa1 n'est pas loin.
> Kxh8 | Forcé.
? Qh1+ | La dame prend la place de la tour. | La même colonne. | Elle fait en un coup ce que la tour avait préparé.
> Nh2 | Un barrage d'un coup.
? Qxh2+ Kg8 Qh7# | Finis. | Le cavalier g5 garde h7. | La tour ne monte pas toujours pour mater : parfois elle laisse sa place.
`,
);

const fianchetto = themeCourse(
  {
    id: "attack-fianchetto",
    title: "Attaquer un fianchetto",
    description: "Le roque avec g6 et Fg7 : échanger le fou, ouvrir la colonne h, s'installer sur f6 et h6.",
    level: "intermediate",
    category: "attack",
    card: "rnbq1rk1/pp2ppbp/2pp1npB/8/3PP3/2N5/PPPQ1PPP/2KR1BNR b - - 1 7",
    puzzles: [
      real("fianchetto-real", "Contre g6, en vrai", "Cases noires, colonne h, cavalier en f6 : reconnais la bonne idée."),
      real("fianchetto-real-2", "Contre g6, plus profond", "Des attaques plus longues contre le même roque."),
    ],
  },
  `
# fian-plan | Le plan de base | Fe3, Dd2, Fh6 et h4-h5.
@ e4 d6 d4 Nf6 Nc3 g6 | Son fou ira en g7, son roi derrière. Un abri solide, tant que ce fou est là.
? Be3/f4/Nf3 | Prépare la batterie. | Le fou de cases noires sort. | Il fait équipe avec la dame en d2 : ils viseront h6 ensemble.
> Bg7 | Le fou s'installe.
? Qd2 | Place la dame derrière le fou. | Sur la diagonale c1-h6. | La batterie est prête.
* g:e3h6 b:d2h6
> O-O | Il roque.
? O-O-O/Bh6/f3 | Mets ton roi de l'autre côté. | Le grand roque. | Ton roi quitte l'aile roi : tes pions g et h sont libres d'attaquer.
> c6 | Il prépare ...b5.
? Bh6/f3/h4/Kb1 | Propose l'échange des fous. | La case devant son fou. | Sans le fou g7, les cases f6 et h6 n'ont plus de gardien.
q Pourquoi échanger le fou g7 ? | Les pions en f7, g6 et h7 gardent les cases blanches. Les noires (f6, g7, h6) ne comptent que sur ce fou.
+ Il est le seul gardien des cases noires
- Pour gagner un pion
- Parce que les échanges favorisent l'attaquant | D'habitude, c'est l'inverse. Celui-ci est une exception.

# fian-trade | Après l'échange | La dame en f6, la tour en f4.
~ w 3r1rk1/1q3pb1/p1p1b1pB/3p4/4p2Q/1P6/P1P1B1PP/1R3RK1 b - - 1 22 | Tu as la colonne f et la diagonale h4-d8. Le fou g7 tient tout.
> Qd7 | Il se regroupe.
? Bxg7 Kxg7 Qf6+ | Échange, puis entre. | La case f6 n'a plus de gardien. | Ta dame s'installe dans le trou. Aucun pion ne pourra la chasser.
> Kg8 | Il recule. Combien d'attaquants as-tu ? Un seul.
? Rf4 | Invite la tour. | Par la quatrième rangée, vers h4. | Th4 puis Dh8 mat : il n'a presque rien contre. L'ascenseur, encore.
! Bg4 | Il échange volontiers, et respire. La tour était plus rapide.

# fian-f6 | Le cavalier en f6 | Le poste de rêve.
~ w r4rk1/pb3p1p/1p2p1p1/2bnP3/3pN1PN/5P1Q/P3n2P/1B3R1K b - - 2 23 | Il n'a plus de fou de cases noires près du roi. Ton pion e5 soutient f6.
* g:e4f6
> Ndf4 | Il attaque ta dame.
? Nf6+ Kg7 | Entre avec échec. | Le trou, bien sûr. | Le cavalier est imprenable : le roi n'a que g7 ou h8.
? Nf5+ | L'autre cavalier s'en mêle. | Il bouche... et ouvre. | Il dégage la colonne h pour ta dame, avec échec.
> gxf5 | Il prend.
? Qxh7# | Entre. | h7. | Le cavalier f6 garde h7 et g8. Une pièce dans le trou, et le roque n'existe plus.
~ w r4rk1/ppqn1p1p/4p1p1/2P1P3/3QN3/P3P3/6PP/R4RK1 b - - 0 20 | Même trou en f6, autre récompense.
> Qxe5 | Il prend un pion et propose l'échange des dames.
? Nf6+ Qxf6 Rxf6 | Un échec change tout. | Le cavalier, encore. | Si le roi bouge, Cxd7 attaque la dame et la tour. Il préfère rendre sa dame.

# fian-hfile | Ouvrir la colonne h | h4, h5, et l'échange en g6.
~ w r1b2rk1/pp3p1p/4p1p1/2np2qP/3p4/6RQ/PPP1NPP1/1K4NR b - - 4 16 | Ton pion h5 touche g6. Derrière lui : la dame h3, la tour h1. Et la tour g3 regarde g6.
> Qe7 | Elle s'écarte de ta tour.
? hxg6 fxg6 | Ouvre. | Le pion h5 prend. | S'il reprend avec le pion h, ta dame mate en h8.
? Rxg6+ hxg6 Qh8+ | Et casse ce qui reste. | La tour g3. | Le pion h7 est attiré en g6 : la colonne est enfin libre.
> Kf7 | Le roi court.
? Rh7+ Ke8 Rxe7+ | Enfile-le. | L'autre tour, sur la septième rangée. | Échec, et la dame e7 tombe. C'est toujours g6 qui sert de levier.
! Qh7+ | Le roi file par f6 et e5. La tour était meilleure : elle vise aussi la dame.

# fian-sac | Prendre g6 de force | Un pion qui ouvre deux colonnes.
~ w 3rr1k1/1bq2pp1/p2p1P1p/4p2P/4P3/P1NQ4/1PP2P2/2K3R1 b - - 0 22 | Ton pion f6 est déjà au cœur du roque. Il ne peut plus avoir de fou en g7.
> g6 | Il ferme la colonne g. Croit-il.
? hxg6 | Prends. | Le pion h5. | S'il reprend, la tour g1 reprend avec échec.
> fxg6 | Il reprend.
? Rxg6+ | Entre. | La tour g1, soutenue par la dame à venir. | Le pion f6 garde g7 et e7. Dg3 ou Dh3 va suivre : le roi n'a plus un mur debout.
! Qg3 | Il pare par ...g5 ou ...Rh7. Prends tant que c'est avec échec.
~ w r3r1k1/p2p1ppp/b1p1p3/2q1R3/3N4/2P3Q1/P1P2PPP/R5K1 b - - 7 15 | Avant même ...g6, la case g7 se frappe de f5. Ta dame g3 cloue déjà g7.
> Qd6 | Sa dame cloue ta tour e5 devant ta dame g3.
? Nf5 | Attaque sa dame et g7 en même temps. | Le cavalier d4 saute, même sur une case gardée. | S'il prend en f5, Txe8+ découvre ta dame, et la sienne tombe. Il doit fuir.
> Qf8 | Elle défend g7.
? Nxg7 | Prends quand même. | Le cavalier. | Si la dame reprend, Tg5 la cloue sur son roi : elle est perdue.
`,
);

export const ATTACK_KING = [greek, doubleBishop, castleSacs, rookLift, fianchetto];
