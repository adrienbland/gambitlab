/** Openings for White after 1.e4. Format: see build.ts. */
import type { Course, Lesson } from "../types";
import { opening } from "./build";

export const italianCourse = (before: Lesson[]): Course =>
  opening(
    {
      id: "italian",
      title: "L'italienne",
      description: "1.e4 e5 2.Cf3 Cc6 3.Fc4. La plus naturelle : jeu calme avec d3, gambit Evans, deux cavaliers et attaque sur f7.",
      level: "beginner",
      side: "white",
      group: "white-e4",
      moves: "e4 e5 Nf3 Nc6 Bc4",
      before,
    },
    `
# italian-pianissimo | Le jeu lent avec d3 | 4.c3 Cf6 5.d3 : construire avant d'attaquer.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 | La version la plus jouée aujourd'hui. Pas d'attaque tout de suite : on bâtit, puis on frappe.
? d3 | Défends e4 avec un petit pion. | Le pion d2 avance d'une case. | Solide. Le centre tient, et d4 viendra plus tard, au bon moment.
> d6 O-O O-O | Les deux camps se développent et roquent.
? Re1 | Place ta tour derrière le pion e4. | La tour f1 glisse d'une case. | La tour soutient e4 et libère f1 pour un cavalier.
> a6 Bb3 Ba7 h3 | Fb3 se met à l'abri d'un ...Ca5, et h3 empêche ...Fg4 de clouer ton cavalier.
> h6 Nbd2 Re8 Nf1 | La grande manœuvre : le cavalier va de b1 à g3, en passant par d2 et f1.
* g:f1g3 g:g3f5
q Où va le cavalier parti de b1 dans ce système ? | Cbd2, Cf1, Cg3 : de là il vise f5, la meilleure case d'attaque contre le roque.
+ En g3, puis f5
- En a3, puis c2
- Il reste en b1

# italian-giuoco | L'attaque au centre avec d4 | 5.d4 tout de suite : le jeu ouvert des anciens.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 | Autre recette avec les mêmes ingrédients : on ouvre le centre immédiatement.
? d4 | Frappe au centre. | Le pion d2 avance de deux cases et attaque le fou. | Le fou c5 et le pion e5 sont touchés ensemble.
> exd4 | Les noirs prennent, sinon leur fou doit reculer.
? cxd4 | Reprends. | Le pion c3 reprend en d4. | Deux pions côte à côte au centre : le rêve de tout joueur de 1.e4.
> Bb4+ | Le bon coup noir : un échec qui gagne du temps contre ton centre.
? Bd2/Nc3 | Pare l'échec en développant. | Une pièce se place entre le fou et ton roi. | Fd2 est sage. Cc3 est plus sauvage et donne un pion pour l'attaque.
> Bxd2+ Nbxd2 d5 exd5 Nxd5 | Les noirs cassent le centre. Il te reste un pion isolé en d4, et des pièces actives.
? Qb3 | Attaque deux fois le cavalier d5. | Ta dame rejoint la diagonale de ton fou c4. | La dame et le fou visent d5, puis f7. Les blancs ont l'initiative.
* g:b3d5 g:c4d5
> Nce7 O-O O-O | Leur cavalier d5 est soutenu et bien planté : il bloque ton pion isolé. Maintenant, un vrai plan.
? Rfe1/Ne4/Rad1 | Amène une pièce de plus vers le centre. | La colonne e est ouverte : elle attend une tour. | Tour en e1, cavalier en e4 ou e5 : toutes tes pièces regardent leur roi.
q Avec ce pion isolé en d4, que faut-il éviter ? | Le pion d4 te donne les cases e5 et c5 et de l'activité. Dames et pièces parties, il ne reste que sa faiblesse.
+ Échanger toutes les pièces
- Placer un cavalier en e5 | Au contraire, c'est la meilleure case de la position.
- Mettre une tour en e1 | Au contraire, la colonne e est à toi.

# italian-evans | Le gambit Evans | 4.b4 : un pion contre du temps.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 | Un vieux millésime, joué depuis deux siècles : on offre un pion pour prendre le centre avec un temps d'avance.
? b4 | Offre le pion b. | Un pion de l'aile dame attaque le fou c5. | Le gambit Evans ! Si le fou prend, c3 le chassera.
> Bxb4 | Les noirs acceptent.
? c3 | Chasse le fou en préparant d4. | Le pion c2 avance d'une case. | Le fou doit encore bouger : voilà ton temps gagné.
> Ba5 | La retraite principale : le fou reste sur la diagonale e1-a5.
? d4 | Prends le centre. | Le pion d avance de deux cases. | Tu as un pion de moins, mais le centre et deux pièces prêtes à bondir.
> exd4 | Les noirs prennent un deuxième pion.
? O-O | Ne reprends pas tout de suite : mets ton roi à l'abri. | Petit roque. | Les lignes vont s'ouvrir et ton roi, lui, est déjà couché. Db3 et e5 arrivent.
q Que reçoivent les blancs contre leur pion ? | Dans un gambit, on paie en matériel et on reçoit du temps. Il faut l'utiliser vite, avant qu'il s'évapore.
+ Du temps et un grand centre
- Une finale gagnante
- Une meilleure structure de pions

# italian-fried-liver | L'attaque du foie frit | 3...Cf6 4.Cg5 : tout sur f7.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 | Les noirs jouent la défense des deux cavaliers. f7 n'a que son roi pour la garder.
? Ng5 | Attaque f7 une deuxième fois. | Ton cavalier f3 saute vers le roque adverse. | Deux attaquants sur f7, un seul défenseur.
* r:g5f7 r:c4f7
> d5 exd5 | La seule bonne défense : couper la diagonale du fou.
> Nxd5 | L'erreur la plus fréquente ! Reprendre du cavalier a l'air naturel...
* r:g5f7 surprised
? Nxf7 | Fais sortir le roi. | Sacrifie ton cavalier sur f7. | Le foie frit ! Le cavalier attaque dame et tour : le roi doit le prendre.
> Kxf7 | Le roi est dehors, au troisième étage sans escalier.
? Qf3+ | Donne échec en attaquant encore le cavalier d5. | La dame vient sur la colonne f. | Échec, et d5 est attaqué deux fois. Le roi doit monter en e6 pour le garder.
> Ke6 | Un roi au centre dès le huitième coup. Il défend d5, à contrecœur.
? Nc3 | Ajoute un attaquant sur d5. | Sors ton dernier cavalier vers le centre. | Trois attaquants sur d5. Tu as une pièce de moins et une attaque énorme.
> Nb4 | La défense la plus tenace : le cavalier garde d5 et vise c2.
? O-O/Bb3 | Ne défends pas c2 : ton roi d'abord, l'attaque ensuite. | Petit roque. | Si ...Cxc2, Fxd5+ arrive avec une attaque décisive. Ton plan : d4, puis Te1 contre ce roi.
q Tu as sacrifié un cavalier. Comment conduire l'attaque ? | Leur roi en e6 ne craint que les lignes ouvertes. d4 et Te1 les ouvrent, un échange de dames le sauverait.
+ Ouvrir le centre avec d4 et Te1
- Échanger les dames au plus vite | Sans dames, il te manque simplement une pièce.
- Reprendre un pion sur l'aile dame | Chaque coup lent laisse le roi rentrer chez lui.

# italian-two-knights | Si les noirs connaissent : 5...Ca5 | La vraie ligne principale après 4.Cg5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 | Les bons joueurs ne reprennent pas en d5. Ils attaquent ton fou : ...Ca5.
? Bb5+ | Ne perds pas ton fou : donne échec. | Le fou quitte c4 avec échec. | L'échec gagne un temps précieux.
> c6 dxc6 bxc6 | Tu as un pion de plus, les noirs ont l'avance de développement.
? Be2/Bd3/Qf3 | Ton fou est attaqué. Range-le bien. | Une case calme, sur la diagonale f1-a6. | Fe2 et Fd3 sont les deux recettes solides ; Df3 est la plus piquante.
> h6 | Ton cavalier est chassé à son tour.
? Nf3 | Ramène-le. | Il retourne d'où il vient. | Les noirs vont jouer ...e4 et avancer. Toi, tu gardes le pion.
> e4 Ne5 | Le cavalier s'installe au centre. Le plan : d4, roque, et digérer tranquillement ton pion de plus.
q Pourquoi les noirs ont-ils donné un pion ? | Les noirs développent vite et chassent tes pièces. À toi de te mettre à l'abri sans rendre le pion trop tôt.
+ Pour l'initiative et le développement
- C'était une étourderie
- Pour attaquer ton roi en h1

# italian-shilling | Le piège 3...Cd4 | Un cadeau empoisonné, très joué en ligne.
@ e4 e5 Nf3 Nc6 Bc4 Nd4 | Le cavalier bondit et laisse e5 sans défense. Un pion gratuit ? Méfie-toi de la bouteille sans étiquette.
* r:e5 worried
q Que se passe-t-il après 4.Cxe5 ? | 4...Dg5 attaque le cavalier e5 et le pion g2. Après 5.Cxf7 Dxg2 6.Tf1 Dxe4+ 7.Fe2 Cf3, c'est mat !
+ 4...Dg5 et les blancs s'effondrent
- Les blancs gagnent un pion proprement
- Rien de spécial
? Nxd4/O-O | Joue un coup sain à la place. | Échange ce cavalier, ou mets ton roi à l'abri. | Très bien. Les noirs ont joué trois fois la même pièce, tu es mieux.
! Nxe5 | C'est le piège : ...Dg5 attaque e5 et g2 à la fois.
> exd4 | Leur pion est doublé en d4 et rien n'est sorti.
? O-O/d3 | Continue simplement ton développement. | Le roi à l'abri, ou un pion au centre. | Tu as une pièce et un roque d'avance. Le piège s'est refermé sur eux.

# italian-middlegame | Le milieu de partie de l'italienne | Que faire quand tout le monde a roqué.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Re8 Nf1 | Le dispositif est en place. Deux plans mûrissent : Cg3-f5 vers le roi, et d4 au centre.
* g:f1g3 g:d3d4
> Be6 | Les noirs proposent l'échange de ton beau fou.
? Bc2/Ng3/Be3/Bxe6 | Tu peux garder ton fou. Où le ranger ? | Une case derrière e4, sur la diagonale de h7. | Fc2 : il soutient d4 et attend, comme une bouteille couchée. Accepter l'échange est jouable aussi.
> Ne7 | Le cavalier part vers g6. Il ne surveille plus d4.
? d4 | Le moment est venu ! | Le pion d3 avance enfin. | d4 : ton centre prend la place, et ton fou c2 retrouve la vue sur h7.
> Ng6 | Ils se regroupent près de leur roi.
? Ng3/Be3/a4 | Termine le voyage du cavalier. | De f1, il a une case qui regarde f5 et h5. | Le cavalier vise f5. Le fou c1 viendra en e3, la dame en d2.
q Quel est le bon moment pour pousser d4 ? | On garde d4 en réserve jusqu'à ce que nos pièces soient prêtes, ou que le cavalier c6 s'en aille.
+ Quand le cavalier c6 est parti ou que tes pièces sont prêtes
- Dès le cinquième coup, toujours
- Jamais : d3 est définitif
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Re8 Nf1 d5 | Autre réaction : ils frappent au centre avant toi.
? exd5 | Ouvre la colonne e, où ta tour attend déjà. | Prends en d5. | Leur pion e5 devient une cible : ta tour et ton cavalier le regardent.
> Nxd5 | e5 n'est plus gardé que par des pièces.
? Ng3/d4/Bd2 | Développe, la pression restera. | Le cavalier f1 a rendez-vous. | Le plan : Fd2, De2, et presser e5 jusqu'à ce qu'il craque.

# italian-two-knights-d3 | Deux cavaliers, version calme : 4.d3 | Pour ceux que 4.Cg5 n'amuse pas.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 | Les noirs attaquent e4. Tu n'es pas obligé de te jeter sur f7.
? d3 | Garde e4 d'un petit coup. | Le pion d avance d'une case. | On retrouve la vie tranquille de l'italienne, sans rien apprendre par cœur.
! Nc3 | Possible, mais ...Cxe4 ! puis ...d5 fait une fourchette : les noirs égalisent facilement.
> Be7 | Le fou modeste. Il évite les clouages.
? O-O | Ton roi d'abord. | Petit roque. | Ensuite Te1 et a4 : tu gagnes de la place à l'aile dame.
> O-O Re1 d6 | Tout est solide des deux côtés.
? a4/c3/h3 | Prends de l'espace, et une case de retraite pour ton fou. | Le pion a. | a4 empêche ...b5, et Fa2 sera possible si ...Ca5 attaque ton fou.
> Na5 | Le cavalier chasse ton fou.
? Ba2 | Garde-le : c'est ta meilleure pièce. | La case que le pion a vient de libérer. | Le fou reste sur sa diagonale. Leur cavalier, lui, est au bord : il devra revenir.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d3 d5 | Et s'ils frappent tout de suite ? Beaucoup le font, sans voir que e5 devient fragile.
? exd5 | Prends. | Le pion e4 capture. | Le centre s'ouvre alors que tu vas roquer le premier.
> Nxd5 | Le cavalier c6 est seul à défendre e5.
? O-O | Prépare Te1. | Petit roque. | Te1 va attaquer e5 et regarder leur roi en même temps.
> Bg4 | Ils clouent ton cavalier pour protéger e5.
? h3/Re1 | Demande au fou ce qu'il veut. | Un petit pion à l'aile roi. | S'il recule en h5, Te1 et e5 souffre. S'il prend en f3, ta dame arrive avec le sourire.
q Pourquoi ...d5 est-il risqué pour eux ici ? | Ouvrir le centre profite à celui qui roque le premier. Leur roi est encore en e8, face à ta tour.
+ La colonne e s'ouvre contre leur roi et e5 est faible
- Ils perdent une pièce tout de suite
- Leur dame est enfermée

# italian-autrement | S'il joue autre chose au 2e ou 3e coup | 2...f6, 2...Df6, 3...h6, 3...d6, 3...Fe7.
@ e4 e5 Nf3 Nc6 Bc4 h6 | Un joueur sur cinq joue ...h6 : il a peur de Cg5. Mais ce coup ne développe rien.
* y:h6
? d4 | Il a perdu un temps. Que fait-on quand on est en avance ? | On ouvre le centre. | d4 ! Une avance de développement se boit vite, avant qu'elle ne s'évente.
! Nc3 | Correct, mais trop gentil : laisse-lui le temps, et son coup lent ne coûte plus rien.
> exd4 | Presque tout le monde prend.
? Nxd4/O-O | Reprends au centre. | Le cavalier f3. | Tu as deux pièces dehors et un pion en e4. Eux, un cavalier et un pion en h6.
> Nxd4 | Le réflexe le plus courant : échanger.
? Qxd4 | Reprends. | La dame. | Ta dame est superbe ici : plus de cavalier c6 pour la chasser. Elle vise g7.
> d6 | Ils ouvrent leur fou.
? Nc3/O-O | Développe. | Le dernier cavalier. | Le plan : Ff4, grand roque, puis e5. Leur roi n'aura pas le temps de se cacher.
@ e4 e5 Nf3 Nc6 Bc4 h6 d4 d6 | S'ils préfèrent défendre e5...
? dxe5/Nc3/Be3 | Ouvre la colonne d, leur roi est au centre. | Prends en e5. | Simple et fort : regarde ce qui arrive s'ils reprennent sans réfléchir.
> dxe5 | La reprise la plus fréquente, et une erreur.
? Qxd8+ | Échange les dames. | La colonne d est ouverte. | Le roi ou le cavalier doit reprendre. Si c'est le roi, f7 n'a plus de gardien.
> Kxd8 | f7 est tout nu.
? Bxf7 | Sers-toi. | Le fou c4. | Un pion net, et leur roi ne roquera plus. Fais attention à ramener ton fou à temps.
@ e4 e5 Nf3 Nc6 Bc4 d6 | Un coup solide et passif : leur fou f8 est enfermé.
? d4/Nc3/O-O/c3 | La même recette. | Le centre. | d4 : contre un jeu passif, on prend toute la place.
> Bg4 | Ils clouent ton cavalier pour gagner du temps.
? h3 | Demande des comptes à ce fou. | Un petit pion. | S'il prend en f3, ta dame reprend et regarde f7 avec ton fou. S'il recule, d5 chasse le cavalier.
! dxe5 | Joué une fois sur deux, mais ...Cxe5 ou ...Fxf3 rend la vie facile aux noirs. Garde la tension.
@ e4 e5 Nf3 Nc6 Bc4 Be7 | La défense hongroise. Solide, un peu triste.
? d4/O-O/d3/Nc3 | Prends l'espace offert. | Le pion d avance de deux cases. | Le fou e7 ne presse rien : d4 arrive gratuitement.
> exd4 Nxd4 Nf6 | Ils attaquent e4.
? Nc3/O-O | Défends en développant. | Le cavalier dame. | Roque, f4, Fe3 : tu as plus de place partout. Évite seulement les échanges, ils soulageraient leur camp.

# italian-autrement-2 | S'il joue autre chose après 4.c3 | 4...d6, 4...h6, ...Fb6 et 7...Cxe4.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 | Une fois sur quatre : ils soutiennent e5 au lieu d'attaquer e4.
? d4 | Rien n'attaque e4. Profites-en ! | Le plan de c3, sans attendre. | d4 gagne un temps sur le fou, et ton pion e4 ne craint rien.
! d3 | Jouable, mais tu refuses un cadeau : sans ...Cf6, d4 est gratuit.
> exd4 cxd4 | Le grand centre, obtenu sans rien donner.
> Bb4+ | L'échec que tout le monde a envie de donner.
? Nc3 | Pare en développant. | Le cavalier b1. | Le fou n'a rien gagné : s'il prend en c3, ton pion b2 renforce encore le centre.
> Nf6 | Ils visent e4.
? O-O | Ne défends pas e4 : roque. | Petit roque. | Sur ...Fxc3 bxc3 Cxe4, Te1 cloue le cavalier et d5 arrive : l'attaque vaut bien plus qu'un pion.
q Avec les pions d4 et e4 côte à côte, quel est ton plan ? | Un grand centre sert à chasser les pièces : d5 contre le cavalier c6, ou e5 contre le cavalier f6.
+ Avancer d5 ou e5 au bon moment pour chasser leurs pièces
- Échanger ces deux pions au plus vite
- Les laisser là toute la partie
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 h6 | Encore ce petit pion h. Encore un temps perdu.
? d4/b4/O-O | Punis de la même façon. | Le pion d. | d4, et tu as la même position que dans les livres avec un coup d'avance.
> exd4 cxd4 Bb6 | Ils gardent leur fou.
? O-O/Nc3/d5/h3 | Mets-toi à l'abri avant d'avancer. | Petit roque. | Puis Cc3, h3 pour éviter le clouage, et e5 ou d5 quand tes pièces sont prêtes.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 | Dans la ligne avec d4, ils oublient parfois l'échec en b4. Grosse erreur.
* surprised
? d5 | Un pion peut attaquer une pièce, puis l'autre. | Avance le pion d. | Le cavalier c6 doit partir... et e5 frappera l'autre juste après.
> Ne7 | Il se cache.
? e5 | Au suivant ! | Le pion e. | Le cavalier f6 n'a que de mauvaises cases. Ton centre roule comme un tonneau dans la pente.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 | Un joueur sur trois prend ce pion. Ton fou d2 est attaqué deux fois : garde ton calme.
* worried
? Bxb4 | Retire du jeu le fou qui donnait échec. | Prends en b4. | Leur cavalier doit reprendre, et il laisse f7 et b4 sur la même fourchette.
> Nxb4 | Voilà la petite combinaison.
? Bxf7+ Kxf7 Qb3+ | Récupère tout, avec échec. | Un échec sur f7, puis la dame qui touche deux cibles. | Échec au roi et cavalier b4 attaqué : tu reprends ta pièce. Jeu égal, roi noir déplacé.
> d5 | Ils coupent l'échec et protègent leur cavalier e4.
? Ne5+/Qxb4 | Reprends, ou glisse un échec d'abord. | Le cavalier f3 peut sauter au centre. | Après l'échec, Dxb4. Le matériel est égal : roque vite et joue contre leur roi, avec f3 et Cc3.

# italian-autrement-3 | S'il joue autre chose après 4.Cg5 | 4...Fc5, 5...Cd4, 5...b5, et le roi qui rentre chez lui.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 | Ils ignorent ta menace ! C'est l'attaque Traxler : si Cxf7, ...Fxf2+ met le feu.
* r:c5f2 worried
? Bxf7+/Nxf7 | Prends f7 avec la pièce la plus sûre. | Avec échec : leur roi perd le roque. | Fxf7+ gagne un pion sans entrer dans la folie de 5.Cxf7 Fxf2+, à éviter sans préparation.
> Ke7 | Le roi monte et attend ta réponse.
? Bb3/Bc4/Bd5 | Ton fou est en danger : ...h6 enfermerait tes pièces. | Recule-le sur sa diagonale. | Un pion de plus, et leur roi au centre. Ramène ensuite ton cavalier en f3 et roque.
> Rf8 | Ils attaquent par la colonne f.
? O-O/d3/c3/Nc3 | Consolide. | Le roi, ou un petit pion au centre. | Rien ne presse. d3, Fe3 pour échanger leur bon fou : ton pion de plus parlera.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 | La variante Fritz : le cavalier saute en d4 plutôt qu'en a5.
? c3/d6 | Chasse l'intrus. | Un petit pion. | Le cavalier doit se décider, et ton pion d5 tient toujours.
> Nf5 | Il recule.
? O-O/Qe2 | Mets ton roi à l'abri avant ...h6. | Petit roque. | Tu as un pion de plus. Quand ...h6 viendra, ton cavalier rentrera en f3 et frappera e5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 | La variante Ulvestad : ils attaquent ton fou d'un pion.
? Bf1 | Un recul étonnant. Laquelle de ces cases ne craint rien ? | Tout au fond, d'où il est parti. | Fou en f1 ! Il garde g2, et b5 reste attaqué. Le meilleur coup, trouvé par peu de joueurs.
! Bxb5 | ...Dxd5 attaque ton fou, ton cavalier et g2 à la fois.
> Nxd5 | Ils reprennent.
? Bxb5 | Maintenant tu peux. | Le pion b5 est à toi. | Un pion de plus et un cavalier c6 cloué. Le détour par f1 en valait la peine.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 | Dans le foie frit, un roi sur trois rentre en e8. Alors le cavalier d5 n'est plus défendu.
? Bxd5 | Reprends ta pièce. | Le fou c4. | Matériel rendu, un pion de plus, et Df7 est mat si les noirs dorment.
> Nd4 | L'erreur la plus fréquente : ils attaquent ta dame.
? Qf7# | Regarde leur roi, pas ta dame. | La dame, soutenue par le fou d5. | Échec et mat. Avant de fuir une menace, cherche toujours la tienne.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 | Et s'ils couvrent avec la dame ?
? Bxd5+ | Encore un échec qui rapporte. | Le fou prend au centre. | Tu as récupéré la pièce avec un pion de plus, et leur roi n'a plus de maison.
> Be6 | Ils s'interposent.
? Bxc6 | Simplifie en gagnant encore. | Prends le cavalier c6. | Après ...bxc6, Dxc6 : deux pions de plus. Dans une position gagnée, on simplifie.
`,
  );

const spanish = opening(
  {
    id: "ruy-lopez",
    title: "L'espagnole",
    description: "1.e4 e5 2.Cf3 Cc6 3.Fb5. La reine des ouvertures ouvertes : pression lente, plans profonds, toutes les défenses noires.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nf3 Nc6 Bb5",
  },
  `
# ruy-idea | L'idée de l'espagnole | Le fou b5 presse le défenseur de e5.
> e4 e5 Nf3 Nc6 | Le début classique. Le cavalier c6 défend e5.
? Bb5 | Attaque le défenseur de e5. | Le fou f1 va jusqu'en b5. | L'espagnole. On ne menace encore rien, mais la pression restera longtemps.
> a6 | La réponse la plus jouée : les noirs demandent au fou ce qu'il veut.
? Ba4 | Garde la tension. | Recule d'une case sur la même diagonale. | Le fou surveille toujours c6.
! Bxc6 | C'est la variante d'échange. Bonne aussi : elle a sa propre leçon.
q Après 3...a6, gagne-t-on le pion e5 par 4.Fxc6 dxc6 5.Cxe5 ? | 5...Dd4 attaque le cavalier e5 et le pion e4 en même temps : le pion revient aux noirs.
+ Non, à cause de 5...Dd4
- Oui, il est gratuit
- Oui, mais on perd la dame

# ruy-closed | L'espagnole fermée | La grande ligne : c3, h3, d4 et le voyage du cavalier.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 | La route des champions du monde. Chaque coup prépare d4.
? O-O | Laisse e4 en l'air et roque. | Petit roque. | Si ...Cxe4, la colonne e s'ouvrira contre leur roi.
> Be7 | Les noirs ferment la colonne e. Cette fois e4 est vraiment menacé.
? Re1 | Défends e4 avec la tour. | La tour se place sur la colonne e. | Maintenant tu menaces Fxc6 suivi de Cxe5.
> b5 Bb3 d6 | Le fou est chassé, mais sa nouvelle diagonale vise f7.
? c3 | Prépare d4 et offre une retraite au fou. | Un petit pion soutient d4 et libère c2. | Deux services en un coup.
> O-O | Les noirs roquent.
? h3 | Avant d4, empêche le clouage par ...Fg4. | Un petit coup de pion sur la colonne h. | La position de base, jouée des milliers de fois. d4 est prêt.
q Quel est le trajet du cavalier b1 ? | Comme dans l'italienne : d2, f1, puis g3 ou e3, vers f5 et d5.
+ d2, f1, g3
- a3, c4, a5
- c3, d5, f6

# ruy-chigorin | La suite : la défense Tchigorine | 9...Ca5 : les noirs chassent le fou et jouent c5.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 | Le cavalier attaque ton bon fou.
? Bc2 | Sauve-le : il servira plus tard. | Le fou recule sur la diagonale b1-h7. | Il attend derrière e4. Quand le centre bougera, il visera h7.
> c5 | Les noirs gagnent de la place à l'aile dame.
? d4 | C'est le moment. | Le grand coup de pion préparé depuis le début. | d4 ! Le centre est à toi.
> Qc7 | La dame défend e5.
? Nbd2 | Commence le grand voyage. | Le cavalier b1 sort par d2. | Puis Cf1 et Cg3 ou Ce3. L'attaque se prépare lentement, comme il se doit.
* g:d2f1 g:f1g3
> Nc6 | Le cavalier revient presser d4. Il faut choisir une structure.
? d5 | Gagne de l'espace en chassant ce cavalier. | Le pion d avance encore. | Centre fermé : ton jeu est à l'aile roi (Cf1-g3, Ch2, f4), et a4 grignote b5 de l'autre côté.
q Le centre est fermé par d5. Où joues-tu ? | Un centre fermé libère les ailes. Tes pions pointent vers l'aile roi, a4 occupe les noirs de l'autre côté.
+ À l'aile roi, avec a4 en appoint
- Au centre, en échangeant tout
- Nulle part : c'est nulle

# ruy-exchange | La variante d'échange | 4.Fxc6 : une finale facile à jouer.
@ e4 e5 Nf3 Nc6 Bb5 a6 | Si tu aimes les finales, coupe tout de suite.
? Bxc6 | Échange ton fou contre le cavalier. | Prends en c6. | Tu donnes la paire de fous, les noirs ont des pions doublés.
> dxc6 | Ils reprennent vers l'extérieur pour ouvrir leur fou et leur dame.
? O-O | Pas encore Cxe5 : roque d'abord. | Petit roque. | Avec le roi à l'abri, Cxe5 devient une vraie menace.
! Nxe5 | Trop tôt : ...Dd4 récupère le pion.
> f6 | Les noirs protègent e5.
? d4 | Ouvre le centre. | Le pion d avance de deux cases. | Tu veux échanger les dames et gagner la finale.
> exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 | Dames échangées. Tes quatre pions de l'aile roi en valent quatre ; les leurs, à l'aile dame, sont doublés.
q Pourquoi la finale de pions est-elle bonne pour les blancs ? | Sans pièces, ton pion e deviendrait un pion passé, alors que leurs pions doublés n'en créent pas. Leur défense : la paire de fous.
+ Leur majorité doublée ne crée pas de pion passé
- Ils ont un pion de moins
- Leur roi est en échec

# ruy-berlin | La berlinoise | 3...Cf6 : le mur de Berlin.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 | Le mur : Kramnik l'a rendu célèbre contre Kasparov en 2000. Les noirs attaquent e4 tout de suite.
? O-O/d3 | Développe sans avoir peur pour e4. | Roque, ou soutiens e4 d'un petit pion. | O-O entre dans le mur. d3 l'évite et garde les dames : à toi de choisir.
> Nxe4 | Les noirs prennent. Ils savent qu'ils devront rendre le pion.
? d4 | Ouvre la partie. | Frappe au centre avec le pion d. | Le roi noir est encore au milieu.
> Nd6 Bxc6 dxc6 dxe5 Nf5 | Suite forcée. Tout s'échange.
? Qxd8+ | Échange les dames pour priver les noirs du roque. | La colonne d est ouverte. | Kxd8 : le roi noir ne roquera plus. Une finale longue, avec un petit avantage blanc.
> Kxd8 | La célèbre finale de Berlin. Tu avances tes pions de l'aile roi, eux comptent sur leurs deux fous.

# ruy-anti-berlin | Éviter le mur avec 4.d3 | Garder les dames et jouer une italienne améliorée.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 | Tu n'aimes pas les finales ? On contourne le mur.
? d3 | Protège e4 et garde la tension. | Un petit pion au centre. | Plus de finale : une vraie partie, avec toutes les pièces.
> Bc5 | Le développement le plus actif.
? c3 | Prépare d4. | Le pion c2 avance d'une case. | Le vieux plan c3 et d4, encore lui.
> O-O O-O d6 | Tout le monde est à l'abri.
? h3/Nbd2/Re1 | Un coup utile avant d'attaquer. | Empêche ...Fg4, ou prépare le voyage du cavalier. | Tu connais la suite : Cbd2, Te1, Cf1, Cg3.

# ruy-open | La variante ouverte | 5...Cxe4 : les noirs veulent de l'air.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 | Les noirs prennent e4. Ils ne le garderont pas, mais leurs pièces respirent.
? d4 | Ouvre le centre contre leur roi. | Le pion d avance de deux cases. | Garder deux pions serait dangereux pour eux : la colonne e est ouverte.
> b5 Bb3 d5 | Ils chassent le fou et soutiennent leur cavalier.
? dxe5 | Reprends ton pion. | Le pion d4 prend en e5. | Le matériel est égal, et ton pion e5 gêne l'aile roi noire.
> Be6 | Le fou garde d5.
? c3/Nbd2/Be3/Qe2 | Pense au fou b3 et au cavalier e4. | Offre c2 à ton fou, ou attaque le cavalier e4. | Le plan : Cbd2, Fc2, et déloger le cavalier e4.
> Be7 Nbd2 O-O Bc2 | Tout ton plan tient là : chaque pièce regarde le cavalier e4, qui ne pourra pas rester.
q Quel est ton atout dans l'espagnole ouverte ? | e5 gêne le roque noir et enlève f6 au cavalier. Quand le cavalier e4 part, Dd3 et Fc2 visent h7.
+ Le pion e5, qui prive leur roi du cavalier f6
- Un pion de plus
- La finale de pions

# ruy-marshall | Désamorcer l'attaque Marshall | 8.h3 ou 8.a4 : ne pas entrer dans leur préparation.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O | Ils ont roqué sans jouer ...d6. Après c3, ...d5 lance l'attaque Marshall : un pion contre ton roi.
* worried
? h3/a4/d3 | Évite-la : joue un autre coup utile. | Avance un pion de bord, ou soutiens e4. | Les grands maîtres eux-mêmes préfèrent souvent l'éviter.
! c3 | Jouable, mais ...d5 ! donne aux noirs une attaque très étudiée.
> Bb7 | Ils visent e4.
? d3 | Consolide e4. | Un petit pion au centre. | Le fou b7 mord dans du granit.
> d6 a3 | Ton fou aura la case a2 en cas de ...Ca5. Une position calme et saine.
q Que cherchent les noirs dans l'attaque Marshall ? | Ils donnent le pion e5 et reçoivent des pièces actives, avec ...Fd6, ...Dh4 et ...Fg4 contre ton roque.
+ Une attaque sur ton roi contre un pion
- Une finale de tours
- Gagner la dame

# ruy-noah | L'arche de Noé | Le piège qui enferme le fou b3.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 | Attention : ce pion d4 semble gratuit.
* r:d1d4 worried
q Que se passe-t-il après Dxd4 ? | ...c5 attaque ta dame, puis ...c4 enferme le fou b3 entre ses propres murs. Une pièce perdue.
+ ...c5 puis ...c4 enferment ton fou
- Tu gagnes un pion
- Les noirs perdent leur tour
? c3/Bd5 | Joue plus fin. | Offre un pion, ou sors ton fou de la cage. | Bien. Ton fou respire, et tu as du jeu contre le pion.
! Qxd4 | ...c5, puis ...c4 : ton fou reste dans l'arche.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 | Le plus simple est d'éviter tout cela d'avance.
? c3/O-O/Bxc6+ | Prépare d4 sans risque. | Le petit pion qui soutient d4 et libère c2. | Avec c3, le fou a toujours la case c2. L'arche reste vide.

# ruy-schliemann | Le gambit Schliemann | 3...f5 : une attaque très agressive.
@ e4 e5 Nf3 Nc6 Bb5 f5 | Les noirs attaquent e4 tout de suite et affaiblissent leur roi.
* surprised
? d3/Nc3 | Réponds solidement. | Soutiens ton pion e4. | d3 est simple, Cc3 plus ambitieux. Dans les deux cas, e4 tient.
> fxe4 dxe4 Nf6 | Les noirs ont une colonne f ouverte, toi une position saine.
? O-O | Mets ton roi à l'abri. | Petit roque. | Et si ...Cxe4, tu as Fxc6 puis des échecs désagréables.
> Bc5 | Ils visent f2.
? Bxc6/Nc3/Qd3 | Continue à développer. | Une pièce nouvelle qui surveille e4 ou d5. | Bien. Leur aile roi est percée : le temps travaille pour toi.

# ruy-breyer | Breyer et Zaïtsev : le grand milieu de partie | 9...Cb8 et 9...Fb7 : manœuvrer sans se presser.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 | Il recule jusqu'à la maison ! C'est la Breyer : ce cavalier va en d7, d'où il ne gêne plus rien.
? d4 | Prends ce qu'on te laisse. | Le centre, enfin libre d'accès. | Plus personne n'attaque d4. Les noirs ont misé sur la solidité, toi sur l'espace.
> Nbd7 | Voilà où il voulait aller.
? Nbd2/Bc2/a4 | Lance le voyage habituel. | Le cavalier b1, par d2. | d2, f1, g3 : toujours le même chemin vers f5.
> Bb7 | Ce fou vise e4 : il faut le défendre une fois de plus.
? Bc2 | Renforce e4. | Le fou b3 change de diagonale. | Il protège e4, et regardera h7 le jour où le centre s'ouvrira.
> Re8 Nf1 Bf8 Ng3 | La position rêvée : tout est défendu, et ton cavalier frappe à la porte de f5.
q Que faire quand tes pièces sont idéalement placées ? | Une position fermée se travaille sur deux ailes : a4 crée une faiblesse à gauche, Cf5 menace à droite.
+ Créer un second front avec a4
- Échanger les dames
- Répéter les coups
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Bb7 | La Zaïtsev : ils pressent e4 au plus vite.
? d4 | Le plan ne change pas. | Le pion d avance de deux cases. | Ta tour en e1 garde e4 : tu peux avancer l'esprit tranquille.
> Re8 | Ta tour et la leur se regardent.
? Nbd2/a4 | Soutiens e4 encore une fois. | Le cavalier b1. | e4 est défendu deux fois. Ensuite a4, Fc2 et Cf1, sans hâte : ce vin-là se garde.

# ruy-autrement | S'il joue autre chose au 3e coup | 3...d6, 3...Fc5, 3...Cge7 et 3...Cd4.
@ e4 e5 Nf3 Nc6 Bb5 d6 | Près d'un joueur sur quatre : la défense Steinitz. Solide, mais le cavalier c6 est cloué et le fou f8 enfermé.
? d4/Nc3/O-O/c3 | Profite du clouage. | Le pion d avance de deux cases. | e5 est attaqué, et le cavalier cloué ne le défend plus vraiment.
> exd4 | Ils lâchent le centre.
? Nxd4 | Reprends en attaquant c6. | Le cavalier f3. | Trois de tes pièces regardent c6, et tu as plus d'espace.
> Bd7 | Ils se déclouent.
? Nc3/O-O/Nxc6 | Développe, rien ne presse. | Le cavalier dame. | Plan : roque, f4, et garder l'avantage d'espace. Leur fou e7 n'aura presque rien à regarder.
@ e4 e5 Nf3 Nc6 Bb5 d6 d4 Bg4 | Autre idée : clouer ton cavalier pour tenir e5.
? d5/Nc3/Qd3 | Le cavalier c6 est cloué aussi. Attaque-le ! | Un pion contre une pièce clouée. | d5 : le cavalier ne peut pas partir. Les noirs doivent jouer ...a6 et ...b5 en catastrophe.
> a6 Ba4 b5 | Ils sauvent la pièce en attaquant ton fou.
? dxc6 | Ne recule pas : prends d'abord. | Le pion d5. | Tu prends, ils prennent ton fou en a4, et leurs pions de l'aile dame sont en miettes.
@ e4 e5 Nf3 Nc6 Bb5 Bc5 | La défense Cordel : un fou actif, mais que c3 et d4 viendront taquiner.
? c3/O-O | Le plan de l'italienne marche aussi ici. | Un petit pion prépare d4. | d4 gagnera un temps sur le fou.
> d6 | La réponse la plus fréquente, un peu molle.
? d4 | Exécute le plan. | Le pion d avance de deux cases. | Le fou doit bouger ou le centre s'ouvrir. Tu as gagné un temps dans les deux cas.
> exd4 cxd4 Bb4+ | L'échec habituel.
? Nc3 | Pare en développant. | Le cavalier b1. | Le centre d4-e4 est superbe, et d5 est déjà une menace contre le cavalier cloué.
@ e4 e5 Nf3 Nc6 Bb5 Nge7 | La défense Cozio : ils soutiennent c6 pour éviter les pions doublés. Leur fou f8 attendra.
? O-O/Nc3/c3/d4 | Développe simplement. | Petit roque. | Rien à punir, tout à prendre : tu as du temps.
> a6 Ba4 b5 Bb3 | Ils chassent ton fou jusqu'à une belle diagonale : f7 n'a plus de cavalier f6 pour l'aider.
> Ng6 | Le cavalier libère enfin leur fou.
? a4/d4/c3 | Attaque la chaîne qu'ils viennent d'avancer. | Un pion de bord. | a4 vise b5 : tes pièces dorment encore à l'aile dame, voilà comment réveiller la tour a1.
@ e4 e5 Nf3 Nc6 Bb5 Nd4 | La défense Bird : le cavalier bouge deux fois pour t'échanger une pièce.
? Nxd4 | Accepte : leur structure va se tordre. | Prends en d4. | Leur pion arrive en d4, où il gêne c3, mais il sera longtemps à surveiller.
> exd4 | Leur pion e5 a disparu : tu as le seul pion au centre.
? O-O/Bc4/d3 | Mets-toi à l'abri. | Petit roque. | Ensuite d3, f4 et c3 : ton pion e4 règne, et ton aile roi peut avancer.
> c6 | Ils chassent ton fou.
? Bc4/Ba4 | Range-le sur une diagonale utile. | Celle qui regarde f7. | S'ils jouent ...d5 trop vite, exd5 ouvre la colonne e pour ta tour.

# ruy-autrement-2 | S'il joue vite ...b5 | 4...b5, puis ...Fc5, ...Cxe4, ...d6 ou ...Fb7.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 | Presque un joueur sur trois chasse ton fou tout de suite. Pas une faute, mais un aveu : b5 devient une cible.
? Bb3 | Où va ton fou ? | Vers la diagonale de f7. | Merci pour le voyage : le fou est encore mieux ici, et a4 viendra ouvrir la colonne a.
> Nf6 | Ils attaquent e4.
? O-O/d4 | Laisse e4 et roque, comme d'habitude. | Petit roque. | Si ...Cxe4, Te1 reprend le pion avec les intérêts.
> Nxe4 | Voyons cela.
? Re1/Nc3/d4 | Attaque ce cavalier avec la pièce qui vient d'arriver. | La tour. | Le cavalier doit partir, et e5 tombe. Leur roi, lui, est encore en e8.
> Nc5 | Il attaque ton beau fou.
? Bd5 | Garde-le ! | Une case centrale où il cloue presque. | Il vise f7 et c6. e5 va tomber, et la colonne e devient un boulevard.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Bc5 | Fou actif, mais sans ...Cf6 ni roque : le moment idéal pour c3 et d4.
? c3/a4/O-O | Prépare d4. | Un petit pion. | Toujours le même plan : le fou c5 donnera un temps à ton centre.
> Nf6 | Ils contre-attaquent e4... un coup trop tard.
? d4 | Frappe. | Le pion d avance de deux cases. | Fou et pion e5 attaqués ensemble.
> exd4 | Ils prennent.
? e5 | Ne reprends pas : chasse le cavalier. | Le pion e4. | Le cavalier n'a que de mauvaises cases, souvent g8. Ton fou b3 attend sur f7.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bb7 | Le fou en b7 presse e4, mais il ne garde plus f5.
? d3/Re1/c3/d4 | Consolide e4. | Un petit pion au centre. | Leur fou bute sur e4. Ton cavalier b1 ira en f5 par d2, f1 et g3 : plus personne ne garde cette case.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Na5 | Ils veulent échanger ton fou espagnol. Pendant ce temps, rien n'est développé.
? O-O/Nc3/d4/Nxe5 | Laisse-les faire et développe. | Petit roque, ou le centre. | Après ...Cxb3 axb3, ta tour a1 a une colonne ouverte. Et toi, tu as deux pièces de plus en jeu.
q Pourquoi un ...b5 précoce t'aide-t-il souvent ? | Un pion avancé ne recule pas. a4 l'attaque, et la tour a1 entre en jeu sans avoir bougé.
+ a4 attaque b5 et réveille ta tour a1
- Ton fou menace mat en f7
- Le pion b5 est toujours perdu

# ruy-autrement-3 | S'il joue autre chose après 4.O-O ou l'échange | Berlinoise paresseuse, et le fou offert en g4.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6 | Près d'un quart des joueurs n'osent pas prendre e4 et soutiennent e5.
? d4/Re1/c3 | Ouvre le jeu pendant que c6 est cloué. | Le pion d avance de deux cases. | On retombe dans la Steinitz, avec ton roi déjà à l'abri.
> Bd7 | Ils se déclouent.
? d5/Re1/Nc3/c3/dxe5 | Prends l'espace, ou garde la tension. | Le pion d peut chasser le cavalier. | Après d5, le jeu est fermé : c4, Cc3, puis c5. Leurs pièces manquent de place.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 | Joli coup naturel, qui permet une petite combinaison.
? Nxe5 | Prends, tu récupéreras la pièce. | Le cavalier capture en e5. | Si ...Cxe5, un pion fera une fourchette.
! c3 | Très bon aussi, mais il y a plus incisif : regarde e5.
> Nxe5 | Ils prennent.
? d4 | La fourchette ! | Un pion attaque deux pièces. | Fou et cavalier touchés : tu regagnes la pièce, avec un grand centre.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O a6 | Demander au fou ce qu'il veut... ici, c'est une vraie erreur.
? Bxc6 | Cette fois, l'échange gagne un pion. | Prends le cavalier. | e5 n'est plus défendu.
> dxc6 | Ils reprennent.
? Nxe5 | Sers-toi. | Le cavalier. | Avec ton roi roqué, ...Dd4 ne fait plus peur : Cf3 défend tout.
> Nxe4 | Ils croient reprendre leur pion.
? Re1 | La colonne e ! | Ta tour vise le cavalier, et le roi derrière. | Tout s'écroule : le cavalier part et ton cavalier e5 donne un échec à la découverte dévastateur.
@ e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 | Dans la variante d'échange, le tiers des joueurs clouent ton cavalier.
? h3/d3 | Demande au fou ses intentions. | Un petit pion. | S'il prend en f3, ta dame reprend et tu as une structure parfaite.
> h5 | Il offre son fou ! Si tu prends, la colonne h s'ouvre vers ton roi.
* r:h8h2 worried
? d3 | Refuse le cadeau, calmement. | Un petit pion libère ton fou. | Fe3 et Cbd2 suivront. Tant que ton cavalier f3 est bien gardé, leur attaque ne mène à rien.
! hxg4 | ...hxg4 : le cavalier doit partir, puis ...Dh4 et mat sur la colonne h. Le piège classique.
@ e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bd6 | Le plus joué : le fou garde e5.
? d4 | Toujours le même coup libérateur. | Le pion d. | Le but : échanger e5 et obtenir ta majorité saine à l'aile roi.
> Bg4 | Une mauvaise idée très courante.
? dxe5 | Prends et compte. | Le pion d4. | ...Fxf3 Dxf3 Fxe5 : ta dame vise b7, les pions noirs s'effritent.
@ e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 bxc6 | Un sur six reprend de l'autre pion : e5 est alors sans défense sérieuse.
? d4/Nc3/O-O | Ouvre avant qu'ils ne se regroupent. | Le pion d. | Leur fou c8 reste enfermé derrière d7, et leurs pions c sont doublés sans rien en échange.
> exd4 | Ils échangent.
? Qxd4 | Reprends avec la pièce qui gêne g7. | La dame : aucun cavalier ne la chassera. | Dame au centre, g7 sous pression : leur fou f8 est condamné à garder la maison.
`,
);

const scotch = opening(
  {
    id: "scotch",
    title: "L'écossaise",
    description: "1.e4 e5 2.Cf3 Cc6 3.d4. On ouvre le centre au troisième coup : jeu direct, peu de théorie, idées claires.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nf3 Nc6 d4 exd4 Nxd4",
  },
  `
# scotch-idea | L'idée de l'écossaise | Ouvrir le centre tout de suite.
> e4 e5 Nf3 Nc6 | L'écossaise ne patiente pas : on ouvre la bouteille au troisième coup.
? d4 | Ouvre le centre. | Le pion d avance de deux cases. | Les noirs doivent prendre, sinon e5 tombe.
> exd4 | Ils prennent.
? Nxd4 | Reprends. | Le cavalier f3 prend en d4. | Un cavalier au centre et des lignes ouvertes pour tes deux fous.
q Quel est l'avantage de l'écossaise ? | Ton pion e4 contrôle le centre et les noirs n'ont plus de pion e5. En échange, leurs pièces sortent librement.
+ Plus d'espace et des lignes ouvertes
- Un pion de plus
- Une attaque de mat immédiate

# scotch-classical | Contre 4...Fc5 | Le fou attaque ton cavalier d4.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 | Le coup le plus naturel : il attaque d4.
? Be3/Nxc6/Nb3 | Protège ou échange ton cavalier. | Le fou c1 peut venir à son secours. | Trois bonnes réponses. Fe3 est la plus classique.
> Qf6 | La dame ajoute un attaquant sur d4.
* r:f6d4 r:c5d4
? c3 | Consolide d4. | Un petit pion soutient ton cavalier. | d4 est solide comme une barrique.
> Nge7 | Le cavalier passe par e7, car f6 est occupé par la dame.
? Bc4 | Développe ton dernier fou. | Il vise f7. | Puis tu roques, et f4 pourra suivre.
> O-O O-O | Position équilibrée et vivante. Ton plan : f4, Cd2 et pousser l'aile roi.

# scotch-mieses | Contre 4...Cf6 | La variante Mieses : prendre en c6 puis e5.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 | Les noirs attaquent e4.
? Nxc6/Nc3 | Prends l'initiative. | Échange en c6 pour pouvoir avancer. | Cxc6 est la ligne tranchante. Cc3 mène à une position tranquille des quatre cavaliers.
> bxc6 | Reprise vers le centre.
? e5 | Chasse le cavalier. | Le pion e4 avance. | Le cavalier f6 doit bouger... mais les noirs ont une ressource.
> Qe7 | La dame cloue ton pion e5 à ton roi.
? Qe2 | Défends e5 en gardant la menace. | Ta dame se met devant ton roi. | Le cavalier est de nouveau attaqué.
> Nd5 | Il va au centre.
? c4 | Attaque-le encore. | Le pion c avance de deux cases. | Il ira en b6, ou ...Fa6 clouera ton pion c4. Une bataille de caractère, chère à Kasparov.

# scotch-qh4 | Contre 4...Dh4 | La dame gourmande veut e4.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 | La dame sort tôt pour gagner e4. C'est possible, mais risqué.
* r:h4e4 worried
? Nc3 | Protège e4 en développant. | Sors l'autre cavalier. | Un coup utile, sans paniquer.
> Bb4 | Le fou cloue le cavalier : e4 est encore attaqué.
? Be2 | Laisse prendre, et développe. | Prépare le roque. | Si ...Dxe4, tu gagnes des temps contre la dame.
> Qxe4 | Elle prend.
? Nb5 | Vise c7. | Ton cavalier du centre saute en b5. | La fourchette en c7 menace le roi et la tour. Les noirs devront bouger leur roi.
* g:b5c7
q Pourquoi le pion e4 est-il bien payé ? | Leur dame est exposée et leur roi devra rester au centre. Un pion contre une forte attaque.
+ Le roi noir reste au centre
- Tu gagnes une tour par force
- La dame noire est perdue
> Bxc3+ bxc3 Kd8 | Ils parent la fourchette en condamnant leur roque.
? O-O | Tu as l'attaque et leur roi au milieu. Que manque-t-il ? | Ta tour f1 n'est pas encore en jeu. | Te1 va arriver avec un temps sur la dame. Garde ton cavalier et tes deux fous : ils mordent plus qu'un pion.

# scotch-bb4 | Contre 4...Fb4+ | Un échec qui te donne un temps.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ | Un échec un peu mécanique.
? c3 | Pare en gagnant du temps. | Un pion chasse le fou. | Le fou doit repartir, et ton cavalier d4 est soutenu gratuitement.
> Bc5 | Il va où il aurait pu aller directement.
? Be3 | Soutiens encore d4. | Le fou c1 sort. | Tu as la position de la ligne 4...Fc5, avec c3 déjà joué.
> Bb6 | Il se met à l'abri.
? Bc4/Nf5/Nd2 | Continue de sortir tes pièces. | Le fou f1 cherche une belle diagonale. | Tu as de l'avance. Roque, puis pense à f4.

# scotch-gambit | Le gambit écossais | 4.Fc4 : laisser le pion d4 aux noirs.
@ e4 e5 Nf3 Nc6 d4 exd4 | Au lieu de reprendre, on peut se développer encore plus vite.
? Bc4 | Vise f7 et laisse d4. | Le fou f1 va en c4. | Le gambit écossais. Le pion d4 ne s'envolera pas.
> Nf6 | La meilleure défense.
? e5/O-O | Chasse le cavalier, ou roque. | Avance le pion attaqué. | e5 est la ligne principale.
> d5 | Contre-attaque ! Les noirs touchent ton fou.
? Bb5 | Cloue le cavalier c6. | Ton fou glisse en b5. | Ne prends pas trop vite : ton pion e5 et le clouage gênent les noirs.
> Ne4 | Le cavalier s'installe.
? Nxd4 | Récupère ton pion. | Le cavalier f3 prend. | Matériel égal, pions e5 contre d5, et c6 sous pression.

# scotch-four-knights | L'écossaise des quatre cavaliers | 5.Cc3 : la version calme contre 4...Cf6.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 | Si la Mieses te semble trop vive, il y a une route tranquille.
? Nc3 | Défends e4 en développant. | L'autre cavalier. | Aucun risque, et tout le monde sort.
! f3 | ...Fc5 ! et ton roi ne pourra plus roquer facilement. Un cavalier défend mieux e4 qu'un pion f.
> Bb4 | La meilleure réponse : e4 est de nouveau attaqué.
? Nxc6 | Échange avant de défendre e4. | Prends le cavalier c6. | Sinon ...Cxe4 devenait gênant. Leurs pions c sont doublés.
> bxc6 | Ils reprennent vers le centre.
? Bd3 | Défends e4 avec une pièce qui regarde h7. | Le fou f1. | Le roque suit. Position saine, ouverte, sans piège à craindre.
> d5 | Ils égalisent au centre : c'est normal.
? exd5 | Ouvre la colonne e. | Prends en d5. | Ton fou d3 voit maintenant h7 sans obstacle.
> cxd5 O-O O-O | Un milieu de partie équilibré, avec des idées claires.
? Bg5/Qf3/h3 | Mets la pression sur le défenseur de leur roi. | Le fou c1 peut clouer le cavalier. | Fg5 et Df3 visent f6 et d5. Leur centre c et d est mobile : garde un œil sur ...c5.
q Que faut-il viser dans cette position ? | Les pions c et d noirs n'ont pas de voisins : quand ils avancent, ils laissent des cases ; quand ils restent, on les attaque.
+ Presser d5 et f6, puis jouer Tfe1
- Pousser les pions devant ton roi
- Échanger ton fou d3 au plus vite

# scotch-autrement | S'il échange en d4 | 4...Cxd4 : quatre joueurs sur dix.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 | Le coup amateur numéro un : quatre joueurs sur dix échangent tout de suite. Voilà un cadeau.
? Qxd4 | Reprends. | La dame. | D'habitude une dame au centre se fait chasser par ...Cc6. Mais ce cavalier vient de disparaître !
> d6 | Ils ouvrent leur fou c8.
? Nc3/Bf4/Be3 | Développe : tu prépares le grand roque. | Le cavalier b1. | Tu as la dame, un cavalier, et toutes tes diagonales. Eux n'ont encore rien sorti.
> Nf6 | Ils attaquent e4, déjà gardé.
? Bf4/Bg5 | Le fou prépare e5 et libère c1. | Sur la diagonale de d6. | Grand roque puis e5 : leur centre sautera face à ta tour d1.
* g:f4d6 g:e4e5
> Be7 O-O-O O-O | Roques opposés, et tu as une avance confortable.
? f3/Be2/Bc4/h3 | Consolide e4 avant de lancer les pions. | Un petit pion, comme dans la sicilienne. | Puis g4 et h4. Avec ta dame au centre, l'attaque se joue presque seule.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Qf6 | Ils proposent l'échange des dames.
? e5/Qe3/Qc3/Qc4 | Gagne de l'espace avec un temps. | Un pion peut attaquer leur dame. | Leur dame doit bouger. Si elle va en b6, échange-la : leurs pions a et b seront doublés.
> Qb6 | La plus maligne des cases.
? Qxb6 | Échange. | Prends la dame. | Une finale agréable : leur aile dame est abîmée, ton pion e5 gêne leur roi.
> axb6 | La tour a8 est réveillée, mais les pions sont doublés pour la vie.
? Nc3 | Développe en visant une case faible. | Le cavalier regarde d5 et b5. | Fe3, O-O-O, et Cd5 ou Cb5 : tout tourne autour de c7 et b6.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 c5 | Chasser la dame avec le pion c : un coup sur six, et un trou en d5 et d6.
? Qe5+/Qe3/Qd3 | Donne l'échec qui dérange. | La dame au centre, en face du roi. | Après ...De7, l'échange laisse d6 et d5 à tes cavaliers. Un trou ne se rebouche pas.
> Qe7 Qxe7+ Nxe7 | Le bouclier de pions noirs a un trou en d6 et d5.
? Nc3 | Occupe les cases faibles. | Vers b5 et d5. | Cb5 menace d6 et c7. Le pion d7 restera en retard toute la partie.

# scotch-autrement-2 | S'il joue autre chose au 3e ou 4e coup | 3...d6, 4...Df6, 4...d6, et les échanges en d4.
@ e4 e5 Nf3 Nc6 d4 d6 | Un sur dix refuse de prendre et soutient e5.
? d5/Nc3/Bb5 | Chasse le cavalier et gagne de l'espace. | Le pion d avance encore. | Le cavalier doit bouger une deuxième fois. Avec c4 et Cc3, tu joues sur tout l'échiquier.
! dxe5 | Joué une fois sur deux : après ...dxe5, les noirs respirent. Garde plutôt l'espace.
> Nce7 | Il gêne maintenant son propre fou.
? c4/Nc3 | Soutiens ta pointe. | Le pion c avance de deux cases. | La structure d'une est-indienne, avec un cavalier noir mal placé. Ton plan : Cc3, Fe2, puis c5.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 | La dame attaque ton cavalier. Elle prend surtout la case du sien.
? Nb3/Be3/Nf3/c3 | Retire-toi ou défends, sans échanger. | Le cavalier peut se mettre à l'abri vers l'aile dame. | Cc3 puis Cd5 arrivent : la dame f6 et le pion c7 seront visés ensemble.
! Nxc6 | Jouable, mais ...Fc5 ! menacerait mat en f2. Garde plutôt ton cavalier, il gêne tout le monde.
> Bb4+ | Un échec pour gagner du temps.
? c3/Nc3/Bd2 | Pare en chassant le fou. | Un petit pion. | Leur fou recule, et tu continues : Fd3, O-O, puis f4 pour poursuivre la dame.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 d6 | Solide et modeste : leur fou f8 reste derrière.
? Nc3/Bb5/Bf4 | Développe et garde le cavalier au centre. | Le cavalier b1. | Contre un jeu passif, ne rien échanger : ton espace vaut plus cher avec toutes les pièces.
> Nf6 | Ils attaquent e4.
? Bb5/Bf4/f3/Be2 | Cloue le cavalier c6. | Le fou f1 va loin. | Roque, Te1, puis e5 : leur centre est petit, le tien avance.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nxd4 | Dans la ligne ...Fc5, l'échange général arrive souvent.
? Bxd4 | Reprends. | Le fou. | Il occupe le centre, et le leur devra s'échanger.
> Bxd4 Qxd4 Nf6 | Ta dame trône au centre. Et voilà une erreur courante.
? e5 | Punis. | Un pion attaque le cavalier. | Il n'a que g8 pour fuir, ou h5. Tu développes, eux rangent leurs pièces dans la boîte.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nf6 | Attention, cadeau : regarde bien ce que ton fou e3 regarde.
* happy
? Nxc6 | Une pièce s'écarte, une autre attaque. | Prends en c6. | La dame est attaquée et le fou c5 aussi. Ils ne peuvent pas sauver les deux !
> bxc6 | Ils reprennent le cavalier...
? Bxc5 | ...et toi le fou. | Le fou e3. | Une pièce entière. Souviens-t'en : après Fe3, ...Fc5 est toujours en danger.

# scotch-autrement-3 | S'il joue autre chose dans la Mieses | 6...Cd5, 6...Ce4 et 5...dxc6.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Nd5 | Plus d'un joueur sur deux va directement en d5, sans clouer ton pion par ...De7.
? c4 | Chasse-le encore. | Le pion c avance de deux cases. | Il a joué trois coups pour se faire chasser. Et ta dame n'a pas eu à bloquer ton fou f1.
> Nb6 | Il se range, loin de ton roi.
? Bd3/Be3/Nc3/Be2 | Vise leur futur roque. | Le fou f1 sur la diagonale de h7. | Roque, Cc3, f4 : ton aile roi est pleine de pièces, la leur est vide.
> d6 | Ils attaquent ta pointe.
? exd6/O-O | Échange, et garde leurs pions abîmés. | Prends en d6. | Leurs pions c et d seront faibles. Cc3, O-O, Te1 : chaque pièce arrive avec une cible.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Ne4 | Le cavalier s'enfonce chez toi. Pas de panique : il est seul.
? Nd2 | Propose l'échange. | Le cavalier b1. | S'il prend, ton fou reprend et sort. S'il part, il aura voyagé pour rien.
! Qd4 | Tentant, mais ...d5 ou ...f5 soutient le cavalier. L'échange par Cd2 est plus net.
> Nxd2 Bxd2 d5 | Ils prennent leur part du centre.
? Bd3 | Développe. | Le fou f1. | Roque, f4 et f5 : ta majorité à l'aile roi roule vers leur roi.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 | Ils reprennent vers l'extérieur et acceptent l'échange des dames.
? Qxd8+ | Prends : leur roi ne roquera plus. | La colonne d est ouverte. | Une finale à la berlinoise : quatre pions contre trois à l'aile roi pour toi.
> Kxd8 | Leur roi est au centre, mais sans dames il ne craint pas le mat.
? Nc3/f3/Nd2 | Défends e4 en développant. | Le cavalier b1. | Le plan : f3, Ff4, O-O-O+ avec échec, puis tes pions e, f, g avancent.
q Pourquoi cette finale te plaît-elle ? | À l'aile dame, leurs quatre pions doublés ne créent pas de pion passé. À l'aile roi, tes quatre contre trois en créent un.
+ Ta majorité à l'aile roi peut créer un pion passé
- Leur roi va être maté bientôt
- Tu as un pion de plus

# ecossaise-gambit-autrement | Le gambit écossais, s'il joue autre chose | 4...h6, 4...Fc5, 4...d6, 4...Fb4+ et 5...Cg4.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 h6 | Plus d'un sur cinq joue ce coup de peur contre Cg5.
? Nxd4/O-O/c3 | Il a perdu un temps : reprends simplement. | Le cavalier. | Une écossaise normale où il a mis un pion en h6 : tu as un coup d'avance.
> Nf6 | Ils visent e4.
? Nc3 | Développe. | L'autre cavalier. | Roque, Te1, et f4 : avec un temps de plus, l'initiative est à toi.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 | Ils gardent leur pion d4 avec le fou.
? c3 | Attaque ce pion. | Un petit pion offre l'ouverture du centre. | S'ils jouent ...Cf6, tu retrouves l'italienne avec d4. S'ils prennent, regarde bien.
> dxc3 | Un joueur sur deux prend. Une erreur !
? Bxf7+ | Le roi seul garde f7, et le fou c5 n'est pas défendu. | Un sacrifice avec échec. | Tu donnes le fou pour quelques secondes seulement.
> Kxf7 | Forcé.
? Qd5+ | La fourchette de la dame. | Un échec qui regarde aussi c5. | Le fou c5 tombe au prochain coup.
> Kf8 Qxc5+ | Pièce récupérée, leur roi ne roquera plus.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 d6 | Solide : ils gardent le pion une minute.
? Nxd4/O-O | Reprends sans discuter. | Le cavalier. | Position agréable : plus d'espace, des lignes ouvertes, aucun risque.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ | Un échec pour déranger.
? c3 | Offre un vrai gambit. | Un petit pion. | Ils prennent, et tes pièces sortent toutes seules.
> dxc3 | Le pion est pris.
? O-O/bxc3/Nxc3 | Le roque d'abord ! | Petit roque. | Tu sors du clouage. S'ils prennent encore en b2, ton fou de cases noires sera un monstre.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 Ng4 | Le cavalier attaque e5 au lieu de frapper par ...d5.
? O-O/Qe2 | Ne tombe pas dans le sacrifice tentant. | Mets ton roi à l'abri. | S'il prend e5, Te1 cloue. Développement contre pion : le jeu est à toi.
! Bxf7+ | Un sur deux le joue ! ...Rxf7 Cg5+ Rg8, et ton attaque manque de pièces. Il te manque un fou.
> Be7 Re1 | Ta tour soutient e5. Ton plan : reprendre d4 avec Cxd4, ou jouer c3 pour ouvrir encore.
`,
);

const vienna = opening(
  {
    id: "vienna",
    title: "La viennoise",
    description: "1.e4 e5 2.Cc3. On garde f4 en réserve : un gambit du roi en plus sûr, redoutable en partie rapide.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nc3",
  },
  `
# vienna-idea | L'idée de la viennoise | Cc3 d'abord, f4 ensuite.
> e4 e5 | Le gambit du roi te tente mais te fait peur ? Voici la version viennoise.
? Nc3 | Protège e4 avant toute chose. | Le cavalier dame sort. | e4 est solide, et ton pion f peut encore avancer.
> Nf6 | La réponse la plus fréquente.
? f4 | Lance le gambit viennois. | Le pion f avance de deux cases. | Contre 2...Cf6, c'est le meilleur moment : e5 est attaqué et e4 est gardé.
q Pourquoi jouer Cc3 avant f4 ? | Avec e4 défendu, ...Cf6 et ...d5 frappent moins fort. C'est l'avantage sur le gambit du roi.
+ Pour que e4 soit déjà défendu
- Pour roquer plus vite du côté roi
- Pour attaquer c7

# vienna-accepted | Ils prennent : 3...exf4 | L'erreur la plus courante.
@ e4 e5 Nc3 Nf6 f4 exf4 | Beaucoup de joueurs prennent. C'est une erreur : le cavalier f6 va souffrir.
* happy
? e5 | Chasse le cavalier. | Le pion e4 avance. | Le cavalier n'a pas de bonne case : il doit rentrer à la maison.
> Ng8 | Retour en g8. Les noirs n'ont plus rien de développé.
? Nf3 | Développe et empêche ...Dh4+. | L'autre cavalier sort. | L'échec en h4 est la seule vraie menace noire. Elle est écartée.
> d6 | Les noirs attaquent ta pointe.
? d4 | Prends tout le centre. | Le pion d avance de deux cases. | Deux pions au centre, deux pièces sorties, et le fou c1 reprendra en f4.
> dxe5 | Ils prennent pour respirer.
? Qe2/Bb5+/Nxe5 | Récupère e5 sans te presser. | La dame peut viser ce pion. | De2 puis Dxe5+ : les pions reviennent, et ton fou c1 vise f4.

# vienna-d5 | La bonne défense : 3...d5 | Frapper au centre plutôt que prendre.
@ e4 e5 Nc3 Nf6 f4 d5 | La réponse des connaisseurs : le centre contre l'aile.
? fxe5 | Prends en e5. | Le pion f4 capture. | Ton pion e5 attaque le cavalier.
> Nxe4 | Le cavalier s'installe au centre.
? Nf3/Qf3/d3 | Développe et prépare-toi à déloger ce cavalier. | Le cavalier roi ferme aussi la route de h4. | Cf3 est le plus sain. d3 viendra ensuite.
! Nxd5 | Et ton pion e5 ? Regarde d'abord ...Dh4+ : ton roi serait nu.
> Be7 d4 O-O | Le centre se fige. La colonne f est à toi.
? Bd3 | Attaque e4 et vise h7. | Le fou f1 sort sur la diagonale du roque. | Roque, puis la colonne f : ton jeu est facile.
> f5 | Ils soutiennent leur cavalier. Beaucoup laissent faire... mais il y a la prise en passant.
? exf6 | Ouvre la colonne f. | Le pion e5 prend en passant. | La colonne f s'ouvre des deux côtés : ta tour y arrivera au prochain coup.
> Bxf6 | Leur fou vise d4.
? O-O | Roque avant tout. | Petit roque. | Jeu égal et vivant. Ton idée : Cxe4 dxe4 Fxe4, et ce fou vise h7. Surveille ton pion d4.
q Contre 3...d5, qui a l'avantage ? | C'est la meilleure défense : la position est équilibrée. Mais peu d'adversaires la connaissent, et la colonne f t'appartient.
+ Personne : c'est égal, avec du jeu pour les deux
- Les blancs, avec un pion de plus
- Les noirs, qui gagnent une pièce

# vienna-nc6 | Contre 2...Cc6 : Fc4 et Dg4 | Une sortie de dame qui surprend.
@ e4 e5 Nc3 Nc6 Bc4 Bc5 | Les noirs jouent symétrique. g7 n'est pas défendu.
? Qg4 | Attaque g7 tout de suite. | La dame va loin, sur la colonne g. | Rare et désagréable. Les noirs doivent répondre avec précision.
* r:g4g7
q Et si les noirs répondent 4...Df6, qui défend g7 et vise f2 ? | 5.Cd5 ! La dame prend en f2 avec échec, mais le roi va en d1 et c7 tombe : les noirs perdent bien plus.
+ 5.Cd5 attaque la dame et c7
- 5.f3 et on défend
- 5.Dxf6 est forcé
> g6 | La bonne réponse.
? Qf3 | Change d'aile : menace f7. | La dame revient sur la colonne f. | Mat en f7 si on te laisse faire !
> Nf6 | Paré.
? Nge2 | Développe sans bloquer ta dame. | Le cavalier roi passe par e2. | Suivi de d3, Fg5 et parfois Cd5. Leur roque côté roi a un trou en f6.

# vienna-frankenstein | 3.Fc4 et le piège ...Cxe4 | La variante la plus folle.
@ e4 e5 Nc3 Nf6 Bc4 | Autre choix : le fou en c4. Les noirs ont alors un petit tour de magie.
> Nxe4 | Ils prennent ! Si Cxe4, alors ...d5 fait une fourchette sur ton fou et ton cavalier.
* surprised
? Qh5 | Trouve la réponse agressive. | Ta dame peut menacer mat en f7. | Mat en f7 et e5 en prise : les noirs doivent être précis.
! Nxe4 | ...d5 attaque fou et cavalier : les noirs récupèrent la pièce et sont bien.
> Nd6 | Le seul bon coup : il garde f7 et attaque ton fou.
? Bb3/Qxe5+ | Sauve ton fou, ou prends la version calme. | Recule sur la même diagonale. | Fb3 garde le feu. Dxe5+ mène à une position égale et tranquille.
> Nc6 Nb5 g6 Qf3 f5 Qd5 | C'est la variante « Frankenstein-Dracula ». Les blancs gagnent une tour, les noirs ont une attaque.
q Quel choix est le plus sage si tu ne connais pas cette folie ? | Dxe5+ échange souvent les dames et ne risque rien. Garde le monstre pour les soirs d'orage.
+ 5.Dxe5+ avec un jeu égal
- 5.Dxf7+
- 5.d4

# vienna-bishop | La viennoise calme : 3.Fc4 et d3 | Contre 2...Cf6 ou 2...Cc6, puis f4 au bon moment.
@ e4 e5 Nc3 Nf6 Bc4 Bc5 | Toutes les viennoises ne sont pas des feux d'artifice. Ici, on prépare f4 sans se presser.
? d3/Nf3 | Solidifie e4 et ouvre ton fou c1. | Un petit pion. | Le cavalier g1 attend : s'il sortait en f3, ton pion f serait bloqué.
> d6 | Ils font pareil.
? Nf3/f4/Na4 | Deux chemins : f4 tout de suite, ou le développement tranquille. | Un cavalier, ou le pion f. | f4 donne une attaque de colonne f. Ca4 échange le fou c5, ton pire ennemi quand f2 est ouvert.
> O-O O-O h6 | Position paisible.
? Na4/h3/Re1/a3/a4 | Que faire de leur fou c5, qui vise ton roi ? | Le cavalier c3 peut aller le chercher. | Ca4 : s'il est échangé, tu as la paire de fous. Ensuite c3 et d4, comme dans l'italienne.
q Pourquoi garder le cavalier en g1 quelques coups, parfois ? | Le pion f est l'âme de la viennoise. Une fois f4 joué, le cavalier sort en f3 et tout s'enchaîne.
+ Pour laisser passer le pion f
- Pour protéger h2
- Pour roquer du côté dame
@ e4 e5 Nc3 Nc6 Bc4 Nf6 | Une fois sur deux, voici la suite de 2...Cc6. ...Cxe4 est dans l'air, à cause de la fourchette ...d5.
? d3/Bb3/Nf3 | Coupe court à ...Cxe4. | Un petit pion garde e4. | Après d3, ...Cxe4 perdrait une pièce pour de bon.
> Na5 | Ils veulent échanger ton fou.
? Nge2/Bb3/a3 | Laisse-les faire, et développe. | Un cavalier, sans bloquer le pion f. | Après ...Cxc4 dxc4, ta colonne d s'ouvre et ton cavalier c3 domine d5.

# vienna-autrement | S'il joue autre chose au 2e coup | 2...d6, 2...Fc5, 2...c6 et 2...Fb4.
@ e4 e5 Nc3 d6 | Solide mais étroit : le fou f8 est enfermé derrière.
? Nf3/Bc4/d4 | Développe : f4 n'est pas pressé ici. | Un cavalier ou un fou. | Contre ...d6, e5 est bien gardé : le jeu classique rapporte plus que le gambit.
! f4 | Jouable, mais ...exf4 est bon pour eux : pas de cavalier f6 à chasser par e5, et ...Dh4+ menace.
> Nf6 | Naturel.
? d4/Bc4 | Prends la place qu'ils te laissent. | Le pion d avance de deux cases. | S'ils prennent, tes pièces occupent le centre. Fc4, O-O, Te1 : une position de rêve pour attaquer.
@ e4 e5 Nc3 Bc5 | Le fou empêche ton roque après f4. Alors on change de plan.
? Nf3/Bc4/d3 | Attaque e5. | Le cavalier roi. | e5 n'est défendu par personne : ils doivent réagir.
> Nc6 | La défense la plus naturelle, et la petite combinaison que tu connais.
? Nxe5 | Prends, tu regagneras la pièce. | Le cavalier capture en e5. | Le faux sacrifice : la fourchette arrive.
> Nxe5 | Ils prennent.
? d4 | Un pion, deux cibles. | Le centre. | Fou et cavalier attaqués : tu reprends ta pièce avec un centre superbe.
> Bd6 dxe5 Bxe5 | Leur fou est actif mais un peu seul.
? Bd3/Qd3/Bc4/f4 | Développe derrière ton pion e4. | Le fou f1, vers h7. | Roque puis f4 : ce coup gagnera un temps sur leur fou. L'esprit de la viennoise revient.
@ e4 e5 Nc3 Bc5 Nf3 d6 | S'ils soutiennent e5 au lieu de développer...
? Na4/d4/Be2 | Demande des comptes au fou. | Le cavalier c3 peut aller l'attaquer. | Ca4 échange un cavalier contre leur meilleur fou. La paire de fous vieillit bien.
@ e4 e5 Nc3 c6 | Ils préparent ...d5. Il faut agir avant.
? Nf3/d4 | Attaque e5 tout de suite. | Le cavalier roi. | Si ...d5 malgré tout, e5 tombe.
> d6 | Ils défendent.
? d4 | Ouvre le centre. | Le pion d avance de deux cases. | Tes cavaliers sont dehors, les leurs à l'écurie. S'ils prennent, Dxd4 est très fort : ...Cc6 est impossible !
@ e4 e5 Nc3 Bb4 | Une espagnole à l'envers : ils pressent ton cavalier.
? Nd5/Nf3/a3/d4 | Évite l'échange avec un temps. | Le cavalier saute au centre. | Le fou est attaqué, et ton cavalier trône en d5.
> Bc5 | Il se retire.
? Nf3/c3/b4/d4 | Développe en attaquant e5. | Le cavalier roi. | Ensuite c3 et d4 : le fou bougera une troisième fois.

# vienna-autrement-2 | S'il joue autre chose contre 3.f4 | 3...d6, 3...Cc6, 3...Fb4 et 4...De7.
@ e4 e5 Nc3 Nf6 f4 d6 | Plus d'un joueur sur cinq défend e5 sans se mouiller.
? Nf3 | Développe et ajoute un attaquant. | Le cavalier roi. | e5 est attaqué deux fois. Leur position reste serrée.
> Bg4 | Le clouage habituel.
? Be2/h3/d3 | Sors du clouage sans créer de faiblesse. | Un fou tout près. | Roque, d3, puis f5 enferme leur jeu : ton aile roi avance, la leur étouffe.
! Bc4 | Le plus joué, mais ...exf4 ou ...Cc6 leur donne un jeu facile. Décloue d'abord.
> Nc6 O-O Be7 | Tout le monde se range.
? d3/Kh1/Qe1/Bb5 | Libère ton dernier fou. | Un petit pion. | Plan : f5 ou fxe5, De1-g3, et leur roi verra du monde arriver.
@ e4 e5 Nc3 Nf6 f4 d6 Nf3 exf4 | S'ils prennent en retard...
? d4 | Prends tout le centre avant de reprendre le pion. | Le pion d avance de deux cases. | Ton centre est magnifique, et Fxf4 suit.
> Bg4 Bxf4 | Pion récupéré, deux pions au centre, colonne f à demi ouverte : une viennoise réussie.
@ e4 e5 Nc3 Nf6 f4 Nc6 | Ils défendent e5 avec le cavalier. C'est une erreur.
? fxe5 | Ouvre la colonne f. | Prends en e5. | Le cavalier va reprendre, et devenir une cible.
> Nxe5 | Voilà la cible.
? d4 | Chasse-le. | Le pion d avance de deux cases. | Un premier cavalier recule...
> Ng6 | Il se cache en g6.
? e5 | Au suivant ! | L'autre pion. | ...et le deuxième aussi : il doit rentrer en g8. Deux pions ont repoussé deux cavaliers.
> Ng8 | Tout est à refaire pour eux.
? Nf3/Bd3/h4 | Développe avant qu'ils ne se relèvent. | Le cavalier roi. | Fd3, O-O, et la colonne f : une avance pareille, ça se consomme vite.
@ e4 e5 Nc3 Nf6 f4 Bb4 | Ils veulent prendre ton cavalier pour gagner e4.
? fxe5 | Laisse-les faire. | Prends en e5. | Le cavalier f6 est attaqué : ils n'ont pas le temps.
> Bxc3 | Ils échangent d'abord.
? dxc3 | Reprends vers le centre, pour ouvrir ta dame. | Le pion d2. | Le fou c1 et la dame sont libérés en un coup.
> Nxe4 | Ils ont repris leur pion, mais leur aile roi est vide.
? Qg4 | Attaque deux choses. | La dame vise le cavalier e4 et g7. | e4 et g7 ensemble : quelque chose tombe, et leur roi reste au milieu.
* g:g4e4 g:g4g7 happy
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 | Un tiers des joueurs clouent ton pion e5 plutôt que de reculer.
? Qe2 | Fais comme dans l'écossaise. | La dame se met derrière le pion. | Le pion est décloué : le cavalier est vraiment attaqué.
> Ng8 | Il doit rentrer quand même.
? d4 | Prends le centre. | Le pion d avance de deux cases. | Leur dame bouche leur propre fou f8. Cd5 et Fxf4 arrivent : c7 tremble.
`,
);

const kingsGambit = opening(
  {
    id: "kings-gambit",
    title: "Le gambit du roi",
    description: "1.e4 e5 2.f4. Le grand romantique : un pion contre le centre et la colonne f. Accepté, refusé, et contre-attaque Falkbeer.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 f4",
  },
  `
# kg-idea | L'idée du gambit | Donner f4 pour le centre et la colonne f.
> e4 e5 | Au dix-neuvième siècle, on ouvrait les parties comme on ouvre un duel.
? f4 | Offre le pion f. | Il avance de deux cases. | Le gambit du roi ! Tu veux attirer le pion e5 loin du centre.
> exf4 | Accepté. Maintenant, un danger : ...Dh4+.
* r:d8h4 r:h4e1
? Nf3/Bc4 | Développe en pensant à cet échec. | Le cavalier qui contrôle h4. | Cf3 empêche ...Dh4+. Fc4 l'autorise, pour les plus courageux.
q Que veulent les blancs ? | d4, reprendre f4 avec le fou, roquer et attaquer f7 par la colonne f.
+ Le centre avec d4 et la colonne f
- Échanger toutes les pièces
- Roquer du côté dame à tout prix

# kg-kieseritzky | La défense classique : 3...g5 | Garder le pion coûte que coûte.
@ e4 e5 f4 exf4 Nf3 g5 | Les noirs protègent f4 et préparent ...g4.
? h4 | Attaque la chaîne avant qu'elle ne se solidifie. | Le pion h avance de deux cases. | Tu forces ...g4 : leur aile roi s'ouvre.
> g4 | Le cavalier est chassé.
? Ne5 | Saute au centre. | Il vise f7 et g4. | Le gambit Kieseritzky. Le cavalier domine.
> Nf6 | La meilleure défense : ils rendront le pion.
? Bc4/d4 | Développe avec menace. | Le fou vise f7. | Les deux coups se valent. f7 tremble.
> d5 exd5 Bd6 d4 | Position tendue et équilibrée. Tu reprendras f4 avec le fou c1.

# kg-modern | La défense moderne : 3...d5 | Rendre le pion pour se développer.
@ e4 e5 f4 exf4 Nf3 d5 | Les sages rendent le pion tout de suite.
? exd5 | Prends. | Le pion e4 capture. | Le centre s'ouvre pour tout le monde.
> Nf6 | Ils visent d5.
? Bc4/Nc3/c4/Bb5+ | Développe et garde d5 un moment. | Le fou f1 sort et soutient d5. | Le plus simple : développer, sans s'accrocher au pion.
> Nxd5 O-O | Tu as roqué, ta tour regarde déjà f4.
> Be7 | Ils préparent leur roque.
? d4/Nc3 | Prends le centre et regarde f4. | Le pion d avance de deux cases. | Ton fou c1 est libre : le pion f4 est enfin attaqué deux fois.
> O-O Bxd5 Qxd5 Bxf4 | Tu échanges, et le pion f4 revient. Prochain coup : Cc3, avec un temps sur la dame, et c7 est déjà visé.
q Que vaut ce gambit contre une bonne défense ? | Honnêtement : égalité. Mais les deux camps doivent bien jouer, et c'est toi qui connais le terrain.
+ Une partie égale et ouverte
- Un avantage gagnant pour les blancs
- Une défaite forcée des blancs

# kg-declined | Refusé : 2...Fc5 | Le fou empêche ton roque.
@ e4 e5 f4 Bc5 | Ils ne prennent pas : le fou coupe la route de ton roque.
* r:c5g1
q Peut-on gagner un pion par 3.fxe5 ? | 3...Dh4+ ! Après 4.g3 Dxe4+ la tour h1 tombe, et 4.Re2 Dxe4 est mat.
+ Non : 3...Dh4+ gagne
- Oui, c'est gratuit
- Oui, et le fou est perdu
? Nf3 | Développe et menace vraiment e5. | Le cavalier roi, qui couvre aussi h4. | Maintenant e5 est en danger pour de bon.
! fxe5 | ...Dh4+ ! Ton roi ou ta tour y passe.
> d6 | Ils défendent.
? Nc3/c3/Bc4 | Prépare la suite. | Un cavalier, ou le pion qui prépare d4. | Avec c3 et d4, ou Cc3 et Ca4 pour échanger ce fou gênant.

# kg-falkbeer | Le contre-gambit Falkbeer | 2...d5 : ils offrent un pion à leur tour.
@ e4 e5 f4 d5 | Gambit contre gambit ! Les noirs ignorent f4.
? exd5 | Prends le bon pion. | Le pion e4 capture en d5. | Voilà.
! fxe5 | ...Dh4+ gagne ta tour ou pire. Toujours ce même échec.
> e4 | Leur pion gêne ton développement : le cavalier n'a plus f3.
? d3 | Attaque ce pion gênant. | Le pion d avance d'une case. | On démonte la pointe avant qu'elle ne pique.
> Nf6 dxe4 Nxe4 | Le cavalier arrive au centre.
? Nf3/Qe2 | Développe, en surveillant f2. | Le cavalier va en f3. | Ta dame viendra en e2 pour clouer le cavalier e4. Tu gardes un pion de plus.
> Bc5 | Le coup qui fait peur : ...Ff2+ est dans l'air.
? Qe2 | Cloue le cavalier à son roi. | La dame, sur la colonne e. | Le cavalier e4 est cloué et attaqué : c'est leur roi qui a un problème, pas le tien.
> Bf5 | Ils le défendent.
? Nc3 | Ajoute un attaquant. | Le cavalier dame. | Encore une pièce sur e4. Puis Fe3 échange leur fou dangereux, et le grand roque met ton roi au frais.

# kg-bishop | Le gambit du fou : 3.Fc4 | Laisser venir l'échec, et gagner du temps sur la dame.
@ e4 e5 f4 exf4 | Au lieu d'empêcher ...Dh4+, on peut l'inviter à table.
? Bc4 | Vise f7 et laisse l'échec. | Le fou f1 libère une case pour ton roi. | Le gambit du fou. Si l'échec vient, ton roi ira en f1, et la dame noire sera une cible.
> Qh4+ | Un joueur sur cinq ne résiste pas.
? Kf1 | Où va ton roi ? | La case que le fou vient de quitter. | Tu ne roqueras plus, mais Cf3 gagnera un temps sur la dame.
> Bc5 | La menace ...Df2 mat ! C'est le coup le plus fréquent ici.
* r:h4f2 r:c5f2 worried
? d4 | Coupe la diagonale en attaquant. | Le pion d avance de deux cases. | Menace parée, fou chassé, centre pris : tout en un seul coup.
> Bb6 | Il garde la diagonale.
? Nf3 | Au tour de la dame. | Le cavalier roi. | Elle doit encore bouger. Cc3, Fxf4 et e5 suivent : tu as récupéré tout le temps investi.
@ e4 e5 f4 exf4 Bc4 d5 | La meilleure défense : rendre le pion pour se développer.
? Bxd5/exd5 | Prends. | Le fou, qui garde sa diagonale. | Le pion est rendu, et la partie s'ouvre.
> Nf6 | Ils attaquent ton fou.
? Nc3 | Soutiens-le. | Le cavalier dame. | S'ils échangent en d5, ton cavalier y sera superbe. Position équilibrée, avec du jeu.
q Que faire de ton roi en f1 ? | On roque « à la main » : Cf3, puis Rg1 ou Rf2 et la tour h1 sort. Il est moins exposé qu'il n'en a l'air.
+ Le ranger en g1 ou f2 et sortir la tour h1
- Le ramener en e1 pour roquer
- L'emmener vers l'aile dame

# kg-middlegame | Le milieu de partie : e5 et la colonne f | Une fois le pion f4 récupéré, que faire ?
@ e4 e5 f4 exf4 Nf3 Nc6 | Un amateur sur dix développe sans défendre f4. C'est l'occasion de voir le plan complet.
? d4 | Prends tout le centre. | Le pion d avance de deux cases. | Deux pions au centre, et ton fou c1 regarde déjà f4.
! Bc4 | Le plus joué, mais ...g5 ! garde le pion et prépare ...g4. D'abord le centre.
> d6 | Un coup calme.
? Bxf4 | Sers-toi. | Le fou c1. | Pion récupéré : tu as le centre ET la colonne f. Le gambit a gagné.
> Nf6 Nc3 Be7 | Ils se rangent derrière.
? Bd3/Be2/Qe2/Qd3 | Le roque, puis la colonne f : que manque-t-il ? | Sors ton dernier fou. | Fd3 soutient e4 et vise h7. Le roque suit.
> O-O O-O d5 | Ils frappent enfin au centre.
? e5 | Ferme et avance. | Le pion e. | Le cavalier f6, gardien de h7, doit partir. Ton attaque commence ici.
> Nh5 | Il attaque ton fou.
? Be3/Bd2 | Garde ton fou. | Une case calme, derrière tes pions. | Puis Dd2, Cg5 ou Ce2-g3 : la tour f1, le fou d3 et la dame regardent tous leur roi.
q Quelles sont tes trois armes dans ce milieu de partie ? | Le pion e5 chasse le gardien f6, la tour f1 presse f7, le fou d3 et la dame visent h7.
+ e5, la colonne f et h7
- La colonne a, b5 et c6
- Le grand roque et le pion h

# kg-kieseritzky-autrement | Après 4.h4, s'il se trompe | 4...f6, 4...Fe7, 5...d6 et 5...h5.
@ e4 e5 f4 exf4 Nf3 g5 h4 f6 | Ils soutiennent g5 avec le pion f. C'est la plus belle erreur du gambit.
* surprised
? Nxg5 | Un cavalier contre deux pions et un roi à découvert. | Sacrifie en g5. | f6 a ouvert la diagonale h5-e8 : le roi est tout nu.
> fxg5 | Ils prennent.
? Qh5+ | L'échec qui justifie tout. | La diagonale h5-e8. | Le roi doit monter en e7, il n'y a pas d'autre case.
> Ke7 | Au milieu de la rue, en chemise de nuit.
? Qxg5+ | Reprends un pion avec échec. | La dame continue. | Après ...Cf6, e5 ! gagne le cavalier cloué. Ton attaque est décisive.
@ e4 e5 f4 exf4 Nf3 g5 h4 Be7 | Ils défendent g5 avec le fou.
? hxg5 | Prends. | Le pion h ouvre ta colonne. | Le fou devra reprendre, et il sera mal placé.
> Bxg5 | Voilà.
? d4 | Centre d'abord. | Le pion d avance de deux cases. | Ton fou c1 vise f4, ta tour h1 a sa colonne : tout travaille déjà.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 d6 | Ils chassent ton cavalier du centre.
? Nxg4 | Reprends ton pion. | Le cavalier e5 a une case qui rapporte. | Matériel égal, et leur aile roi est en ruine.
> Nf6 | Ils proposent l'échange.
? Nxf6+ | Échange : ton cavalier n'a pas mieux. | Prends avec échec. | La dame reprend et reste exposée : Cc3 et Cd5 vont la poursuivre.
> Qxf6 Nc3 Nc6 | Chacun développe.
? Nd5 | Gagne un temps, et regarde c7. | Le cavalier au centre. | La dame doit garder c7 et f4 à la fois. Jeu égal sur le papier, plus facile pour toi.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 h5 | Quatre joueurs sur dix défendent g4 comme cela.
? Bc4 | Attaque f7 une deuxième fois. | Le fou f1. | Cavalier et fou visent f7 : ils doivent passer en défense.
> Nh6 | Ils la défendent.
? d4 | Prends le centre et regarde f4. | Le pion d. | Le cavalier h6 garde f7, mais Fxf4 le menacera bientôt.
> d6 | Ton cavalier doit partir.
? Nd3 | Une case qui attaque encore quelque chose. | Il vise f4. | f4 va tomber. Leur roi n'a de bon roque d'aucun côté.

# kg-autrement | S'il joue autre chose après 3.Cf3 | 3...d6, 3...Fe7, 3...Cf6, 3...Fc5 et 3...h6.
@ e4 e5 f4 exf4 Nf3 d6 | La défense Fischer, jouée une fois sur cinq : ils préparent ...g5 sans craindre Ce5.
? d4/Bc4 | Prends le centre avant tout. | Le pion d avance de deux cases. | S'ils oublient ...g5, Fxf4 récupère le pion avec une position superbe.
> g5 | Le bon plan : garder le pion.
? h4/g3/Nc3 | Attaque la chaîne avant qu'elle ne durcisse. | Le pion h, comme dans le Kieseritzky. | Même idée : forcer ...g4 pour récupérer f4.
> g4 | Ton cavalier est chassé, et e5 lui est interdit.
? Ng1 | Il ne reste qu'une bonne case, et elle fait sourire. | Retour à la maison. | Il reviendra par e2 attaquer f4. Leur aile roi est ouverte ; ils gardent un pion : jeu tendu, pas gagné.
@ e4 e5 f4 exf4 Nf3 Be7 | La défense Cunningham : elle prépare un échec en h4.
? Bc4/Nc3/d4/Be2 | Laisse faire et développe. | Le fou f1 : ton roi aura une case. | L'échec ne fait pas mal si f1 est libre.
> Bh4+ | Huit joueurs sur dix le donnent.
? Kf1 | Mets-toi en f1. | La case du fou. | Leur fou en h4 est en l'air : il devra reculer. Ensuite d4 et Fxf4.
> d6 | Ils ouvrent leur jeu.
? d4 | Le centre, toujours. | Le pion d. | Fxf4 suit. Ton roi ira en g1 après h3 et Rg1-h2, sans se presser.
@ e4 e5 f4 exf4 Nf3 Nf6 | Ils attaquent e4 au lieu de garder f4.
? e5/Nc3 | Chasse le cavalier. | Le pion e avance. | Où ira-t-il ? S'il va en d5, c4 le chasse encore.
> Nd5 | Le choix le plus courant.
? Nc3/c4 | Échange-le ou chasse-le. | Un cavalier contre l'autre. | Après ...Cxc3 dxc3, ton fou reprend f4 et tu roques du côté dame.
@ e4 e5 f4 exf4 Nf3 Bc5 | Développement naturel... qui oublie f4.
? d4 | Gagne un temps. | Le pion d attaque le fou. | Le fou recule, et tu reprends f4 : le rêve de tout gambit du roi.
> Bb6 | Il recule.
? Bxf4 | Pion récupéré. | Le fou c1. | Centre parfait, colonne f, avance de développement. Cc3, Dd2, O-O-O.
@ e4 e5 f4 exf4 Nf3 h6 | Ils préparent ...g5 en évitant h4-g4.
? d4/Nc3/b3 | Occupe le centre pendant ce temps. | Le pion d. | Un coup de pion de plus sans pièce sortie : développe vite.
> g5 | Voilà leur chaîne.
? g3/Nc3 | Attaque-la par la pointe, puisque h4 ne force plus ...g4. | Un petit pion s'offre en g3. | Si ...fxg3 hxg3, ta colonne h s'ouvre contre leurs pions avancés.

# kg-autrement-2 | S'il ne prend pas | 2...Cc6, 2...d6, 2...Cf6 et 2...Dh4+.
@ e4 e5 f4 Nc6 | Un sur sept défend e5 et te laisse choisir.
? Nf3 | Développe et surveille h4. | Le cavalier roi. | Avant toute autre chose : ...Dh4+ n'existe plus.
! fxe5 | ...Dh4+ ! Tu connais la chanson : g3 perd la tour après ...Dxe4+.
> d6 | Ils tiennent e5.
? Bb5/Bc4/Nc3/d3 | Développe en mettant la pression. | Un fou. | Fb5 cloue le défenseur de e5. Roque, d3, et la colonne f s'ouvrira quand tu le décideras.
> Bg4 | Clouage contre clouage.
? O-O/Nc3/h3/d3 | Continue tranquillement. | Le roi à l'abri. | h3 suivra. S'ils échangent en f3, ta dame arrive sur la colonne f : exactement ce que tu veux.
@ e4 e5 f4 d6 | Un pion garde e5. Le fou f8 est enfermé.
? Nf3 | Même recette. | Le cavalier roi. | e5 est attaqué deux fois. Tu joues un gambit sans avoir rien donné.
> Bg4 | Ils clouent.
? h3/Bc4/Be2 | Demande au fou de choisir. | Un petit pion. | S'il prend, la paire de fous est à toi et ta dame se place. S'il recule, g4 et f5 le poursuivent.
@ e4 e5 f4 Nf6 | Contre-attaque sur e4. Mais e5 est en l'air !
? fxe5 | Cette fois, prends ! | Le pion f4. | ...Dh4+ est impossible : leur propre cavalier bouche la route de la dame.
> Nxe4 | Et maintenant l'échec est de nouveau possible.
? Nf3 | Pare la menace avant de chasser. | Le cavalier roi. | h4 est gardé. d3 ou d4 va maintenant déloger le cavalier.
> d5 | Ils le soutiennent.
? d3 | Chasse-le quand même. | Un petit pion. | Il recule, d4 suit, et ton centre prend toute la place.
@ e4 e5 f4 Qh4+ | L'échec trop tôt : il ne gagne rien.
? g3 | Chasse la dame. | Un petit pion. | Elle doit fuir. Tu as gagné un temps pour Fg2.
> Qe7 | Elle garde e5 et vise e4.
? Nc3/Nf3/d3 | Protège e4 en développant. | Le cavalier dame. | Cd5 menace déjà d'attaquer dame et pion c7. Leur dame bouche le fou f8.

# kg-autrement-3 | S'il joue autre chose après 2...Fc5 ou 2...d5 | Les prises tardives et la dame qui sort trop tôt.
@ e4 e5 f4 Bc5 Nf3 exf4 | Ils refusent, puis changent d'avis. Trop tard.
? d4 | Profite du fou en c5. | Le pion d avance avec un temps. | Le fou recule et Fxf4 reprend le pion : un gambit du roi gratuit.
> Bb6 Bxf4 d6 | Tu as tout : le centre, la colonne f, et du temps.
? Nc3/Bc4/Qd2/Bd3 | Développe. | Le cavalier dame. | Dd2 puis O-O-O est le plan le plus fort : leur fou b6 mord dans d4.
@ e4 e5 f4 Bc5 Nf3 Nf6 | Ils oublient e5.
? fxe5 | Prends, h4 est gardé. | Le pion f4. | Le cavalier est attaqué en plus : tu gagnes un temps.
> Nxe4 | Il s'installe.
? d4 | Chasse le fou. | Le pion d. | Fd3 délogera ensuite le cavalier. Ton pion e5 empêche ...Cf6 : leur roi manque de gardiens.
@ e4 e5 f4 d5 exd5 Qxd5 | Contre le Falkbeer, un sur cinq reprend de la dame.
? Nc3 | Développe avec un temps. | Le cavalier dame. | Comme dans la scandinave, avec un coup de plus.
> Qe6 | Elle garde e5 et vise ton roi.
? fxe5 | Prends, l'échec ne fait rien. | Le pion f4. | Dame et roi sur la même colonne : c'est elle qui est exposée.
> Qxe5+ | Échec.
? Be2 | Couvre en développant. | Le fou f1. | Cf3 et d4 vont gagner encore deux temps sur cette dame.
@ e4 e5 f4 d5 exd5 exf4 | Ou bien ils prennent en f4 : on rejoint la défense moderne.
? Nf3 | Le coup que tu connais. | Le cavalier contre ...Dh4+. | Puis Cc3, d4, Fxf4. Si ...Dxd5, Cc3 gagne un temps.
@ e4 e5 f4 d5 exd5 e4 d3 Qxd5 | Ils reprennent en d5 au lieu de soutenir e4.
? Nc3/Qe2 | Attaque la dame, puis e4. | Le cavalier dame. | Trois pièces vont tomber sur ce pion e4, et la dame doit courir.
> Bb4 | Ils clouent.
? Bd2 | Décloue. | Le fou c1. | La dame d5 est de nouveau attaquée. e4 tombera : partie agréable, roi noir encore au centre.
`,
);

const beatSicilian = opening(
  {
    id: "anti-sicilian",
    title: "Battre la sicilienne sans théorie",
    description: "Alapin, Smith-Morra, Grand Prix, Rossolimo, Moscou, fermée : six armes simples contre 1...c5.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 c3",
  },
  `
# alapin-nf6 | L'Alapin contre 2...Cf6 | 2.c3 : construire le centre avec deux pions.
@ e4 c5 | La sicilienne est la réponse la plus populaire à 1.e4. L'Alapin répond avec un plan clair : c3, puis d4.
? c3 | Prépare d4. | Un petit pion qui soutiendra d4. | Si ...cxd4, tu reprendras avec un pion. Voilà ton centre.
> Nf6 | Le cavalier attaque e4, que Cc3 ne peut plus défendre.
? e5 | Avance et chasse le cavalier. | Le pion e gagne de l'espace. | Le cavalier va en d5, où tu l'attaqueras encore.
> Nd5 | Au centre, mais exposé.
? d4/Nf3 | Prends le centre. | Le pion d avance de deux cases. | Voilà le grand centre promis.
> cxd4 Nf3 Nc6 cxd4 d6 | Les noirs attaquent ta pointe e5.
? Bc4 | Développe en attaquant le cavalier d5. | Le fou f1 sort sur une grande diagonale. | Le cavalier devra bouger. Le jeu est libre et agréable.
> Nb6 | Il attaque ton fou.
? Bb5 | Où le fou gêne-t-il le plus ? | Il peut clouer le cavalier c6. | Le cloueur ! S'ils prennent en e5, Cxe5 presse c6 une deuxième fois.
> dxe5 Nxe5 Bd7 | Ils se déclouent.
? Nxd7/Nxc6/Nc3 | Ta pièce a fait son travail. | Échange-la contre un fou. | Tu gardes la paire de fous et un pion isolé en d4. Cc3, O-O, Df3 : du jeu actif, à toi d'en profiter.

# alapin-d5 | L'Alapin contre 2...d5 | La dame sort tôt, et Cc3 n'est pas disponible.
@ e4 c5 c3 d5 | Les noirs profitent de c3 : ton cavalier ne pourra pas aller en c3 chasser la dame.
? exd5 | Prends. | Le pion e4 capture. | Il reprendra avec la dame, faute de mieux.
> Qxd5 | La dame est au centre et se sent bien, pour l'instant.
? d4 | Installe ton pion au centre. | Le pion d avance de deux cases. | Un pion au centre et du développement facile.
> Nf6 Nf3 e6 | Structure saine des deux côtés.
? Bd3/Be2/Be3/Na3 | Développe ton aile roi. | Le fou f1, pour roquer ensuite. | Fd3 vise déjà h7. Si les noirs prennent en d4, tu auras un pion isolé et de l'activité.
> Nc6 O-O Be7 | Position type. Tes idées : c4 pour chasser la dame, Cc3, et Te1.
q Si tu as un pion isolé en d4, que dois-tu chercher ? | Un pion isolé donne de l'espace et des cases (e5, c5). En finale il devient faible : on joue donc l'attaque.
+ L'activité et l'attaque
- L'échange des dames et des pièces
- À bloquer la position
? c4/dxc5/Re1/Qe2/a3/Be3 | Choisis un plan : chasser la dame, par exemple. | Le pion c, qui a fini de garder d4. | Elle recule, puis Cc3 et ton aile dame se réveille. Avec De2 et Td1, d4-d5 devient une menace.

# morra | Le gambit Smith-Morra | 2.d4 cxd4 3.c3 : un pion pour les colonnes.
@ e4 c5 d4 cxd4 | Une arme redoutable en partie rapide.
? c3 | Offre un pion. | Le pion c2 avance d'une case. | Le gambit Smith-Morra : tu veux les colonnes c et d.
> dxc3 | Accepté.
? Nxc3 | Reprends en développant. | Le cavalier b1 prend. | Un pion de moins, deux colonnes ouvertes et tout le monde sort vite.
> Nc6 Nf3 d6 | Les noirs se tiennent.
? Bc4 | Vise f7. | Le fou f1 rejoint sa diagonale préférée. | Avec ce fou, chaque imprécision noire peut coûter cher.
> e6 O-O Nf6 Qe2 Be7 | Tout est prêt.
? Rd1 | Place ta tour face à la dame noire. | La tour f1 va sur la colonne d. | Tours en d1 et c1, puis e5. Voilà le plan complet du gambit.

# morra-trap | Le piège e5 du Smith-Morra | Quand les noirs jouent ...Cf6 trop tôt.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 | ...Cf6 sans ...e6. Le piège est prêt.
* surprised
? e5 | Frappe au centre. | Le pion e4 avance et attaque le cavalier. | Si ...dxe5, les dames s'échangent et leur roi se retrouve coincé.
> dxe5 | La prise naturelle, et mauvaise.
? Qxd8+ | Échange les dames pour attirer une pièce en d8. | La colonne d est ouverte. | Le cavalier c6 ou le roi doit reprendre.
> Nxd8 | Si le roi reprend, Cg5 vise f7.
? Nb5 | Vise c7. | Un cavalier saute vers le trou. | Fourchette en c7 en vue : échec au roi et tour a8.
* g:b5c7
> Rb8 | La tour fuit d'avance.
? Nxe5/Nc7+ | Récupère ton pion avec une position dominante. | Ton autre cavalier prend au centre. | Les pièces noires sont encore au garage.

# grand-prix | L'attaque Grand Prix | 2.Cc3 et f4 : tout vers le roi.
@ e4 c5 Nc3 Nc6 | Une attaque simple à retenir : f4, Cf3, Fc4 ou Fb5, roque, Dh4.
? f4 | Lance le pion f. | Il avance de deux cases. | L'espace à l'aile roi, c'est ton terrain.
> g6 | Les noirs préparent leur fou en g7.
? Nf3 | Développe. | Le cavalier roi. | Simple et bon.
> Bg7 | Le fou regarde ton aile dame.
? Bc4/Bb5 | Sors ton fou. | Vers f7, ou vers c6. | Fb5 est le choix moderne, Fc4 le choix de l'attaquant.
> e6 | Ils ferment la diagonale de ton fou.
? f5 | Le sacrifice thématique. | Le pion f avance encore. | f5 ! Tu ouvres la colonne f avant leur roque. Les noirs doivent être très précis.
> Nge7 | La réponse juste : ils ajoutent un gardien à f5 sans prendre.
? fxe6 | Ouvre la colonne f comme prévu. | Prends en e6. | La colonne f est à ta tour dès que tu roques.
> fxe6 d3 d5 Bb3 | Honnêtement, les noirs sont très bien s'ils connaissent. En partie rapide, peu trouvent tout cela.
? O-O | Où veux-tu ta tour ? | Petit roque. | La voilà sur sa colonne. De1-h4, Fg5 et Tae1 : trois coups, trois pièces vers leur roi.

# rossolimo | La Rossolimo | 2...Cc6 3.Fb5 : abîmer les pions noirs.
@ e4 c5 Nf3 Nc6 | Une arme de champions du monde contre 2...Cc6.
? Bb5 | Sors le fou vers le cavalier. | Comme dans l'espagnole. | La Rossolimo. Tu évites toute la théorie de la sicilienne ouverte.
> g6 | Ils veulent le fou en g7.
? Bxc6/O-O | Double leurs pions, ou roque. | Prends le cavalier. | Fxc6 donne un plan clair : jouer contre des pions doublés.
> dxc6 | Ils reprennent vers l'extérieur.
? d3 | Garde le centre fermé. | Un petit pion. | Contre la paire de fous, on ferme. Tes cavaliers seront mieux que leurs fous.
> Bg7 h3 | h3 enlève la case g4 à leur fou. Ensuite : Cc3, Fe3, Dd2, et roque.
q Pourquoi garder la position fermée ? | Les fous aiment les lignes ouvertes. Si tu as donné un fou, garde des pions au centre.
+ Parce que les noirs ont les deux fous
- Parce que ton roi est au centre
- Parce que tu as un pion de moins

# moscow | La variante de Moscou | 2...d6 3.Fb5+ : la même idée contre 2...d6.
@ e4 c5 Nf3 d6 | Contre 2...d6, qui prépare la Najdorf ou le Dragon, on peut aussi sortir le fou.
? Bb5+ | Donne échec. | Le fou f1 va en b5. | Fini la préparation de l'adversaire.
> Bd7 | La réponse la plus sûre.
? Bxd7+ | Échange. | Prends en d7. | Un échange simple, et tu es presque prêt à roquer.
> Qxd7 | La dame reprend.
? O-O/c4 | Roque ou prends de l'espace. | Le roi à l'abri. | Avec c4 et d4, tu obtiens un étau sur la case d5.
> Nc6 c3 Nf6 | Tu prépares d4, et e4 tient par la tactique ou par Te1.
? Re1/d4/Qe2 | Continue ton plan au centre. | La tour vient derrière e4. | Puis d4. Une position claire et sans danger.
@ e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 Re1 e6 d4 cxd4 cxd4 d5 | Suite typique : ils bloquent ton centre par ...d5.
? e5 | Gagne de l'espace et chasse le cavalier. | Le pion e. | Une française sans les fous de cases blanches : tu attaques à l'aile roi sans rien craindre.
> Ne4 | Il s'installe.
? Nbd2/Nc3 | Propose l'échange. | L'autre cavalier. | Plan : échanger ce cavalier, Dg4 ou Dd3, et pousser h4. Ton pion e5 prive leur roi de f6.

# closed-sicilian | La sicilienne fermée | Cc3, g3, Fg2 : une attaque lente.
@ e4 c5 Nc3 Nc6 | Le plan lent, aimé de Spassky.
? g3 | Prépare le fou en g2. | Un petit pion à l'aile roi. | Le fou va soutenir e4 et surveiller la grande diagonale.
> g6 Bg2 Bg7 | Deux fous face à face.
? d3 | Ferme le centre. | Un petit pion solide. | On n'ouvre rien : la bataille aura lieu sur les ailes.
> d6 | Les noirs attaqueront à l'aile dame avec ...b5 et ...b4.
? Be3/f4/Nge2 | Prépare l'attaque à l'aile roi. | Le fou c1 sort, la dame ira en d2. | Fe3, Dd2, Fh6 pour échanger leur bon fou, puis f4 et f5.
q Qui attaque où ? | Chacun son aile. Le premier qui arrive gagne, alors ne perds pas de temps à défendre l'aile dame.
+ Blancs à l'aile roi, noirs à l'aile dame
- Blancs à l'aile dame, noirs à l'aile roi
- Tous les deux au centre

# alapin-autrement | L'Alapin : s'il répond autrement | 2...Cc6, 2...d6, 2...e6, 2...e5 et 2...g6.
@ e4 c5 c3 Nc6 | Un joueur sur trois développe sans attaquer e4. Ils te laissent faire ce que tu voulais.
? d4 | Exécute le plan, sans attendre. | Le pion d avance de deux cases. | Voilà pourquoi on joue c3. Rien n'attaque e4 : tout est gratuit.
> cxd4 | Ils échangent.
? cxd4 | Reprends du bon pion. | Le pion c. | Deux pions côte à côte au centre : ta promesse tenue dès le troisième coup.
> d5 | La seule façon de ne pas étouffer.
? exd5 | Échange. | Le pion e. | Leur dame va reprendre et s'exposer. Cette fois c3 est libre pour ton cavalier !
> Qxd5 Nf3 Bg4 | Ils attaquent d4 en clouant ton cavalier.
? Nc3/Be2 | Développe avec un temps, même si f3 est attaqué. | L'autre cavalier vise leur dame. | S'ils prennent ta pièce, tu prends leur dame !
> Bxf3 | Ils insistent.
? gxf3/Nxd5 | Ne laisse pas d4 et f3 te troubler. | Reprends simplement. | Leur dame est toujours attaquée. Si elle prend d4, l'échange et Cb5 visent c7 et d4 à la fois.
@ e4 c5 c3 d6 | Un sur cinq prépare tranquillement ...Cf6.
? d4 | Même réponse. | Le pion d avance de deux cases. | Contre un coup lent, le grand centre arrive tout seul.
> Nf6 | Maintenant e4 est attaqué.
? Bd3/dxc5 | Défends e4 sans bloquer tes pions. | Le fou f1, puisque c3 est pris. | Cc3 est impossible, alors le fou s'en charge. Cf3, O-O et h3 suivent.
> cxd4 cxd4 | La case c3 se libère : ton cavalier aura sa place naturelle.
@ e4 c5 c3 e6 | Ils préparent ...d5, comme dans une française.
? d4 | Le plan. | Le pion d. | Après ...d5, tu choisiras : avancer, ou échanger.
> d5 | On y est.
? e5/exd5 | Gagne de l'espace. | Avance le pion e. | C'est exactement la française d'avance : même chaîne, même plan. Deux ouvertures pour le prix d'une.
@ e4 c5 c3 e5 | Ils bloquent d4... en laissant e5 sans défense.
? Nf3 | Attaque ce pion. | Le cavalier roi. | Et d4 reste possible.
> Nc6 | Ils le défendent.
? Bc4/d4/Bb5 | Vise le point le plus sensible. | Le fou, sur la diagonale de f7. | Leur pion c5 ne peut plus jamais garder d5 : ce trou est ta case pour la partie. Une italienne en mieux.
@ e4 c5 c3 g6 | Ils préparent leur fou en g7.
? d4 | Toujours lui. | Le pion d. | Le fou g7 regardera un centre bétonné.
> cxd4 cxd4 Bg7 | Ils viseront d4 longtemps.
? Nc3/Nf3 | Développe et soutiens. | Le cavalier dame, enfin sur sa case. | h3 et Fe3 rendront d4 imprenable. Puis d5 au bon moment gagnera encore de l'espace.

# alapin-autrement-2 | L'Alapin : les échanges pressés | 3...Cd5 4.d4 e6, et 4...cxd4 contre la ligne 2...d5.
@ e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 | Près d'un joueur sur deux échange tout de suite. Merci : la case c3 est à ton cavalier !
? cxd4 | Reprends vers le centre. | Le pion c. | Leur dame se croyait tranquille en d5 : Cc3 est de nouveau une menace.
> Nc6 | Ils attaquent d4.
? Nf3 | Garde Cc3 pour plus tard, d4 d'abord. | Le cavalier roi. | d4 tient. La dame n'a que peu de temps devant elle.
! Nc3 | ...Dxd4 ! et ton pion est parti. Défends d4 d'abord.
> Nf6 | Une erreur courante : ils oublient la dame.
? Nc3 | Au tour de la dame. | Le cavalier dame. | Elle doit fuir et toi tu te développes. Fc4, O-O et Te1 suivent, ton roi est au chaud, pas le leur.
q Avec un pion isolé en d4 et de l'avance, que cherches-tu ? | Un pion isolé se paie en finale. Avant, il donne e5, c5 et la poussée d5, qui ouvre tout.
+ La poussée d4-d5 et l'attaque
- L'échange de toutes les pièces
- La défense du pion avec la dame
@ e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 e5 | Ils attaquent ton centre avec le pion e.
? Nf3/dxe5 | Développe en contre-attaquant e5. | Le cavalier roi. | Si ...exd4 Dxd4, les dames s'échangent et tu as une pièce d'avance.
@ e4 c5 c3 Nf6 e5 Nd5 d4 e6 | Après 2...Cf6, un quart des joueurs soutiennent leur cavalier sans échanger en d4.
? Nf3/dxc5 | Consolide avant de chasser. | Le cavalier roi. | Ton centre est entier. c4 viendra au bon moment, quand le cavalier n'aura plus b4.
> cxd4 cxd4 d6 | Ils attaquent e5.
? Bc4/a3/Nc3 | Développe en regardant d5. | Le fou f1. | Position type de l'Alapin : espace, roque rapide, De2 et Td1. Leur fou c8 cherche une sortie.

# morra-autrement | Le Smith-Morra refusé, ou mal accepté | 3...d3, 3...Cc6, 3...d5, et la gourmandise ...Fg4.
@ e4 c5 d4 cxd4 c3 d3 | Ils rendent le pion pour éviter l'attaque.
? Bxd3 | Reprends. | Le fou f1. | Matériel égal, et tu as plus d'espace. Tes deux pions c et e peuvent faire un étau.
> Nc6 | Ils se développent.
? c4/Nf3 | Construis l'étau sur d5. | Le pion c avance encore. | c4 et e4 interdisent ...d5 : le mur de Maroczy. Cc3, Cge2, O-O, et tu étouffes doucement leur jeu.
@ e4 c5 d4 cxd4 c3 Nc6 | Ils ignorent ton pion.
? cxd4 | Accepte le centre. | Le pion c. | Un Smith-Morra où tu n'as rien donné : deux pions au centre.
> d5 | La réaction juste.
? Nc3/exd5 | Développe en défendant e4. | Le cavalier dame. | S'ils prennent e4, d5 chasse le cavalier c6. Tu joues avec le vent dans le dos.
@ e4 c5 d4 cxd4 c3 d5 | Autre refus : ils frappent au centre.
? exd5 | Échange. | Le pion e. | On rejoint l'Alapin, que tu connais déjà.
> Qxd5 cxd4 | Et Cc3 va gagner un temps sur leur dame. Rien de nouveau à apprendre.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Bg4 | Accepté, puis ce clouage naturel. C'est une faute !
* surprised
? Bxf7+ | Le fou g4 n'est défendu par personne... | Un sacrifice attire le roi. | L'attaque double se prépare : roi en f7, fou en g4.
> Kxf7 | Forcé ou presque.
? Ng5+ | Un échec qui découvre ta dame. | Le cavalier cloué ne l'était pas vraiment. | Échec, et ta dame regarde g4. Le fou tombe.
> Ke8 Qxg4 | Pion regagné, leur roi ne roquera plus, ta dame est déjà dans l'attaque.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e5 | Un sur huit bloque le centre ainsi : e5 laisse un trou en d5.
? Bc4 | Vise f7 et occupe d5. | Le fou f1. | Leur pion d7 est en retard. Cg5 ou Db3 menacent déjà.
> h6 | Ils ont peur de Cg5.
? Qb3/O-O | Attaque f7 autrement. | La dame derrière le fou. | f7 est visé deux fois. La dame noire doit se dévouer en e7, et le fou f8 est enfermé.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 | La défense la plus saine : ils ferment la diagonale du fou.
? Bc4/Bf4 | Garde ton dispositif. | Le fou f1. | O-O, De2, Td1 : le même plan. Sois honnête, ils ont un pion de plus : il faut jouer vite et actif.
> Bb4 O-O Bxc3 | Ils abîment tes pions, mais donnent leur meilleur défenseur.
? bxc3 | Reprends. | Le pion b. | Le fou f8 a disparu : d6 est un gouffre. Fa3 et Dd6 l'occupent, leur roque sera difficile.
* g:c1a3 g:a3d6
@ e4 c5 d4 e6 | Et si au deuxième coup ils ne prennent même pas en d4 ?
? d5/Nf3/c3 | Passe devant eux. | Le pion d avance encore. | Tu gagnes de l'espace, et leur pion c5 ne sert plus à rien contre ton centre.

# grandprix-autrement | L'attaque Grand Prix : s'il ferme le jeu | 2...e6, 2...d6 et 3...e5.
@ e4 c5 Nc3 Nc6 f4 e6 | Le plus fréquent : ils préparent ...d5 au lieu du fou en g7.
? Nf3 | Développe d'abord. | Le cavalier roi. | Contre ...d5, il faudra un fou en b5, pas en c4.
> d5 | La frappe au centre.
? Bb5/exd5 | Cloue le cavalier. | Le fou f1 va loin. | En c4, le fou aurait été chassé. En b5, il prépare Ce5 et Fxc6.
! e5 | ...d4 ! chasse ton cavalier et leur aile dame respire. Garde la tension.
> Nf6 | Ils attaquent e4.
? e5/Bxc6+/d3/Qe2 | Fixe le centre maintenant que le cavalier est devant. | Le pion e avance. | Le cavalier recule, leur fou c8 reste enfermé. O-O, d3, De1-g3 : ton attaque à l'aile roi est prête.
> Nd7 Bxc6 bxc6 | Leurs pions sont doublés.
? O-O/d3 | Tranquille : la structure travaille pour toi. | Petit roque. | d3, b3 et Ca4 pressent c5. Et f5 reste en réserve contre leur roi.
@ e4 c5 Nc3 d6 f4 Nc6 Nf3 Bg4 | Contre ...d6, ils clouent souvent ton cavalier.
? Bb5/h3 | Cloue à ton tour. | Le fou f1. | Fxc6 suivra, et leurs pions seront doublés. d4 ouvrira le jeu ensuite.
! Bc4 | Le plus joué, mais ici le fou mord dans le vide après ...e6. Fb5 pose une vraie question.
> Nf6 | Ils visent e4.
? Bxc6+/d3/e5 | Abîme leur structure. | Prends en c6. | Puis d3, O-O, h3 : tu as le meilleur cavalier et une attaque simple.
@ e4 c5 Nc3 Nc6 f4 e5 | Ils bloquent ton pion f. C'est une faute.
? fxe5/Nf3 | Prends. | Le pion f4. | ...Dh4+ n'est pas à craindre : g3, et e4 est défendu par ton cavalier c3.
> Nxe5 | Ils reprennent.
? d4 | Chasse le cavalier. | Le pion d avance de deux cases. | Centre ouvert, cavalier chassé, colonne f à toi. Un Grand Prix de rêve.
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 d6 | Et s'ils jouent ...d6 au lieu de ...e6 ?
? O-O | Ton fou est heureux : rien ne bouche f7. | Petit roque. | C'est la version dont rêvent les attaquants.
> Nf6 d3 O-O | Leur roi s'est installé en face de tes pièces.
? Qe1 | Le chemin de la dame vers h4. | Une seule case vers la droite. | De1-h4, f5, Fh6, Cg5 : le plan complet du Grand Prix. Simple et redoutable.
* g:e1h4 g:f4f5

# rossolimo-autrement | La Rossolimo : s'il ne joue pas ...g6 | 3...d6, 3...a6, 3...e6, 3...Cd4 et la dame qui sort.
@ e4 c5 Nf3 Nc6 Bb5 a6 | Un sur cinq te demande de prendre. Avec plaisir.
? Bxc6 | Échange : ils ont dépensé un temps pour cela. | Prends le cavalier. | Pions doublés, et ...a6 ne sert à rien.
> bxc6 | Ils reprennent vers le centre.
? O-O/c3/h3/d3 | Prends ton temps, mais prépare e5. | Petit roque. | Te1 puis e5 : leurs pions c5 et c6 seront bloqués et leur fou c8 aussi.
> d6 | Ils préparent ...e5.
? e5 | Passe avant eux ! | Le pion e avance. | Si ...dxe5 Cxe5, ton cavalier regarde c6 et f7, et leurs pions c5 et c6 ne se défendent plus l'un l'autre.
@ e4 c5 Nf3 Nc6 Bb5 d6 | Le cavalier est cloué : ils devront se déclouer.
? O-O/Bxc6+ | Roque. | Le roi à l'abri. | Te1 et c3 viendront ; ton fou aura la case f1 si on le chasse.
> Bd7 | Décloué.
? Re1/c3 | Fais de la place à ton fou. | La tour quitte f1. | Maintenant ...a6 ne gagne plus rien : Ff1 et ton fou reste en vie. Puis c3 et d4.
> Nf6 c3 a6 | Voilà la question.
? Bf1/Bc4/Ba4/Bxc6 | Garde-le bien au chaud. | La case que la tour a libérée. | d4 suit : un grand centre et la paire de fous. Ils manquent d'espace.
@ e4 c5 Nf3 Nc6 Bb5 e6 | Solide : ils comptent jouer ...Cge7 et ...a6.
? O-O/Bxc6 | Roque sans te presser. | Petit roque. | Tu verras ensuite : échanger, ou garder le fou.
> Nge7 | Ils évitent les pions doublés.
? Re1/c3/d4/Ba4 | Prépare une retraite et le centre. | La tour va derrière e4. | Même recette : Ff1 si besoin, puis d4. Leur fou f8 est enfermé derrière le cavalier.
@ e4 c5 Nf3 Nc6 Bb5 Nd4 | Le cavalier fuit et propose l'échange.
? Nxd4 | Prends. | Le cavalier f3. | Leur pion en d4 sera isolé des siens, et ta structure est parfaite.
> cxd4 | Ils ont trois coups de cavalier pour un pion doublé.
? O-O/c3/Ba4 | Mets-toi à l'abri. | Petit roque. | c3 viendra attaquer d4. Et surtout f4 : ta majorité à l'aile roi roule.
> a6 | Ils chassent ton fou.
? Bc4/Ba4 | Range-le utilement. | Vers f7. | d3, Cd2, f4 : tu as deux coups d'avance.
@ e4 c5 Nf3 Nc6 Bb5 Qb6 | La dame attaque ton fou et évite les pions doublés.
? Nc3/Ba4/c4 | Défends-le en développant. | Le cavalier dame. | Cd5 est déjà dans l'air : la dame b6 devra encore bouger.
! Bxc6 | Jouable, mais leur dame reprend : ils gagnent la paire de fous sans pions doublés.
@ e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6 | Dans la ligne principale, trois joueurs sur quatre reprennent du pion b.
? O-O | Roque et vise e5. | Petit roque. | Le plan change un peu : ici on ouvre le centre.
> Bg7 | Le fou regarde la grande diagonale.
? Re1/c3 | Prépare la poussée. | La tour derrière e4. | e5 bouche la vue de leur fou et fige d7. Puis d3, h3, Cc3-e4.

# moscow-autrement | La Moscou : 3...Cc6, 3...Cd7, et 2...e6 | Toutes les réponses au fou en b5, et la sicilienne qui l'évite.
@ e4 c5 Nf3 d6 Bb5+ Nc6 | Ils bouchent avec le cavalier : tu es dans une Rossolimo.
? O-O/Bxc6+ | Roque. | Le roi à l'abri. | Même plan que tout à l'heure : Te1, c3, d4, et Ff1 si on chasse ton fou.
> Bg4 | Ils clouent à leur tour.
? h3 | Demande une réponse. | Un petit pion. | Si ...Fxf3 Dxf3, tu as deux fous et une dame active. Si ...Fh5, c3 et d4 suivent.
@ e4 c5 Nf3 d6 Bb5+ Nd7 | La réponse ambitieuse : ils gardent leur paire de fous.
? O-O/c4/d4/Bd3 | Développe : ils sont un peu serrés. | Petit roque. | Leur cavalier d7 bouche leur fou c8 : ils auront besoin de temps.
> a6 | Neuf fois sur dix.
? Bd3/Bxd7+ | Où garder ce fou ? | Une case qui soutient e4. | Bizarre mais bon : le fou défend e4, puis c3, Fc2 et d4. Une espagnole déguisée.
> Ngf6 | Ils visent e4.
? Re1/Qe2/c3 | Soutiens e4 et libère f1. | La tour. | c3, Fc2, d4 : trois coups et ton centre est idéal.
@ e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 | Plus d'un joueur sur deux reprend du cavalier.
? O-O/c4/c3 | Roque. | Le roi à l'abri. | Position simple : leur bon fou de cases blanches a disparu.
> Ngf6 | e4 est attaqué.
? Qe2/Re1/d3 | Défends e4 en préparant d4. | La dame, juste devant ton roi. | c3 puis d4 : ta tour f1 ira en d1, face à d6. Peu de théorie, un plan clair.
@ e4 c5 Nf3 e6 | Et contre 2...e6 ? Fb5 n'a plus rien à clouer ni d'échec à donner.
? c3/Nc3/b3 | Change d'arme : tu connais déjà ce coup. | Celui qui prépare d4. | L'Alapin avec un coup de retard ! ...e6 enferme leur fou c8, donc ça te va très bien.
> d5 | La réaction normale.
? exd5/e5 | Échange, ou avance comme dans la française. | Le pion e. | Après exd5 exd5, Fb5+ et O-O : ils auront un pion isolé si tu prends en c5.
> exd5 Bb5+ Nc6 | Tiens, revoilà ton fou.
? O-O/d4/Qe2+ | Roque, sans prendre de risque. | Petit roque. | Te1+ arrive avec un temps, puis d4. Leur pion d5 restera ta cible.
`,
);

const openSicilian = opening(
  {
    id: "open-sicilian",
    title: "La sicilienne ouverte, côté blanc",
    description: "2.Cf3 et 3.d4 : les grandes attaques contre la Najdorf, le Dragon, la Taïmanov, la Sveshnikov et la classique.",
    level: "advanced",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 Nf3 d6 d4 cxd4 Nxd4",
  },
  `
# open-idea | Le principe | Ouvrir, se développer vite, attaquer.
> e4 c5 Nf3 d6 | La voie royale contre la sicilienne : on accepte le combat.
? d4 | Ouvre le centre. | Le pion d avance de deux cases. | Tu échanges un pion central contre leur pion c.
> cxd4 | Ils prennent.
? Nxd4 | Reprends. | Le cavalier f3. | De l'avance de développement contre une majorité de pions centraux noire.
> Nf6 | Ils attaquent e4.
? Nc3 | Protège en développant. | L'autre cavalier. | La position de départ de toutes les grandes siciliennes.
q Pourquoi les blancs doivent-ils agir vite ? | Les noirs ont une colonne c ouverte et deux pions centraux contre un. En finale, ils sont contents.
+ La structure noire est meilleure à long terme
- Ils ont un pion de moins
- Leur roi ne peut pas roquer

# english-attack | L'attaque anglaise contre la Najdorf | Fe3, f3, Dd2, O-O-O, g4.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 | La Najdorf. Le plan le plus facile à retenir s'appelle l'attaque anglaise.
? Be3 | Place le fou au centre. | Le fou c1 sort derrière le cavalier. | Derrière lui, la dame ira en d2 et le roi en c1.
> e5 | Ils chassent ton cavalier.
? Nb3/Nf3 | Recule-le bien. | Vers l'aile dame, pour gêner ...b5 et ...a5. | Cb3 est le plus joué.
> Be6 | Ils surveillent d5, le trou de leur position.
* g:d5
? f3 | Consolide e4 et prépare g4. | Un petit pion. | e4 est en béton et g4 aura un soutien.
> Be7 Qd2 O-O O-O-O | Roques opposés : la course commence.
> Nbd7 | Ils amènent leurs pièces.
? g4 | Lance l'attaque. | Le pion g avance de deux cases. | g4, puis g5 pour chasser le cavalier f6, et h4-h5. Tout droit sur leur roi.
> b5 | Ils arrivent de l'autre côté. Pas le temps de rêver.
? g5 | Chasse le défenseur. | Le pion g continue. | Le cavalier f6 gardait d5 et h7. Cd5, puis h4-h5 : ton attaque a un coup d'avance si tu ne défends pas pour rien.
q Quand faut-il s'arrêter pour jouer Rb1 ? | Rb1 enlève le roi de la colonne c et des échecs. Un seul coup de prudence, au bon moment, puis on repart.
+ Quand leurs pièces visent vraiment c1 ou a2
- Dès que tu as roqué, toujours
- Jamais, seule l'attaque compte

# yugoslav | L'attaque yougoslave contre le Dragon | Fe3, f3, Dd2, Fc4, O-O-O, h4.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 | Le Dragon. Sa force : le fou g7. Notre plan : l'échanger, puis ouvrir la colonne h.
? Be3 | Commence le dispositif. | Le fou c1 sort. | Il vise h6 dès que la dame sera en d2.
> Bg7 | Le dragon crache sur la grande diagonale.
? f3 | Empêche ...Cg4. | Un petit pion. | Sans lui, ...Cg4 attaquerait ton fou e3.
> O-O Qd2 Nc6 | Les noirs roquent.
? Bc4/O-O-O | Continue : le fou sur la grande diagonale, ou le roque. | Vise f7, et empêche ...d5. | Deux grandes lignes. Fc4 retarde la rupture ...d5.
> Bd7 O-O-O Rc8 Bb3 Ne5 | Ils arrivent par la colonne c.
? h4 | Ouvre la chasse. | Le pion h avance de deux cases. | h5, Fh6, puis mat sur la colonne h. Il faut arriver le premier.
q Quel échange affaiblit le plus le roi noir ? | Sans le fou g7, les cases noires f6, g7 et h6 autour du roi sont ouvertes.
+ Le fou e3 contre le fou g7, par Fh6
- Les dames
- Le cavalier d4 contre le cavalier e5
> Nc4 | L'échange thématique : leur cavalier contre ton fou b3.
? Bxc4 | Prends, tu ne peux pas laisser ce cavalier fourcher. | Le fou b3. | Ton fou a fait son travail : il a ralenti ...d5.
> Rxc4 | Leur tour est active, mais ton pion h court.
? h5 | Ouvre la colonne, même au prix d'un pion. | Il avance encore. | Le pion h se sacrifie avec joie : c'est la colonne qui compte.
> Nxh5 | Ils prennent.
? g4 | Chasse le cavalier du bord. | Le pion g. | Il rentre en f6, et la colonne h est à toi. Fh6 suivra, puis la dame derrière la tour.

# open-taimanov | Contre la Taïmanov et la Kan | 2...e6 : souple et piégeuse.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 | La Taïmanov : les noirs gardent leurs options ouvertes.
? Nc3 | Développe. | Le cavalier b1. | On garde aussi les nôtres.
> Qc7 | La dame vise e5 et la colonne c.
? Be3 | Le même dispositif, toujours. | Le fou c1 sort. | L'attaque anglaise fonctionne ici aussi.
> a6 | Ils contrôlent b5.
? Qd2/Qf3/Bd3/a3 | Prépare le grand roque. | La dame derrière le fou. | Ensuite O-O-O, f3 et g4.
> Nf6 O-O-O Bb4 | Le fou cloue : e4 est sous pression.
? f3 | Solidifie e4. | Tu connais ce petit pion. | Et g4 suivra. Le même plan sert dans dix variantes.
> Ne5 | Leur cavalier vise c4 et d3.
? Nb3/g4 | Évite les tactiques sur la colonne c, ou fonce. | Le cavalier d4 peut se ranger. | Cb3 garde a5 et c5, et libère Dd4. Ensuite g4-g5 chasse le cavalier f6, comme toujours.

# open-sveshnikov | Contre la Sveshnikov | La case d5 contre la paire de fous.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 | Ils laissent un trou en d5 pour chasser ton cavalier. Culotté, et sain.
* g:d5
? Ndb5 | Vise d6. | Le cavalier saute en b5. | Cd6+ est une vraie menace.
> d6 | Paré.
? Bg5/Nd5 | Attaque le défenseur de d5. | Le fou c1 cloue le cavalier f6. | Le combat pour d5 commence.
> a6 Na3 b5 | Ton cavalier est repoussé au bord.
? Nd5/Bxf6 | Occupe la case faible. | Ton autre cavalier saute au centre. | Voilà un cavalier magnifique.
> Be7 Bxf6 Bxf6 | Tu as échangé un défenseur de d5.
? c3 | Ramène le cavalier a3 dans la partie. | Libère la case c2. | Cc2, puis Ce3 ou Cb4 : tout pour d5.
> O-O Nc2 Bg5 | Leur fou devient actif, faute d'adversaire.
? a4 | Attaque l'aile dame avant qu'elle ne roule. | Le pion a avance de deux cases. | Après ...bxa4 Txa4, le pion a6 est faible et ta tour entre par le côté. Ton cavalier d5, lui, ne bouge plus.
q Qui a le meilleur plan à long terme ? | Un cavalier que rien ne peut chasser vaut mieux qu'un fou. Les noirs doivent tout miser sur ...f5.
+ Les blancs, avec le cavalier d5
- Les noirs, avec la paire de fous
- Personne : la position est bloquée

# open-classical | Contre la classique : la Rauzer | 6.Fg5 et grand roque.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 | Les deux cavaliers sont sortis : c'est la sicilienne classique.
? Bg5 | Attaque le cavalier f6. | Le fou c1 va loin. | L'attaque Rauzer : si ...g6, tu abîmes leurs pions.
> e6 | Ils consolident.
? Qd2 | Prépare le grand roque. | La dame quitte d1. | La tour arrivera en d1, face au pion d6.
> a6 | Un coup utile.
? O-O-O | Roque. | Du côté dame. | La pression sur d6 est immédiate.
> Bd7 | Ils se préparent.
? f4/f3 | Avance à l'aile roi. | Le pion f. | f4 est classique, f3 prépare g4. À toi de choisir ton vin.
> b5 | Ils lancent leur aile dame.
? Bxf6/Kb1/Nxc6 | Abîme leur aile roi avant qu'ils ne la rangent. | Le fou g5. | S'ils reprennent de la dame, d6 tombe : ils doivent reprendre du pion.
> gxf6 | Leur roi ne trouvera d'abri nulle part.
? Kb1/f5/Nxc6 | Un coup de prudence. | Le roi sort de la colonne c. | Puis f5 attaque e6 : c'est le point sensible. Leur fou f8 et la paire de fous sont leur compensation.

# open-kan | Contre la Kan | 2...e6 et 4...a6 : cinq cases contrôlées, aucune pièce sortie.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 | Un tiers des joueurs de 2...e6 jouent ainsi. ...a6 retient tes cavaliers, mais ne développe rien.
? Bd3/c4/Nc3 | Garde c4 en réserve. | Un fou soutient e4 pendant que le cavalier attend. | Sans Cc3, ton pion c peut encore avancer : tu choisiras l'étau c4-e4.
> Qc7 | Le plus joué. Elle surveille c4 et e5.
? O-O | Ton roi d'abord. | Petit roque. | Contre un jeu lent, on se met à l'abri puis on prend tout l'espace.
> Nf6 | Ils visent e4.
? Qe2/Re1/c4 | Soutiens e4 et prépare c4. | La dame sur la colonne e. | e5 est aussi dans l'air : leur cavalier n'a pas de bonne retraite.
> d6 | Ils contrôlent e5.
? c4 | Pose l'étau. | Le pion c. | c4 et e4 interdisent ...b5 et ...d5. Cc3, b3, Fb2, Tad1 : tu serres, ils cherchent de l'air.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5 | Ils attaquent ton cavalier avec le fou.
? Nb3 | Recule en l'attaquant à ton tour. | Le cavalier vers l'aile dame. | Le fou doit se décider. S'il va en a7, les cases noires d6 et c5 restent seules.
> Ba7 | Il garde la diagonale de f2.
? Qe2/c4/Nc3 | Prépare Fe3 pour l'échanger. | La dame, qui garde aussi f2. | Fe3 échange leur meilleur gardien des cases noires. Puis c4, Cc3, O-O : l'étau encore.
q Pourquoi ne pas jouer Cc3 tout de suite contre la Kan ? | Le pion c posé en c4 enlève aux noirs leurs deux poussées libératrices, ...b5 et ...d5.
+ Pour pouvoir jouer c4 et serrer les noirs
- Parce que le cavalier serait perdu en c3
- Pour roquer du côté dame

# open-maroczy | L'étau de Maroczy | Contre le Dragon accéléré 4...g6 : c4 et de l'espace.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 | Un Dragon sans ...d6 : ils espèrent jouer ...d5 d'un seul coup.
? c4/Nc3 | Interdis ...d5 pour longtemps. | Le pion c avance de deux cases. | L'étau de Maroczy : e4 et c4 tiennent d5 comme une pince.
> Bg7 | Le fou vise d4.
? Be3/Nc2 | Soutiens d4. | Le fou c1. | Ta pièce la plus attaquée est défendue. Cc3 suivra.
> Nf6 | Ils visent e4.
? Nc3 | Défends-le. | Le cavalier dame. | Les deux cavaliers, les deux pions : ta tour de guet est en place.
> O-O | Tout le monde se range.
? Be2/h3/f3 | Développe en empêchant ...Cg4. | Un fou modeste. | Puis O-O, Dd2, Tfd1. Tu ne crains que deux choses : ...b5 et ...f5.
> d6 O-O Bd7 | Position type de l'étau.
? Qd2/f3/Nc2/h3/Nb3/Rb1 | Un coup utile, sans permettre d'échanges. | La dame soutient le fou e3 et libère d1 pour une tour. | Plan : tours en c1 et d1, f3, b3, puis Cd5. S'ils prennent en d5, exd5 leur laisse un pion e7 faible sur ta colonne.
q Comment gagner quand on a plus d'espace ? | Les pièces serrées se gênent entre elles. Chaque échange leur redonne de l'air.
+ Éviter les échanges et préparer Cd5
- Échanger toutes les pièces
- Avancer les pions devant le roi au plus vite

# open-autrement | 2...d6, s'il joue autre chose | 4...Cc6, 4...e5, 5...e6 et l'erreur 6...Cg4 du Dragon.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nc6 | Ils attaquent ton cavalier au lieu d'attaquer e4.
? c4/Nc3 | Rien ne vise e4 : profite. | Le pion c avant le cavalier. | L'étau de Maroczy, gratuit. Cc3 est aussi très bon et mène aux lignes que tu connais.
> Nf6 | Ils se rappellent e4.
? Nc3 | Défends. | Le cavalier dame. | Fe2, O-O, Fe3 : tu as l'espace, ils ont la patience.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 e5 | Ils chassent ton cavalier, mais d5 et f5 sont maintenant à toi.
? Bb5+/Nb5 | Avant de fuir, un petit échec. | Le fou f1. | L'échange des fous de cases blanches rend d5 et f5 encore plus faibles.
> Bd7 | Ils bouchent.
? Bxd7+ | Échange leur gardien des cases blanches. | Prends en d7. | Le fou c8 gardait f5. Il n'est plus là.
> Qxd7 | Ton cavalier est toujours attaqué.
? Nf5/Ne2/Nf3/Nb3 | Choisis la plus belle case. | Celle que ce fou gardait. | De f5, il regarde d6 et g7. Cc3 et Cd5 complètent le tableau.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 | La Scheveningue : un petit mur, solide. Sans ...a6 ni ...h6, il a un défaut.
? g4/Be3/Be2 | Attaque tout de suite, avant leur roque. | Le pion g avance de deux cases. | L'attaque Kérès ! g5 va chasser le cavalier f6. Fe3 est la version calme.
> h6 | Ils retiennent g5.
? Rg1/h4/h3/Bg2/g5 | Soutiens g5 quand même. | La tour derrière le pion. | h4, puis g5 : leur roi devra chercher une autre maison. Fe3, Dd2 et O-O-O suivent.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Ng4 | Contre le Dragon, ils attaquent ton fou. Regarde l'autre fou !
* surprised
? Bb5+ | Un échec change tout quand une pièce est en l'air. | Le fou f1. | Ils doivent parer, et ta dame regarde g4.
> Bd7 | Ils parent.
? Qxg4 | Sers-toi. | La dame. | Le fou d7 est cloué : il ne peut pas prendre ta dame. Une pièce nette. Pas besoin de f3 cette fois.

# open-autrement-2 | 2...Cc6, s'il joue autre chose | 4...e5, 4...Cxd4, 4...Db6 et 4...Cf6 5.Cc3 d6 ou g6.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 | Un quart des joueurs chassent ton cavalier tout de suite.
? Nb5 | Vise le trou d6. | Le cavalier saute en avant. | Cd6+ est la menace : le fou e et le pion d ne sont pas prêts.
! Nxc6 | Jouable, mais ...bxc6 puis ...d5 leur offre un vrai centre. Garde ton cavalier et ses questions.
> d6 | Ils bouchent d6.
? c4/N1c3 | Serre la case d5. | Le pion c, ou l'autre cavalier. | Le pion d6 est en retard, d5 est un trou : tout ton jeu tourne autour.
> Be7 N1c3 a6 | Ils chassent ton cavalier avancé.
? Na3 | Il reviendra par c2. | Vers le bord, provisoirement. | Cc2-e3-d5 : trois sauts pour la plus belle case de l'échiquier. Fd3 et O-O entre-temps.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 a6 | Ils te laissent venir en d6 !
? Nd6+ | Accepte. | L'échec promis. | Leur fou de cases noires va devoir s'échanger.
> Bxd6 Qxd6 | Tu as la paire de fous et leurs cases noires sont vides. Ta dame reviendra en d1 sans regret.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nxd4 | L'échange pressé.
? Qxd4 | Reprends. | La dame. | Aucun cavalier ne peut plus la chasser : elle règne au centre.
> e6 | Ils préparent leur développement.
? Nc3/Bf4/c4 | Développe vite. | Le cavalier dame. | Ff4, O-O-O : la colonne d et la case d6 sont à toi.
> Nf6 | L'erreur courante.
? e5 | Punis. | Le pion e. | Le cavalier rentre en g8, faute de mieux : tu as quatre coups d'avance.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Qb6 | La dame attaque ton cavalier et regarde b2.
? Nb3/Nb5 | Retire-toi sans l'aider. | Vers l'aile dame, en couvrant b2. | Leur dame est mal placée : Fe3 la chassera avec un temps.
> Nf6 Nc3 e6 | Ils se développent quand même.
? Be3/a3/Bd3/Qe2/Be2 | Voilà le temps promis. | Le fou c1 attaque la dame. | Puis f4, Fd3, O-O ou O-O-O. Ils ont perdu deux coups avec la dame.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 g6 | Un Dragon où ils ont oublié ...d6.
? Nxc6/Be2 | Échange avant de pousser e5. | Prends en c6. | Sans ...d6, rien ne retient ton pion e.
> bxc6 | Ils reprennent.
? e5 | Chasse le cavalier. | Le pion e. | S'il va en g8 il n'a rien fait, en h5 il est au bord. Fc4 et O-O prennent l'initiative.

# open-autrement-3 | 2...e6, s'il joue autre chose | 3...d5, 4...Fc5, 4...Cf6 et 5...Fb4.
@ e4 c5 Nf3 e6 d4 d5 | Ils frappent au centre avant d'échanger. Trois pions se regardent.
? exd5/Bb5+ | Simplifie à ton avantage. | Le pion e. | Le centre s'ouvre alors que tu es en avance.
> exd5 | Ils reprennent.
? Bb5+ | Développe avec échec. | Le fou f1. | Puis O-O et Te1+ : leur roi va rester coincé.
! dxc5 | Jouable, mais ...Fxc5 leur donne le développement que tu avais.
> Nc6 O-O Nf6 | Ils parent.
? Nc3/Re1+/Ne5/c4 | Une pièce de plus vers d5. | Le cavalier dame. | Te1+, Fg5, Ce5 : trois menaces, et d5 est la cible commune.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Bc5 | Le fou sort tôt et attaque ton cavalier.
? Nb3/Be3/Nb5 | Rends-lui la monnaie. | Le cavalier attaque ce fou. | Le fou doit encore bouger : tu gagnes un temps.
> Bb6 | Il garde f2 à l'œil.
? Bf4/Qd3/Nc3/Qe2/c4/Qg4 | Regarde la case que ce fou ne garde plus. | Le fou c1, vers d6. | d6 est vide de défenseurs. Cc3, Dd2, O-O-O : tout converge sur ce trou.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 | Un clouage tentant : e4 est attaqué. Presque un tiers le joue.
? e5 | Contre-attaque au lieu de défendre ! | Le pion e avance sur le cavalier. | Le cavalier doit partir, et leur roi perd son gardien.
! Bd3 | Le plus joué, mais ...e5 ou ...d5 égalise. e5 est bien plus fort.
> Nd5 | La meilleure fuite.
? Qg4/Bd2 | Vise ce que ce fou ne garde plus. | La dame vers g7. | Leur fou est parti en b4 : g7 est nu. Ils devront jouer ...Rf8 et oublier le roque.
* g:g4g7
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 | Dans la Taïmanov, le plus fréquent est ...a6 tout de suite.
? Nxc6/Be3/Be2 | Tu as le choix : la structure ou l'attaque. | Prends en c6, ou sors le fou c1. | Cxc6 suivi de Fd3 et O-O est le plus simple. Fe3 garde l'attaque anglaise.
> bxc6 | Leur centre est plus gros, mais leur développement en retard.
? Bd3 | Prépare le roque et e5. | Le fou f1. | O-O, De2, puis e5 : ce pion paralyse leur aile roi et rend d6 à tes cavaliers.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Bb4 | Le clouage, version Taïmanov.
? Nxc6 | Change la structure d'abord. | Prends en c6. | Plus de cavalier noir pour chasser ta dame quand elle viendra en d4. C'est l'idée.
> bxc6 | Ils reprennent.
? Qd4 | Attaque deux choses. | La dame au centre. | Le fou b4 et g7 en même temps ! Il doit rentrer en f8, la tête basse.

# open-autrement-4 | Najdorf, Sveshnikov, classique : ses écarts | 6...e6, 6...b5, 6...Cg4 et les erreurs autour de d6.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6 | Contre l'attaque anglaise, un sur trois préfère le petit mur à ...e5.
? f3/Qd2/g4/Be2 | Même plan, encore plus simple : ton cavalier reste en d4. | Un petit pion. | f3, Dd2, O-O-O, g4 : tu connais la chanson.
> b5 | Ils arrivent à l'aile dame.
? Qd2/g4 | Continue sans te laisser distraire. | La dame derrière le fou. | O-O-O suivra. Ne réponds à ...b4 que lorsqu'il arrive : Ca4 ou Cce2.
> Nbd7 O-O-O Bb7 | Ils visent e4.
? g4/Kb1/a3 | Lance la course. | Le pion g. | g5 chasse le cavalier qui attaque e4. Attaquer, c'est aussi défendre.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 b5 | ...b5 trop tôt : leur cavalier c6 n'est pas sorti, a7 et b6 sont faibles.
? Nd5/f3/a4 | Occupe d5 avant qu'on ne te chasse. | Le cavalier c3 bondit. | Il menace Cxf6+. S'il reste, c'est un clou dans leur position.
> e6 | Ils le chassent.
? Nxf6+ | Échange avec échec. | Prends en f6. | Leur dame doit reprendre, et Fe2-f3 visera la tour a8 sur la grande diagonale.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 | Ils veulent échanger ton fou de cases noires.
? Bg5/Bc1 | Garde ce fou. | Il attaque e7 et gêne leur développement. | S'ils le chassent par ...h6 et ...g5, ce sont leurs cases f5 et h5 qui pleurent.
> h6 Bh4 g5 Bg3 Bg7 | Actif, mais troué.
? Qd2/h3/Be2 | Développe et prépare h4. | La dame. | Cb3 ou Cf5, O-O-O, h4 : leur aile roi est ouverte à tous les vents.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 a6 | Dans la Sveshnikov, un sur six oublie ...d6.
? Nd6+ | Voilà pourquoi il fallait ...d6. | Le saut avec échec. | Leur fou de cases noires doit s'échanger.
> Bxd6 Qxd6 Qe7 | Ils proposent l'échange des dames.
? Qxe7+ | Accepte : la paire de fous suffit. | Prends la dame. | Fg5, O-O-O, et le pion d7 en retard sur ta colonne : une finale où tu souffles le chaud, eux le froid.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 Be7 | Un sur cinq se décloue trop vite : ton cavalier b5 est encore là !
* happy
? Bxf6 | Détourne le gardien de d6. | Prends le cavalier f6. | S'ils reprennent du fou, d6 n'est plus gardé que par la dame, et Cxd6+ tombe.
> gxf6 | Ils préfèrent abîmer leur roque.
? Nd5 | Saute sur la case faible. | L'autre cavalier. | c7 et e7 sont visés ensemble. Position écrasante : deux cavaliers sur leurs meilleures cases.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e5 | Contre la Rauzer, un sur cinq chasse ton cavalier.
? Bxf6/Nf5 | Prends le défenseur de d5 d'abord. | Le fou g5. | Peu importe ton cavalier : il a une case superbe après.
> gxf6 | Ils reprennent.
? Nf5 | La voilà, cette case. | Le cavalier d4. | f5 et d5 sont à toi, leur roi n'a plus de roque sain, leurs pions f sont doublés.
`,
);

const versusOthers = opening(
  {
    id: "white-vs-semi-open",
    title: "1.e4 contre toutes les autres défenses",
    description: "Un répertoire complet et simple : française, Caro-Kann, scandinave, Pirc, Alekhine, Philidor, Petroff, Nimzowitsch.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e6 d4 d5 e5",
  },
  `
# w-french | Contre la française : l'avance | 3.e5 et la chaîne d4-e5.
@ e4 e6 d4 d5 | Les noirs attaquent e4.
? e5 | Gagne de l'espace. | Le pion e4 avance. | Tu enfermes le fou c8 derrière ses propres pions.
> c5 | Ils attaquent la base de ta chaîne : d4.
? c3 | Soutiens la base. | Un petit pion. | Si d4 tombe, toute la chaîne s'écroule. Alors on la garde.
> Nc6 Nf3 Qb6 | Encore de la pression sur d4, et sur b2.
? a3/Be2 | Prépare b4, ou développe. | Un pion de bord prend la case b4. | a3 est très joué : b4 gagnerait de l'espace à l'aile dame.
! Bd3 | Possible : c'est le gambit Milner-Barry, il a sa leçon. Ici, on veut garder d4.
> Nh6 b4 cxd4 cxd4 Nf5 | Le cavalier rejoint la pression sur d4.
? Bb2 | Défends d4 encore une fois. | Le fou c1 a une petite case. | d4 tient. Ton avantage d'espace restera.
> Bd7 | Tout le monde regarde d4. Mais ton pion e5 te donne une aile roi toute libre.
? g4 | Leur meilleur défenseur de d5 et d4 est en f5. | Un pion chasse le cavalier. | Il doit reculer, et d4 respire. L'espace sert à cela : tu avances quand ils sont serrés.
> Nfe7 | Il retourne dans la foule.
? Nc3 | Termine ton développement. | Le cavalier b1 sort enfin. | Plan : Ca4 pour gêner la dame et viser c5, Fd3, puis le roi en f1 ou au roque court.
q Quel est leur plus gros souci dans cette structure ? | Le pion e6 enferme le fou c8. Tant que la chaîne d4-e5 tient, il joue avec une pièce de moins.
+ Le fou c8, enfermé par ses propres pions
- Leur pion a7 est faible | Il ne craint rien.
- Leur roi est déjà attaqué | Pas encore : d'abord l'espace, ensuite l'attaque.

# w-caro | Contre la Caro-Kann : l'avance | 3.e5 Ff5 et le jeu calme de Short.
@ e4 c6 d4 d5 | Même idée que la française, mais leur fou c8 n'est pas enfermé.
? e5 | Prends l'espace. | Avance le pion e. | Ils vont sortir leur fou avant de jouer ...e6.
> Bf5 | Comme prévu.
? Nf3/h4/Nc3 | Développe simplement. | Le cavalier roi. | Le système Short : Cf3, Fe2, roque. Peu de théorie, un petit plus durable.
> e6 Be2 c5 | Ils attaquent la chaîne.
? Be3/O-O | Soutiens d4. | Le fou c1 vient aider. | Ici on peut même prendre en c5 au bon moment.
> cxd4 Nxd4 | Ton cavalier attaque leur fou f5.
q Dans l'avance, où sont les blancs mieux ? | Le pion e5 gêne le cavalier g8 et donne de la place à l'aile roi : c'est là que tu joueras, avec f4 ou g4.
+ À l'aile roi, grâce au pion e5
- Sur la colonne a
- En finale de pions

# w-scandi | Contre la scandinave | 2.exd5 et gagner du temps sur la dame.
@ e4 d5 | Le centre est attaqué au premier coup.
? exd5 | Prends. | Le pion e4 capture. | Simple.
> Qxd5 | La dame sort tôt.
? Nc3 | Développe en l'attaquant. | Le cavalier b1. | Un temps gagné, gratuitement.
> Qa5 | Elle se range.
? d4 | Prends le centre. | Le pion d avance de deux cases. | Tu as le centre et une pièce d'avance.
> Nf6 Nf3 Bf5 | Leur fou sort, puis ...e6 et ...c6.
? Bc4/Bd2/Ne5 | Développe avec une idée. | Le fou f1, ou celui qui menace Cd5. | Fc4 et Fd2 vont ensemble : Cd5 découvrira une attaque sur la dame a5.
> e6 Bd2 c6 | La dame garde une porte de sortie en d8 ou c7.
? Qe2/Nd5 | Soutiens le centre et prépare le roque. | La dame, une case devant le roi. | De2 et O-O-O : la tour arrive en d1 derrière d4, et la poussée d5 plane en permanence.
> Bb4 O-O-O Nbd7 | Ils ont une position solide mais sans espace.
q Quel plan suivre maintenant ? | Tu as le centre et un fou à chasser : g4 et Ce5 gagnent du terrain, d5 ouvre le jeu si leur roi reste au centre.
+ g4 et Ce5, avec la rupture d5 en réserve
- Échanger toutes les pièces | Moins de pièces, c'est justement ce qu'ils veulent : ils manquent de place.
- Attaquer sur la colonne a | Ton roi est à côté !

# w-scandi-nf6 | Scandinave avec 2...Cf6 | Ne pas s'accrocher au pion.
@ e4 d5 exd5 Nf6 | Ils reprendront avec le cavalier.
? d4 | Développe plutôt que garder le pion. | Le pion d avance de deux cases. | Le pion d5 reviendra aux noirs, mais tu prendras le centre.
> Nxd5 | Voilà.
? Nf3/c4 | Continue. | Un cavalier, ou le pion qui chasse. | Avec c4 plus tard, tu gagneras du temps.
> g6 c4 Nb6 | Le cavalier n'est pas très heureux en b6.
? Nc3 | Développe. | Le cavalier b1. | Plus d'espace, plus de centre. Surveille juste d4.
> Bg7 | Le fou vise d4. L'autre fou, en c8, rêve d'aller en g4 clouer ton cavalier.
? h3/Be3/Be2 | Enlève-lui son rêve. | Un tout petit pion, à droite. | Sans ...Fg4, d4 est solide. C'est un temps bien dépensé.
> O-O Be3 Nc6 | Ils appuient encore sur d4.
? Qd2/Be2 | Relie tes pièces. | La dame soutient e3 et lorgne h6. | S'ils jouent ...e5, tu réponds d5 : le cavalier c6 recule et ton centre avance.
@ e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 | Quatre joueurs sur dix clouent plutôt ton cavalier.
? c4 | Chasse avec gain de temps. | Le pion c avance de deux cases. | Le cavalier quitte le centre, et c4-d4 forment un duo.
> Nb6 | En b6, il attend c5 pour se plaindre.
? Be2/c5 | Décloue tranquillement. | Le fou f1. | Ensuite O-O, Cc3, b3 pour tenir c4. L'espace est à toi, ne le gaspille pas.
> e6 O-O Be7 Nc3 O-O | Position type : tu as le centre, ils ont le siège.
q Quand pousser d5 ? | d5 ouvre les lignes. Il faut que tes pièces en profitent avant les leurs : tour en d1, fou en e3 d'abord.
+ Quand tes tours et tes fous sont prêts à profiter des lignes ouvertes
- Tout de suite, quoi qu'il arrive | Trop tôt, le pion s'échange et l'avantage s'évapore.
- Jamais, il faut garder d4 | Alors ils finiraient par l'attaquer.

# w-pirc | Contre la Pirc et la Moderne | 4.Fe3 et Dd2 : l'attaque 150.
@ e4 d6 d4 Nf6 | Les noirs te laissent le centre pour l'attaquer plus tard.
? Nc3 | Protège e4. | Le cavalier b1. | Prends ce qu'on te donne.
> g6 | Leur fou ira en g7.
? Be3/f4/Nf3 | Choisis un dispositif d'attaque. | Le fou c1, avec Dd2 et Fh6 en tête. | L'attaque 150 : Fe3, Dd2, Fh6, puis h4. La même recette que contre le Dragon.
> c6 Qd2 | La dame soutient Fh6.
> b5 | Ils cherchent du jeu à l'aile dame.
? Bd3/f3 | Consolide e4. | Le fou f1, ou un petit pion. | Ensuite Cf3, Fh6, et leur roi n'est à l'aise nulle part.
> Bg7 Nf3 O-O | Ils ont fini par roquer du côté où tu regardes.
? Bh6 | Échange le gardien. | Le fou e3 va plus loin. | Sans le fou g7, les cases noires autour du roi deviennent des portes ouvertes.
> Nbd7 | Ils préparent ...e5.
? h4/e5/Bxg7/O-O/O-O-O | Attaque, ou frappe au centre. | Le pion h part au front. | h4-h5 ouvre la colonne pour ta tour. Et e5 chasse le cavalier qui garde h7.
@ e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 Ng4 | Un sur trois saute sur ton fou.
? Bg5 | Garde-le, il est précieux. | Le fou esquive d'une diagonale. | Le cavalier g4 est maintenant dans le vide : h3 va le chasser.
! O-O-O | Tu lui donnes ton fou de cases noires. Sans lui, plus de Fh6 !
> h6 Bh4 g5 Bg3 | Ils gagnent des temps... en ouvrant leur propre roi.
q Pourquoi es-tu mieux ? | Les pions h6 et g5 ne reculeront plus : h4 ouvrira la colonne, et leur roi n'a plus de maison à droite.
+ Leur aile roi est trouée, et h4 va l'ouvrir
- Ton fou en g3 attaque leur dame | Non, il regarde e5 et d6.
- Leur cavalier g4 est cloué | Il est libre, simplement mal placé.

# w-alekhine | Contre l'Alekhine | 1...Cf6 : le cavalier provocateur.
@ e4 Nf6 | Le cavalier invite tes pions à avancer... pour les attaquer ensuite.
? e5 | Accepte l'invitation. | Avance le pion e. | Il doit bouger encore.
> Nd5 | Au centre.
? d4 | Prends l'espace. | Le pion d avance de deux cases. | Pas trop de pions à la fois : deux suffisent.
> d6 | Ils attaquent ta pointe.
? Nf3 | Soutiens e5. | Le cavalier roi. | La variante moderne : solide, sans se surétendre.
> Bg4 Be2 e6 O-O Be7 | Ils se développent derrière.
? c4/h3 | Chasse le cavalier au bon moment. | Le pion c avance. | Avec c4, puis Cc3, tu as un bel avantage d'espace.
> Nb6 Nc3 O-O | Tout est en place. Ton centre est plus grand, le leur doit réagir.
? Be3/h3/exd6 | Soutiens d4 et c5 d'un seul coup. | Le fou c1. | Fe3 prépare c5 et surveille d4 : c'est la pièce qui tient la maison.
> Nc6 | Ils pressent d4 encore.
? exd6 | Clarifie au bon moment. | Le pion e prend. | Plus de cible en e5. Il te reste l'espace, et la poussée d5.
> cxd6 | La structure est fixée.
? d5/b3 | Gagne un temps sur le cavalier. | Le pion d avance. | Le cavalier c6 est chassé et le fou e7 doit s'inquiéter : tes pièces respirent mieux.
q Quel est ton atout durable contre l'Alekhine ? | Tout le jeu des noirs consiste à te faire trop avancer. Deux ou trois pions bien soutenus, et leurs cavaliers cherchent une chaise.
+ L'espace, à condition de soutenir tes pions
- Le plus grand nombre de pions poussés possible | C'est exactement ce qu'ils espèrent !
- Le cavalier b6 est en prise | Non, il est juste mal assis.

# w-philidor | Contre la Philidor | 2...d6 : un peu passif.
@ e4 e5 Nf3 d6 | e5 est défendu, mais le fou f8 est enfermé.
? d4 | Attaque e5 encore. | Le pion d avance de deux cases. | Tu prends l'initiative.
> exd4 | Ils abandonnent le centre.
? Nxd4/Qxd4 | Reprends. | Le cavalier, ou la dame. | Tu as plus d'espace et de liberté.
> Nf6 Nc3 Be7 | Un mur un peu serré.
? Be2/Bf4/Bc4/g3 | Développe tranquillement. | N'importe quel fou, sur une diagonale utile. | Roque et profite de l'espace. Rien ne presse.
@ e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 O-O | Voici un plan complet, facile à retenir.
? Qd2 | Libère la dernière rangée. | La dame, une case en avant. | Le grand roque arrive, et la dame soutient f4 et h6.
> Nc6 | Développement naturel.
? O-O-O | Mets la tour sur la colonne d. | Le grand roque. | Leur pion d6 a maintenant une tour en face. Il ne peut plus avancer facilement.
> Re8 | Ils attendent.
? f3/Nxc6/Kb1 | Verrouille e4 avant d'attaquer. | Un petit pion. | f3 tient e4 et prépare g4, h4 : les pions partent à l'assaut du roque court.
q Pourquoi le grand roque est-il bon ici ? | Rois de côtés opposés, plus d'espace, et une tour en d1 qui cloue leur jeu sur d6 : tu attaqueras avant eux.
+ La tour vise d6 et tes pions de l'aile roi peuvent charger
- Parce que le roi blanc est attaqué au centre | Il ne risquait rien.
- Pour jouer la finale plus vite | Au contraire, on garde les pièces !

# w-petroff | Contre la Petroff | 2...Cf6 : la symétrie piégeuse.
@ e4 e5 Nf3 Nf6 | Au lieu de défendre e5, ils attaquent e4.
? Nxe5 | Prends. | Le cavalier capture le pion. | Et maintenant, attention à la suite.
> d6 | Le bon ordre : chasser le cavalier d'abord.
? Nf3 | Recule. | Il revient d'où il vient. | Ils vont récupérer le pion en e4.
> Nxe4 | Matériel égal.
? d4/Nc3 | Prends le centre, ou échange. | Le pion d avance de deux cases. | d4 est classique. Cc3 suivi de dxc3 et du grand roque est très à la mode.
@ e4 e5 Nf3 Nf6 Nxe5 Nxe4 | Et si les noirs prennent trop vite ?
? Qe2 | Punis. | Ta dame attaque le cavalier, sur la colonne du roi. | S'il bouge, Cc6 à la découverte gagne la dame !
* surprised
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 | La grande ligne. Leur cavalier e4 est beau. Ton travail : le déloger.
? Bd3 | Regarde e4 et h7. | Le fou f1. | Une pièce sortie, une question posée au cavalier.
> Nc6 | Ils attaquent d4 à leur tour.
? O-O | Roque d'abord. | Mets ton roi à l'abri. | La tour arrive en e1 : la colonne e ouverte profite au premier roqué.
> Be7 | Eux aussi vont roquer.
? c4/Re1/Nbd2 | Attaque le soutien de e4. | Le pion c avance. | Si d5 disparaît, le cavalier e4 n'a plus de chaise. Cxd5, Cc3, Te1 : tout vise la même case.
q Dans la Petroff, qu'est-ce qui décide la partie ? | Matériel égal, structure égale : seul le cavalier e4 est différent. S'il doit partir, tu gagnes du temps et la colonne e.
+ Le sort du cavalier noir en e4
- La course des pions a et h | Le jeu est au centre.
- Un mat rapide en f7 | Leur position est trop saine.

# w-nimzowitsch | Contre 1...Cc6 | La défense Nimzowitsch : du centre, et du calme.
@ e4 Nc6 | La défense Nimzowitsch. Elle surprend, mais ne fait pas peur.
? d4/Nf3 | Prends le centre. | Le pion d avance de deux cases. | Un principe suffit contre une ouverture rare.
> d5 | Ils frappent.
? e5/Nc3 | Gagne de l'espace, ou développe. | Avance le pion e. | Le cavalier c6 gêne son propre pion c.
> Bf5 c3 e6 | Une sorte de française avec un cavalier mal placé : ...c5 n'est plus possible.
? Nf3/Be3/Nd2/Ne2 | Développe derrière ta chaîne. | Le cavalier roi. | Comme ...c5 ne vient pas, d4 est tranquille. Tu peux jouer lentement.
> Nge7 | Ce cavalier veut aller en g6.
? Nh4 | Demande son avis au fou f5. | Le cavalier va au bord, pour une bonne raison. | Le fou ou la case g6 : ils perdent quelque chose. Avec f4 ensuite, l'aile roi est à toi.
q Que faire contre une ouverture inconnue ? | Le centre, les pièces, le roque. Ces trois verres-là se boivent avec tout.
+ Appliquer les principes simples
- Chercher un mat immédiat
- Copier les coups de l'adversaire

# w-french-autrement | Française : s'il joue autre chose | ...Fd7, ...cxd4 et ...c4 : leurs trois détours.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 | Le fou enfermé sort d'une case, pour laisser la place à une tour en c8.
? Be2/a3/Bd3 | Développe sans rien promettre. | Le fou roi, modestement. | Fe2 garde d4 sous l'œil de ta dame. Sur Fd3, le cavalier f5 deviendrait gênant.
> Nge7 O-O cxd4 cxd4 Nf5 | Le cavalier vise d4. Voilà tout leur jeu.
? Nc3 | Laisse-les regarder d4 et sors ta pièce. | Le cavalier b1 a retrouvé sa case. | Depuis l'échange, c3 est libre. Suite : Rh1, puis g4 pour chasser f5.
* g:g2g4 r:f5
@ e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 Bb4+ | Un sur dix échange tout de suite et donne un échec.
? Nc3/Nd2 | Couvre en développant. | Le cavalier prend la case libérée. | L'échange en d4 t'a rendu c3. Leur fou va devoir partir ou se donner.
> Ne7 | Ils préparent ...Cbc6.
? Bd3/a3/Nf3 | Vise leur futur roque. | Le fou f1, sur la grande diagonale. | Fd3, Cf3, O-O : leur fou b4 a quitté l'aile roi, et c'est elle que tu regardes.
q Pourquoi ...cxd4 trop tôt t'aide-t-il ? | Tant que le pion c3 est là, ton cavalier b1 cherche une place. Dès qu'il disparaît, la meilleure case est libre.
+ Il libère la case c3 pour ton cavalier
- Il double tes pions | Tu reprends du pion c vers le centre : rien de doublé.
- Il ouvre la colonne e | Non, c'est la colonne c.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 | Ils empêchent b4 et ferment l'aile dame.
? Nbd2/Be2/g3 | Prépare la cassure b3. | Le cavalier b1, juste devant ta dame. | La pression sur d4 a disparu ! Tu peux t'occuper de tout le reste.
> Na5 | Il garde b3.
? Be2/Rb1/h4/g3 | Va jouer là où tu as de l'espace. | Le fou libère le roque. | O-O, Te1, Cf1-g3 : centre fermé, attaque à l'aile roi. La recette classique.

# w-caro-autrement | Caro-Kann : s'il joue autre chose | 3...c5, 3...e6, 4...h6 et le mur ...Cd7, ...Ce7.
@ e4 c6 d4 d5 e5 c5 | Ils jouent ...c6 puis ...c5 : un temps offert, mais la chaîne est attaquée.
? dxc5/c3/Nf3 | Accepte ce pion, même pour un moment. | Le pion d prend. | Ils devront courir après. Pendant ce temps, tu te développes.
> Nc6 | Ils visent e5.
? Nf3/Bb5 | Développe en protégeant. | Le cavalier roi, ou un clouage. | e5 tient. S'ils jouent ...Fg4, Fb5 cloue et le pion c5 reste une épine.
> e6 | Ils veulent reprendre en c5.
? Be3 | Fais-les travailler. | Le fou c1 soutient c5. | Pour regagner le pion, ils doivent perdre encore du temps. Même s'ils y arrivent, la case d4 est à toi.
@ e4 c6 d4 d5 e5 e6 | Trois pas en arrière : c'est une française où ils perdront un temps à jouer ...c6-c5.
? Nf3/c3/Bd3 | Développe : leur fou c8 est enfermé. | Le cavalier roi. | Tu as une française d'avance avec un coup gratuit. Un cadeau de la maison.
> c5 | Le voilà, ce temps perdu.
? c3 | Même réflexe que contre la française. | Soutiens d4. | Suite : Fd3, O-O, et tu joues les plans que tu connais déjà.
@ e4 c6 d4 d5 e5 Bf5 Nf3 h6 | Ils préparent une cachette en h7 pour leur fou.
? Nh4/Be2/c3 | Avant ...e6, le fou n'est pas encore à l'abri. | Un cavalier au bord, pour chasser. | Il doit bouger encore. Sur ...Fh7, tu joues e6 ! et leur aile roi reste figée.
> Bd7 | La retraite la plus sage.
? Bd3/c4/c3/Nf3 | Occupe la diagonale abandonnée. | Le fou f1. | Le fou d7 n'a plus d'avenir : tu as gagné la diagonale qui faisait tout l'intérêt de leur défense.
@ e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 | Le grand classique : un mur bien rangé, sans ...c5.
? Nbd2/c3/a4/Nh4 | Un cavalier manque à l'appel. | Le cavalier b1. | Il ira en b3 : de là, il surveille c5 et rend leur poussée libératrice pénible.
> h6 Nb3 | La case c5 est sous clé.
q Quel est ton plan à long terme ici ? | Sans ...c5, ils étouffent. Tu prends de la place à l'aile dame avec a4-a5, ou à l'aile roi avec Ce1 et f4.
+ Empêcher ...c5, puis gagner de l'espace d'un côté
- Échanger e5 contre d6 | Tu leur rendrais de l'air.
- Sacrifier vite en e6 | Rien n'est prêt pour ça.

# w-scandi-autrement | Scandinave : s'il joue autre chose | ...Dd8, les échecs en e5 et e6, le gambit ...c6.
@ e4 d5 exd5 Qxd5 Nc3 Qd8 | Un sur trois rentre à la maison. C'est sain, mais il a joué deux coups pour rien.
? d4/Nf3/Bc4 | Prends le centre entier. | Le pion d avance de deux cases. | Tu as un cavalier et un pion central d'avance.
> Nf6 Nf3 Bg4 | Le clouage, encore lui.
? h3 | Pose la question. | Un petit pion à droite. | S'ils prennent, ta dame se développe gratuitement et tu gardes les deux fous.
> Bh5 | Il s'accroche.
? g4 | Chasse-le jusqu'au bout. | Encore un pion. | Leur roi est loin de profiter de cette avance. Et la case e5 attend ton cavalier.
> Bg6 | Coincé.
? Ne5 | Saute au centre. | Le cavalier f3. | Menace : Cxg6, h4-h5, ou Fg2 contre b7. Leurs trois premiers coups n'ont servi à rien.
@ e4 d5 exd5 Qxd5 Nc3 Qe5+ | L'échec qui démange les doigts : un joueur sur six.
? Be2 | Bloque en développant. | Le fou f1 d'une case. | Prochain coup : Cf3 ou d4, et la dame repart. Tu gagnes un temps de plus.
> Bg4 | Ils échangent, ou croient clouer.
? d4 | Attaque la dame avec un pion. | Le pion d avance de deux cases. | Le fou c1 s'ouvre aussi. Tes coups font deux choses, les leurs une seule.
> Bxe2 | Ils échangent.
? Ngxe2 | Reprends en développant. | Le cavalier g1. | Trois pièces et un centre contre une dame seule. Roque, Ff4, puis Cb5 : c7 tremble.
@ e4 d5 exd5 Qxd5 Nc3 Qe6+ Be2 Qg6 | Elle vise g2. Faut-il avoir peur ?
? Nf3 | Non ! Laisse le pion. | Développe le cavalier roi. | Une dame qui mange g2 toute seule se perd souvent en route.
> Qxg2 Rg1 Qh3 | Un pion. Mais compte les pièces sorties de chaque côté.
? Rg3/d4 | Chasse encore. | La tour attaque la dame. | Tour active, d4, Ce5 : leur roi est au centre et rien n'est sorti. Ce pion coûte très cher.
@ e4 d5 exd5 c6 | Un gambit : ils offrent un pion pour un développement rapide.
? dxc6 | Prends, c'est correct. | Le pion d5 capture. | Tu as un pion de plus. Sois simplement prudent.
> Nxc6 | Leur cavalier est bien placé, voilà ce qu'ils ont acheté.
? Nf3/Nc3/Bc4 | Développe : rien d'autre. | Un cavalier vers le centre. | Quand on a un pion de plus, chaque coup calme rapproche de la victoire.
> e5 | Ils prennent le centre.
? d3/Nc3/Bb5 | Une digue suffit. | Un petit pion devant. | Fe2, O-O, puis Te1 : leur centre devra être défendu, ton pion en plus restera.
@ e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Nc6 | Dans la version 2...Cf6, ce cavalier bouche le pion c.
? c4/Bb5/Be2 | Chasse, tu vas gagner du temps deux fois. | Le pion c avance. | Le premier cavalier part. L'autre suit.
> Nb6 | Et maintenant ?
? d5 | Le deuxième coup de balai. | Le pion d avance. | Le cavalier c6 doit courir aussi. Tu bâtis un grand centre pendant qu'ils déménagent.

# w-pirc-autrement | Pirc et Moderne : s'il joue autre chose | ...e5, ...Cc6, ...e6 et 1...g6.
@ e4 d6 d4 e5 | Ils invitent les dames à sortir très tôt.
? Nf3/Ne2/Nc3/d5 | Garde les dames, garde la tension. | Le cavalier attaque e5. | Tu arrives dans une Philidor, une vieille connaissance un peu passive pour eux.
! dxe5 | Jouable, mais après ...dxe5 et Dxd8+, la partie devient plate. Tu vaux mieux que ça.
> exd4 Nxd4 Nf6 Nc3 | Un centre à toi, et la suite est dans la leçon Philidor.
@ e4 d6 d4 Nf6 Nc3 Nc6 | Un cavalier juste devant ton pion d.
? d5/Nf3/Be3/Bb5 | Chasse-le ! | Le pion d avance. | Il doit rebondir sur une case pire.
> Ne5 | Il croit trouver un perchoir.
? f4 | Fais tomber la chaise. | Le pion f avance de deux cases. | Trois pions en ligne et une pièce noire qui recule encore.
> Ng6 | Au bout du voyage, il est rangé derrière ses pions.
? Bd3/Nf3/Be3 | Développe derrière ce beau mur. | Un fou ou un cavalier. | Suite : Cf3, O-O, puis e5 quand tout est prêt. Pas trop tôt : un pion avancé sans soutien se fait manger.
@ e4 d6 d4 e6 | Une petite maison à deux pions. Aucune menace.
? Nf3/Nc3/c4/Bd3/f4 | Prends la place qu'on te laisse. | Le cavalier roi. | Fd3, O-O, puis c4 : un grand centre soutenu, et tu attends leur rupture ...d5 ou ...e5.
> Nf6 Bd3 | e4 est gardé.
q Que fais-tu contre un adversaire qui ne prend pas d'espace ? | Pas de précipitation : on finit le développement, puis on ouvre le jeu quand tout le monde est prêt.
+ Finir le développement, puis ouvrir le centre
- Attaquer avec deux pièces | Une position serrée est solide, elle ne casse pas toute seule.
- Attendre une erreur sans rien faire | L'espace se perd si on ne s'en sert pas.
@ e4 g6 | La Moderne : le fou d'abord, le cavalier plus tard.
? d4/Nc3 | Le centre est libre. | Le pion d avance de deux cases. | Rien ne l'interdit.
> Bg7 | Leur seul projet pour l'instant.
? Nc3/Nf3/c3 | Soutiens e4. | Le cavalier dame. | On retrouve le même plan que contre la Pirc.
> d6 | Tout est encore possible.
? Be3/f4/Nf3 | Même dispositif. | Le fou c1. | Fe3, Dd2, f3 ou Cf3, O-O-O. Un seul plan pour deux ouvertures : pratique.
> a6 | Ils vont jouer ...b5.
? Qd2/Nf3/f3/a4/h4 | Continue, sans t'affoler. | La dame, derrière le fou. | S'ils poussent ...b5, f3 puis h4-h5. Leur cavalier g8 dort encore : tu es en avance.

# w-alekhine-autrement | Alekhine : le cavalier choisit mal sa case | 2...Ce4 et 3...Cc6 : deux cavaliers en péril.
@ e4 Nf6 e5 Ne4 | Un joueur sur dix s'installe au milieu, sans permission.
? d3/d4 | Pose-lui une question. | Un pion d'une seule case, c'est le plus simple. | d3 chasse tout de suite. d4 est fort aussi : le cavalier manque de cases.
> Nc5 | Il trouve une sortie.
? d4 | Encore ! | Le même pion avance. | Il a joué quatre coups, tu as deux pions au centre.
> Ne4 | Il revient. Et là, il n'y a plus de sortie.
? f3 | Referme la porte. | Un petit pion l'attaque. | Toutes ses cases sont prises : le cavalier est perdu.
* happy r:e4
> e6 | Il laisse le cavalier et prépare ...Dh4+.
? fxe4 | Prends, tu as bien compté. | Le pion f capture. | Sur ...Dh4+, le roi va en d2 et reste à l'abri. Une pièce de plus, ça vaut une promenade.
@ e4 Nf6 e5 Ne4 d4 e6 | Attention : ici ils ont déjà joué ...e6. La dame peut aller en h4.
? Nh3/Bd3 | Surtout pas f3 ! Couvre d'abord h4 ou développe. | Un cavalier vers l'aile roi. | Le cavalier e4 n'est pas sauvé pour autant : la menace f3 devient réelle.
! f3 | ...Dh4+ ! Et sur g3, le cavalier prend, tout s'effondre. Le bon coup au mauvais moment.
@ e4 Nf6 e5 Nd5 d4 Nc6 | Il développe, mais il a deux cavaliers devant tes pions.
? c4 | Le premier part. | Le pion c avance. | Chaque pas gagne un temps.
> Nb6 | Il est en b6, l'autre en c6. Vois-tu le rouleau ?
? d5 | Le deuxième part aussi. | Le pion d avance. | S'il prend e5, il va regretter sa gourmandise.
> Nxe5 | Un pion...
? c5 | ... contre un cavalier ! | Le pion c attaque b6. | Le cavalier b6 n'a presque plus de cases.
> Nbc4 | Les deux cavaliers se tiennent par la main.
? f4/Qd4 | Sépare-les. | Le pion f attaque celui de e5. | Si l'un bouge, l'autre tombe. Une pièce pour un pion !
* happy
q Quelle règle retenir contre l'Alekhine ? | Un pion qui avance en attaquant gagne un temps. Un pion qui avance pour avancer devient une cible.
+ Avancer un pion quand il chasse une pièce
- Avancer tous ses pions le plus vite possible | Là, l'Alekhine a gagné son pari.
- Ne jamais avancer les pions | Tu laisserais au cavalier la plus belle case.

# w-alekhine-autrement-2 | Alekhine : ...e6, ...dxe5, ...Cc6 et ...g6 | Les défenses sérieuses, une par une.
@ e4 Nf6 e5 Nd5 d4 e6 | Une française bizarre, avec un cavalier déjà en d5.
? c4/Nf3/Bd3 | Déloge-le. | Le pion c. | Tu obtiens l'espace d'une française sans qu'ils attaquent ta chaîne.
> Nb6 Nf3 d6 | Ils grattent e5.
? Nc3/exd6/Bd3 | Développe. | Le cavalier dame. | Fd3, O-O, puis exd6 au bon moment. Leur fou c8 regarde toujours un mur.
@ e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 | Ils échangent tout de suite.
? Nxe5 | Reprends avec la pièce. | Le cavalier au centre. | Un cavalier en e5 domine leur camp. Le pion d4 le soutiendra.
> Nd7 | Ils veulent l'échanger. Le sacrifice en f7 existe, mais il ne gagne pas de force : gardons la tête froide.
? Nf3/Nxd7/Nxf7 | Une retraite, parce qu'ils sont à l'étroit. | Le cavalier recule d'où il vient. | Quand l'adversaire manque de place, évite les échanges : laisse-le se gêner tout seul.
> N7f6 c4 Nb6 | Ils ont changé de cavalier de garde.
? Nc3/h3/Be2/Bd3/c5 | Développe derrière c4 et d4. | Le cavalier dame. | Suite : h3 contre ...Fg4, Fe2, O-O. Plus d'espace et aucune faiblesse.
@ e4 Nf6 e5 Nd5 d4 d6 Nf3 Nc6 | Pression sur e5, mais regarde bien la position des cavaliers.
? c4/Bb5 | Chasse d'abord. | Le pion c. | Le cavalier va en b6 et laisse e6 sans surveillance.
> Nb6 | Et maintenant, un coup que personne n'attend.
? e6 | Offre un pion pour les étouffer. | Le pion e avance encore. | S'ils prennent du fou, d5 est une fourchette ! S'ils prennent du pion, leur aile roi est murée.
* surprised r:e6
! exd6 | Jouable et sage. Mais e6 ! pose un problème bien plus douloureux.
> fxe6 | La meilleure réponse. Deux pions e l'un derrière l'autre.
? Be3/Nc3/h4/Be2 | Développe : le blocage travaille pour toi. | Le fou c1 défend d4. | Le fou c8 et le fou f8 ne sortent pas. Vise g6 et h7 avec Fd3, h4-h5.
@ e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 | Un fianchetto pour attaquer e5 de loin.
? c4/Bc4 | Repousse le cavalier. | Le pion c, ou le fou vers f7. | Les deux gagnent un temps sur d5.
> Nb6 | Le fou va arriver en g7.
? exd6/h3/Be2 | Supprime sa cible. | Échange les pions. | Sans pion en e5, leur fou g7 frappera d4, bien défendu.
> cxd6 Nc3 Bg7 | La structure dite d'échange.
? h3 | Empêche leur seul coup actif. | Un petit pion préventif. | Sans ...Fg4, leur pression sur d4 s'essouffle. Fe3, Fe2, O-O, puis b3 et d5.

# w-philidor-autrement | Philidor : s'il joue autre chose | 3...Fg4 à la mode de l'opéra, 3...Cd7, ...f6 et ...c5.
@ e4 e5 Nf3 d6 d4 Bg4 | Un sur cinq cloue. Erreur célèbre depuis un soir d'opéra à Paris.
? dxe5 | Le clouage ne tient pas. | Prends en e5. | Sur ...dxe5, tu échanges les dames et e5 tombe.
> Bxf3 | Forcé, ou presque.
? Qxf3 | Reprends avec la dame. | Elle vise f7. | Tu as la paire de fous et une dame active.
> dxe5 | Matériel égal, développement pas du tout.
? Bc4 | Deux pièces visent f7. | Le fou f1. | Menace : mat en f7, tout simplement.
> Nf6 | Ils parent ce mat-là.
? Qb3 | Une autre double attaque. | La dame change de côté. | f7 et b7 en même temps. Ils ne peuvent pas tout garder.
> Qe7 | La défense de la partie de Morphy : si Dxb7, ...Db4+ force l'échange des dames.
? Nc3/Qxb7 | Développe encore plus fort. | Le cavalier dame. | Dxb7 gagne aussi un pion. Morphy, lui, a préféré garder les dames et l'attaque.
> c6 | b7 est défendu, maintenant.
? Bg5 | Encore une pièce ! | Le fou c1 cloue le cavalier. | Leur roi, leur fou f8 et leur tour h8 n'ont pas bougé. O-O-O arrive et tout est fini.
* happy
@ e4 e5 Nf3 d6 d4 Nd7 | La Hanham : solide, si l'on connaît le bon ordre des coups.
? Bc4/Nc3 | Vise f7. | Le fou f1. | Et tout de suite, un piège se dessine.
> Be7 | Le coup naturel, et une grosse erreur.
? dxe5 | Ouvre la diagonale de ta dame. | Prends en e5. | Le pion d4 disparaît : ta dame et ton fou se partagent maintenant deux belles lignes.
> dxe5 | Ils reprennent du pion. Aïe : le mieux était de rendre un pion.
? Qd5 | Un seul coup, un mat menacé. | La dame au milieu. | f7 est attaqué deux fois. Ils perdront au moins une pièce pour s'en sortir.
* happy r:f7
@ e4 e5 Nf3 d6 d4 f6 | Le petit pion qui affaiblit tout.
? Bc4/Nc3 | Occupe la diagonale ouverte. | Le fou f1. | Leur roque court est condamné tant que ce fou regarde g8.
> Nc6 | Ils continuent.
? h3/c3/O-O | Garde la pression, sans hâte. | Un coup qui évite ...Fg4. | c3, O-O, puis Ch4 et f4 : une position ouverte où leur roi n'a pas de toit.
@ e4 e5 Nf3 d6 d4 exd4 Nxd4 c5 | Ils chassent ton cavalier... en laissant un trou en d5.
? Nb3/Ne2/Nf3/Bb5+ | Recule en gardant un œil sur c5. | Le cavalier, en arrière à gauche. | Le pion d6 ne pourra plus jamais être défendu par un pion.
> Nc6 Nc3 Nf6 | Ils se développent bien, mais la faiblesse reste.
? Bf4/Bg5/Be2 | Vise d6. | Le fou c1. | Dd2, O-O-O : trois pièces sur un seul pion. Ou Cd5, la case qu'ils t'ont offerte.
q Quelle est la faute de fond derrière ...c5 ? | Un pion ne recule pas. d6 devient arriéré et d5 un avant-poste pour ton cavalier.
+ Elle laisse d6 faible et d5 sans défense
- Elle ouvre la diagonale de leur dame | Ce n'est pas une faute, ça.
- Elle perd un pion tout de suite | Non : le prix se paie lentement.

# w-petroff-autrement | Petroff : s'il joue autre chose | ...Cxe4, ...De7, ...Fc5 et le Stafford ...Cc6.
@ e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 d5 | Après De2, un sur deux défend son cavalier ainsi.
? d3 | Attaque la pièce clouée. | Un petit pion. | Elle ne peut pas partir : la dame est derrière.
> Qe7 | La seule façon de limiter les dégâts.
? dxe4 | Prends. | Le pion d. | Ils vont prendre ton cavalier e5, et on compte.
> Qxe5 | Pièce contre pièce.
? exd5 | Un pion de plus. | Le pion e prend d5. | Un pion d'avance. Échange les dames si on te le propose : la finale est bonne.
@ e4 e5 Nf3 Nf6 Nxe5 Qe7 | Un sur quatre attaque ton cavalier avec la dame.
? d4/Nf3 | Soutiens-le. | Le pion d avance de deux cases. | Leur dame bouche le fou f8 : tu gagnes du temps gratuitement.
> d6 | Ils insistent.
? Nf3 | Retraite prévue. | Il revient chez lui. | Ils reprennent en e4, mais avec quelle pièce ?
> Qxe4+ | La dame. Elle va le regretter.
? Be2 | Bloque et prépare le roque. | Le fou d'une case. | Ensuite O-O, Te1 : la dame est sur la même colonne que son roi.
> Bg4 | Ils développent en apparence.
? O-O | Laisse la tour parler. | Mets ton roi à l'abri. | Te1 et Cg5 ou Cc3 suivent : chaque coup attaque la dame. Leur roi n'a pas le temps de roquer.
@ e4 e5 Nf3 Nf6 Nxe5 Bc5 | Un piège : ils voudraient que tu prennes f7.
? d4 | Garde ton pion et gagne un temps. | Le pion d attaque le fou. | Un pion de plus et tout le centre. Qui a piégé qui ?
! Nxf7 | ...Fxf2+ ! puis ...Cxe4+ : ils récupèrent tout avec une belle attaque. C'était leur souhait.
> Bb6 | Le fou se range.
? Nc3/Bc4 | Développe avec un pion d'avance. | Le cavalier dame. | Fe3, O-O : rien à calculer, tout à gagner.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 | Le gambit Stafford, vedette des parties rapides. Objectivement faible, mais plein d'embûches.
? Nxc6 | Prends, il n'y a pas de raison d'avoir peur. | Le cavalier capture c6. | Un pion de plus. Maintenant, joue lentement et regarde f2 à chaque coup.
> dxc6 | Leurs lignes s'ouvrent.
? d3/Nc3 | Protège e4 sans avancer. | Un petit pion. | Le pion tient, et ton fou f1 peut sortir.
! e5 | Le coup naturel ! Mais ...Ce4 arrive, et si tu chasses par d3, ...Fc5 gagne. Reste au chaud.
> Bc5 | Tout vise f2.
? Be2 | Le coup calme qui casse leurs pièges. | Le fou roi, d'une case. | La case g4 est surveillée et le roque arrive.
! Bg5 | Le piège célèbre : ...Cxe4 ! et si tu prends la dame, ...Fxf2+ et ...Fg4 mat.
* r:f2 g:e2g4
> Ng4 | Ils foncent quand même.
? Bxg4 | Échange l'attaquant. | Le fou prend. | Un attaquant de moins, c'est la moitié du gambit qui part.
> Qh4 | Double menace : le mat en f2, et ton fou.
? Qf3 | Une défense qui attaque. | La dame couvre f2. | Sur ...Fxg4, Dg3 échange les dames : il te reste un pion de plus et aucun souci.

# w-nimzowitsch-autrement | Contre 1...Cc6 : s'il joue autre chose | 2...e5, 2...Cf6 et 2...e6.
@ e4 Nc6 d4 e5 | Un sur cinq frappe avec le pion e.
? d5/Nf3/dxe5 | Avance, avec un temps. | Le pion d attaque le cavalier. | Cf3 mène à l'écossaise, bien aussi. d5 gagne de l'espace tout de suite.
> Nd4 | Un joueur sur trois saute là. Regarde ses cases de retour.
? c3 | Il n'y en a pas de bonne ! | Un petit pion l'attaque. | Il est pris au piège au milieu de ta cave.
* happy r:d4
> Nb5 | Il file au seul endroit qui reste.
? Bxb5 | Et ton fou l'attendait. | Le fou f1 prend. | Une pièce entière en six coups. Développe et échange tranquillement.
@ e4 Nc6 d4 e5 d5 Nce7 | La bonne retraite, vers g6.
? Nf3/c4/Nc3/h4 | Attaque e5. | Le cavalier roi. | Ils doivent défendre un pion, tu développes.
> Ng6 | Le cavalier garde e5.
? h4/c4/Be3/Nc3 | Demande-lui s'il est bien, là. | Le pion h avance. | h5 le chasserait et e5 tomberait. S'ils bloquent par ...h5, la case g5 est à toi.
> h5 Bg5 | Ton fou s'installe pour longtemps.
q Structure fermée, pion en d5 : où joues-tu ? | On joue du côté où pointe sa chaîne. d5 pointe vers l'aile dame : c4-c5, c'est la rupture.
+ À l'aile dame, avec c4 puis c5
- Je pousse d6 | Le pion serait seul et perdu.
- J'attends que le centre s'ouvre | C'est à toi de choisir où ouvrir.
@ e4 Nc6 d4 Nf6 | Deux cavaliers devant deux pions : tu connais la chanson.
? d5/e5 | Chasse le premier. | Le pion d avance. | Et l'autre suivra.
> Ne5 | Comme prévu.
? f4 | Continue. | Le pion f. | Il doit encore bouger.
> Ng6 | Il cherche l'ombre.
? e5 | Le second maintenant. | Le pion e avance. | Trois pions devant, deux cavaliers en fuite. Développe vite pour soutenir tout ce monde.
@ e4 Nc6 d4 e6 | Ils préparent ...d5 : une française avec le pion c bouché.
? Nf3/Nc3/d5/c3 | Développe. | Le cavalier roi. | Ils ne pourront pas attaquer d4 par ...c5 : c'est tout le charme de la chose.
> d5 | Ils y vont.
? e5/Nc3/Nbd2/Bd3 | Ferme. | Avance le pion e. | Une française sans contre-jeu. c3, Fd3, O-O, h4 : prends ton temps à l'aile roi.
> f6 | Leur seule rupture.
? c3/Bb5/Bd3 | Soutiens ton centre, ne prends pas. | Un petit pion solide. | S'ils prennent en e5, ton cavalier reprend et domine. e6 devient faible sur la colonne e.

# w-owen | Contre 1...b6 et 1...a6 | Les défenses du bord : prends tout le centre, garde e4.
@ e4 b6 | La défense Owen : le fou ira en b7 regarder e4.
? d4/Nc3/Nf3 | Le centre est à toi. | Le pion d avance de deux cases. | Deux pions côte à côte, et rien ne les attaque encore.
> Bb7 | Le voilà.
? Bd3/Nc3/Nd2 | Protège e4 avec une pièce utile. | Le fou f1. | Il garde e4, et vise h7 pour plus tard. Tout leur plan est d'attaquer ce pion.
> e6 | Ils ouvrent la porte à l'autre fou.
? Nf3/Ne2/c4/Qe2 | Prépare le roque. | Le cavalier roi. | Développe naturellement. Tes pièces ont toutes de bonnes cases.
> c5 | Leur frappe principale.
? c3/O-O/d5 | Garde ton duo de pions. | Un petit pion en soutien. | S'ils prennent en d4, tu reprends du pion : le centre reste entier.
> Nf6 | Attaque sur e4.
? Qe2/Nbd2/e5 | Défends sans bloquer personne. | La dame devant le roi. | De2 soutient e4 et prépare e5, au moment où le cavalier n'aura plus de bonne case.
> d6 O-O | Un centre complet, un roi à l'abri.
q Quel est ton plan contre l'Owen ? | Leur fou b7 attend que le centre s'ouvre. Pousse e5 quand cela gagne un temps, et ton fou d3 regardera h7.
+ Garder e4 et d4, puis pousser e5 au bon moment
- Échanger e4 contre d5 rapidement | Tu ouvrirais la diagonale de leur meilleur fou.
- Attaquer le fou b7 | Il est bien gardé. Rends-le plutôt inutile.
@ e4 b6 d4 Bb7 Bd3 f5 | Le coup gourmand : ils veulent g2.
? exf5 | Laisse-les se servir. | Prends en f5. | g2 a l'air perdu. Leur roi l'est davantage.
> Bxg2 | Ils mangent, la tour h1 est attaquée.
? Qh5+ | L'échec qui compte. | La dame au bord. | Le trou en f7 se paie comptant.
> g6 | Le seul coup.
? fxg6 | Continue. | Le pion prend. | La tour h1 ? Plus tard. Menace : g7, à la découverte.
> Nf6 | Ils attaquent ta dame, et croient respirer.
? gxh7+ | Ignore l'attaque ! | Le pion prend avec échec. | Le fou d3 s'ouvre à la découverte.
> Nxh5 | La dame est tombée...
? Bg6# | Finis. | Le fou d3 avance. | Échec et mat ! Une dame pour un mat, l'échange du siècle dans les petites caves.
* happy r:e8
@ e4 a6 | Le pion du bord : la défense Saint-Georges.
? d4/Nf3/Nc3 | Toujours le centre. | Le pion d avance de deux cases. | Ne cherche pas à punir : prends ce qu'on te laisse.
> b5 Nf3 Bb7 | Même idée que l'Owen, avec un pion plus loin.
? Bd3/Nbd2 | Même remède. | Le fou f1 garde e4. | Un seul schéma pour deux défenses : pions e4 et d4, fou d3, roque.
> e6 O-O | Ils se développent peu à peu.
> h6 | Un petit coup de plus au bord.
? a4/Re1/c4/Nbd2 | Attaque le pion trop avancé. | Le pion a. | b5 est leur seule fierté. S'il avance en b4, la case c4 est à tes pièces.
`,
);

export const WHITE_E4 = { spanish, scotch, vienna, kingsGambit, beatSicilian, openSicilian, versusOthers };
