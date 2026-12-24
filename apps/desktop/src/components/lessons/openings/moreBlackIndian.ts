/** More Indian defences for Black against 1.d4: Old Indian, Benonis, Benko. Format: see build.ts. */
import { opening } from "./build";

const oldIndian = opening(
  {
    id: "old-indian",
    title: "La vieille indienne et la Benoni tchèque",
    description: "...d6 et ...e5 avec le fou en e7, la finale sans dames, la Janowski, et le mur tchèque ...c5 et ...e5.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7 Be2 O-O O-O c6",
  },
  `
# old-indian-idea | L'idée : tenir e5 sans affaiblir le roi | ...d6, ...e5, ...Cbd7, ...Fe7, ...c6.
> d4 | Avant l'est-indienne, il y avait elle. Moins de fougue, plus de fond.
? Nf6 | Contrôle e4. | Le cavalier roi. | Comme dans toutes les indiennes.
> c4 | Il prend de l'espace.
? d6 | Prépare ...e5. | Un petit pion. | Tu joueras au centre, sans pousser le pion g.
> Nc3 | Il vise e4 et d5.
? e5 | Frappe d4. | Le pion e, deux cases. | S'il échange, les dames partent et ton roi n'a rien à craindre.
> Nf3 | Il soutient d4.
? Nbd7/exd4 | Soutiens e5. | Le cavalier dame, par d7. | En d7, il laisse passer le pion c : ...c6 sera ton coup de base.
> e4 | Le grand centre.
? Be7/g6/c6 | Range ton fou. | Une case. | Pas de trou en g6 ni h6 : personne ne viendra chercher ton roi avec Dd2 et Fh6.
> Be2 O-O O-O | Chacun a roqué.
? c6/a5/Re8/a6 | Contrôle d5. | Un petit pion. | Ta dame a c7, ton pion b peut suivre, et Cd5 est interdit.
q Quelle est la différence avec l'est-indienne ? | Le fou en e7 est plus modeste qu'en g7. En échange, aucune faiblesse près du roi : on vise l'aile dame et le centre, pas le mat.
+ Moins d'attaque, mais un roi sans faiblesse
- On ne joue jamais ...e5
- On roque toujours du côté dame

# old-indian-queenside | Le plan : ...a6, ...b5 et la tension | Ne pas céder au centre, jouer à l'aile.
@ d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7 Be2 O-O O-O c6 Re1 | Il défend e4 et attend. Le centre est tendu : celui qui le lâche aide l'autre.
? a6/a5/Re8 | Prépare ...b5. | Un petit pion au bord. | L'idée : attaquer c4, le gardien de d5.
> Bf1 | Il dégage la colonne e.
? b5/Qc7/Re8 | Pousse. | Le pion b, deux cases. | Tu gagnes de l'espace, et ton fou c8 aura b7.
> a3 | Il empêche ...b4.
? Bb7/Re8/Qc7/exd4 | Complète. | Le fou c8. | ...Dc7, ...Tfe8, ...Ff8 : ton armée est compacte.
> d5 | Il se décide et ferme.
? bxc4 | Ouvre la colonne b avant de répondre. | Le pion b5 prend. | L'aile dame s'ouvre : exactement ton terrain. Et d5 perd son soutien.
> dxc6 | Il échange aussi.
? Bxc6 | Reprends en visant e4. | Le fou b7. | Ton fou regarde e4, ton cavalier d7 regarde c5.
> Bxc4 | Il récupère son pion.
? a5/Nb6/Qc7 | Fixe son aile dame. | Le pion a. | b4 ne sera plus facile. Plan : ...Cb6, ...Tb8 et la pression sur b2 et e4.
* g:d7b6 g:a8b8
q Quand faut-il échanger soi-même par ...exd4 ? | L'échange donne la case d4 à son cavalier. Il faut une compensation immédiate : ...Te8 et ...Ce5 ou ...Cc5 contre e4 et c4.
+ Quand tes pièces attaquent tout de suite e4
- Le plus tôt possible, toujours
- Jamais, c'est interdit dans cette ouverture

# old-indian-d5 | S'il ferme par d5 | ...a5, ...Ca6-c5, puis le bon échange de fous.
@ d4 Nf6 c4 d6 Nc3 e5 d5 | Il ferme déjà. Un joueur sur trois le fait.
? a5/Be7/g6/Nbd7 | Réserve c5 à ton cavalier. | Le pion a, deux cases. | Sans ...a5, il jouerait b4 et ton cavalier n'aurait pas de case.
> e4 | Il complète sa chaîne.
? Na6/Be7/Nbd7 | En route pour c5. | Le cavalier dame, par le bord. | De c5, il attaquera e4 et contrôlera b3 et d3.
> Be2 | Il se développe.
? Be7/Nc5/g6 | Termine ton développement. | Une case. | Et le roque suit.
> Nf3 | Il attaque e5.
? O-O/Nc5 | Roque. | Petit roque. | e5 est gardé par d6 : tout va bien.
> O-O | Il roque.
? Nc5/Bd7/Nd7 | Installe-toi. | La case promise. | e4 est attaqué. Il doit défendre, tu choisis la suite.
> Qc2 | Il défend e4.
? Bg4/Bd7/h6/Ne8/b6 | Vise l'échange de ton fou. | Il cloue presque ce cavalier. | Le fou c8 s'échange volontiers. Ensuite ...Cfd7, ...Fg5 et ...f5 : tu joues à droite.
q Quel fou noir est le mauvais dans cette structure ? | Tes pions d6 et e5 sont sur cases noires : ton fou e7 est enfermé derrière. ...Fg5 pour l'échanger est toujours une bonne nouvelle.
+ Le fou e7, qu'on échange par ...Fg5 ou ...Fd8-b6
- Le fou c8, qui ne sort jamais
- Aucun, les deux sont excellents

# old-indian-endgame | La finale sans dames | 4.dxe5 : le choix de deux joueurs sur trois.
@ d4 Nf6 c4 d6 Nc3 e5 dxe5 | Ils croient t'embêter en te privant du roque. Au contraire.
? dxe5 | Reprends. | Le pion d6. | La colonne d est ouverte.
> Qxd8+ | Il échange.
? Kxd8 | Reprends. | Le roi. | Il ira en c7, et il y sera très bien. Le moteur donne même une nuance pour toi.
> Bg5 | La suite la plus jouée.
? Be6/Nbd7/c6 | Attaque c4. | Le fou c8. | Son pion c4 a laissé d4 et d3 sans défense de pion : voilà sa faiblesse.
> O-O-O+ | Il donne échec.
? Nbd7/Kc8 | Pare en développant. | Le cavalier dame. | Tu n'as rien perdu : ton roi va marcher vers c8 ou c7.
> e3 | Il soutient d4.
? c6/Kc8/h6 | Fais la maison du roi. | Un petit pion. | c6 enlève d5 et b5 à ses cavaliers. Plan : ...Rc7, ...Fb4 ou ...Fc5, ...a5.
> Nf3 | Il attaque e5.
? Ke8/Kc7/h6/Kc8 | Quitte la colonne d. | Une case. | Plus rien n'est cloué. Sur Fxf6, ...gxf6 garde e5 et donne les deux fous.
q Qui a la meilleure structure ? | Son pion c4 ne peut plus garder d4. Un cavalier noir en d4 ou c5 y sera chez lui, alors que ...c6 te garde d5.
+ Les noirs : la case d4 est faible, la case d5 non
- Les blancs, parce que le roi noir a bougé
- C'est symétrique, donc personne

# old-indian-janowski | La Janowski : 3...Ff5 | Sortir le fou avant de fermer la porte.
@ d4 Nf6 c4 d6 Nc3 Bf5 | Une autre idée : empêcher e4 un moment et sortir ce fou difficile.
> f3 | Il veut e4 à tout prix.
? e5/Bd7/h6 | Contre-attaque avant e4. | Le pion e, deux cases. | f3 affaiblit d4 et e3, et prend f3 à son cavalier.
> e4 | Il attaque ton fou.
? exd4 | Échange au centre d'abord. | Le pion e5. | Ton fou n'est pas encore perdu : sa dame doit d'abord reprendre.
> Qxd4 | Il reprend.
? Nc6 | Gagne un temps. | Le cavalier chasse la dame. | Deux coups actifs de suite, puis le fou recule.
> Qd2 | Elle recule.
? Be6/Bd7 | Range ton fou. | Devant ton roi. | ...g6 ou ...Fe7, ...O-O, ...a5 et ...Cd7-c5 : ses cases noires sont fragiles.
@ d4 Nf6 c4 d6 Nc3 Bf5 Nf3 | Le coup le plus joué : il se développe sans se presser.
? h6/g6/c6/a5 | Garde une case pour ton fou. | Un petit pion au bord. | Ch4 ne gagnera plus la paire de fous.
> g3 | Il prépare Fg2 pour forcer e4.
? c6/e6/Nbd7/Qc8/g6 | Contrôle d5 et b7. | Un petit pion. | Le dispositif tchèque : ...c6, ...d6 et le fou devant la chaîne. Ensuite ...Cbd7 et ...e5.

# old-indian-czech | La Benoni tchèque : ...c5 et ...e5 | Un mur complet, contre qui n'aime pas attendre.
@ d4 Nf6 c4 c5 d5 | Une cousine encore plus fermée.
? e5/e6/b5 | Bloque tout. | Le pion e, deux cases. | La Benoni tchèque. Peu d'espace, mais il doit trouver comment entrer.
> Nc3 | Il se développe.
? d6 | Consolide. | Un petit pion. | Une chaîne c5-d6-e5 que rien n'attaque.
> e4 | Le centre est fermé.
? Be7/g6/a6/Nbd7 | Développe. | Une case. | De là, il pense déjà à ...Fg5.
> Bd3 | Il se développe.
? O-O/Na6/a6 | Roque. | Petit roque. | Ton roi est derrière un mur.
> Nge2 | Il garde f4 en réserve.
? Ne8/Nh5/Nbd7/a6 | Libère g5 à ton fou. | Le cavalier recule. | Il ira aussi en g7 pour soutenir ...f5. Et ...Fg5 échange ton mauvais fou.
> O-O | Il roque.
? Bg5/a6/g6/Nd7 | Propose l'échange. | Le fou e7. | Le seul mauvais fou s'en va. Reste ...g6, ...Cg7 et ...f5.
* g:g7g6 g:e8g7 g:f7f5
q Que faut-il accepter avec la Benoni tchèque ? | Le moteur compte un bon pion pour les blancs. En pratique, il faut un plan patient pour percer ce mur, et beaucoup n'en ont pas.
+ Peu d'espace contre une position difficile à ouvrir
- Un pion de moins dès le début
- Un roi qui reste au centre

# old-indian-autrement | S'il joue autre chose au coup 3 ou 4 | 3.Cf3, 3.e3, 4.e4, et dxe6 en passant.
@ d4 Nf6 c4 d6 Nf3 | Il empêche ...e5 pour l'instant.
? Nbd7/g6/c6/Bg4/Bf5 | Prépare-le par le cavalier. | Le cavalier dame. | ...e5 arrive au prochain coup de toute façon.
> Nc3 | Il se développe.
? e5/c6/g6 | Joue-le. | Deux cases. | Te voilà dans la position de la première leçon.
> dxe5 | Beaucoup échangent.
? dxe5 | Reprends avec le pion. | Le pion d6. | Ton cavalier d7 protège e5, et les dames restent si tu le veux.
> e4 | Il s'installe, mais laisse encore d4.
? Bb4/c6/Bc5/a5 | Développe avec une pointe. | Le fou f8, loin. | Il attaque e4 en clouant son défenseur.
@ d4 Nf6 c4 d6 Nc3 e5 e4 | Il laisse d4 à la dame.
? exd4 | Attire-la au centre. | Prends. | Elle va perdre un temps.
> Qxd4 | Il reprend.
? Nc6 | Chasse-la. | Le cavalier dame. | Développement gratuit.
> Qd1 | Elle rentre à la maison.
? g6/Be6/Be7 | Ici, change de plan. | Un petit pion. | Sans pion d4, la grande diagonale est ouverte : ce fou sera superbe en g7.
@ d4 Nf6 c4 c5 d5 e5 dxe6 | Contre la Benoni tchèque, un joueur sur trois prend en passant.
? fxe6 | Reprends vers le centre. | Le pion f. | Tu prépares ...d5 : trois pions ensemble.
> Nc3 | Il laisse faire.
? d5 | Occupe tout. | Deux cases. | Un centre magnifique. La question du bon et du mauvais espace vient de se retourner.

# old-indian-fianchetto | S'il joue g3 tranquillement | Le même mur, et une cible : c4.
@ d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 g3 | La version la plus positionnelle.
? g6/Be7/c6/exd4 | Tu peux passer à l'est-indienne. | Un petit pion. | Ce fou en g7 s'opposera au sien. ...Fe7 reste solide aussi.
> Bg2 | Voilà son fou.
? Bg7 | Installe le tien. | La grande diagonale. | L'ordre de coups a évité la Sämisch et les quatre pions.
> O-O O-O e4 | Il a son centre.
? c6/a6/Re8/exd4 | Contrôle d5. | Un petit pion. | ...Da5 ou ...Db6 viseront ensuite l'aile dame.
> h3 | Il prend g4 à tes pièces.
? Qb6/Re8/a6/Qa5/exd4 | Presse d4 et b2. | La dame. | Son fou est en g2 : c4 n'est gardé par personne. ...exd4 puis ...Ce5 ou ...Cc5 attaquera.
q Quel est le point faible du fianchetto blanc ? | Le fou parti en g2, plus rien ne garde c4. ...a6, ...Tb8 et ...b5, ou ...Ce5 après l'échange, visent ce pion.
+ Le pion c4, que le fou ne garde plus
- Le pion h2
- La case a1
`,
);

const modernBenoni = opening(
  {
    id: "modern-benoni",
    title: "La Benoni moderne en profondeur",
    description: "Les plans et les ruptures, ligne par ligne : classique, système h3 et Fd3, quatre pions, Ff4, fianchetto.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6",
  },
  `
# modern-benoni-idea | Lire la structure | Sa majorité est au centre, la tienne à l'aile dame.
> d4 Nf6 c4 | Une ouverture au goût fort. On ne la boit pas distraitement.
? c5 | Attaque d4. | Le pion c, deux cases. | S'il avance, sa chaîne s'étire.
> d5 | Il avance.
? e6 | Mine-la. | Un petit pion. | On ouvre la colonne e pour la tour f8.
> Nc3 exd5 cxd5 | Maintenant, compte les pions de chaque côté.
? d6 | Bloque d5. | Un petit pion. | Trois pions contre deux à l'aile dame pour toi. Lui en a un de plus au centre.
> e4 | Il veut e5.
? g6 | Contrôle e5 de loin. | Un petit pion. | Le fou en g7, la tour en e8 : e5 sera surveillé trois fois.
q Quelle poussée blanche décide de la partie ? | S'il réussit e5 dans de bonnes conditions, ta position s'effondre. Tout le reste, ...Te8, ...Cbd7, ...Fg7, sert à l'empêcher.
+ e5
- a4
- h3
q Et la tienne ? | ...b5 met tes trois pions en marche. Le pion passé naîtra en c4 ou b4, et ton fou g7 le soutient de loin.
+ ...b5, préparée par ...a6 et ...Tb8
- ...f5 dès que possible
- ...d5 en sacrifice

# modern-benoni-classical | La classique : 7.Fe2 et 9...Fg4 | Échanger ce fou pour respirer.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 | Le développement naturel. Il lui manque un détail : h3.
? O-O/Bg4/a6 | Roque. | Petit roque. | Bien.
> O-O | Lui aussi.
? Bg4/Re8/a6 | Profite de l'absence de h3. | Le fou c8. | Tu manques d'espace : échange une pièce. Et ce cavalier est le gardien de e5.
> Bf4 | Il vise d6.
? Bxf3 | Échange. | Prends. | Le cavalier qui poussait e5 n'existe plus.
> Bxf3 | Il reprend.
? Qe7/a6/Ne8/Qb6 | Garde d6 et la colonne e. | La dame, une case. | Puis ...Cbd7, ...a6 et ...Tab8. Ton dernier fou est le meilleur du plateau.
> Re1 | Il soutient e4.
? Nbd7 | Contrôle e5. | Le cavalier dame. | Trois pièces sur e5. Ensuite ...Ce8 et ...c4 ouvriront ta diagonale.

# modern-benoni-nd2 | La classique : le cavalier va en c4 | Cd2-c4 vise d6 : comment le recevoir.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Nd2 | Le plan le plus logique : ce cavalier rêve de c4 pour attaquer d6.
? O-O/Na6/Nbd7 | Roque. | Petit roque. | Il a déplacé deux fois la même pièce. Tu as le temps.
> Be2 | Il prépare le roque.
? Re8/a6/Na6/Nbd7 | Pose ta tour. | La colonne ouverte. | e4 est visé, son pion f va devoir rester à la maison.
> O-O | Il roque.
? a6/Na6/Nbd7 | Prépare ...b5. | Un petit pion. | ...b5 enlèvera c4 à son cavalier pour de bon.
> a4 | Il l'empêche.
? Nbd7/b6 | Développe. | Le cavalier dame. | De d7, il ira en e5, où il garde c4 et vise d3.
> f3 | Il défend e4 pour libérer son cavalier.
? Ne5/Qc7/Rb8 | Prends la bonne case. | Au centre. | Si f4, ton cavalier recule, mais e4 redevient faible.
* g:e5c4 g:a8b8 g:b7b5
q Que faire si le cavalier blanc arrive en c4 ? | Il est sa meilleure pièce : elle attaque d6 et bloque ton aile dame. On l'échange, ou on la chasse par ...b5.
+ L'échanger par ...Ce5 ou ...Cb6, ou le chasser par ...b5
- L'ignorer et attaquer à l'aile roi
- Rendre le pion d6

# modern-benoni-h3 | Le système h3 et Fd3 | La ligne à la mode, et la réponse ...b5 !
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 h3 | Il interdit ...Fg4. Le système le plus gênant de tous.
? O-O | Roque. | Petit roque. | Tu auras besoin de la tour f8 tout de suite.
> Bd3 | Un développement idéal... mais son roi est encore au centre.
? b5 | Frappe avant qu'il roque ! | Le pion b, deux cases. | Sacrifice temporaire : la clé de cette variante.
> Bxb5 | Il prend avec le fou. Qui garde e4, à présent ?
? Nxe4 | Reprends ton pion. | Le cavalier roi. | S'il reprend, une fourchette de dame arrive.
> Nxe4 | Il reprend.
? Qa5+ | Double attaque. | La dame, avec échec. | Le fou b5 est touché en même temps que le roi.
> Nfd2 | La meilleure parade.
? Qxb5 | Récupère la pièce. | Prends le fou. | Tu as retrouvé tout ton matériel.
> Nxd6 | Il prend un pion et attaque ta dame.
? Qa6 | Attaque ce cavalier et empêche le roque. | Une case. | Plus de petit roque : ta dame tient f1. Tu as du jeu pour ton pion.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 h3 O-O Bd3 b5 Nxb5 | L'autre prise.
? Re8 | Attaque e4. | La tour. | Le pion e4 est cloué au roi, et ...Cxe4 menace.
> O-O | Il se met à l'abri.
? Nxe4 | Reprends. | Le cavalier. | Son pion e4 contre ton pion b5 : le compte y est.
> Re1 | Il attaque ton cavalier cloué.
? a6 | Chasse son cavalier. | Un petit pion. | S'il prend en e4, tu prends en b5. Tes colonnes a, b et e sont toutes ouvertes.

# modern-benoni-four-pawns | S'il lance f4 | Sans l'échec en b5, frapper vite ; avec, tenir.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 | Il a oublié Fb5+ : la plupart des amateurs jouent ainsi.
? O-O | Roque. | Petit roque. | Son centre est large, mais pas soutenu.
> Be2 | Il prépare le roque.
? b5/Re8/Bg4 | Ouvre un second front. | Le pion b, deux cases. | S'il prend, e4 tombe. Un coup à sentir, pas à calculer jusqu'au bout.
> e5 | Il fonce.
? dxe5 | Prends. | Le pion d6. | Son centre se transforme en cibles.
> fxe5 | Il reprend.
? Ng4 | Attaque e5. | Le cavalier attaqué avance. | Il vise e3, f2 et e5. Ton fou g7 se réveille.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nfd7 a4 | La vraie attaque, la plus sévère. Tu as déjà mis le cavalier en d7.
? O-O/Na6/Qh4+ | Roque. | Petit roque. | Maintenant, cherche une case pour l'autre cavalier.
> Nf3 | Il se développe.
? Na6 | Par le bord. | Le cavalier dame. | De b4, il soutiendra ...d5 un jour et gênera Fd3.
> O-O | Il roque.
? Nb4 | Installe-le. | Une case protégée par ton pion. | Plan : ...a6 pour chasser le fou, puis ...f5 ou ...Cf6 et ...Te8. Difficile, mais tenable.

# modern-benoni-f3 | S'il bâtit avec f3 ou Ff4 | Fe3 et Dd2 lents, Ff4 qui vise d6.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f3 Bg7 Be3 | La formation Sämisch : solide et lente.
? O-O/a6 | Roque. | Petit roque. | Il a pris f3 à son cavalier.
> Qd2 | Il veut Fh6.
? Re8/a6/h5 | Rends e4 délicat. | La tour. | Après Fh6, tu pourras garder ton fou par ...Fh8.
> a4 | Il gêne ...b5.
? a6/Na6/h5 | Prépare-le quand même. | Un petit pion. | Avec ...Cbd7, ...Tb8 et ...Ce5, il finira par arriver.
> Nge2 | Il se développe comme il peut.
? Nbd7/h5 | Vers e5. | Le cavalier dame. | En e5, aucun cavalier ne vient l'échanger : c'est le prix de f3.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Bf4 | Il vise d6 tout de suite et prépare Da4+.
? a6/Bg7 | Menace ...b5. | Un petit pion. | Et ta dame garde d6 : pas de panique.
> a4 | Il l'empêche.
? Bg7/Qe7 | Développe. | La grande diagonale. | Bien.
> Nf3 | Il se développe.
? Bg4/O-O | Échange le gardien de e5. | Le fou c8. | Toujours la même idée quand h3 manque.
> Be2 | Il se décloue.
? Bxf3/O-O | Échange. | Prends. | Il lui faut deux fois plus de coups pour jouer e5.
> Bxf3 | Il reprend.
? O-O/Qe7 | Roque. | Petit roque. | Puis ...De7, ...Cbd7, ...Tfe8 et ...c4. Position confortable.

# modern-benoni-quiet | S'il choisit la finesse : g3 ou Fg5 | Le fianchetto et le clouage.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 | Sans e4, tu peux jouer plus librement au centre.
? Bg7 | Développe. | La grande diagonale. | Bien.
> Bg2 | Son fou défend d5.
? O-O/a6 | Roque. | Petit roque. | Bien.
> O-O | Il roque.
? a6/Re8/Nbd7/Na6 | Prépare ...b5. | Un petit pion. | Le plan ne change pas.
> a4 | Il freine.
? Nbd7/Re8 | Développe. | Le cavalier dame. | ...Tb8, ...Te8, ...Ce5 : l'échange d'une paire de cavaliers te soulage.
> Nd2 | Vers c4.
? Re8/Rb8 | Occupe la colonne e. | La tour. | Si Cc4, tu joues ...Ce5 et ce cavalier doit choisir.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 Bg5 | Un clouage vite oublié.
? h6/a6/Bg7 | Demande-lui. | Un petit pion. | En Benoni, échanger ce fou contre ton cavalier est toujours à ton goût.
> Bh4 | Il garde.
? g5/Bg7 | Chasse encore. | Le pion g. | Tu l'obliges à finir sa course.
> Bg3 | Il recule.
? Nh5 | Prends la paire de fous. | Le cavalier au bord. | ...Cxg3 et ton fou g7 n'a plus d'adversaire sur les cases noires.

# modern-benoni-autrement | S'il évite tout au coup 3 ou 4 | 3.e3, 3.Cf3, 3.dxc5, 4.dxe6.
@ d4 Nf6 c4 c5 e3 | Il refuse d'avancer.
? cxd4/e6/g6/d5 | Clarifie. | Prends. | Il devra jouer avec un pion isolé, ou céder le centre.
> exd4 | Il reprend.
? d5 | Occupe le centre. | Deux cases. | Une structure d'attaque Panov, avec un jeu facile.
@ d4 Nf6 c4 c5 Nf3 | Encore un refus poli.
? cxd4 | Échange. | Prends. | Tu as échangé un pion d'aile contre un pion du centre.
> Nxd4 | Il reprend.
? e6/e5/a6 | Prépare ...d5. | Un petit pion. | ...Fb4 cloue aussi. Position d'une anglaise tranquille.
> Nc3 | Il se développe.
? d5/Bb4 | Égalise au centre. | Deux cases. | Ou ...Fb4 : dans les deux cas, tu n'as plus de problème.
@ d4 Nf6 c4 c5 dxc5 | Il prend. Merci.
? e6/Na6/e5 | Récupère en développant. | Un petit pion. | Ton fou f8 va reprendre d'un seul coup.
> Nc3 | Il se développe.
? Bxc5 | Reprends. | Le fou. | Il a rendu son pion d : le centre t'appartient à moitié.
@ d4 Nf6 c4 c5 d5 e6 dxe6 | Presque un joueur sur cinq échange ici.
? fxe6 | Vers le centre. | Le pion f7. | Et ...d5 au prochain coup.
> Nc3 | Il laisse passer.
? d5 | Occupe. | Deux cases. | Un beau centre et la colonne f pour ta tour. La Benoni sans les soucis.

# modern-benoni-autrement-2 | S'il reprend en d5 autrement | 5.Cxd5, et les débutants pressés de pousser e5.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 Nxd5 | Il échange un cavalier. La tension s'évapore.
? Nxd5 | Prends. | Le cavalier. | Moins de pièces quand on a moins d'espace : parfait.
> cxd5 | Il reprend.
? d6 | Bloque. | Un petit pion. | Son pion d5 est seul.
> e4 | Il le soutient.
? Be7/g6/Nd7/Qe7 | Développe. | Une case suffit. | Roque, puis ...f5 ou ...b5 : tu as deux ruptures, il n'en a plus.
@ d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Bd3 | Un développement sans h3 ni Cf3. Le plus joué par les amateurs.
? Bg7 | Développe. | La grande diagonale. | Bien.
> Nge2 | Ce cavalier ne poussera jamais e5.
? O-O/a6/Nbd7 | Roque. | Petit roque. | Ton cavalier dame aura e5 sans contestation.
> O-O | Il roque.
? a6/Nbd7/Re8/Na6 | Prépare ...b5. | Un petit pion. | Position de rêve : ...Cbd7-e5 attaque le fou d3.
> a4 | Il freine.
? Nbd7 | Vers e5. | Le cavalier dame. | ...Ce5, ...Tb8, ...Fd7 puis ...b5. Il n'a pas de plan rapide.
`,
);

export const MORE_BLACK_INDIAN = [oldIndian, modernBenoni];
