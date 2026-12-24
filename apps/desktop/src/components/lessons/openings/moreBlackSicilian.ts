/** More Sicilians for Black. Format: see build.ts. */
import { opening } from "./build";

const accelerated = opening(
  {
    id: "accelerated-dragon",
    title: "Le Dragon accéléré",
    description: "2...Cc6 et 4...g6. Garder ...d5 en un seul coup : contre f3, contre Fc4, contre l'étau de Maroczy, et les pièges.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6",
  },
  `
# accelerated-dragon-idea | L'idée : ...d5 en un seul coup | Le Dragon sans perdre un temps avec ...d6.
> e4 | Un Dragon plus pressé que l'autre. Le secret tient dans un coup qu'on ne joue pas : ...d6.
? c5 | Dispute d4 par le côté. | Le pion c avance de deux cases. | La sicilienne : ton pion c contre son pion d, bientôt.
> Nf3 | Il prépare d4.
? Nc6 | Surveille d4 et e5 sans toucher au pion d. | Le cavalier dame. | Ton pion d reste en d7 : il pourra faire deux pas d'un coup.
> d4 cxd4 Nxd4 | Le centre s'ouvre. Ton futur fou de g7 regardera ce cavalier.
? g6 | Ouvre la grande diagonale. | Un petit pion, aile roi. | Le fou ira en g7, face à d4, c3 et b2.
> Nc3 Bg7 Be3 Nf6 Be2 | Son développement est calme. Le tien est complet.
? O-O | Mets le roi à l'abri avant d'ouvrir. | Petit roque. | Maintenant, ...d5 est prêt.
> O-O | Il roque, sans voir venir la suite.
? d5 | Le coup qui justifie tout. | Le pion d avance de deux cases. | S'il prend, ...Cb4 récupère d5. Le Dragon classique mettrait un coup de plus.
* g:d7d5 g:g7d4
q Pourquoi ne pas jouer ...d6 trop vite ici ? | Avec le pion en d7, ...d5 se joue en une fois. C'est le temps gagné sur le Dragon normal.
+ Pour garder ...d5 en un seul coup
- Parce que ...d6 perd un pion
- Pour laisser passer la dame

# accelerated-dragon-f3 | Contre f3 et Dd2 : ...d5 ! | L'attaque yougoslave arrive un coup trop tard.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 f3 | Il joue comme contre le Dragon normal : f3, Dd2, grand roque et h4. C'est l'erreur la plus fréquente.
? O-O | Roque sans crainte. | Petit roque. | Son attaque a besoin de trois coups. Ta réponse d'un seul.
> Qd2 | Il prépare le grand roque.
? d5 | Frappe le centre avant l'aile. | Tu connais ce coup : deux cases. | f3 et Dd2 n'ont rien développé. Le centre s'ouvre à ton profit.
! d6 | Tu rejoins le Dragon normal et tu laisses passer ta meilleure chance.
> exd5 | Il prend.
? Nxd5 | Reprends vers le centre. | Le cavalier. | Ton fou g7 voit maintenant toute la diagonale.
> Nxc6 | Il échange pour souffler.
? bxc6 | Reprends vers le centre. | Le pion b. | La colonne b s'ouvre vers b2, et le pion c6 tient d5.
> Nxd5 | Encore un échange.
? cxd5 | Refais un centre. | Le pion c6. | S'il prend d5 avec la dame, ...Tb8 et la diagonale du fou te donnent une forte initiative.
q Quand joue-t-on ...d5 contre un plan avec f3 et Dd2 ? | Une attaque à l'aile se punit au centre, et le bon moment est avant le grand roque.
+ Tout de suite, avant qu'il soit prêt
- Après avoir poussé ...h5 et ...a5
- Seulement en finale

# accelerated-dragon-bc4 | La ligne critique : 7.Fc4 | Il empêche ...d5. Il faut un autre plan.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 | Voilà le bon coup : le fou garde d5 et vise f7.
* r:c4d5 r:c4f7
? O-O/Qa5 | Roque, tranquillement. | Petit roque. | f7 a deux gardiens, et la tour est prête.
> Bb3 | Prudent : il se met hors de portée de ...Cxe4 et ...d5.
? d6/a5/Re8/Qa5/d5 | Solidifie, maintenant que ...d5 est surveillé. | Un petit pion au centre. | On accepte une structure de Dragon, avec de bonnes nouvelles.
> f3 | Il reprend le plan yougoslave.
? Bd7/Nxd4/Qa5/Na5 | Développe et libère c8 pour la tour. | Le fou c8, une case. | Ton jeu se passe à l'aile dame, comme toujours dans le Dragon.
> Qd2 | Il prépare le grand roque.
? Nxd4 | Échange un défenseur de son aile dame. | Prends en d4. | Moins il a de pièces, moins l'attaque fait peur.
> Bxd4 | Il reprend.
? b5 | Lance les pions avant lui. | Le pion b, deux cases. | ...a5 et ...a4 vont courir après le fou b3. Ton attaque a un coup d'avance.
* g:b5b4 g:a7a5 r:b3

# accelerated-dragon-qb6 | Il joue f3 trop tôt : ...Db6 ! | Un coup de dame qui touche deux points à la fois.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O f3 | Il a oublié Fb3. Le cavalier d4 et le pion b2 sont mal gardés.
* y:b2 y:d4 y:c4
? Qb6 | Vise b2 et d4 d'un coup. | La dame, sur la diagonale du fou e3. | Et une menace cachée : ...Cxe4, car le fou e3 est cloué devant le cavalier.
> Bb3 | Il protège b2. Il a paré une menace sur deux.
? Nxe4 | Déclenche la tactique. | Le cavalier prend un pion que l'on croyait gardé. | S'il prend, ton fou et ta dame tombent sur d4.
> fxe4 | Il reprend le cavalier.
? Bxd4 | Récupère la pièce. | Le fou g7 passe à l'action. | Pièce pour pièce, avec un pion de plus.
> Bxd4 | Il échange.
? Qxd4 | Reprends. | La dame, au centre. | Un pion de plus, et son roi ne peut plus roquer facilement.
q Pourquoi f3 affaiblit-il le blanc ici ? | f3 ne développe rien et ouvre g1-a7. Sans Fb3 ni roque, b2, d4 et e3 sont à découvert.
+ La diagonale g1-a7 et b2 deviennent faibles
- Le pion f3 peut être pris
- Le roi noir est plus rapide

# accelerated-dragon-ca5 | À éviter : ...Ca5 et la case e6 | La combinaison qui a fait le tour du monde.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 | On aimerait chasser ce fou. Attention, chaque ordre de coups compte.
q Que se passe-t-il après 8...Ca5 9.e5 Ce8 ? | 10.Fxf7+ ! Et si Txf7 ou Rxf7, le cavalier saute en e6 : la dame d8 est prise, car d7xe6 laisse Dxd8.
+ 10.Fxf7+ et Ce6 gagne la dame
- Les blancs perdent leur pion e5
- Rien, les noirs sont mieux
> Na5 e5 Ne8 Bxf7+ | Regarde. Bobby Fischer a gagné ainsi contre Reshevsky, en 1958.
> Kxf7 Ne6 | La dame est prise. Si ...dxe6, alors Dxd8. Une cave bien rangée se vide en deux coups.
* r:e6d8 r:d1d8 worried
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 Na5 e5 | Et si tu as déjà joué ...Ca5 ? Il y a mieux que reculer.
? Nxb3 | Limite la casse. | Prends d'abord. | Le fou qui visait f7 disparaît : plus de Fxf7+. Tu restes un peu moins bien, mais vivant.
! Ne8 | Fxf7+ ! puis Ce6 : ta dame est perdue.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 | Mieux : ne tente pas le diable.
? d6/a5/Re8/Qa5/d5 | Empêche e5 une fois pour toutes. | Le petit pion d. | Avec e5 contrôlé, ...Ca5 redeviendra un bon coup.

# accelerated-dragon-maroczy | L'étau de Maroczy, version Gurgenidze | ...Cxd4 et ...a5-a4 : échanger, puis serrer c4.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 | La réponse la plus sérieuse : c4 et e4 interdisent ...d5. Mais ses pions c4 et b2 ne bougeront plus.
? Nf6/Bg7 | Attaque e4 tout de suite. | Le cavalier roi avant le fou. | Il doit défendre avec Cc3.
> Nc3 | Il défend e4.
? d6/Nxd4/Bg7 | Prépare l'échange en d4. | Un petit pion. | Voilà la version de Gurgenidze.
> Be2 | Il se développe.
? Nxd4 | Échange : tu manques d'espace. | Prends en d4. | Sa dame arrive au centre, où ton fou g7 la dérangera.
> Qxd4 | Il reprend.
? Bg7 | Mets le fou face à la dame. | La grande diagonale. | Chaque saut de ton cavalier f6 menacera la dame.
> Be3 O-O Qd2 | Elle s'écarte. Quel est ton plan ?
? a5/Be6/a6 | Gagne de l'espace sur les cases noires. | Le pion a, deux cases. | b4 n'est plus possible. Tu vas fixer b2 et c4.
> O-O | Il roque.
? a4/Be6/Bd7 | Avance encore. | Le même pion. | Ensuite ...Da5, ...Fe6 et ...Cd7-c5. Des cases noires partout.
* g:f6d7 g:d7c5 g:d8a5
q Quelle case ton cavalier cherche-t-il dans le Maroczy ? | Avec ...a5, il est indélogeable en c5 : b4 n'existe plus. Il y vise e4 et b3.
+ c5, soutenu par ...a5
- h5, pour attaquer f4
- g4, pour prendre h2

# accelerated-dragon-ng4 | Le Maroczy avec ...Cg4 | Une petite tactique pour échanger deux pièces.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 | L'autre ordre de coups. Son fou e3 garde d4.
? Nf6 | Développe en visant e4. | Le cavalier roi. | Et la case g4 est à portée.
> Nc3 | Il défend.
? Ng4/O-O/d6 | Attaque le gardien de d4. | Un saut qui semble perdre une pièce. | Si la dame prend, le cavalier d4 n'a plus de défenseur.
> Qxg4 | Il prend.
? Nxd4 | Reprends la pièce. | Le cavalier au centre. | Il menace déjà la fourchette ...Cc2+.
> Qd1 | La dame rentre surveiller c2.
? Ne6/e5 | Recule vers les cases noires. | Le cavalier garde un œil sur c5 et d4. | Une paire de cavaliers en moins : tu respires. Ensuite ...Da5, ...b6 et ...Fb7.
> Rc1 | Il protège c3.
? Qa5/b6/d6/O-O | Vise c3 et a2. | La dame au bord. | Plan : ...b6, ...Fb7, ...g5 parfois, pour tenir toutes les cases noires.
* g:g7c3 g:a5c3

# accelerated-dragon-nxc6 | Il échange en c6 et pousse e5 | 5.Cxc6 ou 7.Cxc6 : ne panique pas.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nxc6 | Un joueur sur quatre échange tout de suite. C'est un cadeau.
? bxc6 | Reprends vers le centre. | Le pion b, pas le pion d. | Un pion central de plus et la colonne b ouverte.
! dxc6 | Dxd8+ et ton roi perd le roque. Jouable, mais triste.
> Qd4 | Il attaque la tour h8 ! C'est toute l'idée.
? Nf6 | Pare en développant. | Le cavalier roi bouche la diagonale. | Seule vraie réponse, et elle est bonne.
> e5 | Il chasse.
? Nd5 | Va au centre. | La case devant le pion d. | S'il pousse e6, ...Cf6 défend tout et son pion avancé tombera.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Nxc6 bxc6 e5 | La même idée un peu plus tard. Ton cavalier est attaqué.
? Ng8 | Recule sans honte. | La case de départ. | Le pion e5 devra être défendu, et ton cavalier revient par h6-f5.
! Nd5 | Jouable en gambit : Cxd5 cxd5 Dxd5 Tb8. Mais tu donnes un pion pour un peu d'activité.
> f4 | Il soutient sa pointe.
? Nh6/d6/f6 | Repars par l'autre côté. | Vers f5. | De f5, il visera e3 et d4. Puis ...d6 attaquera la pointe e5.

# accelerated-dragon-autrement | S'il joue autre chose au coup 3 | 3.Fc4, 3.c3, 3.Cc3 : plus de la moitié de tes parties.
@ e4 c5 Nf3 Nc6 Bc4 | Le coup préféré des amateurs après 3.d4. Le fou vise f7, et rien d'autre.
? e6/Nf6 | Mure sa diagonale. | Un petit pion au centre. | Le fou regarde un mur. Et ...d5 arrive avec un temps.
> O-O | Il roque.
? d5/Nf6 | Prends le centre en le chassant. | Le pion d, deux cases. | Contre 3.Fc4, retiens la recette : ...e6 puis ...d5. Inutile de jouer ...g6 ici.
@ e4 c5 Nf3 Nc6 c3 | Il prépare d4 en gardant un pion au centre.
? Nf6/d5/e5 | Attaque e4 : Cc3 n'existe plus. | Le cavalier roi. | Son pion occupe la case de son cavalier. Profites-en.
> e5 Nd5 d4 cxd4 cxd4 | Son centre est grand, mais il doit le tenir.
? d6/e6 | Attaque la pointe. | Un petit pion. | Ensuite ...Fg4 et ...e6. C'est une Alapin où tu connais déjà le plan.
@ e4 c5 Nf3 Nc6 Nc3 | Il se développe et garde d4 pour plus tard.
? g6/e5 | Joue ton coup quand même. | Le petit pion g. | S'il pousse d4, tu retrouves le Dragon accéléré.
> Bc4 Bg7 O-O | Il n'a pas joué d4 : la case d4 devient à toi.
? d6/Nf6/a6/e6 | Construis sans te presser. | Un petit pion. | Plan : ...Cf6, ...O-O, puis ...a6 et ...b5 contre le fou c4.

# accelerated-dragon-autrement-2 | S'il joue autre chose au coup 5 | 5.Fc4, 5.c3, 5.Fb5 et les pions doublés.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Bc4 | Il oublie de garder son cavalier d4 ? Pas tout à fait : il compte sur l'échange.
? Bg7 | Développe avec une menace. | La grande diagonale. | d4 est attaqué deux fois.
> Nxc6 | Il échange pour ne rien perdre.
? bxc6 | Vers le centre. | Le pion b. | Le pion d7 est toujours là : ...d5 chassera le fou.
> Qf3 | Il menace mat en f7. Très fréquent en ligne.
* r:f3f7 r:c4f7
? Nf6 | Bouche et développe. | Le cavalier roi. | Mat paré, et sa dame devra encore bouger. Ensuite ...O-O et ...d5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Nxc6 bxc6 Bd2 | L'autre échange courant, suivi d'un fou passif.
? d5/Nf6/Rb8 | Prends tout le centre. | Deux cases pour le pion d. | Deux pions côte à côte, c6 et d5 : voilà ce que coûte Cxc6.
> Bd3 | Il défend e4.
? Nf6 | Ajoute un attaquant. | Le cavalier roi. | Tu es déjà un peu mieux : roque, puis ...Tb8 contre b2.
q Pourquoi l'échange Cxc6 aide-t-il souvent les noirs ? | Le pion b passe au centre et la colonne b s'ouvre vers b2. ...d5 devient facile.
+ Il renforce ton centre et ouvre la colonne b
- Il double tes pions pour toujours
- Il gagne la paire de fous
`,
);

const sveshnikov = opening(
  {
    id: "sveshnikov",
    title: "La Sveshnikov en profondeur",
    description: "5...e5 dans la sicilienne. Donner la case d5, prendre l'initiative : 9.Cd5, 9.Fxf6, 7.Cd5, les sacrifices en b5 et les écarts.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6",
  },
  `
# sveshnikov-idea | Le marché : une case contre du temps | ...e5 donne d5, mais chaque coup blanc est forcé.
> e4 | Une sicilienne de caractère : elle montre ses défauts tout de suite et cache ses qualités.
? c5 | Dispute d4. | Le pion c, deux cases. | La sicilienne.
> Nf3 | Il prépare d4.
? Nc6 | Développe et surveille e5. | Le cavalier dame. | Il soutiendra le futur pion e5.
> d4 cxd4 Nxd4 | Le centre s'ouvre.
? Nf6 | Attaque e4. | Le cavalier roi. | Il doit défendre avec Cc3.
> Nc3 | Voilà.
? e5 | Chasse son cavalier du centre. | Le pion e avance de deux cases. | Tu crées un trou en d5. En échange, il va courir pendant que tu te développes.
> Ndb5 | La seule réponse ambitieuse : il vise d6.
? d6 | Ferme la porte de d6. | Un petit pion. | d6 est en retard, d5 est troué. Mais ...a6 et ...b5 gagneront deux temps.
* r:d5 y:d6 g:a7a6 g:b7b5
q Que reçoivent les noirs contre la case d5 ? | Le cavalier b5 sera chassé en a3, au bord. Puis ...f5 attaquera e4, le gardien de d5.
+ Du temps, de l'espace à l'aile dame et le coup ...f5
- Un pion de plus
- Un roi blanc coincé au centre

# sveshnikov-nd5-bishop | La ligne positionnelle : 9.Cd5 | ...Fe7, ...Fg5 et ...a5 : vivre avec un cavalier en d5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 | Il occupe le trou au lieu d'abîmer tes pions.
? Be7 | Brise le clouage sans doubler tes pions. | Le fou f8, une case. | Tu pourras reprendre en f6 avec une pièce.
> Bxf6 | Il échange le seul gardien de d5.
? Bxf6 | Reprends. | Le fou e7. | Tu as la paire de fous. Celui-ci va trouver un bel avenir en g5.
> c3 | Il ramène son cavalier a3 par c2.
? O-O/Rb8/Bg5 | Roque. | Petit roque. | Rien ne presse : ta structure ne bouge pas.
> Nc2 | Direction e3 ou b4, pour doubler la garde de d5.
? Bg5/Rb8/Be6 | Contrôle e3. | Le fou sort de derrière ses pions. | Ce fou « mauvais » devient bon : il vit devant la chaîne, pas derrière.
> a4 | Il attaque ta majorité.
? bxa4/Rb8 | Échange. | Prends en a4. | Sa tour doit reprendre, et ta colonne b s'ouvre vers b2.
> Rxa4 | Il reprend.
? a5/Kh8 | Fixe b4. | Le pion a, une case. | Plan : ...Tb8, ...Rh8, ...g6, puis ...f5. Tout prépare la rupture ...f5.
* g:f7f5 g:a8b8
q Quelle rupture donne la vie à la Sveshnikov ? | ...f5 attaque e4. Si e4 disparaît, le cavalier d5 perd son meilleur soutien.
+ ...f5, contre e4
- ...h5, contre g4
- ...d5 au plus vite, à tout prix

# sveshnikov-ne7 | 9.Fxf6 : échanger le cavalier d5 | ...Fg7 et ...Ce7 : la réponse simple à la ligne la plus aiguë.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 | Il double tes pions f. Bonne nouvelle : l'un des deux servira de bélier.
? gxf6 | Reprends avec le pion. | Pas la dame : Cd5 l'attaquerait. | La colonne g s'ouvre et ton fou aura g7.
> Nd5 | Le cavalier domine tout l'échiquier.
? Bg7/f5 | Développe d'abord. | Le fou f8 trouve une case. | Le choix pratique : on va échanger ce cavalier avant de pousser.
> Bd3 | Il garde e4 et prépare Dh5.
? Ne7 | Propose l'échange. | Le cavalier c6 fait un pas en arrière. | Sans son cavalier d5, le trou n'est plus qu'un trou.
> Nxe7 | Il accepte.
? Qxe7 | Reprends et garde ton roi mobile. | La dame. | Elle soutient ...f5 et ...d5.
> O-O | Il roque.
? O-O/f5/d5 | Roque avant d'ouvrir. | Petit roque. | Ton roi est moins nu qu'il n'en a l'air : ton fou g7 veille.
> c4 | Il attaque b5.
? f5 | Voilà le bélier. | Le premier pion f. | e4 est attaqué, le deuxième pion f suivra. Deux fous et un centre qui roule.

# sveshnikov-sacrifice | Les sacrifices en b5 | 11.Fxb5 et 11.Cxb5 : rester froid.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5 | Après ...f5, un attaquant peut donner une pièce en b5 pour la case c7.
> Bxb5 | Le voilà. Il reprendra avec le cavalier et visera c7.
* r:d5c7 worried
? axb5 | Accepte. | Prends le fou. | Refuser ne sert à rien : il aurait un pion et la même attaque.
> Nxb5 | Il menace Cbc7+ et la tour a8.
? Ra4/Rb8 | Sors la tour du coup double, avec une menace. | Loin sur la colonne a. | De a4, elle attaque e4. S'il donne échec en c7, ton roi ira en d7.
> Nbc7+ | L'échec attendu.
? Kd7 | Avance ton roi. | Le roi sort, une case. | Il est mieux là qu'il n'en a l'air : tu as une pièce de plus et ...Txe4 arrive.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5 Nxb5 | L'autre version : c'est le cavalier qui se donne.
? axb5 | Accepte encore. | Prends. | Cette version est moins forte que l'autre.
> Bxb5 | Il cloue ton cavalier c6.
? Bb7/Bd7 | Défends le cavalier. | Le fou c8, sur la grande diagonale. | Il a deux pions pour la pièce et de l'attaque. Rends un pion s'il le faut, garde ton calme.
q Que faire après un sacrifice que tu ne connais pas ? | Compter les menaces réelles, activer une pièce avec gain de temps, et accepter que le roi marche un peu.
+ Accepter, puis chercher les coups actifs
- Refuser par principe
- Rendre toute la pièce au coup suivant

# sveshnikov-nd5-early | 7.Cd5 : la ligne des championnats du monde | Le trou se bouche, la partie change de visage.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 | Il n'attend pas. Fabiano Caruana l'a jouée contre Magnus Carlsen en 2018, au championnat du monde.
? Nxd5 | Échange. | Le cavalier f6 prend. | Seul bon coup : c7 était menacé.
> exd5 | Un pion blanc occupe d5. Plus de trou, plus de cavalier.
? Nb8/Ne7 | Recule en gardant d6 et c6 en vue. | Oui, jusqu'à la case de départ. | Il ira en d7, puis en c5 ou f6.
> c4 | Il a la majorité à l'aile dame.
? a6/Be7/Nd7 | Chasse le cavalier. | Un petit pion. | Il recule en c3, et tu peux enfin compter les pions.
> Nc3 | Il recule.
? Be7/Nd7/f5 | Prépare le roque. | Le fou, une case. | Quatre pions contre trois à l'aile roi : c'est là que tu joues.
> Bd3 | Il vise h7 et freine ...f5.
? O-O/Nd7 | Roque. | Petit roque. | Ensuite ...f5, ...Cd7, ...e4 au bon moment.
* g:f7f5 g:e5e4
q Où se trouve ta majorité de pions après 7.Cd5 ? | Il pousse c4-c5 à l'aile dame, tu pousses ...f5 et ...e4 à l'aile roi. Le premier à percer gagne.
+ À l'aile roi, avec les pions e et f
- À l'aile dame, avec les pions a et b
- Nulle part, les pions sont symétriques

# sveshnikov-traps | Les pièges à poser et à éviter | Une fourchette de pion, et deux reprises interdites.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bd3 | Il se développe « normalement ». Regarde ses deux cavaliers.
* y:a3 y:c3
? b4 | Punis-le. | Un seul pion peut attaquer deux pièces. | Une fourchette de pion ! Un cavalier tombe. C'est pour cela que 9.Cd5 ou 9.Fxf6 est obligatoire.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Bxf6 | À toi d'être prudent. Il prend avant de reculer.
? gxf6 | Reprends du bon côté. | Avec le pion, toujours. | Son cavalier b5 reste attaqué, et la dame garde c7.
! Qxf6 | Cc7+ ! fourchette royale : le roi, puis la tour a8. La dame ne gardait plus c7.
! axb5 | Fxd8 : tu as pris un cavalier, il prend ta dame.
> Nd5 | Erreur : il oublie que son cavalier b5 est en prise.
? axb5 | Encaisse. | Prends maintenant. | Une pièce nette. Cc7+ n'existe pas : ta dame garde la case.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf5 | Autre erreur courante : le cavalier avance au lieu de reculer.
? d5 | Ouvre ton fou c8 sur lui. | Le pion d, deux cases. | Son cavalier f5 est attaqué et e4 aussi.
> Bg5 | Il cloue et croit se sauver.
? d4 | Continue. | Encore une case. | Deux de ses cavaliers sont attaqués. Tu gagnes une pièce.

# sveshnikov-autrement | S'il recule son cavalier | 6.Cb3, 6.Cf3 : trois joueurs sur dix.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nb3 | Il n'ose pas aller en b5. Le trou en d5 ne lui sert plus à rien.
? Bb4 | Cloue le gardien de e4. | Le fou f8 sort loin. | e4 est en danger, et ...d5 arrive.
> Bd3 | Il défend e4.
? d5/O-O/Bxc3+ | Le rêve de toute sicilienne. | Le pion d, deux cases. | Ton pion arriéré vient de faire deux pas. Tu es déjà mieux.
> O-O | Il se met à l'abri.
? d4 | Gagne de l'espace. | Avance encore : le cavalier c3 est attaqué. | Il doit reculer en e2. Ensuite ...O-O et ...Fe6 : le centre est à toi.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf3 | Retour à la maison. Même remède.
? Bb4 | Cloue. | Le même fou, la même case. | Il a perdu deux temps avec ce cavalier.
> Bd2 | Il casse le clouage mais ne garde plus vraiment e4.
? Bxc3 | Élimine le défenseur. | Échange d'abord. | Ensuite, e4 n'a plus de gardien.
> Bxc3 | Il reprend.
? Nxe4 | Cueille le pion. | Le cavalier. | S'il prend e5, ...De7 cloue et tu restes mieux.

# sveshnikov-autrement-2 | S'il échange en c6 | 6.Cxc6 et 5.Cxc6 : le centre t'est offert.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nxc6 | Un joueur sur cinq. Il règle le problème de son cavalier, et le tien aussi.
? bxc6 | Reprends avec le pion b. | Vers le centre. | Le trou en d5 est bouché par ton pion c6 !
> Bc4 | Il empêche ...d5 pour un moment.
? Bb4/Be7/Bc5/d6 | Cloue et presse e4. | Le fou f8. | ...O-O puis ...d5 : ton plan se joue tout seul.
> Bd2 | Il casse le clouage.
? d5 | Le voilà quand même. | Le pion d, deux cases. | Deux pions au centre et un temps gagné sur le fou c4.
> exd5 cxd5 Bb3 | Il a perdu la bataille du centre.
? O-O/Bb7/Be6 | Roque. | Petit roque. | Ton centre e5-d5 va avancer. Ses pièces, elles, reculent.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nxc6 bxc6 e5 | Il échange dès le coup 5 et pousse. Son cavalier n'est pas en c3 : cherche la punition.
* y:e5 happy
? Qa5+ | Un échec qui attaque aussi autre chose. | La dame sort vers le bord. | Échec, et e5 est visé par la même dame. Une gorgée gratuite.
> Nc3 | Il pare.
? Qxe5+ | Prends le pion avec un nouvel échec. | La dame. | Un pion central entier. Ensuite, range la dame en c7 et développe-toi.

# sveshnikov-autrement-3 | S'il ralentit au coup 7 | 7.a4, 7.Fc4, 7.Fe3 : prendre l'initiative.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bc4 | Un coup naturel, mais il ne dérange pas ton cavalier f6, le gardien de d5.
? a6 | Chasse son cavalier. | Un petit pion. | Il n'a qu'une case : a3, au bord.
> Na3 | Triste cavalier.
? b5/Be7 | Et maintenant son fou. | Le pion b, deux cases. | Un temps de plus. La menace ...b4 plane encore.
> Bd5 | Il occupe d5 avec son fou.
? Qc7/Bb7/Qd7/Bd7 | Défends c6 sans échanger. | La dame, une case en diagonale. | Ton plan : ...b4, puis ...Cxd5. Tu es mieux avant le dixième coup.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 a4 | Il empêche ...b5. C'est sensé, mais lent.
? a6 | Demande quand même. | Un petit pion. | Le cavalier va au bord.
> Na3 | Il ira en c4.
? Be7/Be6/Bg4 | Développe et prépare ...O-O. | Un fou, près du roi. | Sans Fg5, ton cavalier f6 garde d5 : son avantage positionnel n'existe plus.
> Bc4 | Il vise d5 et f7.
? O-O | Roque. | Petit roque. | Puis ...Fe6 et ...Cb4. Tes pièces surveillent toutes d5.
q Pourquoi 7.Fg5 est-il le coup critique ? | Le cavalier f6 garde d5 et attaque e4. Tout autre coup le laisse travailler, et les noirs égalisent vite.
+ Il s'attaque au cavalier qui garde d5
- Il menace mat en d8
- Il prépare le grand roque
`,
);

const kalashnikov = opening(
  {
    id: "kalashnikov",
    title: "La Kalashnikov",
    description: "4...e5 un coup plus tôt que la Sveshnikov : l'étau c4, le jeu avec ...f5 et ...Fg5, la cousine Löwenthal et les écarts.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6",
  },
  `
# kalashnikov-idea | L'idée : ...e5 avant ...Cf6 | Le pion f reste libre, le fou e7 regarde g5.
> e4 | Une cousine de la Sveshnikov, moins connue et plus facile à retenir.
? c5 | La sicilienne. | Le pion c, deux cases. | Bien.
> Nf3 Nc6 d4 cxd4 Nxd4 | Position ouverte classique. Ici, on n'attend pas Cc3.
? e5 | Chasse le cavalier tout de suite. | Le pion e, deux cases. | Pas de cavalier en f6 : donc pas de clouage par Fg5 !
> Nb5 | Il vise d6 et c7.
? d6 | Ferme la porte. | Un petit pion. | Le début de la Kalashnikov. d5 est troué, comme dans la Sveshnikov.
* r:d5 g:f7f5 g:f8e7
> N1c3 | Le deuxième cavalier arrive.
? a6/Nf6 | Chasse le premier. | Un petit pion. | Il recule en a3 : deux cavaliers, dont un au bord.
q Qu'est-ce que ...e5 avant ...Cf6 change ? | Fg5 ne cloue rien, le fou noir peut aller en g5, et ...f5 est possible sans déplacer le cavalier.
+ Pas de clouage par Fg5, et ...f5 vient plus vite
- Le roi noir peut roquer un coup plus tôt
- Le pion d6 n'est plus faible

# kalashnikov-c4 | L'étau : 6.c4 | Échanger les fous de cases noires par ...Fg5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 | Il serre d5 et empêche ...b5 : la réponse la plus sérieuse.
? Be7/Be6/Nf6 | Développe vers g5. | Le fou, une case. | Ce fou est enfermé par d6. Il va sortir par e7 et g5.
> N1c3 | Il développe.
? a6 | Demande au cavalier. | Un petit pion. | Encore un cavalier vers a3.
> Na3 | Il reviendra par c2.
? Be6/f5/Nf6 | Surveille d5 et c4. | Le fou c8. | c4 est cloué à la défense, d5 est gardé une fois.
> Nc2 | En route vers e3.
? Bg5/Nf6/Rc8 | Échange ton mauvais fou. | Deux cases en diagonale. | Ses cases noires d4 et e3 s'affaiblissent. C'est l'idée positionnelle du système.
> Be2 | Il se développe.
? Bxc1 | Va au bout de l'idée. | Prends. | Ton mauvais fou contre son bon.
> Rxc1 | Il reprend.
? Nf6/Qg5 | Développe enfin ce cavalier. | Le cavalier roi. | Ensuite ...O-O, ...Tc8 et ...Ca5 contre c4.
* g:c6a5 y:c4

# kalashnikov-f5 | Le plan actif : ...f5 | Ouvrir la colonne f avant même le roque.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 Be7 N1c3 a6 Na3 | Tu aimes attaquer ? Ton pion f n'est gêné par personne.
? f5/Be6/Nf6 | Attaque e4. | Le pion f, deux cases. | Impossible dans la Sveshnikov à ce stade : ici, f6 est vide.
> exf5 | Il prend.
? Bxf5 | Reprends en développant. | Le fou c8. | La colonne f est ouverte pour ta tour.
> Bd3 | Il veut échanger ton bon fou.
? Be6/Bxd3 | Garde-le, contre d5 et c4. | Recule d'une case. | Le fou d3 ne protège plus vraiment d5.
> Nc2 | Il revient au centre.
? Nf6 | Développe. | Le cavalier roi. | Tout est prêt pour ...O-O.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | La tour f8 regarde f2. Plan : ...De8-g6 ou ...d5 si l'occasion vient.
* g:f8f2 g:d8e8
q Que coûte ...f5 aux noirs ? | Après exf5, plus aucun pion ne peut garder e4 : un cavalier blanc y sera bien. La colonne f est le prix.
+ La case e4 pour un cavalier blanc
- La paire de fous
- Le droit de roquer

# kalashnikov-b5 | Sans c4 : ...b5 gagne de l'espace | 6.C1c3 a6 7.Ca3 b5 8.Cd5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3 | Deux joueurs sur trois choisissent ce coup. Il n'a pas serré c4 : profites-en.
? b5/Nf6 | Prends l'espace et menace. | Le pion b, deux cases. | ...b4 ferait une fourchette sur les cavaliers a3 et c3.
> Nd5 | Il s'échappe vers le trou.
? Nf6/Nge7 | Conteste la case d5. | Le cavalier roi. | Tu ne laisses pas ce cavalier s'installer gratuitement.
> Bg5 | Il attaque le gardien.
? Be7 | Brise le clouage. | Le fou. | Tu connais ? C'est exactement la Sveshnikov, par une autre porte.
> Bxf6 Bxf6 c3 | Il prépare Cc2.
? Bg5/O-O/Rb8 | Place le fou devant la chaîne. | Deux cases vers l'aile roi. | Puis ...O-O, ...Ce7 pour échanger d5, et ...f5.
q Que faire si les blancs jouent un coup neutre au lieu de 8.Cd5 ? | Les cavaliers a3 et c3 sont alignés pour le pion b. ...b4 gagne une pièce.
+ ...b4, une fourchette de pion
- ...h6, pour prévenir Fg5
- ...Ff5, pour échanger

# kalashnikov-lowenthal | La cousine : la Löwenthal | 5...a6 : la version surprise, un peu moins solide.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 | Au lieu de fermer d6, on peut l'inviter. Honnêtement, c'est un cran moins bon, mais bien plus dérangeant.
? a6/d6 | Provoque l'échec. | Le petit pion a. | La Löwenthal. Il va gagner la paire de fous, tu vas gagner du temps.
> Nd6+ | Il accepte.
? Bxd6 | Prends. | Le fou. | Il n'y a rien d'autre de sain.
> Qxd6 | Sa dame est seule au milieu de ton camp.
? Qf6/Qe7 | Propose l'échange, sans la craindre. | Ta dame se place sur la même rangée. | S'il prend, ton cavalier se développe. S'il recule, tu as de l'avance.
> Qc7 | La plus gênante : elle empêche ...d6 et ...d5 facile.
? Nge7 | Continue ton développement. | L'autre cavalier. | ...d5 arrive. La dame c7 pourrait s'y perdre.
> Nc3 | Il se développe.
? Nb4 | Vise c2 et d3. | Le cavalier saute. | Tu prépares ...d5. Plan : ouvrir le centre avant qu'il roque.
* g:b4c2 g:d7d5
q Pour quel public la Löwenthal est-elle un bon choix ? | Contre la bonne défense, les blancs gardent la paire de fous et un léger avantage. En partie rapide, l'avance de développement pèse lourd.
+ En partie rapide, contre quelqu'un qui ne la connaît pas
- Contre un grand maître préparé
- Quand il faut annuler

# kalashnikov-autrement | S'il échange ou recule | 5.Cxc6, 5.Cb3, 5.Cf3 : la majorité des parties.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nxc6 | Le coup le plus joué entre amateurs. Il te donne le centre.
? bxc6 | Vers le centre, encore. | Le pion b. | c6 garde d5 : plus aucun trou.
> Bc4 | Il vise f7 et retarde ...d5.
? Nf6/Bb4+/Be7/Bc5 | Attaque e4. | Le cavalier roi. | Développement et pression.
> Bg5 | Le clouage automatique. Il n'est pas gênant.
? h6/Qa5+ | Demande-lui ce qu'il veut. | Un petit pion. | S'il prend, ta dame arrive en f6 et vise f2.
> Bxf6 | Il échange.
? Qxf6 | Reprends. | La dame. | Paire de fous, colonne b, centre : tu es mieux. Puis ...Fc5 et ...O-O.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb3 | Il recule. d5 redevient une case pour toi.
? Nf6/Bb4+/Be7 | Vise e4. | Le cavalier roi. | ...Fb4 et ...d5 arrivent.
> Nc3 | Il défend.
? Bb4 | Cloue le défenseur. | Le fou f8. | e4 tremble.
> f3 | Il soutient, mais ouvre son roi.
? d5 | Frappe. | Deux cases. | L'ouverture est réussie quand ce pion avance sans perte.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nf3 | Même remède quand il rentre en f3.
? Nf6/Bb4+/Bc5 | Attaque e4. | Le cavalier roi. | Puis ...Fb4 et ...d5, toujours dans cet ordre.
> Nc3 Bb4 Bd3 | Il tient e4.
? O-O/d5/Bxc3+/d6 | Mets ton roi à l'abri. | Petit roque. | Ensuite ...d5 en grand. Il a joué trois fois le même cavalier.

# kalashnikov-autrement-2 | Les réponses étranges | 5.Cf5, 6.Fc4 et 6.Fe3.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nf5 | Le cavalier semble actif. Il est surtout seul.
? d5/Nf6 | Ouvre ton fou sur lui. | Le pion d, deux cases. | Deux menaces : ...Fxf5 et ...dxe4.
> Bb5 | Il cloue, et croit gagner un temps.
? Qa5+ | Un échec double son travail. | La dame. | Elle donne échec et attaque le fou b5.
> Nc3 | La seule parade qui garde le fou.
? d4 | Ferme le piège. | Le pion avance : le cavalier c3 est cloué. | b5, c3, f5 : il ne peut pas tout sauver.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 Bc4 | Un fou naturel, mais d5 n'est pas encore à lui.
? a6/Be6/Be7/Nf6 | Pose la question au cavalier. | Un petit pion. | Il devra reculer.
> N5c3 | Il recule sur la case de son frère.
? Nf6 | Développe et contrôle d5. | Le cavalier roi. | Son cavalier b1 n'a plus de bonne case.
> O-O | Il roque.
? Be7/b5 | Prépare le roque. | Le fou f8. | Puis ...b5, ...O-O et ...Fg4. Tu as égalisé sans effort.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 Be3 | Il prépare Cd5 et Cb6.
? a6/Nf6/Be6 | Chasse encore. | Un petit pion. | Toujours le même réflexe.
> N5c3 | Il recule.
? Nf6 | Garde d5. | Le cavalier roi. | ...Fe6, ...Fe7, ...O-O, et peut-être ...d5 : la liberté.
`,
);

export const MORE_BLACK_SICILIAN = [accelerated, sveshnikov, kalashnikov];
