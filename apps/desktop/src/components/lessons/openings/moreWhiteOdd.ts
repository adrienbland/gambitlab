import { opening } from "./build";

/* Flank and rare first moves for White. The text says plainly what each one is worth. */

export const nimzoLarsen = opening(
  {
    id: "nimzo-larsen",
    title: "La Nimzo-Larsen : 1.b3",
    description: "Le fou en b2 dès le deuxième coup, le centre attaqué de loin, puis Fb5, f4 ou c4 selon sa réponse.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "b3 e5 Bb2 Nc6 e3",
  },
  `
# nimzolarsen-idea | L'idée : laisser le centre pour mieux le viser | Un fou, une diagonale, une cible : e5.
? b3 | Un petit pion à l'aile dame. | Le pion b, une case. | Nimzowitsch puis Larsen en ont fait une arme : tu ne touches pas le centre, tu le regardes de loin.
> e5 | Un bon noir prend ce qu'on lui laisse.
? Bb2 | Attaque tout de suite. | Le fou, en b2. | Le pion e5 doit déjà être défendu. Voilà ton premier temps gagné.
* g:b2e5
> Nc6 | Il le défend.
? e3/c4 | Ouvre l'autre fou. | Un petit pas. | Fb5 menacera le défenseur. Tout ton jeu tourne autour de cette case e5.
q Que cherches-tu contre un grand centre noir ? | Fb5 contre le cavalier, f4 ou d4 contre le pion : tu attaques ce qui soutient, puis ce qui est soutenu.
+ À attaquer ses défenseurs, puis à le frapper avec f4, c4 ou d4
- À le copier au plus vite
- À échanger les dames

# nimzolarsen-e5-d5 | Contre 1...e5 et ...d5 : Fb5 et la case e5 | Une Nimzo-indienne à l'envers.
@ b3 e5 Bb2 Nc6 e3 d5 | Il prend tout le centre. Un joueur sur deux.
? Bb5 | Cloue le défenseur de e5. | Le fou f1. | La menace est concrète : échanger en c6, puis prendre e5.
> Bd6 | Il défend le pion.
? Nf3/f4 | Attaque-le encore. | Le cavalier roi. | f4 est l'autre façon, plus violente : on la voit dans la leçon suivante.
> f6 | Il le soutient d'un pion. Solide, mais ses cases claires s'affaiblissent.
? O-O/c4 | Roque. | Petit roque. | Son roi mettra plus de temps que le tien.
> Ne7 | Il finit son développement.
? c4/d4 | Frappe d5. | Le pion c, deux cases. | Le centre noir est grand mais raide. Plan : Cc3, cxd5, et la pression sur la grande diagonale.

# nimzolarsen-f4 | L'attaque f4 | Quand son fou est en d6, ouvre la diagonale vers g7.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 | La position idéale pour surprendre.
? f4/Nf3 | Frappe e5 par l'aile. | Le pion f, deux cases. | S'il prend, la diagonale s'ouvre jusqu'à h8.
> Qe7 | La meilleure idée : garder e5 et surveiller e3.
? Nf3 | Un attaquant de plus. | Le cavalier roi. | Trois pièces et un pion visent e5.
> f6 | Il soutient encore.
? c4/Nc3/O-O | Le centre se fissure. | Le pion c. | d5 et e5 sont attaqués en même temps. Tu es mieux.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 f4 exf4 | Il a pris, sans regarder la grande diagonale.
* happy
? Bxg7 | Traverse l'échiquier ! | Ton fou b2. | La tour h8 est condamnée.
> Qh4+ | Sa seule chance de compliquer.
? Kf1 | Sors calmement. | Le roi, une case de côté. | Il n'a pas d'autre échec utile, et la tour tombe au prochain coup.

# nimzolarsen-e5-other | Contre 1...e5 : ...Cf6, ...d6, ...f6 et ...e4 | Quatre façons de tenir e5, quatre réponses.
@ b3 e5 Bb2 Nc6 e3 Nf6 | Il se développe sans ...d5.
? Bb5/Nf3/c4 | Attaque le défenseur. | Le fou f1. | Le même motif. S'il l'oublie, e5 tombe.
> d6 | Le bon coup.
? Ne2/Nf3/d4/c4/Bxc6+ | Développe et prépare d4 ou f4. | Le cavalier roi, en e2. | Il laisse le pion f libre. O-O et f4 suivront.
@ b3 e5 Bb2 d6 | Solide. e5 est bien gardé.
? e3/c4/g3 | Prépare d4. | Un petit pas. | Puisqu'on ne peut pas prendre e5, on va le forcer à choisir.
> Nf6 | Il se développe.
? d4/c4/Nf3/Ne2 | Frappe. | Le pion d. | S'il échange, ton fou b2 devient magnifique. S'il pousse, tu joues c4 et Cc3.
@ b3 e5 Bb2 f6 | Il bouche sa propre case f6.
? e4/c4/d4/e3 | Prends le centre, cette fois ! | Le pion e, deux cases. | Fc4 visera g8 et f7 : son roi ne pourra pas roquer.
> Ne7 | Il se développe comme il peut.
? Nc3/Nf3 | Développe, le reste suivra. | Le cavalier dame. | Dh5+ et Fc4 sont dans l'air. Il a payé cher la défense de e5.
@ b3 e5 Bb2 e4 | Il pousse pour fermer ta diagonale... et l'ouvre en grand.
? d3/e3/Nc3/c4 | Attaque ce pion avancé. | Un petit pion central. | Il n'a pas de soutien. S'il échange en d3, tes pièces sortent toutes seules.

# nimzolarsen-d5 | Contre 1...d5 et ...e6 : c4 | Un gambit dame de travers, avec le meilleur fou.
@ b3 d5 Bb2 Nf6 | Il ne met pas de pion en e5 : ton fou respire.
? e3/Nf3 | Développe. | Un petit pas. | Tu gardes le choix entre c4, f4 et d4.
> e6 | Il soutient d5.
? Nf3/Be2/c4 | Surveille e5. | Le cavalier roi. | e5 sera ta case, comme toujours ici.
> Be7 | Il prépare le roque.
? c4/Be2 | Presse le centre. | Le pion c. | S'il prend, tu reprends du pion b : un pion de plus au centre.
> O-O | Il roque.
? Nc3/Be2 | Développe. | Le cavalier dame. | Il ne cache pas le fou longtemps : dès qu'il saute, la diagonale revient.
> c5 | Il se libère.
? cxd5 | Ouvre. | Prends d5. | Plan : Tc1, Fe2, O-O, d4. Position simple où ton fou b2 est souvent le plus beau.

# nimzolarsen-c5 | Contre ...d5 et ...c5 : Fb5 encore | Doubler ses pions, puis occuper e5.
@ b3 d5 Bb2 c5 | Il prend de l'espace et te laisse e5.
? e3/Nf3 | Prépare Fb5. | Un petit pas. | On échange le cavalier qui gardera e5.
> Nc6 | Précisément lui.
? Bb5/Nf3 | Cloue-le. | Le fou f1. | Tu joues une Nimzo-indienne avec les blancs, et un temps de plus.
> Bd7 | Il se décloue.
? Nf3 | Développe vers e5. | Le cavalier roi. | O-O, d3, Cbd2, puis Ce5 et f4.
@ b3 d5 Bb2 c5 e3 Nc6 Bb5 a6 | Un joueur sur trois pose la question. Il va regretter la réponse.
? Bxc6+ | Échange. | Prends le cavalier. | Pions doublés en c, et plus personne pour garder e5.
> bxc6 | Il reprend.
? f4/Nf3/d3 | Verrouille e5. | Le pion f, deux cases. | Cf3, O-O, Ce5 : ses deux fous regardent des murs. Tu es mieux.

# nimzolarsen-autrement | Contre 1...Cf6, ...Cc6, ...b6 et ...d4 | Quand il ne s'engage pas, choisis ton centre.
@ b3 Nf6 Bb2 g6 | Il oppose son fou au tien.
? Nf3/e3/c4/d4 | Développe. | Le cavalier roi. | Échanger en f6 est tentant, mais tu y laisserais ta meilleure pièce.
> Bg7 | Face à face.
? c4/e3/d4/g3 | Prends du terrain. | Le pion c. | e3, Fe2, O-O, puis d4 : une anglaise où ton fou est déjà sorti.
@ b3 d5 Bb2 Nc6 | Il veut ...e5 à tout prix.
? Nf3/d4 | Interdis-le. | Le cavalier roi. | Sans ...e5, son cavalier c6 bouche le pion c. Il est mal organisé.
> Bg4 | Il attaque le gardien.
? d4/e3 | Garde le contrôle de e5. | Le pion d. | S'il échange en f3, tu as les deux fous.
@ b3 b6 | Il copie. Alors on se décale.
? Bb2/e4 | Sors ton fou. | Il va en b2. | Rien ne presse.
> Bb7 | Deux tireurs face à face.
? Nf3/e3/c4 | Développe : g2 est visé. | Le cavalier roi. | e3, c4, Cc3, d4 : prends le centre qu'il refuse.
@ b3 d5 Bb2 d4 | Il pousse pour gêner ton fou.
? Nf3/e3/c3 | Attaque ce pion. | Le cavalier roi. | Trop avancé, trop seul : e3 va le faire tomber ou l'échanger à ton avantage.

# nimzolarsen-traps | Pièges à poser et à éviter | e5 en l'air, et g2 qu'on oublie.
@ b3 e5 Bb2 Nc6 e3 Nf6 Bb5 a6 | Il chasse ton fou... et il oublie pourquoi il était là.
* happy
? Bxc6 | Élimine le gardien. | Prends le cavalier. | e5 n'a plus de défenseur.
> dxc6 | Il reprend.
? Bxe5 | Un pion entier. | Ton fou b2. | Il aura un peu de jeu avec ses deux fous. Toi, un pion de plus et une position saine.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd7 | L'autre oubli : il se décloue mais ne garde plus e5.
? Bxc6 | Même recette. | Prends le cavalier. | Un défenseur de moins.
> Bxc6 | Il reprend du fou.
? Bxe5 | Et le pion. | Le fou b2. | S'il joue ...Dg5, réponds tranquillement : attaquer g2 et e5 à la fois est sa seule idée.
> Qg5 | Le voici, le double coup !
? Nf3 | Développe avec un temps, sans paniquer. | Le cavalier roi. | Si elle prend g2, Tg1 la chasse et ta tour prend g7. Sinon, tu as gardé ton pion.
! Bxc7 | ...Dxg2 : la tour h1 est attaquée et ton aile roi s'écroule. Un pion ne vaut pas cela.
q Quel point de ta position devient fragile quand tes deux fous sont partis ? | Le fou f1 est allé en b5, le fou c1 en b2. Une dame en g5 ou g4 vise g2 : garde Cf3 et Tg1 en réserve.
+ Le pion g2
- Le pion a2
- La case b3
`,
);

export const bird = opening(
  {
    id: "bird",
    title: "L'ouverture Bird : 1.f4",
    description: "Tenir e5 avec un pion de côté. Une hollandaise avec un temps de plus, et le gambit From à connaître par cœur.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "f4 d5 Nf3 Nf6 e3",
  },
  `
# bird-idea | L'idée : e5, et l'aile roi | Un pion de côté contrôle une case du centre.
? f4 | Le pion f, deux cases. | À côté du roi. | Henry Bird lui a donné son nom. Elle tient e5, ouvre la future colonne f... et découvre un peu ton roi.
* g:f4e5 r:e1h4
> d5 | La réponse la plus courante.
? Nf3/e3/b3 | Un second gardien. | Le cavalier roi. | Il tient e5, et surtout h4 : plus d'échec de la dame sur cette diagonale.
> Nf6 | Il développe.
? e3/g3/b3/d3 | Choisis ta formation. | Un petit pas. | Trois maisons possibles : Fb2, le mur Stonewall, ou le Leningrad avec g3.
q Quel est le prix honnête de 1.f4 ? | Le coup n'aide aucune pièce à sortir et ouvre e1-h4. Les noirs égalisent sans mal : tu joues pour les idées.
+ La diagonale e1-h4 s'ouvre et rien ne se développe
- Tu perds le pion f4
- Tu ne peux plus roquer

# bird-b3 | La Bird avec Fb2 : contre ...e6 | Le fou, le cavalier e5, la tour f3 : l'attaque classique.
@ f4 d5 Nf3 Nf6 e3 e6 | Il ferme son fou : c'est le meilleur moment pour b3.
? b3/Be2/d4 | Prépare la grande diagonale. | Un petit pion. | Le fou en b2 et le pion f4 tiennent e5 ensemble.
> Be7 | Il prépare le roque.
? Bb2 | En place. | Le fou. | Il regarde e5, f6 et g7.
> O-O | Il roque dans ta ligne de tir.
? Bd3/Be2 | L'autre fou aussi. | Vers h7. | Les deux fous côte à côte, tournés vers son roi : souviens-toi de l'image.
* g:b2g7 g:d3h7
> c5 | Il réagit au centre.
? O-O | Roque. | Petit roque. | La tour est déjà sur la bonne colonne.
> Nc6 | Il développe.
? Ne5/a3/c4/a4 | L'avant-poste. | Le cavalier. | Tf3-h3 et Dh5 suivent. Le double sacrifice de fous de Lasker, en 1889, vient de ce schéma.

# bird-classical | La Bird classique : contre ...g6, avec Fe2 et De1 | La dame part à l'aile roi, par une porte dérobée.
@ f4 d5 Nf3 Nf6 e3 g6 | Son fou ira en g7, face à la diagonale que tu visais. Ne joue pas b3 par habitude.
? Be2/c4/b3/d4 | Développe simplement. | Le fou f1, une case. | Le plan n'est plus e5, mais e4 : ton fou reste modeste, ton pion fera le bruit.
> Bg7 | Il garde e5.
? O-O | Roque. | Petit roque. | Avant e4, le roi quitte la diagonale e1-h4.
> O-O | Il roque.
? d3 | Prépare e4. | Un petit pion central. | Il faudra trois soutiens : le pion d3, un cavalier et la dame.
> c5 | Il prend l'espace à l'aile dame.
? Qe1/a4/c3 | Deux idées en un coup. | La dame, une case de côté. | Elle soutient e4 et regarde h4. De là, f5 et Fh6 deviendront une attaque.
* g:e1h4 y:e4
> Nc6 | Il presse le centre.
? a4/c3/Nc3/Nbd2/Na3/h3/Qh4 | Freine son aile dame d'abord. | Le pion a, deux cases. | Il est un peu mieux, soyons francs. Mais Ca3, c3 et e4 te donnent un plan clair.
q Où va la dame blanche dans ce schéma ? | De1-h4, puis f5, Fh6 et Cg5 : la même attaque que les noirs mènent dans la hollandaise classique.
+ En h4, par e1, face au roi noir
- En b3, contre b7
- En d2, derrière le fou

# bird-leningrad | La Bird avec g3 : contre ...g6 | La hollandaise de Leningrad, un temps en plus.
@ f4 d5 Nf3 Nf6 | Si tu crains que son fou g7 neutralise le tien, change de maison.
? g3/e3 | L'autre fianchetto. | Un petit pion. | Le fou en g2 garde aussi ton roi, un peu découvert par f4.
> g6 | Il fait pareil.
? Bg2 | En place. | Le fou. | Il vise d5.
> Bg7 | Lui aussi.
? O-O/d3 | Roque. | Petit roque. | Avec g2 et f3, ton roi est très bien gardé.
> O-O | Il roque.
? d3/c3 | Prépare e4. | Un petit pion central. | Tout le plan tient dans ce mot : e4. De1, Cc3 ou Cbd2, et tu pousses.
> c5 | Il prend l'espace à l'aile dame.
? Qe1/c3/a4/Ne5/Na3/Nc3 | Soutiens e4. | La dame, une case. | De1 prépare e4 puis Dh4. S'il joue ...d4 pour t'en empêcher, tu passeras par c3 ou Ca3-c4.

# bird-from | Le gambit From : 1...e5 | À connaître avant de jouer ta première Bird.
@ f4 e5 | Il offre un pion pour ouvrir ton roi. Sois précis, et le pion restera.
? fxe5 | Accepte. | Prends e5. | 2.e4 existe aussi : tu passes dans un gambit du roi. Mais prendre est le meilleur coup.
> d6 | Il veut ouvrir la diagonale vers h2.
? exd6/Nf3 | Prends encore. | Le pion. | On rend rarement service en refusant.
> Bxd6 | Menace : ...Dh4+ et mat bientôt !
* r:d6h2 r:d8h4
? Nf3 | Le seul coup sérieux. | Le cavalier roi garde h4. | Tout autre développement tranquille perd la partie.
! Nc3 | ...Dh4+, g3 Fxg3+, hxg3 Dxg3 mat. C'est le piège n°1 de la Bird.
> Nf6 | Le plus sain.
? g3/Nc3/d4/e3 | Bouche la diagonale. | Un petit pion. | h2 et g3 tiennent ensemble. Fg2 et O-O finiront le travail.
> h5 | Il attaque avec ses pions.
? d4/d3/Nc3 | Développe au centre. | Le pion d. | Un pion de plus et le centre : son attaque doit réussir vite, sinon il est perdu.

# bird-from-g5 | Le From avec ...g5 | La ligne la plus agressive : garde ton cavalier.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 | Il veut chasser le gardien de h4. Trois joueurs sur dix.
? d4/g3/d3 | Prends e5 en main. | Le pion d, deux cases. | Ton cavalier aura une vraie case quand il sera chassé.
> g4 | Il chasse.
? Ne5 | En avant. | Le cavalier. | S'il prend, les dames s'échangent et son attaque avec.
> Bxe5 | Il échange.
? dxe5 | Reprends. | Le pion d. | La colonne d s'ouvre.
> Qxd1+ | Les dames partent.
? Kxd1 | Reprends. | Le roi. | Plus de dames, plus d'attaque. Tu as un pion de plus et les deux fous.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Bg4 | Le clouage, le coup le plus fréquent à ton niveau.
? e3 | Ouvre ton fou f1. | Un petit pas. | Il fallait ce coup-là : s'il prend f3, ta dame reprend, et ...Dh4+ ne donne plus rien.
! d4 | ...Fxf3, exf3 Dh4+ : ton roi doit sortir. Prépare d'abord Fe2 et la reprise de la dame.
> Nc6 | Il se développe.
? d4/Be2/Nc3/Bb5 | Prends le centre. | Le pion d. | Le fou d6 ne voit plus grand-chose. Le pion de plus commence à compter.

# bird-autrement | S'il sort son fou ou joue ...c5 | ...Fg4, ...Cc6, ...c5 : échange les bons cavaliers.
@ f4 d5 Nf3 Bg4 | Il veut échanger le gardien de e5.
? e3/Ne5/d4/g3 | Laisse-le faire. | Un petit pas. | S'il prend, ta dame reprend vers l'aile roi. Tu auras les deux fous.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame. | Elle est à sa place. Plan : b3, Fb2, d3, Cd2, puis e4 ou c4.
@ f4 d5 Nf3 c5 e3 Nc6 | Il se développe à l'aile dame.
? Bb5/b3/Be2 | Attaque le gardien de e5. | Le fou f1. | Toujours la même idée : qui tient e5 ? Échange-le.
> Nf6 | Il se développe.
? Bxc6+/b3/O-O/Ne5 | Échange. | Prends le cavalier. | Pions doublés, et e5 est à toi pour toute la partie.
> bxc6 | Il reprend.
? b3/O-O/d3/Ne5 | L'autre fou. | Un petit pion. | Fb2, O-O, Ce5 : la même maison, et lui n'a plus de rupture facile.
@ f4 d5 Nf3 Nf6 e3 Bg4 | Le même clouage, un coup plus tard.
? h3/Be2/b3/c4 | Demande-lui. | Un petit pion. | Contre un fou en g4, h3 est rarement un coup perdu.

# bird-autrement-2 | Contre 1...e6, ...c5, ...Cc6, ...f5 | Quand il n'a pas joué ...d5, e4 devient possible.
@ f4 c5 | Il refuse ...d5.
? Nf3/e4/e3 | Développe. | Le cavalier roi. | e4 suivra : tu joues une attaque Grand Prix contre la sicilienne.
> Nc6 | Il développe.
? e4/e3/g3/c4 | Prends le centre. | Le pion e, deux cases. | f4 et e4 côte à côte : c'est la version la plus active de ton ouverture.
@ f4 e6 | Il est discret.
? Nf3/e4/Nc3 | Développe, et couvre h4 ! | Le cavalier roi. | Avec ...e6, la dame noire a un œil sur h4. Ne joue jamais g4 ici.
> Nf6 | Il développe.
? d3/e3/g3/c4/b3 | Prépare e4. | Un petit pion central. | Cc3 et e4 : un grand centre sans combat.
@ f4 f5 | Il copie.
? Nf3/c4/g3/e3 | Développe. | Le cavalier roi. | e4 en gambit existe, mais il n'apporte rien. Joue simple : g3, Fg2, c4.
@ f4 Nc6 | Un cavalier devant son pion c.
? d4/Nf3 | Prends la place. | Le pion d. | Il ne pourra plus attaquer d4 par ...c5. Cf3, e3, c4 : tu as plus d'espace.

# bird-traps | Pièges à éviter et à poser | Le mat le plus court du monde vient d'ici.
@ f4 e6 g4 Qh4# | Deux coups, et c'est fini : aucun mat n'est plus rapide. f4 et g4 ensemble, jamais !
@ f4 e5 fxe5 Qh4+ | Il croit pouvoir recommencer. Mais ici, tu as une bonne case.
? g3 | Bloque et chasse. | Un petit pion. | La dame doit bouger, et elle a déjà trop joué.
> Qe4 | Elle attaque la tour h1 et e5.
? Nf3 | Pare tout. | Le cavalier roi. | Il ferme la diagonale et garde e5. Cc3 suivra avec un nouveau temps. Tu gagnes presque déjà.
@ f4 e5 fxe5 Nc6 | Un autre faux From.
? Nf3 | Garde ton pion et h4. | Le cavalier roi. | Toujours lui.
> Bc5 | Il laisse e5 et vise g1.
? c3/e3/Nc3 | Prépare d4. | Un petit pion. | d4 gagne un temps sur le fou. Tu auras un pion de plus et tout le centre.
`,
);

export const orangutan = opening(
  {
    id: "orangutan",
    title: "L'orang-outan : 1.b4",
    description: "La Sokolsky : le pion b s'élance, le fou b2 vise e5 et g7. Rare, jouable, et pleine de pièges pour l'autre.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "b4 e5 Bb2 Bxb4 Bxe5",
  },
  `
# orang-idea | L'idée : troquer l'aile contre le centre | Ton pion b contre son pion e : un bon échange.
? b4 | Le pion b, deux cases. | De l'espace tout de suite. | Tartakover l'a jouée à New York en 1924, après une visite au zoo. Le surnom lui est resté.
> e5 | Il prend le centre et attaque b4.
? Bb2/a3 | Ne défends pas : contre-attaque. | Le fou, en b2. | Il vise e5. S'il prend b4, tu prends e5, et son pion du centre valait plus que le tien.
* g:b2e5 r:f8b4
> Bxb4 | Il prend.
? Bxe5 | Toi aussi. | Le fou. | Voilà le troc : tu as une majorité de pions au centre. Lui a de l'avance de développement.
> Nf6 | Il se développe.
? Nf3/e3/c3/Nc3 | Rattrape ton retard. | Le cavalier roi. | Plan : e3, Fe2, O-O, puis c4 et d4. Position un peu inférieure, mais riche.
q Pourquoi ce troc de pions te convient-il ? | Tu gardes les pions c, d et e contre c et d. À la longue, un pion central de plus aide à tout.
+ Un pion central vaut plus qu'un pion de l'aile
- Parce que tu gagnes un pion
- Parce que son roi ne peut plus roquer

# orang-exchange | La variante d'échange jusqu'au milieu de partie | c4 frappe d5 : ta majorité entre en jeu.
@ b4 e5 Bb2 Bxb4 Bxe5 Nf6 Nf3 | Développe-toi vite : c'est ton seul souci.
> O-O | Il est en avance.
? e3 | Libère le fou f1. | Un petit pas. | Fe2 et O-O viennent en deux coups.
> d5 | Il prend l'espace.
? c4/a3 | Attaque-le. | Le pion c, deux cases. | Le bon levier : échanger ton pion c contre d5 te laisse seul maître du centre.
> c5 | Il frappe à son tour.
? cxd5/Be2 | Échange. | Prends d5. | Puis Fe2, O-O, d4.
> Nxd5 | Il reprend.
? Be2/a3/Bb2/Nc3/Bc4 | Développe. | Le fou f1. | O-O ensuite. Tes pions d et e feront un beau couple quand tu joueras d4.

# orang-nc6 | Contre 2...Cc6 : b5 | Le pion continue, et e5 tombe.
@ b4 e5 Bb2 Nc6 | Il défend e5 du cavalier. Une erreur, très courante.
* happy
? b5 | Chasse le défenseur. | Le pion b avance encore. | Où qu'il aille, e5 n'est plus gardé.
> Nd4 | Neuf joueurs sur dix.
? e3 | Chasse-le encore. | Un petit pion. | Ne te presse pas de prendre : gagne d'abord un temps.
> Ne6 | Il recule.
? Bxe5 | Maintenant. | Le fou. | Un pion net, et son cavalier a joué trois fois.
> d6 | Il chasse ton fou.
? Bb2/Bg3 | Rentre à la maison. | Sur la même diagonale. | Cf3, Fe2, O-O, d4. Rien de brillant : juste un pion de plus.

# orang-d6 | Contre 2...d6 : l'espace à l'aile dame | Le coup le plus joué. Tu joues une sicilienne avancée.
@ b4 e5 Bb2 d6 | Solide. e5 tient, mais ce pion enferme le fou f8 : b4 n'est plus attaqué.
? e3/c4 | Développe tranquillement. | Un petit pas. | Rien ne presse : tu as le temps de sortir ton fou f1 et de préparer c4.
> Nf6 | Il se développe.
? c4/Be2/Nf3/b5 | Prends de l'espace. | Le pion c, deux cases. | b4 et c4 : ton aile dame marche la première.
> Be7 | Il prépare le roque.
? Nc3/a3/Nf3 | Développe. | Le cavalier dame. | Il vise d5.
> O-O | Il roque.
? Nf3/Qc2/a3/Be2 | Finis ton développement. | Le cavalier roi. | Fe2, O-O, puis d4 ou a4-b5. Égalité, et c'est toi qui connais le terrain.

# orang-d5 | Contre 1...d5 : une aile dame en marche | Il ne prend pas b4 : gagne de l'espace.
@ b4 d5 | Il joue classique.
? Bb2 | Ta diagonale. | Le fou. | ...e5 est déjà empêché pour un moment.
> Nf6 | Il développe.
? e3/a3/Nf3 | Garde b4 avec ton fou f1. | Un petit pas. | Un seul coup, deux services : la case e2 et la défense de b4.
> e6 | Il attaque b4.
? b5/a3 | Avance ou soutiens. | Le pion b, une case. | En b5, il gêne ...Cc6 pour longtemps.
> c5 | Il réagit.
? c4/Nf3/a4/bxc6 | Frappe d5. | Le pion c. | Si tout se ferme, tu as l'aile dame. Si tout s'ouvre, tu as le fou b2.
> Bd6 | Il se développe.
? Nf3 | Développe. | Le cavalier roi. | Fe2, O-O, d3, a4-a5 : un plan complet, sans risque.

# orang-f6 | Contre 2...f6 | Il tient e5 au prix de son roque.
@ b4 e5 Bb2 f6 | Cette fois b4 est attaqué, et e5 défendu.
? a3/b5 | Garde ton pion. | Un petit pion. | Offrir b4 pour attaquer par e4 et Fc4 est un vrai gambit, mais il est douteux. Reste solide.
> d5 | Il prend le centre.
? e3/d4 | Prépare c4. | Un petit pas. | Son centre est large, mais f6 affaiblit e6 et g8.
> Be6 | Il soutient.
? d4/c4/Nf3 | Frappe e5. | Le pion d, deux cases. | S'il pousse, c4 ! S'il échange, ton fou b2 revit.
> e4 | Il ferme.
? c4/Ne2/Nd2 | L'autre levier. | Le pion c. | Une française à l'envers, avec b4 déjà joué : ton aile dame a un temps d'avance.

# orang-autrement | S'il joue autre chose | ...Cf6, ...c5, ...a5 et ...d4 : chaque fois une réponse simple.
@ b4 Nf6 Bb2 e6 | Le plus fréquent après ...Cf6. Il attaque b4.
? b5/a3 | Avance. | Le pion b. | Il coupe la case c6 à son cavalier.
> d5 | Il prend le centre.
? e3/Nf3/a4 | Développe. | Un petit pas. | Cf3, c4, Fe2, O-O. Tu connais : c'est la même maison.
@ b4 c5 | Il attaque du mauvais côté.
? bxc5 | Prends. | Le pion b. | Pion d'aile contre pion d'aile, mais tu ouvres la colonne b pour ta tour.
> e6 | Il veut reprendre du fou.
? d4/Nf3 | Garde-le ! | Le pion d. | Il devra travailler pour récupérer c5. Tu es nettement mieux.
@ b4 a5 | Il attaque ton pion par le bord.
? b5 | Avance. | Le pion b. | Il a affaibli b6 et tu as gagné de l'espace.
> d5 | Il prend le centre.
? Bb2/Nf3/e3 | Développe. | Le fou. | Comme d'habitude : e3, Cf3, c4.
@ b4 d5 Bb2 d4 | Il ferme ta diagonale... croit-il.
? Nf3 | Attaque d4. | Le cavalier roi. | Ce pion avancé n'a pas d'amis.
> e5 | Il le soutient, mais il oublie quelque chose.
? Nxe5 | Prends. | Le cavalier. | S'il prend b4, c3 règle tout.

# orang-traps | Les pièges de l'orang-outan | Une tour en h8, trois fois.
@ b4 e5 Bb2 Bxb4 Bxe5 Nc6 | Il attaque ton fou... et lui montre le chemin.
* happy
? Bxg7 | Le fou plonge ! | En g7. | La tour h8 n'a pas de case. Elle est perdue.
* g:g7h8
@ b4 e5 Bb2 Bxb4 Bxe5 d6 | La même faute, sous une autre forme.
? Bxg7 | La même réponse. | En g7. | Seuls ...Cf6 et ...f6 protègent g7. Au moins un joueur sur cinq l'oublie.
@ b4 e6 Bb2 Bxb4 | Et encore une troisième façon de tomber dedans.
? Bxg7 | Tu sais déjà. | En g7. | Prendre b4 abandonne g7 : c'est toute l'âme de cette ouverture.
> d6 | Il espère enfermer ton fou.
? e3/Bxh8/c3 | Sois malin : rien ne presse. | Un petit pion. | Ouvre la dame et le fou. La tour ne peut pas s'enfuir.
q Et toi, quel danger surveilles-tu avec b4 ? | Dès que le fou b2 bouge ou que la diagonale f8-b4 s'ouvre, ce pion est en prise. Vérifie-le à chaque coup.
+ Le pion b4, attaqué dès que son fou f8 s'ouvre
- La case h2
- Un mat du couloir
`,
);

export const oddWhite = opening(
  {
    id: "odd-white",
    title: "Les ouvertures farfelues",
    description: "Van Geet, Saragosse, Grob, a3, e3 et autres curiosités : ce qu'elles valent vraiment, et comment s'en amuser.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "Nc3 d5 e4",
  },
  `
# odd-idea | Avant de rire : combien ça coûte ? | Un coup bizarre se paie en temps, en espace ou en sécurité.
@ Nc3 | La Van Geet. Un cavalier développé, rien d'abîmé.
q Que vaut 1.Cc3 ? | Le cavalier gêne le pion c, c'est tout. Tu perds ton petit avantage du trait, rien de plus.
+ L'égalité : c'est un vrai coup de développement
- C'est perdant
- C'est meilleur que 1.e4
@ c3 | La Saragosse. Un petit pion, qui prépare d4.
q Que vaut 1.c3 ? | Tu joueras d4 au coup suivant, bien soutenu. Tu as les noirs avec un coup utile en plus.
+ L'égalité aussi : solide et modeste
- Cela affaiblit le roi
- Cela perd un pion
@ g4 | Le Grob. Voilà qui est plus sérieux... dans le mauvais sens.
* worried
q Que vaut 1.g4 ? | Le roque court est abîmé et g4 est attaqué. Les noirs ont un vrai avantage. À garder pour le blitz et les amis.
+ C'est mauvais : les noirs sont déjà nettement mieux
- C'est égal
- C'est gagnant par surprise

# odd-vangeet | La Van Geet contre 1...d5 | 1.Cc3 d5 2.e4 : le cavalier rebondit.
@ Nc3 d5 | Il veut punir le cavalier par ...d4.
? e4/d4 | Provoque-le. | Le pion e, deux cases. | C'est la suite qui a du caractère. Deux réponses à connaître.
> dxe4 | S'il prend...
? Nxe4 | Reprends. | Le cavalier. | Il est superbe au centre, et personne ne peut le chasser vite.
> Bf5 | Il l'attaque.
? Ng3/Qf3 | Recule avec un temps. | Le cavalier attaque le fou. | Tu as une Caro-Kann où il n'a pas joué ...c6. d4, Cf3, Fc4 suivent.
@ Nc3 d5 e4 d4 | Plus d'un joueur sur deux pousse.
? Nce2/Nb1 | Recule du bon côté. | Vers l'aile roi. | Ce cavalier va en g3, puis en f5 ou h5. Son pion d4 est figé.
> e5 | Il fait un grand centre.
? Ng3/d3 | Continue le voyage. | Le cavalier. | Fc4, d3, Cf3, O-O : ton jeu est à l'aile roi. Il est un peu mieux, mais toi seul connais la carte.
> Nf6 | Il se développe.
? Bc4/d3/Nf3 | Vise f7. | Le fou f1. | Le pion d4 a laissé c4 libre. Ensuite d3 et Cf3, puis f4 si tu peux.

# odd-vangeet-e5 | La Van Geet contre 1...e5 | Cf3 et d4 : une écossaise où tu as gagné la surprise.
@ Nc3 e5 | Il répond comme à 1.e4.
? Nf3/e4 | Attaque e5. | L'autre cavalier. | Pas besoin de pousser e4 tout de suite.
> Nc6 | Il défend.
? d4/e4 | Ouvre le centre. | Le pion d, deux cases. | Il ne s'attendait pas à cela au troisième coup.
> exd4 | Il échange.
? Nxd4 | Reprends. | Le cavalier. | Tes deux cavaliers sont dehors, et e4 est encore en réserve.
> Nxd4 | Six joueurs sur dix échangent.
? Qxd4 | Reprends. | La dame. | Aucun cavalier ne peut plus la chasser : elle règne. Plan : Fg5 ou Ff4, O-O-O, e4.
@ Nc3 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 | Il attaque ton cavalier et f2.
? Ndb5 | Ignore-le et attaque c7 ! | Un cavalier saute. | S'il prend f2 ? Il ne peut pas : ton roi le garde. Et Cd5 arrive aussi.
* g:b5c7

# odd-saragossa | La Saragosse : 1.c3 | Jouer les noirs avec un coup d'avance.
@ c3 | Un tout petit pas. On ne se moque pas : il sert à d4.
> e5 | Le plus fréquent.
? d4/e4 | Frappe tout de suite. | Le pion d, deux cases. | Bien soutenu, il ne craint pas l'échange.
> exd4 | Il échange.
? cxd4 | Reprends du pion c. | Vers le centre. | Tu as un pion central, et la case c3 pour ton cavalier.
> d5 | Il bloque.
? Nc3/Bf4 | Développe. | Le cavalier dame. | Ff4, e3, Fd3, Cf3 : comme dans une Slave d'échange avec les couleurs inversées.
> Nf6 | Il développe.
? Bg5/Bf4/Nf3 | Cloue. | Le fou c1. | Sors-le avant de jouer e3. Tu es à l'aise partout.
@ c3 d5 | L'autre réponse classique.
? d4/Nf3 | Le même coup. | Le pion d. | Te voilà avec la formation la plus solide des échecs.
> Nf6 | Il se développe.
? Bf4/Nf3/Bg5/Nd2 | Le fou d'abord. | Vers c7. | Cf3, e3, Cbd2 : c'est le système de Londres. Tu y es arrivé par l'escalier de service.

# odd-a3-e3 | 1.a3 et 1.e3 : la sicilienne à l'envers | Un petit coup d'attente, puis c4.
@ a3 | Anderssen l'a essayé contre Morphy en 1858. Le message : « à toi de te découvrir ».
> e5 | Il prend le centre.
? c4/e3/e4/d4 | Réponds comme un Sicilien. | Le pion c, deux cases. | Tu joues une sicilienne avec les blancs, et a3 y est un coup utile.
> Nf6 | Il développe.
? Nc3/d3/g3/e3/Nf3 | Contrôle d5. | Le cavalier dame. | Le trait vaut un coup, et ton coup d'attente en est un bon.
> d5 | Il ouvre le jeu.
? cxd5 | Échange. | Prends. | Ton pion c part contre son pion central : le marché de toute sicilienne.
> Nxd5 | Il reprend.
? Nf3/Qc2/e3/e4 | Développe et vise e5. | Le cavalier roi. | d3 ou e3, Dc2, b4, Fb2 : le pion a3 sert enfin.
@ e3 e5 | Un petit pas de pion e. Ici aussi, c4 est le plan naturel.
? c4/d4/Nc3 | Le même coup. | Le pion c. | Cc3, a3, Dc2, d4 : une position saine, que ton adversaire n'a jamais préparée.
> d5 | Il ouvre trop vite.
? cxd5 | Prends. | Le pion. | Il perd un temps à reprendre avec la dame, que Cc3 chassera.

# odd-grob | Le Grob : 1.g4 | Mauvais, drôle, et plein de pièges. En toute connaissance.
? g4/e4/d4 | Allez, une fois dans sa vie. | Le pion g, deux cases. | Henri Grob a écrit un livre entier dessus. Le verdict moderne est sévère : -1,3.
* worried
> d5 | Il attaque g4.
? Bg2/h3 | Ignore sa menace. | Le fou, en g2. | Il vise d5 et b7. Un pion contre des diagonales... c'est un pari.
> Bxg4 | Un joueur sur deux prend.
? c4 | L'idée de Grob. | Le pion c, deux cases. | Frapper d5 pour ouvrir ta grande diagonale jusqu'à a8.
* g:g2b7
> c6 | La bonne réponse : il coupe la diagonale.
? cxd5/Qb3 | Ouvre. | Prends d5. | Sans son fou c8, b7 est fragile.
> cxd5 | Il reprend.
? Qb3 | Double attaque. | La dame. | b7 et d5. S'il joue bien (...Cf6 !), il reste nettement mieux. S'il recule, regarde la suite.
> Bc8 | Il recule pour garder b7... et perd d5.
? Bxd5 | Prends. | Le fou. | f7 et b7 sont attaqués. Le pion est revenu avec des intérêts.

# odd-grob-refused | Le Grob : quand il est raisonnable | ...e5 et ...c6 : limiter les dégâts.
@ g4 e5 | Il prend le centre et laisse g4 en paix.
? Bg2/h3/d3/Nc3 | Développe. | Le fou. | Le mal est fait. Joue maintenant comme si de rien n'était.
> d5 | Il attaque g4.
? d4/h3 | Réagis au centre. | Le pion d, deux cases. | Contre un grand centre, on frappe tout de suite. h3 tranquille est l'autre choix.
> exd4 | Il échange.
? Qxd4 | Reprends. | La dame. | Elle attaque d5 et g7. Tu as des lignes ouvertes, c'est tout ce que tu peux espérer.
@ g4 d5 h3 | La version calme : on garde le pion.
> e5 | Il a tout le centre.
? d4/Bg2/d3 | Ne le laisse pas s'installer. | Le pion d. | Honnêtement, il est mieux. Mais il devra le prouver sans livre.
q Après quel coup noir ton aile roi souffre-t-elle le plus dans le Grob ? | ...h5 ouvre la colonne h pendant que ton roque est déjà en ruine. C'est la réponse que les bons joueurs choisissent.
+ ...h5, qui attaque la chaîne g4-h3
- ...a6
- ...Ca6

# odd-traps | Les pièges qui font la réputation | Le mat étouffé au sixième coup, et le faux ami en g4.
@ Nc3 d5 e4 dxe4 Nxe4 Nd7 | Il prépare ...Cgf6. Un développement sage... et un piège dort en d6.
? Nf3/d4/Bc4 | Développe sainement. | Le cavalier roi. | Bon coup dans tous les cas. Le piège, lui, demande encore une faute.
> c6 | Il se croit dans une Caro-Kann. Son pion c ne garde plus d6.
? Qe2/d4/Bc4 | Développe ou tends le piège. | Pour le piège : la dame, colonne e. | De2 gêne un peu ton fou f1. d4 est aussi bon, mais moins drôle.
@ Nc3 d5 e4 dxe4 Nxe4 Nd7 Nf3 c6 Qe2 Ngf6 | La dame est venue en e2, et il n'a rien vu.
* happy
? Nd6# | Mat ! | Le cavalier entre en d6. | Son pion e est cloué par ta dame, et ses propres pièces étouffent le roi.
@ g4 d5 Bg2 Bxg4 c4 dxc4 | Dans le Grob, la gourmandise se paie.
? Bxb7 | La diagonale est ouverte. | Le fou traverse. | La tour a8 est attaquée. Il doit tout calculer, et toi tu souris.
> Nd7 | Il sauve la tour.
? h3/Nf3 | Chasse aussi l'autre fou. | Un petit pion. | Tu as récupéré ton pion et tes pièces sont vivantes. Objectivement, il reste un peu mieux.
q Quand jouer ces ouvertures ? | Une surprise use le temps et l'assurance de l'autre. Mais elle ne remplace pas un développement solide : garde ton vrai répertoire.
+ En blitz, pour surprendre et s'amuser
- Dans toutes tes parties sérieuses
- Seulement contre des joueurs plus forts et lents
`,
);
