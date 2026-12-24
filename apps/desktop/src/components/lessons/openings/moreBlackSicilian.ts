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
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 | On aimerait chasser ce fou par ...Ca5. Mais chaque ordre de coups compte : prépare-toi d'abord.
? d6/a5/Re8/Qa5/d5 | Empêche e5 une fois pour toutes. | Le petit pion d. | Avec e5 contrôlé, ...Ca5 redeviendra un bon coup.
! Na5 | e5 ! chasse ton cavalier f6, et la suite peut faire très mal. Prépare d'abord.
q Que se passe-t-il après 8...Ca5 9.e5 Ce8 ? | 10.Fxf7+ ! Et si Txf7 ou Rxf7, le cavalier saute en e6 : la dame d8 est prise, car d7xe6 laisse Dxd8.
+ 10.Fxf7+ et Ce6 gagne la dame
- Les blancs perdent leur pion e5
- Rien, les noirs sont mieux
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 Na5 e5 Ne8 Bxf7+ | Regarde. Bobby Fischer a gagné ainsi contre Reshevsky, en 1958.
> Kxf7 Ne6 | La dame est prise. Si ...dxe6, alors Dxd8. Une cave bien rangée se vide en deux coups.
* r:e6d8 r:d1d8 worried
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 Na5 e5 | Et si tu as déjà joué ...Ca5 ? Il y a mieux que reculer.
? Nxb3 | Limite la casse. | Prends d'abord. | Le fou qui visait f7 disparaît : plus de Fxf7+. Tu restes un peu moins bien, mais vivant.
! Ne8 | Fxf7+ ! puis Ce6 : ta dame est perdue.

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

const taimanovKan = opening(
  {
    id: "taimanov-kan",
    title: "Taïmanov et Kan : le répertoire ...e6",
    description: "2...e6 pour tout jouer : attaque anglaise, 6.Fe2, 6.g3, le hérisson, la Kan contre Fd3 et c4, et les coups 3 des amateurs.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7",
  },
  `
# taimanov-kan-idea | Deux ouvertures, une même famille | ...e6, ...a6, ...Dc7 : tout est petit, rien n'est faible.
> e4 | Voici la sicilienne des patients. Trois petits pions et une dame qui attend.
? c5 | Dispute d4. | Le pion c, deux cases. | Bien.
> Nf3 | Il prépare d4.
? e6 | Ouvre le fou f8 et garde d5. | Un petit pion au centre. | Aucun trou en d5 : c'est la grande différence avec la Sveshnikov.
> d4 cxd4 Nxd4 | Te voici au carrefour : ...Cc6 est la Taïmanov, ...a6 est la Kan.
? Nc6/a6 | Développe avec pression sur d4. | Le cavalier dame. | La Taïmanov. Dans la Kan, on joue ...a6 et ce cavalier attend.
> Nc3 | Il se développe.
? Qc7/a6/Nf6 | Contrôle e5 et la colonne c. | La dame, une case en diagonale. | Elle vise e5, h2 et le cavalier c3. Elle ne gêne personne.
* g:c7h2 g:c7c3
> Be3 | Il prépare Dd2 et le grand roque.
? a6 | Interdis Cb5, prépare ...b5. | Le petit pion a. | La formation de base est là : ...Cf6, ...b5 et ...Fb7 viendront.
q Pourquoi garder le fou f8 à la maison si longtemps ? | Selon le plan blanc, il ira en b4 contre c3, en c5 contre d4 ou en e7. Le bouger trop tôt, c'est choisir trop tôt.
+ Il a trois bonnes cases et on choisit selon l'adversaire
- Il protège g7 toute la partie
- Il est cloué

# taimanov-kan-english | L'attaque anglaise : roques opposés | 6.Fe3, 7.Dd2, 8.O-O-O : la course.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O | Il a tout dit : f3, g4, g5. Ton jeu est contre c3 et e4.
? Bb4/Be7/b5 | Cloue le gardien de e4. | Le fou f8 choisit enfin. | e4 n'est plus gardé : il doit perdre un temps avec f3.
> f3 | Forcé, ou presque.
? Ne5/Ne7/d5/b5 | Vise c4. | Le cavalier saute au centre. | Un saut en c4 attaquerait la dame d2 et le fou e3.
> g4 | Il lance sa course.
? b5 | Lance la tienne. | Le pion b, deux cases. | Il soutient ...Cc4 et prépare ...Fb7. Ton roi reste au centre, à l'abri de g5.
> g5 | Il chasse ton cavalier.
? Nh5 | Écarte-le sans gêner tes pièces. | Vers le bord. | De h5, il vise f4 et bloque le pion h. Ensuite ...Cc4 ou ...Fb7.
q Quand roque-t-on dans cette ligne ? | Ses pions attendent un roi en g8. Tant que le centre reste solide, e8 est un abri convenable.
+ Le plus tard possible
- Dès que la case g8 est libre
- Toujours du côté dame

# taimanov-kan-be2 | Le jeu classique : 6.Fe2 | Il roque court, tu presses e4 et l'aile dame.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 | Pas de course, cette fois : deux petits roques et une lutte de cases.
? a6/Nf6/Be7 | Garde b5 pour toi. | Le petit pion a. | Toujours la même assurance contre Cb5.
> O-O | Il roque.
? Nf6/Be7/b5 | Vise e4. | Le cavalier roi. | Le développement reprend.
> Be3 | Il soutient d4.
? Bb4/Be7/d6 | Attaque le défenseur de e4. | Le fou f8 sort. | Menace réelle : ...Fxc3 puis ...Cxe4.
> Na4 | Il part vers b6 et laisse e4.
? Be7/O-O/Bd6/b5 | Ne prends pas trop vite : reviens. | Le fou recule vers son roi. | Prendre e4 ouvrirait le jeu pour son avance de développement. Tu gardes la menace.
! Nxe4 | Cxc6 et Cb6 donnent au blanc une forte initiative : ton roi est encore au centre.
> Nxc6 | Il échange.
? bxc6 | Renforce le centre. | Le pion b. | ...d5 arrive, avec un centre à toi.
> Nb6 | Il vise le fou c8.
? Rb8 | Attaque l'intrus. | La tour a8, une case. | S'il prend c8, ta tour a la colonne b. Puis ...O-O et ...d5.

# taimanov-kan-g3 | Le fianchetto : 6.g3 | Échanger en d4 pour jouer ...Fc5 avec gain de temps.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 g3 | Son fou ira en g2 pour freiner ...d5 et ...b5.
? a6/Nf6 | Prépare ton aile dame. | Le petit pion a. | Rien de spécial : ta formation marche contre tout.
> Bg2 | Le fou regarde d5 et b7.
? Nf6 | Développe. | Le cavalier roi. | Simple.
> O-O | Il roque.
? Nxd4/Be7/d6/h5 | Échange maintenant. | Prends en d4. | Sa dame va reprendre, au milieu, sans protection.
> Qxd4 | Il reprend.
? Bc5 | Gagne un temps sur elle. | Le fou f8 va loin. | Voilà le but de l'échange : te développer en la chassant.
> Bf4 | Il répond par une attaque sur ta dame !
? d6 | Reste calme et coupe la diagonale. | Un petit pion. | Sa dame est toujours attaquée. Elle doit bouger.
> Qd2 | Elle recule.
? h6 | Prépare ...e5. | Un petit pion enlève g5 à ses pièces. | Ensuite ...e5 chasse le fou f4, puis ...Fe6 ou ...b5 et roque.

# taimanov-kan-hedgehog | Le hérisson | 5.Cb5 d6 6.c4 : reculer sur trois rangs, puis piquer.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 | Il vise d6. C'est la seule façon d'empêcher ta formation habituelle.
? d6 | Ferme d6. | Un petit pion. | Obligatoire, et ce pion sera l'une des épines.
> c4 | L'étau : c4 et e4.
? Nf6/a6/Be7 | Attaque e4. | Le cavalier roi. | Il doit défendre.
> N1c3 | Il défend.
? a6 | Chasse le cavalier. | Le petit pion. | Il part en a3, au bord.
> Na3 | Il y restera longtemps.
? Be7/b6 | Développe à l'abri. | Le fou, une case. | Aucune pièce noire ne dépasse la sixième rangée. C'est voulu.
> Be2 | Il se développe.
? O-O/b6 | Roque. | Petit roque. | Rien à attaquer chez toi.
> O-O | Il roque.
? b6 | La dernière épine. | Le pion b, une case. | ...Fb7, ...Dc7 ou ...Db8, ...Tfe8, ...Tac8. Puis on attend le bon moment.
* g:b6b5 g:d6d5
q Quand le hérisson pique-t-il ? | Il guette ...d5 et ...b5. Dès qu'un gardien blanc s'éloigne, le centre explose et les pièces noires sont déjà bien placées.
+ Quand ...d5 ou ...b5 passe sans perdre de pion
- Dès le coup suivant
- Seulement en finale

# taimanov-kan-bd3 | La Kan contre 5.Fd3 | ...Fc5 et ...Fa7 : le fou sur la diagonale du roi.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 | Passons à la Kan : le cavalier b8 garde ses deux cases, c6 et d7.
? a6/Nc6 | Le coup de Kan. | Le petit pion a. | Interdit Cb5. ...b5 est prêt tout de suite.
> Bd3 | Souple : il garde c4 et Cc3 en réserve.
? Bc5/Nf6/Qc7 | Attaque le cavalier que plus rien ne soutient. | Le fou f8. | Le fou d3 coupe la dame de d4. Tu en profites.
> Nb3 | Il chasse.
? Ba7/Be7 | Garde la diagonale. | Tout au fond, vers a7. | De a7, il regarde f2 jusqu'à la fin de la partie.
* g:a7f2
> Qe2 | Il prépare Fe3 pour échanger ce fou gênant.
? Ne7/Nc6 | Développe sans bloquer le pion f. | Le cavalier roi, vers g6. | Ce cavalier ira en g6 ou soutiendra ...d5.
> Be3 | Il propose l'échange.
? Bxe3 | Accepte. | Prends. | Ton camp est serré : chaque échange le soulage.
> Qxe3 | Il reprend.
? d6/O-O/Nbc6 | Prends tes cases. | Un petit pion. | Puis ...O-O, ...Cbc6 et ...b5. Solide comme une barrique.

# taimanov-kan-c4 | La Kan contre 5.c4 | ...Cf6, ...Fb4 : ne pas subir l'étau.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 | Il serre d5 et b5. Il faut jouer avec les pièces.
? Nf6/Bb4+ | Attaque e4. | Le cavalier roi. | Le pion c4 ne protège pas e4.
> Nc3 | Il défend.
? Bb4 | Cloue le défenseur. | Le fou f8. | Le même couple que dans la Nimzo : cavalier f6, fou b4, case e4.
> e5 | Il attaque ton cavalier. Tentant, et mauvais !
? Ne4 | Au centre, pas en arrière. | Le cavalier avance. | c3 est attaqué deux fois. Il doit trouver des coups difficiles.
! Ng8 | Trop timide : il a le centre, l'espace et l'initiative.
> Qg4 | Il attaque ton cavalier et g7 en même temps.
? Nxc3 | Prends avec une découverte cachée. | Échange en c3. | Ton fou b4 va reculer en f8 pour garder g7 si nécessaire.
> a3 | Il attaque ton fou au lieu de reprendre.
? Bf8 | La retraite élégante. | Retour à la maison, mais avec un cavalier dans son camp. | g7 est gardé, son pion e5 est isolé loin des siens. Ensuite ...d6.
q Que cherche ...Fb4 contre 5.c4 ? | Sans Cc3, e4 n'a plus de gardien naturel. Le coup force f3, Dd3 ou Fd3 : à chaque fois, ses pièces se gênent.
+ Presser e4 en clouant son défenseur
- Gagner le pion c4 par force
- Roquer un coup plus tôt

# taimanov-kan-nc3 | La Kan contre 5.Cc3 | ...b5, ...Fb7 : la grande diagonale en quatre coups.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 | Le plus fréquent. Son pion c est bloqué : ...b5 n'a plus d'adversaire.
? b5/Qc7/Nc6 | Prends l'espace. | Le pion b, deux cases. | ...b4 menace déjà de déloger le gardien de e4.
> Bd3 | Il défend e4 par avance.
? Bb7/Qb6/Qc7 | Vise e4. | Le fou sur la grande diagonale. | Tout est dirigé vers e4.
> O-O | Il roque.
? Nc6/Ne7/Qc7/Qb6 | Conteste d4. | Le cavalier dame. | L'échange aide celui qui manque d'espace : toi.
> Nxc6 | Il échange.
? Bxc6/dxc6 | Reprends en gardant la diagonale. | Le fou. | Position saine. Puis ...Dc7, ...Ce7-g6 et ...Fc5.

# taimanov-kan-autrement | S'il n'entre pas dans la sicilienne ouverte | 3.Fc4, 3.Cc3, 3.c3, 3.d3 après 2...e6.
@ e4 c5 Nf3 e6 Bc4 | Le coup d'instinct des débutants. Contre ...e6, ce fou est une cible.
? d5/Nc6/a6/Nf6 | Attaque-le au centre. | Le pion d, deux cases. | Un temps gagné et le centre partagé.
> exd5 exd5 Bb5+ | Il se sauve avec échec.
? Nc6/Bd7 | Développe en parant. | Le cavalier dame. | Ton pion d5 prend de la place. Tes deux fous sont libres.
> O-O | Il roque.
? Bd6 | Prépare le roque et regarde h2. | Le fou f8. | Ensuite ...Cge7 et ...O-O. Tu as égalisé en six coups.
@ e4 c5 Nf3 e6 c3 | Il veut d4 avec un gros centre.
? d5/Nf6/Nc6 | Frappe avant. | Deux cases pour le pion d. | Cc3 est impossible, alors e4 est difficile à garder.
> e5 | Il ferme. On dirait une défense française d'avance.
? Nc6/d4/Bd7/Ne7 | Prépare la pression sur d4. | Le cavalier dame. | Puis ...Db6, ...Fd7, ...Cge7-f5 : quatre pièces contre d4.
@ e4 c5 Nf3 e6 d3 | L'attaque est-indienne : g3, Fg2, puis l'aile roi.
? Nc6/d5 | Développe sans rien fermer. | Le cavalier dame. | Prends l'espace là où il ne joue pas.
> g3 | Comme prévu.
? Nf6/d5/g6/Be7 | Vise le centre. | Le cavalier roi. | ...d5, ...Fe7, ...O-O, puis ...b5-b4 à l'aile dame. Il attaque ton roi, tu ouvres l'autre côté.
@ e4 c5 Nf3 e6 Nc3 | Il attend. Reste souple.
? a6/Nc6 | Un coup utile dans tous les cas. | Le petit pion a. | Si d4, tu es dans ta Kan. Sinon, ...b5 vient avec plaisir.

# taimanov-kan-autrement-2 | S'il dévie après 4.Cxd4 | 5.Cxc6, 5.Fc4 et les sauts en b5.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nxc6 | Un joueur sur quatre simplifie. Tu connais la réponse.
? bxc6 | Un pion de plus au centre. | Le pion b. | c6 et e6 tiennent d5 : la poussée arrive.
> Bd3 | Il soutient e4.
? d5/Nf6/Qc7 | Pousse. | Deux cases. | Ton centre est plus large que le sien.
> exd5 | Il échange.
? cxd5 | Garde deux pions liés. | Le pion c6. | d5 et e6 côte à côte. Puis ...Cf6, ...Fe7, ...O-O et ...Fb7.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bc4 | Dans la Kan, ce fou se heurte à ...b5.
? b5/Nf6/Qc7 | Chasse-le. | Le pion b, deux cases. | Un temps gratuit, et la case b7 pour ton fou.
> Bb3 | Il recule sur une diagonale bouchée.
? Bb7 | Attaque e4. | Le fou c8. | e4 doit déjà être défendu.
> Nc3 | Il défend... pour un coup.
? b4 | Chasse le gardien. | Encore ce pion. | Il ne peut pas tenir e4 : tu gagnes un pion central.
> Nce2 | Il recule.
? Bxe4/Nf6 | Encaisse. | Le fou b7. | Un pion de plus. Finis vite ton développement : ...Cf6, ...Fe7, ...O-O.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Ndb5 | Il attaque ta dame. Rien de grave.
? Qb8 | Une seule bonne case. | Elle recule tout au fond, en gardant d6 et e5. | ...a6 va chasser le cavalier, et il aura perdu deux temps.
! Qd8 | Ff4 ! menace Cc7+ et Fc7 : très désagréable.
`,
);

const surprises = opening(
  {
    id: "sicilian-surprises",
    title: "Siciliennes surprises : O'Kelly, Nimzowitsch, clouage",
    description: "Trois armes rares et ce qu'elles valent : 2...a6, 2...Cf6 et 5...Fb4. Des pièges, des plans, et la réponse qui les gêne.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 a6",
  },
  `
# sicilian-surprises-okelly | L'O'Kelly : 2...a6 | Si 3.d4, ...e5 marche deux fois mieux.
> e4 | Trois petites bouteilles sans étiquette. Commençons par la plus maligne.
? c5 | La sicilienne. | Le pion c. | Bien.
> Nf3 | Le réflexe.
? a6 | Un coup d'attente empoisonné. | Un petit pion au bord. | S'il répond d4 par habitude, la case b5 lui est déjà interdite.
> d4 | Un joueur sur deux tombe dedans.
? cxd4 | Échange. | Le pion c. | Bien sûr.
> Nxd4 | Il reprend.
? Nf6/e5 | Attaque e4. | Le cavalier roi. | Il défend avec Cc3, comme toujours.
> Nc3 | Voilà.
? e5 | Le coup préparé par ...a6. | Le pion e, deux cases. | C'est une Sveshnikov où Cb5 n'existe pas ! Son cavalier n'a que des mauvaises cases.
> Nf3 | Il recule.
? Bb4 | Cloue et menace e4. | Le fou f8. | ...d5 suivra. Tu es déjà confortable.
q Quelle est l'idée de 2...a6 ? | Cb5 est la réponse critique contre un ...e5 précoce. Sans elle, les noirs prennent le centre gratuitement.
+ Rendre ...e5 excellent après 3.d4
- Préparer ...Ta7
- Pousser ...a5 pour gagner b4

# sicilian-surprises-okelly-knights | O'Kelly : où va le cavalier d4 ? | Cb3, Cf5, Cf3 : trois cases, trois réponses.
@ e4 c5 Nf3 a6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nb3 | La retraite la plus jouée.
? Bb4/Nc6/Be7 | Cloue le gardien de e4. | Le fou f8. | Tu connais la musique : e4, puis ...d5.
> Bd3 | Il défend.
? O-O/d6/Bxc3+ | Roque. | Petit roque. | Pas de ...d5 immédiat ici : sans cavalier en c6, ouvrir le centre aiderait ses pièces.
! d5 | exd5 Cxd5, puis il roque : si tu prends en c3, son avance de développement te coûtera cher.
@ e4 c5 Nf3 a6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf5 | Le saut optimiste.
? d5 | Ouvre ton fou c8. | Deux cases. | Il a deux pièces en l'air, f5 et e4.
> Ng3 | Il sauve le cavalier.
? d4 | Chasse l'autre. | Avance encore. | Le cavalier c3 n'a pas de bonne case : il rentre en b1 !
> Nb1 | Retour à la cave.
? h5/Nc6/Be6 | Chasse encore. | Le pion h, deux cases. | ...h4 suit. Six coups de cavalier, zéro développement : tu es nettement mieux.
@ e4 c5 Nf3 a6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Bg5 | Il oublie son cavalier, en comptant sur le clouage.
? exd4 | Prends la pièce. | Le pion e5. | Le clouage ne menace rien : d8 est protégée.
> Bxf6 | Il espère Cd5 ensuite.
? Qxf6 | Reprends tranquillement. | La dame. | Si Cd5, ta dame recule en d8 et tu gardes la pièce de plus.

# sicilian-surprises-okelly-test | O'Kelly : les bonnes réponses blanches | 3.c3, 3.c4 : reconnaître le vrai test.
@ e4 c5 Nf3 a6 c4 | Voilà le meilleur choix, avec 3.c3. ...a6 ne sert plus à grand-chose.
? e6/Nc6/Qc7 | Passe dans une Kan ou un hérisson. | Un petit pion au centre. | ...a6 et ...e6 : tu retrouves une structure connue.
> Nc3 | Il se développe.
? Qc7/Nc6 | Contrôle e5 et d4. | La dame, une case. | Bon à savoir : tu es un peu moins bien, pas plus que dans une Kan normale.
> d4 cxd4 Nxd4 | La position de la Kan avec c4.
? Nf6 | Presse e4. | Le cavalier roi. | ...Fb4 arrive. Tes plans : ...Fb4, ou le hérisson avec ...d6 et ...b6.
@ e4 c5 Nf3 a6 c3 | L'autre bon coup : il prépare d4 avec un pion pour reprendre.
? d5/e6/Nf6 | Frappe comme dans l'Alapin. | Deux cases. | Ta dame ne sera pas chassée par Cc3 : la case est occupée.
> exd5 | Il prend.
? Qxd5 | Reprends. | La dame. | ...a6 empêche en plus Fb5 : ici, il sert à quelque chose.
> d4 | Il occupe le centre.
? Nf6 | Développe. | Le cavalier roi. | Puis ...e6, ...Cc6, ...Fe7. Une Alapin ordinaire, avec un léger retard.
q Que vaut l'O'Kelly contre un joueur averti ? | Après 3.c4 ou 3.c3, le coup ...a6 est utile mais lent. Les blancs ont un petit avantage, sans plus.
+ Jouable, avec un léger désavantage
- C'est perdu par force
- C'est la meilleure sicilienne

# sicilian-surprises-nimzo | La Nimzowitsch : 2...Cf6 | Une Alekhine à la sauce sicilienne.
> e4 c5 Nf3 | Deuxième bouteille : on attaque e4 avant de défendre quoi que ce soit.
? Nf6 | Provoque e5. | Le cavalier roi, tout de suite. | La variante Nimzowitsch. Elle invite les pions blancs à s'avancer.
> e5 | Le test.
? Nd5 | Saute au centre. | La seule bonne case. | Comme dans l'Alekhine, avec ...c5 en prime.
> d4 | Il ouvre.
? cxd4 | Échange. | Prends. | Le pion e5 perd un soutien possible.
> Qxd4 | Il reprend avec la dame.
? e6 | Garde le cavalier d5. | Un petit pion. | Solide. ...Cc6 va attaquer la dame et le pion e5.
> c4 | Il chasse.
? Nc6 | Contre-attaque avant de reculer. | L'autre cavalier : la dame est visée. | Un temps gagné : elle doit bouger d'abord.
> Qe4 | Elle garde c4 et attaque d5.
? f5/Nde7/Bb4+ | Chasse-la encore. | Le pion f, deux cases. | S'il prend en passant, ...Cxf6 développe avec une nouvelle attaque sur la dame.

# sicilian-surprises-nimzo-main | Nimzowitsch : la ligne critique 4.Cc3 | Le gambit ...Db6 et son vrai prix.
@ e4 c5 Nf3 Nf6 e5 Nd5 Nc3 | La réponse la plus sérieuse. Rare chez les amateurs, mais à connaître.
? e6 | Soutiens d5. | Un petit pion. | ...Cxc3 dxc3 ouvrirait sa colonne d et son fou c1.
> Nxd5 | Il échange.
? exd5 | Reprends. | Le pion e6. | Pions doublés, mais colonne e ouverte et fou c8 presque libre.
> d4 | Il attaque c5.
? Nc6/d6 | Développe en comptant sur l'activité. | Le cavalier dame. | Tu offres d5 contre une avance de développement.
> dxc5 | Il prend.
? Bxc5 | Reprends. | Le fou. | f2 est dans le viseur.
> Qxd5 | Il croque le pion.
? Qb6/d6 | Attaque f2 et b2. | La dame se met derrière le fou. | Il a un pion, tu as le jeu. Le moteur préfère les blancs d'un demi-pion.
> Bc4 | Il attaque f7 à son tour.
? Bxf2+ | Prends avec échec. | Le fou. | Son roi ne pourra plus roquer.
> Ke2 | Il avance.
? O-O | Mets ton roi à l'abri. | Petit roque. | Égalité de pions, roi blanc au milieu. Plan : ...Fc5, ...d6 ou ...Cd4+ pour ouvrir.
q Que vaut 2...Cf6 contre une réponse parfaite ? | La ligne 4.Cc3 et 6.d4 donne un avantage blanc modéré, mais il faut la connaître par cœur. Peu de joueurs en sont là.
+ Un peu moins qu'une égalité, dans une position très vive
- Un avantage noir
- Une pièce de moins

# sicilian-surprises-nimzo-autrement | Nimzowitsch : ce que l'on te jouera | 3.Cc3, 4.c4, 4.Fc4.
@ e4 c5 Nf3 Nf6 Nc3 | Presque un joueur sur deux défend simplement e4.
? d5/d6/Nc6/e6 | Prends le centre d'un coup. | Le pion d, deux cases. | Ou bien ...d6, et tu rejoins une sicilienne normale.
> exd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Le centre est ouvert, tu n'as aucun retard.
> Nxd5 | Il échange.
? Qxd5 | Reprends. | La dame est bien au centre. | Pas de Cc3 pour la chasser : ce cavalier vient de partir.
> d4 | Il ouvre.
? cxd4/Nc6/Bg4 | Simplifie. | Prends en d4. | Position égale et simple. Ensuite ...Cc6 et ...e5 ou ...Fg4.
@ e4 c5 Nf3 Nf6 e5 Nd5 c4 | La chasse, très courante.
? Nc7/Nb4 | Recule vers d5. | Pas en b6 : vers c7. | De c7, il ira en e6 et contrôlera d4.
> d4 | Il s'étend.
? cxd4 | Échange. | Prends. | Et attire sa dame.
> Qxd4 | Elle vient.
? Nc6 | Attaque-la. | Le cavalier dame. | Un temps gagné. Puis ...g6, ...Fg7 : e5 sera la cible.
@ e4 c5 Nf3 Nf6 e5 Nd5 Bc4 | Il attaque ton cavalier.
? Nb6/e6 | Attaque le fou en retour. | Le cavalier recule d'un pas. | Et ...d5 suivra avec un nouveau gain de temps.
> Bxf7+ | Le sacrifice pour faire peur.
? Kxf7 | Prends. Rien ne suit. | Le roi. | Il espérait e6+ ou Cg5+. Compte : une pièce entière contre un pion.

# sicilian-surprises-pin | Le clouage : 5...Fb4 | La variante du clouage, et ses menaces immédiates.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 | Troisième bouteille, la plus corsée. À servir en partie rapide.
? Bb4/Nc6/d6 | Cloue et attaque e4. | Le fou f8 sort. | Menace : ...Cxe4. Beaucoup d'adversaires réagissent mal.
> Bd3 | La réponse la plus fréquente : il défend e4.
? d6/e5/Nc6/Bxc3+ | Prépare ...e5. | Un petit pion. | Le fou d3 ne garde plus d4 : la dame blanche est coupée de son cavalier.
> O-O | Il roque.
? O-O/Bxc3 | Roque aussi. | Petit roque. | Puis ...Fxc3 et ...e5 : ses pions c seront faibles pour toujours.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 f3 | Il soutient e4 et affaiblit sa diagonale g1-a7.
? O-O/Nc6/e5/d5 | Roque et prépare ...d5. | Petit roque. | f3 a coûté un temps. ...d5 va ouvrir le centre sur son roi.
> Bd3 | Il se développe.
? d5/Nc6 | Ouvre. | Deux cases. | Son roi est au centre, le tien est à l'abri : c'est le bon moment.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 Bg5 | Clouage contre clouage.
? h6 | Demande au fou. | Un petit pion. | S'il recule en h4, ...g5 et ...Cxe4 gagnent un pion.
> Bd2 | Il se contente de casser ton clouage.
? Bxc3/e5/O-O | Prends le défenseur. | Échange en c3. | Si Fxc3, alors ...Cxe4. Il a perdu deux temps avec ce fou.

# sicilian-surprises-pin-e5 | Le clouage face à 6.e5 ! | La réfutation presque parfaite : savoir survivre.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5 | Le seul coup vraiment dangereux. Soyons honnêtes : ici, les blancs sont mieux.
* worried
? Nd5 | Attaque c3 encore. | Au centre. | c3 est attaqué deux fois. Il doit choisir entre Fd2 et Dg4.
> Qg4 | Il laisse c3 et vise g7.
? Kf8 | Défends g7 sans affaiblir f6 ni h6. | Le roi fait un pas de côté. | Laid mais nécessaire. ...O-O ? perd la qualité sur Fh6, ...g6 perce les cases noires.
! O-O | Fh6 ! g6, et la tour f8 est perdue contre le fou.
> Bd2 | Il défend c3.
? h5/Nc6/d6 | Chasse la dame et donne de l'air. | Le pion h, deux cases. | La tour h8 joue sans bouger. Puis ...Cc6 contre e5 et d4.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5 Nd5 Bd2 | L'autre bon coup, plus calme.
? Nxc3/Bxc3 | Abîme ses pions. | Échange en c3. | Il aura des pions doublés, tu auras une cible.
> bxc3 | Il reprend.
? Bf8/Be7 | Ramène le fou garder g7. | Retour à la maison. | Curieux, mais logique : Dg4 est paré. Puis ...d6 attaque e5.
q Quand choisir la variante du clouage ? | 6.e5 donne un avantage blanc d'environ un pion en jeu parfait. Les autres coups te donnent une excellente partie.
+ Contre un joueur qui ne connaît pas 6.e5
- Contre un joueur très préparé
- Quand la nulle suffit
`,
);

export const MORE_BLACK_SICILIAN = [accelerated, sveshnikov, kalashnikov, taimanovKan, surprises];
