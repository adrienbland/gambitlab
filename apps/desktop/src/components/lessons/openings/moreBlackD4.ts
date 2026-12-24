/** More defences for Black against the queen's gambit. Format: see build.ts. */
import { opening } from "./build";

const tarrasch = opening(
  {
    id: "tarrasch",
    title: "La défense Tarrasch",
    description: "3...c5 : accepter un pion isolé pour des pièces libres. La ligne principale, les plans, et la semi-Tarrasch.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 e6 Nc3 c5",
  },
  `
# tarrasch-idea | L'idée : l'activité avant la structure | Un pion isolé, et toutes les pièces sur de bonnes cases.
> d4 d5 c4 | Le docteur Tarrasch pensait que cette défense était la seule correcte. Il exagérait, mais pas tant que ça.
? e6 | Soutiens d5. | Un petit pion. | Comme dans le gambit dame refusé.
> Nc3 | Il attaque d5.
? c5 | Frappe d4 à ton tour. | Le pion c, deux cases. | Tu demandes ta part du centre tout de suite.
> cxd5 | Il accepte le débat.
? exd5 | Reprends. | Le pion e6. | Ton fou c8 est libre : voilà ce qui manque à tant de gambits dame.
> Nf3 | Il se développe.
? Nc6/Nf6 | Attaque d4. | Le cavalier dame. | Bien.
> g3 | La meilleure méthode : le fou en g2 vise d5.
? Nf6 | Défends d5 en te développant. | Le cavalier roi. | Bientôt, d5 sera isolé. Il sera faible en finale, et fort maintenant.
q Que donne un pion isolé en d5 à celui qui le possède ? | Il prend e4 et c4 à l'adversaire et te laisse deux colonnes ouvertes. En échange, il faut le défendre avec des pièces.
+ Les cases e4 et c4, et des lignes ouvertes
- Un pion passé gagnant
- Une finale facile

# tarrasch-main | La ligne principale : 9.Fg5 | ...cxd4, ...h6, ...Te8 : le pion isolé bien entouré.
@ d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 | Il a trouvé la meilleure formation contre toi.
? Be7/cxd4 | Développe. | Une case. | Le roque d'abord.
> O-O O-O Bg5 | Il attaque le défenseur de d5.
? cxd4/c4/Be6 | Clarifie le centre. | Prends. | Ton pion d5 devient isolé, mais ton jeu est libre.
> Nxd4 | Il bloque la case devant ton pion.
? h6 | Demande au fou. | Un petit pion. | Et ton roi gagne une case de sortie.
> Be3 | Il renforce d4.
? Re8/Bg4/Be6 | Prends la colonne ouverte. | La tour. | e3 et e2 sont sous ton regard.
> Rc1 | Il prend la sienne.
? Bf8/Bg4/Be6 | Dégage la tour. | Le fou rentre. | Un fou en f8 garde tout et ne gêne personne. Plan : ...Ca5-c4 ou ...Fg4 et ...Dd7.
* g:e8e3 g:c6a5 g:a5c4
q Que ne faut-il surtout pas faire avec ce pion isolé ? | Chaque échange rapproche de la finale, où d5 est une simple faiblesse. Garde tes cavaliers et cherche ...d4 au bon moment.
+ Échanger toutes les pièces légères
- Mettre une tour en e8
- Jouer ...Fg4

# tarrasch-dxc5 | 9.dxc5 : le pion avance ! | ...Fxc5 puis ...d4 et l'espace est à toi.
@ d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O dxc5 | Il isole ton pion immédiatement.
? Bxc5 | Reprends. | Le fou. | Un coup de fou perdu, mais une belle diagonale vers f2.
> Bg5 | Il cloue.
? d4 | Avance ! | Le pion isolé. | C'est toute la Tarrasch : un pion qui marche n'est plus une faiblesse.
> Bxf6 | Il abandonne sa paire de fous.
? Qxf6 | Reprends. | La dame, active. | Et son cavalier c3 est attaqué.
> Ne4 | Il attaque dame et fou.
? Qe7 | Garde le fou. | La dame recule d'une case. | S'il prend c5, tu reprends. Ton pion d4 le prive de place.
> Nxc5 | Il prend.
? Qxc5 | Reprends. | La dame. | Presque égal. Plan : ...Fg4, ...Tfe8 contre e2, son pion arriéré.

# tarrasch-iqp | Jouer avec le pion isolé | S'il joue e3 : ...Fd6, ...O-O, ...Fg4, ...Ce4.
@ d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 e3 | Le choix de quatre amateurs sur dix. Son fou c1 vient de s'enfermer.
? Nf6 | Développe. | Le cavalier roi. | Bien.
> Bb5 | Il cloue ton cavalier.
? cxd4/a6/Bd6 | Règle la question de d4. | Prends. | S'il reprend du pion, la position est symétrique et saine.
> exd4 | Symétrie parfaite.
? Bd6 | Vise h2. | Le fou, deux cases. | Actif, et sans gêner la colonne e.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | Bien.
> Bg5 | Il cloue l'autre.
? Bg4/h6/Be6 | Fais pareil. | Le fou c8. | Tu n'as rien à craindre d'une position en miroir : ton jeu est aussi facile que le sien.
q Avec un pion isolé en d5, où va ton cavalier roi ? | Le pion d5 garde e4 : c'est l'avant-poste naturel. De là, il attaque c3, f2 et g5.
+ En e4, soutenu par le pion d5
- En h5
- Il reste en f6 toute la partie

# tarrasch-symmetry | S'il soutient par 4.e3 | La réponse la plus courante : garder la tension.
@ d4 d5 c4 e6 Nc3 c5 e3 | Personne ne prend. Les deux centres se regardent.
? Nf6/Nc6 | Développe. | Le cavalier roi. | Celui qui échange le premier en c5 ou d4 aide un peu l'autre.
> Nf3 | Il fait pareil.
? Nc6/a6/dxc4 | Développe l'autre. | Le cavalier dame. | Bien.
> Bd3 | Il sort son fou : le moment que tu attendais.
? dxc4 | Prends maintenant. | Le pion d5. | Son fou joue deux fois : tu gagnes un temps.
> Bxc4 | Il reprend.
? a6/cxd4/Be7 | Prépare ...b5. | Un petit pion. | ...b5 et ...Fb7 : ton fou a trouvé sa diagonale.
> O-O | Il roque.
? b5/Be7/Qc7 | Chasse le fou. | Le pion b, deux cases. | Encore un temps. Ensuite ...Fb7, ...Fe7, ...O-O : égalité complète.

# tarrasch-schara | Le gambit Hennig-Schara | 4...cxd4 : un pion pour surprendre, et ce qu'il vaut.
@ d4 d5 c4 e6 Nc3 c5 cxd5 | Il existe une version sauvage. Goûte, mais ne finis pas la bouteille.
? cxd4/exd5 | Contre-attaque au lieu de reprendre. | Le pion c5. | Le gambit Hennig-Schara. Objectivement un peu court, mais plein de vie.
> Qxd4 | Le coup que tout le monde joue.
? Nc6 | Chasse la dame. | Le cavalier dame. | Ton pion e6 cloue presque le sien : d5 ne peut pas prendre sans danger.
> Qd1 | Elle rentre.
? exd5 | Reprends enfin. | Le pion e6. | Maintenant, il décide s'il est gourmand.
> Qxd5 | Il l'est.
? Qc7/Bd6/Bd7 | Évite l'échange des dames. | La dame, une case. | Sans dames, tu n'aurais qu'un pion de moins. Avec elles, tu as du développement.
> Nf3 | Il se dépêche.
? Nf6 | Attaque sa dame. | Le cavalier roi. | Encore un temps gagné. ...Fb4, ...Fe6 et ...O-O-O suivent.
q Que penser de ce gambit ? | Le moteur donne moins d'un demi-pion aux blancs. Mais avec 5.Da4+ et du calme, ils gardent leur pion : c'est une arme de surprise.
+ Une surprise jouable, pas un choix de tous les jours
- Il gagne par force
- Il perd une pièce

# tarrasch-semi | La semi-Tarrasch | ...Cf6 d'abord : pas de pion isolé.
@ d4 d5 c4 e6 Nc3 Nf6 Nf3 | Une cousine plus sage, pour les jours prudents.
? c5 | Frappe après avoir sorti ton cavalier. | Le pion c. | La différence : tu pourras reprendre en d5 avec une pièce.
> cxd5 | Il échange.
? Nxd5/cxd4/exd5 | Reprends avec le cavalier. | Pas de pion isolé. | Il va prendre le centre, et toi des échanges.
> e4 | Il s'installe.
? Nxc3 | Échange. | Prends. | Une pièce de moins, un centre à attaquer.
> bxc3 | Il reprend.
? cxd4 | Échange encore. | Le pion c5. | Bien.
> cxd4 | Il a un grand centre.
? Bb4+ | Échange une pièce de plus. | Le fou donne échec. | Moins de pièces, moins son centre fait peur.
> Bd2 | Il pare.
? Bxd2+ | Échange. | Prends. | Ensuite ...O-O, ...b6, ...Fb7, ...Cc6 et ...Td8. Ta majorité à l'aile dame comptera en finale.

# tarrasch-autrement | S'il prend en c5 ou échange autrement | 4.dxc5, 4.Cf3, 5.dxc5.
@ d4 d5 c4 e6 Nc3 c5 dxc5 | Il prend tout de suite.
? Bxc5/Nf6/d4 | Reprends en développant. | Le fou. | Il t'a offert un coup.
> cxd5 | Il isole ton pion.
? exd5 | Reprends. | Le pion e6. | Son développement est nul : un cavalier.
> Qxd5 | Un pion, à quel prix ?
? Nd7/Qb6/Qe7 | Garde les dames et développe. | Le cavalier dame, par d7. | ...Cgf6 chassera la sienne. Un pion contre deux ou trois temps : le jeu est vivant.
> Qe4+ | Il s'échappe avec un échec.
? Ne7 | Pare en développant. | Le cavalier roi. | Puis ...O-O et ...Cf6 : sa dame va encore voyager pendant que tu te développes.
@ d4 d5 c4 e6 Nc3 c5 Nf3 | Très joué : il attend.
? cxd4/Nf6 | Échange au bon moment. | Prends. | La position s'ouvre et ton fou c8 respirera.
> Nxd4 | Il reprend.
? e5/Nf6 | Chasse le cavalier. | Le pion e, encore. | Tes deux pions centraux avancent avec un temps.
> Ndb5 | Il menace Cc7+... et d5.
? a6 | Ne panique pas. | Un petit pion. | S'il prend d5, tu prends b5. Cette tactique vaut d'être connue.
> Qa4 | Il cloue ton pion a.
? Bd7 | Pare. | Le fou devant le roi. | Le cavalier b5 est de nouveau attaqué. Position tendue mais égale.

# tarrasch-traps | Le cavalier au bord du plateau | Quand Ca4 perd une pièce ou l'initiative.
@ d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 | Un joueur sur deux prend ici. Punis-le d'avoir négligé son développement.
? d4/Nf6 | Gagne un temps. | Le pion d avance. | Le cavalier c3 doit choisir : e4 ou le bord.
> Na4 | Le bord, pour garder c5. Mauvaise idée.
* happy
? b5 | Pousse sans peur ! | Le pion b, deux cases. | Le cavalier est attaqué. S'il prend en passant, la colonne a s'ouvre sur lui.
> cxb6 | Il prend en passant.
? axb6 | Reprends. | Le pion a7. | La tour a8 attaque le cavalier. Et ...b5 le chassera encore.
> e3 | Il cherche de l'air.
? Bd7/Bb4+ | Vise encore a4. | Le fou c8. | Il devra jouer b3, puis reculer sur ...b5. Un pion de moins, mais toute l'initiative.
@ d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 | La même idée quand les cavaliers sont sortis.
? Bxc5 | Prends quand même ! | Le fou. | Il croit gagner une pièce : calcule un coup plus loin.
> Nxc5 | Il prend.
? Qa5+ | Voilà pourquoi. | Un échec au bord. | Le cavalier c5 est attaqué en même temps que le roi.
> Bd2 | Il pare en attaquant.
? Qxc5 | Reprends. | La dame. | Matériel égal, pion d4 avancé et développement facile.
`,
);

const chigorin = opening(
  {
    id: "chigorin",
    title: "La défense Tchigorine",
    description: "1.d4 d5 2.c4 Cc6 : des pièces contre des pions. Le fou en g4, ...e5 à tout prix, et les cavaliers qui dansent.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 d5 c4 Nc6",
  },
  `
# chigorin-idea | L'idée : les pièces d'abord | Presser d4, clouer f3, pousser ...e5.
> d4 d5 c4 | Tout le monde défend d5 avec un pion. Tchigorine, lui, attaquait d4.
? Nc6 | Développe en attaquant. | Le cavalier dame, devant le pion c. | On dit de ne pas bloquer ce pion. Ici, on n'en a pas besoin : on veut ...e5.
> Nf3 | Il empêche ...e5.
? Bg4/e6 | Attaque le gardien de e5. | Le fou c8. | Si ce cavalier disparaît, ...e5 arrive.
> Nc3 | Il attaque d5.
? e6 | Soutiens d5. | Un petit pion. | Le fou est déjà dehors : ...e6 ne l'enferme plus.
> e3 | Il se développe.
? Bb4/Nf6/a6 | Cloue. | Le fou f8, loin. | Deux clouages contre les deux cavaliers qui tiennent d4 et d5.
> Bd2 | Il pare.
? Nf6/Nge7 | Développe. | Le cavalier roi. | Puis ...O-O, ...Te8 et ...e5. Tes fous s'échangeront volontiers contre ses cavaliers.
q Quel échange cette défense accepte-t-elle souvent ? | Les noirs donnent leurs deux fous contre deux cavaliers. Il faut donc garder un jeu actif et des cases fixes pour ses propres cavaliers.
+ Fous contre cavaliers
- Tour contre fou
- Dame contre deux tours

# chigorin-nc3 | Contre 3.Cc3 : ...dxc4 et ...Fg4 | Le choix le plus fréquent des blancs.
@ d4 d5 c4 Nc6 Nc3 | Il attaque d5 et laisse d4 un instant.
? dxc4/Nf6/e6 | Prends. | Le pion d5. | Il doit défendre d4 avant de reprendre c4.
> Nf3 | Il défend d4.
? Nf6 | Empêche un e4 gratuit. | Le cavalier roi. | Il le jouera quand même, mais sous pression.
> e4 | Il prend tout le centre.
? Bg4 | Cloue. | Le fou c8. | d4 n'est plus gardé que par la dame.
> Be3 | Il renforce d4.
? e6/e5 | Prépare ...Fb4. | Un petit pion. | e4 et d4 sont grands, donc fragiles.
> Bxc4 | Il reprend.
? Bb4 | Attaque e4. | Le fou f8, loin. | Le cavalier c3 est cloué : e4 n'a plus de défenseur.
> Qd3 | Il défend.
? O-O/Bh5/Bxf3 | Roque. | Petit roque. | Plan : ...e5 pour fixer d4, ou ...Fh5-g6 contre e4 et la dame.

# chigorin-d5 | S'il pousse d5 sur ton cavalier | 3.Cc3 dxc4 4.d5 : où va-t-il ?
@ d4 d5 c4 Nc6 Nc3 dxc4 d5 | Près d'un joueur sur quatre chasse le cavalier. Deux réponses.
? Ne5/Nb8 | Centralise. | Il bondit au centre. | Il protège c4 et regarde d3.
> e4 | Il prend le centre et oublie f4.
? e6/Nf6 | Mine d5 tout de suite. | Un petit pion. | Son centre avance sans pièces derrière.
> Nf3 | Il attaque ton cavalier.
? Bd6/Nxf3+ | Soutiens-le. | Le fou f8, deux cases. | Une pièce développée de plus.
> Bf4 | Il insiste.
? Nxf3+ | Échange. | Prends. | Avec échec : tu choisis l'échange de fous ensuite.
> Qxf3 | Il reprend.
? Bxf4/exd5/e5 | Échange l'autre paire. | Prends en f4. | Le pion c4 est toujours à toi, et son centre peut encore craquer.
@ d4 d5 c4 Nc6 Nc3 dxc4 d5 Ne5 f4 | La chasse sérieuse. Garde ton calme.
? Ng6/Nd7 | Recule vers le roi. | g6. | f4 a affaibli e4 et la diagonale vers g1.
> e4 | Il a un énorme centre.
? e6/e5 | Frappe. | Un petit pion. | Le moteur le préfère, mais trois pions sans pièces se défendent mal.

# chigorin-exchange | Contre 3.cxd5 | La dame au centre, et ...e5 !
@ d4 d5 c4 Nc6 cxd5 | Il échange pour gagner du temps sur ta dame.
? Qxd5 | Reprends. | La dame. | Elle attaque d4. Il ne peut pas la chasser proprement.
> e3 | Il défend d4.
? e5 | Ton coup de rêve. | Le pion e, deux cases. | Le centre s'ouvre pour tes pièces.
> Nc3 | Il chasse ta dame.
? Bb4 | Cloue au lieu de bouger. | Le fou f8, loin. | Elle reste au centre. Voilà pourquoi 3.cxd5 n'embête personne.
> Bd2 | Il se décloue.
? Bxc3 | Échange. | Prends. | La dame garde sa case d5.
> Bxc3 | Il reprend et vise e5.
? exd4 | Échange. | Prends. | Il doit reprendre avec une pièce, sinon d4 vit.
> Ne2 | Le bon coup : il va reprendre du cavalier.
? Nf6/Be6 | Développe. | Le cavalier roi. | ...O-O, ...Fg4 et ...Tfe8. Jeu ouvert, avec tes deux cavaliers actifs.
q Et s'il défend mal d4, par 4.Cc3 au lieu de 4.e3 ? | 4.Cc3 attaque la dame, mais elle prend d4 et l'échange est bon pour toi. Un pion central gratuit.
+ ...Dxd4 : le pion est gratuit
- La dame rentre en d8
- ...e6 et on attend

# chigorin-nf3-main | 3.Cf3 Fg4 4.cxd5 : les fous contre la structure | Donner un fou pour doubler ses pions.
@ d4 d5 c4 Nc6 Nf3 Bg4 cxd5 | La réponse critique : ton cavalier est attaqué.
? Bxf3 | Échange d'abord. | Prends le cavalier. | Si tu reprends d5 tout de suite, Cc3 te gêne.
> gxf3 | Il reprend vers le centre.
? Qxd5 | Reprends. | La dame. | d4 et f3 sont attaqués.
> e3 | Il tient d4.
? e6/O-O-O/Nf6/e5 | Choisis la solidité. | Un petit pion. | Le bouillant ...e5 existe aussi, mais ses deux fous adorent l'ouverture.
> Nc3 | Il chasse ta dame.
? Qh5/Qd7 | Va viser f3 et h2. | Au bord de l'aile roi. | Elle gêne Fe2 et son roque.
> f4 | Il propose l'échange des dames.
? Qxd1+/Qh4 | Échange si tu veux du calme. | Prends. | Ses pions f sont doublés, tes cavaliers auront d5 et f5.
> Kxd1 | Il reprend.
? O-O-O/Nf6 | Attaque d4. | Grand roque. | ...Cf6, ...Fb4, ...Cge7-f5 : le pion d4 est ta cible pour longtemps.

# chigorin-e3 | S'il joue 3.e3 | La porte est ouverte : ...e5 !
@ d4 d5 c4 Nc6 e3 | Prudent. Il a surtout enfermé son fou c1.
? e5 | Joue ton coup. | Le pion e, deux cases. | Personne ne l'empêchait.
> dxe5 | Il prend.
? d4 | Avance plutôt que de reprendre. | Le pion d. | Comme dans le contre-gambit Albin, avec un temps de plus.
> Nf3 | Le meilleur : il ne prend pas d4.
? Bb4+ | Dérange-le. | Un échec. | Il doit bloquer avec le fou.
> Bd2 | Il s'interpose.
? dxe3 | Prends. | Le pion d4. | Si Fxb4, ...exf2+ et le roi danse.
> fxe3 | Il reprend. Quelle structure !
? Bxd2+/Nge7/Bg4 | Simplifie. | Prends. | Ses pions e sont doublés et isolés : tu récupéreras e5, et sa faiblesse en e3 restera.
@ d4 d5 c4 Nc6 e3 e5 cxd5 | L'autre échange, deux fois plus joué.
? Qxd5 | Reprends. | La dame. | Tu connais la suite.
> Nc3 | Il la chasse.
? Bb4 | Cloue. | Le fou. | On retrouve la leçon sur 3.cxd5.

# chigorin-quiet | S'il construit : 3.Cf3 Fg4 4.e3 | La réponse la plus courante entre amateurs.
@ d4 d5 c4 Nc6 Nf3 Bg4 e3 | Il soutient tout et ne menace rien.
? e6/dxc4/Nf6 | Solidifie. | Un petit pion. | Ton fou est dehors : c'est un gambit dame refusé sans le mauvais fou.
> Nc3 | Il se développe.
? Nf6/Bb4 | Développe. | Le cavalier roi. | Bien.
> h3 | Il demande au fou.
? Bh5/Bf5/Bxf3 | Garde le clouage. | Recule d'une case. | S'il joue g4, son roi n'aura plus d'abri de ce côté.
> Be2 | Il se décloue.
? Bd6/Be7/dxc4/Bb4 | Prépare ...e5. | Le fou, deux cases. | ...O-O, ...De7, ...e5 : le même but, avec tranquillité.
> O-O | Il roque.
? O-O/dxc4 | Roque. | Petit roque. | Puis ...dxc4 et ...e5 : ton centre respire et tes tours prennent d8 et e8.

# chigorin-traps | Les cadeaux de d4 | Trois erreurs naturelles qui coûtent un pion ou plus.
@ d4 d5 c4 Nc6 cxd5 Qxd5 Nc3 | Un développement avec gain de temps, pense-t-il. Plus d'un sur quatre tombe ici.
? Qxd4 | Prends. | La dame. | Il l'a chassée vers un pion gratuit.
> Qxd4 | S'il échange,
? Nxd4 | reprends. | Le cavalier. | Et c2 est menacé avec une fourchette.
> Nd5 | Il contre-attaque c7.
? Nc2+ | Va plus vite. | Échec d'abord. | Tu prends a1 ensuite. Il prendra a8 lui aussi, mais ton pion de plus reste.
@ d4 d5 c4 Nc6 Nc3 dxc4 e4 | Il prend le centre et oublie d4.
? Qxd4/Nxd4 | Prends. | La dame. | Il n'y a rien derrière ce pion.
> Be3 | Il gagne un temps.
? Qxd1+/Qd6/Qd7 | Échange. | Prends. | Un pion de plus et aucune attaque contre toi.
@ d4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6 e4 Bg4 Bxc4 | Il reprend trop vite.
? Bxf3 | Supprime le gardien de d4. | Le fou. | d4 n'est plus protégé que par la dame, qui doit reprendre.
> gxf3 | Il garde la dame en d1.
? Qxd4 | Prends quand même. | La dame. | Un pion, des pions f doublés et un roi au centre : la Tchigorine en trois coups.

# chigorin-autrement | S'il n'y a pas de c4 | 2.Cf3, 2.Ff4 : garder l'esprit de l'ouverture.
@ d4 d5 Nf3 Nc6 Bf4 | Contre les systèmes, le même cavalier et le même fou.
? Bg4/Nf6/Bf5/a6 | Cloue. | Le fou c8. | ...f6 et ...e5 deviennent une menace sérieuse.
> e3 | Sa pyramide.
? e6/Nf6/f6/Qd7 | Développe. | Un petit pion. | ...Fd6 pour échanger son bon fou, ou ...Cge7 et ...f6.
> h3 | Il chasse.
? Bh5/Bxf3/Bf5 | Garde la pression. | Une case. | Pas d'échange sans raison.
> Be2 | Il se décloue.
? Bd6/Nge7/Nf6/a6 | Propose l'échange. | Le fou, deux cases. | Après l'échange, ...e5 est facile.
@ d4 Nc6 Nf3 d5 c4 | Contre 1.Cf3 ou 1.d4 Cc6, on retombe sur nos pieds.
? Bg4/e6/dxc4 | Joue le coup de la maison. | Le fou c8. | Tu connais tout le reste. L'ordre des coups ne change que l'étiquette.
> cxd5 | La ligne critique.
? Bxf3 | N'oublie pas l'ordre. | Prends f3 d'abord. | Puis ...Dxd5. Retiens : fou, puis dame.
> dxc6 | S'il prend ton cavalier au passage,
? Bxc6 | garde ton fou ! | Il recule en prenant. | Matériel égal, et ton fou règne sur la grande diagonale blanche.
`,
);

export const MORE_BLACK_D4 = [tarrasch, chigorin];
