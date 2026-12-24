import { themeCourse } from "../openings/build";
import { real } from "./real";

/** Saving defences: the only move, perpetual check, stalemate, and swindles in lost positions. */

const onlyMove = themeCourse(
  {
    id: "defense-only-move",
    title: "Le seul coup",
    description: "Quand tout perd sauf un coup : éliminer, compter, et jouer sans trembler.",
    level: "advanced",
    category: "defense",
    card: "2r5/pp4k1/1n2Q1p1/2q1p1P1/3p4/5PP1/PPP5/2KR4 w - - 1 31",
    puzzles: [real("only-real", "Il n'y en a qu'un", "De vraies parties. Un seul coup tient : élimine les autres.")],
  },
  `
# only-king | Quelle case pour le roi ? | Deux cases se ressemblent. Une seule gagne.
~ b 6k1/2P3p1/QPr1p2p/4p3/1P2P2P/6P1/1r1B1q2/3R3K w - - 0 37 | Ta dame et ta tour sont chez lui. Son pion c7 est à un pas de la dame. Tout se joue au prochain coup.
> Qa8+ | Échec. Trois réponses : le roi en h7, le roi en f7, la dame en f8.
? Kh7 | Imagine sa dame après Dxc6. Où donnera-t-elle échec ? | Loin de la case d7. | Méthode : pour chaque coup, cherche son prochain échec. En h7, il n'en a pas.
! Kf7 | Dxc6, puis Dd7+ gagnera un temps, et le pion c7 passera.
! Qf8 | Dxf8+ : les dames parties, ses pions courent tout seuls.
> Qxc6 | Il prend ta tour. Pas d'échec : à toi.
? Qf3+ Kh2 Qxd1 | Prends la main et ne la rends plus. | Un échec, puis la tour d1. | Mat est menacé en h1, et le fou d2 tombe. Une case de roi bien choisie valait la partie.

# only-block | Le bouchon, et rien d'autre | Trois parades, une victoire.
~ w r6k/p1p2p1p/bnpq1p2/8/7Q/1P3P2/PBP3PP/4R1K1 b - - 2 19 | Tu as une pièce de moins, mais ses pions du roi sont en miettes. f6 est ta cible.
> Qc5+ | Il cherche l'échange, ou un temps.
? Bd4 | Reste sur la grande diagonale. | Le fou bouche sans cesser de viser. | Le fou attaque la dame, et f6 est toujours visé deux fois.
! Qf2 | Les dames s'échangent, et ta pièce de moins ne se discute plus.
! Kh1 | ...Cd7 garde f6, et tu n'as plus que l'égalité.
> Qf5 | Il garde f6 comme il peut.
? Bxf6+ | Prends quand même. | Le fou, avec échec. | Ta dame protège le fou. Son roi n'a plus un seul pion devant lui.

# only-chain | Une chaîne de coups uniques | Le mat menace, tu n'as que des échecs.
~ w r7/pp4k1/1n2Q1p1/2q1p1P1/3p4/5PP1/PPP5/2KR4 b - - 0 30 | Les deux rois sont nus. Celui qui donne le dernier échec gagne.
> Rc8 | ...Dxc2 mat est menacé.
* r:c5c2 r:c8c2 worried
? Qf6+ | Un échec, mais lequel ? | Celui qui prépare la prise de g6. | Tu gagnes le pion g6, et la case g6 regarde c2. Attaque et défense sur la même ligne.
! c3 | Le mat est paré, son attaque continue : ...Tf8 et ta dame n'a plus rien.
> Kg8 | Il recule.
? Qxg6+ | Continue. | Le pion. | Ta dame surveille maintenant c2 de loin. Regarde la diagonale g6-c2.
> Kf8 | Il fuit encore.
? Rh1 | Plus d'échec utile ? Alors une menace. | La tour change de colonne. | Th8+ arrive, et c2 est gardé par la dame. Quatre coups uniques, une seule idée : c2.

# only-storm | Répondre au milieu du feu | Il y a plusieurs menaces. Trouve le coup qui les traite toutes.
~ w r4kBr/ppp1N1pp/3p4/2bN4/3Pb2q/8/PP3PPP/R1B2RK1 b - - 0 12 | Des pièces en prise partout. Pose tes questions dans l'ordre : son mat d'abord.
> Qg4 | Dame et fou visent g2 : c'est mat.
* r:g4g2 r:e4g2 worried
? f3 | Coupe la diagonale, avec une fourchette. | Un pion. | Le pion attaque la dame ET le fou. Un coup de défense qui prend de la place.
! Ne3 | ...Dh5 et ses pièces respirent, les tiennes restent en prise.
> Bxd4+ | Un échec avant de partir.
? Kh1 | Simple. | Le coin. | Boucher en e3 lui aurait donné un second échec, et le temps de tout ranger.
> Bxf3 | Il détruit ton abri.
? Rxf3+ | Reprends avec gain de temps. | La tour, sur la colonne de son roi. | L'échec change tout : c'est toi qui joues. Ta tour attaquée est devenue attaquante.
q Comment trouver un coup unique ? | On ne le devine pas : on barre les autres. Celui qui reste est le bon, même s'il a l'air étrange.
+ Éliminer un par un ceux qui perdent tout de suite
- Jouer le premier qui semble actif
- Choisir le plus surprenant

# only-discover | Sortir de la ligne | L'échec à la découverte ne se bouche pas toujours.
~ w r4k1r/1b6/1q2PPQ1/1p1pp1P1/1p6/P7/4B1K1/R7 b - - 0 34 | Tu menaces Dg7+ et mat. Son fou b7 regarde ton roi à travers d5.
> d4+ | Le pion s'écarte : échec du fou.
? Kg3 | Sors de la diagonale, et des colonnes. | Le roi avance. | Plus un échec. Ta menace, elle, n'a pas bougé.
! Bf3 | ...Fxf3+ et ...Th3+ : tu le laisses rejouer, et il ne s'arrête plus.
> Qxe6 | Il prend ton meilleur pion.
? Qg7+ | Encaisse. | La case où ton pion f6 te soutient. | Il doit abandonner la tour h8.
> Ke8 | Il part.
? Qxh8+ | Prends. | Avec échec. | Une tour, et toujours la main. Un seul coup calme de ton roi a tout permis.
`,
);

const perpetual = themeCourse(
  {
    id: "defense-perpetual",
    title: "L'échec perpétuel",
    description: "Sauver une partie perdue avec des échecs qui ne finissent jamais : la dame, la tour et le fou, le sacrifice qui ouvre.",
    level: "intermediate",
    category: "defense",
    card: "1k6/1pp2ppp/p7/4Q3/3r4/P3bqPK/1P5P/2R5 w - - 0 26",
    puzzles: [real("perp-real", "Échec, encore, toujours", "De vraies parties mal engagées. Cherche la boucle, pas le mat.")],
  },
  `
# perp-loop | La boucle de la dame | Deux ou trois cases suffisent.
~ w 1k6/1pp2ppp/p7/4Q3/3r4/P3bPPK/1P2q2P/2R5 b - - 0 25 | Tu perds : trop de menaces contre ton roi. Mais le sien n'a que deux pions devant lui.
> Qxf3 | ...Dh5+ et le mat suivront. Tu as un coup. Un seul genre de coup.
? Qxc7+ | Échec, et ne t'arrête plus. | Le pion devant son roi. | Tant que tu donnes échec, ses menaces n'existent pas.
! Qxd4 | ...Fxd4, et tu n'as plus d'échecs, plus de dame.
> Ka7 | Il s'écarte.
? Qc5+ | Reste sur la colonne c. | Deux cases plus bas. | Une case noire, puis une autre : son roi va et vient, ta dame aussi.
> Kb8 | Il revient.
? Qc7+/Qf8+/Qc8+/Qe5+ | Tu connais la musique. | La même case. | Même position trois fois : la partie est nulle. Une défaite effacée.
q Combien de fois faut-il répéter la position ? | Même position, même joueur au trait, mêmes droits : à la troisième, tu peux réclamer la nulle.
+ Trois fois
- Deux fois
- Cinquante fois | Cinquante, c'est l'autre règle : cinquante coups sans prise ni pion.

# perp-battery | Tour et fou | Un moulin sans moulin.
~ w 1k1r3r/p1pb4/B1p5/3p4/3Rp1n1/P3P2p/1PP1N1pR/6K1 b - - 3 29 | Tu as perdu beaucoup, son pion g2 est affreux. Son roi, lui, a deux cases.
> Nxh2 | Il prend ta tour. Reprendre le cavalier perdrait lentement.
? Rb4+ | Cherche une ligne vers son roi. | L'autre tour, sur la colonne b. | Il ne peut aller qu'en a8.
! Kxh2 | Et après ? Il a une tour de plus et un pion en g2.
> Ka8 | Forcé.
? Bb7+ | Le fou s'ajoute. | Il avance d'une case. | La tour protège le fou : le roi ne peut pas le prendre.
> Kb8 | Forcé encore.
? Bxc6+/Ba6+ | Découvre la tour. | Le fou s'en va, l'échec reste. | Le fou part, la tour donne échec ; le fou revient, il donne échec. Il ne sort plus.
~ b 4r1k1/pNp2ppp/2p2n2/8/8/5P2/PPbP2PP/RNB2K2 w - - 0 15 | Deux pièces de moins, avec les noirs. Mais regarde son roi et ses pièces qui dorment.
> b3 | Il enferme ton fou, content de lui.
? Bd3+ Kf2 Re2+ | Le même duo. | Le fou, puis la tour. | La tour est protégée par le fou : elle va manger sur la deuxième rangée, ou répéter.
> Kf1 | Il retourne. S'il va en g3, il a encore plus froid.
? Rxd2+/Re5+/Re6+/Re3+/Re8+ | Un pion au passage. | La tour découvre l'échec du fou. | La nulle est déjà dans ta poche. Tout ce que tu prends en route est un cadeau.

# perp-chase | La dame poursuit seule | Pas à côté de lui : assez loin pour ne pas être prise.
~ w rk2Q3/pp3npp/1q3p2/1Bp2P2/5P2/2b5/PP5P/1K6 b - - 0 26 | Ta dame a donné échec, ton fou b5 l'aide. b2 est en feu.
> Kc7 | Il croit être sorti.
? Qxf7+ | Prends en donnant échec. | Le cavalier. | Tu récupères une pièce, et la chasse continue.
> Kc8 | Il recule.
? Qd7+ | Suis-le. | Ta dame, protégée par le fou. | Il ne peut pas prendre : le fou b5 veille.
> Kb8 | Encore.
? Qe8+ | Le tour est joué. | La huitième rangée. | c7, c8, b8 : son roi tourne dans trois cases, et ta dame aussi.
~ b 1Q6/6bk/3P2pp/5q2/8/7P/PPK5/3R4 w - - 3 39 | Avec les noirs. Son pion d6 va passer. Ton fou g7 est loin... la dame suffira.
> Rd3 | Il se découvre à peine. À peine, c'est assez.
? Qf2+ | Par en bas. | Une case d'où tu vois toute la deuxième rangée. | Boucher ne l'aide pas : tu reviendrais par c5.
> Kc1 | Il descend.
? Qf4+ | La diagonale. | Tu restes sur la colonne f. | Sa tour est clouée au travail : elle ne peut pas boucher.
> Kd1 | Il revient.
? Qf1+ | Et on recommence. | Encore la colonne f. | f2, f4, f1 : la dame danse sur une seule colonne. Partie nulle.

# perp-open | Ouvrir la porte d'abord | Un sacrifice pour atteindre le roi.
~ w 6r1/kb3R1p/pp5p/2q5/3pPQ2/1P4r1/P1P2RP1/7K b - - 6 31 | Ta tour f7 cloue presque le fou b7. Ses tours, elles, vont droit sur toi.
> Rc3 | ...Txc2 ou ...Dh5+ : il menace trop de choses.
? Rxb7+ | Que reste-t-il devant son roi si le fou disparaît ? | La tour. | Il doit reprendre avec le roi, sinon c'est lui qui perd.
! Qf5 | L'échange des dames laisse ses tours maîtresses.
> Kxb7 | Il reprend.
? Qf7+ | Entre. | La septième rangée. | Sa tour g8 est en prise aussi. Échec perpétuel au pire, une tour au mieux.
~ b r6q/3n1pk1/p3p3/1pNnP3/5PB1/2P5/PPQ5/R1B1K3 w Q - 0 27 | Dernier exemple, côté noir.
> Nxd7 | Une pièce de plus pour lui, et tout ton camp est attaqué.
? Qh1+ | La colonne h t'appartient. | Tout au fond. | Son roi doit monter : ses propres pièces dorment en a1 et c1.
! Qh4+ | Df2 ! bouche et propose l'échange. La chasse est finie.
> Kd2 | Il monte.
? Qg2+ | Par derrière. | La deuxième rangée. | Boucher en e2 permet ...Cxf4. Sinon, la dame tourne sans fin.
q Quand chercher un échec perpétuel ? | Si tu es mieux, c'est jeter la victoire. Si tu perds, c'est la première chose à chercher.
+ Quand on perd et que le roi adverse est découvert
- Dès qu'un échec est possible
- Seulement en finale de dames | Là aussi, mais pas seulement.
`,
);

const stalemate = themeCourse(
  {
    id: "defense-stalemate",
    title: "Les ruses du pat",
    description: "Se débarrasser de sa dernière pièce, la tour enragée, le roi dans le coin contre la dame.",
    level: "intermediate",
    category: "defense",
    card: "7k/R7/6R1/8/3P2K1/P5r1/6P1/8 w - - 2 51",
  },
  `
# stale-count | L'inventaire | Combien de coups te reste-t-il, sans cette pièce ?
~ b 7k/1R5P/2N5/8/3K2P1/5r2/8/8 w - - 0 1 | Tout est perdu. Ton roi n'a plus une case : g7, g8 et h7 sont tenues. Il ne te reste que ta tour. Est-ce une mauvaise nouvelle ?
> Ne5 | Il attaque ta tour et se croit au bout du chemin.
? Rd3+ | Donne-la. | Une case où il ne peut que prendre... ou te laisser jouer. | S'il prend, tu n'as plus aucun coup : pat ! La partie est nulle.
! Rf4+ | Rd5, et il s'approche. Ta tour doit rester collée à son roi.
> Ke4 | Il refuse de prendre.
? Re3+ | Insiste. | Toujours à côté de lui. | Elle le suivra partout. Il ne peut ni la prendre, ni lui échapper.
q Quelles sont les deux conditions du pat sauveur ? | On regarde d'abord son roi et ses pions. S'ils sont figés, chaque pièce restante devient un sacrifice possible.
+ Roi sans case, et pions bloqués
- Roi au centre, et pions passés
- Avoir encore sa dame | Elle aussi devra partir.

# stale-rage | La tour enragée | Elle court après le roi et personne n'ose la prendre.
~ b 7k/R7/6R1/8/3P2K1/P5r1/6P1/8 w - - 2 51 | Deux tours contre une. Il lui reste un coup pour gagner, il en choisit un autre.
> Kh5 | Son roi avance, pour aider au mat. Fais l'inventaire de ton roi.
* g:g6g8 g:a7h7
? Rg5+ | Sacrifie-toi avec échec. | Sur la colonne g. | Rxg5 : ton roi n'a plus de case. Pat.
! Rxg6 | Il reprend, et g7 et g8 lui appartiennent : tu es juste perdu.
> Kh4 | Il fuit.
? Rg4+ | Encore. | Un pas plus bas. | Même offre, même refus.
> Kh3 | Il descend.
? Rg3+ | Tu connais la suite. | La même colonne. | On l'appelle la tour enragée. Il ne peut pas quitter la colonne h sans perdre sa tour g6.
> Kh2 | Il se colle à son pion.
? Rxg2+ | Même celui-là. | Le pion. | Prise ou pas, la partie est nulle.

# stale-king | Le roi actif et bloqué | Le pat n'attend pas toujours dans un coin.
~ b 8/8/8/5N2/p1p1P3/k1PrK3/P6R/8 w - - 1 50 | Ton roi est chez lui, en a3. Regarde ses cases : a2, b2, b3, b4. Et tes pions : a4, c4.
> Kf4 | Il protège son cavalier. Toutes tes cases sont prises : c'est le moment.
? Rf3+ | Offre ta tour. | Avec échec, sur la colonne f. | Rxf3, et tu n'as plus un coup.
! Re3 | Sans échec, il te laisse la tour et gagne tranquillement.
> Ke5 | Il refuse.
? Rxf5+ | Prends au passage. | Le cavalier. | S'il reprend, pat. Sinon, tu as gagné une pièce. Le roi bloqué était ta plus grande force.

# stale-queen | Seul contre la dame | Un pion en septième et un coin.
~ b 8/8/5K2/8/8/1Q6/p7/1k6 b - - 0 1 | Une dame contre un pion, normalement, c'est perdu. Mais ce pion-là est sur la colonne a.
* r:b3b1
? Ka1 | Devant ton pion. | Le coin. | S'il veut approcher son roi, il doit cesser de donner échec : et tu es pat. Il ne progresse pas.
! Kc1 | Da2 : plus de pion, plus de partie.
~ b 8/8/8/3K4/8/1Q6/2p5/1k6 b - - 0 1 | Le pion c, cette fois. La ruse est encore plus belle.
q Que se passe-t-il si tu laisses ton pion en jouant Ra1 ? | La dame en c2 enlève b1, b2 et a2 à ton roi. Il n'a plus de coup, et n'est pas en échec.
+ Dxc2 est pat
- Dxc2 gagne
- Rien, Dxc2 est illégal
? Ka1 | Alors joue-le. | Le coin, pas la case de promotion. | Avec un pion a ou h, f ou c en septième, si son roi est loin, la dame ne gagne pas.
! Kc1 | Rd4 ! puis Rc3 et mat. Garder le pion perdait la partie.
> Qc3+ | Il cherche encore.
? Kb1 | Menace de promouvoir. | Retour près du pion. | b1, a1, b1, a1 : il tourne en rond, et toi aussi.
q Avec quels pions en septième la dame ne gagne-t-elle pas, roi loin ? | Pions tour : pat dans le coin. Pions fou : pat si elle prend. Les autres n'offrent aucun abri.
+ a, c, f et h
- b, d, e et g
- Tous

# stale-last | Le dernier pion | Prendre, ou se laisser enfermer au bon endroit.
~ w 8/8/7p/8/7k/5q2/7R/6K1 b - - 5 60 | Une tour contre une dame et un pion. Tu viens de donner échec.
> Kg3 | Son roi se cache derrière ta tour. Il touche h2 et menace mat. Perdu ?
? Rh3+ | Une fourchette qu'il ne peut pas refuser. | La tour, une case plus haut. | Roi et dame sur la même rangée. Dxh3 ? Ton roi n'aurait plus de case : pat.
! Rg2+ | Il prend avec la dame, et cette fois c'est mat.
> Kg4 | Il refuse de prendre, mais sa dame reste en f3.
? Rxf3 | Prends la dame. | La tour. | Il reprendra ta tour, et ton roi ira dans le coin h1 : son pion h ne passera jamais.
~ w 8/8/8/5k2/8/2p5/2K5/1q6 w - - 0 1 | Autre fin. Il vient de promouvoir avec échec. Dame ou pion : que prends-tu ?
? Kxb1 | Pas de ruse : la dame. | Le roi. | Reste un pion en c3, et ton roi devant lui. Le reste est une affaire de cases.
> Ke4 | Il arrive.
? Kc2/Kc1 | Mets-toi devant. | Juste devant le pion. | Tant que ton roi tient c1 et c2, le pion n'avance qu'à ses dépens.
> Kd4 | Il protège.
? Kc1 | Recule tout droit. | Jamais de côté. | S'il avance en d3, tu iras en d1, face à lui.
! Kb1 | Rd3 ! puis Rd2 : il passe devant toi, et le pion aussi.
! Kd1 | Rd3 ! et c'est toi qui dois céder.
> Kd3 | Face à face, presque.
? Kd1 | Prends l'opposition. | En face de lui. | ...c2+ Rc1 Rc3 : pat. Le roi enfermé est un roi sauvé.
`,
);

const lost = themeCourse(
  {
    id: "defense-lost-position",
    title: "Rester calme en position perdue",
    description: "Une position perdue n'est pas une partie perdue : tendre un dernier piège, regarder son roi, profiter de son relâchement.",
    level: "intermediate",
    category: "defense",
    card: "6Q1/4kp2/p3p2B/1p1p4/3Pn3/4P3/Pq2rPPP/2R1R1K1 b - - 1 24",
    puzzles: [
      real("lost-real", "Renverser la table", "Tu as moins de matériel, et c'est à toi de jouer. Regarde son roi."),
      real("lost-real-2", "Renverser la table (suite)", "Les mêmes idées, dans des positions plus dures."),
    ],
  },
  `
# lost-breathe | Respirer, puis regarder son roi | Il pense que c'est fini. Pas toi.
~ b 6Q1/4kp2/p3p2B/1p1p4/3Pn3/4P3/Pq2rPPP/R3R1K1 w - - 0 24 | Son fou h6 et sa dame g8 sont chez toi, il a du matériel de plus. Ne regarde pas ce qui te manque : compte tes attaquants.
> Rac1 | Il sauve sa tour, sûr de lui. Il n'a pas regardé f2.
* g:b2f2 g:e2f2 g:e4f2
? Rxe1+ | Enlève le gardien de la première rangée. | Une prise avec échec. | Ta tour a disparu, la sienne aussi. f2 n'est plus gardé que par son roi.
! Qxc1 | Ff8+ ! et c'est ton roi qui est mat. Il fallait garder la main.
> Rxe1 | Forcé.
? Qxf2+ Kh1 Qxe1# | Termine. | f2, puis e1. | Mat. Il avait mieux qu'une tour à sauver : son roi.
q Quelle est la première chose à faire dans une position perdue ? | Un adversaire qui gagne cherche à finir vite, et vérifie moins. C'est ta meilleure chance.
+ Chercher ce que son roi a laissé sans garde
- Jouer très vite | Tu lui fais cadeau de ton temps.
- Échanger toutes les pièces | Celui qui a du retard garde des pièces, pas des finales.

# lost-rank | La dernière rangée, dernier espoir | Le piège le plus simple marche encore.
~ w 3r2k1/pp3ppp/2r5/8/4b3/P3P1Q1/1q3PPP/3RR1K1 b - - 1 22 | Il te manque du matériel. Ses trois pions du roi, eux, n'ont jamais bougé.
> Rxd1 | Il prend ta tour. Reprendre par habitude ?
? Qb8+ | La rangée que sa tour vient de quitter. | Ta dame, tout droit. | Sa tour d8 gardait la porte. Elle est en d1.
! Rxd1 | Il garde son fou de plus, et la partie continue sans toi.
> Rc8 | Il bouche.
? Qxc8+ Rd8 Qxd8# | Mange tout. | Prends chaque bouchon. | Mat. Il avait une pièce de plus, et pas de lucarne.
~ b 2r3k1/5ppp/2B1p3/1Q1n4/3q3P/pP4P1/P1R2P2/1K6 w - - 7 35 | Avec les noirs, un cavalier attaqué.
> Bxd5 | Il le prend, tranquille. Sa tour c2 est clouée sur rien... regarde mieux.
? Qd1+ | Oublie le fou. | La première rangée. | Il n'a qu'une réponse : ramener la tour.
! exd5 | Txc8 est échec : c'est toi qui tombes sur la dernière rangée.
> Rc1 | Forcé.
? Qxc1#/Rxc1# | Et voilà. | La dame, soutenue par ta tour c8. | Mat. La colonne c travaillait pour toi depuis le début.

# lost-king | Son roi s'est trop promené | Une position gagnée donne des ailes aux rois.
~ b 3R4/2Qbkp2/p1p3p1/P5P1/3P1P2/2q3K1/6P1/8 w - - 3 35 | Il menace mat ou presque. Tu lui as donné échec, il a le choix entre deux cases.
> Kh4 | La mauvaise. Son roi est au bord, ses pions l'entourent.
? Qe1+ | Par la diagonale. | La première rangée. | Il ne peut que boucher en g3.
! Qxd4 | Un pion contre un mat : Rg3, et l'occasion est passée.
> g3 | Forcé.
? Qh1# | L'autre côté. | Le coin. | Mat. Au bord de l'échiquier, un roi a deux fois moins de cases.
~ b 3b1r2/3Q2pk/3pBpRp/2r1pP2/8/1P6/5qPP/5RK1 w - - 0 34 | Une deuxième fois. Il prend ta dame !
> Rxf2 | C'est fini ? Regarde sa première rangée.
? Rc1+ | Entre. | La tour c5. | Seule la tour f2 peut revenir.
> Rf1 | Forcé.
? Bb6+ Kh1 Rxf1# | L'autre diagonale. | Le fou d8 réveillé. | Mat. Une dame de moins, une tour et un fou bien placés.

# lost-count | Calculer jusqu'au bout | Quand il ne reste que des échecs, on les compte tous.
~ w 2k2r1r/1p6/P3q3/4P2p/3n2p1/2N5/2P3P1/R3Q1K1 b - - 0 29 | Son cavalier est au centre, tes pièces sont peu nombreuses.
> Nxc2 | Fourchette : dame et tour. Il se croit gagnant.
? axb7+ | Commence par ouvrir la colonne a. | Ton pion a6. | La tour a1, attaquée, devient la pièce la plus forte.
! Qe4 | ...Db6+ ! puis ...Cxa1 : il range tout avec un échec.
> Kb8 | Il se met à l'abri devant ton pion.
? Ra8+ | Donne la tour pour attirer le roi. | Tout droit, tout au bout. | Il ne peut pas prendre sans laisser le pion se promouvoir.
> Kxb7 | Il prend le pion.
? Qe4+ | La grande diagonale. | Ta dame au centre. | Son roi, et derrière lui rien ni personne pour l'aider.
> Qc6 | Il propose l'échange.
? Ra7+ | Refuse poliment. | La tour attire encore le roi. | S'il prend ta tour, il ne garde plus sa dame.
> Kxa7 | Il prend.
? Qxc6 | Encaisse. | La dame. | Une dame entière. Cinq coups forcés, comptés avant de partir.
q Quand abandonner ? | Tant qu'il peut se tromper et que tu as une idée, joue. Quand il n'y a plus ni l'un ni l'autre, serre-lui la main.
+ Quand il n'y a plus rien à tenter ni à apprendre
- Dès qu'on perd une pièce
- Jamais, même roi seul contre deux dames | On a le droit. Mais une autre partie t'attend.
`,
);

export const DEFENSE_SAVE = [onlyMove, perpetual, stalemate, lost];
