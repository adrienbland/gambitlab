/** Openings for Black against 1.d4, 1.c4 and the rest. Format: see build.ts. */
import { opening } from "./build";

const kid = opening(
  {
    id: "kings-indian",
    title: "L'est-indienne",
    description: "...Cf6, ...g6, ...Fg7, ...d6. Laisser le centre, puis attaquer le roi : classique, Sämisch, fianchetto, quatre pions.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6",
  },
  `
# kid-idea | Le dispositif | ...Cf6, ...g6, ...Fg7, ...d6, roque.
> d4 | L'arme de Fischer et de Kasparov : on laisse le centre, puis on le frappe.
? Nf6 | Contrôle e4. | Le cavalier roi. | Souple.
> c4 | Il s'étend.
? g6 | Prépare ton fou. | Un petit pion. | Le futur gardien de ton roi.
> Nc3 | Il veut e4.
? Bg7 | Installe-le. | La grande diagonale. | Il vise d4.
> e4 | Un grand centre.
? d6 | Empêche e5. | Un petit pion. | Maintenant, à toi de choisir le moment.
> Nf3 | Il se développe.
? O-O | Roque. | Petit roque. | Tu frapperas par ...e5 ou ...c5.
q Quel coup lance le jeu noir dans la ligne classique ? | ...e5 bloque le centre après d5. Ensuite, ...f5 ouvre l'attaque sur le roi blanc.
+ ...e5
- ...a5
- ...h6

# kid-classical | La classique : l'attaque Mar del Plata | ...e5, ...Ce7, ...f5, ...g5.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 | La grande ligne.
? e5 | Frappe au centre. | Le pion e avance de deux cases. | S'il prend deux fois, tu récupères e4 grâce à ta tour.
> O-O | Il roque.
? Nc6/Nbd7/exd4 | Presse d4. | Le cavalier dame. | Tu l'invites à fermer.
> d5 | Il ferme.
? Ne7 | Ramène ton cavalier vers ton attaque. | Il passe par e7, vers g6. | Chacun son aile : lui la dame, toi le roi.
> Ne1 | Il prépare c5.
? Nd7/Ne8 | Libère le pion f. | Le cavalier f6 s'écarte. | ...f5 arrive.
> Nd3 | Il vise c5.
? f5 | Lance l'attaque. | Le pion f avance de deux cases. | Puis ...f4, ...g5, ...Cg6, ...h5, ...g4. Tout droit sur son roi !
* g:f5f4 g:g6g5

# kid-mdp-plan | La classique : mener l'attaque | ...f4, ...g5, ...h5, ...g4 : l'ordre des coups, et la défense.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 | Il a mis ses pièces à gauche. À toi de choisir ton rythme.
? Nf6/Kh8/a5 | Attaque e4. | Le cavalier revient. | Tu l'obliges à jouer f3 : ce pion-là sera ta cible, ...g4 viendra le mordre.
> f3 | Il tient e4.
? f4/Kh8 | Ferme le centre pour de bon. | Le pion f. | Plus rien ne passe au milieu : il ne peut plus te contrer au centre. La course commence.
> c5 | Il court à l'aile dame.
? g5 | Cours à l'aile roi. | Le pion g. | ...Cg6, ...h5, ...g4 : chaque pion ouvre la route au suivant.
* g:g5g4 g:h7h5
> Rc1 | Il double sur la colonne c.
? Ng6 | Amène le cavalier. | De e7 vers l'aile roi. | Il soutient ...h5-h4 et libère f8 pour ta tour, qui garde d6 et passera en g7.
q Que garder absolument dans cette attaque ? | Ton fou c8 ! Il soutient ...g4 et il est le seul à pouvoir se sacrifier en h3. L'échanger, c'est ranger l'attaque.
+ Le fou c8, même s'il a l'air de dormir
- Le pion a7
- Le cavalier e7, il défend tout

# kid-classique-autre | La classique : s'il ferme tôt ou échange | 7.d5, 7.dxe5, 7.Fe3 et 9.b4.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 | Presque un joueur sur deux ferme tout de suite.
? a5/Na6/Nh5 | Prépare la case c5. | Le pion a. | ...a5 empêche b4 : ton cavalier pourra vivre en c5 sans être chassé.
> O-O | Il roque.
? Na6 | Dirige-toi vers c5. | Par le bord. | Puis ...Cc5, ...Fd7, et ...Ch5 ou ...Ce8 pour jouer ...f5.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 | Il échange : il a peur de ton attaque.
? dxe5 | Reprends. | Le pion d6. | e5 a l'air sans défense. S'il échange les dames puis prend e5, regarde bien.
> Qxd8 Rxd8 Nxe5 | Il se sert.
? Nxe4 | Voilà pourquoi e5 ne craint rien. | Le cavalier prend au centre. | Le fou g7 est ouvert sur e5. Tu récupères tout, et ton jeu est libre.
> Nxe4 | Il prend.
? Bxe5 | Reprends. | Le fou. | Matériel égal, et ton fou règne sur la grande diagonale. Il doit encore développer.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 | L'attaque baïonnette : il ne perd pas un temps avec Ce1.
? Nh5/a5/Ne8 | Vise f4. | Le cavalier au bord. | Son cavalier n'est pas parti de f3, mais f4 est à toi. ...f5 suit.
> Re1 | Il prépare Ff1 contre ...Cf4.
? f5 | Frappe quand même. | Deux cases. | Tes pièces sortent. S'il joue Cg5, réponds ...Cf6 : e4 et d5 sont sous pression.

# kid-autrement | S'il joue autre chose : 5.Fd3, 5.h3, 5.Fg5 | Les développements naturels que tu verras le plus.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Bd3 | Un joueur sur cinq place le fou ici. Il garde e4 mais lâche d4.
? Bg4/e5/Nc6 | Profite de d4. | Le fou c8 cloue. | Le défenseur de d4 est cloué. ...Cc6 et ...Cfd7 : tout ton camp tire sur la même case.
> Be2 | Il perd un temps pour se déclouer.
? Bxf3/Nfd7 | Échange le gardien. | Le fou. | Tes pions seront sur cases noires : ce fou clair, tu peux t'en passer. ...Cc6 et ...e5 suivent.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 | Il empêche ...Fg4 et prépare g4.
? O-O/e5 | Roque. | Petit roque. | Un coup de pion ne développe rien. ...e5 répondra au centre.
> Nf3 | Il se développe.
? e5/Na6 | Frappe. | Deux cases. | S'il ferme par d5, joue ...a5 et ...Ca6-c5. ...f5 devient plus fort : h3 a affaibli g3.
> d5 | Il ferme.
? a5/Na6/Nh5 | Garde c5 et f4 pour tes cavaliers. | Le pion a. | ...Ca6-c5 d'un côté, ...Ch5-f4 de l'autre.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 | L'Averbakh : si tu joues ...e5, tu perds la dame par le clouage.
? Na6/c5/h6 | Prépare ...e5 autrement. | Le cavalier au bord. | Il garde c5 et prépare ...e5 ou ...c5 selon son plan.
! e5 | dxe5 dxe5 Dxd8 Txd8 Cd5 ! et le clouage gagne au moins un pion.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be3 | Il développe sans protéger g4.
? Ng4/c5/e5/O-O | Harcèle ce fou. | Le cavalier saute. | Le fou doit rentrer : tu gagnes un temps, puis ...c5 attaque d4.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 e5 | Il pousse trop tôt, tout seul.
? dxe5 | Prends. | Le pion d. | Il doit reprendre et te laisser échanger les dames.
> dxe5 | Il reprend.
? Qxd1+ | Échange. | La dame, avec échec. | Puis ...Cg4 ou ...Cfd7 : le pion e5 est seul, il tombera.

# kid-autrement-2 | S'il ne joue pas e4 | Cf3, e3, Ff4, Fg5 et 3.d5 : le jeu calme.
@ d4 Nf6 c4 g6 Nc3 Bg7 Nf3 | Il garde e4 pour plus tard. Un joueur sur six.
? O-O/d6/d5 | Roque. | Petit roque. | Tu gardes le choix : ...d6 pour l'est-indienne, ...d5 pour la Grünfeld.
> e3 | Il se tasse derrière ses pions.
? d5/d6 | Prends ta place au centre. | Deux cases. | Il n'a pas joué e4 : personne ne t'empêche d'occuper d5. ...c5 viendra ensuite.
> Bd3 | Il se développe.
? c5 | Attaque d4. | Le pion c. | Ton fou g7 regarde d4 à travers f6. Égalité totale, et c'est toi qui presses.
@ d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bf4 | Un Londres avec c4.
? d6/d5 | Prépare ...e5. | Un petit pion. | ...Ch5 ou ...Cbd7 et ...e5 : le fou f4 sera la cible.
> h3 | Il lui garde une case en h2.
? c5/Nbd7/Nc6 | Attaque d4. | Le pion c. | Quand son fou est parti de c1, b2 et d4 sont plus faibles : ...Db6 se profile.
@ d4 Nf6 c4 g6 Nc3 Bg7 Bg5 | Il cloue de loin.
? h6/d6/d5 | Demande-lui. | Le pion h. | Tu sauras s'il garde le fou ou s'il te laisse la paire.
> Bh4 | Il le garde.
? c5/d6/O-O | Attaque d4 tout de suite. | Le pion c. | Son fou h4 ne reviendra plus défendre b2 : ...Da5 et ...Db6 sont dans l'air.
@ d4 Nf6 c4 g6 d5 | Il avance au troisième coup.
? d6/Bg7/e6 | Construis. | Un petit pion. | La grande diagonale est ouverte pour ton fou : merci pour ce pion.
> Nc3 | Il se développe.
? Bg7 | Installe-le. | La case d'honneur. | Puis ...O-O, ...e6 ou ...c6 pour miner d5.
q Ta règle quand il ne prend pas tout le centre ? | S'il n'a pas e4, ...d5 et ...c5 égalisent tout de suite. L'est-indienne pure se joue contre un grand centre.
+ Jouer ...d5 et ...c5, sans attendre
- Jouer ...e5, ...f5 à tout prix
- Échanger les dames

# kid-saemisch | Contre la Sämisch | 5.f3 : le mur et le grand roque.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 | Il protège e4 et prépare Fe3, Dd2, O-O-O.
? O-O/c5/e5 | Roque sans crainte. | Petit roque. | Ton contre-jeu sera rapide.
> Be3 | Il prend d4 en charge.
? c5/e5/Nc6/a6 | Frappe d4. | Le pion c avance de deux cases. | Un gambit très connu.
> dxc5 | Il accepte.
? dxc5 | Reprends. | Le pion d6. | Les dames vont s'échanger, et ton fou g7 devient un monstre.
> Qxd8 Rxd8 Bxc5 | Il a un pion de plus.
? Nc6 | Développe avec menace. | Le cavalier dame. | ...Cd7 et ...Cd4 suivront. Son roi est au centre : tu as plus que ton pion.

# kid-saemisch-2 | Sämisch : s'il ne prend pas en c5 | 7.Cge2, 7.d5 et 6.Fg5.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 | Il ferme : une Benoni où il a dépensé f3.
? e6/h5 | Mine son centre. | Un petit pion. | Tu ouvres la colonne e : e4 est soutenu, mais e3 et d4 sont des trous.
> Qd2 | Il prépare le grand roque.
? exd5 | Ouvre. | Prends. | ...a6, ...Te8, ...b5 : ta majorité à l'aile dame court vers son futur roi.
> cxd5 | Il reprend.
? a6/Re8/Nbd7 | Prépare ...b5. | Un petit pion. | S'il roque du grand côté, tes pions sont déjà en route.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 | Il protège d4 au lieu de prendre.
? Nc6/cxd4 | Presse d4. | Le cavalier dame. | S'il avance d5, ton cavalier va en e5, une case que f3 ne peut plus attaquer sans f4.
> d5 | Il chasse.
? Ne5 | Saute au centre. | La belle case. | ...e6 et ...h5 suivent. S'il joue f4, le cavalier va en g4 et e4 perd son soutien.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 | Il cloue au lieu de défendre d4.
? c5/a6/Nc6 | Frappe. | Le pion c. | Le fou n'est plus en e3 : d4 et b2 manquent de gardiens.
> d5 | Il avance.
? Qa5/e6 | Cloue son cavalier c3. | La dame, en diagonale. | ...e6 et ...b5 suivent : l'aile dame s'ouvre pendant que son roi est encore au centre.

# kid-fianchetto | Contre le fianchetto | g3 et Fg2 : la ligne solide.
@ d4 Nf6 c4 g6 Nf3 Bg7 g3 | Fou contre fou.
? O-O/d5/c5 | Roque. | Petit roque. | D'abord le roi.
> Bg2 | Voilà.
? d6/d5 | Garde l'est-indienne. | Un petit pion. | ...d5 est aussi très bon : c'est alors une Grünfeld.
> O-O | Il roque.
? Nbd7/Nc6/c6/c5 | Prépare ...e5. | Un cavalier. | Presse d4.
> Nc3 | Il se développe.
? e5/a6/c6 | Frappe au centre. | Deux cases. | Comme toujours.
> e4 | Il tient.
? exd4/c6/a6/Re8/h6 | Ouvre ton fou, ou patiente. | Échange, ou un petit coup utile. | Après ...exd4, ...Te8 presse e4 et ...Cc5 suit.

# kid-four-pawns | Contre les quatre pions | 5.f4 : frapper par ...c5.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 | Quatre pions au centre !
* surprised
? O-O/c5 | Roque d'abord. | Petit roque. | Reste calme.
> Nf3 | Il soutient.
? c5/Na6 | Frappe d4. | Le pion c avance de deux cases. | Contre un centre large, on frappe par le côté.
> d5 | Il avance.
? e6 | Attaque encore. | Un petit pion. | Le centre doit s'ouvrir.
> Be2 | Il se développe.
? exd5 | Ouvre la colonne e. | Prends. | Ta tour ira en e8, contre e4.
> cxd5 | Il reprend.
? Re8/Bg4/b5 | Presse e4. | La tour. | e4 et e5 deviennent ton terrain.
`,
);

const nimzo = opening(
  {
    id: "nimzo-indian",
    title: "La Nimzo-indienne",
    description: "3...Fb4. Clouer le cavalier pour contrôler e4 : Rubinstein, 4.Dc2, Sämisch, 4.f3 et Leningrad.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 e6 Nc3 Bb4",
  },
  `
# nimzo-idea | L'idée de Nimzowitsch | Contrôler e4 avec des pièces.
@ d4 Nf6 c4 e6 Nc3 | Il menace e4 et un grand centre.
? Bb4/d5 | Cloue le cavalier. | Le fou f8. | e4 est empêché sans avancer un seul pion central.
* g:b4c3 g:f6e4
> e3 | La ligne Rubinstein, la plus solide.
? O-O/c5/b6 | Roque. | Petit roque. | Garde le choix de ta structure.
> Bd3 | Il se développe.
? d5/c5 | Prends ta part du centre. | Le pion d avance de deux cases. | Voilà.
> Nf3 | Il se développe.
? c5/b6/dxc4 | Attaque d4. | Le pion c. | Un jeu plein et équilibré.
q Pourquoi donner parfois ce fou en c3 ? | Après bxc3, les pions c3 et c4 deviennent des cibles fixes. La structure contre la paire de fous.
+ Pour doubler les pions blancs
- Pour gagner un temps au roque
- Pour ouvrir la colonne h

# nimzo-rubinstein | Rubinstein : les trois structures | Pion isolé, pions pendants, a3 et la paire de fous.
@ d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O | La position mère. De là partent trois parties différentes.
? cxd4/dxc4/b6 | Donne-lui un pion isolé. | Échange en d4. | Le plan le plus clair : tu bloqueras d5 et tu échangeras des pièces.
> exd4 | Il reprend.
? dxc4 | Et l'autre. | Prends en c4. | Son pion d4 est seul au monde.
> Bxc4 | Il reprend.
? b6/a6 | Vise d5 et e4. | Le fou c8 ira en b7. | ...Fb7, ...Cbd7, ...Tc8 : tes pièces entourent d5, la case devant le pion isolé.
> Bg5 | Il cloue.
? Bb7/Be7 | Continue. | La grande diagonale. | S'il avance d5, tout s'échange. S'il attend, tu presses d4.
q Comment battre le pion isolé ? | Bloquer la case d5 avec une pièce, échanger les mineures, puis attaquer d4 avec dame et tours. Dans cet ordre.
+ Bloquer d5, échanger les pièces légères, attaquer d4
- Pousser mes pions contre son roi
- Prendre des risques tout de suite : il est affaibli | Au milieu de partie, il a l'activité. C'est la finale qui est pour toi.
@ d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O a3 | Il paie un temps pour te demander ton intention.
? Bxc3+ | Prends. | Le fou. | On rejoint la Sämisch : c4 est la cible.
> bxc3 | Il reprend.
? d6/Nc6/b6/c5 | Mets tes pions sur les cases noires. | Un petit pion. | Tu as donné ton fou noir : tes pions font son travail. ...e5, ...Cc6-a5, ...b6, ...Fa6.
@ d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Nge2 | Il veut reprendre en c3 avec le cavalier.
? d5/Re8/b6 | Prends le centre pendant qu'il se gêne. | Deux cases. | Le cavalier e2 bouche son fou f1 : il lui faudra deux coups de plus pour roquer.
> a3 | Il chasse.
? Be7/Bd6 | Garde ton fou cette fois. | En arrière. | Prendre ne doublerait plus de pions. Tu as un gambit dame avec un temps de plus.

# nimzo-qc2 | Contre 4.Dc2 | Il refuse les pions doublés.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 | La dame reprendra en c3. Mais elle perd du temps.
? O-O/d5/c5 | Développe vite. | Petit roque. | Punis la perte de temps par la vitesse.
> a3 | Il demande.
? Bxc3+ | Échange. | Prends. | Il a la paire de fous, tu as l'avance.
> Qxc3 | Il reprend.
? b6/d5/d6 | Vise e4. | Ton fou c8 ira en b7. | ...Fb7 et ...Ce4 : tes cavaliers sont plus rapides que ses fous.
> Bg5 | Il cloue.
? Bb7 | Développe. | La grande diagonale. | Puis ...d6, ...Cbd7 et ...c5.

# nimzo-qc2-2 | 4.Dc2 : ses suites naturelles | 5.e4, 5.Cf3, 5.Fg5, 5.e3.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e4 | Il occupe tout le centre, son roi est en e1.
? d5 | Frappe tout de suite. | Deux cases. | Il a joué dame et pions. Tu ouvres avant qu'il développe.
> e5 | Il avance.
? Ne4 | Saute au centre. | La case devant sa dame. | Le cavalier c3 est cloué, e4 est fort, ...c5 fait craquer d4.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O Nf3 | Il se développe.
? c5/d5 | Attaque d4. | Le pion c. | La dame a quitté d1 : d4 n'a plus que le cavalier.
> dxc5 | Il prend.
? Na6/Bxc5/Nc6 | Reprends avec un cavalier. | Par le bord. | De c5 il regardera e4 et d3, les cases que toute la Nimzo veut contrôler.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O Bg5 | Il cloue et prépare e4.
? c5/d5/h6 | Contre-attaque d4. | Le pion c. | Avant e4. S'il prend, ...h6 et ...Ca6 récupèrent le pion.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e3 | Calme.
? d5/b6/c5 | Prends ta part. | Deux cases. | Puis ...b6 et ...Fb7, ou ...c5. Sa dame en c2 n'a rien gagné.

# nimzo-autrement | S'il joue autre chose : 4.Fd2 et 4.Cf3 | Les deux coups que tu verras le plus.
@ d4 Nf6 c4 e6 Nc3 Bb4 Bd2 | Un joueur sur cinq pare le clouage ainsi.
? O-O/d5/b6 | Roque. | Petit roque. | Il a évité les pions doublés, mais son fou d2 est passif et d4 a perdu la dame.
> e3 | Il soutient d4.
? d5/b6/c5 | Prends le centre. | Deux cases. | e4 est tenu par trois pièces. C'est l'idée de la Nimzo, sans prix à payer.
> Nf3 | Il se développe.
? b6/c5/Be7 | Libère ton fou. | Un petit pion. | ...Fb7, ...c5, ...Cc6. Garde le fou b4 jusqu'à a3, puis choisis.
@ d4 Nf6 c4 e6 Nc3 Bb4 Bd2 O-O e4 | S'il est ambitieux et pousse...
? Bxc3 | Supprime le gardien de e4. | Le fou prend. | C'est une erreur de sa part : le cavalier c3 était seul à tenir e4.
> Bxc3 | Il reprend.
? Nxe4 | Sers-toi. | Le cavalier. | Un pion central, et ton cavalier attaque encore le fou c3. ...f5 ou ...d5 le soutiendra.
@ d4 Nf6 c4 e6 Nc3 Bb4 Nf3 | Les trois cavaliers. Un joueur sur six.
? b6/c5/d5/O-O | Garde e4. | Le fou c8 ira en b7. | On entre dans l'ouest-indienne avec le clouage en plus.
> Bg5 | Il cloue aussi.
? Bb7/h6 | Installe ton fou. | La grande diagonale. | e4 est surveillé par trois pièces. ...h6 puis ...g5 casseront son clouage.
> e3 | Il se construit.
? h6 | Demande au fou. | Un petit pion. | S'il recule en h4, ...g5 et ...Ce4 ! attaquent c3 et g3 ensemble.
> Bh4 | Il garde le clouage.
? g5/Bxc3+/Qe7 | Casse-le. | Deux cases. | Ton roi n'a pas encore roqué : tes pions de l'aile roi sont des armes, pas une clôture.
> Bg3 | Il recule.
? Ne4 | Occupe e4. | Le cavalier. | c3 et g3 sont attaqués. Il aura des pions doublés, toi un beau cavalier : tout le programme.

# nimzo-autrement-2 | S'il joue autre chose : Db3, g3, Fxf6, 3.a3, 3.Fg5 | Et les autres troisièmes coups.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qb3 | La dame attaque le fou.
? c5/Nc6 | Défends en attaquant. | Le pion c. | S'il prend en c5, ...Cc6 puis ...Fxc5 : sa dame b3 sera mal placée.
@ d4 Nf6 c4 e6 Nc3 Bb4 g3 | Il veut Fg2.
? d5/O-O/c5 | Attaque c4. | Deux cases. | c4 n'est plus gardé par le fou f1 : ...dxc4 est une menace.
@ d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bxf6 | Contre la Leningrad, un joueur sur trois échange.
? Bxc3+/Qxf6 | Double ses pions d'abord. | Le fou. | Un échange intermédiaire : il doit reprendre, et ta dame reprendra ensuite.
> bxc3 | Il reprend.
? Qxf6 | Reprends. | La dame. | ...b6, ...Fb7, ...d6, ...e5 : il n'a plus de fou noir, tu joues sur les cases noires.
@ d4 Nf6 c4 e6 a3 | Un joueur sur dix empêche ...Fb4.
? d5/c5/b6 | Joue un gambit dame avec un temps gratuit. | Deux cases. | a3 ne développe rien. ...c5 viendra vite.
> Nc3 | Il se développe.
? c5/dxc4/Be7 | Attaque. | Le pion c. | Avec un temps de plus, tu peux ouvrir le centre comme si tu avais les blancs.
@ d4 Nf6 c4 e6 Bg5 | Il cloue avant de sortir ses cavaliers.
? h6/Be7/Bb4+ | Demande-lui. | Un petit pion. | S'il recule en h4, ...Fb4+ puis ...g5 et ...Ce4 deviennent très forts.
@ d4 Nf6 c4 e6 e3 | Il ferme son fou c1.
? d5/b6/c5 | Prends le centre. | Deux cases. | Égalité facile : ...c5, ...Cc6, et ton jeu est aussi libre que le sien.
q Pas de Cc3 : que devient ton fou f8 ? | Sans cavalier à clouer, ...Fb4 ne sert qu'à donner échec. Mets-le en e7 ou d6 et joue ...d5.
+ Il va en e7 ou d6, et je joue ...d5
- Il va en b4 de toute façon
- Il reste en f8 toute la partie

# nimzo-saemisch | Contre 4.a3 | La Sämisch : attaquer c4.
@ d4 Nf6 c4 e6 Nc3 Bb4 a3 | Il force la décision.
? Bxc3+ | Prends. | Le fou. | C'est ce que tu voulais.
> bxc3 | Des pions doublés pour la vie.
? c5/b6/O-O/d5 | Bloque ces pions. | Le pion c avance de deux cases. | c4 ne pourra plus bouger : une cible fixe.
> e3 | Il se construit.
? Nc6/b6/O-O | Développe. | Vers a5. | Le plan : ...b6, ...Fa6, ...Ca5. Trois attaquants sur c4 !
> Bd3 | Il défend.
? O-O/b6 | Roque. | Petit roque. | Puis ...b6 et ...Fa6. Simple et fort.
* g:c6a5 r:c4

# nimzo-f3 | Contre 4.f3 | Il veut e4 à tout prix.
@ d4 Nf6 c4 e6 Nc3 Bb4 f3 | Il prépare e4 par la force.
? d5/c5 | Empêche e4. | Le pion d avance de deux cases. | On prend la case avant lui.
> a3 | Il demande.
? Bxc3+/Be7 | Échange. | Prends. | Des pions doublés, et un roi un peu faible.
> bxc3 | Il reprend.
? c5 | Attaque le centre. | Le pion c. | Vite, avant e4.
> cxd5 | Il ouvre.
? Nxd5/exd5 | Reprends avec menace. | Le cavalier. | Il vise c3, et ...f5 empêchera e4.

# nimzo-leningrad | Contre 4.Fg5 | La Leningrad : clouage contre clouage.
@ d4 Nf6 c4 e6 Nc3 Bb4 Bg5 | Il cloue aussi.
? h6/c5 | Demande-lui. | Un petit pion. | Il devra choisir.
> Bh4 | Il garde le clouage.
? c5 | Attaque d4. | Le pion c avance de deux cases. | Le bon moment.
> d5 | Il avance.
? d6/b5 | Consolide. | Un petit pion. | ...e5 viendra fermer le centre.
> e3 | Il se développe.
? Bxc3+ | Double ses pions. | Prends. | Structure de rêve : ses pions c sont bloqués et ...e5 enferme son fou h4.
`,
);

const queensIndian = opening(
  {
    id: "queens-indian",
    title: "Ouest-indienne et Bogo",
    description: "Contre 3.Cf3 : ...b6 et le fou de la grande diagonale, ou l'échec ...Fb4+. Le complément de la Nimzo.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 e6 Nf3 b6",
  },
  `
# qid-g3 | L'ouest-indienne principale | 4.g3 Fa6 ou Fb7.
@ d4 Nf6 c4 e6 Nf3 | Il évite la Nimzo. Pas de cavalier à clouer.
? b6/d5/Bb4+ | Contrôle e4 autrement. | Ton fou c8 cherche une diagonale. | L'ouest-indienne.
> g3 | Fou contre fou.
? Ba6/Bb7 | Attaque c4, ou oppose-toi. | Un fou vers l'aile dame. | ...Fa6 dérange, ...Fb7 est classique.
> b3 | Il défend c4.
? Bb4+ | Gêne son développement. | Le fou f8. | Un échec utile.
> Bd2 | Il pare.
? Be7 | Recule. | Une petite case. | Son fou d2 est mal placé : voilà ce que tu voulais.
> Bg2 | Il continue.
? c6/O-O/d5 | Prépare ...d5. | Un petit pion, ou le roque. | Puis ...d5 : solide et sain.

# qid-a3 | Contre 4.a3 | La ligne de Petrossian.
@ d4 Nf6 c4 e6 Nf3 b6 a3 | Il empêche ...Fb4 et prépare Cc3.
? Bb7/Ba6 | Développe. | La grande diagonale. | Tu surveilles e4.
> Nc3 | Il menace d5 et e4.
? d5 | Prends le centre. | Deux cases. | Il ne faut pas le laisser jouer d5.
> cxd5 | Il ouvre.
? Nxd5/exd5 | Reprends. | Le cavalier garde ton fou ouvert. | Bonne diagonale, bonne structure.
> Qc2 | Il veut e4.
? Nxc3/Be7/c5 | Échange, ou développe. | Le cavalier c3. | Puis ...c5 contre son centre.

# bogo | La Bogo-indienne | 3...Fb4+ : la plus simple.
@ d4 Nf6 c4 e6 Nf3 | Une autre réponse, facile à apprendre.
? Bb4+/b6/d5 | Donne échec. | Le fou f8. | La Bogo-indienne.
> Bd2 | Il s'interpose.
? Qe7/a5/Bxd2+/c5 | Défends ton fou. | La dame, qui prépare aussi ...e5. | Souple.
> g3 | Il veut Fg2.
? Nc6 | Vise e5. | Le cavalier dame. | Ton plan : ...Fxd2, ...d6 et ...e5.
> Bg2 | Voilà.
? Bxd2+ | Échange. | Prends. | Il y a moins de pièces : ton camp respire.
> Nbxd2 | Il reprend.
? d6/O-O | Prépare ...e5. | Un petit pion. | ...e5 suit, et tu es bien.

# qid-autrement | S'il joue autre chose : 4.Cc3, 4.e3, 4.Fg5, 4.d5 | Quatre joueurs sur dix jouent 4.Cc3.
@ d4 Nf6 c4 e6 Nf3 b6 Nc3 | Le coup le plus naturel. Il prépare e4.
? Bb4/Bb7 | Empêche e4. | Le fou f8 cloue. | On rejoint la nimzo-indienne avec ...b6 déjà joué : les deux fous et le cavalier f6 surveillent e4.
> e3 | Il se développe.
? Bb7/O-O | Prends la grande diagonale. | Le fou c8. | Trois pièces sur la case e4. Il ne la prendra pas sans payer.
> Bd3 | Il veut e4.
? O-O/Ne4 | Roque. | Petit roque. | Ensuite ...d5 ou ...c5 selon ce qu'il montre. Ton fou b4 peut toujours s'échanger contre c3.
> O-O | Il roque.
? d5/c5/Bxc3 | Ferme la porte à e4. | Deux cases. | S'il échange en d5, tu reprends du pion : ...Te8 et ...Ce4 deviennent ton plan.
@ d4 Nf6 c4 e6 Nf3 b6 e3 | Un développement tranquille.
? Bb7 | Installe-toi. | La grande diagonale. | Il a enfermé son fou c1, tu as ouvert les deux tiens.
> Bd3 | Il vise e4.
? d5/Be7/c5 | Tiens e4. | Deux cases. | ...Fd6, ...O-O, ...Cbd7 et ...Ce4 : un bon gambit dame où ton fou c8 est déjà dehors.
@ d4 Nf6 c4 e6 Nf3 b6 Bg5 | Il cloue.
? Bb7/h6/Bb4+ | Développe, sans te presser. | La grande diagonale. | ...h6 et ...Fe7 dénoueront le clouage quand tu voudras.
> Nc3 | Il se développe.
? h6/Be7 | Demande au fou. | Un petit pion. | S'il reste en h4, garde en tête ...g5 et ...Ce4 : ton fou b7 soutient l'expédition.
@ d4 Nf6 c4 e6 Nf3 b6 d5 | Il ferme la diagonale avant même que ton fou y soit.
? exd5/Bb7 | Prends. | Le pion e. | Le pion d5 sera seul en avant : ...Fb7 l'attaquera, le cavalier aussi.
> cxd5 | Il reprend.
? Bb7 | Attaque-le. | La grande diagonale. | Il doit le défendre par Cc3 et e4, pendant que ...Fb4 cloue son défenseur.
q Une seule idée pour toute l'ouest-indienne ? | Chaque coup se demande : qui tient e4 ? Tant que c'est toi, ton absence de pion au centre n'est pas un défaut.
+ Contrôler la case e4 avec mes pièces
- Occuper le centre avec mes pions tout de suite
- Attaquer le roi par ...g5

# qid-ba6-suite | 4.g3 Fa6 : comment il défend c4 | 5.b3, 5.Cbd2, 5.Da4, 5.Dc2.
@ d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 | Ton fou attaque c4. Chaque défense a un défaut : trouve-le.
> Nbd2 | Le cavalier défend, mais il quitte la route de c3.
? d5/c5/Bb7 | Attaque c4 une fois de plus. | Deux cases. | d4 et d5 sont mal surveillés par un cavalier en d2 : prends le centre.
> Bg2 | Il se développe.
? Be7 | Prépare le roque. | Le fou f8. | Pas en b4 : Da4+ gagnerait ce fou ! Puis ...O-O, ...c5 : ses pièces se gênent, les tiennes non.
@ d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qa4 | La dame défend, loin de d4.
? c5/Bb7/Be7 | Attaque d4. | Le pion c. | La dame a laissé d4 au seul cavalier. S'il prend, ton fou f8 sort avec plaisir.
@ d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qc2 | La dame regarde aussi e4.
? c5/Bb4+/Bb7 | La même idée. | Le pion c. | Elle ne défend plus d4. S'il pousse d5, tu prends : le pion est un gambit qu'il devra justifier.
@ d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 | La défense solide.
? Bb4+/d5 | Dérange-le par un échec. | Le fou f8. | S'il répond Fd2, recule en e7 : son fou est mal en d2, il voulait aller en b2.
> Bd2 | Il pare.
? Be7 | Reviens. | En arrière. | Un temps perdu ? Non : tu as mis son fou sur une mauvaise case. ...c6 et ...d5 suivent.
`,
);

const gruenfeld = opening(
  {
    id: "gruenfeld",
    title: "La Grünfeld",
    description: "...g6 et ...d5. Offrir le centre pour le détruire : échange, système russe, Ff4 et fianchetto.",
    level: "expert",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 g6 Nc3 d5",
  },
  `
# gruenfeld-exchange | La variante d'échange | Attaquer d4 avec tout.
@ d4 Nf6 c4 g6 Nc3 | Comme une est-indienne... mais non.
? d5/Bg7 | Frappe au centre. | Le pion d avance de deux cases. | La Grünfeld !
> cxd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Tu l'invites à prendre le centre.
> e4 | Il l'accepte.
? Nxc3 | Échange. | Prends. | Il aura un grand centre... et tu auras une cible.
> bxc3 | Il reprend.
? Bg7/c5 | Vise d4. | La grande diagonale. | Voilà le cœur de l'ouverture.
> Nf3 | Il soutient d4.
? c5 | Attaque d4. | Le pion c. | ...Cc6, ...Fg4, ...Da5 : tout le monde contre d4.
* r:g7d4 r:c5d4

# gruenfeld-echange-2 | L'échange : Tb1, Fe3 et la finale | Quand il ne met pas son fou en c4.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Be3 c5 Qd2 | Il soutient d4 comme un maçon.
? Qa5/O-O/cxd4 | Vise c3 et propose la finale. | La dame. | Sans dames, son centre n'attaque plus personne. Et il reste à défendre.
> Nf3 | Il protège d4.
? Nc6/O-O/Bg4 | Attaque d4 encore. | Le cavalier dame. | d4 est visé trois fois : c5, g7, c6. C'est ça, la Grünfeld.
> Rc1 | Il protège c3.
? cxd4 | Échange. | Prends. | c3 est défendu : il est temps de simplifier.
> cxd4 | Il reprend.
? Qxd2+ | Échange les dames. | Avec échec. | En finale, ta majorité à l'aile dame et ton roi près du centre valent bien son pion d4.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 | La tour quitte ta diagonale et vise b7.
? O-O | Roque. | Petit roque. | Prendre en c3 trop tôt lui donnerait l'attaque. D'abord ton roi.
> Be2 | Il se développe.
? cxd4/Nc6/b6 | Ouvre. | Prends. | Tu prépares un échec en a5 qui gagne un temps ou un pion.
> cxd4 | Il reprend.
? Qa5+ | Donne l'échec. | La dame, au bord. | S'il pare par Fd2, tu peux prendre a2 : un pion contre un peu d'initiative.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bb5+ | L'échec veut gêner ton développement.
? c6/Bd7 | Chasse-le. | Un petit pion. | Le fou recule, et ...c5 viendra quand même, un temps plus tard.
> Ba4 | Il garde le fou.
? O-O | Roque. | Petit roque. | c6 est cloué tant que ton roi reste en e8 ! Après le roque, ...c5 part : la cible reste d4, toujours d4.
q Après ...c5, faut-il toujours prendre en c3 si c'est possible ? | Ton fou g7 défend ton roi. Le donner pour une tour a1 qui s'en va, c'est ouvrir ta cave. D'abord la pression sur d4.
+ Non : le fou g7 vaut souvent plus que le pion
- Oui, un pion est un pion
- Oui, pour ouvrir la colonne c

# gruenfeld-bc4 | L'échange avec Fc4 et Ce2 | La ligne classique.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 | Son cavalier ira en e2 pour éviter ...Fg4.
? c5/O-O | Attaque d4. | Le pion c. | Toujours.
> Ne2 | Voilà.
? Nc6/O-O | Encore un attaquant. | Le cavalier dame. | d4 est attaqué trois fois.
> Be3 | Il défend.
? O-O | Roque. | Petit roque. | Rien ne presse.
> O-O | Lui aussi.
? Bg4/Na5/Bd7/Qc7 | Provoque f3. | Le fou c8 cloue. | f3 affaiblit ses cases noires. ...Ca5 chassera son fou.

# gruenfeld-russian | Le système russe | 5.Db3 : la dame contre d5.
@ d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 | Il attaque d5 avec la dame.
? dxc4 | Attire-la. | Prends en c4. | Elle va être chassée.
> Qxc4 | Elle prend.
? O-O | Roque. | Petit roque. | e4 vient, mais sa dame est exposée.
> e4 | Le grand centre.
? a6/Bg4/Na6/Nc6/c6 | Prépare ...b5. | Un petit pion au bord. | La ligne hongroise : ...b5 chasse la dame avec gain de temps.
> Be2 | Il se développe.
? b5 | Chasse-la. | Deux cases. | Puis ...Fb7 et ...c5 contre le centre.

# gruenfeld-bf4 | Contre Ff4 | Le jeu positionnel.
@ d4 Nf6 c4 g6 Nc3 d5 Bf4 | Il sort son fou et vise c7.
? Bg7 | Développe. | La grande diagonale. | D'abord les pièces.
> e3 | Il se construit.
? c5/O-O | Attaque d4 tout de suite. | Le pion c. | Toujours la même cible.
> dxc5 | Il prend.
? Qa5 | Cloue et récupère. | La dame sort au bord. | Le cavalier c3 est cloué, ...Ce4 menace.
> Rc1 | Il défend.
? dxc4/Ne4 | Ouvre le jeu. | Prends en c4. | Tu récupères c5 ensuite. Égalité, avec des pièces actives.

# gruenfeld-fianchetto | Contre le fianchetto | g3 : la version calme.
@ d4 Nf6 c4 g6 Nf3 Bg7 g3 | Il évite les grandes lignes.
? d5/O-O | Joue quand même ta Grünfeld. | Le pion d. | Bien.
> cxd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Pas de cavalier c3 à échanger, cette fois.
> Bg2 | Il vise d5.
? O-O/Nb6/c5 | Roque. | Petit roque. | Solide.
> O-O | Il roque.
? Nb6/Nc6/c5 | Vise c4 et d4. | Le cavalier se range. | Puis ...Cc6 et ...e5. d4 devra avancer ou tomber.

# gruenfeld-autrement | S'il joue autre chose : 4.e3, 4.Fg5, 4.c5 | Les coups que tu verras plus souvent que la théorie.
@ d4 Nf6 c4 g6 Nc3 d5 e3 | Un joueur sur cinq. Solide, sans ambition.
? Bg7 | Installe ton fou. | La case d'honneur. | Pas de raison de se presser : il ne menace rien.
> Nf3 | Il se développe.
? O-O | Roque. | Petit roque. | ...c5 arrive, avec d4 dans le viseur.
> Be2 | Il se prépare à roquer.
? c5/dxc4 | Frappe. | Le pion c. | Le coup de toute la Grünfeld. S'il prend c5, tu récupères par ...dxc4 et ...Da5.
@ d4 Nf6 c4 g6 Nc3 d5 Bg5 | Il attaque le défenseur de d5.
? Ne4 | Ne défends pas : saute. | Le cavalier au centre. | g5 et c3 sont attaqués ensemble. Son clouage n'existe plus.
> Bh4 | Il garde le fou.
? Nxc3/c5 | Échange. | Prends en c3. | Ses pions c sont doublés, et ...dxc4 ou ...c5 posent déjà des questions.
> bxc3 | Il reprend.
? dxc4/Bg7/c5 | Prends c4. | Le pion d. | S'il joue e3, tiens-le par ...b5 ou rends-le en te développant. Son fou h4 est loin de la bataille.
@ d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Nxe4 | Et s'il prend ?
? dxe4 | Reprends. | Le pion d. | Ton pion e4 lui interdit f3. Il est faible peut-être, gênant sûrement.
> e3 | Il se développe.
? Bg7 | Vise d4. | La grande diagonale. | ...c5 ouvrira la route. Tu défendras e4 par ...f5 ou ...Ff5.
@ d4 Nf6 c4 g6 Nc3 d5 c5 | Il ferme. Fréquent chez les amateurs.
? Bg7/c6/b6 | Développe d'abord. | Le fou. | Il n'attaque plus d5 : tu as tout ton temps.
> Bf4 | Il se développe.
? O-O/c6/Nh5 | Roque. | Petit roque. | ...b6 mordra ensuite la tête de sa chaîne, et ...Ce4 ou ...Ch5 gêneront ses pièces.
@ d4 Nf6 c4 g6 Nc3 d5 Qb3 | Il attaque d5 avec la dame.
? dxc4 | Attire-la. | Prends. | Elle devra courir, et chaque course est un temps pour toi.
> Qxc4 | Elle reprend.
? Be6/Bg7 | Chasse-la. | Le fou c8. | Il sort en attaquant. Si elle donne échec en b5, ...Fd7 la chasse encore.

# gruenfeld-autrement-2 | S'il échange ou développe autrement | 5.Cxd5, 5.Fd2, 5.Ca4 et 4.Cf3.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nxd5 | Il échange le cavalier : tu ne pourras plus prendre en c3.
? Qxd5 | Reprends. | La dame. | Il n'a plus de Cc3 pour la chasser : elle règne au centre.
> Nf3 | Il défend d4.
? Bg7 | Vise d4. | La grande diagonale. | ...c5, ...Cc6, ...O-O : tu joues avec le trait, comme si tu avais les blancs.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Bd2 | Il veut reprendre en c3 avec le fou.
? Bg7 | Développe. | La diagonale. | Son idée : e4 puis Fxc3, un centre sans pions doublés.
> e4 | Le voilà.
? Nxc3/Nb6 | Échange. | Le cavalier. | Son fou en c3 se retrouve face au tien : ...c5 et ...O-O attaquent d4 aussitôt.
@ d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Na4 | Il fuit l'échange pour empêcher ...c5.
? Bg7/Nb6/Nf6 | Développe. | La diagonale. | Un cavalier au bord... ...O-O puis ...e5 ouvriront le jeu au centre, loin de lui.
@ d4 Nf6 c4 g6 Nf3 Bg7 Nc3 d5 Bg5 | Le clouage, un coup plus tard.
? Ne4/dxc4 | La réponse que tu connais. | Le cavalier saute. | Même idée : c3 et g5 en même temps.
> Bf4 | Il se range.
? Nxc3/c5 | Échange. | Prends en c3. | bxc3, puis ...c5 ou ...dxc4 : ton fou g7 regarde c3 et d4.
q Une règle contre Fg5 dans la Grünfeld ? | Le cavalier f6 ne se laisse pas prendre : il va en e4 et attaque c3 et g5. Dans neuf cas sur dix, c'est bon.
+ Répondre ...Ce4
- Répondre ...e6 et défendre d5 | Le fou g7 et la case f6 seraient tristes.
- Répondre ...h6 à tout prix
`,
);

const slav = opening(
  {
    id: "slav",
    title: "La Slave",
    description: "2...c6. La réponse la plus solide au gambit dame : ligne principale, échange, jeu calme avec e3.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 c6",
  },
  `
# slav-main | La ligne principale | ...dxc4 et ...Ff5.
> d4 d5 c4 | Le gambit dame.
? c6/e6/dxc4 | Soutiens d5 sans enfermer ton fou. | Un petit pion à l'aile dame. | La Slave : la sœur de la Caro-Kann.
> Nf3 | Il se développe.
? Nf6 | Développe. | Le cavalier roi. | Pas encore ...Ff5 : b7 serait faible.
! Bf5 | cxd5 cxd5 Db3 ! attaque b7 et d5 : ton fou manque à l'aile dame.
> Nc3 | Il presse d5.
? dxc4/e6/a6 | Prends maintenant. | Le pion c4. | Il doit perdre un temps avec a4 pour empêcher ...b5.
> a4 | Voilà.
? Bf5/e6/Bg4 | Sors ton fou. | La diagonale vers e4. | Il est dehors : on pourra jouer ...e6.
> e3 | Il reprend c4 bientôt.
? e6 | Ouvre l'autre fou. | Un petit pion. | ...Fb4 et ...O-O suivent. Une position en or.

# slav-milieu | La ligne principale : le milieu de partie | 6.e3 e6 7.Fxc4 : ton plan contre e4.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 | Il a repris son pion. Regarde la case b4.
? Bb4 | Installe-toi. | Le fou f8. | a4 a affaibli b4 pour toujours : aucun pion ne pourra t'en chasser.
> O-O | Il roque.
? O-O/Nbd7 | Roque aussi. | Petit roque. | Tout le monde est rangé. La question de la partie : pourra-t-il jouer e4 ?
> Qe2 | Il prépare e4.
? Nbd7/Bg6 | Développe et attends. | Le cavalier dame. | Il soutient ...e5 et ...c5, tes deux leviers.
> e4 | Il y arrive.
? Bg6 | Garde ton fou. | Un pas en arrière. | Il presse e4 toute la partie. S'il pousse e5, la case d5 est à ton cavalier.
q Quels leviers pour toi dans cette structure ? | ...e5 ou ...c5 attaquent son centre une fois tes pièces sorties. Sans levier, tu seras lentement serré.
+ ...c5 ou ...e5, bien préparés
- ...h5 et ...g5
- ...b5, même après a4

# slav-ne5 | Le coup critique : 6.Ce5 | Il va chercher c4 avec le cavalier, et veut f3 puis e4.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 | Les bons joueurs choisissent celui-là. Il vise c4, et surtout f3 et e4.
? e6/Nbd7 | Prépare ...Fb4. | Un petit pion. | Si f3, tu as ...Fb4 ou ...c5 avant qu'il ait joué e4.
> f3 | Il prépare e4 pour enfermer ton fou.
? Bb4/c5 | Cloue. | Le fou. | e4 lui coûterait cher : ...Fxe4 ! sacrifierait une pièce pour trois pions et son roi.
> Nxc4 | Il reprend le pion.
? O-O/Nd5 | Roque. | Petit roque. | S'il joue e4 maintenant, recule en g6. ...c5 ouvrira le jeu sur son roi en e1.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 | Et s'il ne joue pas a4 ?
? b5 | Alors garde ton pion. | Deux cases. | a4 était là pour l'empêcher. Il faut le lui rappeler.
> a4 | Trop tard.
? b4 | Chasse le cavalier. | Le pion b. | Il doit bouger, et tu tiens c4 par ...Fa6. Tu as un vrai pion.

# slav-exchange | La variante d'échange | 3.cxd5 : le calme plat ?
@ d4 d5 c4 c6 cxd5 | Il simplifie. Un joueur sur dix.
? cxd5 | Reprends. | Le pion c6. | La symétrie est parfaite.
! Qxd5 | Cc3 ! et e4 : il a tout le centre et ta dame se promène.
> Nc3 | Il se développe.
? Nf6/Nc6 | Développe. | Un cavalier. | Pareil.
! Bf5 | Db3 ! attaque b7 et d5. Le fou ne sort qu'après ...Cc6.
> Bf4 | Son fou sort.
? Nc6 | Développe encore. | L'autre cavalier. | Pas de hâte.
> e3 | Il se construit.
? Bf5/a6/e6/Bg4 | Sors ton fou, toi aussi. | La même diagonale que lui. | L'égalité est là.
> Nf3 | Structures jumelles : la partie se gagne avec des idées.
? e6 | Ouvre l'autre fou. | Un petit pion. | ...Fd6 ou ...Fb4, ...O-O, puis la colonne c.
> Bd3 | Il propose d'échanger.
? Bxd3 | Accepte. | Prends. | Tu échanges ton moins bon fou : tes pions sont sur les cases blanches.
> Qxd3 | Il reprend.
? Bb4/Be7/Bd6/Rc8 | Développe. | Le dernier fou. | ...O-O, ...Tc8, ...Ca5-c4 : la case c4 est la clé de cette structure.

# slav-exchange-2 | L'échange : ses autres coups | Fg5, Cf3 et Fg5, Db3, e3.
@ d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bg5 | Il cloue, comme dans un gambit dame.
? Ne4 | Refuse la question. | Le cavalier saute. | Le clouage n'en est pas un : d8 regarde derrière. g5 et c3 sont attaqués.
> Bd2 | Il se range.
? Nxd2/Nc6/e6 | Prends la paire de fous. | Le cavalier. | Un fou contre un cavalier, sans rien payer. Puis ...Cc6, ...Ff5, ...e6.
@ d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bg5 | Le même clouage, un coup plus tard.
? Ne4/h6/Qb6 | La même réponse. | Au centre. | S'il prend en e4, ton pion chasse le cavalier f3.
@ d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Qb3 | Il attaque d5 et b7.
? Nc6/e6 | Développe avec une menace. | Le cavalier dame. | Sa dame ne peut pas prendre d5, et ...Ca5 la guette.
> Nf3 | Il protège d4.
? e6/Na5 | Consolide. | Un petit pion. | Ton fou c8 garde b7 : laisse-le là pour l'instant. ...Fe7 et ...O-O d'abord.
@ d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 e3 | Il enferme son fou.
? Nc6/a6/e6 | Développe. | Le cavalier dame. | Toi, tu peux encore sortir le tien par f5 ou g4 : une petite victoire sur la symétrie.

# slav-quiet | Contre 4.e3 | Le jeu tranquille.
@ d4 d5 c4 c6 Nf3 Nf6 e3 | Il garde c4 et enferme son fou c1.
? Bf5/Bg4/a6/e6 | Profites-en. | Ton fou sort librement. | b7 est faible, mais tu tiens.
> Nc3 | Il prépare Db3.
? e6 | Consolide. | Un petit pion. | Voilà.
> Nh4 | Il chasse ton fou.
? Bg6/Be4/Bg4 | Garde-le. | Une case derrière. | S'il prend, hxg6 ouvre ta colonne h.
> Nxg6 | Il échange.
? hxg6 | Reprends vers le centre. | Le pion h. | Ta tour h8 est déjà active. Position très solide.

# slav-autrement | S'il joue autre chose : 3.e3, 3.Cc3 et leurs suites | La moitié des joueurs joue Cc3 au 3e coup.
@ d4 d5 c4 c6 Nc3 | Un joueur sur deux. Il n'a pas encore sorti son cavalier roi.
? Nf6/dxc4/e6 | Développe. | Le cavalier roi. | Reste souple : le plan dépend de son prochain coup.
! Bf5 | Db3 ! attaque b7, puis cxd5 : la même histoire que dans l'échange.
> e3 | Il soutient c4 et enferme son fou.
? e6/a6/g6 | Rejoins la Semi-Slave. | Un petit pion. | ...Cbd7, ...Fd6, ...O-O et ...e5. Le fou c8 sortira par b7.
@ d4 d5 c4 c6 Nc3 Nf6 Bg5 | Il cloue vite et oublie c4.
? dxc4/h6 | Prends. | Le pion d. | ...b5 garde le pion : il n'a ni e3 ni Cf3 pour le reprendre à temps.
> e4 | Il prend le centre.
? b5 | Tiens ton bien. | Deux cases. | e5 attaquera ton cavalier, ...h6 ! interroge le fou. Un pion de plus, du jeu à calculer.
@ d4 d5 c4 c6 e3 | Un joueur sur sept, sans cavalier sorti.
? Bf5/Nf6 | Sors ton fou maintenant. | La diagonale. | Il s'est enfermé, toi non. C'est la promesse de la Slave.
> Nc3 | Il prépare Db3.
? e6/Nf6 | Ferme derrière. | Un petit pion. | Le fou est dehors, la porte peut se fermer.
> Qb3 | Il attaque b7.
? Qb6 | Propose l'échange. | La dame, en face. | La réponse à retenir contre Db3. S'il prend, axb6 ouvre ta tour a8.

# slav-autrement-2 | S'il joue autre chose au 4e coup | 4.Fg5, 4.g3, 4.Db3, 3.c5, 3.Ff4, 3.e4.
@ d4 d5 c4 c6 Nf3 Nf6 Bg5 | Il cloue, et c4 est en l'air.
? dxc4/Ne4 | Prends. | Le pion d. | ...b5 et ...Fe6 le garderont. Il a oublié de soutenir c4.
@ d4 d5 c4 c6 Nf3 Nf6 g3 | Une Catalane contre la Slave.
? g6/Bg4/dxc4/Bf5 | Oppose fou à fou. | Un petit pion. | Son fou g2 mord d5 et c6 : du granit. ...Fg7, ...O-O et tu es solide.
> Bg2 | Il l'installe.
? Bg7/Bf5/dxc4 | Installe le tien. | La grande diagonale. | ...O-O, ...Ff5 ou ...Fe6, ...Ce4 : égalité patiente.
@ d4 d5 c4 c6 Nf3 Nf6 Qb3 | La dame soutient c4 trop tôt.
? dxc4 | Attire-la. | Prends. | Elle reprend, et ton fou sort avec du temps gagné.
> Qxc4 | Elle reprend.
? Bf5/Bg4 | Développe. | Le fou c8. | ...e6, ...Cbd7, ...Fe7 : une Slave où sa dame est exposée.
@ d4 d5 c4 c6 c5 | Il ferme l'aile dame.
? e5/Nd7 | Frappe au centre. | Deux cases. | Il a relâché la pression sur d5 : ton centre avance le premier.
! b6 | Ici b4 et a4 tiennent la chaîne. C'est au centre qu'il est faible.
@ d4 d5 c4 c6 e4 | Un gambit : il ouvre tout.
? dxe4 | Prends. | Le pion d. | Il doit encore regagner ce pion.
> Nc3 | Il l'attaque.
? e5/Nf6 | Ouvre la dame. | Deux cases. | S'il prend, échange les dames : ton roi en d8 ne craint rien, et e5 est faible.
@ d4 d5 c4 c6 Bf4 | Il oublie c4.
? dxc4/Nf6 | Prends. | Le pion d. | ...b5 si l'occasion vient. Sinon ...Cf6-d5 chassera ce fou.

# slav-geller | Le gambit Geller | 5.e4 : l'attaque.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 | Il laisse le pion et prend le centre !
* surprised
? b5 | Garde ton pion. | Deux cases. | Le courage est justifié : tu as un pion de plus.
> e5 | Il chasse ton cavalier.
? Nd5 | Va au centre. | La meilleure case. | Il est magnifique ici.
> a4 | Il attaque ta chaîne.
? e6 | Développe et soutiens. | Un petit pion. | Ton cavalier d5 tient toute la position.
> axb5 | Il ouvre.
? Nxc3 | Échange d'abord. | Prends le cavalier. | Puis ...cxb5 : ton pion de plus est réel, le danger aussi.
`,
);

const semiSlav = opening(
  {
    id: "semi-slav",
    title: "La Semi-Slave",
    description: "...c6 et ...e6. Fermée et explosive : la Méran, l'anti-Méran, le système de Moscou et la Botvinnik.",
    level: "expert",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6",
  },
  `
# meran | La Méran | ...dxc4, ...b5 et ...c5.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 | Un camp serré comme une vendange avant le pressoir.
? e6/dxc4/a6 | Ferme pour mieux ouvrir. | Un petit pion au centre. | La Semi-Slave.
> e3 | Le calme.
? Nbd7 | Développe. | Le cavalier dame. | Il soutiendra ...c5.
> Bd3 | Son fou a bougé une fois : on va le faire bouger encore.
? dxc4 | Prends maintenant. | Le pion c4. | Un temps gagné.
> Bxc4 | Il reprend.
? b5 | Chasse-le. | Deux cases. | Un autre.
> Bd3 | Il recule.
? Bb7/a6/b4/Bd6 | Prépare ...c5. | Le fou c8 enfin vivant. | ...b4 et ...c5 : ton fou b7 va chanter.

# anti-meran | L'anti-Méran | 6.Dc2 Fd6.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 | Il attend pour ne pas perdre de temps avec son fou.
? Bd6 | Développe activement. | Vers h2 et e5. | ...e5 est ton grand coup libérateur.
> Bd3 | Voilà.
? O-O/dxc4 | Roque. | Petit roque. | À l'abri.
> O-O | Lui aussi.
? dxc4/e5/b6 | Prends au bon moment. | Le pion c4. | Même idée que la Méran.
> Bxc4 | Il reprend.
? b5/a6/e5/c5 | Gagne un temps. | Deux cases. | ...Fb7 et ...c5 suivront.

# moscow-slav | Contre 5.Fg5 : ...h6 | Le système de Moscou.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 | La ligne ambitieuse.
? h6/dxc4/Nbd7 | Demande au fou. | Un petit pion. | Le choix solide.
> Bxf6 | Il échange.
? Qxf6 | Reprends. | La dame. | Tu as la paire de fous.
> e3 | Il se construit.
? Nd7 | Développe. | Le cavalier dame. | Prépare ...e5 ou ...c5.
> Bd3 | Il se développe.
? dxc4 | Prends. | Le pion c4. | Toujours après que le fou a bougé.
> Bxc4 | Il reprend.
? g6/Bd6/Be7 | Prépare ton fou. | La grande diagonale. | ...Fg7, ...O-O, ...e5 ou ...c5. Tes fous attendent leur heure.

# semi-slave-autrement | S'il joue autre chose : 5.Ff4, 5.cxd5, 5.g3, 4.e3 | Les coups calmes, et ceux qui oublient c4.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bf4 | Un joueur sur sept : il sort son fou et oublie quelque chose.
? dxc4 | Prends. | Le pion d. | Le fou n'est ni en g5 pour clouer, ni en f1 pour reprendre vite. ...b5 suit.
> e3 | Il veut reprendre.
? b5 | Garde-le. | Deux cases. | Un pion, une chaîne solide, et ...Cd5 qui attaquera son fou f4.
> a4 | Il secoue la chaîne.
? Bb4 | Cloue. | Le fou f8. | c3 est cloué : axb5 cxb5 et rien ne tombe. Tu gardes ton pion.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 cxd5 | Il échange tout de suite.
? exd5 | Reprends du pion e. | Vers le fou c8. | Ta structure est celle de Carlsbad, avec un fou c8 libre : une petite victoire.
> Bg5 | Il cloue.
? Be7/h6 | Dénoue. | Le fou. | ...Ff5 ou ...Cbd7, puis ...Te8 et ...Ce4. Relis la leçon sur l'attaque de minorité.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 g3 | La Catalane : son fou f1 ne défendra plus c4.
? dxc4 | Prends. | Le pion d. | Avec ...c6 déjà joué, ...b5 garde le pion et ferme la diagonale de son fou g2.
> Bg2 | Il l'installe.
? b5/Nbd7/Bb4 | Tiens c4. | Deux cases. | Il aura du jeu au centre par Ce5 et e4 : développe vite, ...Fb7 et ...Cbd7.
@ d4 d5 c4 c6 Nf3 Nf6 e3 | Un joueur sur cinq ferme son fou avant Cc3.
? Bf5/a6/e6/Bg4 | Profites-en : sors ton fou. | La diagonale. | Tu n'as pas encore joué ...e6. Une Slave parfaite, fou dehors.
> Nc3 | Il prépare Db3.
? e6/a6 | Ferme la porte. | Un petit pion. | S'il joue Ch4, laisse-lui le fou contre un cavalier du bord : tu reprends en g6 par le pion h.
q Quand sortir le fou c8, quand jouer ...e6 ? | S'il a fermé son propre fou par e3 avant Cc3, le tien peut sortir. Si b7 et d5 sont attaqués tout de suite, reste en Semi-Slave.
+ Le fou sort si Db3 ne fait pas mal, sinon ...e6
- Le fou sort toujours
- Jamais : le fou c8 reste chez lui

# botvinnik | La Botvinnik | 5...dxc4 : la jungle.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4 | La variante la plus analysée du monde. Goûte, mais ne t'enivre pas.
* worried
? b5 | Garde le pion. | Deux cases. | Voilà la jungle.
> e5 | Il attaque ton cavalier cloué.
? h6 | Attaque le fou. | Un petit pion. | Le seul coup.
> Bh4 | Il garde le clouage.
? g5 | Encore. | Deux cases. | Une fourchette, presque.
> Nxg5 | Il sacrifie.
? hxg5 | Prends. | Le pion h6. | Puis Fxg5 et ...Cbd7. Chaque coup compte.
q Faut-il apprendre la Botvinnik par cœur ? | C'est superbe, mais une erreur coûte la partie. Le système de Moscou, avec ...h6, suffit.
+ Seulement si tu aimes le risque et l'étude
- Oui, elle gagne toujours
- Non, elle est illégale
`,
);

const qgd = opening(
  {
    id: "qgd",
    title: "Le gambit dame refusé",
    description: "2...e6. Le classique des classiques : Tartakower, Lasker, échange de Carlsbad, Ragozine et le piège de l'éléphant.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 e6 Nc3 Nf6",
  },
  `
# qgd-main | La défense classique | ...Fe7, ...O-O, ...h6, ...b6.
> d4 d5 c4 | Il offre c4.
? e6/c6/dxc4 | Soutiens d5. | Un petit pion au centre. | Le gambit dame refusé : du chêne massif.
> Nc3 | Il presse.
? Nf6/Be7 | Développe. | Le cavalier roi. | d5 est bien gardé.
> Bg5 | Il cloue.
? Be7/Nbd7 | Brise le clouage. | Le fou f8. | Classique.
> e3 | Il se construit.
? O-O/h6 | Roque. | Petit roque. | À l'abri.
> Nf3 | Il se développe.
? h6/Nbd7 | Demande au fou. | Un petit pion. | Et ton roi aura de l'air.
> Bh4 | Il reste.
? b6/Ne4 | Libère ton fou c8. | Un petit pion. | La Tartakower. ...Ce4 serait la défense de Lasker : échanger pour respirer.

# qgd-tartakower | Tartakower : jouer le milieu de partie | ...Fb7, ...c5 et les pions pendants.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 | Tu as construit la plus vieille défense du monde. Et maintenant ?
> Bd3 | Il développe son fou.
? Bb7/dxc4 | Finis ton aile dame. | La grande diagonale. | Ton « mauvais » fou regarde e4. C'est tout l'intérêt de ...b6.
> O-O | Il roque.
? Nbd7/Ne4/dxc4 | Soutiens ...c5. | Le cavalier dame. | ...c5 est la poussée libératrice : prépare-la, puis joue-la.
> Rc1 | Il occupe la colonne c.
? c5/dxc4/Ne4 | Libère-toi. | Le pion c. | Les quatre pions vont s'échanger, et tes fous auront deux diagonales ouvertes.
q Après les échanges, tu as des pions c5 et d5 côte à côte. Bon ou mauvais ? | On les dit « pendants » : forts tant qu'ils contrôlent c4 et e4, faibles quand ils sont bloqués. Garde tes pièces actives derrière.
+ Forts s'ils peuvent avancer, faibles s'ils sont bloqués
- Toujours faibles | Ils prennent quatre cases au centre.
- Toujours forts | Bloqués, ils deviennent deux cibles.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 | Il échange pour gêner ton fou b7.
? Nxd5 | Reprends en échangeant. | Le cavalier. | Sinon ton pion d5 boucherait la diagonale. Un échange de plus soulage ton camp.
> Bxe7 | Il échange.
? Qxe7 | Reprends. | La dame. | S'il prend en d5, reprends du pion et mets ton fou en e6 : ...c5 suivra.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bxf6 | Il échange sur ...h6.
? Bxf6 | Reprends. | Le fou. | Tu as la paire de fous. ...c5 ou ...c6 et ...e5 leur ouvriront le jeu.

# qgd-lasker | La défense de Lasker | ...Ce4 : échanger pour égaliser.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 | Ton camp est étroit. Que fait-on dans une cave trop pleine ? On vide.
? Ne4/b6 | Échange des pièces. | Le cavalier saute au centre. | La recette de Lasker.
> Bxe7 | Il échange.
? Qxe7 | Reprends. | La dame. | Une pièce de moins de chaque côté.
> Rc1 | Il vise la colonne c.
? c6/Nxc3 | Consolide. | Un petit pion. | Solide.
> Bd3 | Il attaque ton cavalier.
? Nxc3 | Échange encore. | Prends. | Deux.
> Rxc3 | Il reprend.
? dxc4 | Et encore. | Prends en c4. | Puis ...Cd7 et ...e5 : tu es libre.

# qgd-carlsbad | Contre l'échange | La structure de Carlsbad, côté noir.
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 | Il fixe la structure.
? exd5 | Reprends. | Le pion e6 : ton fou c8 est libéré ! | Un problème de moins.
> Bg5 | Il cloue.
? c6/Be7/Nbd7 | Consolide d5. | Un petit pion. | Solide.
> e3 | Il se construit.
? Be7/Bf5/Nbd7 | Développe. | Un fou. | ...Ff5 est possible aussi, si Df3 ne te gêne pas.
> Bd3 | Il empêche ...Ff5.
? O-O/Nbd7 | Roque. | Petit roque. | À l'abri.
> Qc2 Nbd7 Nf3 | L'attaque de minorité arrive : b4-b5.
? Re8 | Prépare ...Ce4 et ...Cf8. | La tour sur la colonne ouverte. | Il joue à l'aile dame, toi contre son roi.

# qgd-carlsbad-plan | Carlsbad : répondre à l'attaque de minorité | b4-b5 arrive : que fais-tu ?
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 O-O Qc2 Nbd7 Nf3 Re8 O-O | La position que tout joueur de 1.d4 connaît. Tu dois la connaître mieux.
? Nf8 | Range ton cavalier. | En arrière, près du roi. | Il garde h7, libère le fou c8, et repartira par g6 ou e6.
> Rab1 | Il prépare b4 et b5.
? Ng6/a5/Ne4/Bd6 | Vise son roi. | Le cavalier. | b5 lui prendra plusieurs coups. Pendant ce temps : ...Fd6, ...Cg4, ...Dc7 ou ...Df6.
> b4 | Il avance.
? a6/Bd6/Ne4 | Ralentis-le. | Un petit pion. | Il devra jouer a4 avant b5. Un coup pour toi, un coup pour lui.
* r:b4b5 g:f6e4
q Que cherche-t-il avec b5 ? | Après bxc6 bxc6, ton pion c6 est faible sur la colonne ouverte. Contre cela : ...Ce4, attaque au roi, ou bloquer c4 avec un cavalier.
+ Me laisser un pion faible en c6
- Faire une dame sur la colonne b
- Échanger toutes les tours
q Ta meilleure réponse à ce plan ? | Il joue à gauche, joue à droite : la case e4 est ton avant-poste, la colonne e ta route. Attendre, c'est perdre c6.
+ Un cavalier en e4 et des pièces vers son roi
- Attendre et défendre c6 | Il a toute la partie pour l'attaquer.
- Pousser ...c5 sans préparation | dxc5 et ton pion d5 est isolé.

# qgd-elephant | Le piège de l'éléphant | Il croit gagner un pion en d5.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 | Un clouage... et un piège à ta main.
> cxd5 | Il prend.
? exd5 | Reprends. | Le pion. | Tu fais comme si d5 était sans défense.
> Nxd5 | Il croit que ton cavalier est cloué à la dame.
* r:g5d8 happy
? Nxd5 | Prends quand même ! | Le cavalier « cloué ». | L'éléphant charge !
> Bxd8 | Il prend ta dame.
? Bb4+ | Et maintenant ? | Un échec. | Il n'a qu'une seule parade : Dd2.
> Qd2 | Forcé.
? Bxd2+/Kxd8 | Récupère. | Prends la dame avec échec. | Tu reprends la dame, puis le fou d8 : une pièce de plus !

# qgd-ragozin | La Ragozine | ...Fb4 : une Nimzo dans le gambit dame.
@ d4 d5 c4 e6 Nf3 Nf6 Nc3 | Une version plus active.
? Bb4/Be7/c6/c5 | Cloue. | Le fou f8 va plus loin. | La Ragozine : pression sur c3 et e4.
> Bg5 | Il cloue aussi.
? h6/Nbd7 | Demande. | Un petit pion. | Il doit choisir.
> Bxf6 | Il échange.
? Qxf6 | Reprends. | La dame. | Paire de fous et dame active.
> e3 | Il se construit.
? O-O | Roque. | Petit roque. | Puis ...dxc4 et ...c5.
> Rc1 | Il défend c3.
? dxc4/c6/Rd8 | Ouvre le centre. | Prends. | Tes fous vont aimer l'espace.

# qgd-autrement | S'il joue autre chose : 3.cxd5, 3.e3, 3.a3, 3.c5 | Les troisièmes coups des amateurs.
@ d4 d5 c4 e6 cxd5 | Il échange tout de suite.
? exd5 | Reprends du pion. | Vers la liberté de ton fou c8. | Avant Cc3 et Fg5, tu gagnes une case : f5.
! Qxd5 | Cc3 ! Ta dame perd un temps et il prend le centre par e4.
> Nc3 | Il se développe.
? c6/Nf6 | Soutiens d5. | Un petit pion. | Avec ...c6 d'abord, Fg5 ne cloue personne et ...Ff5 arrive.
> Bf4 | Il sort son fou.
? Bf5/Nf6/Bd6 | Sors le tien. | La même diagonale que lui. | Voilà un gambit dame refusé sans fou enfermé : tu as déjà égalisé.
@ d4 d5 c4 e6 e3 | Il ferme son fou. Un joueur sur dix.
? Nf6/c5/Be7 | Développe. | Le cavalier roi. | Pas de Fg5 à craindre. ...c5 et ...Cc6 donnent une partie symétrique.
> Nc3 | Il se développe.
? c5/a6/Be7 | Prends ta part. | Le pion c. | Les deux centres se regardent. Qui échange le premier ouvre les lignes de l'autre.
> Nf3 | Il se développe.
? Nc6/a6 | Développe. | Le cavalier dame. | Attends qu'il joue Fd3 pour prendre en c4 : son fou aura bougé deux fois.
@ d4 d5 c4 e6 a3 | Il a peur de ...Fb4.
? dxc4/Nf6/c5 | Prends, il a perdu un temps. | Le pion d. | Un gambit dame accepté où il a joué a3 : ce coup ne sert à rien ici.
@ d4 d5 c4 e6 c5 | Il ferme l'aile dame. Fréquent chez les débutants.
? b6 | Attaque la chaîne. | Un petit pion. | On mord une chaîne par la base ou par la tête : la tête est mûre.
> b4 | Il soutient, et c'est une erreur.
? a5 | Encore ! | Le pion a. | Sa chaîne s'écroule : s'il prend, tu prends en c5, et ton centre est superbe.
! bxc5 | bxc5 et il garde son avant-poste. Mine d'abord b4.
@ d4 d5 c4 e6 e4 | Il offre un pion pour ouvrir.
? dxe4 | Prends. | Le pion d. | ...f5 ou ...Cf6 garderont le pion. Il n'a pas assez de pièces dehors.

# qgd-autrement-2 | S'il joue autre chose : pas de Fg5 | 4.e3, 4.Ff4, 5.Fxf6, 5.cxd5 et la Catalane.
@ d4 d5 c4 e6 Nc3 Nf6 Bf4 | Le fou sort de l'autre côté.
? c5/Be7/Bb4 | Attaque d4. | Le pion c. | Il ne cloue pas ton cavalier : tu peux frapper au centre sans attendre.
> e3 | Il soutient.
? cxd4/Nc6 | Ouvre. | Prends. | Il aura un pion isolé, ou ton jeu sera libre.
@ d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 | La version la plus à la mode.
? O-O | Roque. | Petit roque. | Puis ...c5 ou ...b6. Le fou f4 vise c7 : ne laisse pas Cb5 sans réponse.
> e3 | Il se construit.
? c5/b6/Nbd7 | Frappe. | Le pion c. | S'il prend, ton fou reprend et regarde e3. Les pièces sortent des deux côtés.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Bxf6 | Il donne son fou sans qu'on lui demande.
? Bxf6 | Reprends. | Le fou. | La paire de fous est à toi, et d4 est visé. ...c5 bientôt.
> cxd5 | Il ferme la structure.
? exd5 | Reprends. | Le pion e6. | Ton fou c8 est libre. ...O-O, ...c6, ...Te8 : tu es déjà un peu mieux.
@ d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 cxd5 | L'échange avec le clouage.
? Nxd5/exd5 | Simplifie. | Le cavalier. | Les fous noirs s'échangent, et ta position respire.
> Bxe7 | Il échange.
? Qxe7 | Reprends. | La dame. | S'il joue e4, prends en c3 et attaque son centre par ...c5.
> e4 | Il prend l'espace.
? Nxc3/Nb6 | Échange avant d'être chassé. | Le cavalier. | Puis ...O-O et ...c5 ou ...e5 : son grand centre devient une cible.
@ d4 d5 c4 e6 Nf3 Nf6 g3 | La Catalane : son fou vise ta diagonale b7.
? dxc4/Be7 | Prends, il n'a plus de fou pour reprendre. | Le pion d. | Il doit perdre du temps pour retrouver c4.
> Bg2 | Il l'installe.
? a6/Nc6/c5/Be7 | Menace ...b5. | Un petit pion. | Il rejouera sa dame ou a4. Rends le pion au bon moment contre un bon développement.
`,
);

const qga = opening(
  {
    id: "qga",
    title: "Le gambit dame accepté",
    description: "2...dxc4. Prendre, rendre, et se développer sans fou enfermé : lignes 3.e3, 3.e4 et 3.Cf3.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 dxc4",
  },
  `
# qga-main | La ligne classique | ...Cf6, ...e6, ...c5, ...a6.
> d4 d5 c4 | Le pion est là, on le prend. Mais on ne s'y accroche pas.
? dxc4 | Accepte. | Prends. | Tu libères ton jeu.
> Nf3 | Il se développe.
? Nf6/a6 | Empêche e4. | Le cavalier roi. | Voilà.
> e3 | Il reprend c4 bientôt.
? e6/Bg4 | Ouvre ton fou. | Un petit pion. | Ne défends pas c4 : ...b5 perdrait la structure.
! b5 | a4 ! et ta chaîne va craquer. Mieux vaut te développer.
> Bxc4 | Il reprend.
? c5 | Attaque d4. | Le pion c. | Le coup clé de l'accepté.
> O-O | Il roque.
? a6 | Prépare ...b5. | Un petit pion. | Avec gain de temps sur le fou c4.
> Bb3 | Il anticipe.
? Nc6/cxd4/b5 | Développe. | Le cavalier dame. | Pression sur d4, jeu facile.

# qga-e4 | Contre 3.e4 | Le grand centre.
@ d4 d5 c4 dxc4 e4 | Il prend tout le centre.
? e5/Nf6/b5/Nc6 | Frappe tout de suite. | Ton pion e avance de deux cases. | La réponse classique : ce centre n'a pas le temps de sécher.
> Nf3 | Il se développe.
? exd4/Bb4+ | Prends. | Le pion d4. | Son centre se vide.
> Bxc4 | Il reprend c4.
? Nc6/Bb4+ | Développe et garde d4. | Le cavalier dame. | Bien.
> O-O | Il roque.
? Be6/Nf6 | Oppose-toi à son bon fou. | Le fou c8. | S'il échange, ta colonne f s'ouvre et ton centre est solide.

# qga-e4-e5 | 3.e4 e5 : la suite | 4.d5 et 4.dxe5, les réponses des amateurs.
@ d4 d5 c4 dxc4 e4 e5 d5 | Deux joueurs sur trois avancent.
? Nf6 | Attaque e4. | Le cavalier roi. | Son fou f1 doit encore reprendre c4 : il ne peut pas tout défendre à la fois.
> Nc3 | Il défend e4.
? b5 | Tiens c4, tactiquement. | Deux cases. | S'il prend b5, son cavalier lâche e4. Un pion pour un pion, avec du jeu.
! c6 | Trop lent : Fxc4 et son centre est magnifique.
> Nxb5 | Il prend.
? Nxe4 | Prends e4. | Le cavalier. | Son cavalier b5 est perdu au bord, son roi est au centre, et d5 n'a plus de soutien.
! Bb4+ | Fd2 ! et l'échange l'aide à se développer. Prends d'abord e4, l'échec attendra.
@ d4 d5 c4 dxc4 e4 e5 dxe5 | Il prend et accepte l'échange des dames.
? Qxd1+ | Échange. | Avec échec. | Son roi ne roquera plus, et e5 est à découvert.
> Kxd1 | Il reprend.
? Nc6/Be6 | Attaque e5. | Le cavalier dame. | ...Fe6 et ...O-O-O+ : tu te développes avec des menaces, dans une finale.
> f4 | Il défend.
? Bg4+ | Chasse son roi. | Le fou c8, avec échec. | Le grand roque suit, tour en d8. Sans dames, c'est pourtant toi qui attaques.

# qga-traps | Garder c4 ? Le piège | Pourquoi ...b5 perd souvent une pièce.
@ d4 d5 c4 dxc4 e3 | Un pion gratuit ? Rappelle-toi la leçon côté blanc.
* worried
q Que se passe-t-il après 3...b5 4.a4 c6 5.axb5 cxb5 ? | Df3 ! attaque la tour a8, qui n'a pas de case. Une pièce entière s'envole.
+ 6.Df3 gagne une pièce
- Tu gardes un bon pion de plus
- Les blancs sont mat
? Nf6/e5/e6 | Joue sainement. | Développe. | Un cavalier, ou ...e5 pour attaquer d4.
> Bxc4 | Il reprend.
? e6 | Ouvre ton fou. | Un petit pion. | Puis ...c5. Le pion rendu, tu as un jeu libre.

# qga-autrement | S'il joue autre chose : 3.Cc3 | Quatre joueurs sur dix : la réponse naturelle.
@ d4 d5 c4 dxc4 Nc3 | Il développe et prépare e4. Il oublie un instant d4.
? e5/Nf6/a6 | Frappe le premier. | Le pion e, deux cases. | d4 n'est défendu que par la dame. Après dxe5 Dxd1+, il perd le roque.
! Bf5 | e4 ! gagne un temps sur le fou et occupe tout le centre.
> e3 | Il soutient.
? exd4 | Ouvre. | Prends. | Il aura un pion isolé en d4.
> exd4 | Il reprend.
? Nf6 | Développe. | Le cavalier roi. | ...Fd6, ...O-O, ...Cc6 : égalité, et sa faiblesse d4 durera toute la partie.
> Bxc4 | Il reprend le pion.
? Bd6/Be7/Nc6 | Prépare le roque. | Le fou f8. | Avec la colonne e ouverte, roque vite. Puis vise d5, la case devant son pion.
@ d4 d5 c4 dxc4 Nc3 e5 d5 | S'il avance.
? Nf6/a6/c6 | Développe. | Le cavalier roi. | Ton pion e5 tient bon, d5 sera attaqué par ...c6.
> e4 | Il construit.
? b5 | Reconnais l'idée. | Deux cases. | Cxb5 et ...Cxe4 ou ...Fb4+. Le même tour que contre 3.e4.
@ d4 d5 c4 dxc4 Nf3 Nf6 Nc3 | Un sur deux joue ainsi après 3.Cf3.
? a6/c6/e6 | Menace ...b5. | Un petit pion. | S'il ne réagit pas, tu garderas vraiment le pion c4.
> a4 | Il l'empêche.
? Nc6/e6 | Développe, et regarde b4. | Le cavalier dame. | a4 a laissé un trou en b4 : ton cavalier ira s'y asseoir pour la soirée.

# qga-autrement-2 | S'il joue autre chose : Da4+, Ff4, a4, g3 | Reprendre c4 autrement, ou l'oublier.
@ d4 d5 c4 dxc4 Qa4+ | La dame vient chercher le pion elle-même.
? Nd7/Nc6/c6 | Pare en développant. | Le cavalier dame. | Elle reprendra en c4, et ton cavalier la chassera par b6.
> Qxc4 | Elle reprend.
? Ngf6/e5 | Développe. | L'autre cavalier. | ...Cb6 ou ...a6 et ...b5 : chaque coup sortira une pièce et déplacera la dame.
@ d4 d5 c4 dxc4 Bf4 | Il joue son Londres sans regarder c4.
? Nf6/e6/c6 | Développe. | Le cavalier roi. | ...Cd5 attaquera f4 à l'occasion. Le pion c4 lui coûtera encore un coup.
> e3 | Il vise c4.
? b5/Nd5 | Cette fois, garde-le. | Deux cases. | S'il joue a4, soutiens par ...c6 : sa dame n'atteint pas f3, ton cavalier garde d5.
@ d4 d5 c4 dxc4 a4 | Il craint ...b5 et oublie le centre.
? e5/Nf6 | Punis au centre. | Deux cases. | Il a dépensé un coup au bord. Tu prends l'initiative au milieu.
@ d4 d5 c4 dxc4 Nf3 Nf6 g3 | Une Catalane : c4 n'est plus défendu par f1.
? Nc6/c5/a6/e6 | Presse d4. | Le cavalier dame. | Il doit choisir entre récupérer c4 et tenir d4.
q Quand peux-tu vraiment garder le pion c4 ? | Avec ...c6 et ...b5 solides, sans Df3 ni a4 qui casse. Sinon rends-le et prends le développement : c'est le bon prix.
+ Quand ...b5 tient contre a4 et que b7-d5 est sûr
- Toujours, un pion gagné se garde
- Jamais
`,
);

const benoni = opening(
  {
    id: "benoni-benko",
    title: "Benoni et gambit Volga",
    description: "...c5 contre d4 : la Benoni moderne et ses attaques, le gambit Volga (Benko) et sa pression éternelle.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 c5 d5 b5",
  },
  `
# benko | Le gambit Volga accepté | Un pion contre deux colonnes.
@ d4 Nf6 c4 c5 d5 | Il ferme.
? b5/e6 | Offre un pion. | Le pion b avance de deux cases. | Le gambit Volga, ou Benko : un gambit qui dure jusqu'en finale.
> cxb5 | Il prend.
? a6 | Offre le deuxième. | Un petit pion. | Tu veux les colonnes a et b.
> bxa6 | Il accepte tout.
? g6/Bxa6 | Prépare ton fou. | La grande diagonale. | On ne se presse pas de reprendre.
> Nc3 | Il se développe.
? Bxa6 | Reprends. | Le fou c8. | Il gêne aussi son roque.
> g3 | Il contourne.
? d6/Bg7 | Construis. | Un petit pion. | Puis ...Fg7, ...O-O, ...Da5, ...Tb8 : a2 et b2 vont souffrir.
q Pourquoi ce gambit marche-t-il même sans les dames ? | Tes tours sur a et b, ton fou g7 : la pression ne dépend pas d'une attaque de mat.
+ La pression sur a2 et b2 reste en finale
- Tu récupères toujours le pion au coup 10
- Le roi blanc reste au centre

# benko-declined | Le Volga refusé | Quand il ne prend pas tout.
@ d4 Nf6 c4 c5 d5 b5 Nf3 | Il refuse.
? b4/bxc4/g6/Bb7 | Prends de l'espace. | Avance encore. | Son cavalier dame n'a plus c3.
> a3 | Il attaque ta chaîne.
? a5/g6/Na6 | Soutiens. | Le pion a avance de deux cases. | Solide.
> g3 | Il se développe.
? g6/d6 | Prépare ton fou. | Un petit pion. | La grande diagonale est ouverte.
> Bg2 Bg7 O-O O-O | Position saine. Ton plan : ...d6, ...e5 ou ...e6.

# benoni-main | La Benoni moderne | ...e6, ...exd5, ...d6, ...g6.
@ d4 Nf6 c4 c5 d5 | Autre plan : l'attaque des colonnes.
? e6 | Ouvre la colonne e. | Un petit pion. | La Benoni moderne de Tal.
> Nc3 | Il se développe.
? exd5 | Prends. | Le pion d5. | Ta colonne e s'ouvre.
> cxd5 | Il reprend.
? d6 | Bloque son pion. | Un petit pion. | Il a le centre, tu as la majorité à l'aile dame.
> e4 | Il s'étend.
? g6 | Prépare ton fou. | Un petit pion. | Le meilleur fou de la Benoni.
> Nf3 | Il se développe.
? Bg7/a6 | Installe-le. | La grande diagonale. | Puis ...O-O, ...Te8 et ...b5.
q Où joue-t-on dans la Benoni ? | ...a6, ...Tb8, ...b5 à l'aile dame, et ...Te8 contre e4. Il faut de l'énergie : passif, on étouffe.
+ ...b5 à l'aile dame et pression sur e4
- ...h5 et ...g5 tout de suite
- On attend l'erreur

# benoni-taimanov | Danger : l'attaque f4 et Fb5+ | La ligne la plus dure de la Benoni.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 | L'attaque Taïmanov, la plus crainte.
* worried
? Bg7 | Développe. | La grande diagonale. | Voilà.
> Bb5+ | L'échec embêtant.
? Nfd7 | Le seul bon coup. | Le cavalier f6 recule. | Contre-intuitif, mais nécessaire.
! Nbd7 | e5 ! perce au centre et gagne une pièce ou presque.
! Bd7 | e5 ! et tes pièces sont chassées une à une.
> a4 | Il empêche ...b5.
? O-O/Qh4+/a6/Na6 | Roque. | Petit roque. | Ensuite ...Ca6-b4 et ...a6. Tu tiens.

# benoni-autrement | S'il joue autre chose : pas de 3.d5 | 3.Cf3, 3.e3, 3.Cc3, 3.dxc5 ; et 4.b3, 4.Cc3 contre le Volga.
@ d4 Nf6 c4 c5 Nf3 | Il laisse le centre ouvert : pas de Benoni ce soir.
? cxd4 | Échange. | Le pion c. | Un pion de l'aile contre un pion du centre : bonne affaire.
> Nxd4 | Il reprend.
? e6/a6/e5 | Prépare ...d5 et ...Fb4. | Un petit pion. | ...d5 libérera tout ton jeu : tu as une anglaise symétrique très saine.
@ d4 Nf6 c4 c5 e3 | Il soutient d4.
? cxd4/g6/e6 | Échange. | Prends. | Il aura d4 isolé si tu joues ...d5 bientôt.
> exd4 | Il reprend.
? d5/e6/g6 | Frappe. | Deux cases. | Bloque ensuite d5 et vise d4 : la leçon du pion isolé.
@ d4 Nf6 c4 c5 Nc3 | Il oublie que d4 est attaqué.
? cxd4 | Prends. | Le pion c. | Sa dame doit sortir tôt.
! e6 | d5 ! et son centre gagne de la place sans rien risquer.
> Qxd4 | Elle reprend.
? Nc6/g6/e6 | Chasse-la. | Le cavalier dame. | Un temps gagné, le fou g7 en gagnera un autre.
@ d4 Nf6 c4 c5 dxc5 | Il prend le pion.
? e6/e5 | Reprends-le tranquillement. | Un petit pion. | Le fou f8 le récupère en se développant. Tu ne dois rien à personne.
@ d4 Nf6 c4 c5 d5 b5 b3 | Contre le Volga, il soutient c4.
? g6/bxc4/e6 | Développe. | Le fou ira en g7. | Il a ouvert la grande diagonale à ton fou : a1 est au bout.
> Bb2 | Il s'y oppose.
? Bg7/bxc4 | Oppose-toi aussi. | La diagonale. | ...O-O, ...d6, puis ...e6 ou ...bxc4 pour ouvrir la colonne b.
@ d4 Nf6 c4 c5 d5 b5 Nc3 | Il laisse b5.
? b4 | Chasse le cavalier. | Le pion avance. | Il recule, tu as gagné de l'espace gratuitement.
! bxc4 | e4 ! puis Fxc4 : il a le centre et tout son développement.
`,
);

const dutch = opening(
  {
    id: "dutch",
    title: "La hollandaise",
    description: "1...f5. Déséquilibrer dès le premier coup : mur Stonewall, Leningrad, classique, et les gambits blancs à connaître.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 f5",
  },
  `
# dutch-stonewall | Le mur Stonewall | ...f5, ...e6, ...d5, ...c6.
> d4 | Tu veux attaquer le roi ? Prends l'espace là-bas.
? f5 | Contrôle e4. | Le pion f avance de deux cases. | La hollandaise.
> c4 | Il s'étend.
? Nf6/e6 | Développe. | Le cavalier roi. | e4 est à toi.
> g3 | La meilleure réponse blanche.
? e6/g6 | Construis. | Un petit pion. | On prépare le mur.
> Bg2 | Voilà son fou.
? d5/Be7 | Monte le mur. | Deux cases. | Son fou g2 mord dans la pierre.
> Nf3 | Il se développe.
? c6 | Termine le mur. | Un petit pion. | ...Fd6, ...O-O, ...De7, ...Ce4 : ton plan est toujours le même.
> O-O Bd6 | Ton fou vise h2.
q Quel est le problème du Stonewall ? | Tous tes pions sont sur cases blanches. Solution : ...b6 et ...Fb7, ou ...Fd7-e8-h5.
+ Le fou c8 et le trou en e5
- Le roi ne peut pas roquer
- La colonne a

# dutch-leningrad | La Leningrad | ...g6 et ...Fg7 : l'est-indienne avec f5 déjà joué.
@ d4 f5 g3 Nf6 Bg2 | Une version plus dynamique.
? g6/e6 | Prépare ton fou. | Un petit pion. | La Leningrad.
> Nf3 | Il se développe.
? Bg7 | Installe-le. | La grande diagonale. | Bien.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | À l'abri.
> c4 | Il s'étend.
? d6 | Prépare ...e5. | Un petit pion. | Le but : ...De8 puis ...e5.
> Nc3 | Il contrôle.
? Qe8/c6/Nc6 | Soutiens ...e5. | La dame, en e8. | Elle pourra aussi filer en h5 ou f7.

# dutch-classical | La classique | ...e6, ...Fe7, ...d6 et ...De8-h5.
@ d4 f5 c4 Nf6 g3 e6 Bg2 | Plus souple que le mur.
? Be7/d5/Bb4+ | Développe. | Le fou f8, tout près. | Roque bientôt.
> Nf3 | Il se développe.
? O-O | Roque. | Petit roque. | Bien.
> O-O | Lui aussi.
? d6/d5/Ne4 | Prépare ...e5. | Un petit pion. | Souple.
> Nc3 | Il se développe.
? Qe8/Ne4/a5 | Amène ta dame. | Vers h5. | ...Dh5, ...Cg4, ...e5 : une attaque facile à imaginer.

# dutch-staunton | Contre le gambit Staunton | 2.e4 : ne pas s'accrocher.
@ d4 f5 e4 | Un gambit contre ton roi !
* surprised
? fxe4 | Accepte. | Prends. | Bien.
> Nc3 | Il attaque e4.
? Nf6 | Développe. | Le cavalier roi. | Le plus naturel.
> Bg5 | Il cloue.
? Nc6/c6 | Développe, sans défendre à tout prix. | Le cavalier dame. | S'il joue d5, ton cavalier ira en e5.
! d5 | Fxf6 exf6 Dh5+ ! ton roi est exposé et d5 tombe.
> d5 | Il chasse.
? Ne5 | Va au centre. | La case forte. | Position excellente pour toi.

# dutch-traps | Le mat de l'idiot évité | 2.Fg5 et 2.g4 : attention à la diagonale e8-h5.
@ d4 f5 Bg5 h6 Bh4 g5 | Tu chasses son fou... mais ta diagonale s'ouvre.
* r:d1h5 worried
> e4 | Un piège ! Il laisse son fou h4 en prise.
q Peut-on prendre le fou h4 tout de suite ? | Dh5 est mat ! La diagonale e8-h5 est ouverte et rien ne peut s'interposer.
+ Non : 5.Dh5 est mat
- Oui, une pièce gratuite
- Oui, avec échec
? Bg7/Nf6 | Donne d'abord de l'air à ton roi. | Le fou f8 libère sa case. | Si Dh5+, ton roi va en f8. Maintenant, son fou h4 est vraiment en danger.
! gxh4 | Dh5 mat ! Le plus vieux piège contre 1...f5.

# hollandaise-autrement | S'il joue autre chose : Cc3, Cf3, e3, Ff4 | Les coups que tu verras avant la théorie de g3.
@ d4 f5 c4 Nf6 Nc3 | Trois joueurs sur quatre jouent ce cavalier plutôt que g3.
? e6/d6/g6 | Ouvre le fou f8. | Un petit pion. | Sans g3, une nouvelle idée : ...Fb4, comme dans la nimzo-indienne, avec e4 déjà tenu par f5.
> e3 | Il se construit.
? Bb4/b6/Be7 | Cloue. | Le fou f8. | e4 est contrôlé par f5, f6 et bientôt b7 : son centre ne bougera plus.
> Bd3 | Il vise e4.
? O-O/b6 | Roque. | Petit roque. | ...b6, ...Fb7, ...Ce4 : le programme. Prends en c3 quand il aura joué a3, ou pour lui doubler les pions.
@ d4 f5 c4 Nf6 Nc3 e6 Bg5 | Il cloue.
? Bb4/h6/b6 | Cloue aussi. | Le fou. | Deux clouages, mais le tien touche son centre.
> e3 | Il soutient d4.
? h6/O-O/Bxc3+ | Demande au fou. | Un petit pion. | S'il recule en h4, garde ...g5 en réserve, une fois ton développement avancé.
@ d4 f5 Nf3 | Il se développe et ne menace rien.
? Nf6/e6/g6 | Tiens e4. | Le cavalier roi. | Choisis ensuite ton mur : ...e6 et ...d5, ou ...g6 et ...d6. Rien ne presse.
> Bf4 | Un Londres contre la Hollandaise.
? e6/g6/d6 | Développe. | Un petit pion. | ...Fe7, ...O-O puis ...d6 et ...Ch5 ou ...De8 : son fou f4 sera ta cible.
@ d4 f5 e3 | Prudent.
? Nf6/e6 | Même plan. | Le cavalier roi. | Il s'est privé de Fg5 : c'était le coup gênant.
> Bd3 | Il vise f5.
? e6/d6/g6 | Soutiens. | Un petit pion. | ...b6 et ...Fb7 disputeront la diagonale à son fou.
@ d4 f5 Nc3 | Il prépare e4 : la seule vraie menace contre toi.
? d5/Nf6 | Interdis e4. | Deux cases. | Son cavalier bouche son pion c : ton mur de pierre est meilleur que d'habitude.
> Bf4 | Il se développe.
? e6/Nf6/a6 | Construis. | Un petit pion. | Attention à Cb5 : ...a6 ou ...Fd6 le calment. Puis ...Cf6 et ...Ce4.
q Contre tout ce qu'il invente, la première question ? | f5 a affaibli ton roi pour une seule raison : la case e4. Si e4 passe, tu as payé pour rien.
+ Peut-il jouer e4, et est-ce que je l'en empêche ?
- Puis-je mater avec ...Dh4 ?
- Puis-je échanger les dames ?
`,
);

const vsSystems = opening(
  {
    id: "black-vs-systems",
    title: "Contre le Londres et les systèmes",
    description: "Londres, Colle, Trompowsky, Jobava, Blackmar-Diemer : une réponse claire à chaque système blanc.",
    level: "beginner",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 Bf4 c5",
  },
  `
# vs-london | Contre le Londres | ...c5, ...Cc6 et ...Db6.
> d4 d5 Bf4 | Son fou est sorti : b2 n'est plus gardé.
? c5/Nf6 | Attaque d4 tout de suite. | Le pion c. | Le meilleur test.
> e3 | Il soutient.
? Nc6/Nf6/Qb6 | Presse d4. | Le cavalier dame. | Bien.
> c3 | La pyramide.
? Nf6/Qb6 | Développe : il gardera d5. | Le cavalier roi. | Ce détail compte pour la suite.
> Nf3 | Il se développe.
? Qb6/Bg4 | Attaque b2. | La dame. | C'est là que ça fait mal.
* g:b6b2
> Qb3 | Il propose l'échange.
? c4 | Gagne de l'espace avec un temps. | Avance encore. | Il doit reculer, ou échanger en ouvrant ta colonne a.
> Qc2 | Il recule.
? Bf5 | Attaque sa dame ! | Le fou c8. | S'il prend, ...Dxb2 gagne la tour a1. Joli !

# vs-london-calm | Contre le Londres, version calme | ...Cf6, ...e6, ...Fd6 : échanger son bon fou.
@ d4 d5 Bf4 Nf6 e3 | Si tu préfères la tranquillité.
? e6/c5/Bf5 | Construis. | Un petit pion. | Solide.
> Nf3 | Il se développe.
? Bd6/c5 | Oppose-toi à son fou. | Le fou f8. | C'est sa meilleure pièce : échangeons-la.
> Bg3 | Il la garde.
? O-O/c5 | Roque. | Petit roque. | S'il prend en d6, ...cxd6 ou ...Dxd6 te va.
> Bd3 | Il vise h7.
? c5/b6 | Attaque d4. | Le pion c. | Toujours réagir au centre.
> c3 | La pyramide.
? Nc6/b6/Qc7 | Développe. | Le cavalier dame. | ...b6 et ...Fa6 échangeront son autre fou. Il ne lui restera rien.

# vs-tromp | Contre la Trompowsky | 2.Fg5 Ce4.
@ d4 Nf6 Bg5 | Il veut doubler tes pions.
? Ne4/e6/d5/c5 | Attaque son fou. | Le cavalier saute. | Le plus ambitieux.
> Bf4 | Il recule.
? c5/d5 | Frappe d4. | Le pion c. | Vite.
> f3 | Il chasse.
? Qa5+/Nf6 | Un échec utile. | La dame. | Il doit jouer c3.
> c3 | Forcé, ou presque.
? Nf6 | Recule maintenant. | D'où il vient. | f3 et c3 : ses cavaliers ont perdu leurs cases. Gagné !

# vs-colle | Contre le Colle | ...Ff5 ou ...g6 : gêner le fou d3.
@ d4 d5 Nf3 Nf6 e3 | Il a enfermé son fou c1.
? Bf5/g6/Bg4/e6/c5 | Sors le tien. | La diagonale que veut son fou d3. | Tout simple : son attaque sur h7 disparaît.
> Bd3 | Il propose l'échange.
? Bxd3/e6/Bg6 | Échange, ou soutiens. | Prends. | Sans son fou, le Colle n'a plus de dents.
> Qxd3 | Il reprend.
? e6 | Construis. | Un petit pion. | Et ton fou de cases blanches ne te manquera pas.
> O-O c5 c3 Nc6 | Égalité facile.

# vs-jobava | Contre le Jobava | Prévenir Cb5.
@ d4 d5 Nc3 Nf6 Bf4 | Il prépare Cb5 et Cxc7+.
* r:c3b5 r:f4c7
? a6/e6/c5/Bf5/g6 | Interdis Cb5. | Un petit pion au bord. | La réponse la plus simple qui soit.
> e3 | Il se construit.
? e6/Bf5/c5/g6/Bg4 | Développe. | Un petit pion. | Ensuite ...c5.
> Nf3 | Il se développe.
? c5/Bd6 | Attaque d4. | Le pion c. | Son cavalier c3 bloque son propre pion c : ton centre est plus souple.

# vs-bdg | Contre le Blackmar-Diemer | Accepter, et rester calme.
@ d4 d5 e4 | Il offre un pion.
? dxe4 | Accepte. | Prends. | Le pion est bon.
> Nc3 | Il attaque.
? Nf6/e5 | Développe. | Le cavalier roi. | Oui.
> f3 | Il ouvre.
? exf3 | Prends encore. | Le pion f3. | Bien.
> Nxf3 | Il a une demi-attaque.
? g6/Bf5/c6/e6/Bg4 | Choisis une défense saine. | Prépare ton fou roi. | ...g6, ...Fg7, ...O-O : il n'a pas assez pour son pion.
> Bc4 Bg7 O-O O-O | Tu es roqué, avec un pion de plus.

# vs-systemes-autrement | S'il change de système : 2.Cf3 et la suite | c4, Ff4, Fg5, g3, h3 après 1.d4 d5 2.Cf3 Cf6.
@ d4 d5 Nf3 Nf6 c4 | Un joueur sur cinq revient au gambit dame.
? e6/dxc4/c6 | Soutiens d5. | Un petit pion. | ...e6 ou ...c6 : choisis la défense que tu as apprise. Les deux tiennent d5 par un pion.
! Bg4 | cxd5 ! Cxd5 Ce5 et ton fou est en promenade, ton centre a disparu.
! Nc6 | cxd5 ! et ton cavalier dame bouche le pion c qui devait défendre.
> Nc3 | Il se développe.
? Be7/c5/Nbd7 | Développe. | Le fou f8. | Te voilà dans un gambit dame refusé normal.
@ d4 d5 Nf3 Nf6 Bf4 | Le Londres par un autre chemin.
? c5/e6 | Attaque d4. | Le pion c. | La recette ne change pas : ...c5, ...Cc6, ...Db6 contre b2.
> e3 | Il soutient.
? Nc6/e6 | Presse. | Le cavalier dame. | ...Ch5 peut aussi chasser son fou f4 : c'est lui, l'âme du système.
@ d4 d5 Nf3 Nf6 Bg5 | Il veut prendre f6.
? Ne4/c5 | Saute. | Au centre. | Le fou est attaqué. S'il recule, ...c5 et ...Db6 arrivent avec un temps d'avance.
@ d4 d5 Nf3 Nf6 g3 | Il veut Fg2 et roquer.
? c5/c6/g6 | Prends l'initiative. | Le pion c. | Sans c4, il ne presse pas d5 : tu joues comme si tu avais les blancs.
> Bg2 | Il l'installe.
? Nc6/cxd4/e6 | Développe. | Le cavalier dame. | ...e6, ...Fe7, ...O-O : un gambit dame à l'envers, confortable.
@ d4 d5 Nf3 Nf6 h3 | Un coup prudent, donc un coup perdu.
? c5/e6/Bf5 | Profites-en. | Le pion c. | Un temps gratuit : égalité au moins, et c'est toi qui choisis la partie.

# vs-cc3-autrement | S'il joue 2.Cc3 sans Ff4 | Fg5, Cf3, f3, e3, et le vieux 3.e4.
@ d4 d5 Nc3 Nf6 Bg5 | La Veresov : il veut Fxf6 puis e4.
? c5/h6/e6/Nbd7 | Frappe au centre. | Le pion c. | Son cavalier c3 bouche son propre pion c : il n'a pas de c3 pour soutenir d4.
> e3 | Il soutient.
? e6/Nc6 | Consolide. | Un petit pion. | ...Fe7 dénoue le clouage, ...Cc6 presse d4. Tu es déjà bien.
@ d4 d5 Nc3 Nf6 f3 | Il prépare e4 à tout prix.
? c5/e6 | Réponds au centre. | Le pion c. | f3 a pris la case de son cavalier et affaibli son roi.
! Bf5 | g4 ! gagne des temps sur ton fou et sur ton cavalier.
> e4 | Il pousse.
? e6/dxe4 | Tiens. | Un petit pion. | Quatre pions se font face, et c'est lui qui a le roi à l'air.
@ d4 d5 Nc3 Nf6 Nf3 | Calme.
? e6/c5/a6 | Développe. | Un petit pion. | ...c5 suivra : le levier qu'il s'est interdit avec son cavalier en c3.
> Bg5 | Il cloue.
? Be7 | Dénoue. | Le fou. | ...O-O, ...c5, ...b6 : tout va bien.
@ d4 d5 Nc3 Nf6 e4 | Un gambit sans f3.
? Nxe4/dxe4 | Prends. | Le cavalier, tout simplement. | Il reprend, tu reprends, et il n'a rien contre son pion.
> Nxe4 | Il prend.
? dxe4 | Reprends. | Le pion d. | Un pion d'avance. ...g6, ...Fg7 ou ...Cc6 et ...e5 finissent le travail.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Qxf3 | Le Ryder : il donne un deuxième pion.
? Qxd4 | Prends-le. | La dame. | Sois brave, puis sage : deux pions, c'est beaucoup.
! Bg4 | Dxb7 ! et il récupère son dû avec l'attaque.
> Be3 | Il attaque ta dame.
? Qg4/Qh4+ | Propose l'échange. | La dame reste active. | Sans dames, son gambit s'éteint. Évite ...Db4, qui permet O-O-O et le piège Cb5.
@ d4 d5 e4 dxe4 f3 | Il oublie Cc3.
? e5 | Punis. | Deux cases. | S'il prend, ...Dxd1+ et son roi se promène. S'il joue d5, ...exf3 et tu respires.

# vs-londres-tromp-suite | Londres et Trompowsky : ses autres coups | Fd3, h3, dxc5 et 3.Fh4.
@ d4 d5 Bf4 Nf6 e3 e6 Bd3 | Il oublie de sortir son cavalier.
? c5/Bd6 | Attaque d4. | Le pion c. | b2 est sans défense : ...Db6 arrive.
> c3 | Il soutient.
? Qb6/Nc6 | Vise b2. | La dame. | Il devra jouer Dc2, Dc1 ou b3 : aucun ne l'amuse.
@ d4 d5 Bf4 Nf6 e3 e6 h3 | Il garde une case à son fou.
? Bd6/c5/b6 | Propose l'échange quand même. | Le fou f8. | Son meilleur fou s'en va. Le coup h3 n'aura servi à rien.
> Bxd6 | Il échange.
? Qxd6/cxd6 | Reprends. | La dame. | ...c5 ou ...e5 vont libérer ton jeu.
@ d4 d5 Bf4 c5 dxc5 | Il prend le pion.
? Nc6/Nf6/e6 | Développe. | Le cavalier dame. | ...e5 ! est la grosse menace : chasser son fou et reprendre c5 avec le tien.
> Nc3 | Il attaque d5 et s'offre à ...d4. Une erreur.
? e5/d4 | Punis. | Deux cases. | Le fou f4 est attaqué, d5-d4 menace le cavalier : son camp vacille.
@ d4 Nf6 Bg5 Ne4 Bh4 | Dans la Trompowsky, le fou va en h4 près d'une fois sur trois.
? c5/g5/d5 | Frappe d4 et ouvre la voie à la dame. | Le pion c. | Son fou n'est plus là pour garder b2 : ...Db6 et ...Da5+ te tendent les bras.
> f3 | Il chasse ton cavalier.
? g5 | Coup intermédiaire ! | Deux cases. | Ton cavalier est attaqué, son fou aussi. S'il prend, tu prends.
> fxe4 | Il prend.
? gxh4 | Prends aussi. | Le pion. | Paire de fous, pions e4 et d4 fragiles, et ...Fh6 ou ...Fg7 qui arrive.
`,
);

const vsFlank = opening(
  {
    id: "black-vs-flank",
    title: "Contre l'anglaise, le Réti et les ailes",
    description: "1.c4, 1.Cf3, 1.b3, 1.f4 et 1.g4 : prendre le centre et punir ce qui doit l'être.",
    level: "beginner",
    side: "black",
    group: "black-d4",
    moves: "c4 e5",
  },
  `
# vs-english | Contre l'anglaise | 1...e5 : une sicilienne à l'envers.
> c4 | Il ne prend pas le centre ? Merci.
? e5/Nf6/c5/e6 | Occupe-le. | Le pion e avance de deux cases. | Voilà.
> Nc3 | Il vise d5.
? Nf6/Nc6/Bb4 | Vise d5 aussi. | Le cavalier roi. | La bataille est là.
> Nf3 | Il attaque e5.
? Nc6 | Défends. | Le cavalier dame. | Naturel.
> g3 | Son fou arrive.
? d5/Bb4 | Ouvre le jeu. | Deux cases. | Une sicilienne ouverte inversée.
> cxd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Bien.
> Bg2 | Il l'attaque.
? Nb6 | Range-le. | Vers l'aile dame. | ...Fe7, ...O-O, ...Fe6 : une position libre.

# vs-anglaise-autrement | L'anglaise : ses autres coups | e4, g3, e3, a3, d3 : ce que les amateurs jouent.
@ c4 e5 e4 | Un joueur sur dix. Il se fait un trou en d4 qui ne se rebouchera plus.
? Bc5/Nc6 | Vise d4. | Le fou f8. | Plus aucun de ses pions ne peut défendre d4. Tes pièces y ont rendez-vous.
> Nf3 | Il attaque e5.
? d6/Nc6 | Soutiens e5. | Un petit pion. | Sinon Cxe5 puis d4 ferait une fourchette. Maintenant ...Cc6 et ...Cge7 viendront peser sur d4.
@ c4 e5 g3 | Il fait une sicilienne à l'envers.
? Nf6/c6/Nc6 | Développe. | Le cavalier roi. | Tu prépares ...d5, comme lui le ferait avec les blancs.
> Bg2 | Il surveille d5.
? d5/Nc6/c6 | Joue-le quand même. | Deux cases. | Il a joué Fg2 avant Cc3 : une prise, et ton cavalier est au centre.
> cxd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Retraite prévue en b6. Tu as plus d'espace que lui.
@ c4 e5 e3 | Il veut jouer d4.
? Nf6/Nc6 | Développe. | Le cavalier roi. | Prêt à répondre à d4 par l'échange.
> Nc3 | Il se développe.
? Bb4/Nc6/d5 | Gêne-le. | Le fou f8. | Tu pourras lui doubler les pions, comme dans une nimzo-indienne avec ...e5 en plus.
! Bc5 | Cf3 et d4 ! gagnent un temps sur ce fou.
@ c4 e5 Nc3 Nf6 Nf3 Nc6 e3 | La version la plus fréquente avec trois cavaliers.
? Bb4/Be7/d5 | Cloue, ou presque. | Le fou f8. | Il voulait d4 : tu menaces de prendre en c3 et de tenir e4.
! Bc5 | Cxe5 ! Cxe5, d4 : fourchette. La faute la plus fréquente de toute l'anglaise.
> Qc2 | Il garde c3.
? O-O/Bxc3 | Roque. | Petit roque. | ...Te8 et ...d5 ou ...d6 suivent. e5 est bien gardé.
@ c4 e5 a3 | Il prépare b4 et empêche ...Fb4.
? Nf6/c6/Nc6 | Développe. | Le cavalier roi. | ...d5 sera une sicilienne ouverte inversée, avec un a3 qui ne lui apporte presque rien.
> Nc3 | Il se développe.
? d5/Nc6/c6 | Ouvre. | Deux cases. | Tu joues avec le centre et l'espace.
@ c4 e5 Nc3 Nf6 e4 | Il fige e4 et d5.
? Bc5/Nc6/Bb4 | Vise d4 et f2. | Le fou. | Le trou d4 encore : ...Cc6, ...d6, et un cavalier ira s'y asseoir.
q Contre l'anglaise, où ton fou f8 va-t-il ? | S'il a joué e3, d4 chasserait un fou en c5 : choisis b4 ou e7. S'il a joué e4, d4 est un trou, et c5 est parfait.
+ En b4 ou e7 contre e3, en c5 contre e4
- Toujours en c5
- Toujours en g7

# vs-reti | Contre le Réti | 1.Cf3 d5 2.c4 : le bon choix.
> Nf3 | Il attend.
? d5/Nf6/c5 | Prends le centre. | Deux cases. | Simple.
> c4 | Il attaque d5.
? e6/c6/d4 | Soutiens d5. | Un petit pion. | Solide. ...d4 est plus ambitieux.
> g3 | Son fou vise d5.
? Nf6 | Développe. | Le cavalier roi. | Bien.
> Bg2 | Voilà.
? Be7/dxc4/c5 | Prépare le roque. | Le fou f8. | Puis ...O-O, ...b6 ou ...c5.
> O-O O-O b3 | Son deuxième fou arrive.
? c5/b6/a5 | Prends de l'espace. | Le pion c. | Ensuite ...Cc6 et ...b6 : tout est harmonieux.

# vs-reti-autrement | 1.Cf3 d5 : ses autres coups | 2.d4, 2.g3, 2.e3 et le Réti qui échange.
@ Nf3 d5 d4 | Presque un sur deux. C'est une partie de pion dame.
? Nf6/e6/c6 | Développe. | Le cavalier roi. | S'il joue c4, tu es dans ta défense habituelle. Sinon, ...c5 te donne le jeu.
> e3 | Un Colle.
? Bf5/e6/c5/Bg4 | Sors ton fou avant ...e6. | La diagonale. | Il s'est enfermé, pas toi.
@ Nf3 d5 g3 | Il veut Fg2, O-O, puis c4 ou e4.
? c6/Nf6/g6 | Soutiens d5. | Un petit pion. | Contre un fou en g2, une chaîne c6-d5 est ce qu'il aime le moins.
> Bg2 | Il l'installe.
? Bg4/Nf6 | Sors ton fou. | Vers son cavalier. | ...Cd7, ...e6, ...Cgf6 : tout sort, et rien n'est enfermé.
> O-O | Il roque.
? Nd7/Nf6/e6 | Prépare ...e5. | Le cavalier dame. | S'il te laisse jouer ...e5, tu as tout le centre.
@ Nf3 d5 c4 e6 cxd5 | Il échange.
? exd5 | Reprends du pion. | Vers le fou c8. | Structure d'échange du gambit dame, fou c8 libre.
! Qxd5 | Cc3 ! et la dame perd un temps, le centre avec.
> d4 | Il prend sa part.
? Nf6/c6/Bd6 | Développe. | Le cavalier roi. | ...Fd6, ...O-O, ...c6, ...Te8 : le plan que tu connais.
@ Nf3 d5 c4 e6 b3 | Il prépare Fb2.
? d4/Nf6/c5 | Ferme-lui la diagonale. | Le pion avance. | Son fou b2 mordra du granit. ...c5 et ...Cc6 soutiendront ce pion.
> e3 | Il l'attaque.
? c5/Nc6 | Soutiens. | Le pion c. | S'il prend, tu reprends et tu gardes un bel avant-poste.

# vs-b3 | Contre 1.b3 | Le centre, avec un bon soutien.
> b3 | Il prépare Fb2 contre ton centre.
? e5/d5 | Occupe-le quand même. | Deux cases. | Bien sûr.
> Bb2 | Il attaque e5.
? Nc6/d6 | Défends. | Le cavalier dame. | Naturel.
> e3 | Fb5 arrive.
? Nf6/d5 | Développe. | Le cavalier roi. | Prépare ...d5.
> Bb5 | Il presse c6.
? Bd6/d6 | Défends e5. | Le fou, même si c'est laid. | Il repartira en e7 ou f8. e5 tient, c'est l'essentiel.

# vs-bird | Contre 1.f4 | Le gambit From, ou la solidité.
> f4 | Il affaiblit son roi au premier coup.
? e5/d5/Nf6 | Attaque tout de suite, ou reste solide. | Frappe f4. | Le gambit From !
> fxe5 | Il prend.
? d6 | Offre encore. | Un petit pion. | Tu veux des lignes vers son roi.
> exd6 | Il accepte.
? Bxd6 | Reprends. | Le fou f8. | Menace : ...Dh4+, g3 Fxg3+, et mat !
* r:d8h4 r:d6g3
> Nf3 | La bonne défense.
? g5/Nf6 | Attaque le gardien. | Le pion g avance de deux cases. | ...g4 chassera le cavalier, et ...Dh4+ reviendra.

# vs-grob | Contre 1.g4 | L'ouverture Grob et son piège.
> g4 | Bizarre, mais attention : il y a un piège.
? d5/e5 | Prends le centre et attaque g4. | Deux cases. | Ton fou c8 vise g4.
> Bg2 | Il laisse g4 !
? c6/e5/Bxg4 | Soutiens d5 d'abord. | Un petit pion. | Le bon ordre : b7 est protégé par avance.
> h3 | Il défend.
? e5 | Prends tout le centre. | Deux cases. | Tu es déjà mieux, au troisième coup.
q Quel est le piège après 2...Fxg4 ? | 3.c4 ! et après ...dxc4, Fxb7 attaque la tour a8. Le fou a quitté la garde de b7.
+ 3.c4 et le fou g2 vise b7
- 3.Dxg4 gagne le fou
- 3.f3 enferme la dame

# vs-b3-bird-autrement | 1.b3, 1.f4, 1.g4 : ses suites | Punir les coups pressés, sans se presser soi-même.
@ b3 e5 Bb2 Nc6 Nf3 | Il attaque e5... et reçoit la réponse.
? e4 | Avance. | Le pion e. | Son cavalier doit sauter, et ton pion lui prend f3 et d3.
> Nd4 | Il va au centre.
? Nxd4 | Échange. | Prends. | Son fou se retrouve seul en d4, chassable par ...c5 ou ...Cf6 et ...d5.
> Bxd4 | Il reprend.
? d5 | Installe ton centre. | Deux cases. | ...c5, ...Cf6, ...Fd6 : tu as l'espace et les temps.
@ b3 e5 Bb2 Nc6 g3 | Deux fous de côté, aucun pion au centre.
? d5/Nf6 | Sers-toi. | Deux cases. | Deux pions au centre et des développements simples : ...Cf6, ...Fe6, ...Dd7.
! e4 | c4 ! mine ton centre avant que tu l'aies soutenu.
@ b3 e5 e4 | Il change d'avis.
? Nf6/Bc5/Nc6 | Attaque e4. | Le cavalier roi. | b3 a été un temps perdu : c'est toi qui mènes.
> Bb2 | Il contre-attaque e5.
? Nxe4/Bc5/Nc6 | Prends. | Le cavalier. | S'il prend e5, tu as rendu un pion et gagné des temps : ...d5 consolide.
@ f4 e5 Nf3 | Il refuse ton gambit From à sa façon. C'est une erreur.
? e4 | Avance. | Le pion e. | Son cavalier n'a plus de bonne case, et f4 a affaibli son roi.
! exf4 | d4 ! et il a exactement le centre qu'il voulait.
> Ng5 | Il s'aventure.
? d5 | Tiens e4. | Deux cases. | Le cavalier g5 est attaqué par ta dame et sera chassé par ...h6.
@ f4 e5 d3 | Prudent.
? Nc6/exf4 | Développe. | Le cavalier dame. | f4 et d3 : ses fous et son roi sont gênés. ...Fc5 deviendra pénible pour lui.
@ g4 d5 g5 | Il avance encore son pion.
? e5/Nc6/h6 | Prends tout le centre. | Deux cases. | Deux coups de pion g contre un centre entier : tu es déjà nettement mieux.
> h4 | Et encore un !
? Nc6/Be6/h6 | Développe. | Le cavalier dame. | Trois coups de pion, aucune pièce. ...Fe6, ...Dd7, ...O-O-O, et ouvre.
@ g4 d5 h3 | Il protège g4.
? e5/h5 | Le centre. | Deux cases. | Il a un roi sans abri des deux côtés. Développe-toi, et ouvre quand tu es prêt.
> Bg2 | Il vise d5.
? Nc6/c6/Be6 | Soutiens. | Le cavalier dame. | Ta dame garde d5 : son fou regarde un mur. ...Fe6 et ...Dd7 suivent.
! e4 | d3 ! rouvre la diagonale de son fou : tu lui rends ce que g4 avait gâché.
q Contre une ouverture bizarre, quelle est la punition ? | Le centre, le développement, le roque. L'attaque vient toute seule après : un coup bizarre ne perd pas, il prend du retard.
+ Prendre le centre et se développer
- L'attaquer tout de suite avec la dame
- Jouer bizarre aussi
`,
);

export const BLACK_D4 = { kid, nimzo, queensIndian, gruenfeld, slav, semiSlav, qgd, qga, benoni, dutch, vsSystems, vsFlank };
