import { themeCourse } from "../openings/build";

/** Famous attacking games, to play again move by move: the moves are history, the comments are ours. */

const immortals = themeCourse(
  {
    id: "attack-famous-games",
    title: "Devine le coup : les parties immortelles",
    description: "Morphy, Anderssen, Réti, Edward Lasker : rejoue leurs attaques en trouvant toi-même les coups.",
    level: "intermediate",
    category: "attack",
    card: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16",
  },
  `
# game-opera | La partie de l'Opéra | Morphy contre le duc de Brunswick et le comte Isouard, Paris 1858.
@ e4 e5 Nf3 d6 d4 Bg4 | Dans une loge de l'Opéra de Paris, Morphy joue contre deux amateurs qui se consultent.
? dxe5 | Son fou est sorti trop tôt. Punis-le. | Prends au centre. | S'il reprend avec le pion, l'échange des dames puis Cxe5 gagne un pion.
> Bxf3 | Il est obligé de donner son fou contre ton cavalier.
? Qxf3 dxe5 Bc4 | Reprends en développant, puis vise f7. | La dame, puis le fou. | Deux pièces dehors, une menace de mat en f7. Eux n'ont rien sorti.
> Nf6 | Ils parent le mat.
? Qb3 | Deux cibles d'un coup. | La dame vise f7 et b7. | Double attaque. Ils ne peuvent garder les deux.
> Qe7 | Ils gardent f7, et préparent ...Db4+.
? Nc3/Qxb7 | Morphy préfère le développement au pion. | Le cavalier dame. | Dxb7 gagnait un pion, mais ...Db4+ échangeait les dames. Morphy veut l'attaque.
> c6 | Ils gardent b7 avec la dame.
? Bg5 | Encore une pièce, et un clouage. | Le dernier fou. | Le cavalier f6 est cloué. Toutes tes pièces légères sont dehors, et pas une des leurs, ou presque.
> b5 | Un coup de pion de plus. Un de trop.
? Nxb5 | Ouvre les lignes ! | Le cavalier contre deux pions. | Ils dorment, tu es réveillé : c'est l'heure de sacrifier.
> cxb5 | Ils prennent.
? Bxb5+ Nbd7 O-O-O | Continue avec échec, puis amène la tour. | Le fou, puis le grand roque. | Le roque attaque : la tour d1 regarde d7 en arrivant.
> Rd8 | Ils défendent d7 comme ils peuvent.
? Rxd7 Rxd7 Rd1 | Prends, et remplace. | Une tour part, l'autre arrive. | Le cavalier f6 et la tour d7 sont cloués tous les deux. Ils ne peuvent plus bouger.
> Qe6 | Ils décollent leur dame. Il y a un mat en deux coups.
? Bxd7+ Nxd7 | Prépare la fin. | Le fou prend avec échec. | Le cavalier quitte f6 pour d7. Regarde b8, puis d8.
? Qb8+ Nxb8 Rd8# | Donne ta dame. | La dernière rangée. | Tour et fou, contre toute l'armée. Chaque pièce blanche a joué un rôle ; chaque pièce noire a regardé.

# game-reti | Le mat de Réti | Réti contre Tartakower, Vienne 1910.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 | Une partie rapide entre deux grands noms, à Vienne.
? Qd3/Nxf6+/Bd3/Ng3 | Réti développe sa dame pour roquer long. | La dame soutient e4, sur la colonne d. | Un coup étrange, avec une idée : vider la première rangée pour le grand roque.
> e5 | Tartakower ouvre le centre, son roi encore en e8. Audacieux.
? dxe5 Qa5+ Bd2 Qxe5 | Prends, puis pare l'échec en développant. | Le pion, puis le fou. | Il a regagné son pion, mais sa dame est seule au milieu.
? O-O-O | Le coup préparé. | Le grand roque. | Le cavalier e4 est attaqué deux fois ? C'est un appât.
> Nxe4 | Il mord. Regarde la colonne d.
? Qd8+ | Le coup de la partie. | La dame, au fond. | La dame pour attirer le roi en d8 : ta tour et ton fou sont alignés derrière.
! Qxe4 | Il échange les dames, et tu n'as rien.
> Kxd8 | Forcé.
? Bg5+ | Échec double. | Le fou s'écarte et donne échec lui aussi. | Tour et fou ensemble : boucher ou prendre ne sert à rien.
> Kc7 | S'il va en e8, c'est Td8 mat.
? Bd8# | Finis. | Le fou va là où était le roi. | Mat au onzième coup. Le roi s'est cogné à ses propres pièces.

# game-thomas | La marche du roi | Edward Lasker contre George Thomas, Londres 1912.
@ d4 e6 Nf3 f5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e4 fxe4 Nxe4 b6 Ne5 O-O Bd3 Bb7 Qh5 Qe7 | Les blancs ont une dame en h5, un fou en d3, deux cavaliers au centre. h7 n'a qu'un gardien.
* g:h5h7 b:d3h7
? Qxh7+ | Oublie la prudence. | La dame prend, avec échec. | Le roi doit prendre. Puis il partira pour un long voyage.
! Nxf6+ | ...gxf6 et ta dame, ton cavalier : tout est attaqué. L'ordre compte.
> Kxh7 | Forcé.
? Nxf6+ | Échec double. | Le cavalier e4 s'écarte. | Le fou d3 et le cavalier donnent échec ensemble : le roi doit bouger.
> Kh6 | En h8, c'est Cg6 mat.
? Neg4+ | L'autre cavalier. | Il coupe la retraite. | Le roi ne peut plus reculer : chaque pas l'emmène vers toi.
> Kg5 | Il avance.
? h4+ | Les petits s'en mêlent. | Le pion h. | Chaque échec le pousse d'une rangée. Tu ne perds pas une seconde.
> Kf4 | Il avance encore.
? g3+ Kf3 Be2+ | Guide-le. | Le pion g, puis le fou. | Le fou coupe la route du retour. Il ne reste que la première rangée.
> Kg2 | Le roi noir en g2 !
? Rh2+ Kg1 | Pousse-le au fond. | La tour h1. | Le voilà chez toi. Il ne manque qu'un geste.
? Kd2#/O-O-O# | Un coup de roi qui mate. | Ouvre la première rangée à l'autre tour. | Mat par un coup de roi, ou par le roque ! Le roi noir a traversé tout l'échiquier.

# game-immortal | L'Immortelle | Anderssen contre Kieseritzky, Londres 1851.
@ e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 | Anderssen a donné un fou. Mais la dame noire n'a presque plus de cases.
? Bxf4 | Attaque-la encore. | Le fou c1 prend un pion. | La dame doit fuir, et toutes tes pièces sont en jeu.
> Qf6 | Elle vise b2.
? Nc3 | Laisse b2, sors ton cavalier. | Le dernier cavalier. | Il ira en d5 avec gain de temps. Voilà l'esprit de l'époque... et il est juste.
> Bc5 | Il attaque ta tour g1.
? Nd5/d4 | Avance. | Le cavalier attaque la dame. | Anderssen joue Cd5. Le moteur aime aussi d4 : la partie est gagnée de deux façons.
> Qxb2 | La dame prend, et vise ta tour a1.
> Bd6 | Le coup célèbre : deux tours en prise ! Te1 ou d4 gagnaient plus sûrement, mais qui s'en souviendrait ?
* g:d6e7
> Bxg1 | Il en prend une. Prendre l'autre avec échec, puis ...Db2, aurait encore tenu.
? e5 | Coupe la dame du roi. | Le pion e4. | Elle ne garde plus g7. Prends l'autre tour, si tu veux.
> Qxa1+ | Il la prend, avec échec.
? Ke2 | Tranquillement. | Le roi avance d'un pas. | Une dame, deux tours et un fou gagnés, et il est perdu : ses pièces sont trop loin.
> Na6 | Il garde c7.
? Nxg7+ Kd8 | Commence. | Le cavalier f5. | Le roi doit partir en d8.
? Qf6+ Nxf6 Be7# | Donne aussi la dame. | Le cavalier g8 garde e7 : attire-le. | Mat avec trois pièces légères, telle que la légende la raconte. Les noirs avaient presque tout.

# game-evergreen | La Toujours jeune | Anderssen contre Dufresne, Berlin 1852.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 | Un gambit Evans. Le roi noir n'a pas roqué, et ta tour e1 l'attend.
> Nf6+ | Anderssen donne un cavalier pour ouvrir la colonne e. Cg3 gagnait plus simplement, mais sans la légende.
> gxf6 | Il prend. Et la colonne g s'ouvre pour lui aussi !
? exf6 | Reprends. | Le pion e5. | Le cavalier e7 est cloué sur le roi.
> Rg8 | Sa contre-attaque : dame et tour visent f3 et g2.
? Rad1/Be4 | Amène la dernière pièce. | La tour a1, sur la colonne de d7. | Un coup calme en pleine tempête, discuté depuis plus d'un siècle. Fe4 était plus sûr encore.
> Qxf3 | Il prend, et menace mat en g2. Tu n'as droit qu'à des échecs.
? Rxe7+ | Commence la chasse. | La tour e1. | Chaque coup doit être un échec : le tien, pas le sien.
> Nxe7 | S'il fuit en d8, Txd7+ poursuit.
? Qxd7+ | La dame aussi ! | La dame prend un pion devant le roi. | Elle attire le roi sur la colonne d, sous la tour d1, cachée derrière le fou.
> Kxd7 | Forcé.
? Bf5+ | Échec double. | Le fou d3 s'écarte. | Tour et fou. Le roi a deux cases, et les deux perdent.
> Ke8 | S'il va en c6, Fd7 mate aussi.
? Bd7+ Kf8 Bxe7# | Deux fous pour finir. | Le fou f5, puis le fou a3. | Le pion f6 garde g7 et soutient e7. Aussi verte qu'au premier jour.
`,
);

const masters = themeCourse(
  {
    id: "attack-master-games",
    title: "Devine le coup : les maîtres",
    description: "Steinitz, Rubinstein, Marshall, et le Fischer de treize ans : des attaques longues, à trouver coup par coup.",
    level: "expert",
    category: "attack",
    card: "2r2rk1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N5/1B2Q1PP/R4R1K w - - 5 22",
  },
  `
# game-steinitz | Le roi pris au centre | Steinitz contre von Bardeleben, Hastings 1895.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nxd5 O-O Be6 Bg5 Be7 Bxd5 Bxd5 Nxd5 Qxd5 Bxe7 Nxe7 Re1 f6 Qe2 Qd7 | Les noirs n'ont pas pu roquer : le cavalier e7 est cloué. Il leur faut un seul coup, ...Rf7.
? Rac1/Rad1/Qe4 | Développe la dernière pièce. | L'autre tour, sur une colonne ouverte. | Toutes les pièces blanches jouent. Les noires attendent.
> c6 | Il ferme la colonne c et garde d5.
? d5 | Ouvre une case, au prix d'un pion. | Le pion d4 avance. | Il libère d4 pour le cavalier, qui ira en e6. Un sacrifice de case, pas d'attaque directe.
> cxd5 | Il prend.
? Nd4 | Vise e6. | Le cavalier f3. | Un poste au cœur de la position noire, qu'aucun pion ne pourra chasser.
> Kf7 | Il sort du clouage, et garde e6.
? Ne6 | Entre quand même. | Le cavalier, soutenu par dame et tour. | Il coupe les deux tours noires l'une de l'autre.
> Rhc8 | Il dispute la colonne c.
? Qg4 | Menace g7. | La dame rejoint l'aile roi. | Dxg7+ menace, et le cavalier peut donner un échec à la découverte de la dame d7.
> g6 | Il défend.
? Ng5+ | Découvre la dame. | Le cavalier recule avec échec. | Ta dame g4 attaque la dame d7, et le roi est en échec.
> Ke8 | Il garde sa dame.
? Rxe7+ | Le coup immortel. | La tour prend en e7, protégée par rien. | Si la dame prend, Txc8+. Si le roi prend, Te1+ et la dame d7 tombe. Et les noirs menacent mat en c1 !
> Kf8 | Il refuse. La tour e7 attaque sa dame, et il ne peut pas y toucher.
? Rf7+ | Encore avec échec. | Toujours la même tour. | Toujours imprenable : si la dame la prend, la tour c8 tombe avec échec.
> Kg8 | Il recule.
? Rg7+ | Encore. | La tour se promène. | Il ne peut pas prendre avec le roi : la dame d7 tomberait avec échec.
> Kh8 | Dans le coin.
? Rxh7+ | La tour finit son voyage. | La septième rangée. | Les noirs quittèrent la salle sans jouer. Steinitz montra le mat en dix coups qui suivait.

# game-rubinstein | La dame offerte deux fois | Rotlewi contre Rubinstein, Łódź 1907.
~ b r1bq1rk1/1p3ppp/p1nbpn2/3p4/1PP5/P1N1PN2/1B1Q1PPP/R3KB1R b KQ - 4 10 | Tu as les noirs, dans une position calme. Ses pièces ont perdu un temps ou deux.
? Qe7/dxc4 | Prépare une tour en d8. | La dame quitte la colonne d. | Rubinstein sort ses pièces, sans rien forcer. La combinaison viendra de là.
> Bd3 | Son fou bouge, et il devra rejouer.
? dxc4 Bxc4 b5 | Gagne du temps. | Prends, puis chasse le fou. | Le fou joue trois fois. Ton fou aura b7.
> Bd3 | Il recule.
? Rd8 | Sur la colonne de sa dame. | La tour f8. | Une tour face à une dame : il devra encore bouger.
> Qe2 | Encore un coup de dame.
? Bb7/Ne5/Bc7 | Termine ton développement. | La grande diagonale. | Tes deux fous visent son futur roque. Compte : tu as deux temps d'avance.
> O-O | Il roque dans la ligne de mire.
? Ne5 Nxe5 Bxe5 | Ouvre la diagonale du fou b7. | Le cavalier c6 s'échange. | Tes fous regardent h2 et g2.
> f4 | Il chasse ton fou, et affaiblit e3 et son roi.
? Bc7/Bd6 | Recule en gardant de l'œil. | Une diagonale voisine. | Le fou ira en b6 avec échec. Le recul est une étape.
> e4 | Il prend le centre. Trop tard.
? Rac8/Bb6+ | La dernière pièce. | L'autre tour. | Toutes les pièces noires sont en jeu. Voilà la règle avant toute combinaison.
> e5 | Il attaque ton cavalier.
? Bb6+ Kh1 Ng4 | Échec d'abord, puis saute. | Le fou, puis le cavalier. | Le cavalier attaque h2, et découvre la dame vers h4.
> Be4 | Il bouche la diagonale du fou b7. S'il prend en g4, ...Txd3 !
? Qh4/Nxh2 | Menace mat. | La dame rejoint l'attaque. | ...Dxh2 mat est la menace de Rubinstein. Il n'a que deux façons d'affaiblir son roi.
> g3 | Il attaque ta dame. Retire-la ? Non.
? Rxc3 | Laisse la dame en prise. | Le cavalier c3 défend e4. Supprime-le. | Sans ce cavalier, le fou e4 tombe, et la grande diagonale s'ouvre.
> gxh4 | Il prend la dame.
? Rd2 | Offre encore une tour. | Attaque sa dame, qui garde e4. | Elle est surchargée : si elle prend d2, e4 tombe avec échec.
> Qxd2 | Il prend.
? Bxe4+ Qg2 Rh3 | Récolte la diagonale. | Le fou, puis la tour sur la troisième rangée. | ...Txh2 mat est imparable. Il abandonna. Il a la dame et une tour de plus.

# game-marshall | La dame en g3 | Levitsky contre Marshall, Breslau 1912.
~ b 4r1k1/pp4pp/2n1pr2/2qp4/1b6/2N4B/PPP1QPPP/3R1RK1 b - - 3 17 | Tu as les noirs, et une colonne f ouverte. Les blancs viennent de poser leur dame en e2.
? Bxc3 bxc3 Qxc3 | Gagne un pion en abîmant sa structure. | Le fou prend, puis la dame. | Ta dame s'installe en c3. Elle ira loin.
> Rxd5 | Il reprend un pion par une astuce : e6 est cloué.
? Nd4 | Centralise avec menace. | Le cavalier attaque la dame. | Et ...Cf3+ se prépare : le pion g2 serait cloué ou forcé.
> Qh5 | Elle part vers ton roi.
? Ref8 | Double sur la colonne f. | L'autre tour. | f2 est attaqué trois fois.
! Rf5 | Dxe8+ ! Ta tour e8 n'était gardée par personne.
> Re5 | Il attaque e6.
? Rh6 | Attaque sa dame, et le fou h3 derrière. | La tour glisse sur la sixième rangée. | Une enfilade sur la colonne h.
> Qg5 | Elle s'écarte.
? Rxh3 | Prends. | La tour h6. | Si gxh3, ...Cf3+ fait une fourchette royale. Une pièce de plus.
> Rc5 | Il attaque ta dame. Tu pourrais reculer. Marshall a trouvé autre chose.
? Qg3 | Une case où trois pièces peuvent la prendre. | Devant son roi. | hxg3 Ce2 mat ; fxg3 Ce2+ puis Txf1 mat ; Dxg3 Ce2+ regagne tout. Il abandonna.
! Qb2 | Très bon aussi, une pièce de plus. Mais il y a un coup de légende.

# game-fischer-1 | La partie du siècle, premier acte | Donald Byrne contre Bobby Fischer, New York 1956.
~ b r2q1rk1/pp2ppbp/1np2np1/2Q3B1/3PP1b1/2N2N2/PP3PPP/3RKB1R b K - 6 11 | Fischer a treize ans et les noirs. Le roi blanc est encore en e1. Son dernier coup, Fg5, perd un temps.
? Na4 | Attaque sa dame et c3. | Un cavalier au bord, mais avec une idée. | Si Cxa4, ...Cxe4 attaque la dame et le fou : la colonne e s'ouvre.
> Qa3 | La dame recule.
? Nxc3 bxc3 Nxe4 | Échange, puis prends au centre. | Les deux cavaliers. | Un pion donné pour ouvrir la colonne e, où dort son roi.
> Bxe7 | Il attaque la dame et la tour.
? Qb6 | Pas de panique. | La dame sort en visant b2. | Si Fxf8, ...Fxf8 gagne du temps sur la dame. La qualité ne l'intéresse pas.
> Bc4 | Il se développe enfin, et vise f7.
? Nxc3 | Prends, en visant d1. | Le cavalier e4 découvre la colonne e. | Si Dxc3, ...Tfe8 cloue tout ce qui reste. Le roi est coincé.
> Bc5 | Il attaque ta dame, mais le fou quitte la colonne e. Devant son roi, plus personne.
? Rfe8+ | L'échec d'abord. | La colonne e. | Le roi doit bouger : plus jamais de roque.
> Kf1 | Il tient e2. Ta dame est attaquée, le cavalier c3 aussi.
? Be6 | Le coup de la partie. | Le fou g4 attaque c4... et laisse la dame. | S'il prend la dame, tes pièces légères vont jouer un concert. Prendre en e6 perd aussi.

# game-fischer-2 | La partie du siècle, second acte | Le moulinet et la chasse au roi.
~ b r3r1k1/pp3pbp/1Bp1b1p1/8/2BP4/Q1n2N2/P4PPP/3R1K1R b - - 0 18 | Il a pris la dame b6. Son roi est en f1, ton cavalier en c3, ton fou en e6.
* g:e6c4 b:c3e2
? Bxc4+ | Commence. | Le fou prend avec échec. | Le roi n'a que g1. Maintenant, le cavalier va danser.
! axb6 | Reprendre la dame peut attendre : l'échec d'abord.
> Kg1 | Forcé.
? Ne2+ Kf1 Nxd4+ | Échec, puis échec à la découverte. | Le cavalier part et revient. | Un moulinet : à chaque tour, il ramasse quelque chose. D'abord le pion d4.
> Kg1 | Il recule.
? Ne2+ Kf1 Nc3+ | Reviens. | La même route. | Le cavalier retourne en c3 en attaquant la tour d1.
> Kg1 | Toujours pareil.
? axb6 | Maintenant, prends la dame... enfin, le fou. | Le pion a7. | Et ta tour a8 attaque sa dame a3. Tout tombe avec gain de temps.
> Qb4 | Elle s'échappe et attaque ton fou.
? Ra4 | Protège en attaquant. | La tour a8. | Le fou est gardé, la dame attaquée. Rien ne se perd.
> Qxb6 | Elle grignote.
? Nxd1 | Prends. | La tour d1. | Compte : tour, deux fous et un pion pour la dame. Et son autre tour dort en h1.
q Pourquoi les noirs gagnent-ils avec une dame de moins ? | Tour, deux fous et des pions, tous actifs, contre une dame seule et une tour enfermée. Mat au 41e coup.
+ Leurs pièces sont coordonnées, les siennes dorment
- Leur roi est plus près du centre
- Les blancs ont joué trop vite
~ b 1Q6/5pk1/2p3p1/1p2N2p/1b5P/1bn5/2r3P1/2K5 w - - 21 42 | La position finale : tour, deux fous et un cavalier autour du roi c1. La dame b8 regarde.
`,
);

export const ATTACK_GAMES = [immortals, masters];
