/** Openings for White after 1.d4, 1.c4 and 1.Nf3. Format: see build.ts. */
import { opening } from "./build";

const london = opening(
  {
    id: "london",
    title: "Le système de Londres",
    description: "1.d4 et 2.Ff4. Le même dispositif contre presque tout : la pyramide, l'attaque sur h7, et les réponses à ...Db6.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 Bf4 Nf6 e3",
  },
  `
# london-setup | La pyramide | d4, Ff4, e3, c3, Cd2, Cf3, Fd3.
> d4 d5 | Un système : presque les mêmes coups contre tout. Idéal pour commencer.
? Bf4 | Sors le fou avant de l'enfermer. | Le fou c1, sur une longue diagonale. | Le cœur du Londres : le fou dehors, puis e3.
> Nf6 | Il se développe.
? e3 | Construis la pyramide. | Un petit pion. | d4 est soutenu et ton autre fou est libre.
> c5 | Il attaque d4.
? c3 | Complète la pyramide. | Un petit pion. | b2, c3, d4, e3, f2 : du granit.
> Nc6 | Il ajoute une pièce.
? Nd2/Nf3 | Développe un cavalier. | Le cavalier dame, vers d2. | Il protégera f3 et e4.
> e6 Ngf3 Bd6 | Il s'oppose à ton fou.
? Bg3 | Garde ton bon fou. | Recule d'une case. | S'il échange, hxg3 ouvre ta colonne h vers son roi.
> O-O | Il roque.
? Bd3 | Vise h7. | Le fou f1. | La batterie se prépare. Ensuite : Ce5 et f4.

# london-attack | L'attaque : Ce5, f4 et h7 | Transformer un système calme en attaque.
@ d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 | Il se développe tranquillement. À toi l'aile roi.
? Ne5 | Plante un cavalier. | La case la plus avancée du centre. | Un cavalier en e5 est la base de l'attaque.
> Bb7 | Il finit son développement.
? f4 | Soutiens ton cavalier. | Le pion f avance de deux cases. | Le mur Stonewall : ce cavalier ne partira plus.
> Ne7 | Il veut le chasser ou aller en f5.
? Qf3/Bh4/Qb1/Qc2 | Amène ta dame. | Vers l'aile roi. | Puis Dh3, et h7 tremble.
* g:d3h7
q Quelle case attaque-t-on dans cette structure ? | Le fou d3, la dame, le cavalier e5, parfois la tour f3-h3 : tout converge vers h7.
+ h7
- c5
- a7

# london-qb6 | Contre ...c5 et ...Db6 | L'attaque sur b2.
@ d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nf3 Qb6 | Le fou est parti : b2 n'est plus gardé. C'est le grand test du Londres.
* r:b6b2
? Qb3/Qc2/Qc1 | Défends b2 activement. | Ta dame se place en face. | Db3 ! Il ne gagnera rien à échanger : la colonne a s'ouvrirait pour toi.
> c4 | Il chasse ta dame.
? Qc2/Qxb6 | Range-la bien. | Elle garde e4 en vue. | Et maintenant son centre est figé : tu prépares e4.
> Bf5 | Astucieux : il attaque ta dame.
? Qc1 | Ne prends surtout pas ce fou. | Retour prudent : ta dame doit garder b2. | Si Dxf5, alors ...Dxb2 et ta tour a1 tombe. Dc1 est sage.
! Qxf5 | ...Dxb2 ! attaque a1 et c3. Tu perds une tour.
q Pourquoi Dxf5 est-il dangereux ici ? | ...Dxb2 attaque la tour a1 et le pion c3. Tu perdrais plus que tu ne gagnes.
+ ...Dxb2 attaque a1 et c3
- La dame serait enfermée en f5
- C'est mat en un

# london-bf5 | Contre ...Ff5 | Le miroir : c4 et Db3.
@ d4 d5 Bf4 Bf5 | Il te copie. Mais c'est toi qui joues le premier.
? e3/c4 | Construis. | Un petit pion. | Et prépare c4.
> e6 | Il ferme.
? c4 | Attaque le centre et b7. | Le pion c avance de deux cases. | Son fou a quitté b7. Db3 arrive.
> Nf6 | Il se développe.
? Nc3/Qb3 | Augmente la pression. | Le cavalier dame, derrière ton pion c. | d5 et b7 sont surveillés.
> c6 | Il soutient.
? Qb3 | Attaque b7. | La dame sort. | La même idée que dans la Slave : b7 est le point faible.
> Qb6 c5 Qxb3 axb3 | Ta colonne a est ouverte et b4-b5 arrive : un plan clair pour toute la partie.

# london-kid | Contre ...g6 | La formation est-indienne.
@ d4 Nf6 Bf4 g6 | Son fou va en g7. Ta pyramide bloque sa diagonale.
? e3/Nc3/Nf3 | Construis. | Un petit pion, ou un cavalier. | Cc3 suivi de Dd2 et Fh6 est la version agressive.
> Bg7 Nf3 O-O | Il roque.
? Be2/h3/c4 | Développe sans hâte. | Un fou modeste. | Ici Fe2 vaut mieux que Fd3 : ...e5 ferait une fourchette de pions en e4.
> d6 | Il veut ...e5 ou ...Ch5.
? h3 | Donne une cachette à ton fou. | Un petit pion au bord. | Contre ...Ch5, il ira en h2.
> Nbd7 O-O | Il pousse ...e5 : ton fou part en h2, et tu joues c4 et l'aile dame.

# london-c7 | Le tir en c7 | Quand il prend trop vite en d4 et b2.
@ d4 Nf6 Bf4 c5 e3 Qb6 | Il court vers b2.
? Nc3 | Laisse-lui ! | Développe en préparant Cb5. | c7 est faible, et ton fou f4 le vise déjà.
* g:f4c7
> cxd4 exd4 Qxb2 | Trop gourmand.
? Nb5 | Vise c7. | Ton cavalier saute. | Menace : Cc7+, échec au roi et tour a8.
* g:b5c7
> Nd5 | Il défend c7 et attaque ton fou.
? Rb1 | Punis la dame. | Ta tour l'attaque. | Sa dame est loin de chez elle. Tu as une énorme avance.
`,
);

const queensGambit = opening(
  {
    id: "queens-gambit",
    title: "Le gambit dame",
    description: "1.d4 d5 2.c4. La grande ouverture classique : refusé, accepté, slave, semi-slave, Tarrasch et contre-gambit Albin.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 c4",
  },
  `
# qg-idea | Un gambit qui n'en est pas un | Pourquoi les noirs ne peuvent pas garder c4.
> d4 d5 | Le début le plus classique de l'aile dame.
? c4 | Attaque d5. | Le pion c avance de deux cases. | Le gambit dame. Le pion c4 est offert... pour de faux.
> dxc4 | Il prend.
? e3/Nf3/e4 | Prépare Fxc4. | Un petit pion ouvre ton fou f1. | Tu vas reprendre c4 tranquillement.
> b5 | Il s'accroche : une erreur.
? a4 | Attaque la chaîne. | Le pion a avance de deux cases. | Sa chaîne va casser.
> c6 axb5 cxb5 | Il insiste. Regarde la diagonale h1-a8.
? Qf3 | Attaque la tour a8 ! | Ta dame, à la diagonale. | La tour a8 est enfermée. Il perd au moins une pièce.
* g:f3a8 happy

# qg-exchange | Contre le refusé : l'échange | L'attaque de minorité.
@ d4 d5 c4 e6 Nc3 Nf6 | Le gambit dame refusé : solide, mais son fou c8 est enfermé.
? cxd5 | Fixe la structure. | Prends. | La structure de Carlsbad : un plan clair pour vingt coups.
> exd5 | Il reprend.
? Bg5 | Cloue le cavalier. | Le fou c1. | d5 est sous pression.
> Be7 | Il brise le clouage.
? e3 | Ouvre ton autre fou. | Un petit pion. | Fd3 suivra.
> O-O Bd3 Nbd7 | Tout le monde se met en place.
? Nge2/Nf3/Qc2 | Développe ton dernier cavalier. | Vers e2 ou f3. | Ce2 prépare f3 et e4. Cf3 prépare l'attaque de minorité.
q Qu'est-ce que l'attaque de minorité ? | Deux pions blancs attaquent trois pions noirs. Après b5 et bxc6, il reste une faiblesse en c6.
+ Avancer b4-b5 pour affaiblir c6
- Attaquer le roi avec moins de pièces
- Sacrifier la qualité

# qg-accepted | Contre l'accepté | Reprendre c4 et jouer au centre.
@ d4 d5 c4 dxc4 | Il prend. Il rendra le pion, mais espère se développer vite.
? e3/e4/Nf3 | Récupère le pion. | Le petit pion ouvre le fou. | Simple et bon. e4 est plus ambitieux.
> Nf6 | Il se développe.
? Bxc4 | Reprends. | Le fou f1. | Ton fou est superbe en c4.
> e6 | Il ferme la diagonale.
? Nf3 | Développe. | Le cavalier roi. | Roque ensuite.
> c5 | Il attaque ton centre.
? O-O | Pas de panique : roque. | Petit roque. | S'il prend en d4, tu auras un pion isolé et de l'activité.
> a6 | Il prépare ...b5.
? Bb3/a4/dxc5/Qe2 | Réponds à ...b5. | Le fou recule d'avance, ou le pion a freine. | Bien : ...b5 ne gagnera plus de temps.

# qg-slav | Contre la Slave | 2...c6 : d5 est bien gardé, le fou c8 est libre.
@ d4 d5 c4 c6 | Solide comme la Caro-Kann.
? Nf3/Nc3 | Développe. | Un cavalier. | Pas de hâte.
> Nf6 | Il fait de même.
? Nc3 | Presse d5. | L'autre cavalier. | Position de base.
> dxc4 | Il prend, avec l'idée ...b5.
? a4 | Empêche ...b5. | Le pion a avance de deux cases. | Tu reprendras c4 calmement.
> Bf5 | Son fou sort et surveille e4.
? e3/Ne5 | Prépare Fxc4. | Un petit pion. | Voilà.
> e6 | Il ferme derrière lui.
? Bxc4 | Reprends ton pion. | Le fou f1. | Ensuite roque, De2 et e4 : le plan est tout tracé.

# qg-semislav | Contre la Semi-Slave | ...c6 et ...e6 : la Méran.
@ d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 | Une forteresse, avec un fou c8 enfermé.
? e3/Bg5 | Construis. | Un petit pion. | e3 est solide. Fg5 mène à la jungle de Botvinnik.
> Nbd7 | Il prépare ...dxc4 et ...b5.
? Bd3/Qc2 | Développe. | Le fou f1. | On sait qu'il va gagner un temps dessus.
> dxc4 | Voilà.
? Bxc4 | Reprends. | Le fou. | Bien.
> b5 | La Méran.
? Bd3/Be2/Bb3 | Range ton fou. | La diagonale de h7. | Ton plan : e4 et e5. Le sien : ...c5.

# qg-tarrasch | Contre la défense Tarrasch | Jouer contre le pion isolé.
@ d4 d5 c4 e6 Nc3 c5 | Il accepte un pion isolé pour avoir des pièces libres.
? cxd5 | Crée la cible. | Prends en d5. | d5 sera isolé.
> exd5 | Il reprend.
? Nf3 | Développe. | Le cavalier roi. | Pression sur d4 et c5.
> Nc6 | Lui aussi.
? g3 | Vise d5 avec ton fou. | Prépare la case g2. | Le meilleur plan contre un pion isolé en d5.
> Nf6 Bg2 Be7 O-O O-O | Position classique.
? Bg5/dxc5 | Attaque le défenseur de d5. | Le fou c1. | Puis dxc5 et une pièce en d4, devant le pion isolé.

# qg-albin | Contre le gambit Albin | 2...e5 et le piège de Lasker.
@ d4 d5 c4 e5 | Un contre-gambit piégeux.
? dxe5 | Prends. | Le pion d4 capture. | Bien.
> d4 | Son pion avancé gêne tout le monde.
* r:d4
? Nf3 | Développe et attaque d4. | Le cavalier roi. | Voilà la bonne méthode.
! e3 | Piège de Lasker ! ...Fb4+ Fd2 dxe3, et si Fxb4 exf2+ Re2 fxg1=C+ : une promotion en cavalier !
> Nc6 | Il défend.
? g3/a3/Nbd2 | Prépare ton fou. | Un petit pion à l'aile roi. | Fg2, roque : son pion d4 finira par tomber.
> Be6 Nbd2 | Ton pion c4 est gardé. Tu as un pion de plus et une position saine.
`,
);

const catalan = opening(
  {
    id: "catalan",
    title: "La Catalane",
    description: "d4, c4 et Fg2. Une pression invisible sur la grande diagonale : ouverte, fermée, et contre ...Fb4+.",
    level: "advanced",
    side: "white",
    group: "white-d4",
    moves: "d4 Nf6 c4 e6 g3 d5 Bg2",
  },
  `
# catalan-idea | Le fou de la grande diagonale | Une pression discrète et durable.
@ d4 Nf6 c4 e6 | Le vin préféré des grands maîtres patients.
? g3/Nf3/Nc3 | Prépare ton fou. | Un petit pion devant g2. | La Catalane.
> d5 | Il prend le centre.
? Bg2/Nf3 | Installe-le. | Le fou f1. | Il regarde d5, b7 et a8. Longtemps.
* g:g2b7
> Be7 | Il se développe.
? Nf3 | Développe. | Le cavalier roi. | Le roque suit.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | La position de base.
q Pourquoi le fou g2 est-il si fort ? | Quand la diagonale s'ouvre, b7 et a8 sont attaqués. Le fou c8 a du mal à sortir sans lâcher b7.
+ Il presse l'aile dame à distance
- Il menace mat en h7
- Il protège e4 seulement

# catalan-open | La Catalane ouverte | ...dxc4 : récupérer le pion avec la dame.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 | Il prend et ouvre ta diagonale.
? Qc2/Ne5 | Vise c4. | La dame sur la colonne c. | Pas d'urgence : il ne pourra pas tenir ce pion sans s'affaiblir.
> a6 | Il prépare ...b5.
? Qxc4/a4 | Reprends, ou freine. | La dame prend. | a4 empêche ...b5 pour de bon. Dxc4 est la grande ligne.
> b5 | Il gagne un temps.
? Qc2 | Recule. | D'où elle vient. | Elle garde la colonne c et la case e4.
> Bb7 | Il oppose son fou au tien.
? Bd2/Bf4/Bg5 | Prépare Fa5 ou Tc1. | Le fou c1, d'une seule case. | Fd2, puis Fa5 : le pion c7 est en retard, il sera ta cible.

# catalan-closed | La Catalane fermée | ...c6 et ...Cbd7 : préparer e4.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 | Il construit un mur.
? Qc2/b3/Nbd2/Nc3 | Protège c4 et prépare e4. | La dame. | Le mur a une porte : e4.
> Nbd7 | Il développe.
? Nbd2/b3/Bf4/Rd1 | Soutiens e4. | L'autre cavalier. | Tout est prêt.
> b6 | Il veut sortir son fou.
? e4 | Ouvre le jeu. | Le pion e avance de deux cases. | La diagonale va s'ouvrir au moment où son aile dame est affaiblie.
> dxe4 Nxe4 | Tes pièces respirent, son fou c8 cherche encore sa place.

# catalan-bb4 | Contre l'échec en b4 | 4...Fb4+ 5.Fd2.
@ d4 Nf6 c4 e6 g3 Bb4+ | Un échec pour déranger ton développement.
? Bd2/Nd2 | Pare. | Le fou s'interpose. | Il doit décider : échanger, ou reculer.
> Be7 | Il recule : ton fou d2 est un peu mal placé, c'était son but.
? Bg2/Nf3 | Continue. | Ton fou prévu. | Ton plan ne change pas.
> d5 Nf3 O-O O-O | On retrouve la Catalane.
> c6 | Le mur.
? Qc2/Bf4/Qb3/b3 | Reviens au plan. | Protège c4, ou replace ton fou. | Ff4 retrouve une bonne diagonale. e4 suivra.
`,
);

const english = opening(
  {
    id: "english",
    title: "L'anglaise",
    description: "1.c4. Une sicilienne avec un coup de plus : dragon inversé, symétrique, et le mur de Botvinnik.",
    level: "advanced",
    side: "white",
    group: "white-d4",
    moves: "c4 e5 Nc3 Nf6 g3",
  },
  `
# english-idea | L'idée de l'anglaise | Contrôler d5 depuis l'aile.
? c4 | Commence par l'aile dame. | Le pion c avance de deux cases. | L'anglaise : on vise d5 sans montrer ses cartes.
> e5 | Il prend le centre : c'est une sicilienne avec les couleurs inversées.
? Nc3/g3 | Contrôle d5. | Le cavalier dame. | Deux pièces regardent d5.
> Nf6 | Lui aussi veut ...d5.
? Nf3/g3 | Attaque e5, ou prépare ton fou. | L'autre cavalier. | Développement naturel.
> Nc6 | Il défend.
? g3/e3/d4 | Prépare Fg2. | Un petit pion à l'aile roi. | Encore un fou sur la grande diagonale. Il visera d5, lui aussi.
* g:g2d5
q Quelle case l'anglaise veut-elle dominer ? | c4, Cc3, Fg2 : tout converge vers d5. Cinq pièces, une case.
+ d5
- h7
- f2

# english-reversed-dragon | Le Dragon inversé | ...d5 : une sicilienne avec un temps de plus.
@ c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 | Il ouvre le jeu.
? cxd5 | Prends. | Le pion c. | La colonne c est à toi.
> Nxd5 | Il reprend.
? Bg2 | Attaque le cavalier. | Le fou f1. | Un Dragon, avec un coup d'avance.
> Nb6 | Il se retire.
? O-O | Roque. | Petit roque. | Bien.
> Be7 | Il se développe.
? d3/a3 | Prépare l'aile dame. | Un petit pion. | Ton plan : a3, b4, Fb2, Tc1. La colonne c et la case c5.

# english-symmetrical | La symétrique | 1...c5 : rompre la symétrie par d4.
@ c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 | Un miroir. Celui qui joue le premier choisit quand le casser.
? Nf3/e3/a3/d3/e4 | Développe. | Le cavalier roi. | Il prépare d4.
> Nf6 | Pareil.
? O-O | Roque. | Petit roque. | Pareil.
> O-O | Encore le miroir.
? d4/d3/a3 | Casse la symétrie. | Le pion d avance de deux cases. | Voilà l'avantage du trait : tu ouvres le jeu d'abord.
> cxd4 Nxd4 | Tu as plus d'espace. c4 et ton fou g2 gênent ...d5.

# english-botvinnik | Le mur de Botvinnik | c4, d3, e4 : fermer puis avancer f4.
@ c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 | Un plan facile à apprendre.
? e4/d3/Rb1/e3 | Construis le mur. | Le pion e avance de deux cases. | Il laisse un trou en d4, mais serre d5 très fort.
> d6 | Il se développe.
? Nge2/d3 | Développe sans bloquer f4. | Le cavalier roi passe par e2. | Le pion f doit rester libre.
> Nge7 d3 O-O O-O | Chacun son camp.
> Be6 | Il vise d5.
? Nd5/Be3 | Occupe ta case forte. | Le cavalier c3 saute au centre. | Un cavalier en d5, et f4-f5 pour plus tard.
`,
);

const reti = opening(
  {
    id: "reti-kia",
    title: "Réti et attaque est-indienne",
    description: "1.Cf3 et g3 : attaquer le centre de loin, ou monter la grande attaque e5-h4 de Fischer.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "Nf3 d5 g3 Nf6 Bg2",
  },
  `
# kia-setup | Le dispositif est-indien | Cf3, g3, Fg2, O-O, d3, Cbd2, e4.
? Nf3 | Commence par un cavalier. | Le cavalier roi. | Il ne révèle rien.
> d5 | Il prend le centre.
? g3/c4/d4 | Prépare ton fou. | Un petit pion. | Le même dispositif contre tout : pratique !
> Nf6 | Il se développe.
? Bg2 | Installe-le. | La case g2. | Le roque suit.
> e6 | Il construit.
? O-O | Roque. | Petit roque. | Ton roi est couché avant les autres.
> Be7 | Il se développe.
? d3/d4/c4/b3 | Prépare e4. | Un petit pion. | Puis Cbd2 et e4 : le centre se jouera quand tu voudras.

# kia-french | L'attaque contre la française | e5, h4, Cf1-h2-g4.
@ e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O | Fischer adorait ce plan. Il se joue presque tout seul.
? Re1/e5 | Soutiens e5. | La tour sur la colonne e. | On prépare l'avance.
> b5 | Il court à l'aile dame.
? e5 | Prends l'espace. | Le pion e avance. | Son cavalier quitte la défense de son roi.
> Nd7 | Il recule.
? Nf1/h4 | Amène ce cavalier vers le roi. | Par f1, puis h2 et g4. | Le voyage classique.
> a5 | Il arrive aussi.
? h4 | Lance le pion h. | Deux cases. | h4-h5-h6, Ff4, Ch2-g4 : tout son roque est assiégé.
* g:h4h5 g:h5h6

# reti-c4 | Le Réti pur | 1.Cf3 d5 2.c4 : attaquer d5 par l'aile.
@ Nf3 d5 | Une idée moderne, il y a cent ans : le centre se contrôle aussi de loin.
? c4 | Attaque d5. | Le pion c avance de deux cases. | Le Réti.
> d4 | Il avance : son pion devient une cible.
? g3/b4/e3 | Prépare l'assaut contre d4. | Ton fou en g2, ou un petit pion qui attaque. | b4 est ambitieux, e3 direct, g3 patient.
> c5 | Il soutient.
? Bg2/e3 | Installe ton fou. | La case g2. | Il balaie toute la diagonale.
> Nc6 | Il se développe.
? d3/e3/O-O | Fixe son pion. | Un petit pion. | On dirait une Benoni avec un temps de plus. Puis e3 ou b4.

# reti-accepted | Le Réti accepté | ...dxc4 : reprendre sans effort.
@ Nf3 d5 c4 dxc4 | Il prend.
? e3/Na3/Qa4+ | Récupère le pion. | Un petit pion ouvre ton fou. | Tranquille.
> Nf6 | Il se développe.
? Bxc4 | Reprends. | Le fou. | Développement gratuit.
> e6 | Il ferme.
? O-O | Roque. | Petit roque. | Tu es en avance.
> c5 | Il prend de l'espace.
? d4/b3/Qe2 | Choisis ta structure. | Le pion d, ou un second fou en b2. | d4 rejoint le gambit dame accepté. b3 garde le mystère.
`,
);

const trompowsky = opening(
  {
    id: "trompowsky-jobava",
    title: "Trompowsky, Jobava et Veresov",
    description: "Des sorties de fou agressives après 1.d4 : peu de théorie, beaucoup de surprises pour l'adversaire.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 Nc3 Nf6 Bf4",
  },
  `
# jobava | Le Londres de Jobava | Cc3 et Ff4 : la menace Cb5.
> d4 d5 | Un Londres qui mord.
? Nc3/Bf4 | Sors le cavalier dame. | Devant le pion c, oui ! | Il va sauter en b5.
> Nf6 | Il se développe.
? Bf4 | Vise c7. | Le fou c1. | Cb5 menace déjà : c7 est attaqué deux fois.
* g:f4c7 g:c3b5
> e6 | Il ouvre son fou.
? e3/Nb5/Nf3 | Construis, ou saute. | Le petit pion. | e3 puis Cf3, ou g4 pour les affamés.
> Bd6 | Il s'oppose.
? Bg3/Bxd6/Nf3/Nb5/Bg5 | Garde la tension. | Le fou recule d'une case, ou échange. | Position facile à jouer. Le grand roque reste possible.
q Quelle est la menace typique du Jobava ? | Cb5 attaque c7 avec l'aide du fou f4. Beaucoup de parties en ligne finissent là.
+ Cb5 suivi de Cxc7+
- Dh5 et mat en f7
- Fxh7+

# jobava-c5 | Jobava contre ...c5 | Les noirs frappent d4.
@ d4 d5 Nc3 Nf6 Bf4 c5 | La réaction la plus critique.
? e3/e4 | Tiens d4. | Un petit pion. | Solide. e4 !? est une folie amusante.
> cxd4 | Il échange.
? exd4 | Reprends. | Le pion e3. | Ta colonne e s'ouvre.
> Nc6 | Il se développe.
? Nb5 | Saute ! c7 est attaqué deux fois. | Le cavalier c3. | La menace Cc7+ gagne une tour.
> e5 | La seule parade : il rend un pion pour fermer la diagonale.
? Bxe5 | Prends. | Le fou. | Un pion de plus, et son centre s'est ouvert.
> Nxe5 dxe5 Ne4 | Il a de l'activité. Toi, tu as un pion et Dxd5 en vue : garde ton roi à l'abri.

# tromp | L'attaque Trompowsky | 1.d4 Cf6 2.Fg5.
@ d4 Nf6 | Avant même qu'il choisisse son ouverture...
? Bg5 | Attaque le cavalier. | Le fou c1 va loin. | La Trompowsky. Tu peux abîmer ses pions tout de suite.
> Ne4 | Il contre-attaque ton fou.
? Bf4/Bh4 | Recule bien. | Sur la même diagonale que le Londres. | Son cavalier est mal soutenu.
> d5 | Il le soutient.
? e3/f3 | Développe, ou chasse. | Un petit pion. | f3 suivra : le cavalier devra repartir.
> c5 | Il attaque d4.
? Bd3 | Attaque le cavalier. | Le fou f1. | S'il prend en d4, tu échanges en e4 : jeu vivant.

# tromp-e6 | Trompowsky contre 2...e6 | Prendre tout le centre.
@ d4 Nf6 Bg5 e6 | Il évite les pions doublés.
? e4/Nd2/e3 | Prends le centre ! | Le pion e avance de deux cases. | Ton pion e4 est tabou : le cavalier est cloué à la dame.
> h6 | Il demande.
? Bxf6 | Échange. | Prends le cavalier. | Tu donnes un fou contre un centre géant.
> Qxf6 | Il reprend.
? Nf3/c3/Nc3 | Développe. | Un cavalier. | Deux pions au centre, du temps d'avance. Il a la paire de fous.
> d6 | Il prépare ...e5.
? Nc3/Qd2/Bd3 | Continue. | L'autre cavalier. | Dd2 et O-O-O : une attaque se dessine.

# tromp-d5 | Trompowsky contre 2...d5 | Des pions doublés tout de suite.
@ d4 Nf6 Bg5 d5 | Il ignore la menace.
? Bxf6/e3/Nd2 | Abîme sa structure. | Prends le cavalier. | Il devra doubler ses pions.
> exf6 | Il reprend vers le développement.
? e3 | Construis. | Un petit pion. | Cavaliers contre fous, avec une structure saine.
> Bd6 | Il vise h2.
? c4/g3/Bd3/Ne2 | Attaque d5, ou freine son fou. | Un pion à l'aile. | c4 joue sur d5 : c'est son point faible.
> dxc4 Bxc4 O-O | Tu as une majorité au centre. Cc3, Cge2-f4 : ton jeu est agréable.
`,
);

const nimzoLarsen = opening(
  {
    id: "offbeat-white",
    title: "Ouvertures originales : Bird, b3, Colle, Stonewall",
    description: "Sortir l'adversaire de ses livres dès le premier coup, avec des plans simples à retenir.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "b3 e5 Bb2",
  },
  `
# larsen | L'attaque Nimzo-Larsen | 1.b3 : un fou contre le centre.
? b3 | Prépare ton fou. | Un petit pion à l'aile dame. | L'ouverture de Bent Larsen. Peu de gens savent y répondre.
> e5 | Il occupe le centre : une cible.
? Bb2 | Attaque e5. | La case b2. | Sur toute la diagonale.
* g:b2e5
> Nc6 | Il défend.
? e3 | Ouvre l'autre fou. | Un petit pion. | Fb5 va presser le défenseur de e5.
> Nf6 | Il se développe.
? Bb5 | Presse le défenseur. | Le fou f1. | L'espagnole version Larsen. e5 est sous pression.
> Bd6 | Laid, mais e5 tient.
? Na3/Ne2/Nf3 | Continue, vers c4 ou d5. | Un cavalier. | Ca3-c4 attaquera ce fou d6 mal placé.

# bird | L'ouverture Bird | 1.f4 : une Hollandaise avec un temps de plus.
? f4 | Avance le pion f. | Deux cases. | On contrôle e5 dès le premier coup.
> d5 | Il prend le centre.
? Nf3 | Contrôle e5. | Le cavalier roi. | Solide.
> Nf6 | Il se développe.
? e3/g3 | Construis. | Un petit pion. | Le mur Stonewall est possible : d4 viendra.
> g6 | Son fou visera ta diagonale.
? Be2/b3/d4/g3 | Prépare le roque. | Le fou f1. | Roque, d3, puis De1-h4 : une attaque simple.
@ f4 e5 | Attention au gambit From !
* worried
? fxe5 | Prends, en connaissant la suite. | Le pion f capture. | Après ...d6 et ...Fxd6, il menace ...Dh4+ : réponds Cf3 sans attendre.

# colle | Le système Colle | d4, Cf3, e3, Fd3, c3, puis e4.
@ d4 d5 Nf3 Nf6 | Un système facile, avec une seule idée : e4.
? e3/Bf4/c4 | Construis. | Un petit pion. | Le fou c1 attendra un peu.
> e6 | Il se développe.
? Bd3 | Vise h7. | Le fou f1. | La batterie se prépare.
> c5 | Il attaque d4.
? c3/b3 | Soutiens d4. | Un petit pion. | La pyramide.
> Nc6 | Il se développe.
? Nbd2/O-O | Prépare e4. | L'autre cavalier. | Patience.
> Bd6 O-O O-O | Tout est prêt.
? dxc5/e4/Re1 | Libère ton jeu. | Prends, ou pousse. | dxc5 puis e4 : ton centre avance et ton fou d3 se réveille.

# stonewall-attack | L'attaque Stonewall | d4, e3, f4, c3 : le mur.
@ d4 d5 e3 Nf6 | Un mur de pions, et une attaque derrière.
? Bd3 | Vise h7. | Le fou f1. | Toujours lui.
> c5 | Il attaque.
? c3 | Consolide. | Un petit pion. | Le mur monte.
> Nc6 | Il se développe.
? f4 | Termine le mur. | Le pion f avance de deux cases. | e5 est à toi. Ton cavalier s'y installera.
> e6 Nf3 Bd6 O-O O-O | Le décor est posé.
? Ne5/Nbd2/Qe2 | Plante ton cavalier. | La case e5. | Puis Tf3-h3 et Dh5 : l'attaque du siège.
q Quel est le défaut du Stonewall ? | Les pions c3, d4, e3, f4 sont sur cases noires, comme ce fou : il manque d'air.
+ Le fou c1 est enfermé
- Le roi ne peut pas roquer
- La colonne h est ouverte
`,
);

export const WHITE_D4 = { london, queensGambit, catalan, english, reti, trompowsky, nimzoLarsen };
