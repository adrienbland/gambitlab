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

# kid-saemisch | Contre la Sämisch | 5.f3 : le mur et le grand roque.
@ d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 | Il protège e4 et prépare Fe3, Dd2, O-O-O.
? O-O/c5/e5 | Roque sans crainte. | Petit roque. | Ton contre-jeu sera rapide.
> Be3 | Il prend d4 en charge.
? c5/e5/Nc6/a6 | Frappe d4. | Le pion c avance de deux cases. | Un gambit très connu.
> dxc5 | Il accepte.
? dxc5 | Reprends. | Le pion d6. | Les dames vont s'échanger, et ton fou g7 devient un monstre.
> Qxd8 Rxd8 Bxc5 | Il a un pion de plus.
? Nc6 | Développe avec menace. | Le cavalier dame. | ...Cd7 et ...Cd4 suivront. Son roi est au centre : tu as plus que ton pion.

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

# nimzo-qc2 | Contre 4.Dc2 | Il refuse les pions doublés.
@ d4 Nf6 c4 e6 Nc3 Bb4 Qc2 | La dame reprendra en c3. Mais elle perd du temps.
? O-O/d5/c5 | Développe vite. | Petit roque. | Punis la perte de temps par la vitesse.
> a3 | Il demande.
? Bxc3+ | Échange. | Prends. | Il a la paire de fous, tu as l'avance.
> Qxc3 | Il reprend.
? b6/d5/d6 | Vise e4. | Ton fou c8 ira en b7. | ...Fb7 et ...Ce4 : tes cavaliers sont plus rapides que ses fous.
> Bg5 | Il cloue.
? Bb7 | Développe. | La grande diagonale. | Puis ...d6, ...Cbd7 et ...c5.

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

# slav-exchange | La variante d'échange | 3.cxd5 : le calme plat ?
@ d4 d5 c4 c6 cxd5 | Il simplifie.
? cxd5 | Reprends. | Le pion c6. | La symétrie est parfaite.
> Nc3 | Il se développe.
? Nf6/Nc6 | Développe. | Un cavalier. | Pareil.
> Bf4 | Son fou sort.
? Nc6 | Développe encore. | L'autre cavalier. | Pas de hâte.
> e3 | Il se construit.
? Bf5/a6/e6/Bg4 | Sors ton fou, toi aussi. | La même diagonale que lui. | L'égalité est là.
> Nf3 e6 | Structures jumelles : la partie se gagne avec des idées, comme ...Ch5 pour échanger son fou.

# slav-quiet | Contre 4.e3 | Le jeu tranquille.
@ d4 d5 c4 c6 Nf3 Nf6 e3 | Il garde c4 et enferme son fou c1.
? Bf5/Bg4/a6/e6 | Profites-en. | Ton fou sort librement. | b7 est faible, mais tu tiens.
> Nc3 | Il prépare Db3.
? e6 | Consolide. | Un petit pion. | Voilà.
> Nh4 | Il chasse ton fou.
? Bg6/Be4/Bg4 | Garde-le. | Une case derrière. | S'il prend, hxg6 ouvre ta colonne h.
> Nxg6 | Il échange.
? hxg6 | Reprends vers le centre. | Le pion h. | Ta tour h8 est déjà active. Position très solide.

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
`,
);

export const BLACK_D4 = { kid, nimzo, queensIndian, gruenfeld, slav, semiSlav, qgd, qga, benoni, dutch, vsSystems, vsFlank };
