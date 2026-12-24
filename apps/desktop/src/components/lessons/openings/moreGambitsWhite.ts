/** Gambits for White, one course each. Format: see build.ts. */
import { opening } from "./build";

const scotchGambit = opening(
  {
    id: "scotch-gambit",
    title: "Le gambit écossais et l'attaque Max Lange",
    description: "3.d4 puis 4.Fc4 : laisser le pion d4 et viser f7. Ligne 5.e5, attaque Max Lange, réponses 4...Fc5 et 4...Fb4+.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 d4 exd4 Bc4",
  },
  `
# scotch-gambit-idea | Laisser d4 où il est | Deux leviers : c3 ou e5, et le fou qui regarde f7.
> e4 e5 Nf3 Nc6 | On ouvre la bouteille vite, mais on ne boit pas tout de suite.
? d4 | Ouvre le centre. | Le pion d avance de deux cases. | e5 est attaqué : il doit prendre ou se serrer.
> exd4 | Il a un pion en d4, loin de ses amis.
? Bc4 | Ne reprends pas : développe-toi en visant f7. | Le fou f1 sort sur la grande case. | Le gambit écossais. Le pion d4 reste attaqué, et ton roque est prêt.
* g:c4f7 y:d4
q Où est la compensation du pion ? | Une pièce d'avance, f7 sous les yeux, et deux leviers contre le centre : c3 pour l'ouvrir, e5 pour chasser le cavalier.
+ L'avance de développement et f7
- La colonne h
- La paire de fous
> Be7 | Une réponse prudente, très jouée : le fou garde g5.
? O-O/Nxd4 | Mets ton roi à l'abri, rien ne presse. | Petit roque. | Le pion d4 n'a pas de défenseur stable. Tu le prendras quand tu voudras.
> d6 | Il consolide e5.
? Nxd4 | Maintenant, reprends. | Le cavalier f3 capture. | Matériel égal, et tu as plus d'espace. Le gambit a souvent cette fin paisible.
> Nf6 | Il attaque e4.
? Nc3 | Protège en développant. | Le cavalier dame. | Tes pièces respirent, son fou c8 et son fou e7 sont serrés. Plan : Te1, a4, puis f4.

# scotch-gambit-e5 | La ligne principale : 5.e5 d5 | Chasser le cavalier, puis jouer contre les cases noires.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 | La meilleure défense : il attaque e4 et se développe.
? e5 | Chasse ce cavalier. | Le pion e avance. | Il touche f6 et gagne de l'espace. S'il recule en g8, tu roques et il étouffe.
> d5 | Le bon réflexe : il contre-attaque ton fou au lieu de fuir.
? Bb5 | Sauve le fou en clouant c6. | Il glisse d'une diagonale à l'autre. | Le cavalier c6 est lié au roi : d4 perd son gardien.
! exf6 | dxc4 et il a rendu la pièce avec un beau centre. Ton pion f6 ne vaut pas ce prix.
> Ne4 | Il s'installe au centre.
? Nxd4 | Récupère ton pion. | Le cavalier f3. | Égalité de matériel. c6 est attaqué deux fois.
> Bd7 | Il défend c6.
? Bxc6 | Échange au bon moment. | Prends le cavalier. | Il menaçait Cxe5. Et ses pions c seront doublés : la case c5 devient un trou.
> bxc6 | Il reprend vers le centre.
? O-O | Roque. | Petit roque. | Ton plan tient en trois mots : f3, f4, f5. Le cavalier e4 est le premier visé.
> Bc5 | Il vise d4 et ton roi.
? f3 | Chasse le cavalier. | Un petit pion. | Il ne peut pas rester : il doit choisir entre g5 et un échange.
> Ng5 | Il recule vers l'avant.
? Be3 | Soutiens d4 et prépare f4. | Le fou c1. | Position équilibrée et riche : il a deux fous, toi une majorité de pions qui roule à l'aile roi.
q Quel est ton plan de milieu de partie ? | Les pions e5 et f4 poussent, f5 enferme le fou d7. Et si les fous de cases noires s'échangent, c5 et d4 sont à tes cavaliers.
+ f4-f5 et un cavalier sur c5 ou d4
- Le grand roque
- Échanger toutes les pièces au plus vite

# scotch-gambit-e5-bc5 | Après 5.e5 : 7...Fc5 | Il se développe avec menace, tu échanges tout ce qui défend c6.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bc5 | Il vise d4 et f2 en même temps. C'est actif, et il laisse c6 en prise.
* r:c5f2 r:e4f2 worried
? Be3 | Ferme la diagonale. | Le fou c1 couvre f2 et d4. | f2 est à l'abri, et ton cavalier est libre de prendre en c6.
> O-O | Il offre c6 pour finir son développement.
? Nxc6 | Accepte. | Le cavalier d4 prend. | Tu gagnes un pion si tu suis le bon ordre d'échanges.
> bxc6 | Il reprend, et attaque ton fou b5.
? Bxc5 | Échange d'abord les fous de cases noires. | Le fou e3. | Son meilleur attaquant disparaît.
> Nxc5 | Il reprend.
? Bxc6 | Prends le pion. | Le fou b5. | Un pion de plus, mais il a la colonne b et des pièces actives. À peu près égal.
> Rb8 | Il sauve sa tour et vise b2.
? Qxd5/O-O | Reste actif. | La dame peut prendre au centre. | N'accroche pas tout : si e5 ou b2 tombe, tu gardes une structure plus saine que la sienne.
q Après tous ces échanges, qui préfère la finale ? | Ses pions a et c sont isolés, tes pions se tiennent. Son activité compte maintenant : si tu échanges encore, elle disparaît.
+ Toi : tes pions sont plus sains
- Lui : il a la colonne b
- Personne : c'est nul d'avance

# scotch-gambit-castle | L'autre voie : 5.O-O Cxe4 | Le sacrifice en d5 qui rend tout le matériel.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 | Si 5.e5 ne te plaît pas, voici la version des attaquants.
? O-O | Roque en laissant e4. | Petit roque. | S'il prend e4, la colonne e s'ouvre sur son roi, et ta tour arrive.
> Nxe4 | La bonne réponse : il prend, sans avoir peur.
? Re1 | Attaque le cavalier. | La tour f1 prend la colonne. | Il doit défendre, et son roi est encore au centre.
> d5 | Il défend e4 et attaque ton fou. Tout semble tenir...
? Bxd5 | Sacrifie le fou ! | Prends le pion d5. | Il n'y a que ce coup. La dame doit reprendre, et le cavalier e4 sera cloué.
> Qxd5 | Forcé.
? Nc3 | Et maintenant, l'étincelle. | Le cavalier dame saute là où d4 le prend. | La dame est attaquée. dxc3 est interdit : Dxd5 ! car e4 est cloué. Tout revient.
* g:c3d5 g:c3e4 happy
> Qa5 | La retraite la plus active.
? Nxe4 | Reprends la pièce. | Le cavalier c3. | Matériel : il a encore un pion de plus. Mais son roi n'a pas roqué.
> Be6 | Il se met à l'abri derrière le fou.
? Neg5 | Attaque le fou e6. | Un cavalier vers g5. | Tu veux échanger ce bouclier.
> O-O-O | Il s'enfuit à l'aile dame.
? Nxe6 | Prends. | Le cavalier g5. | Il reprend avec le pion f, et e6 devient une cible.
> fxe6 | Voilà.
? Rxe6 | Ramasse le pion. | La tour e1. | Égalité parfaite : pion rendu, structure saine contre un pion d4 avancé. Va vers Fd2 et De2.

# scotch-gambit-max-lange | L'attaque Max Lange | 5.O-O Fc5 6.e5 : une des plus vieilles bagarres des échecs.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O Bc5 | Il garde d4 au lieu de prendre e4. C'est le coup le plus joué, et tu l'espérais.
? e5 | Lance l'attaque. | Le pion e avance. | Le cavalier f6 est touché. L'attaque Max Lange commence.
> d5 | La seule vraie défense.
? exf6 | Cette fois, prends. | Le pion e5 capture. | Contrairement à la ligne 5.e5, ta tour est prête à donner échec sur la colonne e.
> dxc4 | Il reprend la pièce.
? Re1+/fxg7 | Donne l'échec. | La tour f1. | Son roi ne peut plus roquer tranquillement.
> Be6 | Le meilleur bouclier.
? Ng5 | Attaque le bouclier. | Le cavalier saute à côté. | Tu menaces Cxe6 suivi de Dh5+, qui ramasse le fou c5.
* g:g5e6 g:d1h5
> Qd5 | Le seul bon coup : il garde e6 et c5.
? Nc3 | Gagne un temps sur la dame. | Le cavalier dame, encore là où d4 le prend. | Le pion d4 est cloué devant sa dame : dxc3 Dxd5. Classique !
! Rxe6+ | Trop tôt : après fxe6, il te manque une tour et sa dame va s'activer. Prépare d'abord.
> Qf5 | Elle garde e6, f6 et c5.
? Nce4 | Amène la réserve. | Le cavalier c3 au centre. | Il attaque le fou c5 et prépare g4. Tout ton camp joue.
> O-O-O | Il sort son roi du feu.
? g4 | Chasse la dame. | Le pion g avance de deux cases. | Elle est presque prise : une seule bonne case.
> Qe5 | La voilà.
? Nxe6 | Échange le bouclier. | Le cavalier g5. | Il doit abîmer ses pions.
> fxe6 | Il reprend.
? fxg7 | Fais naître un monstre. | Le pion f6 capture. | Un pion en g7, à une case de la promotion.
> Rhg8 | Il bloque.
? Bh6 | Protège ce pion. | Le fou c1. | g7 paralyse sa tour pour longtemps. Tu es mieux, malgré tous ses pions du centre.

# scotch-gambit-bc5 | Contre 4...Fc5 | 5.c3 : le piège en f7 et le grand centre.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 | Il protège d4 et se développe. Très courant.
? c3 | Attaque le pion d4. | Le petit pion c. | Tu veux reprendre avec un pion et avoir e4-d4 côte à côte.
> dxc3 | Plus d'un joueur sur deux prend. C'est une faute.
? Bxf7+ | Punis-le ! | Le fou se jette en f7. | Le fou c5 n'a pas de défenseur : regarde la suite.
> Kxf7 | Forcé, ou presque.
? Qd5+ | Double attaque. | La dame au centre. | Échec, et le fou c5 est sur la même rangée.
* g:d5f7 g:d5c5 happy
> Kf8 | Il recule.
? Qxc5+ | Reprends ta pièce. | La dame prend le fou. | Matériel presque égal, mais son roi ne roquera plus jamais. Très agréable à jouer.
> d6 | Il chasse ta dame.
? Qxc3/Qe3/Qc4/Qb5 | Range ta dame en prenant c3. | Le pion c3 est en prise. | Puis roque, Te1 et e5. Son roi en f8 enferme la tour h8.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6 | S'il connaît, il joue ...Cf6. On rejoint une italienne ouverte.
? e5/cxd4 | Avance, comme d'habitude. | Le pion e chasse le cavalier. | cxd4 est aussi bon. Avec e5, tu gardes l'initiative.
> d5 | Toujours la même contre-attaque.
? Bb5/Be2 | Sauve ton fou avec le clouage. | La diagonale vers c6. | Et maintenant tu reprendras d4 avec un pion.
> Ne4 | Il s'installe.
? cxd4 | Bâtis ton centre. | Le pion c3 reprend. | e5 et d4 : le centre fixe. Développe par Cc3, O-O, Fe3 et attaque le cavalier e4.

# scotch-gambit-bb4 | Contre 4...Fb4+ | Il prend tout, tu prends les diagonales.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ | Il veut te gêner tout de suite.
? c3 | Bloque avec un pion. | Le pion c attaque aussi d4. | Le fou perd un temps, et tu offres un vrai deuxième pion.
> dxc3 | Il accepte.
? O-O/bxc3 | Continue le festin : roque ! | Petit roque. | Le pion c3 peut manger b2, mais chaque prise te donne un temps.
> cxb2 | Trop gourmand.
? Bxb2 | Reprends. | Le fou c1 sort en prenant. | Deux pions de moins, deux fous qui se croisent sur g7 et f7. Il n'a rien développé.
* g:b2g7 g:c4f7
> Nf6 | Il bouche la grande diagonale.
? e5 | Rouvre-la. | Le pion e chasse le cavalier. | Tout le monde regarde son roi : il lui manque deux temps pour roquer.
> Nh5 | Il s'éloigne.
? Nbd2 | Amène la dernière pièce. | Le cavalier dame. | Ce4, puis Cd6 ou Cfg5. Tu as une attaque facile, il doit trouver tous les coups.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ c3 dxc3 O-O d6 | S'il est raisonnable, il s'arrête et solidifie.
? a3/Nxc3 | Demande au fou de choisir. | Un petit pion au bord. | Un temps de plus avant de reprendre en c3.
> Ba5 | Il garde la pression sur c3.
? b4 | Encore un temps. | Le pion b avance. | Puis Db3 et Cxc3 : f7 est visé deux fois, et tu as presque tout sorti.

# scotch-gambit-autrement | S'il joue autre chose : 3...d6 et 3...Cxd4 | Ce que tu verras une fois sur trois.
@ e4 e5 Nf3 Nc6 d4 d6 | Il ne prend pas : il défend e5. Très fréquent, un peu passif.
? d5/dxe5/Bb5 | Gagne de l'espace. | Le pion d avance encore. | Le cavalier doit bouger. dxe5 est bon aussi, mais il échange les dames.
> Nce7 | Il recule, et bouche son fou f8.
? c4/Nc3 | Agrandis ton espace. | Le pion c avance de deux cases. | Une est-indienne où tu as gagné un temps. Plan : Cc3, Fe3, puis c5 à l'aile dame.
@ e4 e5 Nf3 Nc6 d4 Nxd4 | L'échange naturel... mais il centralise ta dame pour toi.
? Nxd4 | Reprends. | Le cavalier f3. | Voilà.
> exd4 | Il reprend.
? Qxd4 | Prends au centre. | La dame. | Il n'a plus de cavalier c6 pour la chasser : elle est à son aise.
> Nf6 | Il attaque e4, sans voir la suite.
? e5 | Chasse-le. | Le pion e avance. | Il n'a que g8 : ...De7 se paie par De3, et ton pion reste.
> Ng8 | Retour à la case départ.
? Nc3/Bf4 | Développe-toi à toute vitesse. | Le cavalier dame. | Trois temps d'avance sans avoir rien donné. Cd5 ou Cb5 vise déjà c7.
q Que faire quand il refuse d'entrer dans le gambit ? | Un gambit refusé te laisse le centre gratuit. Prends l'espace et développe-toi : pas besoin de sacrifier à tout prix.
+ Prendre l'espace et se développer
- Offrir un autre pion aussitôt
- Échanger les dames à chaque fois

# scotch-gambit-autrement-2 | S'il joue autre chose : 4...h6, 4...d6, ...Cg4 | Les coups naturels, et leur punition.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 h6 | Le coup le plus joué par les amateurs : il a peur de Cg5. C'est un temps perdu.
? O-O/Nxd4/c3 | Prends ce temps : roque. | Petit roque. | Tu as deux temps d'avance. Cxd4 est bon aussi, tout simple.
> Bc5 | Il protège d4.
? c3 | Ouvre le centre. | Le petit pion c. | Plus il ouvre, plus ton avance compte.
> dxc3 | Et il prend...
? Bxf7+ | Tu connais la musique. | f7. | Même avec ...h6, le fou c5 est sans défense : Dd5+ suit.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 d6 | Il se construit derrière un petit pion. Solide, sans ambition.
? O-O/Nxd4 | Reste simple. | Petit roque, ou reprends. | Tu reprendras d4 : une Philidor agréable, avec plus d'espace.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O Bc5 e5 Ng4 | Dans la Max Lange, un joueur sur deux saute en g4 pour attaquer e5.
? Bf4/c3 | Défends e5 en développant. | Le fou c1. | Son cavalier g4 est loin de tout : h3 le renverra au bord.
> O-O | Il roque.
? h3 | Chasse-le. | Un petit pion. | Il n'a que h6.
> Nh6 | Au bord.
? Bxh6 | Casse son roque. | Le fou f4 capture. | gxh6 ouvre la colonne g et affaiblit f6. Suis avec c3 et Cc3 : tu es mieux.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O Bc5 e5 Ne4 | Et ce saut au centre est une vraie faute.
? Re1 | Attaque-le. | La tour sur la colonne ouverte. | Il n'a plus de case ni de soutien. ...d5 vient trop tard : exd6 en passant et e4 tombe.
q Que vaut le gambit écossais contre la meilleure défense ? | Égal, sans danger pour toi. Tu récupères presque toujours le pion : c'est l'un des gambits les plus sûrs.
+ L'égalité, avec un jeu actif
- Il perd un pion pour rien
- Il gagne par force
`,
);

const sicilianWing = opening(
  {
    id: "sicilian-wing",
    title: "Gambit de l'aile et gambit Morphy contre la sicilienne",
    description: "2.b4 pour dévier le pion c, ou 2.d4 et 3.Cf3 pour se développer : deux façons de voler le centre à la sicilienne.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 c5 b4 cxb4 a3",
  },
  `
# sicilian-wing-idea | L'idée : dévier le pion c | Un pion de l'aile contre tout le centre.
> e4 c5 | Son pion c5 a un seul métier : empêcher d4. Débauchons-le.
? b4 | Attaque le pion c5. | Le pion b avance de deux cases. | S'il prend, plus rien ne gêne ton pion d. C'est le gambit de l'aile.
> cxb4 | Il prend, comme deux joueurs sur trois.
? a3 | Offre encore, pour ouvrir l'aile dame. | Le petit pion a. | Tu veux la colonne a pour ta tour et la diagonale a3-f8 pour ton fou.
> bxa3 | Plus d'un joueur sur deux prend aussi celui-là.
? Nxa3/d4/Nf3 | Reprends avec la pièce qui a le meilleur avenir. | Le cavalier dame, puis b5 ou c4. | Le cavalier regarde b5 et c4. Garde le fou c1 pour b2, face à g7.
> d6 | Il surveille e5.
? d4 | Prends ce que tu as payé. | Le pion d avance de deux cases. | Deux pions côte à côte, et aucun pion noir pour les attaquer.
> Nf6 | Il attaque e4.
? Bd3 | Défends en développant. | Le fou f1, derrière le pion. | Il soutient e4 et regarde déjà h7.
> g6 Nf3 Bg7 | Son fou vise d4 : ton centre doit rester bien gardé.
? O-O | Roque. | Petit roque. | Suite : c3 ou c4, Tb1 ou Te1, puis e5 quand ses pièces sont mal placées.
q Que vaut le pion donné ? | Deux colonnes ouvertes, tout le centre et une avance de développement. Le moteur dit : à peine moins bien. Ton plan est plus simple que le sien.
+ Le centre, la colonne a et du temps
- Une attaque de mat immédiate
- Rien : c'est un piège à débutants

# sicilian-wing-d5 | La meilleure défense : 3...d5 | Il frappe au centre au lieu de manger l'aile.
@ e4 c5 b4 cxb4 a3 d5 | Le connaisseur ne prend pas en a3 : il ouvre le centre pendant que ton aile dame est vide.
? exd5 | Prends. | Le pion e4. | Il doit reprendre avec la dame, que tu chasseras plus tard.
> Qxd5 | Sa dame est au centre... et elle regarde de loin ta tour a1.
* r:d5e5 r:e5a1 worried
? Nf3 | Développe et couvre e5. | Le cavalier roi. | Voilà le coup important de tout le gambit.
! axb4 | ...De5+ ! Échec, et ta tour a1 est prise. Le piège le plus cher de cette ouverture.
> e5 | Il s'installe au centre.
? axb4/d4/c4 | Maintenant, reprends ton pion. | Le pion a3. | e5 est bouché : ta tour a1 ne craint plus rien.
> Bxb4 | Il reprend.
? c3 | Chasse le fou. | Un petit pion. | Le matériel : un pion de moins, mais la colonne a et bientôt d4.
> Be7 | Il recule.
? Na3 | Amène le cavalier. | Par le bord. | Cb5 ou Cc4 : tu gagnes des temps sur la dame et sur e5. C'est ta compensation, à jouer vite.
q Pourquoi 5.Cf3 avant de reprendre en b4 ? | La dame d5 rêve de e5, d'où elle donne échec et prend la tour a1. Le cavalier ferme cette porte.
+ Pour empêcher ...De5+ et la prise en a1
- Pour roquer du côté dame
- Pour attaquer h7

# sicilian-wing-e6 | S'il décline à moitié : 3...e6 et 3...Cc6 | Il rend le pion, tu gardes le centre.
@ e4 c5 b4 cxb4 a3 e6 | Il veut reprendre en b4 avec son fou. Raisonnable.
? axb4/d4 | Reprends. | Le pion a3. | Matériel égal d'un coup, et ta tour a1 est déjà active.
> Bxb4 | Il reprend.
? c3 | Gagne un temps. | Le pion c chasse le fou. | Et d4 sera soutenu par un pion.
> Be7 | Il recule.
? d4 | Bâtis le grand centre. | Deux cases. | e4, d4, c3 : une muraille. Pour un seul pion, c'est un bon loyer.
> d6 | Il freine e5.
? Bd3/Nf3 | Développe vers son futur roque. | Le fou f1. | Puis Cf3 ou Ce2, O-O, f4 : tu attaques l'aile roi pendant que a7 reste sous pression.
@ e4 c5 b4 cxb4 a3 Nc6 | Autre idée : garder b4 avec une pièce.
? axb4 | Prends. | Le pion a3. | Le cavalier reprend, mais il est mal posé en b4.
> Nxb4 | Voilà.
? d4/c3 | Occupe le centre d'abord. | Le pion d. | c3 viendra avec un temps sur ce cavalier.
> d5 | Il réagit bien.
? c3 | Chasse-le. | Le petit pion c. | Il rentre en c6, et tu échanges en d5 pour ouvrir le jeu avec de l'avance.

# sicilian-wing-declined | S'il refuse : 2...e6, 2...b6, 2...Cc6 | Un joueur sur trois ne prend pas.
@ e4 c5 b4 e6 | Il protège c5 avec son fou.
? bxc5 | Prends, tout simplement. | Le pion b4. | Tu échanges un pion de l'aile contre un pion presque central. Bonne affaire.
> Bxc5 | Il reprend.
? d4 | Gagne un temps sur le fou. | Deux cases. | Le centre est à toi sans avoir rien donné.
> Bb6 | Il se retire.
? c3/Nf3 | Soutiens d4. | Le petit pion c. | Tu as l'avantage : plus d'espace, et le fou b6 mord sur du béton.
@ e4 c5 b4 b6 | Il soutient c5 avec un pion.
? bxc5 | Échange. | Le pion b4. | La colonne b s'ouvre pour ta tour.
> bxc5 | Il reprend.
? Nc3 | Développe, et vise d5. | Le cavalier dame. | Tb1 suivra : ta tour entre en jeu avant toutes les siennes.
@ e4 c5 b4 Nc6 | Il attaque b4 en développant.
? b5 | Avance ! | Le pion b chasse le cavalier. | Ton pion gagne un temps, et il prend de la place chez lui.
> Nd4 | Il saute au centre.
? c3 | Chasse-le encore. | Le petit pion c. | Trois coups de cavalier pour finir en e6, devant ses propres pions.
q Quand il ne prend pas b4, quelle est la règle ? | bxc5 quand il reprend avec un pion ou un fou, b5 quand un cavalier est attaqué. Dans les deux cas, d4 vient ensuite.
+ Prendre en c5, ou pousser b5 avec un temps
- Protéger b4 par a3 à chaque fois
- Reculer le pion en jouant a4

# sicilian-wing-autrement | S'il joue autre chose : 2...d6, 2...e5, 2...c4 | Les réponses des joueurs surpris.
@ e4 c5 b4 d6 | Une réponse molle, courante.
? bxc5 | Prends. | Le pion b4. | Il va reprendre avec le pion d : sa structure perd son centre.
> dxc5 | Il n'a plus de pion pour attaquer e4.
? Nf3/a4 | Développe. | Le cavalier roi. | e5 et Fc4 arrivent. Et son pion c5 est seul : attaque-le plus tard avec Fe3 ou Fa3.
@ e4 c5 b4 e5 | Il bloque le centre et laisse b4 en prise... la tienne.
? b5/Nf3 | Garde ton pion en gagnant de l'espace. | Le pion b avance. | Le cavalier b8 n'aura plus c6. Vise la case d5 avec Cc3.
> Nf6 | Il attaque e4.
? Nc3 | Protège en contrôlant d5. | Le cavalier dame. | Position fermée où d5 est un trou : Fc4, d3, Cge2-g3, puis f4.
@ e4 c5 b4 c4 | Il fuit en avant. Une erreur : ce pion n'a pas d'ami.
? Bxc4/Bb2 | Mange-le. | Le fou f1 le prend. | Un pion de plus et un fou en c4. Il n'a rien en échange.
@ e4 c5 b4 d5 | La contre-attaque au centre, sans prendre d'abord.
? exd5 | Prends. | Le pion e4. | S'il reprend avec la dame, bxc5 te laisse un pion de plus.
> cxb4 | Il prend de l'autre côté.
? Nf3 | Développe d'abord, encore et toujours. | Le cavalier roi. | Il empêche ...De5+. Puis c4 ou a3 : c'est la même partie que dans la ligne principale.

# sicilian-wing-deferred | Le gambit de l'aile différé | 2.Cf3 d'abord, 3.b4 ensuite : la version la plus saine.
@ e4 c5 Nf3 d6 | Avec Cf3 déjà joué, l'échec en e5 n'existe plus. Le gambit devient plus sûr.
? b4 | Maintenant. | Le pion b avance de deux cases. | Et ...d6 n'aide pas les noirs à jouer ...d5 en un coup.
> cxb4 | Il accepte.
? d4/a3 | Prends le centre immédiatement. | Le pion d, deux cases. | Pas besoin de reprendre : le centre d'abord, a3 ensuite.
> Nf6 | Il attaque e4.
? Bd3 | Défends. | Le fou f1. | Toutes tes pièces regardent l'aile roi.
> e6 | Il prépare son roque.
? O-O | Roque. | Petit roque. | Tu es prêt. a3 ouvrira la colonne quand ce sera utile.
> Be7 | Il se développe.
? a3/c4/Re1 | Ouvre ta deuxième zone. | Le petit pion a. | Après bxa3 Cxa3, tes pièces ont b5, c4 et la colonne a. Et e5 menace d'ouvrir h7.
q Pourquoi la version différée est-elle plus solide ? | Le cavalier f3 surveille e5 et d4. L'arme noire ...d5 suivie de ...De5+ ne marche plus.
+ Le cavalier f3 couvre déjà e5
- Le pion b4 est défendu par le cavalier
- La tour a1 est protégée par la dame

# sicilian-wing-morphy | Le gambit Morphy | 2.d4 cxd4 3.Cf3 : le développement avant le pion.
> e4 c5 | Autre recette : un simple coup de cavalier.
? d4 | Ouvre tout de suite. | Deux cases. | S'il prend, tu ne reprends pas avec la dame.
> cxd4 | Il prend.
? Nf3 | Développe, le pion attendra. | Le cavalier roi. | Tu peux encore choisir : reprendre en d4 pour une sicilienne ouverte, ou offrir par c3.
> Nc6 | Le plus fréquent : il garde d4.
? c3/Nxd4 | Offre le gambit. | Le petit pion c. | Sicilienne ouverte ou gambit : c'est toi qui choisis la carte.
> dxc3 | Deux joueurs sur trois acceptent.
? Nxc3 | Reprends en développant. | Le cavalier dame. | Tu as rejoint le Smith-Morra, mais il n'a pas pu refuser par ...Cf6 ou ...d5.
> e6 | Il ferme la diagonale du fou c4.
? Bc4/Be2 | Développe quand même. | Le fou f1. | O-O, De2, Td1 : la colonne d fait souffrir sa dame.
@ e4 c5 d4 cxd4 Nf3 Nf6 | S'il attaque e4 tout de suite, il se fait bousculer.
? e5 | Chasse. | Le pion e avance. | Le cavalier n'a que e4 ou d5.
> Ne4 | Il s'aventure.
? Qxd4 | Attaque-le en reprenant. | La dame au centre. | Le cavalier e4 est en l'air, et tu as de l'espace gratuit.

# sicilian-wing-morphy-e5 | Le Morphy contre 3...e5 | Il défend d4 : attention à la fourchette de dame.
@ e4 c5 d4 cxd4 Nf3 e5 | La critique : il garde son pion et prend le centre.
* worried
q Peut-on manger e5 avec le cavalier ? | 4.Cxe5 ?? Da5+ ! La dame donne échec et attaque le cavalier. Un joueur sur trois tombe dedans.
+ Non : ...Da5+ gagne le cavalier
- Oui, c'est un pion gratuit
- Oui, et f7 tombe aussi
? c3/Bc4 | Mine le pion d4. | Le petit pion c. | Tu demandes l'ouverture. Fc4 d'abord est aussi très bien.
! Nxe5 | ...Da5+ ramasse ton cavalier.
> dxc3 | Il prend tout.
? Nxc3 | Reprends. | Le cavalier dame. | La case d5 est un trou énorme dans son camp.
* g:c3d5
> Nc6 | Il se développe.
? Bc4 | Vise f7. | Le fou f1. | Avec ...e5 joué, plus rien ne ferme cette diagonale.
> Bb4 | Il cloue ton cavalier.
? Ng5/O-O | Frappe f7 tout de suite. | Le cavalier roi saute. | Deux attaquants contre un roi qui défend seul.
> Nh6 | Il couvre.
? O-O | Roque tranquillement. | Petit roque. | Ton pion est largement payé : Cd5, Dh5 et f4 arrivent. Tu es déjà un peu mieux.
@ e4 c5 d4 cxd4 Nf3 e5 c3 Nc6 | S'il est prudent, il se développe au lieu de prendre.
? cxd4 | Reprends. | Le pion c3. | Le jeu s'ouvre et reste équilibré.
> exd4 | Il prend.
? Nxd4 | Reprends. | Le cavalier. | Son pion d7 est isolé : pièces devant, en d5, puis finale agréable pour toi.
`,
);

const staunton = opening(
  {
    id: "staunton",
    title: "Le gambit Staunton contre la hollandaise",
    description: "1.d4 f5 2.e4 ! Ouvrir la colonne e et la diagonale h5-e8 avant que les noirs soient prêts. Lignes, pièges et refus.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "d4 f5 e4",
  },
  `
# staunton-idea | L'idée : punir ...f5 | Le premier coup noir a affaibli son roi. On ouvre.
> d4 f5 | La hollandaise ! Un coup ambitieux, qui déshabille un peu le roi noir.
* r:h5e8
? e4 | Offre un pion pour ouvrir. | Le pion e avance de deux cases. | Le gambit Staunton. Le pion f5 quitte son poste, et la diagonale h5-e8 s'ouvre.
> fxe4 | Il prend. Refuser est pire, tu le verras.
? Nc3 | Attaque e4 en développant. | Le cavalier dame. | Tu ne poursuis pas le pion : tu sors tes pièces.
> Nf6 | Il le garde.
? Bg5 | Attaque le gardien. | Le fou c1. | Fxf6 est dans l'air : il récupère e4 et abîme ses pions.
q Que cherche-t-on dans ce gambit ? | e4 revient presque toujours. En échange du temps passé, tu obtiens d5, f3 et le grand roque, contre un roi sans pion f.
+ Le développement et un roi noir sans pion f
- Un mat en h7 avant le dixième coup
- Échanger les dames
> e6 | Naturel.
? Nxe4 | Reprends ton pion. | Le cavalier. | Matériel égal, et son camp a déjà un trou en e5 et un pion e6 en retard.
> Be7 | Il brise le clouage.
? Bxf6 | Échange. | Le fou g5. | Le cavalier f6 défendait h7 et e4 : sans lui, tes pièces règnent sur le centre.
> Bxf6 | Il reprend.
? Nf3/c3 | Développe. | Le cavalier roi. | Fd3, h4, puis Cfg5 : tout converge vers h7.

# staunton-attack | Après 4...e6 : l'attaque sur h7 | h4 et Fd3 : le plan simple qui gagne des parties.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 Nxe4 Be7 Bxf6 Bxf6 Nf3 | Matériel égal. Il va roquer, et tu sais déjà où regarder.
> O-O | Le voilà.
? Bd3 | Vise h7. | Le fou f1. | Le cavalier e4 cache la diagonale : dès qu'il part avec menace, h7 tremble.
* g:d3h7
> Nc6 | Il se développe et vise d4.
? c3 | Consolide d4. | Un petit pion. | Une attaque marche mieux quand le centre ne bouge plus.
> d6 | Il prépare ...e5.
? h4/Qe2/Qc2 | Lance la chasse. | Le pion h avance de deux cases. | h4 soutient Cg5. Si ...h6, tu peux garder le cavalier en g5 et ouvrir la colonne h.
> e5 | Il cherche de l'air au centre.
? Nfg5 | Saute. | L'autre cavalier, celui de f3. | Dh5 suit : h7 est attaqué par trois pièces, et f7 fait mal aussi.
q Pourquoi avoir donné le fou en f6 ? | Le cavalier f6 était le gardien de h7, g4 et e4. Contre une hollandaise, c'est la pièce à supprimer.
+ Pour éliminer le gardien de h7
- Pour doubler les pions noirs à tout prix
- Parce que le fou était mauvais

# staunton-nc6 | La défense principale : 4...Cc6 | Il laisse e4 et vise d4.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6 | La meilleure réponse des livres : d4 est attaqué.
? d5 | Avance et gagne un temps. | Le pion d chasse le cavalier. | d4 n'est plus une cible, et ses pions du centre sont bloqués.
> Ne5 | Il s'installe au centre.
? Qd4/Qe2 | Attaque e5 et e4 à la fois. | La dame au centre. | Le cavalier e5 n'a plus de pion pour le soutenir.
* g:d4e5 g:d4e4
> Nf7 | Il recule en attaquant ton fou.
? Bxf6/h4 | Échange avant de perdre un temps. | Le fou prend f6. | Ses pions vont se doubler : une cicatrice pour toute la partie.
> exf6 | Il reprend.
? O-O-O/Nxe4 | Roque du côté dame. | Grand roque. | Rien ne presse pour e4 : il ne tiendra pas longtemps. Ta tour prend la colonne d.
> f5 | Il s'accroche.
? f3 | Démolis la chaîne. | Le petit pion f. | La colonne e et la colonne f s'ouvrent sur son roi au centre. L'activité vaut plus que le pion.

# staunton-g6 | Contre 4...g6 | Il veut roquer vite. On ouvre avec f3 et on roque de l'autre côté.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 | Le fou ira en g7, comme dans une Leningrad. C'est la ligne préférée du moteur.
? f3 | Offre pour de bon. | Le petit pion f. | Si ...exf3, Cxf3 : trois pièces dehors, colonnes e et f ouvertes.
> d5 | Il soutient son pion.
? fxe4 | Ouvre la colonne f. | Le pion f3 prend. | Sa case e6 est faible, et ton roi va ailleurs.
> dxe4 | Il reprend.
? Qd2/Bc4 | Prépare le grand roque. | La dame, une case devant. | La tour arrivera en d1, face à sa dame.
> Bg7 | Il termine son développement.
? O-O-O | Roque. | Grand roque. | Fh6, h4-h5 : comme contre un Dragon, avec un pion f noir en moins.
> O-O | Il roque dans la direction de l'orage.
? Nge2/Bc4/h4 | Développe et reprends e4. | Le cavalier roi par e2. | Cxe4 suit. Équilibre pour le moteur, mais c'est toi qui attaques.

# staunton-traps | Les pièges de la diagonale h5-e8 | Quatre erreurs naturelles, quatre punitions.
@ d4 f5 e4 fxe4 Nc3 d5 | Il défend e4 avec un pion. Logique, et perdant.
* r:h5e8
? Qh5+ | L'échec qui explique tout. | La dame va au bord. | Voilà pourquoi ...f5 est risqué dès le premier coup.
> g6 | Forcé.
? Qxd5 | Ramasse. | La dame revient au centre. | Le pion d5 est tombé et e4 suivra. Un pion de plus pour toi.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 d5 | La même idée, un coup plus tard.
? Bxf6 | Supprime le gardien de h5. | Le fou prend. | C'est le cavalier f6 qui empêchait l'échec.
> exf6 | Il reprend.
? Qh5+ | Encore elle. | La même diagonale. | d5 tombe au coup suivant.
> g6 | Forcé.
? Qxd5 | Prends. | La dame au centre. | Un pion net, et ses pions f6 et g6 sont des trous.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 h6 | Il chasse ton fou. Trop tard !
? Bxf6 | Prends. | Le fou g5. | Et h6 a rendu g6 encore plus faible.
> exf6 | Naturel.
? Qh5+ | L'échec. | Tu connais la case. | ...g6 perdrait un pion avec Dxg6+. Il doit donc bouger son roi.
> Ke7 | Le roi se promène.
? O-O-O | Amène les tours. | Grand roque. | Un roi en e7, une colonne e qui s'ouvre : la partie est presque finie.
* happy

# staunton-f3 | L'autre version : 4.f3 | Le gambit pur, à la Blackmar-Diemer.
@ d4 f5 e4 fxe4 Nc3 Nf6 | Si tu connais le Blackmar-Diemer, tu vas te sentir chez toi.
? f3/Bg5 | Offre le pion pour de bon. | Le petit pion f. | Tu ne veux pas le reprendre : tu veux la colonne f.
> exf3 | Il accepte.
? Nxf3 | Reprends en développant. | Le cavalier roi. | Deux cavaliers sortis, lui un seul, et il n'a plus de pion f.
> g6 | Le plus solide.
? Bd3/Bf4/h4 | Vise l'aile roi. | Le fou f1. | De1-h4 et Fh6 : la formation d'attaque est toujours la même.
> Bg7 | Il se prépare à roquer.
? O-O | Roque. | Petit roque. | La tour f1 regarde f6 et f7.
> O-O | Il roque.
? Qe1 | La manœuvre que tu connais. | La dame par e1 vers h4. | Fh6, Cg5, Txf6 si besoin. Un pion contre une attaque lisible.
@ d4 f5 e4 fxe4 Nc3 Nf6 f3 d5 | La bonne défense : il rend le pion au centre.
? fxe4/Bg5 | Prends. | Le pion f3. | Matériel égal, jeu ouvert.
> dxe4 | Il reprend.
? Bg5/Nge2 | Développe en attaquant le gardien. | Le fou c1. | Égalité. C'est pour cela que 4.Fg5 est un peu plus précis que 4.f3.

# staunton-autrement | S'il joue autre chose : 2...d6, 2...e6, 2...Cf6 | Un joueur sur trois ne prend pas, et il le regrette.
@ d4 f5 e4 d6 | Il soutient e5. Trop timide.
? Nc3/exf5 | Développe et garde la tension. | Le cavalier dame. | Tu menaces d'ouvrir la colonne e à ton heure.
> Nf6 | Il attaque e4.
? Bd3 | Défends encore. | Le fou f1. | Tu as déjà tout le centre et l'avantage, sans gambit du tout.
@ d4 f5 e4 e6 | Une française ? Pas avec le pion en f5.
? exf5 | Échange. | Le pion e4. | La colonne e s'ouvre et son pion f5 reste un boulet.
> exf5 | Il reprend.
? Nf3/Bd3 | Développe. | Le cavalier roi. | Ce5, Fd3, O-O, Te1 : son roi est exposé et la case e5 est à toi.
@ d4 f5 e4 Nf6 | Il attaque e4 au lieu de prendre. Grave erreur.
? e5/exf5 | Chasse-le. | Le pion e avance. | Il n'a que e4, d5 ou g8, tous mauvais.
> Ng8 | Il rentre.
? Nc3/h4/Bd3 | Développe à toute vitesse. | Le cavalier dame. | Deux temps d'avance, l'espace, et g6-e6 pleins de trous.
q Pourquoi les noirs doivent-ils accepter ? | Sinon tu échanges en f5 ou tu avances en e5 : tu as le centre gratuitement, contre un roi affaibli.
+ Refuser te laisse le centre gratuit
- Refuser perd une pièce
- C'est une question d'honneur

# staunton-autrement-2 | S'il joue autre chose : 2...g6, 3...e6, 3...g6 | Dont un mat en quatre coups.
@ d4 f5 e4 g6 | Il protège f5 avec un pion. Regarde bien la diagonale.
? exf5 | Prends. | Le pion e4. | Que se passe-t-il s'il reprend naturellement ?
> gxf5 | Il reprend...
? Qh5# | Termine. | La diagonale h5-e8. | Mat au quatrième coup ! Plus de pion pour s'interposer.
* happy
@ d4 f5 e4 fxe4 Nc3 e6 | Il laisse le pion et se développe.
? Nxe4 | Reprends. | Le cavalier. | Égalité de pions, avantage de position.
> Nf6 | Il propose l'échange.
? Nxf6+/Bd3 | Accepte ou développe. | Prends avec échec. | Le gardien de h7 disparaît, comme d'habitude.
> Qxf6 | Il reprend.
? Nf3 | Développe. | Le cavalier roi. | Fd3, O-O, Te1, Ce5. Fg5 gagnera un temps sur sa dame.
@ d4 f5 e4 fxe4 Nc3 g6 | Il prépare ...Fg7 sans défendre e4.
? Nxe4 | Prends. | Le cavalier dame. | Tout simplement.
> d5 | Il te chasse.
? Ng3 | Recule vers l'aile roi. | Le cavalier surveille f5 et h5. | h4-h5 arrive contre g6. Tu es mieux, sans gambit.
`,
);

const tennison = opening(
  {
    id: "tennison",
    title: "Le gambit Tennison",
    description: "1.e4 d5 2.Cf3 : contre la scandinave, ou par 1.Cf3 d5 2.e4. Le missile en f7, et la vérité sur chaque réponse noire.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 d5 Nf3 dxe4 Ng5",
  },
  `
# tennison-idea | L'idée : un cavalier en g5 dès le troisième coup | f7 et e4 en même temps.
> e4 d5 | La scandinave. Il attend 2.exd5 depuis ce matin.
? Nf3 | Laisse e4 en prise. | Le cavalier roi. | Le gambit Tennison. On y arrive aussi par 1.Cf3 d5 2.e4.
> dxe4 | Presque neuf joueurs sur dix prennent.
? Ng5 | Attaque le pion et f7. | Le cavalier saute en avant. | Deux cibles. Il doit choisir ce qu'il garde.
* g:g5e4 g:g5f7
> Nf6 | La réponse la plus fréquente : il garde e4.
? Bc4 | Ajoute un attaquant sur f7. | Le fou f1. | La version la plus sérieuse. d3 est le piège célèbre : la leçon suivante.
> e6 | Il ferme la diagonale. Et il enferme son propre fou c8.
? Nc3 | Reprends e4 tranquillement. | Le cavalier dame. | Deux cavaliers visent e4 : le pion va revenir.
> Nc6 | Il se développe.
? O-O | Roque. | Petit roque. | Il ne pourra pas garder e4 éternellement.
q Que vaut ce gambit ? | Le moteur préfère nettement 2.exd5. Mais en partie rapide, il doit trouver tous les bons coups dès le troisième. Garde-le pour cela.
+ Une arme de surprise pour les parties rapides
- Une ouverture meilleure que 2.exd5
- Un gain forcé

# tennison-missile | Le missile : 4.d3 et le sacrifice en f7 | Pourquoi ...h6 et ...e5 perdent la dame.
@ e4 d5 Nf3 dxe4 Ng5 Nf6 | Il existe une version bien plus piégeuse, et plus risquée.
? d3 | Offre un deuxième gambit. | Le petit pion d. | S'il prend, la colonne d s'ouvre entre les deux dames.
> exd3 | Il prend.
? Bxd3 | Reprends. | Le fou f1. | Le fou cache ta dame : dès qu'il part avec échec, la dame noire est perdue.
* g:d1d8 g:d3g6
> h6 | Quatre joueurs sur dix chassent ici le cavalier. C'est ce que tu attendais.
? Nxf7 | Tire. | f7. | Il attaque la dame et la tour : le roi doit prendre.
> Kxf7 | Forcé.
? Bg6+ | Ouvre la colonne d avec échec. | Le fou se sacrifie. | Peu importe qu'il prenne : ta dame voit la sienne.
> Kxg6 | Il prend.
? Qxd8 | Récolte. | La dame. | Une dame contre un fou et un cavalier. Développe-toi tranquillement, la partie est gagnée.
@ e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 e5 | Autre coup naturel, même maladie.
? Bb5+ | Un autre échec à la découverte. | Le fou part de d3 avec échec. | La colonne d s'ouvre encore.
> c6 | Il pare... la mauvaise menace.
? Qxd8+ | Prends. | La dame. | Il reprend avec le roi,
> Kxd8 | et ce n'est pas fini.
? Nxf7+ | Fourchette. | f7. | Le roi et la tour h8 en même temps.
> Ke8 | Il attaque ton cavalier, et ton fou b5 est en prise aussi.
? Bc4 | Garde les deux pièces. | Le fou défend f7. | La tour h8 reste attaquée : tu gagnes au moins la qualité. Prendre h8 tout de suite rendrait le fou.
! Nxh8 | ...cxb5 ! et ton cavalier est enfermé dans le coin.
q Et s'il répond calmement 5...Cc6 ou 5...e6 ? | Alors il a un pion de plus et tu as deux temps d'avance : O-O, De2, Cc3. C'est insuffisant contre un bon joueur. 4.Fc4 est plus sain.
+ Tu joues pour l'initiative, avec un pion de moins
- Tu sacrifies quand même en f7
- Tu abandonnes

# tennison-nf6-bc4 | La version saine : 4.Fc4 e6 | Reprendre e4 et jouer une vraie partie.
@ e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 e6 Nc3 | Tu ne tends plus de piège : tu te développes. Voyons ses réponses courantes.
> Be7 | Solide.
? Ngxe4 | Reprends le pion avec le cavalier exposé. | Celui de g5. | Matériel égal. Le voyage du cavalier t'a coûté deux temps, son fou c8 est enfermé.
> Nxe4 | Il échange.
? Nxe4 | Reprends. | L'autre cavalier. | Une française Rubinstein, à peu près équilibrée.
> O-O | Il roque.
? O-O/d3/d4 | Roque aussi. | Petit roque. | Puis d4 ou d3, Df3 et Td1. Rien de forcé, une partie saine.
@ e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 e6 Nc3 Qd4 | Il attaque ton fou et protège e4 avec la dame. Un joueur sur trois.
? Qe2 | Défends et attaque encore e4. | La dame devant le roi. | c4 et f2 sont gardés, et sa dame est exposée.
> Nc6 | Il soutient.
? Ngxe4 | Reprends. | Le cavalier g5. | Cb5 et d3 arriveront avec des temps sur sa dame.
@ e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 Bg4 | Il attaque ta dame. Erreur !
? Bxf7+ | Trouve l'échec. | f7. | Le roi doit bouger et ne roquera plus. Ensuite f3 attaquera son fou.
> Kd7 | Le roi part à l'aventure.
? f3 | Ferme et attaque. | Un petit pion. | Son fou est touché, son roi est en d7 : tu es mieux avec un jeu facile.

# tennison-bf5 | La meilleure défense : 3...Ff5 | Le fou garde e4. Rester honnête, et actif.
@ e4 d5 Nf3 dxe4 Ng5 Bf5 | Le coup des joueurs préparés. e4 est solide, et son fou n'est pas enfermé.
* worried
? Nc3 | Attaque e4 encore. | Le cavalier dame. | Un développement utile avant tout.
> Nf6 | Il défend.
? d3 | Ouvre la position. | Le petit pion d. | Tu ne récupères pas le pion par force : tu cherches les colonnes ouvertes.
! Qe2 | Naturel, mais ...Cc6 et ...Cd4 attaqueront ta dame et c2. À éviter.
> exd3 | Il prend.
? Qf3 | Double menace. | La dame vise b7 et f5. | Il doit rendre un temps pour tout garder.
* g:f3b7 g:f3f5
> Qc8 | Il protège les deux.
? Bxd3 | Reprends. | Le fou. | Il a un pion de plus, tu as trois pièces dehors contre deux, et sa dame est passive.
> Bxd3 | Il échange.
? Qxd3 | Reprends. | La dame. | Fe3 ou Ff4, O-O-O et The1. À peu près un demi-pion de retard : jouable, pas plus.
q Que faire si ton adversaire connaît 3...Ff5 ? | Rien n'oblige à jouer le même gambit deux fois. Contre lui, reviens à 2.exd5, plus fort.
+ La prochaine fois, jouer 2.exd5
- Sacrifier en f7 quoi qu'il arrive
- Attaquer avec h4 et g4 sans se développer

# tennison-f5 | Contre 3...f5 | Il garde tout avec un pion... et ouvre son roi.
@ e4 d5 Nf3 dxe4 Ng5 f5 | Très courant chez les amateurs : e4 est en béton, mais regarde les cases blanches.
? Bc4 | Vise g8, f7 et e6. | Le fou f1. | La diagonale a2-g8 n'a plus aucun pion pour la fermer.
> e6 | Il ferme.
? Nxe6 | Prends quand même. | Le cavalier. | Le fou c8 reprend, ton fou reprend : tu récupères un pion et la paire de fous.
> Bxe6 | Il prend.
? Bxe6 | Reprends. | Le fou c4. | Égalité de pions, roi noir ouvert, deux fous. Tu es un peu mieux.
> Qf6 | Il attaque ton fou.
? Bc8 | Sauve-le en attaquant. | Il va mordre b7, tout au fond. | Malicieux : b7 est attaqué. S'il recule en b3, ...Cc6 et ...O-O-O lui donnent tout le jeu.
@ e4 d5 Nf3 dxe4 Ng5 f5 Bc4 Nh6 | S'il couvre f7 avec le cavalier...
? O-O/d3 | Prends ton temps. | Petit roque. | d3 et f3 vont ouvrir le jeu. Son cavalier h6 est au bord et son roi ne roque pas.
@ e4 d5 Nf3 dxe4 Ng5 f5 Bc4 e5 | Et s'il ne voit rien ?
? Nf7 | Punis les cases blanches. | Le cavalier entre en f7. | Dame et tour attaquées. Le roi ne peut pas prendre : ton fou défend le cavalier.
> Qh4 | Il sauve sa dame et regarde f2.
? Nxh8/g3 | Prends la tour. | Le cavalier, dans le coin. | f2 n'est attaqué qu'une fois : ton roi suffit. Joue ensuite d4 et g3, avec une tour de plus.

# tennison-e5-qd5 | Contre 3...e5, 3...Dd5 et 3...Cc6 | Il rend le pion ou il sort sa dame.
@ e4 d5 Nf3 dxe4 Ng5 Qd5 | La dame garde e4 et attaque g5.
? d3 | Attaque la chaîne. | Le petit pion d. | Le fou c1 défend maintenant ton cavalier.
> exd3 | Il prend.
? Nc3 | Gagne un temps sur la dame avant de reprendre. | Le cavalier dame. | La règle d'or contre une dame sortie tôt.
> Qd7 | Elle recule.
? Bxd3 | Reprends. | Le fou. | Trois pièces sorties contre zéro. Ce pion-là est bien payé.
@ e4 d5 Nf3 dxe4 Ng5 e5 | Il rend le pion pour occuper le centre. Une bonne réponse.
? Nxe4/d4 | Reprends. | Le cavalier. | Matériel égal.
> f5 | Il te chasse.
? Ng3/Nec3 | Recule vers l'aile roi. | Le cavalier regarde f5. | Il a plus d'espace, mais f5 et e5 sont avancés : Fb5+, d3, O-O, puis f4 ou d4 pour les attaquer.
@ e4 d5 Nf3 dxe4 Ng5 Nc6 | Il se développe et rend e4.
? Bc4 | Développe avec menace. | Le fou f1 vise f7. | Il doit fermer par ...e6 avant que tu reprennes.
> e6 | Voilà.
? Nxe4 | Reprends. | Le cavalier. | Matériel égal, position tranquille : O-O, d3, Cbc3.

# tennison-autrement | S'il ne prend pas : 2...d4, 2...Cf6, 2...Fg4, 2...e6 | Un joueur sur dix. Et tu es content.
@ e4 d5 Nf3 d4 | Il avance et bloque ton pion d.
? c3/Bb5+/Bc4 | Attaque la pointe. | Le petit pion c. | Un pion avancé trop tôt se mine par la base.
> c5 | Il la soutient.
? cxd4 | Échange. | Le pion c3. | Il doit reprendre.
> cxd4 | Voilà.
? Bb5+ | Gagne un temps. | Un échec de fou. | Le défenseur de d4 va être occupé : ton cavalier f3 mangera ce pion.
@ e4 d5 Nf3 Nf6 | Il attaque e4 au lieu de prendre.
? e5/exd5 | Avance. | Le pion e chasse le cavalier. | Une Alekhine où il a déjà joué ...d5 : tu as l'espace gratuit.
> Nfd7 | Il recule.
? d4/c3 | Soutiens la pointe. | Le pion d, deux cases. | Une française d'avance où son cavalier est mal placé.
@ e4 d5 Nf3 Bg4 | Il cloue ton cavalier.
? exd5 | Prends. | Le pion e4. | Il reprend avec la dame, et tu gagneras des temps.
> Qxd5 | Voilà.
? Be2/Nc3/h3 | Brise le clouage. | Le fou f1. | d4, O-O, Cc3 : la dame devra encore bouger. Avantage simple.
@ e4 d5 Nf3 e6 | Il entre dans une française.
? exd5/e5/Nc3 | Choisis ta recette. | L'échange est le plus simple. | exd5 exd5 d4 : une française d'échange, sans risque. e5 mène à l'avance, avec le gambit b4 en option.
q Et s'il joue 2...c6 ? | C'est une Caro-Kann : Cc3, exd5 ou e5 sont bons. Mais pas d4 : après ...dxe4 Cg5 tu as une mauvaise version du gambit.
+ Tu joues contre une Caro-Kann normale
- Tu sacrifies le cavalier en f7
- Tu dois jouer d4 tout de suite
`,
);

const kingsGambitWild = opening(
  {
    id: "kings-gambit-wild",
    title: "Gambit du roi sauvage : Muzio, Kieseritzky, Allgaier, Fou",
    description: "Donner un cavalier pour une attaque : les grandes variantes romantiques, ce qu'elles valent, et le gambit du Fou 3.Fc4.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O",
  },
  `
# kings-gambit-wild-muzio | Le gambit Muzio | 4.Fc4 g4 5.O-O : un cavalier entier contre la colonne f.
@ e4 e5 f4 exf4 Nf3 g5 | Il garde son pion avec ...g5. La cave s'ouvre : voici les bouteilles du dix-neuvième siècle.
? Bc4/h4 | Développe en visant f7, sans craindre ...g4. | Le fou f1. | S'il avance en g4, ton cavalier est attaqué. Et tu ne vas pas le bouger.
> g4 | Il attaque ton cavalier.
? O-O | Laisse-le ! | Petit roque. | Le gambit Muzio. Une pièce contre la colonne f ouverte et trois temps d'avance.
> gxf3 | Tout le monde prend.
? Qxf3 | Reprends. | La dame. | Dame, tour et fou regardent f7. En face, aucune pièce n'est sortie.
* g:f3f7 g:c4f7 g:f1f4
> Qf6 | La meilleure défense : la dame bloque la colonne et rêve de ...Dd4+.
? d3 | Prépare Fxf4 calmement. | Le petit pion d. | Il couvre e4 et ouvre la route du fou c1. L'attaque a besoin de toutes ses pièces.
! e5 | La grande ligne historique. Elle a sa leçon, mais elle donne encore un pion : d3 est plus sain.
> Bh6 | Il s'accroche à f4.
? Nc3 | Amène le cavalier vers d5. | Le cavalier dame. | Cd5 attaquera la dame f6 et c7 en même temps.
> Ne7 | Il couvre d5.
? Bxf4 | Fais sauter le bouchon. | Le fou c1 prend. | La colonne f est ouverte : f7 tombe après les échanges. Deux pions et un roi errant pour la pièce.
q Que vaut le Muzio ? | Une défense parfaite garde l'avantage aux noirs, environ un pion. Mais il faut la trouver, coup après coup, avec un roi au centre.
+ Douteux en théorie, terrible en partie rapide
- Gagnant par force
- Perdant tout de suite

# kings-gambit-wild-double | Le double Muzio | 7.e5 et 8.Fxf7+ : la folie complète, pour savoir ce que c'est.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Qf6 | La ligne qu'on jouait les soirs de fête. Ouvre une bonne bouteille avant.
? e5/d3 | Offre un pion pour dévier la dame. | Le pion e avance. | La colonne e s'ouvre aussi. Le moteur fait la grimace : il compte presque deux pions de retard de plus.
> Qxe5 | Il prend.
? Bxf7+/d3 | Jette un deuxième morceau au feu. | f7. | Une deuxième pièce ! Le roi est arraché de son coin et f4 va tomber avec gain de temps.
> Kxf7 | Il prend.
? d4 | Ouvre encore. | Le pion d, deux cases. | La dame doit choisir. La plupart des joueurs prennent ce pion avec échec... et c'est moins bon.
> Qxd4+ | L'échec gourmand. Le recul en f5 était le plus solide.
? Be3 | Pare en gagnant du temps. | Le fou s'interpose. | La dame est attaquée, et ta dernière pièce entre au bal.
> Qf6 | Elle revient couvrir son roi.
? Nc3 | Amène le cavalier. | Le cavalier dame. | Cd5 ou Ce4 frappent la dame. Deux pièces de moins, et pourtant la position tient !
q Quand jouer cela ? | Deux pièces de moins contre un adversaire calme, c'est perdu. En partie d'une minute ou pour le plaisir, c'est inoubliable.
+ Pour s'amuser, ou contre un joueur qui panique
- Dans chaque partie de tournoi
- Quand tu mènes d'une pièce

# kings-gambit-wild-muzio-errors | Le Muzio : quand il se trompe | Un joueur sur deux ne trouve pas 6...Df6.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Bh6 | Il protège f4 avec le fou. Un peu mou.
? d4/Nc3 | Prends tout le centre. | Le pion d, deux cases. | Le fou c1 et la dame menacent f4 ensemble : le pion va tomber.
> d6 | Il se développe lentement.
? Bxf7+ | Frappe ! | f7. | La colonne f est mûre : trois pièces blanches derrière ce sacrifice.
> Kxf7 | Il prend.
? Bxf4 | Ouvre la colonne avec un échec à la découverte. | Le fou c1. | La tour et la dame parlent. Deux pièces de moins, égalité selon le moteur, et une peur bleue en face.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Bc5+ | Un échec qui paraît gagner un temps.
? Kh1 | Range ton roi. | Au coin. | Le fou c5 ne défend plus ni f4 ni g7. Il a perdu son temps, pas toi.
> Qf6 | Il bouche.
? Nc3 | Vise d5. | Le cavalier dame. | Cd5 est une vraie menace, sur la dame et sur c7.
> Ne7 | Il couvre.
? e5 | Maintenant, chasse la dame. | Le pion e. | Prendre ouvre la colonne e à ta tour. Tu es mieux, avec une pièce de moins.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Bd6 | Ce fou garde f4, mais bouche tout son camp.
? d4 | Prends le centre. | Le pion d. | e5 arrive et attaque ce fou.
> Qh4 | Il cherche un contre-jeu.
? e5 | Avance. | Le pion e. | Le fou recule, Fxf4 suit : ton attaque se joue toute seule.

# kings-gambit-wild-kieseritzky | Le Kieseritzky : ce qu'ils jouent vraiment | 5...h5, 5...d6 et 5...g3.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 h5 | Le cours du gambit du roi montre 5...Cf6. Mais le coup le plus joué est celui-ci : il s'accroche à g4.
? Bc4 | Frappe f7. | Le fou f1. | Deux attaquants. Il n'a qu'une façon correcte de couvrir.
* g:e5f7 g:c4f7
> Nh6 | Le cavalier au bord défend f7.
? d4 | Ouvre la route du fou c1. | Le pion d. | Le cavalier h6 est visé de loin et f4 est attaqué.
> d6 | Il chasse ton cavalier.
? Nd3 | Recule en attaquant f4. | Une case à côté du fou. | Fxf4 suit. Le pion rendu, il reste une aile roi noire en gruyère.
> f3 | Il préfère le rendre en abîmant ton roque.
? gxf3 | Prends. | Le pion g. | Ton roi ira en d2 si besoin : le centre fermé le protège. Tu es légèrement mieux.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 d6 | Il chasse le cavalier et rend g4. Un choix sain.
? Nxg4 | Prends. | Le cavalier recule en mangeant. | Matériel égal.
> Be7 | Il vise h4.
? d4/Nf2 | Laisse-le prendre h4 et développe-toi. | Le pion d. | Fxf4 arrive et l'échec en h4 se pare par Cf2.
> Bxh4+ | Il prend avec échec.
? Nf2 | Pare. | Le cavalier rentre. | f4 tombera. Jeu équilibré, son roi n'a plus d'abri du côté roi.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 g3 | Il pousse pour fermer.
? Nxf7 | Punis. | f7. | Le roi doit prendre, et ta dame a la diagonale h5.
> Kxf7 | Il prend.
? Qh5+ | Donne échec. | La dame au bord. | Dg4+ puis Fc4+ suivent : le roi noir n'a pas de porte.

# kings-gambit-wild-allgaier | Le gambit Allgaier | 5.Cg5 h6 6.Cxf7 : le cousin honnêtement mauvais du Muzio.
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 | Au lieu de Ce5, il existe une case où ton cavalier va mourir.
? Ng5/Ne5 | Va en g5. | Juste devant le pion h4. | Il sera enfermé après ...h6. C'est voulu : il visera f7.
> h6 | Il l'enferme.
? Nxf7 | Donne-le le plus cher possible. | f7. | Le gambit Allgaier : une pièce contre un roi en f7 et tout le centre.
> Kxf7 | Forcé.
? d4/Bc4+ | Construis d'abord. | Le pion d, deux cases. | Fxf4 et Fc4+ arrivent. Prendre g4 trop vite ferait sortir ses pièces gratuitement.
! Qxg4 | ...Cf6 gagne un temps sur ta dame, puis ...d5 : son développement va plus vite que ton attaque.
> d5 | La réponse des forts : il rend un pion et ouvre son fou c8.
? Bxf4 | Développe. | Le fou c1. | Ne cours pas après le roi : amène des pièces.
> Nf6 | Il se développe.
? Nc3 | Encore une. | Le cavalier dame. | Fe2, O-O et la tour f1 face au roi. Il est mieux, mais il marche sur des œufs.
q Lequel choisir contre 3...g5 ? | Le Kieseritzky ne perd rien et reste équilibré. Le Muzio et l'Allgaier coûtent une pièce : ce sont des armes d'une soirée.
+ Le Kieseritzky pour gagner, le Muzio pour le frisson
- L'Allgaier, toujours
- Aucun : 3...g5 réfute le gambit
@ e4 e5 f4 exf4 Nf3 g5 h4 g4 Ng5 f6 | S'il attaque le cavalier avec le mauvais pion...
? Qxg4 | Laisse le cavalier ! | La dame prend g4. | Dh5+ menace, et le cavalier est intouchable : fxg5 Dh5+ mène son roi à la boucherie.

# kings-gambit-wild-bishop | Le gambit du Fou : 3.Fc4 | Laisser venir l'échec en h4, et perdre le roque en souriant.
> e4 e5 | Et si l'on ne craignait pas ...Dh4+ ?
? f4 | Le gambit du roi. | Le pion f. | Comme d'habitude.
> exf4 | Il accepte.
? Bc4/Nf3 | Développe le fou avant le cavalier. | Il vise f7 et laisse f1 au roi. | Le gambit du Fou, aimé de Fischer. ...g5 ne gagne plus de temps sur un cavalier f3.
> Qh4+ | Le coup que tout le monde rêve de jouer.
? Kf1 | Déplace ton roi sans peur. | Une case à droite. | Tu perds le roque, mais Cf3 va chasser cette dame avec gain de temps.
> Bc5 | Un joueur sur deux menace mat en f2 !
* r:h4f2 r:c5f2 worried
? d4 | Ferme et attaque. | Le pion d. | Le fou recule, et tu as déjà tout le centre.
> Bb6 | Il garde la diagonale.
? Nf3 | Voilà le temps gagné. | Le cavalier roi. | La dame doit fuir. Fxf4 suit : tu es déjà mieux.
> Qg4 | Elle veut rester près de ton roi. Erreur !
? Bxf7+ | Déloge le défenseur. | f7. | Si Rxf7, alors Ce5+ : fourchette sur le roi et la dame !
* g:f3e5 happy

# kings-gambit-wild-bishop-main | Le gambit du Fou : les bonnes défenses | 3...Cf6 et 3...d5, puis la case f1 de ton roi.
@ e4 e5 f4 exf4 Bc4 Nf6 | La meilleure réponse : il attaque e4 et prépare ...c6, ...d5.
? Nc3 | Défends en développant. | Le cavalier dame. | d5 est aussi surveillé.
> c6 | Il prépare la rupture.
? d4 | Prends le centre. | Le pion d. | Le fou c1 regarde f4.
> d5 | Le voilà.
? exd5 | Échange. | Le pion e4. | Il va reprendre avec un temps sur ton fou.
> cxd5 | Il reprend.
? Bb5+ | Pose-toi avec échec. | Le fou change de diagonale. | Tu as sauvé le fou sans perdre de temps.
> Nc6 | Il pare.
? Bxf4 | Récupère le pion. | Le fou c1. | Égalité de matériel, structure symétrique, jeu de pièces. Cf3 et O-O suivent.
@ e4 e5 f4 exf4 Bc4 d5 | Il rend le pion pour ouvrir ses lignes.
? Bxd5 | Prends avec le fou. | Le fou c4. | Le pion e5 pourra encore avancer, et d5 est contrôlé.
> Nf6 | Il attaque ton fou.
? Nc3 | Soutiens-le. | Le cavalier dame. | S'il échange en d5, ton cavalier y sera superbe.
> Nxd5 | Il prend la paire de fous.
? Nxd5 | Reprends. | Le cavalier. | Df3 et d4 visent f4. Position équilibrée, avec un beau cavalier.
q Dans le gambit du Fou, où va ton roi ? | Souvent en f1, puis g1 après h3, ou f2. Le centre est à toi, donc l'échec en h4 ne lui fait pas grand mal.
+ Il reste en f1, puis se range en g1 ou f2
- Il doit roquer à tout prix
- Il va au centre en e3

# kings-gambit-wild-autrement | S'il joue autre chose : 3...d6, 3...Fe7, 3...f6 après ...g5 | Les réponses les plus fréquentes.
@ e4 e5 f4 exf4 Nf3 d6 | La défense Fischer : il attend avant ...g5.
? d4/Nc3 | Prends le centre. | Le pion d. | Contre ...g5, tu auras le choix entre h4 et g3.
> g5 | Comme prévu.
? h4/g3 | Attaque la chaîne tout de suite. | Le pion h. | Avant qu'il ne joue ...h6, elle est encore fragile.
> g4 | Il chasse ton cavalier.
? Ng1/Ng5 | Recule à la maison ! | Le cavalier rentre en g1. | Étrange et bon : Fxf4 et Ce2 suivent. Ses pions avancés sont devenus des cibles.
@ e4 e5 f4 exf4 Nf3 Be7 | La Cunningham : il prépare un échec en h4.
? Bc4/Nc3 | Développe quand même. | Le fou f1. | Le roi ira en f1 et n'y sera pas mal.
> Bh4+ | Huit joueurs sur dix donnent l'échec.
? Kf1 | Déplace ton roi. | Une case à droite. | Ce fou h4 n'a plus rien à faire là : il gêne même sa dame.
> d6 | Il se développe.
? d4 | Prends le centre. | Le pion d. | Fxf4 arrive. Une pièce noire est mal placée, toutes les tiennes ont un avenir.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 f6 | Il soutient g5 avec le pion f. La faute la plus grave.
? Nxg5 | Sacrifie. | Le cavalier prend g5. | La diagonale h5-e8 est ouverte.
> fxg5 | Il prend.
? Qh5+ | Donne échec. | La dame au bord. | Le roi n'a qu'une case.
> Ke7 | Forcé.
? Qxg5+/Qf7+ | Poursuis. | La dame prend avec échec. | Rd6, Dd5+, Re7, De5 mat. Le roi noir est cuit.

# kings-gambit-wild-autrement-2 | S'il joue autre chose : 3...Cc6, 4...d6, 3...Cf6 | Les développements naturels.
@ e4 e5 f4 exf4 Nf3 Nc6 | Un cavalier qui sort trop tôt : d5 va le chasser.
? d4 | Prends le centre. | Le pion d. | Fxf4 et d5 sont prêts.
> d5 | Il cherche la bagarre.
? exd5 | Prends. | Le pion e4. | Sa dame va sortir trop tôt.
> Qxd5 | Voilà.
? Nc3 | Gagne un temps. | Le cavalier dame. | Puis Fxf4 et d5 : ton centre avance avec des menaces. Tu es mieux.
@ e4 e5 f4 exf4 Nf3 g5 Bc4 d6 | Le coup le plus joué contre 4.Fc4 : il laisse g4 pour plus tard.
? h4 | Attaque la chaîne. | Le pion h. | Sur ...h6, tu prends en g5 et le jeu reste égal. Beaucoup préfèrent avancer, et c'est une faute.
> g4 | Il avance.
? Ng5 | Saute vers f7. | Le cavalier. | Ici c'est très bon : ...h6 ne vient plus à temps contre f7.
> Nh6 | Il défend f7 au bord.
? d4 | Ouvre le fou c1. | Le pion d. | Fxf4 suit et tout ton camp est dehors. Net avantage, sans rien sacrifier.
@ e4 e5 f4 exf4 Nf3 Nf6 | Il attaque e4, à la Schallopp.
? e5 | Chasse-le. | Le pion e. | Il ira au bord pour garder f4.
> Nh5 | Comme prévu.
? d4/Qe2 | Consolide e5. | Le pion d. | Le cavalier h5 est coincé derrière g4. Prépare Fe2, O-O puis g4.
> d6 | Il attaque ta pointe.
? Qe2 | Soutiens et regarde son roi. | La dame derrière le pion. | exd6 avec échec est dans l'air. Il devra rendre du temps.
`,
);

const viennaGambit = opening(
  {
    id: "vienna-gambit",
    title: "Le gambit viennois en profondeur",
    description: "1.e4 e5 2.Cc3 Cf6 3.f4 : prendre est une erreur, refuser est difficile. Les plans, les fautes, et 3...d5 des deux façons.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nc3 Nf6 f4",
  },
  `
# vienna-gambit-idee | L'idée menée jusqu'au bout | 3...exf4 4.e5 Cg8 : tu récupères tout, avec trois temps d'avance.
> e4 e5 | Le jeu ouvert. On va servir un gambit du roi sans ses courants d'air.
? Nc3 | Protège e4 d'avance. | Le cavalier dame. | Voilà ce qui manque au gambit du roi.
> Nf6 | Le coup que tu espères.
? f4 | Lance le gambit. | Le pion f, deux cases. | Le cavalier f6 est la cible : si le pion e5 disparaît, tu le chasses.
> exf4 | Deux joueurs sur cinq. Une erreur déjà.
? e5 | Chasse. | Le pion e. | Il n'a aucune bonne case : g8, ou une dame enfermée en e7.
> Ng8 | Retour au départ.
? Nf3 | Couvre h4. | Le cavalier roi. | Sans ce coup, ...Dh4+ gâcherait tout.
> d6 | Le meilleur : il attaque ta pointe.
? d4 | Prends l'espace. | Le pion d, deux cases. | S'il prend e5, ta dame va le regagner avec échec.
> dxe5 | Il prend.
? Qe2 | Cloue le pion sur la colonne. | La dame devant ton roi. | Il ne peut pas tenir e5 : ...Cc6 ? d5 ! le chasse.
* g:e2e5
> Be7 | Il pare l'échec d'avance.
? Qxe5 | Reprends. | La dame. | Elle attaque g7 et c7.
> Nf6 | Il se développe.
? Bxf4 | Reprends le dernier pion. | Le fou c1. | Matériel égal, trois pièces dehors, grand roque au prochain coup. L'avantage est à toi.
q Où va ton roi après tout cela ? | La tour arrive en d1 du même coup, et ton aile roi peut avancer ses pions.
+ À l'aile dame, par O-O-O
- À l'aile roi
- En f2

# vienna-gambit-g5 | 4.e5 Cg8 5.Cf3 : il s'accroche | 5...g5, 5...d5, 5...Cc6 et 5...Fe7+.
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 g5 | Il garde son pion comme dans un gambit du roi.
? d4/h4/Bc4 | Prends le centre d'abord. | Le pion d. | Il n'a pas une pièce dehors. Rien ne presse, tout s'ouvre pour toi.
> d5 | Il bloque.
? h4 | Casse sa chaîne. | Le pion h, deux cases. | ...g4 affaiblit f4, ...gxh4 la détruit.
> g4 | Il chasse ton cavalier.
? Ng1 | Rentre, tu gagnes au change ! | Le cavalier, à la maison. | Surprenant, mais f4 n'a plus de défenseur. Cge2 et Fxf4 suivent.
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 Nc6 | Il développe et vise e5.
? d4 | Soutiens. | Le pion d. | Centre complet.
> d5 | Il veut une case pour son fou.
? Bxf4 | Reprends ton pion. | Le fou c1. | Matériel égal, espace énorme : Dd2, O-O-O, h4. Un rêve.
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 Be7 | Il prépare un échec en h4.
? d4 | Laisse-le venir. | Le pion d. | L'échec va lui coûter plus qu'à toi.
> Bh4+ | Il le donne.
? g3 | Offre un pion de plus pour ouvrir. | Le pion g. | S'il mange tout, tes tours et tes fous ont l'échiquier pour eux.

# vienna-gambit-de7 | 4...De7 et 4...Cg4 | Il refuse de rentrer. Punis-le.
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 | Un tiers des joueurs : le pion e5 serait cloué.
? Qe2 | Décloue et menace vraiment. | La dame face à la dame. | Le cavalier f6 est attaqué pour de bon.
! Nf3 | ...d6 ! et il respire : tu perds presque tout ton avantage.
> Ng8 | Il rentre quand même.
? d4/Nd5/Nf3 | Occupe tout. | Le pion d, deux cases. | Cd5 arrive : la dame e7 et c7 seront attaquées ensemble. Il est presque perdu.
* r:c3d5 r:d5c7 r:d5e7
> Nc6 | Il développe.
? Nf3 | Soutiens le centre. | Le cavalier roi. | Cd5, Fxf4, O-O-O : il ne sait pas où mettre son roi.
> d5 | Il se défend contre Cd5... en offrant un pion.
? Nxd5 | Prends et attaque la dame. | Le cavalier. | c7 tremble aussi. C'est gagné.
@ e4 e5 Nc3 Nf6 f4 exf4 e5 Ng4 | Il espère que tu auras peur de ...Dh4+.
? Qxg4 | Prends-le. | La dame. | La case g4 est sous l'œil de ta dame depuis le premier coup.
> d5 | Il découvre une attaque sur ta dame.
? Qxf4/Qf3 | Écarte-toi en mangeant. | La dame. | Un cavalier entier. d4 et Cf3, et la partie est finie.
* happy

# vienna-gambit-d5-cf3 | 3...d5 4.fxe5 Cxe4 5.Cf3 | La bonne défense : les plans contre chaque réponse.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 | La ligne la plus saine pour toi.
> Bg4 | Le clouage, la réponse des amateurs.
? Qe2 | Décloue et attaque e4. | La dame. | Le cavalier e4 doit se décider.
> Nxc3 | Il échange.
? dxc3 | Reprends vers le grand roque. | Le pion d, pas le b. | Fou c1 ouvert, colonne d ouverte : O-O-O est tout proche.
> Nd7 | Il se développe et vise e5.
? Bf4 | Soutiens e5. | Le fou c1. | O-O-O, h3, g4 : tu attaques à l'aile roi, il n'a pas de jeu.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Bc5 | Il vise f2 !
? d4 | Coupe la diagonale. | Le pion d. | Gain de temps : le fou repart.
> Bb4 | Il cloue c3.
? Bd2 | Décloue. | Le fou c1. | Tu menaces Cxe4 pour de bon.
> c5 | Il attaque ton centre.
? Bd3 | Développe et vise e4. | Le fou f1. | Tension partout, égalité. Ton e5 et la colonne f te donnent des idées d'attaque.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Nc6 | Il attaque e5.
? Bb5/Be2 | Cloue ce cavalier. | Le fou f1. | e5 tient. O-O suit, et la colonne f s'ouvre.
> a6 | Il interroge.
? Bxc6+ | Échange. | Le fou. | Plus personne n'attaque e5. Ses pions c sont abîmés.

# vienna-gambit-d5-df3 | 3...d5 4.fxe5 Cxe4 5.Df3 | L'arme piégeuse : la dame attaque e4 et prépare le grand roque.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 | Tu connais 5.Cf3. Voici plus agressif.
? Qf3/Nf3 | Attaque e4 avec la dame. | La dame, deux cases en biais. | f7 est aussi dans ton viseur.
> Nxc3 | Le coup le plus joué.
? bxc3/dxc3 | Reprends vers le centre. | Le pion b. | d4 suivra. Ou dxc3 pour un grand roque éclair : c'est selon ton humeur.
> Be7 | Il se développe.
? d4 | Construis. | Le pion d. | Fd3, Ce2, O-O : ta dame est déjà sur la colonne f.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 f5 | Il soutient son cavalier.
? d3 | Chasse-le. | Le petit pion d. | Il doit échanger.
> Nxc3 | Il échange.
? bxc3 | Reprends. | Le pion b. | Ton centre va gagner un tempo.
> d4 | Il profite du clouage de c3... sur rien.
? Qg3 | Garde c3 et g7 à l'œil. | La dame, une case. | Tu vas jouer Fe2-f3 sur la grande diagonale. Jeu égal, mais riche.
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Bf5 | Il défend... mal.
? Qxf5 | Prends ! | La dame. | Personne ne garde f5. Le cavalier e4 ne protège rien.
* happy
@ e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nc6 | La réponse la plus forte : il menace ...Cd4.
? Bb5 | Cloue tout de suite. | Le fou f1. | ...Cd4 est interdit. L'égalité reste intacte.
q Que choisir contre 3...d5 ? | Les deux sont égales. 5.Cf3 se joue par principes ; 5.Df3 demande de connaître ...Cc6 et ...f5.
+ 5.Cf3 pour la sûreté, 5.Df3 pour surprendre
- 4.exd5, plus fort
- 5.Cxe4, plus fort

# vienna-gambit-d6 | 3...d6 : le refus solide | Un joueur sur cinq. Fb5 ou Fe2, et f4 devient une arme de position.
@ e4 e5 Nc3 Nf6 f4 d6 | Il tient e5 et enferme son fou.
? Nf3 | Développe. | Le cavalier roi. | Pas de f5 trop tôt : ...d5 ! te punirait.
! f5 | ...d5 ! frappe ton centre, et tes pièces dorment.
> Nc6 | Il développe.
? Bb5 | Cloue. | Le fou f1. | Ce fou-là s'échange volontiers : le tien n'aime pas voir f7 fermé par ...d6.
> Bd7 | Il décloue.
? d3/O-O | Solidifie. | Le petit pion d. | O-O, puis fxe5 au bon moment : la colonne f est à toi.
@ e4 e5 Nc3 Nf6 f4 d6 Nf3 Bg4 | Il cloue ton cavalier.
? Be2/h3 | Décloue simplement. | Le fou, une case. | h3 est aussi très bon : il donne la paire de fous.
> Nc6 | Il développe.
? d3 | Libère ton fou c1. | Le petit pion d. | Structure souple.
> Be7 | Il prépare le roque.
? O-O | Roque. | Le petit roque. | Plan : Rh1, h3, fxe5 et une attaque sur la colonne f. Tu as l'espace.
@ e4 e5 Nc3 Nf6 f4 d6 Nf3 exf4 | Il prend en retard.
? d4 | Prends le centre. | Le pion d, deux cases. | Fxf4 suit.
> Nh5 | Il protège f4.
? g3/Nd5/Be2 | Attaque sa chaîne. | Le pion g. | S'il prend g3, tu reprends du pion h : ta tour vise h5.

# vienna-gambit-fautes | 3...Cc6, 3...Fb4, 3...Fc5 : trois développements punis | Un joueur sur quatre développe sans voir e5.
@ e4 e5 Nc3 Nf6 f4 Nc6 | Il développe... et laisse e5 en l'air.
? fxe5 | Prends. | Le pion f. | S'il reprend, le cavalier va courir.
> Nxe5 | Il reprend.
? d4 | Chasse-le. | Le pion d, deux cases. | Un temps.
> Ng6 | Il s'enfuit.
? e5 | Chasse l'autre. | Le pion e. | Deux temps ! Son cavalier f6 doit rentrer en g8.
* happy
> Ng8 | Il rentre.
? Nf3 | Développe à ton rythme. | Le cavalier roi. | Un centre pareil sans rien payer : c'est un gambit à l'envers.
@ e4 e5 Nc3 Nf6 f4 Bb4 | Il vise c3 pour toucher e4.
? fxe5 | Prends. | Le pion f. | Il pense avoir une parade.
> Bxc3 | Il élimine le défenseur.
? dxc3 | Reprends vers le centre. | Le pion d. | Ta dame et ton fou c1 s'ouvrent en même temps.
> Nxe4 | Il récupère son pion.
? Qg4 | Double attaque. | La dame. | e4 et g7. Il ne peut pas tout garder.
* g:g4e4 g:g4g7
> d5 | Il protège e4.
? Qxg7 | Ramasse. | La dame. | La tour h8 est attaquée, Fg5 arrive. C'est gagné.
@ e4 e5 Nc3 Nf6 f4 Bc5 | Il vise g1 et oublie e5.
? fxe5 | Prends et attaque le cavalier. | Le pion f. | Il n'a pas une bonne case.
> Ng8 | Il rentre.
? d4 | Chasse l'autre pièce. | Le pion d. | Un pion de plus et tout le centre. Rien à ajouter.

# vienna-gambit-cc6 | 2...Cc6 : f4 tout de suite ou après Fc4 ? | Sans cavalier en f6, e5 ne chasse personne. Sois patient.
@ e4 e5 Nc3 Nc6 | Un joueur sur cinq. Ici, 3.f4 est un vrai gambit, douteux.
? Bc4/Nf3 | Prépare f4 au lieu de le jouer. | Le fou f1. | d3, puis f4 : la version saine.
> Nf6 | Il développe.
? d3 | Garde e4. | Le petit pion d. | ...Cxe4 et la fourchette ...d5 ne marchent plus.
> Bc5 | Il vise f2 et g1.
? f4/Nf3 | Maintenant, oui. | Le pion f, deux cases. | Ta colonne f va s'ouvrir devant ton roque.
> d6 | Il tient.
? Nf3/f5 | Développe. | Le cavalier roi. | De2, Ca4 pour échanger le fou c5, et O-O : attaque normale.
@ e4 e5 Nc3 Nc6 Bc4 Bc5 d3 d6 | Attention à l'ordre des coups, ici le cavalier est resté en g8.
? Nf3/Na4 | Pas f4 ! | Le cavalier roi. | Si f4 ?, Fxg1 ! et ...Dh4+ te fait très mal.
! f4 | Fxg1 ! Txg1 Dh4+ et h2 tombe : l'échec oublié, encore lui.
@ e4 e5 Nc3 Nc6 f4 exf4 Nf3 g5 h4 g4 Ng5 | Pour les soirs de fête : le gambit Hamppe-Allgaier.
> h6 | Il enferme ton cavalier.
? Nxf7 | Il fallait bien. | Le cavalier se sacrifie. | Le roi sort. Objectivement insuffisant, très difficile à défendre à la pendule.
> Kxf7 | Il prend.
? d4 | Ouvre tout. | Le pion d. | Fxf4, Fc4+, O-O : une pièce de moins, trois lignes ouvertes vers son roi.
q Que vaut le Hamppe-Allgaier ? | Le moteur donne plus d'un pion aux Noirs. Pour gagner sérieusement contre 2...Cc6, c'est 3.Fc4, d3 puis f4.
+ Amusant en blitz, douteux en partie sérieuse
- Gagnant par force
- Meilleur que 3.Fc4

# vienna-gambit-autrement | 2...Fc5 et 2...d6 : jouer f4 quand même | Contre les coups tranquilles, f4 reste possible. Voici ce qu'il faut savoir.
@ e4 e5 Nc3 Bc5 f4 | Contre 2...Fc5, c'est jouable : le pion est tabou.
> exf4 | Il prend. Mauvaise idée.
? d4 | Chasse le fou avec un temps. | Le pion d, deux cases. | Centre et temps : tout ce que le gambit promet.
> Bb4 | Il cloue.
? Bxf4/Nf3 | Reprends. | Le fou c1. | Matériel égal et centre géant. ...Dh4+ g3 n'est rien.
@ e4 e5 Nc3 Bc5 f4 Qh4+ | L'échec réflexe.
? g3 | Chasse la dame. | Le pion g. | Elle a joué deux coups pour rien.
> Qd8 | Elle rentre.
? fxe5 | Prends ton pion. | Le pion f. | Cf3, d4 : tu as un pion et deux temps.
@ e4 e5 Nc3 Bc5 f4 d6 | La bonne réponse : il défend et garde sa diagonale.
? Nf3 | Développe. | Le cavalier roi. | Impossible de roquer tout de suite : le fou c5 regarde g1.
> Nc6 | Il se développe.
? Bb5 | Cloue. | Le fou f1. | Ca4 est ton autre idée : supprimer ce fou, puis roquer.
@ e4 e5 Nc3 d6 f4 | Contre 2...d6, f4 est jouable, sans le temps gagné par e5. 3.d4 est plus simple et plus fort.
> exf4 | Il prend.
? Nf3/Qf3 | Couvre h4. | Le cavalier roi. | Toujours lui avant le reste. S'il répond ...g5, c'est un vrai gambit du roi : g3 ou d4.
> Bg4 | Il cloue. Le coup le plus fréquent, et une erreur.
? d4 | Prends le centre. | Le pion d. | Fxf4 et tu as déjà tout récupéré, avec l'avantage.
q Contre quel deuxième coup f4 est-il le plus fort ? | Contre 2...Cf6, e5 gagne un temps sur le cavalier. C'est toute la raison d'être du gambit viennois.
+ 2...Cf6
- 2...Cc6
- 2...d6
`,
);

const cochraneHalloween = opening(
  {
    id: "cochrane-halloween",
    title: "Gambits Cochrane et Halloween",
    description: "Donner un cavalier au quatrième coup contre la Petroff ou les quatre cavaliers. Deux pions, un roi au centre, et un adversaire inquiet.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7",
  },
  `
# cochrane-halloween-idee | Le gambit Cochrane : 4.Cxf7 | Une pièce contre deux pions, et un roi noir qui ne roquera plus.
> e4 e5 | Le jeu ouvert.
? Nf3 | Attaque e5. | Le cavalier roi. | Rien de spécial... pour l'instant.
> Nf6 | La Petroff : il veut une partie calme.
? Nxe5 | Prends. | Le cavalier. | Il va le chasser avant de reprendre.
> d6 | Le bon ordre. Il attend ton recul en f3.
? Nxf7 | Ne recule pas ! | Le cavalier se sacrifie. | Le gambit Cochrane. Tu auras deux pions, un centre roulant et un roi exposé.
> Kxf7 | Forcé.
? d4/Nc3 | Construis, ne donne pas d'échec trop vite. | Le pion d, deux cases. | Deux pions côte à côte au centre : ils vont avancer ensemble, avec gain de temps.
> Be7 | Il se développe, une fois sur deux.
? Nc3 | Développe. | Le cavalier dame. | e4 est protégé, e5 devient une menace permanente.
* r:e4e5 r:f1d3
q Pourquoi ne pas jouer Fc4+ tout de suite ? | 5.Fc4+ d5 ! lui fait gagner un temps sur ton fou et ouvre ses pièces. Garde l'échec pour quand ...d5 ne sera plus possible.
+ ...d5 ! répond avec gain de temps
- Le fou serait perdu
- C'est contraire aux règles du roque

# cochrane-halloween-piege | 5.d4 Cxe4 ?? : le piège | Un joueur sur trois reprend ce pion. Retiens deux échecs.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 Nxe4 | Il croit te laisser sans rien.
? Qh5+ | Échec. | La dame au bord. | Roi en f7, cavalier en e4 : ta dame veut les deux.
> g6 | Le réflexe.
? Qd5+ | Encore un échec. | La dame recule au centre. | Le roi et le cavalier sont attaqués ensemble.
* g:d5f7 g:d5e4 happy
> Kg7 | Il sauve son roi.
? Qxe4 | Récupère la pièce. | La dame. | Matériel : un pion de plus, et son roque n'existe plus. Fd3, O-O, d5.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 Nxe4 Qh5+ Ke7 | S'il court au centre.
? Qe2 | Cloue le cavalier au roi. | La dame recule. | Il n'a pas le temps de le défendre deux fois.
> Ke8 | Il se cache.
? Qxe4+ | Ramasse. | La dame. | Pièce rendue, un pion de plus, roi au centre.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 Nxe4 Qh5+ Ke6 | S'il protège en avançant.
? Bc4+ | Amène le fou. | Le fou f1. | Le roi est sorti trop loin : c'est une chasse.
> d5 | Il bouche.
? Qe5+ | Glisse au centre. | La dame. | d5 et e4 vont tomber. C'est gagné.

# cochrane-halloween-plan | Contre ...Fe7 et ...g6 : la marée de pions | f4, e5 et la colonne f. Un vrai plan, sans précipitation.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 Be7 Nc3 c6 | Il soutient d5.
? Bd3 | Vise h7 et prépare le roque. | Le fou f1. | Ici, ce fou est mieux en d3 : e5 lui ouvrira la route.
> Re8 | Il veut rentrer son roi à la main.
? O-O | Roque. | Le petit roque. | Ta tour regarde le roi noir le long de la colonne f.
> Kg8 | Il a trouvé un abri.
? f4 | Lance les pions. | Le pion f, deux cases. | e5 suivra. Trois pions de front contre ses pièces : c'est lui qui recule.
* r:e4e5 r:f4f5
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 g6 | Il prépare une case en g7 pour son roi.
? Nc3 | Développe. | Le cavalier dame. | Attends de voir où va son fou.
> Bg7 | Naturel, et douteux : la case g7 est prise.
? Bc4+ | Maintenant l'échec est bon. | Le fou f1. | ...d5 ne marche plus : Cxd5 ou exd5 gagne un troisième pion.
> Be6 | Il s'interpose.
? Bxe6+ | Échange. | Le fou. | Son roi doit reprendre et sort encore.
> Kxe6 | Forcé.
? f4 | Avance. | Le pion f. | La menace f5+ ou e5 est terrible. Tu es mieux, avec une pièce de moins !
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 d5 | Il rend un pion pour fermer.
? e5 | Avance avec gain de temps. | Le pion e. | Le cavalier fuit. Fd3, O-O, f4 : tes pions l'étouffent. Égalité.

# cochrane-halloween-defense | 5...c5 ! : quand il connaît | La meilleure défense. Que faire, et que vaut le gambit ?
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 | Il casse ton centre avant qu'il ne roule.
? dxc5/Bc4+/Nc3 | Ouvre la colonne d vers sa dame. | Le pion d. | Son roi est au milieu : plus il y a de lignes, mieux c'est pour toi.
> Nc6 | Il se développe et laisse d6.
? Bc4+ | Maintenant l'échec. | Le fou f1. | Si ...d5, exd5 attaque en plus le cavalier c6.
! cxd6 | Gourmand : il développe tout avec gain de temps, et ta dame est seule.
> Be6 | Il s'interpose.
? Bxe6+ | Échange. | Le fou. | Son roi sort encore.
> Kxe6 | Forcé.
? Nc3 | Développe avant de reprendre des pions. | Le cavalier dame. | O-O, f4, De2 : une pièce de moins, trois pions en vue et un roi en promenade.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 Bc4+ | Et si tu avais donné l'échec au 5e coup ?
> d5 | Voilà pourquoi on attend.
q Que vaut le Cochrane ? | Le moteur donne un avantage noir d'environ un pion. Mais un roi au centre et deux pions, c'est dur à défendre en partie rapide.
+ Un pion de retard au moteur, dangereux à la pendule
- Il gagne par force
- Une simple pièce perdue

# cochrane-halloween-petroff | Il ne joue pas 3...d6 | 3...Cxe4, 3...De7, 3...Fc5 : deux Petroff sur trois en club.
@ e4 e5 Nf3 Nf6 Nxe5 Nxe4 | Pas de Cochrane ici : mieux que ça.
? Qe2 | Attaque le cavalier. | La dame devant le roi. | S'il bouge, une découverte l'attend.
> Nf6 | L'erreur la plus célèbre de la Petroff.
? Nc6+ | Découvre l'échec. | Le cavalier. | Échec par la dame, et le cavalier attaque la dame noire. Elle est perdue.
* r:e2e8 g:c6d8 happy
@ e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Qe7 | La meilleure défense.
? Qxe4 | Prends. | La dame. | Il va récupérer par ...d6, le clouage te rend un pion.
> d6 | Il attaque le cavalier cloué.
? d4 | Soutiens-le. | Le pion d. | Il reprendra la pièce, tu garderas un pion sain.
> dxe5 | Il reprend.
? dxe5 | Reprends. | Le pion d. | Cc3, Ff4 : un pion de plus et tout le développement.
@ e4 e5 Nf3 Nf6 Nxe5 Qe7 | Un joueur sur quatre.
? d4/Nf3 | Protège et occupe le centre. | Le pion d. | S'il chasse par ...d6, Cf3 et ta dame reste chez elle.
@ e4 e5 Nf3 Nf6 Nxe5 Bc5 | Il ignore tout.
? d4/Bc4 | Chasse le fou. | Le pion d. | Un pion de plus et le centre.
> Bb6 | Il recule.
? Bc4/Nc3 | Vise f7. | Le fou f1. | Cxf7 devient une vraie menace, et cette fois elle ne coûte rien.

# cochrane-halloween-ideeh | Le gambit Halloween : 4.Cxe5 | Quatre cavaliers, et tu en jettes un. Pour chasser les deux autres.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 | La partie la plus calme du monde. Mettons un masque.
? Nxe5/Bb5/d4 | Sacrifie le cavalier. | Il prend e5. | Le gambit Halloween : un cavalier contre un pion et le centre entier.
> Nxe5 | Forcé, ou presque.
? d4 | Chasse. | Le pion d, deux cases. | Premier temps.
> Nc6 | Six fois sur dix, il recule ici.
? d5 | Chasse encore. | Le pion d. | Deuxième temps.
> Ne5 | Il revient au centre.
? f4 | Et encore. | Le pion f. | Troisième temps. Ses cavaliers dansent, tes pions avancent.
> Ng6 | Il s'enfuit.
? e5 | Chasse l'autre. | Le pion e. | Quatrième temps ! Il doit choisir sa réponse avec soin.
> Ng8 | Le recul automatique.
? d6 | Bloque tout son jeu. | Le pion d. | Son fou f8 et sa dame sont enfermés. Une pièce de moins, et c'est lui qui ne respire pas.
q Quel est le meilleur coup noir au moment d'e5 ? | 8...Fc5 ! rend la pièce pour prendre l'initiative. Peu de joueurs le trouvent.
+ 8...Fc5, qui rend le cavalier
- 8...Cg8
- 8...h6

# cochrane-halloween-cc6 | 5...Cc6 6.d5 : les autres cases | 6...Fb4, 6...Cb8, 6...Cb4, 6...Ce7.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 | Il rentre à l'écurie.
? e5 | Chasse l'autre. | Le pion e. | Toutes ses pièces seront au départ.
> Ng8 | Il rentre aussi.
? d6 | Cloue la position. | Le pion d. | Il a un cavalier de plus, et zéro coup utile. C'est toi qui es mieux.
* happy
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Nc6 d5 Nb4 | Il s'avance.
? a3 | Demande-lui où il va. | Le petit pion a. | Il ne peut aller qu'au bord.
> Na6 | Au coin.
? e5 | Chasse l'autre. | Le pion e. | Fxa6 abîmera ses pions au coup suivant : tu récupères beaucoup.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Nc6 d5 Bb4 | Le bon coup : il rend la pièce pour e4.
? dxc6 | Prends. | Le pion d. | Matériel : un pion d'avance pour toi, provisoirement.
> Nxe4 | Il attaque c3.
? Qd4 | Défends tout et attaque. | La dame au centre. | e4, b4 et g7 sont dans sa ligne. Tu tiens l'équilibre, de justesse.

# cochrane-halloween-cg6 | 5...Cg6 ! : la réponse qui fait mal | Quatre joueurs sur dix. Joue pour le piège, sache la vérité.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 | Il garde ce cavalier utile.
? e5 | Chasse. | Le pion e. | Il doit rentrer en g8.
> Ng8 | Tout le reste perd une pièce.
? Bc4 | Développe et vise f7. | Le fou f1. | Df3 et O-O suivent : la case f7 est le but.
* r:c4f7 r:d1f3
> Bb4 | Il cloue.
? Qf3 | Menace mat en f7. | La dame. | Il ne pourra plus roquer facilement.
> f6 | Il bouche.
? O-O/h4 | Roque et ouvre la colonne f. | Le petit roque. | Tes tours arrivent. Matériellement perdu, pratiquement vivant.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 e5 Bb4 | S'il oublie son cavalier pour clouer.
? exf6 | Prends-le. | Le pion e. | Pièce rendue.
> Qxf6 | Il reprend.
? Qe2+/Be3 | Un échec pour gêner. | La dame. | Son roi perd le roque, ou il s'enferme. Matériel presque égal, c'est toi qui attaques.
q Que vaut le Halloween ? | Après 5...Cg6, il a plus d'un pion d'avance au moteur. Une surprise pour le blitz, pas une habitude.
+ Réfuté en théorie, redoutable en blitz
- Égal
- Bon à tous les niveaux

# cochrane-halloween-fc5 | 3...Fc5 4.Cxe5 ! : celui-là est sain | Le même coup, mais il ne coûte rien. À jouer à tous les coups.
@ e4 e5 Nf3 Nc6 Nc3 Bc5 | Les trois cavaliers. Il a oublié une fourchette.
? Nxe5 | Prends. | Le cavalier. | S'il reprend, d4 attaque deux pièces. Pas de sacrifice : un vrai truc de métier.
> Nxe5 | Il reprend.
? d4 | Fourchette de pion. | Le pion d, deux cases. | Le fou et le cavalier. Une pièce revient.
* g:d4c5 g:d4e5 happy
> Bxd4 | Il mange le pion plutôt que d'attendre.
? Qxd4 | Reprends en attaquant le cavalier. | La dame. | Ta dame au centre ne craint rien : plus de cavalier en c6 !
> d6 | Il protège.
? Be3/Bf4 | Développe. | Le fou c1. | O-O-O, f3 ou f4 : tu as les deux fous et tout le centre. Grand avantage.
@ e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Bxf2+ | Il rend le fou pour ne pas subir la fourchette.
? Kxf2 | Prends. | Le roi. | Il a l'air exposé ; il ne l'est pas.
> Nxe5 | Il reprend.
? d4 | Chasse le cavalier. | Le pion d. | Centre immense et paire de fous.
> Qf6+ | L'échec que tout le monde donne.
? Kg1 | Écarte-toi. | Le roi vers le petit côté. | Il est très bien en g1. h3 et Rh2 feront un roque à la main.
> Nc6 | Il attaque d4.
? e5 | Chasse la dame. | Le pion e. | Elle n'a plus de bon coup. Tu es presque gagnant.
`,
);

const frenchGambits = opening(
  {
    id: "french-gambits",
    title: "Gambits contre la française",
    description: "Milner-Barry, gambit de l'aile et Alapin-Diemer : trois façons d'ouvrir une défense qui veut rester fermée.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3",
  },
  `
# french-gambits-idee | Milner-Barry : 6.Fd3 | Donner d4 pour prendre l'aile roi pendant que sa dame est loin.
> e4 e6 | La française. Il veut une forteresse.
? d4 | Prends le centre. | Le pion d. | Comme toujours.
> d5 | Il attaque e4.
? e5 | Avance. | Le pion e. | La variante d'avance : de l'espace à l'aile roi, un pion d4 à défendre.
> c5 | Il attaque la base de la chaîne.
? c3 | Soutiens. | Le petit pion c. | d4 est le point que tout le monde regarde.
> Nc6 | Encore un attaquant sur d4.
? Nf3 | Encore un défenseur. | Le cavalier roi. | On compte les deux camps.
> Qb6 | Le troisième attaquant.
? Bd3/Be2/a3 | Développe sans regarder d4. | Le fou f1. | Le gambit Milner-Barry. d4 est offert : le fou d3 vise h7 et ta dame ira en g4.
* r:d3h7 r:d1g4
> cxd4 | Il échange avant de prendre.
? cxd4/O-O | Reprends. | Le pion c. | Un piège est tendu en d4. Il ne peut pas encore prendre.
> Bd7 | Il pare le piège.
? O-O | Offre le pion pour de bon. | Le petit roque. | Maintenant ...Cxd4 est possible. Tu auras Cc3, Te1 et Dg4 contre un roi au centre.
q Quel piège y a-t-il avant ...Fd7 ? | Après 7...Cxd4 ? 8.Cxd4 Dxd4, 9.Fb5+ découvre ta dame sur la sienne.
+ Fb5+ gagne la dame en d4
- Fxh7 gagne une tour
- Da4+ gagne le cavalier

# french-gambits-pieges | Milner-Barry : les prises qui perdent | 7...Cxd4, 10...Dxe5 puis 11...Dc7, 10...Ce7.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 | Il prend trop tôt.
? Nxd4 | Prends. | Le cavalier. | Il compte reprendre avec la dame.
> Qxd4 | Il l'a fait.
? Bb5+ | Découvre. | Le fou saute avec échec. | Ta dame voit la sienne. Merci.
* r:b5e8 g:d1d4 happy
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 Qxe5 | Un deuxième pion. Six amateurs sur dix le prennent.
? Re1 | Attaque la dame et ouvre la colonne e. | La tour. | Il a deux pions, et trois coups à jouer pour roquer. Trop long.
> Qc7 | Une case naturelle... et fautive.
? Nxd5 | Prends d5 ! | Le cavalier. | Le pion e6 est cloué par ta tour. La dame doit encore bouger.
* r:e1e8 happy
> Qa5 | Elle s'enfuit.
? Re5 | Garde l'initiative. | La tour monte. | Fg5, Df3 : toutes tes pièces convergent sur son roi.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 Qxe5 Re1 Qd6 | La bonne case.
? Nb5 | Attaque-la encore. | Le cavalier. | Elle doit garder c7. Au minimum, tu répètes les coups ; Fe3 ou Ff4 garde l'attaque.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 Ne7 | Il développe et oublie une case.
? Nb5 | Saute. | Le cavalier. | La dame est attaquée et Cc7+ ou Cd6+ menace. Il doit lâcher e5 et souffrir.

# french-gambits-a6 | 10...a6 ! : la défense des connaisseurs | Il empêche Cb5 et garde son pion. Voici ton plan.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 a6 | Pas de deuxième pion : il a compris.
? Qe2/Re1 | Protège e5 et prépare les tours. | La dame. | Rh1 et f4 vont suivre : ton pion e5 lui coupe l'échiquier en deux.
> Ne7 | Il se développe.
? Kh1 | Un petit coup utile. | Le roi dans le coin. | f4 devient possible sans échec gênant de la dame d4.
> Nc6 | Il vise e5 et b4.
? f4 | Soutiens la chaîne. | Le pion f, deux cases. | Td1, Fe3, f5 : l'attaque se construit lentement. Un pion de moins, tout l'espace.
* r:f4f5 r:f1d1
q Que vaut le Milner-Barry contre 10...a6 ? | Il manque un petit pion, sans compensation complète. Mais son roi reste au centre et tes coups se jouent tout seuls.
+ Un peu moins bien, avec un plan clair
- Gagnant
- Perdu

# french-gambits-refus | Il n'accepte pas : 6...Fd7, 6...c4, 6...Cge7, 6...Ch6 | Une fois sur deux, il garde la tension.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 Bd7 | Le plus joué. Il attend que tu roques.
? dxc5/O-O | Change de plan : prends c5 ! | Le pion d. | d4 n'est plus à défendre, et son fou va perdre un temps.
> Bxc5 | Il reprend en visant f2.
? O-O/Qe2 | Roque. | Le petit roque. | b4 et b5 vont chasser ses pièces. Case d4 pour ton cavalier.
> f6 | Il attaque e5.
? b4 | Chasse le fou. | Le pion b. | Puis b5 : le défenseur de d4 et e5 s'en va.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 c4 | Il ferme et attaque ton fou.
? Bc2/Be2 | Garde la diagonale. | Le fou recule de deux cases. | Il a relâché d4 : tu peux attaquer tranquillement à l'aile roi.
> Bd7 | Il prépare le grand roque.
? O-O/b3/h4 | Roque. | Le petit roque. | b3 ouvrira l'aile dame, où son roi va se cacher.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 Nge7 | Il vise f5.
? dxc5 | Prends c5. | Le pion d. | Sa dame doit reprendre et perd un temps ou deux.
> Qxc5 | Forcé, son fou est enfermé.
? O-O | Roque. | Le petit roque. | Fe3 ou Te1 et Cbd2-b3 : la dame noire n'aura pas une case tranquille.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 Nh6 | Le cavalier au bord, vers f5.
? dxc5/O-O | Encore ce coup. | Le pion d. | S'il reprend du fou, De2 et b4 suivent ; Fxh6 est aussi dans l'air.

# french-gambits-aile | Le gambit de l'aile : 2.Cf3 d5 3.e5 c5 4.b4 | Attirer le pion c pour garder ton centre intact.
@ e4 e6 Nf3 d5 e5 c5 | Tu n'as pas encore joué d4 : c'est voulu.
? b4/c3 | Offre le pion b. | Deux cases. | Le gambit de l'aile. S'il prend, d4 tient tout seul : plus personne ne l'attaque.
> cxb4 | Il accepte.
? d4/a3 | Prends le centre d'abord. | Le pion d. | Ta chaîne d4-e5 est éternelle. Son attaque ...c5 a disparu.
> Nc6 | Il se développe.
? Bd3/a3 | Vise h7. | Le fou f1. | a3 viendra ouvrir la colonne a. Pour l'instant, l'aile roi.
> Bd7 | Il se prépare.
? O-O/a3 | Roque. | Le petit roque. | Cg5, Dh5 ou h4 : le plan est simple, et son roi n'aime aucune aile.
q Que donne le pion b4 aux Blancs ? | Sans pion c noir, d4 n'a plus d'ennemi. Tout l'espace à l'aile roi pour un pion d'aile.
+ Un centre que rien ne peut miner
- Une attaque sur a7
- Le roque garanti

# french-gambits-aile-refus | Aile : 4...c4, 4...Cc6, 4...b6, 4...d4 | Un joueur sur trois refuse. Garde ton avantage d'espace.
@ e4 e6 Nf3 d5 e5 c5 b4 c4 | Il ferme.
? c3/a3 | Soutiens b4. | Le petit pion c. | La tension disparaît : ton aile roi a tout le temps.
> a5 | Il attaque la chaîne.
? b5 | Avance. | Le pion b. | Ferme encore. Ensuite d3 ou d4, Fe2, O-O.
@ e4 e6 Nf3 d5 e5 c5 b4 Nc6 | Il développe sans prendre.
? b5 | Chasse. | Le pion b. | Un temps gagné, et le pion n'est plus à donner.
> Nd4 | Il s'avance.
? Nxd4 | Échange. | Le cavalier. | Il reprendra du pion c, et le pion d4 sera faible.
> cxd4 | Il reprend.
? Bb2 | Attaque d4. | Le fou c1. | Une cible fixe pour toute la partie.
@ e4 e6 Nf3 d5 e5 c5 b4 d4 | Il s'étale.
? bxc5/Bb2/c3 | Prends. | Le pion b. | Ta case e4 est magnifique pour un cavalier.
> Bxc5 | Il reprend.
? Ba3 | Échange son bon fou. | Le fou c1. | Fd3, O-O, Te1, Ca3-c4 : tes pièces ont toutes une case.
@ e4 e6 Nf3 d5 e5 c5 b4 b6 | Il soutient c5.
? c3/a3 | Garde la tension et prépare d4. | Le petit pion c. | Tu as le centre et une aile dame élastique. Égalité agréable.

# french-gambits-alapin | L'Alapin-Diemer : 3.Fe3 | L'esprit du Blackmar-Diemer contre la française. Pour attaquer, coûte que coûte.
@ e4 e6 d4 d5 | Trois coups classiques à venir... ou une surprise.
? Be3/Nc3/e5/exd5 | Laisse e4 en prise. | Le fou c1, bizarrement. | Le gambit Alapin-Diemer : tu donnes e4 pour la colonne f et du temps.
> dxe4 | Il accepte.
? Nd2 | Attaque e4 sans te presser. | Le cavalier dame. | f3 est la suite : on ouvre la colonne f.
> Nf6 | Il défend.
? f3/c3 | Offre l'échange. | Le petit pion f. | Pas de regret : un pion contre des lignes.
> exf3 | Il prend.
? Ngxf3 | Reprends en te développant. | Le cavalier roi. | Fd3, De2, O-O-O ou O-O, Ce5 : toutes tes pièces visent son futur roque.
* r:f1d3 r:f3e5
> Be7 | Il prépare le roque.
? Bd3/Bc4 | Vise h7. | Le fou f1. | S'il roque, g4 ou Ce5 puis Df3-h3 : l'attaque est toute faite.
q Que vaut ce gambit ? | Le moteur donne presque un pion aux Noirs : il manque une vraie menace. Contre un joueur de française, l'effet de surprise est entier.
+ Un pion pour la surprise et l'initiative
- Égal en toutes circonstances
- Il gagne une pièce

# french-gambits-alapin-autre | Alapin-Diemer : 4...f5 et 3...Cf6 | Quand il s'accroche ou refuse.
@ e4 e6 d4 d5 Be3 dxe4 Nd2 f5 | Il veut garder e4 à tout prix.
? f3 | Casse tout de suite. | Le petit pion f. | Son aile roi a des trous en e5 et e6.
> exf3 | Il prend.
? Ngxf3 | Reprends. | Le cavalier roi. | La case e5 est à toi pour toujours. Égalité, et ton jeu est plus facile.
> Nf6 | Il se développe.
? Bd3/Bc4 | Développe. | Le fou f1. | Fc4 vise e6, la faiblesse. O-O et Te1 ensuite.
@ e4 e6 d4 d5 Be3 Nf6 | Il attaque e4 au lieu de prendre.
? e5 | Avance. | Le pion e. | Une française d'avance où il perd un temps de cavalier. Tu es déjà mieux.
> Nfd7 | Il recule.
? f4/c3/Nf3 | Soutiens la chaîne. | Le pion f, deux cases. | Cf3, c3, Fd3 : beaucoup d'espace, et ton fou e3 est bien placé.
> c5 | Il attaque d4.
? c3 | Soutiens. | Le petit pion c. | Rien ne casse. À toi l'aile roi.
@ e4 e6 d4 d5 Be3 dxe4 Nd2 Nf6 c3 | Une autre idée, plus calme que f3 : garder la structure et reprendre e4.
> Bd7 | Il veut défendre par ...Fc6.
? Qc2/g3/Be2 | Attaque encore e4. | La dame, sur la diagonale. | Tu récupéreras e4 avec une partie normale. À choisir si f3 t'inquiète.

# french-gambits-autrement | Il ne joue pas 3...c5 | 3...Ce7, 3...Cc6, 3...d4, 3...f6 : pas de gambit, mais un avantage.
@ e4 e6 Nf3 d5 e5 d4 | Contre 2.Cf3, il avance au lieu d'attaquer.
? c3/Bb5+/g3/Bd3 | Mine cette pointe. | Le petit pion c. | Son pion d4 est loin de chez lui, et e4 t'attend.
@ e4 e6 Nf3 d5 e5 Nc6 | Il bloque son propre pion c.
? d4 | Prends tout. | Le pion d. | ...c5 n'est plus possible : ta chaîne est intouchable.
> f6 | La seule rupture.
? Bd3/Bb5/exf6 | Développe. | Le fou f1. | Son aile roi s'ouvre alors qu'il n'a pas roqué. O-O et Te1.
@ e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 Nc6 Nf3 Bb4+ | Un échec sans venin.
? Nc3 | Développe. | Le cavalier dame. | Fd3, O-O : tu as toutes tes cases, et son fou noir va te manquer... à lui.
> Nge7 | Il se développe.
? Bd3/a3 | Vise h7. | Le fou f1. | Le sacrifice Fxh7+ est à surveiller dès qu'il roque : pas de cavalier en f6 pour défendre.
* r:d3h7
`,
);

const goringGambit = opening(
  {
    id: "goring-gambit",
    title: "Gambit Göring",
    description: "Un pion pour deux diagonales et la colonne d dans l'écossaise : le gambit le plus sain contre 1...e5, avec ses vraies réponses.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3",
  },
  `
# goring-gambit-idee | Pourquoi donner c3 | Ce que ton pion achète, case par case.
> e4 e5 | On commence par le classique.
? Nf3 | Attaque e5. | Le cavalier roi. | Développement avec menace.
> Nc6 | Il défend.
? d4 | Ouvre le centre. | Le pion d. | L'écossaise.
> exd4 | Il prend.
? c3 | Offre un pion. | Le petit pion c. | Si tu reprenais en d4, tout serait égal. Ici tu demandes : veux-tu un pion, ou du temps ?
> dxc3 | Trois amateurs sur quatre le prennent.
? Nxc3 | Reprends en développant. | Le cavalier dame. | Compte : deux cavaliers sortis, deux fous et une dame prêts. Lui n'a qu'un cavalier.
* g:c1g5 g:f1c4 g:d1b3
> Bb4 | Il cloue ce cavalier. Le coup le plus joué.
? Bc4 | Vise f7. | Le fou roi. | Db3 va s'ajouter : f7 et b4 attaqués ensemble.
> d6 | Il ouvre son fou.
? O-O/Qb3 | Roque. | Le petit roque. | S'il prend en c3, tu reprends du pion b : ton fou c1 gagne la diagonale a3-f8.
q Que vaut ton pion sacrifié ? | La machine dit : égalité, à un cheveu. C'est rare pour un gambit : tu peux le jouer contre tout le monde.
+ La position reste égale avec un bon jeu
- Il gagne par force
- Il ne marche qu'en blitz

# goring-gambit-e5 | 5...Fb4 : la percée e5 | Il échange en c3 puis développe. C'est l'heure d'ouvrir.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 d6 O-O Bxc3 bxc3 Nf6 | Son roi est à un coup du roque.
? e5 | Ouvre maintenant. | Le pion e. | Un coup plus tard, il aurait roqué et gardé son pion. Le temps est ta seule monnaie.
> dxe5 | Il prend du pion.
? Ng5 | Vise f7. | Le cavalier. | Deux attaquants sur f7 et la colonne d est ouverte.
* r:c4f7 r:g5f7
> O-O | Il roque sur l'attaque.
? Ba3 | Attaque la tour. | Le fou dame, au bout de la diagonale. | Voilà pourquoi tu as repris du pion b. Tu regagnes du matériel.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 d6 O-O Bxc3 bxc3 Nf6 e5 Nxe5 | La meilleure prise.
? Nxe5 | Échange. | Le cavalier. | Il faut attirer son pion d hors de d6.
> dxe5 | Il reprend.
? Qxd8+ | Échange les dames. | La dame, avec échec. | Oui, même en gambit ! Son roi ne peut plus roquer.
> Kxd8 | Il reprend.
? Bxf7 | Reprends un pion. | Le fou. | Un pion de moins, mais deux fous contre un roi sans abri. Partie tenable, sans risque.

# goring-gambit-cf6 | 5...Fb4 6.Fc4 Cf6 : le coup naturel | Un coup normal... et presque personne ne trouve la suite.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 | Il attaque e4.
? e5 | Chasse-le aussitôt. | Le pion e. | Le cavalier n'a pas une seule bonne case.
> Ne4 | Une erreur, choisie une fois sur deux.
? Qd5 | Attaque deux choses ! | La dame au centre. | Mat en f7 et cavalier en e4. Il ne peut pas parer les deux.
* r:d5f7 r:d5e4 happy
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 e5 Qe7 | L'autre erreur : il cloue ton pion.
? O-O | Sors du clouage. | Le petit roque. | Son cavalier reste attaqué. Il doit rendre une pièce ou subir la colonne e.
> Bxc3 | Il prend pour gagner un temps.
? exf6 | Prends le cavalier. | Le pion e. | Sa dame est attaquée, et Te1 arrive.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 e5 d5 | Le seul bon coup : contre-attaquer.
? exf6 | Prends. | Le pion e. | Il va reprendre ton fou, et ton pion continue sa route.
> dxc4 | Il prend le fou.
? Qxd8+ | Échange. | La dame. | Si tu prends g7 tout de suite, il échange lui-même au bon moment.
> Nxd8 | Il reprend.
? fxg7 | Prends g7. | Le pion f. | Pièces égales, structure noire abîmée : Fg5 et le grand roque te donnent un jeu facile.

# goring-gambit-d6 | 5...d6 : la défense solide | Db3 est ton coup clé, à condition de le jouer avant Fxf7.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 d6 | Il se tient prêt à tout.
? Bc4 | Vise f7. | Le fou roi. | Toujours lui.
> Nf6 | Le meilleur développement.
? Qb3 | Ajoute la dame. | La dame, deux cases en diagonale. | f7 et b7 : un coup, deux menaces.
* r:b3f7 r:b3b7
> Qd7 | Un coup moche, mais juste.
? Ng5 | Encore sur f7. | Le cavalier. | Il doit répondre avec le cavalier c6.
> Ne5 | Il défend et attaque le fou.
? Bb5 | Cloue la dame. | Le fou, une case en diagonale. | Après ...c6, f4 chasse le cavalier e5. Une mêlée où tu as l'initiative.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 d6 Bc4 Bg4 | Il cloue ton cavalier.
? Qb3 | Double l'attaque. | La dame. | f7 et b7 pendent ensemble.
! Bxf7 | Trop tôt : après ...Rxf7, Db3+ ne rapporte rien. Il a une pièce de plus.
> Qd7 | Il défend f7.
? Bxf7+ | Maintenant oui ! | Le fou. | Sa dame doit reprendre...
> Qxf7 | ...et quitte b7.
? Qxb7 | Prends. | La dame. | La tour a8 et le cavalier c6 sont attaqués.
* happy
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 d6 Bc4 Be6 | Il propose l'échange.
? Bxe6 | Accepte. | Le fou. | Son pion e6 devient faible et b7 perd son gardien.
> fxe6 | Il reprend.
? Qb3 | Vise e6 et b7. | La dame. | Il ne peut garder les deux : tu récupères ton pion.

# goring-gambit-double | Le deuxième pion : 5.Fc4 | La version sauvage : deux pions pour deux fous qui coupent l'échiquier.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 | Et si tu ne reprenais pas ?
? Bc4/Nxc3 | Offre-en un autre. | Le fou roi. | Souvent il ne le prend pas : Cxc3 te ramène au Göring normal.
> cxb2 | Il est gourmand.
? Bxb2 | Reprends. | Le fou dame. | Deux fous pointés sur g7 et f7. Deux pions de moins : c'est le prix.
* r:b2g7 r:c4f7
> Bb4+ | La meilleure réponse : il gagne un temps.
? Nc3/Nbd2 | Bloque en développant. | Le cavalier dame. | Le fou b2 est caché un instant, pas éteint.
> Nf6 | Il se dépêche de roquer.
? O-O | Roque. | Le petit roque. | S'il prend en c3, le fou b2 reprend et revoit g7. Puis e5.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nf6 | Sans l'échec, il oublie e5.
? O-O | Roque d'abord. | Le petit roque. | e5 tout de suite permettrait ...Fb4+. Un roi à l'abri, puis on frappe.
> Be7 | Il prépare le roque.
? e5 | Frappe. | Le pion e. | Le cavalier part au bord, et tu as l'initiative pour les deux pions.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qe7 | Il garde f7 avec la dame.
? O-O | Roque. | Le petit roque. | Sa dame bouche son propre fou. Cc3 et Cd5 vont la chasser.
q Deux pions de moins : quand choisir cette version ? | Contre 5...cxb2 suivi de ...Fb4+, tu es un peu moins bien. En partie rapide, l'initiative vaut souvent plus.
+ En partie rapide, contre quelqu'un qui défend mal
- Toujours : elle est meilleure que Cxc3
- Jamais : elle perd de force

# goring-gambit-d5 | 4...d5 : la réponse des connaisseurs | Capablanca l'a jouée. Il rend tout et veut l'égalité.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 d5 | Il refuse, et contre-attaque au centre.
? exd5 | Prends. | Le pion e. | e5 laisserait ...dxc3 avec un pion de plus pour lui.
! e5 | Après ...dxc3, il garde un pion, et ton attaque n'a plus de cible.
> Qxd5 | La dame sort.
? cxd4 | Reprends le centre. | Le pion c. | Un pion isolé en d4 : de l'espace, et une cible.
> Bg4 | Il attaque son défenseur.
? Be2 | Casse le clouage. | Le fou roi, une case. | Cc3 tout de suite perdrait le pion d4 après ...Fxf3.
! Nc3 | ...Fxf3 gxf3 Dxd4 : il prend ton pion et abîme tes pions f.
> Bb4+ | Il gagne un temps.
? Nc3 | Bloque. | Le cavalier dame. | Sa dame est attaquée... mais le cavalier est cloué.
> Bxf3 | Il échange.
? Bxf3 | Reprends. | Le fou. | Il attaque la dame à son tour.
> Qc4 | La case qu'il fallait connaître : elle t'empêche de roquer.
? Qb3/Bxc6+ | Propose l'échange. | La dame. | Une finale égale, avec la colonne a pour ta tour. Rien à craindre, rien à espérer de trop.
q Il connaît 4...d5. Que faire ? | C'est la ligne qui rend le Göring calme. Joue la finale, ou choisis 4.Fc4 à la place de 4.c3 contre lui.
+ Accepter une partie égale et jouer dessus
- Sacrifier une pièce pour compliquer
- Abandonner le centre

# goring-gambit-refus | 4...Cf6 : il attaque e4 | Quatre retraites pour son cavalier, une seule tient bien.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6 | Il ignore le pion c3.
? e5 | Avance. | Le pion e. | cxd4 laisserait ...Cxe4 : tu perdrais ton pion central.
! cxd4 | ...Cxe4, et ce sont eux qui ont gagné un pion.
> Nd5 | La bonne case.
? cxd4/Qb3 | Reprends le centre. | Le pion c. | Deux pions côte à côte, e5 et d4, chassent tout ce qui s'approche.
> Bb4+ | Un échec utile.
? Nbd2/Bd2 | Bloque. | Le cavalier dame. | Tu gardes les fous. a3 demandera au sien de décider.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6 e5 Ng4 | Il s'aventure.
? cxd4 | Construis le centre. | Le pion c. | Le cavalier g4 n'a plus de case après h3.
> d6 | Il attaque e5.
? h3 | Chasse-le. | Le petit pion h. | Il finit en h6, où Fxh6 cassera ses pions.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6 e5 Qe7 | Il cloue le pion e5.
? cxd4 | Reprends. | Le pion c. | e5 est soutenu par d4. Le clouage ne sert à rien.
> d6 | Il insiste.
? Bb5 | Cloue le cavalier. | Le fou roi. | Il ne défend plus rien. Puis petit roque et Te1 : c'est sa dame qui aura chaud.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6 e5 Ne4 | Au milieu de l'échiquier, sans soutien.
? Qe2/cxd4 | Attaque-le. | La dame, une case. | ...f5 ou ...d5 le défendra, mais tu prendras en passant.

# goring-gambit-autre | S'il joue autre chose au coup 4 | 4...Fc5, 4...d6, 4...d3, 4...Cge7 : prends le centre et souris.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Bc5 | Il défend d4 avec un fou en l'air.
? cxd4 | Prends en gagnant un temps. | Le pion c. | Le centre idéal, gratuitement. Son fou est attaqué.
> Bb4+ | Il doit rebouger.
? Nc3 | Bloque. | Le cavalier dame. | Tu as d4, e4 et aucun pion de moins. Le meilleur scénario.
> Nf6 | Il attaque e4.
? Bd3 | Protège. | Le fou roi. | Si ...d5, alors e5 et ton espace étouffe son roque.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 d6 | Trop timide.
? cxd4 | Prends le centre. | Le pion c. | Deux pions au centre contre un : tu as déjà un vrai avantage.
> Bg4 | Il attaque d4 en clouant.
? Nc3 | Développe. | Le cavalier dame. | Si ...Fxf3, gxf3 : ton centre devient encore plus large.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 d3 | Il rend le pion pour ne pas t'aider.
? Bxd3 | Prends. | Le fou roi. | Tu n'as pas la colonne ouverte, mais tu as deux coups d'avance. Roque, puis Te1.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bc5 Bc4 h6 | Il craint Cg5. Il aurait dû craindre f7.
? Bxf7+ | Frappe ! | Le fou. | Le fou c5 n'est défendu par personne : c'est toute l'affaire.
> Kxf7 | Il prend.
? Qd5+ | Double attaque. | La dame au centre. | Échec, et le fou c5 tombe. Pion regagné, roi dehors.
* r:d5f7 g:d5c5 happy
`,
);

const urusovNakhmanson = opening(
  {
    id: "urusov-nakhmanson",
    title: "Urusov et Nakhmanson",
    description: "Deux gambits du fou en c4 où le cavalier noir se sert en e4 : grand roque éclair d'un côté, sacrifice de pièce de l'autre.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4",
  },
  `
# urusov-nakhmanson-idee | L'Urusov accepté | Toutes tes pièces en jeu au huitième coup.
> e4 e5 | Un début ouvert.
? Bc4 | Le fou d'abord. | Le fou roi. | Le début du fou. Tu gardes f3 pour plus tard.
> Nf6 | Il attaque e4.
? d4 | Ouvre. | Le pion d. | Le gambit Urusov commence.
> exd4 | Il prend.
? Nf3 | Développe. | Le cavalier roi. | Pas de Dxd4 pressé : la dame serait chassée par ...Cc6.
> Nxe4 | Il prend le pion offert.
? Qxd4 | La dame au centre. | La dame. | Son cavalier c6 n'est pas sorti : personne ne la chasse, et e4 est attaqué.
> Nf6 | Il recule.
? Bg5/Nc3 | Développe avec pression. | Le fou dame. | Tu prépares le grand roque.
> Be7 | Il se décloue.
? Nc3 | L'autre cavalier. | Vers le centre. | Plus qu'un coup avant de roquer.
> c6 | Son meilleur plan : ...d5 tout de suite.
? O-O-O | Grand roque. | Le roi côté dame. | La tour arrive en d1 sans perdre un coup.
* r:h1e1 r:d4h4
> d5 | Il ferme la porte.
? Qh4/Rhe1 | Vers son roi. | La dame à droite. | The1, Fd3, Cd4 : l'attaque se joue seule. S'il roque, tu vises h7.
q Ton pion vaut-il ce que tu as ? | La machine dit égalité. Il lui faut dix bons coups de suite ; à toi, il suffit de sortir tes pièces.
+ Oui : égalité, et c'est lui qui doit trouver les coups
- Non : il est gagnant
- Oui : tu gagnes par force

# urusov-nakhmanson-attaque | S'il roque ou joue ...Cc6 | Les sacrifices types : Fxh6 et Cxd5.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 O-O | Il roque dans ton attaque.
? O-O-O | De l'autre côté. | Le grand roque. | Rois opposés : tes pièces sont prêtes, pas les siennes.
> d6 | Il ouvre son fou.
? Qh4 | Vise h7. | La dame. | Fd3 va suivre : le trio dame, fou d3, fou g5.
> Be6 | Il propose un échange.
? Bd3 | Garde ton fou. | Il vise h7. | Menace : Fxf6 puis Dxh7 mat.
* r:d3h7 r:h4h7
> h6 | Il croit fermer la porte.
? Bxh6 | Enfonce-la ! | Le fou dame. | Après ...gxh6 Dxh6, son roque n'a plus de pions. Cg5 arrive.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 Nc6 | Il gagne un temps sur ta dame.
? Qh4 | Garde l'attaque. | La dame à droite. | Elle voulait y aller de toute façon.
> d5 | Il se libère, un coup trop tôt.
? O-O-O | Cloue le pion d. | Le grand roque. | La tour d1 regarde sa dame à travers d5.
* r:d1d8
> h6 | Il demande au fou de partir.
? Nxd5 | Prends plutôt. | Le cavalier. | Le pion d5 avait trois attaquants et de mauvais défenseurs.
q Où ta dame va-t-elle le plus souvent dans l'Urusov ? | De h4 elle vise h7, soutient le fou g5 et laisse d1 à la tour.
+ h4
- a4
- e2

# urusov-nakhmanson-reculs | Ses mauvais reculs | Après 5.Dxd4, son cavalier a une seule bonne case.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nd6 | Il attaque ton fou. Tentant, et perdant.
? O-O | Laisse-le prendre ! | Le petit roque. | Le fou ne vaut rien à côté de la colonne e.
> Nxc4 | Il prend.
? Re1+ | Ouvre le feu. | La tour. | Son roi n'a pas une pièce devant lui.
> Be7 | Il bloque.
? Qxg7 | Entre. | La dame. | La tour h8 est attaquée, et le fou e7 est cloué. C'est fini.
* r:g7h8 r:e1e7 happy
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Ng5 | Il cherche un échange.
? Bxg5/Nxg5 | Prends. | Le fou dame. | Il n'a pas vu que sa dame, en reprenant, tombe sur ton cavalier.
> f6 | Il espère récupérer la pièce.
? Be3 | Garde-la. | Le fou recule. | Une pièce nette, sans danger.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 d5 | Il rend le pion pour respirer.
? Bxd5 | Prends. | Le fou. | Pion regagné, et ton avance reste.
> Nf6 | Il attaque le fou.
? Nc3 | Développe et protège. | Le cavalier dame. | Après les échanges en d5, ton cavalier domine le centre.
! Bxf7+ | Joli, mais ...Rxf7 Dxd8 Fb4+ regagne la dame. Tu n'y gagnes rien.

# urusov-nakhmanson-refus | Il ne prend pas e4 | 4...Cc6, 4...Fc5, 4...Fb4+, 4...d5.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nc6 | Le plus joué : tu es dans les deux cavaliers.
? e5/O-O | Avance. | Le pion e. | Une ligne saine : tu gagnes de l'espace et tu chasses.
> d5 | La seule bonne réponse : il attaque le fou.
? Bb5 | Cloue. | Le fou, une case. | Le cavalier f6 est attaqué et c6 est cloué.
> Ne4 | Il saute au centre.
? Nxd4 | Reprends le pion. | Le cavalier roi. | Égalité matérielle, c6 sous pression. Roque et f3 chasseront e4.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Bc5 | Il s'accroche à d4.
? O-O/e5 | Roque. | Le petit roque. | Tu prépares e5 et Te1 avec le roi à l'abri.
> O-O | Lui aussi.
? e5 | Maintenant. | Le pion e. | Il doit répondre ...d5 ; sinon son cavalier recule et tu l'étouffes.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Bb4+ | Un échec malin.
? c3 | Offre encore. | Le petit pion c. | Tu ouvres b2 pour ton fou et tu gagnes du temps.
> dxc3 | Il accepte.
? bxc3 | Reprends en attaquant. | Le pion b. | Son fou doit rebouger.
> Bc5 | La diagonale de f2.
? e5 | Chasse le cavalier. | Le pion e. | Il doit trouver ...d5. Sur ...Cg4, roque puis Fg5 ou Fxf7+ te donnent l'attaque.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 d5 | Il rend le pion pour l'égalité.
? exd5 | Prends. | Le pion e. | Tu gardes d5, et d4 est faible.
> Bb4+ | Il gêne.
? c3 | Bloque. | Le petit pion c. | Si ...De7+, Fe2 : la dame noire sort avant tout le monde.

# urusov-nakhmanson-autre | S'il joue autre chose au coup 4 | 4...d6, 4...c6, 4...c5, 4...Fe7 : les coups normaux.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 d6 | Le plus fréquent avec ...Cc6.
? Nxd4 | Reprends. | Le cavalier. | Plus de gambit : un avantage d'espace tout simple.
> Be7 | Il se développe.
? Nc3 | Protège e4. | Le cavalier dame. | Roquer avant laisserait ...Cxe4. D'abord le pion, ensuite le roi.
> O-O | Il roque.
? O-O | Toi aussi. | Le petit roque. | Plan : f4 ou Fb3, Te1. Tu as une rangée de plus que lui.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 d6 Nxd4 Nxe4 | Un amateur sur trois le prend.
? Bxf7+ | Donne le fou. | Le fou. | Ce n'est pas un sacrifice : il revient dans trois coups.
> Kxf7 | Il prend.
? Qh5+ | Échec. | La dame. | Il doit pousser g6...
> g6 | Voilà.
? Qd5+ | L'autre diagonale. | La dame au centre. | Et le cavalier e4 tombe. Matériel égal, roi noir déroqué.
* g:d5e4 r:d5f7
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 c5 | Il garde son pion à tout prix.
? O-O | Roque d'abord. | Le petit roque. | e5 tout de suite se heurte à ...d5. Son trou en d5 et d6, lui, ne partira pas.
> Nc6 | Il protège d4.
? Re1 | Protège e4. | La tour. | Puis c3 ouvre le centre, et e5 deviendra une vraie menace.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Be7 | Trop calme.
? e5 | Avance. | Le pion e. | Le fou e7 prend la case de repli du cavalier.
> Ne4 | Il saute.
? Qxd4 | Prends en attaquant. | La dame. | Pion repris, cavalier attaqué, dix cases d'espace. Très agréable.

# urusov-nakhmanson-coup3 | Il ne prend pas d4 | 3...Cxe4, 3...d6, 3...Cc6, 3...d5 : la moitié des parties !
@ e4 e5 Bc4 Nf6 d4 Nxe4 | Il prend l'autre pion.
? dxe5 | Prends. | Le pion d. | Menace : Dd5, avec mat en f7 et le cavalier en prise.
> Bc5 | Il vise f2. Près d'un joueur sur deux.
? Bxf7+ | Frappe d'abord. | Le fou. | Sans son roi en e8, Dd5+ gagne tout.
> Kxf7 | Il prend.
? Qd5+ | Double attaque. | La dame. | Le cavalier e4 ou le fou c5 : l'un des deux tombe.
* r:d5f7 g:d5e4 g:d5c5 happy
@ e4 e5 Bc4 Nf6 d4 Nxe4 dxe5 Nxf2 | Il a vu un truc sur internet.
? Qf3 | Ne prends pas : menace mat. | La dame. | Mat en f7, et le cavalier f2 reste en prise. Deux choses, un coup.
* r:f3f7
@ e4 e5 Bc4 Nf6 d4 Nxe4 dxe5 Qh4 | Il menace mat en f2.
? Qf3/Be3 | Pare en attaquant. | La dame. | Tu protèges f2, tu vises f7 et e4.
> Ng5 | Il chasse ta dame.
? Qe2 | Garde e5. | La dame. | Cf3 ou Cc3 vont chasser sa dame et son cavalier. Tu as un pion au centre et du temps.
@ e4 e5 Bc4 Nf6 d4 d6 | Il soutient e5.
? dxe5 | Prends. | Le pion d. | Le pion e5 est défendu... mais f7 non.
> Nxe4 | Il évite l'échange des dames.
? Qd5 | La double menace. | La dame. | f7 et e4. ...Fe6 ? Dxe4.
* happy
@ e4 e5 Bc4 Nf6 d4 Nc6 | Il développe.
? d5/Nf3 | Avance. | Le pion d. | Le cavalier perd un temps et tu gardes l'espace.
> Ne7 | Il recule.
? Nf3 | Attaque e5. | Le cavalier roi. | Un jeu d'espace tranquille. Ton plan : c4 après avoir reculé le fou.
@ e4 e5 Bc4 Nf6 d4 d5 | Il ouvre tout.
? dxe5/exd5 | Prends e5. | Le pion d. | S'il prend le fou, tu échanges les dames et tu prends f6 : un pion et la structure.

# urusov-nakhmanson-nakhmanson | Le Nakhmanson : 6.Cc3 | Il a tout pris ? Donne-lui encore un cavalier.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 | L'italienne ouverte. Te1 est normal.
? Nc3/Re1 | Le coup fou. | Le cavalier dame, en prise. | Le gambit Nakhmanson. Un piège à gourmands, pas un coup de champion.
* surprised
> dxc3 | Il accepte.
? Bxf7+ | Chasse son roi. | Le fou. | Dernier versement : maintenant il faut encaisser.
> Kxf7 | Il prend.
? Qd5+ | Regagne une pièce. | La dame. | Échec, et le cavalier e4 tombera.
> Ke8 | La bonne case.
? Re1 | N'aie pas peur : cloue. | La tour. | Le cavalier e4 est cloué sur le roi. Il n'ira nulle part.
* r:e1e8
> Be7 | Il se développe.
? Rxe4 | Reprends. | La tour. | Une pièce contre un pion et un roi qui ne roquera plus.
> d6 | Il respire.
? Bg5 | Ajoute une pièce. | Le fou dame. | Puis Tae1 : tout sur la colonne e. La machine dit égalité !
* r:a1e1 r:g5e7
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 dxc3 Bxf7+ Kxf7 Qd5+ Kg6 | Le roi se promène.
? Qxe4+ | Prends avec échec. | La dame. | Il ne reviendra pas chez lui sans pertes.
> Kf7 | Il rentre.
? Ng5+ | Échec, et la porte s'ouvre. | Le cavalier. | Sa dame doit le prendre, et ton fou la prend. Dame contre deux pièces.
* happy
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 dxc3 Bxf7+ Kxf7 Qd5+ Kf6 | La vraie réfutation : le roi avance !
? Qxe4 | Reprends la pièce. | La dame. | Il garde un cavalier de plus pour un pion... et un roi en f6. Joue Te1, Fg5 et complique.

# urusov-nakhmanson-nakh-refus | Il n'avale pas le Nakhmanson | 6...Cxc3, 6...Cd6, 6...Cf6, 6...d5, 6...Cc5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 Nxc3 | La réponse saine.
? bxc3 | Reprends. | Le pion b. | Menace : Te1+ et un roi coincé.
> dxc3 | Un pion de trop.
? Ng5 | Vise f7. | Le cavalier. | Dame et fou suivent. Il n'a pas une pièce entre toi et son roi.
* r:g5f7 r:c4f7 happy
> Qf6 | Il défend.
? Nxf7 | Prends quand même. | Le cavalier. | Sur ...Dxf7, Fxf7+ gagne la dame. La tour h8 est attaquée.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 Nxc3 bxc3 d5 | Le bon coup : il ferme la diagonale.
? Bb5/Re1+ | Cloue. | Le fou. | Ce5 va suivre. Tu as un pion de moins et une pression honnête.
> Be7 | Il va roquer.
? Bxc6+/Re1 | Casse ses pions. | Le fou. | Puis Ce5 : c6 est faible. Un peu moins bien, mais vivant.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 Nd6 | Il vise ton fou.
? Re1+/Nd5 | Échec d'abord. | La tour. | Le fou peut attendre.
> Be7 | Il bloque.
? Nd5 | Ajoute un attaquant sur e7. | Le cavalier dame. | Il prend ton fou, tu prends le sien, puis Dxd4 : pion regagné.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 Nf6 | Il rend une chance.
? Ng5 | Vise f7. | Le cavalier roi. | Te1+ ne donne que l'égalité. Ici, f7 est attaqué deux fois et il n'a pas roqué.
> d5 | Il coupe la diagonale.
? Nxd5 | Prends. | Le cavalier dame. | S'il reprend, Df3 menace mat en f7 et regarde d5. Tu regagnes tout avec l'attaque.
* r:d1f3 r:g5f7
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 d5 | Il attaque ton fou.
? Bxd5 | Prends. | Le fou. | Il ne peut pas garder c3 et e4.
> dxc3 | Il prend.
? Bxe4 | Reprends la pièce. | Le fou. | Après l'échange des dames, une finale égale.
q Contre qui jouer le Nakhmanson ? | 6...Cxc3 suivi de ...d5, ou 6...dxc3 et le roi en f6, te laissent moins bien. Garde Te1 pour qui les connaît.
+ En rapide, contre un joueur qui prend tout
- En partie longue contre un fort joueur
- Jamais : il perd de force
`,
);

const gellerGambit = opening(
  {
    id: "geller-gambit",
    title: "Gambit Geller (slave)",
    description: "5.e4 contre la slave : il garde le pion c4, tu prends tout le centre et tu avances sur son roi.",
    level: "advanced",
    side: "white",
    group: "gambits",
    moves: "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5",
  },
  `
# geller-gambit-idee | Le centre contre le pion c4 | Tu ne cours pas après ton pion : tu prends l'espace.
? d4 | Une partie de pion dame. | Le pion d. | Le jeu fermé... pour quelques coups.
> d5 | Il répond pareil.
? c4 | Attaque d5. | Le pion c. | Le gambit dame.
> c6 | La slave : solide comme une cave voûtée.
? Nf3 | Développe. | Le cavalier roi. | On ne se presse pas.
> Nf6 | Lui aussi.
? Nc3 | L'autre cavalier. | Vers le centre. | Tu l'invites à prendre c4.
> dxc4 | Il prend.
? e4/a4 | Prends tout le centre ! | Le pion e. | a4 est le coup sage, il récupère c4. Ici, on joue pour l'attaque : le gambit Geller.
> b5 | Il garde son pion.
? e5 | Chasse le cavalier. | Le pion e. | f6 était son meilleur défenseur. Son roi se sentira seul.
> Nd5 | Au centre.
? a4 | Attaque la chaîne. | Le pion a. | Il doit choisir : rendre du terrain, ou passer dix coups à défendre b5 et c4.
* r:a4b5
> e6 | La réponse solide.
? Be2/Ne4 | Développe calmement. | Le fou roi. | Roque, Ce4, Dg4 si possible. La case d6 et l'aile roi sont à toi.
* g:f3g5 r:c3e4 r:e4d6
q Quelle case faible son armée laisse-t-elle ? | Le pion e5 interdit ...d6 et ...f6 sans dégâts. Un cavalier en d6 vaut largement un pion.
+ d6
- a6
- h6

# geller-gambit-attaque | L'attaque directe : Cg5 et Dg4 | La version classique, plus tranchante, et un peu plus risquée.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 e6 | Il est solide. Tu veux du sang ?
? axb5/Be2 | Ouvre. | Le pion a. | La colonne a s'ouvre pour ta tour, et ton cavalier f3 aura le champ libre.
> Nxc3 | L'échange qu'il faut faire avant de reprendre.
? bxc3 | Reprends. | Le pion b. | d4 est soutenu : ton centre ne bougera plus.
> cxb5 | Il a un pion de plus : b5 et c4 se tiennent.
? Ng5 | Vise f7 et libère ta dame. | Le cavalier. | Df3 ou Dh5 menacent mat ou la tour a8.
* r:d1f3 r:d1h5
> Bb7 | Il pare le coup en f3.
? Qg4/Qh5 | Vers son roi. | La dame. | e6 et g7 sont surveillés. Son roi ne sait pas où dormir.
> Bd5 | Un fou superbe : tout repose sur lui.
? Be2 | Prépare Ff3. | Le fou roi. | Échange ce fou d5, et sa position perd son pilier.
q Que vaut cette attaque ? | La machine préfère un peu les noirs : leurs pions b et c sont forts en finale. Attaque, ne simplifie pas !
+ Un peu moins bien, il faut garder les dames
- Gagnante par force
- Meilleure en finale

# geller-gambit-erreurs | Après 7.a4 : ses défenses fautives | ...b4, ...Ff5, ...Fe6, ...Fb7 et la prise trop rapide en c3.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 b4 | Il fuit la tension.
? Ne4 | Au centre. | Le cavalier. | c4 n'a plus de soutien. Tu le reprendras quand tu voudras.
> c3 | Il le rend au meilleur prix.
? bxc3 | Prends. | Le pion b. | Matériel égal, et tu gardes l'espace. Fd3, roque.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 Bf5 | Il sort son fou, l'air de rien.
? axb5 | Prends. | Le pion a. | ...Cb4 menace en c2, mais ton fou prend c4 et tu es développé.
> Nb4 | Il menace une fourchette.
? Bxc4 | Laisse-le faire. | Le fou roi. | S'il prend la tour en a1, son cavalier n'en sort plus et e6 te donne l'attaque.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 Bb7 | Il protège c6 mais oublie e6.
? e6 | Un coup de tonnerre. | Le pion e. | S'il prend, son fou f8 est enterré et Cg5 attaque tout.
* r:f3g5 surprised
> f6 | Il refuse.
? Be2 | Développe. | Le fou roi. | Ton pion e6 est une arête : il ne sortira pas ses pièces de l'aile roi avant longtemps.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 Be6 | Le fou bouche son propre pion.
? axb5/Ng5 | Ouvre. | Le pion a. | Après les échanges, Cg5 attaque ce fou.
> Nxc3 | Il échange.
? bxc3 | Reprends. | Le pion b. | Cg5 arrive avec gain de temps.
> cxb5 | Il reprend.
? Ng5 | Attaque le fou. | Le cavalier. | Il devra le bouger : alors e6, et sa structure explose.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 Nxc3 | Il échange trop tôt : sans ...e6, la case f7 est nue.
? bxc3 | Reprends. | Le pion b. | La case d5 est vide : e6 et Cg5 gagnent en force.
> e6 | Il se ferme.
? Ng5 | Tout de suite. | Le cavalier. | Df3 ou Dh5 suivent. Ici, tu es un peu mieux.

# geller-gambit-cavalier | 6...Cg4, 6...Cfd7, 6...Cg8 | Si le cavalier ne va pas en d5, tu es mieux. Voici pourquoi.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Ng4 | Il cherche f2.
? Be2/h3 | Développe. | Le fou roi. | Le cavalier g4 n'a qu'une retraite : h6. Rien ne presse.
> e6 | Il ouvre f8.
? O-O | Roque. | Le petit roque. | Puis h3 : au bord, ton fou c1 mange le cavalier et ses pions g et h se dédoublent.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nfd7 | Il recule prudemment.
? e6 | Donne un pion ! | Le pion e. | Son cavalier ne peut pas prendre. Il doit abîmer ses pions.
> fxe6 | Forcé, ou presque.
? a4 | Attaque la chaîne. | Le pion a. | Deux pions pour un roi sans abri : Cg5 et Fd3 visent e6 et h7.
* r:f3g5 r:f1d3
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Ng8 | Retour à l'écurie.
? a4 | Attaque b5. | Le pion a. | Il a perdu deux coups. Tu vas récupérer c4 avec un développement royal.
> b4 | Il pousse.
? Ne4 | Au centre. | Le cavalier. | La case d6 est sous ses yeux. Fxc4 suit.

# geller-gambit-autre | S'il ne garde pas le pion | 5...Fg4, 5...e6, 5...Fe6 : tu reprends c4 et le centre est à toi.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 Bg4 | Un amateur sur cinq. Il cloue.
? Bxc4 | Reprends ton pion. | Le fou roi. | Matériel égal et deux pions au centre. L'ouverture est gagnée.
> e6 | Il se ferme.
? Be3/O-O | Soutiens d4. | Le fou dame. | Roque, h3, De2 et les tours en d1 et c1 : le plan classique du grand centre.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 Bg4 Bxc4 Bxf3 | Il échange pour attaquer d4.
? gxf3 | Du pion. | Le pion g. | Dxf3 laisserait ...Dxd4. Du pion, ton centre est large et la colonne g s'ouvre.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 e6 | Il rend le pion.
? Bxc4/e5 | Reprends. | Le fou roi. | Centre idéal. Il n'a ni fou libre ni espace.
> b5 | Il gagne un temps.
? Bd3 | Recule vers h7. | Le fou. | e5 et Ce4 arriveront. Ses pions c6 et b5 sont des cibles.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 Be6 | Il défend avec le fou.
? Ng5 | Attaque ce fou. | Le cavalier. | Il le perd ou le recule. Dans les deux cas, c4 te revient.
> Bg4 | Il contre-attaque ta dame.
? f3 | Chasse-le. | Le pion f. | Il recule, tu prends c4 et f7 est attaqué deux fois.
q Il répond 5...b5 et 7...e6 : contre qui jouer 5.e4 ? | La théorie tient pour les noirs, mais il faut la connaître. Contre un spécialiste de la slave, préfère 5.a4.
+ Contre ceux qui n'ont jamais étudié 5.e4
- Contre les grands théoriciens
- Contre personne : le gambit perd
`,
);

const petitsGambitsBlancs = opening(
  {
    id: "petits-gambits-blancs",
    title: "Petits gambits blancs",
    description: "Jerome, Krejcik et Grob : trois curiosités, dites honnêtement. À connaître pour rire, pour surprendre, et pour savoir les punir.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+",
  },
  `
# petits-gambits-blancs-jerome | Le gambit Jerome | Deux pièces pour un roi dehors. Objectivement perdu, et pourtant.
> e4 e5 | Une partie ouverte.
? Nf3 | Attaque e5. | Le cavalier roi. | Tout est normal.
> Nc6 | Il défend.
? Bc4 | Vise f7. | Le fou roi. | L'italienne.
> Bc5 | Il fait de même.
? Bxf7+/c3/O-O | Le coup déraisonnable. | Le fou, avec échec. | Le gambit Jerome. Soyons francs : c'est mauvais. Mais il faut savoir le réfuter.
* surprised
> Kxf7 | Il prend.
? Nxe5+ | Et encore ! | Le cavalier, avec échec. | Une deuxième pièce. Tu en regagneras une seule.
> Nxe5 | Il prend tout.
? Qh5+ | Double attaque. | La dame. | Échec, et le cavalier e5 pend. C'est là que beaucoup s'affolent.
* r:h5f7 g:h5e5
> Ng6 | Une des bonnes réponses.
? Qd5+ | Attaque l'autre pièce. | La dame au centre. | Le fou c5 tombe.
> Ke8 | Il se cache.
? Qxc5 | Reprends. | La dame. | Une pièce contre deux pions, et son roi ne roquera plus. Joue d4, roque, f4.
q Combien coûte le gambit Jerome ? | Il te manque plus de deux pions de valeur. Contre quelqu'un de calme, tu perds. Une blague de blitz.
+ Trop cher : à garder pour le blitz
- Rien : c'est égal
- Il gagne par force

# petits-gambits-blancs-jerome-roi | Jerome : où va son roi ? | 6...g6, 6...Re6, 6...Rf8 et les refus.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+ g6 | Il laisse le cavalier, avec une idée.
? Qxe5 | Prends. | La dame. | Tour h8 et fou c5 sont attaqués. Le meilleur pour lui : ...De7.
> d6 | Un vrai sacrifice : Blackburne a joué cela.
? Qxh8 | Prends la tour. | La dame. | Il faut oser, mais avec les yeux ouverts : ta dame est loin.
> Qh4 | Il menace mat en f2.
? d4 | Coupe le fou. | Le pion d. | Le fou c5 ne voit plus f2, et ton fou dame respire. Tu es mieux !
! O-O | ...Cf6 ! menace ...Cg4 et mat en h2, et ta dame h8 regarde de loin. C'est ainsi que Blackburne gagnait.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+ Ke6 | Le roi marche vers toi !
? Qf5+ | Encore échec. | La dame. | Il n'a qu'une case.
> Kd6 | La voilà.
? f4 | Attaque le cavalier. | Le pion f. | Il garde l'avantage, mais il joue sur un fil. C'est tout ce qu'on peut espérer.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Ke8 | Il refuse le cavalier. Aïe.
? Nxc6 | Prends une pièce. | Le cavalier. | Deux pions et une pièce rendue : le gambit est remboursé. La partie est égale.
! Qh5+ | Tentant : ...Rf8 serait mat en f7. Mais ...g6 ! puis ...Fxf2+ te laisse perdant.
> Qh4 | Il attaque e4 et f2 au lieu de reprendre.
? d4 | Coupe la diagonale. | Le pion d. | f2 est sauvé, et ton cavalier c6 mange encore. De2 répondra à ...Dxe4+.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kf8 | Il ne prend pas : il a peur.
? Bb3/Bd5/Bc4 | Recule. | Le fou. | Un pion de plus et son roi ne roquera pas. Joue tranquillement : le bluff a payé.

# petits-gambits-blancs-krejcik | Le gambit Krejcik : 1.d4 f5 2.g4 | Contre la hollandaise, frapper f5 avant qu'il ne roque.
? d4 | Une partie de pion dame. | Le pion d. | Tu attends de voir s'il joue la hollandaise.
> f5 | La voici. Elle affaiblit la diagonale e8-h5.
? g4/c4/Nc3 | Attaque ce pion. | Le pion g, deux cases. | Le gambit Krejcik. Tu veux la colonne g ou la colonne h.
> fxg4 | Il prend.
? h3/e4 | Demande-lui son pion. | Le petit pion h. | S'il prend encore, tu ouvres tout pour une tour et un cavalier.
> gxh3 | Trop gourmand.
? Nxh3/Nc3/Qd3 | Développe en prenant. | Le cavalier roi. | Cg5 ou Cf4, puis e4. Son roque a perdu son premier rempart.
* r:h3g5 r:h1h7
> d5 | Il prend le centre.
? Ng5 | Vise h7 et e6. | Le cavalier. | Tour h1, cavalier g5, dame en d3 : trois pièces convergent sur h7.
@ d4 f5 g4 fxg4 h3 d5 | Il ne prend pas et occupe e4.
? hxg4/Nc3 | Reprends. | Le pion h. | Le pion est rendu et la colonne h est ouverte.
> Bxg4 | Il reprend.
? f3/Nc3 | Chasse le fou. | Le pion f. | Puis Cc3 et e4. Un pion de moins, un grand centre.
@ d4 f5 g4 fxg4 h3 g3 | Le meilleur refus : il ferme.
? fxg3 | Reprends. | Le pion f. | Matériel égal, et e4 viendra avec la colonne f ouverte pour toi.
q Que cherche 2.g4 ? | Le pion f5 a quitté f7. Si f5 disparaît, e4 est à toi et son roi manque d'air.
+ Supprimer f5 pour pouvoir jouer e4
- Mater en quatre coups
- Gagner la tour a8

# petits-gambits-blancs-krejcik-refus | S'il refuse le Krejcik | 2...e6, 2...Cf6, 2...d6, 2...d5.
@ d4 f5 g4 e6 | Un sur deux : il protège.
? gxf5 | Prends. | Le pion g. | Tu ouvres la colonne g et son pion f5 reste isolé devant.
> exf5 | Il reprend.
? Nc3/h4/Bf4 | Développe. | Le cavalier dame. | Fg2, e3, Fd3 ou Dh5+ : f5 est ta cible, la colonne g ton chemin.
@ d4 f5 g4 Nf6 | Il contre-attaque g4.
? gxf5/g5 | Prends encore. | Le pion g. | Il reprendra avec du retard : Dd3 garde le pion.
> d5 | Il ouvre son fou.
? Qd3 | Garde le pion. | La dame. | Son fou c8 ne peut pas reprendre. Tu as vraiment un pion de plus.
@ d4 f5 g4 d6 | Solide et passif.
? gxf5 | Ouvre. | Le pion g. | Il reprend du fou, que tu chasseras avec e4.
> Bxf5 | Il reprend.
? Nc3 | Prépare e4. | Le cavalier dame. | Le pion e4 gagnera un temps sur ce fou.
@ d4 f5 g4 d5 | Il bloque e4 : la réponse la plus sûre.
? Bg2/g5/Nc3 | Développe. | Le fou roi. | Il vise d5. Le jeu est égal, avec c4 dans l'air.

# petits-gambits-blancs-grob | Le gambit Grob : 1.g4 d5 2.Fg2 | Un pion g pour la grande diagonale. Tout tourne autour de b7.
? g4/e4/d4 | Un premier coup étrange. | Le pion g, deux cases. | L'attaque Grob. Elle affaiblit ton roi : tu pars un peu moins bien, sache-le.
> d5 | Il attaque g4.
? Bg2 | Laisse-le ! | Le fou, à la place du pion. | Le pion g4 est l'appât. La diagonale h1-a8 est le piège.
* r:g2b7 r:g2a8
> Bxg4 | Une fois sur deux, il mord.
? c4 | Attaque d5. | Le pion c. | Son fou c8 est parti : b7 n'est plus gardé. Db3 et le fou g2 y convergent.
* r:d1b3 r:b3b7
> c6 | Le plus joué.
? cxd5/Qb3 | Ouvre la diagonale. | Le pion c. | Plus il reprend, plus ton fou voit loin.
> cxd5 | Il reprend.
? Qb3 | Vise b7 et d5. | La dame. | Deux cibles. ...Cf6 défend d5, pas b7.
> Nf6 | Il défend d5.
? Qxb7 | Prends. | La dame. | Pion regagné, tour a8 attaquée. Il doit jouer ...Cbd7 et garde un petit avantage de temps.
q Que regarde le fou g2 dans ce gambit ? | b7 et la tour a8 derrière. C'est pour cela que ...Fxg4 est risqué : le fou quitte la garde de b7.
+ b7 et la tour a8
- f7
- h7

# petits-gambits-blancs-grob-pieges | Grob : les erreurs après 3.c4 | 3...dxc4, 3...e6, 3...Fe6, 4...Db6, 5...Fc8, 5...Db6.
@ g4 d5 Bg2 Bxg4 c4 dxc4 | Il prend un pion et ouvre ta diagonale.
? Bxb7 | Prends. | Le fou. | La tour a8 n'a plus de sortie.
> Nd7 | Il bouge la seule pièce utile : la tour tombe.
? Bxa8 | Prends la tour. | Le fou. | Il reprendra, et sa dame visera ta tour h1.
> Qxa8 | Il reprend. Attention à h1 !
? f3 | Ferme la diagonale. | Le pion f, une case. | Le seul coup : la tour et le fou g4 sont en jeu. Il a de l'activité, tu as la qualité.
* y:h1
@ g4 d5 Bg2 Bxg4 c4 e6 | Il soutient d5.
? Qa4+ | Échec et clé de la porte. | La dame. | Son fou est parti de c8 : il n'a plus de bonne parade à l'aile dame.
> b5 | Il gagne un temps... non, il donne un pion.
? Qxb5+ | Prends. | La dame. | Matériel égal, et son aile dame est nue.
@ g4 d5 Bg2 Bxg4 c4 Be6 | Il recule pour défendre d5.
? Qb3 | Vise b7. | La dame. | b7 et d5 ensemble : il ne peut tenir les deux.
> Nf6 | Il défend d5.
? Qxb7 | Sers-toi. | La dame. | Pion regagné et tu es même un peu mieux.
@ g4 d5 Bg2 Bxg4 c4 c6 cxd5 cxd5 Qb3 Nf6 Qxb7 Qb6 | Il croit forcer l'échange.
? Qxa8 | Prends la tour. | La dame. | Il espère l'enfermer, mais Cc3 et Fxd5 la libèrent.
* happy
@ g4 d5 Bg2 Bxg4 c4 e6 Qb3 b6 | Il défend b7 du pion : la diagonale s'ouvre.
? cxd5 | Ouvre. | Le pion c. | S'il reprend en d5, ton fou prend et la tour a8 est perdue.

# petits-gambits-blancs-grob-refus | Il ne prend pas g4 | 2...c6, 2...e5, 2...h5, 2...Cf6 et 1...e5.
@ g4 d5 Bg2 c6 | Il ferme ta diagonale : la bonne idée.
? h3/g5 | Protège g4. | Le petit pion h. | Plus rien à gagner en b7 : tu joues une partie d'espace. d3, Cf3, c4.
> e5 | Il prend le centre.
? d4 | Conteste. | Le pion d. | Sans cela, il t'étouffe. Après ...e4, c4 attaque sa chaîne.
@ g4 d5 Bg2 e5 | Un grand centre.
? d4 | Frappe tout de suite. | Le pion d. | c4 serait puni par ...dxc4. Ici, tu ouvres pendant que d5 est faible.
> exd4 | Il prend.
? Qxd4 | Reprends. | La dame. | d5 est attaqué par la dame et le fou. Cc3 ajoute une pièce.
* r:g2d5 r:d4d5
@ g4 d5 Bg2 h5 | Il attaque le pion.
? g5/gxh5 | Passe. | Le pion g. | La chaîne g5 gêne son cavalier. Protège-la avec h4.
@ g4 d5 Bg2 Nf6 | Il attaque g4 avec un cavalier.
? g5 | Chasse-le. | Le pion g. | Il doit bouger encore, et d5 n'a plus de gardien.
> Nfd7 | Il recule.
? Bxd5 | Prends. | Le fou. | Il prendra g5 en échange. Une partie égale : dans une Grob, c'est une fête.
@ g4 e5 | L'autre premier coup.
? Bg2 | Développe. | Le fou. | Sa réponse la plus gênante est ...h5 : il ouvre la colonne h.
> h5 | La voici.
? gxh5 | Prends. | Le pion g. | Tu gardes un pion de plus un moment. Puis d4 et Cf3 : il faut du centre, vite.
`,
);

export const GAMBITS_WHITE = [scotchGambit, sicilianWing, staunton, tennison, kingsGambitWild, viennaGambit, cochraneHalloween, frenchGambits, goringGambit, urusovNakhmanson, gellerGambit, petitsGambitsBlancs];
