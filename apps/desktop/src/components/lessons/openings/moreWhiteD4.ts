import { opening } from "./build";

/* Quiet queen's pawn systems for White: the Colle family, the Torre and its cousins against ...g6, the Veresov. */

export const colle = opening(
  {
    id: "colle",
    title: "Le système Colle",
    description: "d4, Cf3, e3, Fd3 et O-O. Trois plans : la poussée e4, le fou en b2 de Zukertort, et le mur Stonewall.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 Nf3 Nf6 e3 e6 Bd3",
  },
  `
# colle-idea | L'idée : un ressort qu'on comprime | Tout est petit, tout est défendu... puis e4 !
> d4 d5 | Une ouverture qu'on apprend en une soirée et qu'on garde longtemps.
? Nf3/e3 | Le même premier geste à chaque fois. | Le cavalier roi. | Il surveille e5, la case autour de laquelle tout tourne.
> Nf6 | Il fait pareil.
? e3 | Un petit pas. | Le pion e, une case. | On enferme le fou c1 un moment. En échange, tout tient, et e4 viendra plus tard.
> e6 | Il enferme aussi le sien : c'est la position rêvée pour toi.
? Bd3 | Le fou vise h7. | Le fou f1. | C'est lui, l'attaquant principal. Il attend que e4 lui ouvre la porte.
* g:d3h7
> c5 | Son coup libérateur.
? c3/O-O/b3 | Soutiens d4. | Un petit pion. | Avec c3, tu gardes le centre et une fuite en c2 pour ton fou.
q Quel est le but de toute cette mise en place ? | Cbd2, O-O, De2 ou Te1 : chaque coup pousse derrière e4. Une fois jouée, tes deux fous s'ouvrent ensemble.
+ La poussée e3-e4
- La poussée g4
- L'échange des dames

# colle-koltanowski | Colle-Koltanowski : c3, Cbd2, e4 | La ligne principale jusqu'à la poussée.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 | Un joueur sur trois te laisse jouer tout cela.
> Nc6 | Il presse d4.
? Nbd2/O-O | Prépare e4. | Le cavalier dame, en d2. | En c3, il gênerait ton pion. En d2, il soutient e4.
> Bd6 | Il vise h2 et tient e5.
? O-O | Roque. | Petit roque. | Avant d'ouvrir le centre, on met le roi à l'abri.
> O-O | Lui aussi.
? dxc5/h3/Bc2/Qe2 | Échange d'abord. | Prends c5. | Ainsi, après e4, tu n'auras pas de pion isolé en d4.
> Bxc5 | Il reprend.
? e4/b4 | Le ressort se détend ! | Le pion e. | Le fou c1 respire et e5 menace de chasser le cavalier f6.
> Qc7 | Il surveille e5.
? Qe2/exd5 | Appuie la poussée. | La dame, une case. | Plan : e5 chasse son défenseur, puis Fxh7+ devient réel. Position égale, mais c'est toi qui poses les questions.

# colle-greek | Le sacrifice Fxh7+ : quand, et quand pas | e5 le rend possible. Ton cavalier d2 peut le gâcher.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7 Qe2 Bd7 | Il s'est développé sans voir venir la poussée.
? e5 | Chasse le gardien de h7. | Le pion e. | Le cavalier f6 est la seule pièce qui protège ce pion. Il doit partir.
> Ng4 | Il attaque e5 et f2. Actif, mais ton cavalier f3 cache ta dame.
? Bxh7+ | Le sacrifice grec. | Le fou, en h7. | Le roi doit prendre, et la suite vient avec échec.
> Kxh7 | Il prend.
? Ng5+ | Échec, et la dame se découvre. | Le cavalier f3. | Double effet : le roi est en échec, et ta dame attaque g4.
* g:e2g4 g:g5h7
> Kg8 | Il rentre.
? Qxg4 | Reprends ta pièce. | La dame. | Il récupérera e5, mais son roi n'a plus de pion h. Dh4 ou Dh5 lui posera des questions longtemps.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7 Qe2 b6 e5 Nd7 | Presque la même position. Mais le cavalier est en d7, pas en g4.
q Faut-il sacrifier en h7 ici ? | Le cavalier d2 bouche ton fou c1 : après Fxh7+ et Cg5+, le roi sort par g6 et s'en tire. Compte tes attaquants avant.
+ Non : mon fou c1 est bouché, le roi fuit en g6
- Oui : le sacrifice marche toujours après e5 | Il lui faut le fou c1 pour garder g5 et couper la fuite.
- Non : le fou d3 est cloué
? b4/Re1 | Joue la suite tranquille. | Un pion de l'aile dame, avec un temps. | Le fou c5 recule, Fb2 ou Cb3 arrivent, et e5 étouffe toujours son roi. Là, tu es mieux.

# colle-zukertort | Colle-Zukertort : b3, Fb2, Ce5 | Plus moderne : deux fous pointés vers son roi.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 | À la place de c3, une autre idée.
? b3/O-O/c3 | Prépare l'autre fianchetto. | Un petit pion à l'aile dame. | Le fou c1 n'attend plus e4 : il sort par b2.
> Nc6 | Il développe.
? O-O/Bb2 | Roque. | Petit roque. | Ne t'inquiète pas de ...c4 : tu prendrais.
> Bd6 | Il surveille e5.
? Bb2 | Le second canon. | Le fou, en b2. | Il soutient e5 à travers d4.
* g:b2e5 g:d3h7
> O-O | Il roque.
? Nbd2/dxc5/c4 | Complète. | Le cavalier dame. | Il laisse la voie libre à la tour et pourra passer en f3.
> Qe7 | Il prépare ...e5.
? Ne5/a3/dxc5 | Occupe la case ! | Le cavalier roi. | f4 va le soutenir, puis Tf3-h3. C'est une attaque qui se joue presque toute seule.
q Dans cette ligne, quel coup noir dois-tu surveiller ? | ...Cb4 échange ton fou d3, ta meilleure pièce. D'où le petit a3, au bon moment.
+ ...Cb4, contre ton fou d3
- ...h6, contre ton cavalier
- ...a5, contre ton pion b3

# colle-stonewall | Le Stonewall : f4 et Ce5 | Un mur, un cavalier dessus, une tour à l'attaque.
@ d4 d5 e3 Nf6 Bd3 | L'ordre des coups change : on garde le pion f libre.
> e6 | Il enferme son fou c8.
? f4/Nf3 | Le mur. | Le pion f, deux cases. | e5 devient ta case. Le prix : e4 est un trou, et ton fou c1 est derrière.
> c5 | Il attaque la base.
? c3/Nf3 | Consolide. | Un petit pion. | d4, e3, f4, c3 : voilà le mur au complet.
> Nc6 | Il presse.
? Nf3 | Développe vers e5. | Le cavalier roi. | Il ira se poser sur le mur.
> Bd6 | Il surveille la case.
? O-O | Roque. | Petit roque. | La tour f1 a un avenir : f3, puis h3.
> O-O | Il roque.
? Ne5/Qe2 | Monte sur le mur. | Le cavalier. | Plan : Tf3-h3, Dh5, et parfois Fxh7+. Contre un jeu précis, c'est lui qui est un peu mieux : sache-le.

# colle-stonewall-when | Quand ne pas bâtir le mur | Le Stonewall n'est bon que si son fou c8 est enfermé.
@ d4 d5 e3 Nf6 Bd3 Nc6 | Il menace ...e5 et ...Cb4.
? Nf3/Bb5/f4 | Développe et garde e5. | Le cavalier roi. | S'il échange ton fou par ...Cb4, tu reprends du pion c : la colonne c est à toi.
> Nb4 | Il va prendre le fou.
? O-O/Bb5+/Be2 | Continue sans crainte. | Petit roque. | Tu reprendras avec le pion c : un pion de plus au centre.
@ d4 d5 e3 Nf6 Bd3 Bg4 | Il sort son fou avant ...e6. Le mur ne vaut plus rien.
? f3/Ne2 | Chasse-le. | Un petit pion. | Et prépare e4 : un autre centre, plus vivant.
> Bd7 | Il recule.
? c3/e4/Ne2/Nc3 | Prépare e4. | Un petit pion. | d4 est tenu : e4 suit, et tu as le centre entier.
@ d4 d5 e3 Nf6 Bd3 c5 c3 Nc6 f4 Bg4 | Le piège à éviter : le mur face à un fou libre.
q Pourquoi cette position est-elle mauvaise pour toi ? | Son fou est sorti avant ...e6. Le tien, en c1, est emmuré. Tu as fait les concessions et il n'en a fait aucune.
+ Son mauvais fou est sorti, le tien est enfermé
- Tu perds un pion tout de suite
- Ton roi est en échec

# colle-bishop-out | S'il sort son fou : ...Ff5 ou ...Fg4 | Alors on change : c4 et Db3.
@ d4 d5 Nf3 Nf6 e3 Bg4 | Un joueur sur quatre. Le fou a quitté b7.
? c4/h3/Bd3/Be2 | Attaque le centre. | Le pion c, deux cases. | b7 n'est plus gardé : la dame ira en b3.
> e6 | Il soutient d5.
? Qb3/Nc3/h3/Qa4+ | Vise b7. | La dame. | Quand le fou c8 part, ce pion est orphelin. Retiens ce réflexe contre tous les ...Fg4.
* g:b3b7
> Nc6 | Il le couvre à moitié.
? Nc3/c5/Qxb7/Bd2/h3 | Ne sois pas trop gourmand. | Développe d'abord un cavalier. | Prendre b7 est possible, mais ...Cb4 chasse ta dame loin de chez elle.
@ d4 d5 Nf3 Nf6 e3 Bf5 | Le fou prend ta diagonale avant toi.
? c4/Bd3 | La même réponse. | Le pion c. | Échanger par Fd3 est correct aussi, et plus calme.
> e6 | Il ferme derrière lui.
? Nc3/Qb3/a3/cxd5 | Développe. | Le cavalier dame. | Db3 et Ch4 suivent : b7 et le fou f5 sont les deux cibles.

# colle-autrement | S'il joue autre chose : ...g6, ...Cc6, ...cxd4 | Le Colle pur n'est pas toujours le bon outil.
@ d4 d5 Nf3 Nf6 e3 g6 | h7 est protégé : le fou d3 tape dans un mur.
? c4/b3/Be2/Bd3 | Change de plan. | Le pion c. | Presse d5 comme dans une Grünfeld tranquille.
> Bg7 | Il se complète.
? Nc3/Be2/cxd5 | Développe. | Le cavalier dame. | Fe2, O-O, b3 ou Db3. Position calme, plus d'espace pour toi.
@ d4 d5 Nf3 Nf6 e3 Nc6 | Il bloque son pion c.
? c4/Nbd2/Be2/Bb5 | Profites-en. | Le pion c. | Sans ...c5, il souffrira pour libérer son jeu. Tu es mieux.
> e6 | Son fou est enfermé en plus.
? Nc3/a3/Nbd2/Be2 | Développe. | Le cavalier dame. | a3, b4, Fb2 : gagne de l'espace à l'aile dame.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 cxd4 | Il échange trop tôt.
? exd4 | Reprends du pion e. | Vers le centre. | Ton fou c1 s'ouvre gratuitement, et la colonne e t'appartient.
> Nc6 | Il développe.
? O-O/Bf4/Bg5 | Roque. | Petit roque. | Te1, Cbd2, Ce5, Ff4 : plus besoin de la poussée e4. Tu es un peu mieux.

# colle-traps | Pièges à poser et à éviter | ...c4 trop tôt, et la fourchette en e4.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 c4 | Il chasse ton fou et ferme l'aile dame.
? Bc2 | Garde la diagonale. | Une case de recul. | Il a relâché la pression sur d4 : e4 est devenu facile.
> b5 | Il avance.
? Nbd2/e4/b3/a4/O-O/Qe2 | Prépare la poussée. | Le cavalier dame. | e4 arrive, et ses pions de l'aile dame ne défendent pas son roi.
> Bb7 | Il surveille e4.
? e4/O-O/Qe2 | Joue-la ! | Le pion e. | S'il prend, ton cavalier reprend et la diagonale vers h7 s'ouvre.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O e5 | À éviter : le laisser jouer ...e5 sans réponse.
? dxe5 | Prends le premier. | Le pion d. | Sinon ...e4 fait une fourchette : ton fou et ton cavalier en même temps.
* r:e5e4
> Nxe5 | Il reprend.
? Nxe5 | Échange. | Le cavalier. | Un défenseur de moins, et ...c4 ne fait plus peur.
> Bxe5 | Il reprend encore.
? e4/Nf3/f4 | Et toujours le même coup ! | Le pion e. | Le centre s'ouvre quand tes pièces sont prêtes. C'est tout l'esprit du Colle.
`,
);

export const torre = opening(
  {
    id: "torre",
    title: "La Torre, la Barry et la 150",
    description: "d4, Cf3 et Fg5 contre ...e6. Contre ...g6 : la Barry (Ff4 et h4) si ...d5, l'attaque 150 si ...d6.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 Nf6 Nf3 e6 Bg5",
  },
  `
# torre-idea | L'idée : le fou d'abord, les pions ensuite | Le Colle, sans enfermer son propre fou.
> d4 Nf6 | Il ne dévoile pas son jeu.
? Nf3 | Toi non plus. | Le cavalier roi. | Ce coup va avec tout. On choisit la suite d'après son deuxième coup.
> e6 | Il ouvre son fou roi, et cloue presque son propre cavalier.
? Bg5/c4/Bf4 | Cloue pour de bon. | Le fou c1, loin. | L'attaque Torre : le fou sort avant e3. Un seul coup, et ton pire problème est réglé.
* g:g5f6
> d5 | Il prend le centre.
? e3/Nbd2/c4 | Ferme derrière lui. | Un petit pion. | Le même triangle que dans le Colle, avec un fou actif en plus.
q Et s'il joue 2...g6 à la place de 2...e6 ? | Le clouage n'aurait plus de sens. Avec Cc3, tu joueras la Barry contre ...d5 et la 150 contre ...d6.
+ On joue Cc3 et on attaque selon ...d5 ou ...d6
- On joue Fg5 quand même et on attend
- On joue c4 obligatoirement

# torre-main | La ligne principale : ...d5 et ...Fe7 | c3, Fd3, O-O, Ce5 : la batterie.
@ d4 Nf6 Nf3 e6 Bg5 d5 e3 | Le cas le plus courant.
> Be7 | Il se décloue.
? Nbd2/c4/Bd3 | Développe. | Le cavalier dame. | En d2, il soutient e4 et laisse c3 au pion.
> O-O | Il roque.
? Bd3/c3 | Vise h7. | Le fou f1. | Les deux fous regardent son roi.
> c5 | Sa rupture.
? c3 | Tiens d4. | Un petit pion. | Le triangle c3-d4-e3 : tu le connais du Colle.
> Nbd7 | Il soutient f6.
? O-O/Ne5 | Roque. | Petit roque. | Tranquillement. Le mur ne bouge pas.
> b6 | Il cherche une case pour son fou.
? Ne5 | Occupe l'avant-poste. | Le cavalier roi. | f4 et Df3 suivent, puis Tf1-f3-h3 ou Dh3. Plan simple, attaque sérieuse.
* y:e5

# torre-c5 | Contre ...c5 et ...Db6 | Il attaque b2 : ne panique pas.
@ d4 Nf6 Nf3 e6 Bg5 c5 | Il frappe d4 avant tout le monde.
? e3/d5/Nc3/c3 | Soutiens. | Un petit pion. | La réponse calme. e4 est un gambit amusant, mais il n'est pas meilleur.
> Qb6 | Il vise b2.
? Nbd2/Bxf6/Qc1 | Laisse-le regarder ! | Le cavalier dame. | S'il mange b2, sa dame reste loin pendant que tu développes tout.
* r:b6b2
> Qxb2 | Le gourmand.
? Bd3/Bxf6/Rb1 | Développe. | Le fou f1. | Tu as trois pièces dehors, lui une dame perdue chez toi. Un pion pour l'initiative, c'est le prix juste.
@ d4 Nf6 Nf3 e6 Bg5 c5 e3 cxd4 | La réponse la plus fréquente.
? exd4 | Reprends vers le centre. | Le pion e. | Ta tour aura la colonne e, ton cavalier e5.
> Be7 | Il se décloue.
? Nbd2/Bd3/c3 | Développe. | Le cavalier dame. | Fd3, c3, O-O, Te1. Un Colle rêvé : le fou dehors et la colonne ouverte.

# torre-h6 | Contre 3...h6 | Échanger le fou et prendre tout le centre.
@ d4 Nf6 Nf3 e6 Bg5 h6 | Il te demande ton intention.
? Bxf6/Bh4 | Donne le fou, prends le centre. | Échange en f6. | Fh4 est bien aussi. Mais ici tu gagnes un temps : e4 arrive sans opposition.
> Qxf6 | Il a la paire de fous.
? e4 | Le centre entier. | Le pion e, deux cases. | Tu as l'espace et le développement, lui a deux fous sans lignes. C'est équilibré, et agréable.
> d6 | Il contient e5.
? Nc3/c3/Bd3/Nbd2 | Développe. | Le cavalier dame. | Dd2 et O-O-O suivent, puis f4 ou g4.
> g6 | Il cherche une diagonale pour son fou.
? Qd2/Bb5+/e5/h4/Bc4 | Prépare le grand roque. | La dame, une case. | Sa dame en f6 gêne son propre fou g7 : e5 sera un coup dur.

# torre-barry | La Barry : contre ...g6 et ...d5 | Ff4, e3, Fe2, Ce5 et h4 ! L'attaque sans théorie.
@ d4 Nf6 Nf3 g6 | Il va en g7. Laisse Fg5 au tiroir.
? Nc3/c4/Bf4 | Menace e4. | Le cavalier dame. | Un coup qui le force à se déclarer : ...d5 ou te laisser le centre.
> d5 | Il empêche e4.
? Bf4 | Le fou ici, cette fois. | Trois cases en diagonale. | Il vise c7 et soutient e5. C'est l'attaque Barry.
> Bg7 | Il se développe.
? e3/Nb5 | Un petit pas. | Le pion e. | Fe2 et Ce5 sont prêts.
> O-O | Il roque.
? Be2/Nb5/Ne5 | Discret, mais utile. | Le fou f1. | Il soutient h5 : la tour h1 est encore à la maison, c'est voulu.
> b6 | Il est lent.
? Ne5 | L'avant-poste. | Le cavalier roi. | Il bloque son fou g7 et gêne tout son camp.
> Bb7 | Encore un coup calme.
? h4 | À l'assaut ! | Le pion h, deux cases. | h5, hxg6, et la colonne s'ouvre. Ton roi reste au centre, protégé par le mur.

# torre-barry-c5 | La Barry contre ...c5 | La bonne réponse noire, et comment y faire face.
@ d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O Be2 c5 | Il frappe le centre avant ton attaque.
? dxc5/Ne5/O-O | Prends. | Le pion d. | Qu'il perde du temps à le reprendre : d4 devient une case pour ton cavalier.
> Qa5 | Il menace ...Ce4 et le pion.
? O-O/Nd2 | Roque, simplement. | Petit roque. | Ici on ne joue pas h4 : le centre est ouvert, le roi rentre.
> Qxc5 | Il récupère.
? Nb5/Nd4 | Attaque c7. | Le cavalier dame. | Le fou f4 et le cavalier visent la même case.
q Quand joue-t-on h4 dans la Barry, et quand roque-t-on ? | Une attaque sur l'aile demande un centre fermé. S'il frappe par ...c5 à temps, on roque et on joue au centre.
+ h4 si son jeu est lent, O-O s'il ouvre le centre
- Toujours h4
- Toujours O-O

# torre-150 | L'attaque 150 : contre ...g6 et ...d6 | Tu obtiens une Pirc, avec le cavalier déjà en f3.
@ d4 Nf6 Nf3 g6 Nc3 Bg7 | Il te laisse e4. Quatre joueurs sur cinq.
? e4 | Prends ! | Le pion e. | On a quitté le pion dame : tu joues une Pirc avec deux cavaliers sortis.
> d6 | Il tient e5.
? Be3/Be2/h3 | Le plan au couteau. | Le fou c1. | Dd2, Fh6, O-O-O. Trois coups, et l'attaque est là.
> O-O | Il roque.
? Qd2/h3/Be2 | Derrière le fou. | La dame. | La batterie vise h6.
* g:d2h6
> Bg4 | Il attaque le cavalier f3.
? Ng5/O-O-O/Be2 | Refuse l'échange. | Le cavalier saute en avant. | Son fou n'attaque plus rien, et h3 va le chasser.
> h6 | Il chasse à son tour.
? h3 | Lui d'abord ! | Un petit pion. | Les deux pièces sont en l'air, mais la tienne recule avec profit. Ensuite Fxh6.
@ d4 Nf6 Nf3 g6 Nc3 Bg7 e4 d6 Be3 Ng4 | Il court après ton fou.
? Bf4/Bg5/Bc1 | Garde-le. | Une case plus loin. | h3 chassera ce cavalier. Tu as gagné un coup.

# torre-autrement | S'il joue autre chose : ...d5, ...b6, ...c5, ...d6 | Le bon outil pour chaque porte.
@ d4 Nf6 Nf3 d5 | Il joue ...d5 sans ...e6.
? Bg5/c4/Bf4/e3 | Le même fou. | Vers le cavalier f6. | S'il prend le temps de ...Ce4, tu recules et tu attaques ce cavalier avec Cbd2.
> Ne4 | Un joueur sur six.
? Bf4/Bh4 | Recule du bon côté. | La diagonale vers c7. | e3, Fd3, Cbd2 : son cavalier sera échangé ou chassé.
@ d4 Nf6 Nf3 e6 Bg5 b6 | Il oublie le centre un instant.
? e4/Nbd2/e3 | Tout de suite ! | Le pion e, deux cases. | Il ne peut pas prendre : le cavalier est cloué sur la dame.
> h6 | Il réagit.
? Bxf6 | Échange. | Prends. | La dame reprend, et le centre avance encore.
> Qxf6 | Il reprend.
? e5/Bd3/Nc3 | Avance. | Le pion e. | La dame doit bouger, et ses cases claires sont faibles jusqu'à ce que ...Fb7 arrive.
@ d4 Nf6 Nf3 c5 | Le Benoni.
? d5/c3/e3/c4 | Prends l'espace. | Le pion d avance. | Ensuite Cc3 et e4 : grand centre, jeu simple.
@ d4 Nf6 Nf3 d6 | Il prépare ...e5 ou ...g6.
? c4/Nc3/h3/g3/Bf4 | Occupe le centre. | Le pion c, ou le cavalier. | Avec Cc3, s'il joue ...g6, tu retrouves la 150 par la fenêtre.

# torre-traps | Pièges à poser et à éviter | Le cavalier cloué qui se croit libre, et ...Da5+.
@ d4 Nf6 Nf3 e6 Bg5 Be7 e3 O-O Bd3 d6 Nbd2 Nbd7 c3 b6 O-O Bb7 | Une Torre bien réglée. Quel est le coup que tout prépare ?
? e4/Qe2/a4/Re1/Qc2/b4 | La poussée. | Le pion e. | Ses pièces sont serrées sur trois rangées, et e5 menace déjà.
> h6 | Il interroge.
? Bh4/Bf4/Be3/Bxf6 | Garde la tension. | Recule d'une case en diagonale. | Tant que le fou est là, e5 fait mal.
@ d4 Nf6 Nf3 e6 Bg5 c5 e3 Qa5+ | Un échec qui attaque aussi le fou g5 !
? Nbd2/c3 | Pare en développant. | Le cavalier dame. | Le fou g5 tient grâce au cavalier f3, et à lui seul. Retiens-le pour la suite.
> cxd4 | Le piège est tendu : avec quoi reprends-tu ?
? exd4/Bxf6 | Reprends sans lâcher g5. | Le pion e, pas le cavalier. | Dès que sa dame est en a5, regarde toute la cinquième rangée avant de bouger le cavalier f3.
! Nxd4 | ...Dxg5 ! Le cavalier f3 était le seul gardien de ton fou.
q Quelle est la faiblesse cachée du fou en g5 ? | Il n'est gardé que par le cavalier f3. Un échec en a5 ou un ...Ce4 peut l'attaquer en même temps qu'autre chose.
+ Il est peu gardé et b2 n'est plus défendu
- Il ne peut plus jamais reculer
- Il bloque ta tour h1
`,
);

export const veresov = opening(
  {
    id: "veresov",
    title: "La Veresov",
    description: "1.d4 Cf6 2.Cc3 d5 3.Fg5 : une ouverture rare et directe, qui veut e4 et le grand roque.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 Nf6 Nc3 d5 Bg5",
  },
  `
# veresov-idea | L'idée : une Espagnole vue dans un miroir | Cc3, Fg5 et e4, sans jamais jouer c4.
> d4 Nf6 | Il s'attend à c4. Il ne l'aura pas.
? Nc3 | Le cavalier avant le pion c. | Le cavalier dame. | Il veut e4 tout de suite. Le pion c reste derrière : c'est le prix.
> d5 | Il interdit e4.
? Bg5/Bf4/Nf3 | Attaque le gardien de e4. | Le fou c1, loin. | Le cavalier f6 tient e4 et d5. Si tu l'échanges ou le cloues, e4 redevient possible.
* g:g5f6 y:e4
q Quel est le défaut honnête de cette ouverture ? | Ton cavalier c3 bloque c2-c4. Si e4 ne vient jamais, tu manques d'espace : tout l'effort doit aller vers e4.
+ Le pion c est bloqué, donc il faut réussir e4
- Le roi ne pourra jamais roquer
- Le fou g5 est toujours perdu
> e6 | Il bloque le clouage.
? e4/Nf3 | Joue-la déjà ! | Le pion e. | Tu viens d'entrer dans une française, avec toutes tes pièces bien placées.

# veresov-e6 | Contre 3...e6 : la française par surprise | Quatre joueurs sur dix y vont sans le savoir.
@ d4 Nf6 Nc3 d5 Bg5 e6 e4 | Le voilà dans une ouverture qu'il ne joue peut-être jamais.
> Be7 | Il se décloue.
? e5 | Gagne de l'espace. | Le pion e. | Le cavalier recule et les fous de cases noires s'échangent.
> Nfd7 | Forcé, ou presque.
? Bxe7/h4 | Échange. | Prends e7. | Son bon fou s'en va. Il lui reste celui de c8, derrière ses pions.
> Qxe7 | Il reprend.
? f4/Nf3/Qd2 | Soutiens la pointe. | Le pion f. | Cf3, Dd2, O-O-O : tu connais la chanson de la Steinitz.
> O-O | Il roque.
? Nf3/Qd2 | Développe. | Le cavalier roi. | Fd3 suivra, tourné vers h7. Avec un roque court en face, l'attaque est naturelle.
@ d4 Nf6 Nc3 d5 Bg5 e6 e4 dxe4 | Il échange.
? Nxe4 | Reprends. | Le cavalier. | Il est cloué : tu ne crains rien.
> Be7 | Il se décloue.
? Bxf6/Nxf6+ | Échange en f6. | Le fou prend. | Ton cavalier e4 reste au centre, bien planté.
> Bxf6 | Il reprend.
? Nf3/c3 | Développe. | Le cavalier roi. | Fc4, De2, O-O-O : plus d'espace et un jeu facile.

# veresov-nbd7 | Contre 3...Cbd7 : la vraie Veresov | Cf3, ou Dd3 et f3 pour forcer e4.
@ d4 Nf6 Nc3 d5 Bg5 Nbd7 | La défense de référence. Il reprendra du cavalier.
? Nf3/e3/Qd3 | Développe en souplesse. | Le cavalier roi. | f3 forcerait e4 d'une façon plus romantique, mais il s'en sort bien. Ce coup est plus sain.
> h6 | Il interroge le fou.
? Bh4/Bf4 | Garde-le. | Recule d'une case. | La pression reste sur f6.
> e6 | Il se développe.
? e3 | Patience. | Un petit pas. | e4 tout de suite se heurte à ...g5 puis ...Cxe4. On prépare : Fd3, O-O, puis e4.
> Be7 | Il se décloue.
? Bd3/Be2 | Le fou vers h7. | Le fou f1. | Il soutient aussi la future poussée.
> O-O | Il roque.
? O-O/Qe2 | Roque, puis pousse. | Petit roque. | Te1 ou De2, puis e4. Position égale et pleine de vie.

# veresov-qd3 | Le plan Dd3 et e4 | Pour ceux qui ne veulent pas attendre.
@ d4 Nf6 Nc3 d5 Bg5 Nbd7 Qd3 | La dame soutient e4 et libère le grand roque.
> e6 | Naturel.
? e4 | C'était le but. | Le pion e, deux cases. | Trois pièces le soutiennent, il ne peut plus l'empêcher.
> dxe4 | Il prend.
? Nxe4 | Reprends. | Le cavalier. | Il presse f6, cloué.
> Be7 | Il se décloue.
? Nxf6+/Bxf6 | Échange. | Prends avec échec. | On simplifie, et la colonne d t'attend.
> Nxf6 | Il reprend.
? Nf3 | Développe. | Le cavalier roi. | O-O-O, Ce5, et le pion h : le roque opposé donne le ton.
@ d4 Nf6 Nc3 d5 Bg5 Nbd7 Qd3 c5 | Le test critique : il frappe avant e4. Ici, il est un peu mieux.
? e4/Bxf6/O-O-O | Joue quand même au centre. | Le pion e. | Il faut suivre son idée : attendre serait pire.
> dxe4 | Il prend.
? Nxe4 | Reprends. | Le cavalier. | Échanges en vue. Sache que cette ligne est risquée : contre un joueur préparé, préfère 4.Cf3.

# veresov-c5 | Contre 3...c5 et 3...c6 | Doubler ses pions, puis bloquer.
@ d4 Nf6 Nc3 d5 Bg5 c5 | Il attaque le centre sans attendre.
? Bxf6/e3 | Abîme sa structure. | Prends f6. | Ses pions sont doublés et d5 perd un défenseur.
> gxf6 | Il reprend vers le centre.
? e3/dxc5 | Tiens d4. | Un petit pas. | e4 serait trop tôt. Son roi n'a plus d'aile roi où se cacher : tu as le temps.
> cxd4 | Il échange.
? exd4/Qxd4 | Reprends. | Le pion e. | d5 est faible, f5 est une case pour tes cavaliers : Cge2-g3.
@ d4 Nf6 Nc3 d5 Bg5 c6 | Solide. Il soutient d5.
? e3/Nf3/Bxf6/Qd3 | Développe. | Un petit pas. | Fd3, Cf3 ou Cge2, f3 parfois. Prends ton temps.
> Bf5 | Il sort son fou.
? Bd3 | Offre l'échange. | Le fou, face au sien. | S'il prend, ta dame arrive en d3 et soutient e4.
> Bg6 | Il refuse.
? Nf3/f4/Nge2/Bxf6/Bxg6 | Développe. | Le cavalier roi. | O-O ou O-O-O, Ce5. Jeu tranquille, égalité.

# veresov-bf5 | Contre 3...Ff5 et 3...Ce4 | Il surveille e4 : fais-le payer ailleurs.
@ d4 Nf6 Nc3 d5 Bg5 Bf5 | Le fou garde e4.
? Bxf6/e3/Nf3/f3 | Double ses pions. | Prends f6. | Il aura les fous, mais ses pions f sont doublés pour longtemps.
> exf6 | Il reprend.
? e3 | Un petit pas. | Le pion e. | Fd3 échangera son meilleur fou.
> c6 | Il soutient d5.
? Bd3 | Offre l'échange. | Face au fou. | Ensuite Cge2, Cg3, Df3 : tes cavaliers aiment les pions doublés.
@ d4 Nf6 Nc3 d5 Bg5 Ne4 | Il saute au centre.
? Nxe4 | Prends. | Le cavalier. | Son pion e4 va devenir une cible.
> dxe4 | Il reprend.
? e3/Bf4/c3/f3/Qd2 | Développe et vise e4. | Un petit pas. | Ce2 vers c3 ou g3, Fc4 : ce pion avancé est seul. Tu es mieux.
> Qd5 | Il le défend.
? Bf4/h4 | Attention, elle attaque aussi g5 ! | Le fou recule d'une case. | Ce2-c3 et c4 chasseront la dame, et e4 perdra son gardien.

# veresov-autrement | S'il refuse d'entrer | ...e6, ...g6, ...c5 au deuxième coup : tu as e4 ou d5.
@ d4 Nf6 Nc3 e6 | Il te laisse e4. Profites-en.
? e4 | Prends. | Le pion e. | Tu joues une française si ...d5, et mieux si autre chose.
> Bb4 | Près d'un joueur sur deux. Il croit jouer une Nimzo-indienne.
? e5 | Chasse le cavalier ! | Le pion e. | Il n'a pas de bonne case, et g7 perd son gardien.
> Nd5 | Il attaque c3 deux fois.
? Qg4 | Contre-attaque. | La dame, vers g7. | Compte : g7 vaut plus que c3. Tu es nettement mieux.
* g:g4g7
@ d4 Nf6 Nc3 g6 | Il va en g7.
? e4 | Prends encore. | Le pion e. | Une Pirc, où tu choisis ton attaque.
> Bg7 | Il oublie quelque chose.
? e5 | Punis ! | Le pion e. | Sans ...d6, ce pion n'est pas attaqué. Le cavalier rentre en g8.
@ d4 Nf6 Nc3 c5 | Il ouvre le jeu à l'aile dame.
? d5 | Prends l'espace. | Le pion d avance. | Le cavalier c3 le soutient déjà, et e4 suit.
> d6 | Il se développe.
? e4 | Le centre au complet. | Le pion e. | Fd3 ou Fb5+, Cge2, f4 : une Benoni où tu n'as pas perdu de temps avec c4.

# veresov-traps | Pièges à poser et à éviter | ...Cc6, le pion e4 trop pressé.
@ d4 d5 Nc3 e6 | Par cet ordre aussi, tu entres dans tes eaux.
? e4/Nf3 | Le même coup. | Le pion e. | 1.d4 d5 2.Cc3 e6 3.e4 : encore une française. Il peut te suivre ou se tromper.
> c5 | Une erreur courante : il ouvre son roi.
? exd5 | Prends. | Le pion e. | Le centre s'ouvre quand tu as un cavalier d'avance.
> exd5 | Il reprend.
? dxc5/Bb5+ | Prends encore. | Le pion c5. | Il voudra ...d4 pour chasser le cavalier...
> d4 | ... le voici.
? Bb5+/Ne4 | Un échec intermédiaire ! | Le fou f1. | Il doit parer, et ton cavalier choisira sa case. Tu as un pion de plus et l'initiative.
@ d4 Nf6 Nc3 d5 Bg5 h6 | Il chasse ton fou.
? Bh4/Bxf6 | Garde-le. | Recule d'une case. | Bien. Mais méfie-toi d'une idée : ...g5 et ...Ce4 chassent ton fou en gagnant des temps.
> g5 | Justement.
? Bg3 | Une seule case. | En arrière encore. | Ses pions ont avancé : h4 les attaquera. Son roi, lui, ne trouvera plus d'abri à droite.
> Bg7 | Il se développe.
? h4/e3/Be5 | Frappe la chaîne. | Le pion h. | On attaque toujours des pions avancés avant qu'ils ne soient soutenus.
`,
);
