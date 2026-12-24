import { themeCourse } from "../openings/build";
import { real } from "./real";

/** First defences: seeing the threat, the five answers, checks, the castled king, opening traps. */

const seeThreat = themeCourse(
  {
    id: "defense-see-threat",
    title: "Voir la menace",
    description: "Une seule question, posée à chaque coup : que veut-il ? Menace de mat, menace cachée, fausse menace.",
    level: "beginner",
    category: "defense",
    card: "q1rr2k1/5ppp/p2Pp1b1/4Q3/2pB4/1R6/PP3PPP/5RK1 b - - 1 24",
    puzzles: [real("threat-real", "Que veut-il ?", "De vraies parties. Trouve d'abord sa menace, ensuite ta réponse.")],
  },
  `
# threat-ask | La question à chaque coup | « S'il rejouait tout de suite, que ferait-il ? »
~ b q1rr2k1/5ppp/p2Pp1b1/4Q3/2p5/1R2B3/PP3PPP/5RK1 w - - 0 24 | Imagine que ton adversaire joue deux fois de suite. C'est la meilleure façon de voir une menace.
> Bd4 | Son fou se place derrière sa dame. S'il rejouait, que ferait-il ?
* r:e5g7 r:d4g7 worried
q Quelle est sa menace ? | Dame et fou visent g7, gardé par ton roi seul. Au prochain coup, ce serait mat.
+ Dxg7 mat
- Dxe6 | Un pion, oui, mais il y a bien plus grave.
- Tb7 | Pas encore : regarde vers ton roi.
? f6 | Coupe la diagonale. | Un pion peut se mettre entre la dame et g7. | La ligne est coupée, et sa dame est attaquée. Une bonne défense gagne aussi du temps.
! Rxd6 | Tu prends un pion, et Dxg7 est mat. Ses menaces d'abord, tes envies ensuite.
> Qxe6+ | Il prend un pion avec échec. C'est moins grave.
? Bf7 | Pare en attaquant. | Le fou g6 revient. | Il bouche l'échec, attaque la dame, et derrière elle la tour b3. La menace est passée, l'orage avec.

# threat-two | Deux dangers à la fois | Un coup qui pare le mat, et le coup d'après.
~ b r2q1r1k/p4ppp/1p6/7Q/3p4/2N2P1P/PPP1B3/2K3R1 w - - 0 20 | Tu as l'avantage, et son cavalier est en prise. C'est là qu'on oublie de regarder.
> Bd3 | Le fou vise h7. Sa dame aussi.
* r:d3h7 r:h5h7 worried
? g6 | Ferme la diagonale du fou. | Un pion devant ton roi. | Le fou bute sur g6, et la dame est attaquée.
! dxc3 | Le cavalier est bon, mais Dxh7 est mat.
> Qe5+ | Elle s'échappe avec échec, par la diagonale que tu viens d'ouvrir.
? f6 | Referme. | Un pion encore, avec gain de temps. | L'échec est paré, la dame attaquée une fois de plus. Chaque trou a eu son bouchon.
> Qf4 | Elle recule. Plus de menace ? Vérifie, puis sers-toi.
? dxc3 | Maintenant, oui. | Le cavalier attend toujours. | Une pièce de plus. Elle n'était pas pressée ; ton roi, si.

# threat-capture | Comment reprendre ? | Deux façons, dont une perd une tour.
~ w r3kb1r/pp1n1pp1/2p1p1p1/3pPn2/3P1B1q/1N1B1PP1/PPP4P/R2QK2R b KQkq - 0 12 | Même une prise demande la question. Sa dame h4 regarde ton pion h2, et ta tour derrière.
* r:h4h1
> Nxg3 | Il prend un pion. Son cavalier est offert deux fois.
q Que se passe-t-il après hxg3 ? | Le pion h2 bouchait la colonne h. Dès qu'il part, ta tour h1 est nue.
+ La colonne h s'ouvre : ...Dxh1+
- Rien, je gagne un cavalier
- Il reprend en g3 seulement | Il a mieux : regarde au bout de la colonne.
? Bxg3 | Reprends sans ouvrir la colonne. | Le fou f4. | Le pion h2 reste devant ta tour. La dame noire est même attaquée.
! hxg3 | ...Dxh1+ : ta tour tombe. Le pion h2 avait un travail.
> Qxg3+ | Il insiste.
? hxg3 | Maintenant tu peux. | Le pion h. | Il prendra ta tour avec échec : Ff1 ! bouche et sauve ta dame. La sienne est perdue.

# threat-fake | La fausse menace | Toutes les menaces ne méritent pas une réponse.
~ b r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3 | Son fou attaque le cavalier qui garde e5. Menace-t-il vraiment de gagner le pion ?
* r:b5c6 b:c6e5
? a6/Nf6/Bc5/Be7 | Demande-lui ses intentions, ou développe. | Un petit pion, ou le cavalier roi. | Tu ignores la « menace » : il faut d'abord vérifier qu'elle existe.
> Bxc6 | Il la met à exécution.
? dxc6 | Reprends en ouvrant ta dame. | Le pion d. | La colonne d est ouverte pour ta dame. Retiens ce détail.
> Nxe5 | Il prend le pion. Est-il gagné ?
? Qd4 | Attaque deux choses à la fois. | Ta dame, au centre. | Le cavalier e5 et le pion e4 sont attaqués : tu récupères ton pion. La menace était fausse.
q Que faire devant une menace ? | On joue le coup dans sa tête, jusqu'au bout. Si la réponse est bonne pour toi, garde ton temps.
+ Vérifier qu'elle est réelle avant d'y répondre
- Y répondre toujours, par prudence | Tu perdrais un temps à chaque fois.
- L'ignorer toujours | Certaines finissent en mat !

# threat-gift | Le pion offert | « Pourquoi me laisse-t-il ça ? »
~ w 3Q4/q4ppk/p3p2p/1pr1n3/8/6P1/PP3PBP/4R1K1 b - - 3 29 | Avant sa menace, demande aussi ce que son coup abandonne.
> Rc2 | Il vise f2 : sa dame a7, sa tour c2. La menace est sérieuse.
* r:c2f2 r:a7f2 worried
? Be4+ | Une réponse qui donne échec passe avant tout. | Ton fou g2 trouve une diagonale. | L'échec, et derrière, la tour c2 sur la même ligne.
! Rxe5 | Tu prends un cavalier, et ...Dxf2+ te met dans un grand danger.
> g6 | Il bouche.
? Bxc2 | Encaisse. | Le fou. | La tour qui menaçait a disparu. La meilleure défense a été de regarder ce qui n'était pas gardé.
`,
);

const fiveAnswers = themeCourse(
  {
    id: "defense-five-answers",
    title: "Les cinq réponses à une menace",
    description: "Prendre, partir, protéger, boucher, contre-attaquer : les passer en revue, toujours dans le même ordre.",
    level: "beginner",
    category: "defense",
    card: "r4r1k/5p1n/p2pb3/2p1p1qQ/2P1P3/3P3R/1PBN1PPP/R5K1 b - - 1 23",
    puzzles: [real("five-real", "Laquelle des cinq ?", "De vraies parties : passe les cinq réponses en revue.")],
  },
  `
# five-take | Prendre l'attaquant | La première à vérifier, souvent la meilleure.
~ b r4r1k/5p1n/p2pb3/2p1p1qQ/2P1P3/3PR3/1PBN1PPP/R5K1 w - - 0 23 | Cinq réponses existent. La première : peut-on simplement prendre ce qui menace ?
> Rh3 | Sa tour rejoint la colonne h : Dxh7 mat est menacé.
* r:h5h7 r:h3h7 worried
? Bxh3 | Qui voit la case h3 ? | Ton fou e6, de loin. | L'attaquant a disparu. Les fous défendent souvent à l'autre bout de l'échiquier.
! Qxh5 | Tu échanges les dames et il garde sa tour. Il y avait une tour entière à prendre !
> Qxg5 | Il échange les dames.
? Nxg5 | Reprends. | Le cavalier. | Une tour de plus, plus de dames : la défense a gagné la partie.
~ b 1r3rk1/3n2pp/p1pqbp2/2p1p3/4P2N/PPNP2QP/2P3P1/1R3RK1 w - - 1 24 | Encore une fois, avec un cavalier trop gourmand.
> Nf5 | Il attaque ta dame et vise g7.
? Bxf5 | Même réflexe. | Encore le fou e6. | Pas de panique devant un cavalier avancé : s'il est prenable, on le prend.
> exf5 | Il reprend.
? Qd4+ Kh2 Qxc3 | Et regarde ce qui traîne derrière lui. | Un échec au centre, puis le cavalier c3. | Défendre, puis punir. Son attaque avait laissé c3 sans garde.

# five-move | Partir | S'en aller, mais vers une bonne case.
~ b 5r2/7k/4p2p/p7/q1pPP3/2P2r2/PQ5K/1R4R1 w - - 2 34 | Deuxième réponse : la pièce attaquée s'en va. De préférence avec une menace.
> Qg2 | Sa dame attaque ta tour f3 et regarde g7 : Dg7 mat est menacé.
* r:g2f3 r:g2g7 worried
? Rf2 | Sauve ta tour ET pare le mat. | Sur la même colonne, plus loin. | La dame est clouée devant son roi. Partir, oui, mais en attaquant.
! Rh3+ | La dame prend la tour. Ce n'était pas une fuite, c'était un cadeau.
> Rb7+ | Il cherche un échec.
? Kh8 | Écarte-toi. | Le coin. | Il n'a plus rien : sa dame est toujours clouée, et elle tombera.

# five-protect | Protéger | Ajouter un gardien, si possible avec gain de temps.
~ w r5k1/1pp5/n5qp/3Pp3/1PP1p2p/1QN2r1P/4KPP1/2RR4 b - - 0 27 | Troisième réponse : garder la case menacée.
> Qxg2 | Il attaque f2 avec la dame et la tour : ...Dxf2 est mat.
* r:g2f2 r:f3f2 worried
? Rg1 | Le meilleur gardien est celui qui attaque. | Une tour sur la colonne g. | La dame est clouée devant son roi : elle ne peut même plus partir. f2 respire.
! Nxe4 | Un bel échange, mais ...Dxf2 est mat.
> Rxf2+ | Il se débat.
? Ke3 | Le roi s'approche. | Une case où aucune pièce ne l'atteint. | Tour et dame sont attaquées toutes les deux. Un roi actif défend très bien.

# five-block | Boucher | Mettre une pièce entre l'attaquant et la cible.
~ w rnb1kb1r/ppp2pp1/5n1p/8/2NqP3/3P3P/PPP2PP1/RNBQK2R b KQkq - 0 7 | Quatrième réponse : couper la ligne. Elle ne sert ni contre un cavalier, ni contre un pion.
> Bc5 | Dame et fou visent f2. Le mat menace.
* r:d4f2 r:c5f2 worried
? Be3 | Coupe la diagonale. | Ton fou c1. | Il bouche, il développe, et il attaque la dame. Trois travaux pour une pièce.
! O-O | Tu protèges f2 une fois, mais Fe3 gagnait une pièce entière.
> Bb4+ | Il sauve sa dame avec un échec.
? c3 | Bouche encore, avec un pion. | Un pion attaque deux pièces. | Fourchette du pion : la dame ou le fou. Un bouchon qui mord.

# five-counter | Contre-attaquer | Une menace plus forte que la sienne.
~ b r1bqk2r/ppp2pp1/3p4/4p3/2BbP1Q1/P1N5/1PPP1PP1/R1B2RK1 w kq - 0 11 | Cinquième réponse, la plus fine : ne pas défendre, mais menacer plus gros. Regarde ta tour h8.
* b:h8h1 b:d8h4
> Qxg7 | Il attaque ta tour, et f7. Défends-tu ?
? Qh4 | Le roi blanc vaut plus que ta tour. | La dame sur la colonne h. | ...Dh1 mat ou ...Dh2 mat menace. Il n'a pas le temps de profiter.
! Rf8 | Prudent, mais Fg5 ou d3 suit, et c'est lui qui attaque.
> Bxf7+ | Un échec pour gagner du temps.
? Kd8 | Écarte-toi, sans perdre de vue la menace. | Un pas de côté. | Ses échecs sont finis, ta menace reste.
> Qxh8+ | Il prend la tour, pour garder h2 et h1.
? Qxh8 | Reprends. | La dame. | Une dame contre une tour et un pion. Attention : une contre-attaque se calcule, elle ne s'espère pas.
q Dans quel ordre chercher ? | Prendre règle le problème pour de bon. Contre-attaquer demande le plus de calcul : on le garde pour la fin.
+ Prendre, partir, protéger, boucher, contre-attaquer
- Contre-attaquer d'abord, toujours
- Partir d'abord, toujours | Une pièce qui fuit perd souvent un temps.
`,
);

const checks = themeCourse(
  {
    id: "defense-checks",
    title: "Répondre à un échec",
    description: "Trois parades, et souvent une seule bonne : boucher avec la bonne pièce, bouger le roi, accepter ou non le sacrifice.",
    level: "beginner",
    category: "defense",
    card: "r1bqk1nr/pp3ppp/8/3Pp3/Qb1nP3/2N5/PP4PP/R1B1KBNR b KQkq - 1 9",
    puzzles: [real("check-real", "En échec, pour de vrai", "Ton roi est attaqué. Prendre, boucher ou partir ?")],
  },
  `
# chk-block | Boucher avec la bonne pièce | Un bouchon qui attaque vaut deux bouchons.
~ b r4b1q/1bp5/p1n3k1/1p3p1p/3P2p1/PQP1P3/5PPP/R1B1R1K1 w - - 2 21 | Ton roi est loin de chez lui, mais tu as une pièce de plus. Reste calme.
> Qe6+ | Échec. Tu peux boucher, ou reculer le roi.
? Qf6 | Bouche en proposant l'échange. | Ta dame dans le coin. | L'attaquant n'a que sa dame. Si elle s'échange, il n'y a plus d'attaque.
! Kh7 | Dxf5+ suit, et les échecs continuent.
> Qxf6+ | Il n'a rien de mieux.
? Kxf6 | Reprends. | Le roi. | Une pièce de plus, plus de dames : ton roi au centre devient même un atout.
~ b r3bR2/1p1qr1pk/p6p/4R3/P2B4/8/1P4PP/5Q1K w - - 3 32 | Autre bouchon, autre raison.
> Qd3+ | Échec sur la grande diagonale. Quatre pièces peuvent s'interposer.
? Bg6 | Choisis celle qui laisse la dame et les tours libres. | Le fou e8. | Il ouvre aussi la huitième rangée : ta tour a8 attaque sa tour f8.
! g6 | Tu ouvres la diagonale de son fou d4 vers ton roi.
> Rxe7 | Il échange.
? Qxe7 | Reprends, et attaque. | La dame. | Sa tour f8 est visée deux fois. Le bouchon était le début de la contre-attaque.

# chk-interpose-attack | Boucher en menaçant | Un échec qui se retourne.
~ b r1bqk1nr/pp3ppp/8/3Pp3/1b1nP3/2N5/PP4PP/R1BQKBNR w KQkq - 0 9 | Ton cavalier d4 et ton fou b4 sont actifs. Le roi blanc n'est pas à l'abri.
> Qa4+ | Une fourchette : le roi et ton fou b4. Vraiment ?
* r:a4e8 r:a4b4
? Bd7 | Bouche en attaquant sa dame. | L'autre fou. | Il peut prendre b4... et c'est ce que tu veux. Regarde c2.
> Qxb4 | Il se sert.
? Nc2+ | Sers-toi aussi. | Une fourchette de cavalier. | Le roi et la dame. Son échec l'avait placée sur la mauvaise case.
> Kd1 | Il fuit.
? Nxb4 | Prends. | La dame. | Une dame pour un fou. Bien répondre à un échec, c'est regarder où il a mis sa pièce.

# chk-king | Bouger le roi | Vers la case qui n'a pas de lendemain.
~ w rnb2rk1/ppp5/4ppp1/8/1P5Q/8/P4PP1/2qRK2R b K - 3 18 | Ta dame h4 et ta tour h1 dominent la colonne h. Il lui reste des échecs.
> Qc3+ | Où aller ? Ta tour d1 est aussi une option.
? Kf1 | Pense à la colonne h : qui la tient ? | Une case qui laisse la tour h1 défendue et libre. | Plus aucun échec sérieux, et Dh7 ou Dh8 mat menace toujours.
! Rd2 | Tu cloues ta propre tour, et ...Dxb4 ou ...Dc1+ lui rend du jeu.
> Kf7 | Il s'enfuit avant l'orage.
? Qh7+ Ke8 Qxg6+ | À toi les échecs. | Suis-le sur la septième. | Un seul bon coup de roi, et c'est lui qui court.
~ b 2k2r1r/ppp2Qpp/2np3q/8/2B1P2P/5N2/PP3PP1/R3R1K1 w - - 1 19 | Avec les noirs, après un grand roque.
> Be6+ | Échec. Son fou et sa dame sont tout près.
? Kb8 | Le coin habituel. | Loin de la diagonale. | Sa dame f7 est toujours attaquée par ta tour f8. L'échec n'a rien changé.

# chk-accept | Accepter le sacrifice ? | Compte ses attaquants avant d'avoir peur.
~ w r1bq1rk1/p1p3pp/2pb1n2/3p2N1/3QP3/2N5/PPP3PP/R1B2RK1 b - - 0 11 | Un sacrifice en h2 fait toujours peur. Applique la méthode : qui suit ?
> Bxh2+ | Il donne son fou. Un cadeau grec... en a-t-il les ingrédients ?
? Kxh2 | Compte : un cavalier, une dame derrière ton cavalier g5. | Prends. | Sa dame ne peut pas aller en h4 : ton cavalier et ton fou tiennent les cases.
! Kh1 | Tu refuses, il garde un pion et son fou. Rien ne t'y obligeait.
> Ng4+ | Le refrain.
? Kg1 | Retourne chez toi. | La case de départ. | Sa dame est face à ton cavalier g5, gardé par le fou c1. Une pièce de plus, et c'est tout.
~ b r3r3/pQ3p1k/2p3pp/P1n5/4B3/6P1/2Pq1P1P/R4RK1 w - - 1 22 | Avec les noirs, même calcul.
> Bxg6+ | Il sacrifie pour attirer ton roi.
? Kxg6 | Accepte. | Le roi prend. | Sa dame est seule à l'attaque : elle donnera un échec, puis plus rien.
> Qxc6+ | Voilà l'échec.
? Ne6 | Bouche en restant solide. | Le cavalier, gardé par la tour et le pion. | Une pièce de plus. Un sacrifice sans deuxième attaquant est un cadeau.

# chk-discovered | L'échec à la découverte | Le seul qu'il faut prévoir un coup avant.
~ b rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2 | L'échec double et l'échec à la découverte se parent mal. On les voit venir.
> Nf6 Nxe5 Nxe4 Qe2 | La dame est en face de ton roi. Entre eux : deux cavaliers, un de chaque camp.
* r:e2e8 worried
q Que se passe-t-il si tu recules par ...Cf6 ? | Le cavalier e5 s'écarte avec échec à la découverte, et prend ta dame au passage.
+ Cc6+ découvre l'échec et gagne la dame
- Rien, mon cavalier est sauvé | C'est la catastrophe la plus fréquente de cette ouverture.
- Il gagne un pion
? Qe7 | Garde la colonne fermée. | Ta dame en face de la sienne. | Le cavalier e4 est perdu, mais le sien, en e5, l'est aussi.
! Nf6 | Cc6+ ! La dame blanche donne échec, et le cavalier prend la tienne au coup suivant.
> Qxe4 | Il prend.
? d6 | Attaque le cavalier, cloué devant sa dame. | Un petit pion. | Tu récupères la pièce, avec un pion de moins. Un moindre mal.
`,
);

const castled = themeCourse(
  {
    id: "defense-castled-king",
    title: "Défendre le roi roqué",
    description: "La lucarne, la dernière rangée, les pions qu'on ne touche pas et les pièces qui restent à la maison.",
    level: "beginner",
    category: "defense",
    card: "1R3r1k/5ppp/b3p3/3p4/q2PnB2/2P1P3/P3QPPP/5RK1 b - - 5 22",
    puzzles: [real("castled-real", "Tenir la maison", "Dernière rangée, lucarne, retour d'une pièce : défends ton roi.")],
  },
  `
# cas-luft | La lucarne | Un petit coup de pion, avant qu'il ne soit trop tard.
~ b 6k1/5ppp/8/8/8/1P6/r4PPP/3R2K1 b - - 0 1 | Ton roi est bien rangé derrière ses trois pions. Trop bien rangé.
* r:d1d8 worried
q Que menacent les blancs ? | La tour entre en d8 et ton roi n'a aucune case : tes propres pions l'enferment.
+ Td8 mat
- Td7
- Rien, il n'y a presque plus de pièces | Une tour suffit pour ce mat.
? h6/g6/h5/Kf8/f6/f5 | Donne de l'air à ton roi. | Un pion avance d'une case. | On appelle cela une lucarne. Souvent, ...h6 est le meilleur : il ne perd aucune case importante.
! Rb2 | Td8 est mat. Ton pion attendra.
! Ra3 | Td8 est mat. Ton pion attendra.
q Quand ouvrir la lucarne ? | Trop tôt, elle donne une prise à l'attaque. Trop tard, c'est mat. Le bon moment : quand les tours sortent.
+ Quand les colonnes s'ouvrent et que les tours sont actives
- Au début de la partie, par sécurité | Un pion h6 trop tôt devient une cible.
- Jamais, les pions doivent rester en place

# cas-count | Compter sur la dernière rangée | Tes tours ont un travail invisible.
~ b 5r1k/5ppp/b3p3/3p4/q2PnB2/1RP1P3/P3QPPP/5RK1 w - - 4 22 | Ton fou a6 et sa dame e2 se regardent. Mais ta tour f8 garde la dernière rangée.
> Rb8 | Il donne sa tour ? Il attaque f8, et ton fou attaque sa dame.
* r:b8f8
? Rxb8 | Que se passe-t-il si tu prends sa dame ? Vérifie f8. | Prends d'abord la tour. | La dernière rangée est tenue. Le reste peut suivre.
! Bxe2 | Txf8 est mat ! Ta tour f8 ne pouvait pas quitter des yeux la rangée.
> Qxa6 | Il prend ton fou, au lieu de la tour.
? Qxa6 | Reprends. | La dame. | Une tour et une dame contre une dame et un fou, et ta tour tient la rangée : c'est gagné.
~ w 1r2r2k/6pp/1p2pp2/p7/P2R4/1QP1P1P1/3q1PBP/6K1 b - - 6 27 | Avec les blancs maintenant.
> Qc1+ | Échec sur ta première rangée.
? Rd1 | Une seule pièce peut revenir en gagnant quelque chose. | La tour d4, gardée par la dame b3. | Tu bouches, et sa dame n'a plus de case : elle est attaquée.
! Bf1 | Tu tiens, mais tu te cloues. La tour revient en gagnant la dame.
> Qxd1+ | Elle se donne pour la tour.
? Qxd1 | Prends. | La dame. | Une dame pour une tour. La première rangée était mieux gardée qu'il ne croyait.

# cas-pawns | Ne pas toucher aux pions | Chaque pas laisse un trou derrière lui.
~ b rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQ - 5 6 | Trois pions intacts : c'est le mur le plus solide.
* g:f7 g:g7 g:h7
q Quelles cases gardent ces trois pions sans bouger ? | Ils gardent toute la sixième rangée devant ton roi : e6, f6, g6 et h6.
+ e6, f6, g6 et h6
- Seulement f6 et g6
- Aucune, tant qu'ils ne bougent pas
? h6/b6/Nbd7/c5/dxc4/a6/Re8/Ne4 | Joue un coup utile. | ...h6 est permis ici : il chasse le fou. | Un coup de pion devant le roi doit rapporter quelque chose : ici, un temps sur le fou.
! g6 | Le fou est déjà en g5 : tu lui offres les cases f6 et h6, et tu ne le chasses même pas.
q Pourquoi ...g6 est-il plus dangereux sans fou en g7 ? | Avec le fou, les cases noires sont tenues. Sans lui, une dame ou un cavalier s'y installe pour toujours.
+ Les cases f6 et h6 deviennent des trous
- Il bloque la tour f8
- Il attaque ses propres pièces

# cas-return | Ramener un défenseur | La pièce qui rentre à temps.
~ b 5rk1/ppp4p/3b2p1/6q1/4Q3/2BB2Pb/PPP4P/R5K1 w - - 0 22 | Ta dame et tes fous attaquent. Mais ton roi n'a plus de pion f ni g7.
> Qd4 | Dame et fou sur la grande diagonale : Dh8 mat ou Dg7 mat menace.
* r:d4h8 r:d4g7 worried
? Bc5 | Bouche ? Mieux : cloue. | Ton fou d6 a une diagonale vers son roi. | La dame est clouée devant son roi, et attaquée. Un défenseur qui rentre en attaquant.
! Be5 | Bouché, mais elle prend le fou avec la même menace.
> Bc4+ | Un échec intermédiaire.
? Rf7 | Pare avec la tour. | Entre le fou et ton roi. | La menace en h8 ? La dame est toujours clouée en d4 : elle prend c5 ou elle meurt.
~ w 2r3k1/1b1Q2p1/p3pq1p/1p6/4P3/P2B3P/2P3R1/7K b - - 3 30 | Un dernier retour, avec les blancs.
> Qa1+ | Échec. Ton fou d3, ta tour g2 : qui revient ?
? Rg1 | Le retour qui attaque aussi. | La tour. | Elle garde la colonne g vers g7, et chasse la dame. Dxg7 mat est maintenant ta menace.
! Bf1 | Tu tiens, mais ta tour g2 n'attaque plus avec toi : elle garde le fou.
`,
);

const openingTraps = themeCourse(
  {
    id: "defense-opening-traps",
    title: "Les pièges d'ouverture à éviter",
    description: "Le mat du sot, Légal, le foie grillé, Blackburne, l'arche de Noé, Budapest, l'éléphant : les reconnaître et bien répondre.",
    level: "beginner",
    category: "defense",
    card: "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
    puzzles: [real("traps-real", "Pièges en vrai", "Avant le douzième coup, l'adversaire a voulu piéger. Réponds.")],
  },
  `
# dtrap-fool | Le mat du sot et f2 | Les pions f et g restent chez eux.
~ w rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Le mat le plus rapide des échecs prend deux coups. Il faut l'aide de la victime.
> f3 e5 g4 Qh4# | Voilà. Les pions f et g ont ouvert la diagonale e1-h4 : plus rien ne la bouche.
* r:h4e1 worried
~ w rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b KQkq - 0 1 | Certaines ouvertures poussent pourtant f4. Il faut alors connaître le danger.
> e5 fxe5 d6 exd6 Bxd6 | Il a donné un pion. Que menace-t-il ?
* r:d8h4 r:d6g3
? Nf3 | Garde h4. | Ton cavalier roi. | ...Dh4+ g3 ...Dxg3+ menaçait mat. Le cavalier ferme la porte.
! Nc3 | ...Dh4+ g3 ...Dxg3+ hxg3 ...Fxg3 mat. La diagonale, toujours elle.
! e4 | ...Dh4+ g3 ...Dxg3+ hxg3 ...Fxg3 mat. La diagonale, toujours elle.
q Quel pion affaiblit le plus ton roi en début de partie ? | Il ouvre e1-h4 et g1-a7 à la fois. On ne l'avance qu'en sachant pourquoi.
+ Le pion f
- Le pion a
- Le pion d

# dtrap-legal | Le mat de Légal | Un cavalier cloué qui ne l'était pas.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Tu cloues son cavalier f3 sur sa dame. Croit-on.
> e4 e5 Nf3 d6 Bc4 Bg4 Nc3 | Le piège est tendu : si le cavalier part, tu prends la dame... et tu es mat.
* b:g4d1 r:c4f7
? Nc6/Nf6/Bxf3/Be7 | Développe en gardant e5. | Un cavalier vers le centre. | Avec ...Cc6, si Cxe5 le tien reprend : une pièce entière. Le piège ne marche plus.
! g6 | Cxe5 ! Si ...Fxd1, Fxf7+ Re7 Cd5 mat.
> h3 | Il demande à ton fou de choisir. C'est la seconde moitié du piège.
? Bxf3/Be6 | Prends, ou rentre. | L'échange règle tout. | Reculer en h5 perdait un pion : Cxe5 ! Cxe5, Dxh5.
! Bh5 | Cxe5 ! Le fou h5 n'est gardé par rien : après ...Cxe5, Dxh5.
q Comment savoir si un clouage est solide ? | Un cavalier cloué sur la dame peut toujours partir s'il gagne plus qu'une dame : un mat, par exemple.
+ En regardant ce qui arrive si la pièce part quand même
- Il l'est toujours, une dame vaut trop cher
- En comptant les pions

# dtrap-fried | Le foie grillé | Quand le cavalier vient en g5.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Tu réponds e5 à e4. Il vise vite la case f7.
> e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 | Fou et cavalier sur f7. La tour n'a pas roqué, le roi est seul à garder.
* r:g5f7 r:c4f7 worried
? d5 | Coupe la diagonale du fou. | Un pion au centre. | La seule bonne façon de boucher. Tu perds peut-être un pion, pas la partie.
! h6 | Cxf7 : la dame et la tour sont attaquées d'un coup.
> exd5 | Il prend. Reprendre avec le cavalier ?
? Na5/Nd4/b5 | Attaque plutôt son fou. | Le cavalier dame va au bord. | Il perdra le fou ou des temps. Un pion pour l'initiative : une bonne affaire.
! Nxd5 | Cxf7 ! Rxf7, Df3+ et ton roi part en promenade en e6. C'est le foie grillé.
> Bb5+ | Il donne échec.
? c6 | Bouche en attaquant. | Un pion. | Il prendra, tu reprendras, et ses deux pièces devront encore bouger.

# dtrap-blackburne | Le piège de Blackburne | Un pion en e5, laissé exprès.
~ w rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Cette fois tu as les blancs. Une italienne tranquille...
> e4 e5 Nf3 Nc6 Bc4 Nd4 | Il laisse e5 sans gardien. Pose la question : pourquoi me donne-t-il ça ?
* r:d8g5 b:e5
? Nxd4/O-O/Nc3 | Ne mords pas. Échange, ou roque. | Prends son cavalier, ou mets ton roi à l'abri. | Il a bougé deux fois le même cavalier : tu es simplement mieux.
! Nxe5 | ...Dg5 ! attaque le cavalier et g2. Après Cxf7 Dxg2, Tf1 Dxe4+, Fe2 Cf3 : mat.
> exd4 | Il reprend.
? O-O/d3/c3 | Tranquillement. | Le roque. | Tu es mieux développé, lui a un pion doublé en d4. La gourmandise est toujours son piège, jamais le tien.

# dtrap-noah | L'arche de Noé | Le fou enfermé par trois pions.
~ w rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Une espagnole. Ton fou va reculer jusqu'en b3. A-t-il encore des cases ?
> e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 | Le pion d4 a l'air gratuit pour ta dame.
* r:c7c5 r:b5b4
? c3/a4/O-O/Bd5 | Laisse ce pion. | Développe, ou attaque-le avec un pion. | S'il prend en c3, ton cavalier reprend avec une belle avance de développement.
! Qxd4 | ...c5 attaque la dame, puis ...c4 enferme ton fou b3. Il est perdu.
q Quand un fou en b3 est-il en danger ? | Les pions a6, b5 et c5 avancent ensemble. Garde c2 ou d1 accessible, ou joue c3.
+ Quand c5-c4 peut lui fermer toutes les cases
- Quand les noirs ont roqué
- Quand la dame est en d1

# dtrap-budapest | Le mat étouffé du Budapest | Un cavalier en d3, et le roi n'a plus d'air.
~ w rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Un gambit des noirs contre 1.d4 : ils rendent la vie piquante.
> d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 | Ton pion a3 attaque leur fou b4. Ils l'ont laissé là. Pourquoi ?
* r:e5d3 r:e7e2 worried
? Nxe5/e3/Bxe5 | Pare d'abord. | Échange un cavalier, ou libère ton roi. | La menace disparaît, et le fou b4 doit se décider.
! axb4 | ...Cd3 mat ! Ton pion e2 est cloué par la dame e7.
> Nxe5 | Il reprend, et la même menace revient !
? e3 | Encore la même question. | Donne une case à ton roi. | e2 est libre, le pion n'est plus cloué. Maintenant le fou b4 est vraiment attaqué.
! axb4 | ...Cd3 mat, encore une fois. Le piège a deux étages.

# dtrap-elephant | L'éléphant | Passe du côté de celui qui tend le piège.
~ b rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 | Un piège que tu tends sans rien risquer, dans le gambit dame.
> d4 d5 c4 e6 Nc3 Nf6 Bg5 | Il cloue ton cavalier sur ta dame.
? Nbd7/Be7 | Développe. | Le cavalier dame, sans craindre pour d5. | Un coup sain, et un piège gratuit.
> cxd5 exd5 Nxd5 | Il croit que ton cavalier f6 est cloué. Il l'est... presque.
? Nxd5 | Prends quand même ! | Le cavalier f6. | Ta dame est en prise, mais tu as un échec après.
> Bxd8 | Il prend ta dame.
? Bb4+ | Le voilà. | Ton fou f8. | Il n'a qu'une parade : rendre la dame. Il ne peut pas bouger son roi.
> Qd2 | Forcé.
? Bxd2+/Kxd8 | Prends ton dû. | Avec échec. | Tu reprendras le fou d8 ensuite : une pièce de plus. Un clouage se vérifie toujours jusqu'au bout.
q Quel est le point commun de tous ces pièges ? | Un pion ou une pièce qu'on te laisse. Avant de prendre : que se passe-t-il au coup suivant ?
+ Un cadeau qu'on prend sans se poser de question
- Une ouverture mal choisie | Toutes ces ouvertures sont jouables.
- Un manque de mémoire
`,
);

export const DEFENSE_FIRST = [seeThreat, fiveAnswers, checks, castled, openingTraps];
