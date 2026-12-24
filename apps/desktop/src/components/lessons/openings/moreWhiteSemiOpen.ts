/** White against the semi-open defences, one complete course per defence. Format: see build.ts. */
import { opening } from "./build";

export const beatCaro = opening(
  {
    id: "beat-caro",
    title: "Battre la Caro-Kann",
    description: "1.e4 c6. Cinq armes, une par tempérament : avance, fantaisie, Panov, deux cavaliers et échange.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 c6 d4 d5",
  },
  `
# beatcaro-idea | Comprendre pour choisir | Ce que veut la Caro-Kann, et comment la déranger.
> e4 c6 | Il ne prend pas encore sa part du centre. Il la prépare.
? d4/Nc3/Nf3 | Occupe le centre. | Le pion d, deux cases. | Prends ce qui est libre.
> d5 | Voilà son idée : attaquer e4 en gardant ouverte la diagonale de son fou c8.
* r:d5e4 b:c8f5
? e5/Nc3/exd5/f3/Nd2 | Décide du sort de e4. | Avancer est le plus ambitieux. | Avancer, échanger, défendre par Cc3, ou soutenir par f3 : chaque choix a sa leçon.
> Bf5 | Son fou est dehors avant ...e6 : c'est tout l'orgueil de cette défense.
? Nf3/h4/Nc3/c3/Nd2 | Développe, ou chasse ce fou. | Le cavalier roi. | Ce fou est sa fierté et sa cible. Tout ton jeu à l'aile roi gagne du temps sur lui.
q Quel est le point faible commun à toutes les Caro-Kann ? | ...c6 puis ...c5 coûte deux coups au pion c. Si tu ouvres le jeu à temps, tu as un temps d'avance.
+ Il lui faudra deux coups pour jouer ...c5
- La case h7
- Son roi ne peut pas roquer

# beatcaro-short | L'avance, version calme | Cf3, Fe2, O-O : un avantage d'espace durable.
@ e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 | Le système de Short. Rien de spectaculaire : de l'espace, et un roi à l'abri.
> Nd7 | Il attend avant de jouer ...c5.
? O-O | Roque. | Petit roque. | Son roi, lui, ne sait pas encore où aller.
> Ne7 | Il cherche une case : g6, ou f5 quand le fou bougera.
? Nh4/c3/Nbd2/b3/a4 | Va chercher son fou. | Le cavalier f3, au bord. | Tu l'échanges contre un cavalier : tu auras les deux fous et f4 suivra.
* g:h4f5
> h6 | Il prépare une retraite.
? Nxf5 | Prends. | Le cavalier. | Le meilleur fou noir a disparu.
> Nxf5 | Il reprend.
? c3/Bg4/g4 | Consolide d4. | Un petit pion. | Plan : Fd3 ou Fg4, Cd2-f3, puis f4-f5. Ton espace fait le travail.
@ e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 | Il joue tout de suite la rupture.
? c3/Be3/O-O/c4/dxc5 | Soutiens d4. | Un petit pion. | Il a dépensé deux coups pour ce pion c. Développe et garde e5.
> Nc6 | Il attaque d4.
? O-O | Roque. | Petit roque. | S'il échange en d4, ton cavalier reprend et attaque son fou f5. Plan : Fe3, Cd2, Cb3.

# beatcaro-h4 | L'avance, version agressive : 4.h4 | Un petit pion qui veut manger un fou.
@ e4 c6 d4 d5 e5 Bf5 | Son fou est en f5. Et s'il ne pouvait plus en sortir ?
? h4/Nf3 | Menace de l'enfermer. | Le pion h, deux cases. | L'idée : g4, puis h5. Le fou manquera de cases.
> h5 | La bonne réponse : il empêche g4 pour de bon.
? c4/Bd3/Nc3 | Change d'aile : frappe le centre. | Le pion c, deux cases. | Il a affaibli g5, tu attaques d5. Son roi n'a plus d'aile sûre.
* g:c1g5
> e6 | Il soutient.
? Nc3 | Ajoute de la pression. | Le cavalier dame. | d5 est attaqué deux fois.
> Ne7 | Il défend.
? Nf3/Bg5/Nge2 | Développe vers g5. | Le cavalier roi. | La case g5 est à toi : plus aucun pion ne peut la chasser sans s'affaiblir. Plan : Fg5, Fe2, O-O.
@ e4 c6 d4 d5 e5 Bf5 h4 e6 | Un joueur sur six oublie la menace.
* happy
? g4 | Chasse-le. | Le pion g, deux cases. | Il n'a que e4...
> Be4 | ... pour deux secondes.
? f3 | Ferme la cage. | Un petit pion. | Il doit revenir en g6 où h5 l'attend, ou se sacrifier. Une pièce est gagnée.
@ e4 c6 d4 d5 e5 Bf5 h4 h6 | Il donne une cachette en h7. Presque la moitié des joueurs.
? g4 | Avance quand même. | Le pion g. | Tu gagnes de la place avec un temps.
> Bd7 | Il recule prudemment.
? h5/c3/Nh3/Nc3/Be3/Bd3/Bg2 | Fixe l'aile roi. | Le pion h encore. | Son aile roi est paralysée : il ne pourra plus roquer là. Suite : c3, f4, et Ce2-f4.

# beatcaro-advance-c5 | L'avance sans ...Ff5 : ...c5 ou ...e6 | Les deux autres réponses à 3.e5.
@ e4 c6 d4 d5 e5 c5 | Il frappe tout de suite, sans sortir son fou.
? dxc5/Nf3/c4 | Prends ! | Le pion d4. | Il a joué deux coups avec ce pion. S'il veut le reprendre, il perd encore du temps.
> Nc6 | Le plus joué. Il attaque e5.
? Nf3/Bb5/f4/a3 | Défends e5 en développant. | Le cavalier roi. | Tu rendras c5 au moment où cela te donnera la case d4.
> Bg4 | Il cloue le défenseur.
? Bb5/c3/Be2/Be3 | Cloue à ton tour. | Le fou f1. | e5 et c5 tiennent encore. Plan : c3, b4 si on te laisse, O-O.
@ e4 c6 d4 d5 e5 e6 | Il a enfermé son propre fou. C'est une française avec un temps de moins pour lui.
? Nf3/c3/Bd3/Be2 | Développe tranquillement. | Le cavalier roi. | Quand il jouera ...c5, il aura mis deux coups. Tu auras déjà c3 et Fd3.
> c5 | Voilà le deuxième coup.
? c3 | Soutiens. | Un petit pion. | Toute la leçon de la française d'avance s'applique, avec un coup en plus.
> Nc6 | Il attaque d4.
? Bd3/Be2/a3/Be3 | Vise l'aile roi. | Le fou f1. | Avec ce temps de plus, d4 est solide. Plan : O-O, Te1, Cbd2-f1-g3.

# beatcaro-fantasy | La fantaisie : 3.f3 | Garder un pion en e4, quel qu'en soit le prix.
@ e4 c6 d4 d5 | Tu veux deux pions au centre et tant pis pour les convenances ?
? f3/e5/Nc3 | Soutiens e4 avec un pion. | Un petit pion à l'aile roi. | La fantaisie. S'il prend, tu reprends du pion : le centre reste entier.
> dxe4 | Deux joueurs sur trois.
? fxe4 | Reprends. | Le pion f. | Un centre énorme et une colonne f ouverte pour ta tour.
> e5 | La seule réponse critique : il attaque avant que tu ne sois prêt.
? Nf3 | Ne prends pas e5 : développe. | Le cavalier roi. | dxe5 permettrait ...Dh4+ : ton roi n'a plus son pion f.
! dxe5 | ...Dh4+ ! g3 Dxe4+ et ta tour h1 tombe.
> exd4 | La prise la plus fréquente.
? Bc4 | Vise f7, laisse d4. | Le fou f1. | La colonne f, la diagonale c4-f7 : tout converge. Un pion n'est rien ici.
> Bb4+ | Un échec utile.
? c3 | Pare en offrant encore. | Un petit pion. | S'il prend, les dames s'échangent et ton avance de développement reste énorme.
> dxc3 | Il accepte.
? Qxd8+ | Échange avant de reprendre. | La dame. | Kxd8 : son roi a perdu le roque. Puis Cxc3, Fg5+ et O-O-O : une finale où c'est toi qui attaques.

# beatcaro-fantasy-2 | La fantaisie : ...Fg4, ...e6 et ...g6 | Quand il refuse d'ouvrir ta colonne.
@ e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 Bg4 | Il cloue le cavalier qui bloque h4.
? Bc4/c3 | Attaque f7. | Le fou f1. | f7 n'est gardé que par le roi : le clouage lui coûtera cher.
> Bxf3 | L'erreur naturelle.
? Qxf3 | Reprends. | La dame. | Dxf7 mat est menacé !
* g:f3f7 happy
> Qh4+ | Il pare avec un échec.
? g3 | Chasse la dame. | Un petit pion. | f7 reste sous le feu. Il doit rentrer défendre, et tu développes avec Fe3 et Cd2.
@ e4 c6 d4 d5 f3 e6 | Il reste fermé, comme dans une française.
? Nc3/Be3 | Défends e4. | Le cavalier dame. | Tu as f3 en plus : ...Cf6 attaque moins fort.
> Bb4 | Il cloue.
? Bf4/a3/Nge2/Bd2 | Développe. | Le fou c1, sur sa grande diagonale. | b8 et c7 sont visés. Ensuite Cge2, a3, et le grand roque.
@ e4 c6 d4 d5 f3 g6 | Un fianchetto contre un gros centre.
? Nc3/Be3/c3 | Développe derrière tes pions. | Le cavalier dame. | Plan : Fe3, Dd2, O-O-O, puis h4-h5. La même attaque que contre une Pirc.
> Bg7 | Il presse d4.
? Be3 | Garde d4. | Le fou c1. | Dd2 et Fh6 suivront.

# beatcaro-panov | L'attaque Panov : 4.c4 | Ouvrir le jeu et jouer avec un pion isolé.
@ e4 c6 d4 d5 exd5 cxd5 | Après l'échange, tu peux transformer la partie en milieu de jeu ouvert.
? c4/Bd3 | Attaque d5. | Le pion c, deux cases. | L'attaque Panov. Tu acceptes un pion isolé en d4 contre des pièces actives.
> Nf6 | Il défend.
? Nc3 | Deuxième attaquant. | Le cavalier dame. | Il doit choisir : ...e6, ...Cc6 ou ...g6.
> e6 | Le plus solide, mais son fou c8 est enfermé après tout.
? Nf3/c5 | Développe. | Le cavalier roi. | Fd3 et O-O suivent.
> Be7 | Il va roquer.
? cxd5/Bd3/c5 | Fixe la structure. | Prends en d5. | Son cavalier reprendra : tu auras le pion isolé, et toute la place autour.
> Nxd5 | Il bloque la case devant d4.
? Bd3/Bc4 | Vise h7. | Le fou f1. | Voilà la formation : Fd3 et, plus tard, la dame en e4 ou d3.
> Nc6 O-O O-O | Position type du pion isolé.
? Re1/Qe2/a3 | Mets ta tour active. | La tour f1. | Plan : a3, Fc2, Dd3 pour forcer ...g6, puis Fh6. Ou la rupture d4-d5 dès qu'il s'endort.
q Quand ce pion isolé est-il une force ? | Il contrôle e5 et c5. Si tout s'échange, il devient une faiblesse. Échange donc le moins possible.
+ Tant que beaucoup de pièces restent sur l'échiquier
- Seulement en finale
- Quand les dames ont disparu

# beatcaro-panov-2 | La Panov : ...Cc6, ...Fg4 et ...dxc4 | Les réponses actives, et une finale à connaître.
@ e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Nf3 Bg4 | Il développe tout, et cloue le défenseur de d4.
? cxd5/Be2/Be3 | Ouvre le centre. | Prends en d5. | Ses pièces sont sorties, mais b7 est resté nu.
> Nxd5 | Il reprend.
? Qb3 | Double attaque. | La dame. | b7 et d5 sont touchés ensemble.
* g:b3b7 g:b3d5
> Bxf3 | Il réplique en abîmant ton aile roi.
? gxf3 | Reprends. | Le pion g. | Ta structure est laide, tes pièces sont superbes : Fb5, Fc4 et la colonne g.
> e6 | Il abandonne b7 pour se développer.
? Qxb7 | Prends. | La dame. | Il répondra ...Cxd4, avec des échecs. La suite mène à une finale connue où les blancs pressent.
@ e4 c6 d4 d5 exd5 cxd5 c4 dxc4 | Il prend : un joueur sur sept.
? Bxc4 | Reprends en développant. | Le fou f1. | Tu as le pion isolé et un temps de plus que d'habitude.
> Nf6 | Il se développe.
? Nf3/Nc3 | Continue. | Le cavalier roi. | f7 et d5 sont sous surveillance. Plan : O-O, Cc3, De2, Td1, puis d5.
@ e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Bf5 | Il sort ce fou qu'il aime tant... et abandonne b7.
? Qb3/cxd5/c5 | Vise ce que le fou a quitté. | La dame. | d5 et b7 : il ne peut pas tout garder. Retiens cette idée dans toutes les Caro-Kann.

# beatcaro-two-knights | Les deux cavaliers | 2.Cc3 et 3.Cf3 : du jeu sans théorie, et un piège mortel.
> e4 c6 | Pas de d4 pour l'instant. On sort les chevaux.
? Nc3/d4 | Le premier cavalier. | Vers le centre. | e4 est gardé.
> d5 | Comme toujours.
? Nf3/d4 | Le deuxième. | Le cavalier roi. | S'il joue machinalement la variante classique, il court au désastre.
> dxe4 | Presque un joueur sur deux.
? Nxe4 | Reprends. | Le cavalier dame. | Regarde bien la suite.
> Bf5 | Le réflexe Caro-Kann. Ici, c'est une erreur : tu n'as pas joué d4, ta case e5 est libre.
? Ng3 | Attaque le fou. | Le cavalier recule d'un saut. | Il devrait aller en g4. Il va en g6.
> Bg6 | La réponse automatique.
? h4 | Chasse-le encore. | Le pion h. | h5 menace.
> h6 | Sa parade habituelle.
? Ne5 | Voilà le piège. | L'autre cavalier saute au centre. | S'il recule en h7, Dh5 menace mat et f7 tombe.
> Bh7 | Il recule.
? Qh5 | Menace mat. | La dame au bord. | f7 est attaqué deux fois. ...g6 force un trou, Df3 menace encore mat, puis Db3 gagne b7.
@ e4 c6 Nc3 d5 Nf3 Bg4 | La bonne réponse noire : il cloue.
? h3 | Demande. | Un petit pion. | S'il échange, tu as les deux fous.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame. | d5 est attaqué.
> e6 | Il soutient.
? d4/d3/g3/Be2 | Prends l'espace. | Le pion d. | S'il prend e4, ta dame reprend. Plan : Fd3, O-O, et la paire de fous pour la longue route.

# beatcaro-exchange | L'échange : la structure Carlsbad | Fd3, c3, Ff4 : le plan que Fischer a remis à la mode.
@ e4 c6 d4 d5 exd5 cxd5 | Simple ne veut pas dire inoffensif.
? Bd3/c4 | Empêche ...Ff5. | Le fou f1. | Son fou c8 perd sa plus belle case : tout le but de sa défense est contrarié.
> Nc6 | Il vise d4.
? c3 | Garde d4 et la case b4. | Un petit pion. | Du granit.
> Nf6 | Il se développe.
? Bf4/h3 | Prends la diagonale avant lui. | Le fou c1. | Contrôle de e5 : tes cavaliers y viendront.
> Bg4 | Il a trouvé une sortie pour son fou.
? Qb3 | Vise ce que ce fou a quitté. | La dame. | b7 et d5, encore eux.
> Qd7 | Il défend.
? Nd2 | Prépare Cgf3 sans craindre l'échange. | Le cavalier dame. | Un cavalier en soutiendra un autre.
> e6 | Il consolide.
? Ngf3 | Développe. | Le cavalier roi. | Plan : O-O, Ce5, f4 si tu veux attaquer. Il jouera ...b5-b4 : réponds par a3 ou c4 au bon moment.
q Dans cette structure, qui joue où ? | Tu as la colonne e et la case e5. Il a la colonne c et l'attaque de minorité ...b5-b4.
+ Toi au centre et à l'aile roi, lui à l'aile dame
- Toi à l'aile dame, lui au centre
- Personne : c'est toujours nul

# beatcaro-autrement | S'il ne joue pas ...d5 | 2...d6, 2...e6, 2...g6, 2...Cf6 : des ...c6 sans la Caro-Kann.
@ e4 c6 d4 d6 | Il s'arrête en route. Prends l'espace qu'il te laisse.
? Nf3/Nc3/c4/Bd3/c3 | Développe. | Le cavalier roi. | Pas de précipitation : tu as tout le centre et il n'attaque rien.
> Nf6 | Il vise e4.
? Nc3/Bd3/Nbd2 | Défends. | Le cavalier dame. | Plan : Fe2 ou Fd3, h3, O-O, Te1. e5 viendra tout seul.
@ e4 c6 d4 e6 | Il bouche ses deux fous d'un coup.
? Nf3/Nc3/Bd3/c4/Nd2 | Développe. | Un cavalier. | S'il joue ...d5 ensuite, c'est une française avec ...c6 : un temps perdu pour lui.
> d5 | Voilà.
? e5/Nc3/Nbd2/Bd3 | Avance si tu aimes l'espace. | Le pion e. | Pour jouer ...c5, il lui faudra un coup de plus que dans la française normale.
@ e4 c6 d4 Nf6 | Il attaque e4 et oublie que ce pion avance.
? e5/Nc3 | Chasse-le. | Le pion e. | Il n'a que d5...
> Nd5 | ... où c4 l'attend.
? c4/Nf3 | Chasse encore. | Le pion c. | Deux temps gagnés. Tu as tout le centre : Cc3, Cf3, Fe2, et la partie est agréable.
@ e4 c6 d4 g6 | Moitié Caro-Kann, moitié Moderne.
? Nf3/Nc3/c4/Bd3/c3 | Développe. | Le cavalier roi. | S'il joue ...d5, avance e5 : son fou g7 mordra dans du granit.

# beatcaro-traps | Les pièges de la Caro-Kann | Le mat étouffé, et l'échec en h4 à ne jamais oublier.
@ e4 c6 Nc3 d5 Nf3 dxe4 Nxe4 Nd7 | Il prépare ...Cgf6. Et si tu tendais la main vers la dame ?
? Qe2/Bc4/d4 | Place-la derrière ton cavalier. | La dame, devant ton roi. | Un coup bizarre, mais avec une menace énorme si le pion e7 ne peut plus bouger.
* g:e4d6
> Ngf6 | La bourde classique : il développe sans regarder.
? Nd6# | Conclus. | Le cavalier saute. | Mat étouffé au sixième coup : le pion e7 est cloué par ta dame.
@ e4 c6 d4 d5 e5 Bf5 | Et une habitude à perdre : l'échange qui l'arrange.
? Nf3/h4/Nc3/c4/c3/Nd2 | Garde les fous sur l'échiquier. | Le cavalier roi. | Son fou f5 n'est fort que si tu l'échanges sans rien obtenir.
q 4.Fd3 est le coup le plus joué par les amateurs. Que donne-t-il aux noirs ? | Rien de grave, la partie reste saine. Mais tu échanges ton bon fou et tu règles leur problème de place pour rien.
+ Un échange qui les soulage
- Un pion gratuit
- Un mat en trois coups
`,
);

export const beatFrench = opening(
  {
    id: "beat-french",
    title: "Battre la française",
    description: "1.e4 e6. Trois réponses complètes : l'avance pour l'espace, la Tarrasch pour la sécurité, 3.Cc3 pour l'attaque.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e6 d4 d5",
  },
  `
# beatfrench-idea | Le point faible : le fou c8 | Toute la française tourne autour d'une pièce enfermée.
> e4 e6 | Une muraille, avec un prisonnier à l'intérieur.
? d4 | Prends le centre. | Le pion d, deux cases. | Il va frapper e4 au coup suivant.
> d5 | Voilà. Regarde son fou c8 : le pion e6 lui barre la route.
* r:c8 y:e6
? e5/Nc3/Nd2/exd5 | Avance, ou défends e4. | Le pion e pour l'espace, un cavalier pour la tension. | Trois grandes routes. Échanger est jouable, mais c'est lui ouvrir la cellule du fou c8.
> c5 | Quoi que tu joues, il frappera d4 par ce coup. C'est la base de ta chaîne.
? c3/Nf3/dxc5 | Soutiens la base. | Un petit pion. | Tant que d4 tient, e5 tient. Tant que e5 tient, son aile roi étouffe.
q Pourquoi les noirs veulent-ils échanger leur fou c8 ? | Ses propres pions e6 et d5 sont sur cases blanches, comme lui. Ne l'aide pas à s'échanger contre ton bon fou d3.
+ Ses pions sont sur sa couleur : il est mauvais
- Parce qu'il attaque f2
- Pour pouvoir roquer du côté dame

# beatfrench-advance-qb6 | L'avance contre ...Db6 : 6.a3 et b4 | La réponse la plus jouée, et le plan d'espace total.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 | Il attaque d4 et b2. Plus d'un joueur sur deux.
? a3/Be2/Na3 | Prépare b4. | Un petit pion au bord. | b4 gagne de l'espace et chasse la pression sur d4 d'un seul coup.
> cxd4 | Il échange tout de suite.
? cxd4 | Reprends. | Le pion c3. | Et maintenant la case c3 est libre pour ton cavalier.
> Nh6 | Le cavalier va en f5 viser d4.
? Nc3 | Vise a4 et b5. | Le cavalier dame. | Ca4 chassera la dame de la diagonale de d4.
> Nf5 | Il ajoute un attaquant.
? Na4 | Chasse la dame. | Le cavalier au bord, avec un temps. | d4 respire. Plan : Ff4 ou Fe3, Fd3 pour échanger ce cavalier, puis Tc1 et l'aile dame.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 | S'il ferme pour empêcher b4.
? Nbd2/Be2/g3 | Change d'aile. | Le cavalier dame. | Il n'attaque plus d4 : c'est toi qui as les mains libres. Plan : g3, Fg2 ou Fh3, O-O, Ch4 et f4-f5.

# beatfrench-advance-bd7 | L'avance contre ...Fd7 et ...Cge7 | Développer sans se presser.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 | Il garde ses options et connecte ses pièces.
? Be2/a3/Bd3 | Prépare le roque. | Le fou f1, une case. | En e2, il laisse la dame défendre d4.
> Nge7 | Direction f5 ou g6.
? O-O/Na3 | Mets ton roi à l'abri. | Petit roque. | Tu es prêt à recevoir ...Cf5.
> cxd4 | Il fixe d4.
? cxd4 | Reprends. | Le pion. | La colonne c s'ouvre : elle sera disputée.
> Nf5 | Il vise d4.
? Nc3 | Développe : d4 est défendu par la dame. | Le cavalier dame. | Puis Rh1 et g4 pour chasser ce cavalier, ou Ca4-c5. Ton espace rend chaque plan possible.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Nge7 | Sans Fd7, il va directement vers f5.
? Bd3/Na3/h4/dxc5 | Contrôle f5. | Le fou f1. | S'il joue ...Cf5, tu échanges ce cavalier et ses pions se dédoublent.
> cxd4 | Il échange.
? cxd4 | Reprends. | Le pion. | Plan : O-O, Cc3, Fe3. Tu es mieux placé partout, sauf en d4 : garde-le.

# beatfrench-milner | L'avance en gambit : Milner-Barry | 6.Fd3 : un pion contre le roi noir. Honnêtement.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 | Tu aimes l'attaque ? Laisse-lui d4.
? Bd3/a3 | Développe sans défendre d4. | Le fou, vers h7. | Le gambit Milner-Barry. Le pion d4 ne tombe pas tout de suite...
> cxd4 | Il échange.
? cxd4 | Reprends. | Le pion. | ... car s'il le prend maintenant, il y a un échec caché.
q Et s'il joue tout de suite 7...Cxd4 8.Cxd4 Dxd4 ? | 9.Fb5+ ! à la découverte : le roi est en échec et ta dame d1 prend la sienne.
+ 9.Fb5+ gagne la dame
- Les noirs gagnent un pion
- Rien, la position est égale
> Bd7 | Il pare cette découverte.
? O-O | Roque, le pion est à prendre. | Petit roque. | Cette fois il peut le prendre pour de bon.
> Nxd4 | Il accepte.
? Nbd2/Nxd4 | Développe sans reprendre. | Le cavalier dame. | La version moderne : tu reviendras chercher la dame avec Cf3.
> Ne7 | Il se défend bien.
? Nxd4 | Maintenant. | Prends. | La dame reprend, et Cf3 la chassera.
> Qxd4 Nf3 | Un temps, puis un autre. Tu as un pion de moins, une forte pression : à peu près l'égalité contre un jeu exact.

# beatfrench-tarrasch | La Tarrasch : 3.Cd2 Cf6 | Pas de clouage, un centre qu'on nourrit.
@ e4 e6 d4 d5 | Si tu détestes ...Fb4, sors ce cavalier par l'autre porte.
? Nd2/e5/Nc3 | Défends e4 sans te faire clouer. | Le cavalier dame, vers d2. | La Tarrasch. Le prix : il ne presse pas d5, et bouche un peu ton fou c1.
> Nf6 | Le plus joué.
? e5 | Gagne de l'espace. | Le pion e. | Son cavalier recule.
> Nfd7 | La bonne case.
? Bd3/c3/f4/Ngf3 | Vise h7. | Le fou f1. | Et laisse e2 à l'autre cavalier : c'est l'idée clé.
> c5 | Il attaque la base.
? c3 | Tu connais ce coup. | Un petit pion. | d4 tiendra.
> Nc6 | Un attaquant de plus.
? Ne2/Ngf3 | Développe sans gêner ton cavalier d2. | Le cavalier roi, par e2. | L'autre ira en f3 : les deux soutiennent d4.
> cxd4 cxd4 f6 | Il ouvre la colonne f pour respirer.
? exf6/Nf4 | Prends. | Le pion e. | Son pion e6 devient faible, en retard sur une colonne ouverte.
> Nxf6 | Il reprend.
? O-O/Nf3/Bc2 | Roque. | Petit roque. | Plan : Cf3, Ff4 pour échanger son bon fou, Te1 contre e6. Il a de l'activité, tu as la structure.

# beatfrench-tarrasch-c5 | La Tarrasch : 3...c5 et 3...dxe4 | Le pion isolé noir, et le camp sans soucis.
@ e4 e6 d4 d5 Nd2 c5 | Il frappe d4 tout de suite.
? exd5/Ngf3 | Prends pour lui donner un pion isolé. | Le pion e4. | S'il reprend du pion, d5 sera seul toute la partie.
> exd5 | Il accepte la faiblesse contre des pièces libres.
? Ngf3/Bb5+ | Développe. | Le cavalier roi. | On n'attaque pas d5 tout de suite. On finit d'abord sa mise en place.
> Nc6 | Il développe aussi.
? Bb5 | Presse le défenseur. | Le fou f1. | d4 et d5 sont en jeu en même temps.
> Bd6 | Il garde e5.
? dxc5/O-O | Isole d5 pour de bon. | Prends c5. | Son fou devra bouger une deuxième fois.
> Bxc5 | Il reprend.
? O-O/Nb3 | Roque. | Petit roque. | Plan : Cb3 pour chasser le fou, un cavalier en d4 devant le pion, et échanges sur échanges.
@ e4 e6 d4 d5 Nd2 dxe4 | Il simplifie. Un joueur sur quatre.
? Nxe4 | Reprends. | Le cavalier. | Tu as un pion central, lui n'en a pas en face.
> Nf6 | Il attaque ton cavalier.
? Nxf6+/Bd3 | Échange. | Prends avec échec. | S'il reprend du pion, son roque est abîmé ; de la dame, elle sera chassée par Fg5.
> Qxf6 | La dame reprend.
? Nf3 | Développe, prépare Fg5. | Le cavalier roi. | Fd3, O-O, De2 : tu as de l'avance et plus d'espace. Un avantage tout simple.

# beatfrench-winawer | 3.Cc3 Fb4 : la Winawer | La chasse à g7 : Dg4 !
@ e4 e6 d4 d5 Nc3 Bb4 | Il cloue le défenseur de e4. Mais son fou de cases noires ne gardera plus g7.
? e5/exd5 | Ferme le centre. | Le pion e. | Et maintenant g7 rêve d'être défendu.
> c5 | Trois joueurs sur quatre.
? a3/Qg4 | Oblige-le à choisir. | Un petit pion. | Dg4 tout de suite est fort aussi.
> Bxc3+ | Il prend.
? bxc3 | Reprends. | Le pion b. | Tes pions sont doublés, mais ton fou c1 n'a plus d'adversaire : toutes les cases noires sont à toi.
> Ne7 | Le meilleur : le cavalier peut aller en f5 ou g6.
? Qg4/Nf3/h4 | Attaque g7. | La dame file à l'aile roi. | Il doit choisir entre donner ses pions et risquer son roi.
* g:g4g7
> O-O | Il roque sous l'orage.
? Bd3/Nf3 | Vise h7. | Le fou f1. | Fh6 et Dh5 menacent. Son roi n'a que des pions pour le garder.
> f5 | La bonne défense.
? Qg3/exf6/Qh3 | Garde l'attaque. | Recule sur la colonne g. | Plan : Cf3, h4-h5, Fg5. Ses pièces de l'aile dame arrivent trop tard.
@ e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 | L'autre choix : il donne ses pions pour attaquer ton centre.
? Qxg7 | Sers-toi. | La dame. | La variante « empoisonnée ». Deux pions tombent.
> Rg8 | La tour chasse la dame.
? Qxh7 | Encore un. | Elle prend. | Ton pion h devient passé : il courra plus tard.
> cxd4 | Sa contrepartie.
? Ne2/Rb1 | Garde c3 et g3. | Le cavalier roi. | Tu acceptes de perdre c3. Plan : f4 pour tenir e5, Dd3, et le pion h.

# beatfrench-classical | 3.Cc3 Cf6 4.e5 : la variante Steinitz | Un centre de quatre pions et un grand roque.
@ e4 e6 d4 d5 Nc3 Nf6 | La classique : il attaque e4 avec un cavalier.
? e5/Bg5 | Chasse-le. | Le pion e. | Fg5, plus ancien, est tout aussi bon.
> Nfd7 | Il se replie.
? f4/Nce2/Nf3 | Soutiens la pointe. | Le pion f, deux cases. | d4, e5, f4 : un mur qui avance.
> c5 | Toujours la base.
? Nf3 | Défends d4 en développant. | Le cavalier roi. | Pas besoin de c3 : ton cavalier y est déjà.
> Nc6 | Un attaquant de plus.
? Be3 | Un défenseur de plus. | Le fou c1. | Comptez : d4 est attaqué deux fois, gardé trois fois.
> cxd4 | Il échange.
? Nxd4 | Reprends du cavalier. | Au centre. | Il domine, et ta dame aura d2.
> Bc5 | Il insiste.
? Qd2 | Garde tout et prépare le grand roque. | La dame, une case. | Plan : O-O-O, h4, Th3, et l'aile roi. Lui jouera ...a6, ...b5 : la course est lancée.
q Où est le meilleur roque pour toi ici ? | Tes pions e5 et f4 pointent vers l'aile roi. En roquant long, ta tour h1 participe à l'attaque dès h4.
+ Du côté dame, pour attaquer avec les pions g et h
- Du côté roi, pour défendre f4
- Nulle part, le centre est fermé

# beatfrench-autrement | S'il joue autre chose après d4 | ...c5, ...b6, ...d6, ...Cf6 : un ...e6 sans ...d5.
@ e4 e6 d4 c5 | Il passe à une sorte de Benoni ou de sicilienne.
? d5/Nf3/c3 | Prends l'espace. | Le pion d avance. | S'il prend, ton pion e reprend et gêne son développement.
> Nf6 | Il attaque e4.
? Nc3 | Défends. | Le cavalier dame. | Plan : Cf3, Fe2, O-O. Ton pion d5 lui coupe l'échiquier en deux.
@ e4 e6 d4 b6 | Un fianchetto dame. Il te laisse tout le centre.
? Nf3/Bd3/Nc3/c4 | Développe derrière tes pions. | Le cavalier roi. | Pas de hâte. Un centre doublé se garde.
> Bb7 | Il vise e4.
? Bd3/Nc3 | Protège e4 et vise h7. | Le fou f1. | Plan : O-O, De2, c4 ou c3. Son fou b7 mord dans du granit.
@ e4 e6 d4 Nf6 | Il attaque e4 avant ...d5 : une erreur d'ordre.
? e5/Bd3 | Punis-la. | Le pion e. | Sans pion en d5, le cavalier n'aura pas de case tranquille : c4 le chassera.
> Nd5 | Le voilà.
? c4/Nf3 | Encore ! | Le pion c. | Il devra aller en b6 ou e7. Tu as trois pions au centre et rien à craindre.
@ e4 e6 d4 d6 | Tout petit, tout serré.
? Nf3/Bd3/Nc3/c4/c3 | Développe. | Le cavalier roi. | Fd3, O-O, Te1 et e5 au bon moment. Contre une position passive, prends ton temps mais garde l'espace.

# beatfrench-autrement-2 | S'il dévie dans l'avance | ...Cc6, ...f6, ...Fb4+ et ...c4.
@ e4 e6 d4 d5 e5 Nc6 | Il bloque son pion c : sa seule bonne rupture disparaît.
? c3/Nf3 | Garde d4 et attends. | Un petit pion. | Sans ...c5, il ne lui reste que ...f6. Prépare-toi à l'accueillir.
> f6 | Justement.
? Bd3/Bb5/f4 | Vise h5 et h7. | Le fou f1. | Dh5+ est dans l'air : son roi n'a plus de pion f.
* g:d1h5
@ e4 e6 d4 d5 e5 f6 | Tout de suite ! Il ouvre lui-même la diagonale de son roi.
? Bd3/Nf3/Bb5+/f4/c3 | Prépare Dh5+. | Le fou f1. | Ne prends pas f6 : tu l'aiderais à se développer.
> fxe5 | Il ne voit rien venir.
? Qh5+ | L'échec. | La dame, au bord. | Son roi bouge ou ...g6 tombe : Fxg6+ et tout s'effondre.
@ e4 e6 d4 d5 e5 Bb4+ | Un échec sans suite.
? c3 | Bloque et chasse. | Un petit pion. | Il t'offre le coup que tu voulais jouer.
> Ba5 | Il garde le clouage.
? Qg4/b4 | g7 n'a plus de gardien. | La dame. | La même leçon que la Winawer, avec un temps de plus pour toi.
@ e4 e6 d4 d5 e5 c5 c3 c4 | Il ferme, et ne pourra plus jamais attaquer d4.
? b3/Nf3/Be2 | Démonte sa chaîne. | Un petit pion à l'aile dame. | Sa chaîne aussi a une base. Et à l'aile roi, tu as tout ton temps pour f4-f5.

# beatfrench-traps | Pièges à poser et à éviter | La découverte sur d4, et le clouage fatal en c3.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 | Il croit le pion gratuit.
* happy
? Nxd4 | Prends d'abord. | Le cavalier. | Il doit reprendre pour récupérer sa pièce...
> Qxd4 | ... et voilà la dame au mauvais endroit.
? Bb5+ | Découvre ! | Le fou s'écarte avec échec. | Ta dame d1 regarde la sienne. Elle tombe.
@ e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 cxd4 | Il laisse son fou en prise, comptant sur ton cavalier cloué... qui ne l'est pas vraiment.
? axb4 | Prends. | Le pion a. | Il prendra c3 : ton cavalier contre son fou. Et son aile roi est sans défense.
> dxc3 | Comme prévu.
? Qg4/bxc3/Nf3 | Attaque g7. | La dame. | g7 tombe, puis h7. Sans fou de cases noires, il ne peut plus rien boucher.
@ e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ Qxf6 Nf3 | Il a repris avec la dame. Elle est belle, mais seule.
> Bd6 | Il se développe et oublie sa dame.
? Bg5 | Chasse-la. | Le fou c1. | Elle n'a que deux cases, et chacune te donne un temps : Fd3 suivra.
> Qg6 | Elle attaque g5... et se met en face du danger.
? Bd3 | Encore ! | L'autre fou. | Si elle prend g2 ? Tg1 et elle ne ressort plus. Elle devra fuir vers h5.
`,
);

export const beatScandinavian = opening(
  {
    id: "beat-scandinavian",
    title: "Battre la scandinave",
    description: "1.e4 d5 2.exd5. Chaque sortie de dame a sa punition : Da5, Dd6, Dd8, les échecs en e5 et e6, et 2...Cf6.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 d5 exd5 Qxd5 Nc3",
  },
  `
# beatscandi-idea | L'idée : gagner des temps, pas la dame | Trois coups gratuits et un grand centre.
> e4 d5 | Il frappe au premier coup, sans rien demander.
? exd5 | Prends. | Le pion e4. | Il devra perdre un temps pour récupérer le pion.
> Qxd5 | Trois joueurs sur quatre.
? Nc3 | Développe avec menace. | Le cavalier dame. | Un temps gagné. Ton pion d avancera ensuite de deux cases, sans opposition.
* g:c3d5
> Qa5 | Elle s'éloigne.
? d4/Nf3 | Prends le centre. | Le pion d, deux cases. | Le seul pion central de l'échiquier est à toi.
q Que faire de cette avance de développement ? | Une avance de temps s'évapore si on ne crée rien. Cf3, Fc4, O-O, puis Ce5 ou d5 : on ouvre avant qu'il ne roque.
+ Sortir les pièces, puis ouvrir le centre
- Chasser la dame à chaque coup
- Échanger les dames au plus vite

# beatscandi-qa5 | Contre 3...Da5 : Ce5 et g4 | La ligne principale, version ambitieuse.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d4 | La vieille retraite. La dame cloue à moitié ton cavalier c3.
> Nf6 | Il se développe.
? Nf3/Bd2/Bc4 | Développe. | Le cavalier roi. | Il vise e5, son futur poste.
> c6 | Une porte de sortie pour la dame.
? Bc4/Ne5/Bd2 | Vise f7. | Le fou f1. | L'autre moitié du plan : fou en c4, cavalier en e5.
> Bf5 | Son bon fou est dehors.
? Ne5/Bd2/O-O | Plante le cavalier. | Au centre. | f7 est attaqué deux fois, et g4 devient possible.
* g:e5f7 g:c4f7
> e6 | Il ferme la diagonale.
? g4 | Chasse son fou ! | Le pion g, deux cases. | Ton cavalier e5 empêche le fou de se poser tranquillement en g6.
> Bg6 | Sa seule bonne case.
? h4 | Menace de l'enfermer. | Le pion h. | h5 gagne le fou s'il ne réagit pas. Plan : De2, Fd2 et O-O-O. Tes pions avancent avec des menaces.

# beatscandi-qa5-bg4 | Contre 3...Da5 et ...Fg4 | Le clouage qui se retourne contre lui.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 | Il cloue ton cavalier. Naturel, et imprudent.
? h3/Bd2 | Demande-lui. | Un petit pion. | S'il échange, tu as les deux fous et b7 est faible.
> Bh5 | Il garde le clouage : la mauvaise décision.
? g4 | Chasse encore. | Le pion g. | Ton roi roquera de l'autre côté : ces pions sont faits pour avancer.
> Bg6 | Il recule.
? Ne5 | Le coup de maître. | Le cavalier, libéré. | Df3, h4 et Cc4 menacent tous à la fois.
> e6 | Il ouvre à sa dame et son fou.
? h4/Bg2/Nc4 | Le pion h arrive. | Deux cases. | h5 enfermera le fou. Il devra affaiblir son aile roi pour le sauver.
q Pourquoi peux-tu avancer g4 et h4 sans danger ? | Il n'a presque rien de développé et sa dame est loin. Ton roi ira en c1, derrière Fd2.
+ Ton roi roquera côté dame et lui est en retard
- Parce que les dames sont échangées
- Parce que ton roi est déjà en g1

# beatscandi-qd6 | Contre 3...Dd6 | La version moderne : ne laisse pas la dame tranquille.
@ e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 | La dame surveille d4 et la diagonale vers h2.
> a6 | Il empêche Cb5 et prépare ...b5.
? g3/Bd3/Be3 | Prends la grande diagonale. | Un petit pion à l'aile roi. | Le fou en g2 visera b7, et Ff4 chassera la dame.
> Bg4 | Il sort son fou.
? Bg2/h3 | Installe le tien. | La case prévue. | b7 est dans le viseur.
> Nc6 | Il presse d4.
? O-O/d5 | Roque : d4 se défend tout seul. | Petit roque. | S'il prend, d4 ouvre les lignes sur son roi. Plan : Ff4, d5, Te1.
@ e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 Bg4 | Le clouage, encore.
? h3 | Même réponse. | Un petit pion. | Il doit choisir entre donner un fou et se faire chasser.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame vise b7. | Paire de fous, avance de développement.
> c6 | Il défend.
? Be3/Bf4 | Prépare le grand roque. | Le fou c1. | O-O-O, Fd3, Ce4 : ta position se joue toute seule.

# beatscandi-checks | Contre ...De5+ et ...De6+ | Un joueur sur trois donne un échec pour rien.
@ e4 d5 exd5 Qxd5 Nc3 Qe5+ | L'échec fait plaisir. Il coûte cher.
? Be2/Nge2 | Pare en développant. | Le fou, devant ton roi. | Son échec t'a aidé, et sa dame sera chassée au prochain coup.
> Bg4 | Il veut échanger ce fou.
? d4 | Chasse la dame en ouvrant ton jeu. | Le pion d. | Encore un temps.
> Bxe2 | Il échange.
? Ngxe2 | Reprends du cavalier. | Le cavalier roi. | Deux cavaliers sortis, un pion au centre, le roque au prochain coup.
> Qa5 | La dame a joué trois fois.
? O-O/Bd2/Bf4 | Roque. | Petit roque. | Compte : quatre pièces actives contre une. Suite : Ff4, d5, Te1.
@ e4 d5 exd5 Qxd5 Nc3 Qe6+ | L'autre échec. La dame bouche son propre pion e.
? Be2 | Même réponse. | Le fou. | La colonne e est à toi : après O-O et Te1, sa dame et son roi seront en ligne.
> Nf6 | Il se développe.
? Nf3/d4 | Développe, prépare O-O. | Le cavalier roi. | Dès que tu as roqué, Te1 attaque la dame à travers ton fou.
> g6 | Sa dame l'empêche de jouer ...e6.
? O-O/d4 | Roque. | Petit roque. | Te1 suit, et ton fou e2 s'écartera au bon moment en découvrant l'attaque sur la dame.

# beatscandi-nf6 | Contre 2...Cf6 | Ne t'accroche pas : prends le centre avec c4.
@ e4 d5 exd5 Nf6 | Il compte reprendre avec le cavalier.
? d4/Nf3/Bb5+ | Occupe le centre. | Le pion d. | Le pion d5 repartira, mais ton centre restera.
> Nxd5 | Il reprend.
? c4/Nf3 | Chasse-le. | Le pion c, deux cases. | Il recule, et tu as deux pions au centre.
> Nb6 | Une case passive.
? Nf3/Nc3 | Développe. | Le cavalier roi. | Il devra attaquer tes pions ou étouffer.
> g6 | Son fou visera d4.
? Nc3/h3/Be2/c5 | Continue. | Le cavalier dame. | c5 pourra chasser le cavalier au bon moment.
> Bg7 | Il presse d4.
? h3/Be3/Be2/c5 | Empêche ...Fg4. | Un petit pion. | Sans ce clouage, d4 est solide. Plan : Fe3, Dd2, Td1 et la poussée d5.
@ e4 d5 exd5 Nf6 d4 Bg4 | La variante portugaise : il attaque ta dame en laissant d5.
? f3/Bb5+/Ne2 | Chasse-le. | Un petit pion. | Oui, f3 affaiblit un peu. Mais tu gagnes un temps après l'autre.
> Bf5 | Il se place.
? g4/Bb5+/c4 | Continue ! | Le pion g. | Il recule encore, et c4 gardera ton pion de plus. Joue vite : il aura du jeu si tu dors.

# beatscandi-autrement | S'il joue autre chose : ...Dd8, ...c6, ...e6, ...e5 | Retraite sage et gambits.
@ e4 d5 exd5 Qxd5 Nc3 Qd8 | Un joueur sur trois rentre à la maison. Solide, mais il n'a rien développé.
? d4/Nf3 | Prends le centre. | Le pion d. | Tu as deux temps d'avance. Développe sans fioritures.
> Nf6 | Il commence enfin.
? Nf3 | Développe. | Le cavalier roi. | Simple.
> Bg4 | Le clouage habituel.
? h3 | Toujours le même remède. | Un petit pion. | S'il prend, ta dame reprend et vise b7. S'il recule en h5, g4 puis Ce5.
@ e4 d5 exd5 c6 | Il offre un pion pour se développer.
? dxc6 | Accepte. | Le pion. | Il aura un peu d'avance, tu as un pion sain.
> Nxc6 | Il reprend.
? Nf3/Bb5/Nc3 | Développe. | Le cavalier roi. | Il cherche ...e5-e4 : tu répondras Fb5 et O-O, puis d3. Le pion de plus reste.
> e5 | Il prend le centre.
? Bb5 | Cloue. | Le fou f1. | Ce qu'on fait toujours contre e5 et c6. Puis O-O et Te1 : e5 tremble.
@ e4 d5 exd5 e6 | Un autre gambit. Prends et rends la vie simple.
? dxe6 | Prends. | Le pion. | Ses pièces sortent, mais il a un pion de moins pour toujours.
> Bxe6 | Il reprend.
? Nf3/d4 | Développe et prépare d4. | Le cavalier roi. | d4, Fe2 ou Fd3, O-O. Rends-lui l'initiative un moment : le pion restera.
@ e4 d5 exd5 e5 | Il ouvre une deuxième colonne.
? dxe6/Nc3/Nf3/Bb5+ | En passant ! | Le pion d5 prend e6. | Ne laisse pas ...e4 et son centre s'installer.

# beatscandi-traps | Pièges à poser et à éviter | La dame clouée en c6, et le duo Fd2-Cd5.
@ e4 d5 exd5 Qxd5 Nc3 Qc6 | Elle vise g2 et se croit maligne. Regarde la diagonale derrière elle.
* happy
? Bb5 | Cloue la dame au roi ! | Le fou f1. | Elle ne peut pas quitter la diagonale. Si elle prend le fou, ton cavalier la prend.
* g:b5e8
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 | Ton fou se cache derrière le cavalier, en face de la dame. Un piège bien rangé.
> c6 | Il ouvre une porte. À temps.
? Bc4/Ne4/Ne5 | Garde la menace d'une découverte. | Le fou f1. | Tout saut du cavalier c3 attaquera la dame a5. Il doit y penser à chaque coup.
* g:d2a5 g:c3d5
> e6 | Il ferme.
? Qe2/Ne5 | Prépare Cd5 ou d5. | La dame, colonne e. | Si son roi traîne au centre, d5 fait sauter toute la structure.
q Et toi, que ne faut-il pas faire contre 3...Da5 ? | b4 offre un pion pour des complications, et chasser sans fin la dame ne développe rien. Le centre d'abord.
+ Courir après la dame au lieu de développer
- Jouer d4
- Roquer
`,
);

export const beatPirc = opening(
  {
    id: "beat-pirc",
    title: "Battre la Pirc et la moderne",
    description: "1.e4 d6 ou 1.e4 g6. Deux plans d'attaque, Fe3 et Dd2 ou f4, et le jeu simple contre les petits coups.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 d6 d4 Nf6 Nc3 g6",
  },
  `
# beatpirc-idea | L'idée : tu as le centre, il a un pari | Il te laisse tout, pour tout reprendre plus tard.
> e4 d6 | Il n'occupe rien. Il observe.
? d4 | Prends ce qu'on te donne. | Le pion d, deux cases. | Deux pions au centre, sans dispute.
> Nf6 | Il attaque e4.
? Nc3 | Défends en développant. | Le cavalier dame. | Ce cavalier va aussi viser d5 et b5.
> g6 | Voilà son arme : le fou en g7, dirigé contre d4.
? Be3/f4/Nf3/h3 | Choisis ton plan. | Le fou devant le pion d, ou le pion f. | Trois écoles : attaquer avec Fe3 et Dd2, écraser avec f4, ou jouer tranquille avec Cf3 et h3.
q Quel est le vrai risque contre cette défense ? | Ses coups ...c5 et ...e5 frappent un centre mal gardé. Développe, puis avance.
+ Avancer les pions avant d'avoir sorti les pièces
- Roquer trop tôt
- Échanger les fous de cases noires

# beatpirc-150 | Fe3 et Dd2 : l'attaque au couteau | Échanger le gardien, ouvrir la colonne h.
@ e4 d6 d4 Nf6 Nc3 g6 Be3 | Le plan le plus facile à retenir. Presque toujours les mêmes coups.
> Bg7 | Neuf joueurs sur dix.
? Qd2/Nf3/h3 | Mets la dame derrière le fou. | Une case. | Cette batterie vise h6 : Fh6 échangera le défenseur de son roi.
* g:d2h6
> O-O | Il roque droit dans l'attaque.
? O-O-O/Nf3/Bh6/h4 | Mets ton roi à l'abri de l'autre côté. | Grand roque. | Maintenant tes pions f, g, h sont libres d'avancer.
> c6 | Il prépare ...b5 : c'est une course.
? f3/h4/Bh6/Kb1 | Consolide avant de charger. | Un petit pion, qui garde e4 et g4. | e4 est solide et ...Cg4 est interdit.
> b5 | Il fonce.
? h4/Bh6/Kb1 | Fonce aussi. | Le pion h, deux cases. | h5, Fh6, puis la colonne h. Tes pièces regardent déjà son roi, les siennes cherchent encore le tien.
q Pourquoi échanger les fous par Fh6 ? | Son fou g7 est à la fois son défenseur et son attaquant. Sans lui, h6 et f6 sont des trous.
+ C'est la pièce qui défend son roi et attaque ton centre
- Pour doubler ses pions
- Parce que ton fou e3 est mauvais

# beatpirc-150-early | S'il joue ...c6 et ...b5 avant de roquer | Ne roque pas dans la gueule du loup : change de plan.
@ e4 d6 d4 Nf6 Nc3 g6 Be3 c6 | Il attend pour roquer et pousse à l'aile dame.
? Qd2/h3/Nf3/f3/a4 | Continue la batterie. | La dame, une case. | Elle reste utile, quel que soit ton roque.
> b5 | Il menace ...b4.
? Bd3/f3/a3 | Soutiens e4 d'avance. | Le fou f1. | Si ...b4, le cavalier va en e2 et e4 ne tombe pas.
> Nbd7 | Il prépare ...e5.
? Nf3/f4 | Développe : cette fois, petit roque. | Le cavalier roi. | Son aile dame a avancé : elle sera faible. Ton roi sera mieux de l'autre côté.
> Bg7 | Il se complète.
? Bh6/O-O | Échange quand même. | Le fou, vers h6. | Plan : O-O, puis a4 ! Ses pions b5 et c6 deviennent des cibles.
@ e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 Ng4 | Il attaque ton fou. Un joueur sur trois.
? Bg5 | Garde-le. | Une case, plus loin. | Il a joué deux fois son cavalier pour rien.
> h6 | Il insiste.
? Bh4 | Recule sur la diagonale. | Une case de plus. | Et h3 ou f3 va chasser ce cavalier. Son aile roi est percée avant même le roque.

# beatpirc-austrian | L'attaque autrichienne : f4 | Trois pions en front. La plus ambitieuse.
@ e4 d6 d4 Nf6 Nc3 g6 | Si tu aimes avancer, voici l'autre plan.
? f4/Be3/Nf3 | Un troisième pion. | Le pion f, deux cases. | L'idée tient en un coup : e5 !
* y:e5
> Bg7 | Il se place.
? Nf3 | Développe avant de pousser. | Le cavalier roi. | e5 trop tôt laisserait des trous. Il faut des pièces derrière.
> O-O | La suite la plus jouée.
? Bd3/Be2/Be3 | Soutiens e4, vise h7. | Le fou f1. | Derrière le mur, l'attaque se prépare.
> Nc6 | Il attaque d4. Le bon plan.
? e5/O-O | Avance maintenant ! | Le pion e. | Son cavalier est chassé et son fou g7 ne voit plus rien.
> dxe5 | Il échange.
? fxe5 | Reprends vers le centre. | Le pion f. | Et la colonne f s'ouvre pour ta tour.
> Nh5 | Il cherche une case.
? Ne2/Be3 | Regroupe-toi. | Le cavalier dame soutient d4. | c3 suivra. Plan : O-O, De1-h4 et g4 pour ce cavalier au bord.

# beatpirc-austrian-c5 | L'autrichienne contre ...c5, ...Fg4 et ...c6 | Il frappe tôt : réponds avec un échec.
@ e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 | Un joueur sur cinq. Il compte sur ...Da5 si tu prends.
? Bb5+/dxc5 | Un échec qui dérange. | Le fou f1. | Quoi qu'il interpose, une de ses pièces sera mal placée.
> Nc6 | Il bloque.
? dxc5/d5 | Prends maintenant. | Le pion c5. | Le cavalier c6 est cloué, et tes pièces sortent plus vite.
> O-O | Il laisse le pion pour roquer.
? O-O | Roque aussi. | Petit roque. | Tu as un pion et le centre. S'il prend c5 du pion d, l'échange des dames te va très bien.
@ e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 Bg4 | Il veut échanger le défenseur de d4.
? Be3/h3/Be2/Bc4 | Soutiens d4 d'abord. | Le fou c1. | Puis h3 : il devra donner sa paire de fous.
> Nfd7 | Il ouvre à son fou g7.
? Be2/h3/Qd2 | Développe et décloue. | L'autre fou. | Plan : O-O, Dd2, f5. Il n'a toujours pas touché ton centre.
@ e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 c6 | Un coup trop calme.
? O-O/e5 | Roque, puis attaque. | Petit roque. | De1-h4, f5, Fh6 : c'est le schéma. Lui n'a pas encore de contre-jeu.

# beatpirc-modern | Contre la moderne : 1.e4 g6 | Il retarde le cavalier f6. Prends encore plus.
@ e4 g6 | Le fou d'abord, le cavalier plus tard... ou jamais.
? d4/Nf3/Nc3 | Le centre, toujours. | Le pion d. | Aucun cavalier n'attaque e4 : tu es encore plus libre.
> Bg7 | Il vise d4.
? Nc3/Nf3/f4 | Développe. | Le cavalier dame. | c3 serait solide, mais le cavalier fait plus.
> d6 | La même famille que la Pirc.
? Be3/Nf3/f4 | La même recette. | Le fou c1. | Dd2, puis Fh6. S'il ne joue jamais ...Cf6, la charge h4-h5 est encore plus forte.
> a6 | Il prépare ...b5.
? Qd2/Nf3/h4/a4 | Continue. | La dame derrière le fou. | Ne réponds pas à chaque petit coup : construis.
> b5 | Il gagne de l'espace.
? O-O-O/f3/Nf3/h4/a4 | Choisis ton camp. | Grand roque possible, ou petit développement. | Garde l'initiative : f3, h4-h5. Ses pièces dorment encore sur la première rangée.
q Il a joué ...g6, ...Fg7, ...d6, ...a6, ...b5 sans sortir un cavalier. Que faire ? | Compter les pièces développées. Quand il en a une et toi quatre, on ouvre des lignes.
+ Ouvrir une ligne, par h4-h5 ou e5
- Bloquer le centre et attendre
- Échanger toutes les pièces

# beatpirc-modern-other | La moderne : ...c6 et ...d5, ...e6, ...d5 | Trois façons de quitter le schéma.
@ e4 g6 d4 Bg7 Nc3 c6 | Il prépare ...d5 : une Caro-Kann avec le fou en g7.
? f4/Nf3/Be3/Bc4 | Prends toute la place. | Le pion f. | S'il pousse ...d5, tu fermes la porte au nez de son fou.
> d5 | Le voici.
? e5 | Ferme. | Le pion e. | Son fou g7 regarde maintenant ses propres murs.
* r:g7
> h5 | Il empêche g4.
? Nf3/Be3/h3 | Développe. | Le cavalier roi. | Fe3, h3 et g4 plus tard : tu as l'espace, il n'a pas de rupture.
@ e4 g6 d4 Bg7 Nc3 e6 | Il se fait des trous en f6 et h6.
? Be3/h4/Nf3/Bf4 | Vise h6. | Le fou c1. | Dd2 et Fh6 : quand ce fou partira, toutes ses cases noires seront nues.
> Ne7 | Il se développe sans gêner g7.
? Qd2/h4/Nf3 | La batterie. | La dame. | Puis h4-h5, O-O-O.
@ e4 g6 d4 d5 | Une scandinave retardée, avec un trou en f6.
? exd5/e5 | Prends. | Le pion e. | Et sa dame va se faire chasser.
> Qxd5 | Elle sort et attaque d4.
? Nf3 | Protège d4 sans te presser. | Le cavalier roi. | Cc3 vient ensuite, avec un temps de plus que d'habitude.

# beatpirc-autrement | Contre 1...d6 sans ...g6 | ...e5, ...e6, ...c6 : jouer simple et large.
@ e4 d6 d4 e5 | Un joueur sur cinq. Il espère l'échange des dames ou te surprendre.
? Nf3/dxe5/Nc3/Bc4 | Garde la tension en développant. | Le cavalier roi. | Tu entres dans une Philidor : plus d'espace pour toi.
> exd4 | Il lâche le centre.
? Nxd4 | Reprends. | Le cavalier. | Cc3, Fe2 ou Fc4, O-O : chaque pièce a sa bonne case.
@ e4 d6 d4 e6 | Tout petit. Il attend.
? Nf3/Bd3/Nc3/c4 | Développe. | Le cavalier roi. | Contre un camp serré, garde les pièces : les échanges le soulagent.
> Be7 | Il se développe derrière sa ligne.
? Bd3/Nc3/c4/Bc4 | Prépare le roque. | Le fou f1. | O-O, Te1, c3 ou c4, puis e5 quand il aura joué ...Cf6.
@ e4 d6 d4 Nf6 Nc3 c6 | La défense tchèque : ...Da5 est l'idée.
? f4/Nf3/a4/Be3 | Prends l'espace. | Le pion f. | Il n'a pas ...g6 : f5 et e5 sont à toi.
> Qa5 | Il cloue ton cavalier et attaque e4.
? Bd3/Qf3/e5 | Protège e4. | Le fou f1. | Cf3 et O-O suivent, et sa dame n'a rien à prendre.
> e5 | Sa seule rupture.
? Nf3 | Développe et laisse-le prendre. | Le cavalier roi. | S'il échange en d4, ton cavalier s'installe au centre et la colonne f t'attend.

# beatpirc-autrement-2 | Petits coups et mauvais cavaliers | ...Cc6, ...Cbd7, ...Fg4 et ...e5.
@ e4 d6 d4 Nf6 Nc3 Nc6 | Le cavalier se met devant son pion c.
? d5/Nf3/Nge2 | Chasse-le. | Le pion d avance. | Un temps gagné et de l'espace.
> Ne5 | Il s'aventure.
? f4 | Chasse encore. | Le pion f. | Trois coups de cavalier, zéro développement.
> Ng6 | Le voilà en exil.
? Nf3/Be3/Bd3 | Développe. | Le cavalier roi. | f5 ou e5 le dérangera encore. Ton centre avance avec des temps.
@ e4 d6 d4 Nd7 | Il bouche son propre fou.
? Nf3/Nc3/f4 | Développe. | Le cavalier roi. | Il prépare ...e5 : ton cavalier l'attend.
> Ngf6 | Il attaque e4... sans voir la réponse.
? e5 | Avance ! | Le pion e. | Le cavalier d7 gêne sa retraite. S'il recule en g8, il y a mieux encore.
> Ng8 | Il rentre à l'écurie.
? e6 | Et encore ! | Le pion e, une case de plus. | S'il prend, Cg5 vise e6 et f7 : son roi est étouffé.
@ e4 d6 d4 Nf6 Nc3 Bg4 | Un clouage qui n'en est pas un.
? f3/Be2/Qd3/Nge2 | Chasse-le. | Un petit pion. | Il recule, et g4 gagnera encore de l'espace.
@ e4 d6 d4 Nf6 Nc3 e5 | Il propose l'échange des dames.
? Nf3/dxe5/Nge2 | Refuse poliment. | Le cavalier roi. | Tu gardes les dames et le centre. Prendre en e5 est jouable aussi : son roi ne roquera plus.

# beatpirc-traps | Pièges à poser et à éviter | f7 mal gardé, et le pion e4 empoisonné.
@ e4 g6 d4 Bg7 Nf3 d6 Bc4 | Un développement tout simple. Il cache deux pièges.
> Bg4 | Il cloue... en oubliant f7.
* happy
? Bxf7+ | Prends ! | Le fou se sacrifie. | Le roi doit sortir.
> Kxf7 | Il prend.
? Ng5+ | Le cavalier part avec échec. | Une fourchette avec ta dame. | La diagonale s'ouvre sur le fou g4 : tu le reprends au coup suivant, avec un pion de plus.
* g:d1g4 g:g5f7
@ e4 g6 d4 Bg7 Nf3 d6 Bc4 Nd7 | L'autre faute : il enferme sa dame et f7.
? Bxf7+ | Encore ! | Même case. | S'il prend, Cg5+ puis Ce6 enferme sa dame.
> Kxf7 | Il ne résiste pas.
? Ng5+ | En avant. | Le cavalier. | Quoi que fasse le roi, e6 est à toi.
> Ke8 | Il rentre.
? Ne6 | La dame est prise au piège. | Le cavalier entre. | Ses propres pièces lui bouchent toutes les sorties.
q Et toi, quel oubli te coûterait un pion ? | Si le cavalier c3 est chassé par ...b4 et que rien d'autre ne garde e4, ...Cxe4 gagne un pion. D'où f3 ou Fd3.
+ Laisser e4 défendu par le seul cavalier c3 quand ...b4 arrive
- Jouer h3
- Mettre la dame en d2
`,
);

export const kingsIndianAttack = opening(
  {
    id: "kings-indian-attack",
    title: "L'attaque est-indienne",
    description: "d3, Cd2, Cgf3, g3, Fg2, O-O, puis e5 : une seule mise en place contre la française, la sicilienne et la Caro-Kann.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e6 d3 d5 Nd2",
  },
  `
# kia-e4-idea | L'idée : une maison, puis une charge | Sept coups connus d'avance. Ensuite, e5 et l'aile roi.
> e4 e6 | Tu connais la française par cœur ? Lui aussi. Emmène-le ailleurs.
? d3 | Un pas de côté. | Un petit pion central. | Tu gardes e4 sans rien ouvrir. Objectivement c'est égal ; en pratique, tu connais les plans.
> d5 | Il prend le centre.
? Nd2 | Garde e4 et évite l'échange des dames. | Le cavalier dame, vers d2. | S'il prend e4, ton pion d reprend et ta dame n'a pas à bouger.
> c5 | Il occupe l'espace.
? Ngf3/g3 | Développe. | Le cavalier roi. | La maison se construit : g3, Fg2, O-O, Te1.
q Quel est le coup que tout cela prépare ? | e5 prend f6 à son cavalier et coupe son armée en deux. Tes pièces passent alors à l'aile roi.
+ La poussée e5
- La poussée b4
- L'échange en d5

# kia-e4-french | Contre la française : la mise en place | Te1, e5, Cf1, h4 : l'ordre compte.
@ e4 e6 d3 d5 Nd2 c5 Ngf3 Nc6 | Il se développe naturellement.
? g3/Be2 | Prépare le fianchetto. | Un petit pion. | Le fou ira en g2, derrière e4.
> Nf6 | Il attaque e4.
? Bg2 | Le fou à sa place. | Une case. | Il soutient e4 et gardera ton roi.
> Be7 | Il prépare le roque.
? O-O | Toi aussi. | Petit roque. | Ton roi est en sûreté pour toute la partie.
> O-O | Le roi noir se met là où tu vas attaquer.
? Re1/e5/Qe2 | Appuie e4 et e5. | La tour, une case. | Tout est prêt pour la poussée.
> b5 | Il court à l'aile dame.
? e5 | Maintenant ! | Le pion e. | f6 n'est plus une case pour ses pièces. Son roi perd son meilleur défenseur.
> Nd7 | Il recule.
? Nf1/h4 | Le cavalier change d'aile. | Celui de d2, une case en arrière. | Il va en h2 puis g4, ou en e3. C'est le trajet à retenir.
* g:f1h2 g:h2g4

# kia-e4-attack | L'attaque : h4-h5, Cg4, Ff4 | Comment on gagne avec le pion en e5.
@ e4 e6 d3 d5 Nd2 c5 Ngf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7 Nf1 | La position type. Il attaque à gauche, toi à droite.
> a5 | Il avance vite.
? h4/Bf4 | Lance le pion h. | Deux cases. | Il ira en h5 puis h6 pour affaiblir les cases noires.
> b4 | Il continue.
? Bf4/N1h2 | Surprotège e5. | Le fou c1. | Tant que e5 tient, ton attaque dure. C'est le clou qui porte le tableau.
> a4 | Encore.
? a3/N1h2/Ne3 | Ralentis-le un instant. | Un petit pion à l'aile dame. | Un seul coup de défense, pour bloquer les lignes. Ensuite, retour à l'attaque.
q Pourquoi son attaque à l'aile dame est-elle moins dangereuse ? | Il peut gagner un pion là-bas. Toi, tu vises le roi : à vitesse égale, le roi pèse plus lourd.
+ Ton roi n'est pas de ce côté, le sien si
- Parce qu'il a moins de pièces
- Parce que son fou est cloué

# kia-e4-bd6 | S'il joue ...Fd6 ou ...g6 | Quand e5 est surveillé, change de rythme.
@ e4 e6 d3 d5 Nd2 c5 Ngf3 Nc6 g3 Bd6 | Le fou surveille e5. Trois joueurs sur dix.
? Bg2 | Continue ta maison. | Le fou f1. | Rien ne presse.
> Nge7 | Il garde f6 libre pour ...f5.
? O-O | Roque. | Petit roque. | Tu finis d'abord.
> O-O | Lui aussi.
? Re1/c3/Nh4 | Regarde e6 et e5. | La tour. | Sur la colonne e, elle a de l'avenir dès qu'un pion bouge.
> Ng6 | Encore un gardien de e5.
? exd5 | Alors on ouvre ! | Prends d5. | Puisque e5 est bien gardé, on change : d4 vient ensuite, contre un pion isolé possible.
> exd5 | Il reprend.
? d4 | Frappe. | Le pion d. | Cb3 suivra. Tes pièces sont prêtes, sa colonne e ne l'est pas.
@ e4 e6 d3 d5 Nd2 c5 Ngf3 Nc6 g3 g6 Bg2 Bg7 O-O Nge7 Re1 | Il met son fou face au tien. Solide.
> O-O | Il roque.
? c3/e5/h4 | Limite son fou. | Un petit pion. | Il ferme sa diagonale. Ensuite e5 et d4, ou h4 selon son humeur.

# kia-e4-sicilian | Contre la sicilienne avec ...e6 | 1.e4 c5 2.Cf3 e6 3.d3 : la même maison.
@ e4 c5 Nf3 e6 | Avec ...e6, son fou c8 est enfermé : c'est le moment idéal pour ce système.
? d3/d4/Nc3/c3 | Ferme le jeu. | Un petit pion. | Il s'attendait à d4 et à sa théorie.
> Nc6 | Il développe.
? g3/c3 | La maison. | Un petit pion à l'aile roi. | Fg2, O-O, Te1 : tu connais.
> d5 | Il prend l'espace.
? Nbd2/Qe2 | Garde e4. | Le cavalier dame. | Et voilà exactement la position de la française. Deux ouvertures, un seul plan.
@ e4 c5 Nf3 Nc6 d3 g6 | S'il joue ...g6, la diagonale est occupée.
? g3/c3/Be2 | Fais pareil. | Un petit pion. | Sans ...e6, l'attaque e5 est moins forte : on joue autrement.
> Bg7 | Face à face.
? Bg2 | Le fou. | Une case. | Symétrie des ailes.
> d6 | Il tient e5.
? O-O/c3 | Roque. | Petit roque. | Plan : c3, Te1, a4, puis d4 au centre ou h3, Fe3 et d4. Position égale, sans théorie.

# kia-e4-caro | Contre la Caro-Kann | 2.d3 et la dame qui ne s'échange pas.
@ e4 c6 | Le système marche ici aussi.
? d3/d4/Nc3 | La maison. | Un petit pion. | Son ...c6 ne lui sert plus à grand-chose.
> d5 | Naturel.
? Nd2 | Garde e4. | Le cavalier dame. | Toujours lui, toujours là.
> dxe4 | Six joueurs sur dix échangent.
? dxe4 | Reprends. | Le pion d. | Ton pion e4 est seul au centre : léger avantage.
> Nf6 | Il l'attaque.
? Ngf3 | Développe : il est déjà gardé. | Le cavalier roi. | Fc4 ou Fd3, O-O, De2, puis e5. Inutile de jouer g3 ici : ton fou a mieux.
@ e4 c6 d3 d5 Nd2 e5 | Il prend tout le centre.
? Ngf3 | Attaque e5. | Le cavalier roi. | Il doit le défendre, et tu gagnes le temps de choisir.
> Bd6 | Il défend.
? g3/d4/Qe2/Be2 | Le fianchetto. | Un petit pion. | Fg2, O-O, Te1. Ou bien d4 tout de suite, plus tranchant et un peu meilleur.
> Nf6 | Il se développe.
? Bg2 | En place. | Le fou. | Plan : O-O, Te1, puis exd5 ou d4 pour presser e5.

# kia-e4-reversed | La même maison par 1.Cf3 | Un Est-Indien avec les blancs et un temps de plus.
> Nf3 d5 | On peut aussi arriver à la maison par la porte du jardin.
? g3/d4/c4 | Prépare le fou. | Un petit pion à l'aile roi. | Tu ne montres pas encore ton centre.
> c5 | Il en prend beaucoup.
? Bg2 | Vise d5. | Le fou. | Il regarde déjà le centre à distance.
> Nc6 | Il soutient.
? O-O/d4 | Roque. | Petit roque. | Tu es prêt avant lui.
> e5 | Trois pions au centre. Tu joues une est-indienne, avec un temps de plus.
? d3/c4 | Freine-le. | Un petit pion. | Il ne passera pas en e4, et toi tu prépares la tienne.
> Nf6 | Il développe.
? e4 | Frappe. | Le pion e, deux cases. | S'il ferme par ...d4, tu connais le plan de l'est-indienne : a4, Ca3-c4, Ch4 et f4.
> d4 | Il ferme.
? a4/Na3/Nh4/Nbd2 | Réserve c4 à ton cavalier. | Le pion a. | Ca3-c4 suivra, sans être chassé par ...b5. Et f4 plus tard, à l'aile roi.

# kia-e4-autrement | S'il joue autre chose | ...dxe4, ...d4, ...b6, ...c6 et 1...e5.
@ e4 e6 d3 d5 Nd2 dxe4 | Il échange tout de suite. Un joueur sur cinq.
? dxe4 | Reprends. | Le pion d. | Les dames restent, et ton pion e4 mène le centre.
> Nf6 | Il l'attaque.
? Ngf3 | Développe. | Le cavalier roi. | Fd3, De2, O-O puis e5. Change de maison : ici le fou est mieux en d3 ou c4.
@ e4 e6 d3 d5 Nd2 d4 | Il pousse. Son pion d4 est fixe : c4 est à ton cavalier.
? Ngf3/c3/Be2/f4 | Attaque d4. | Le cavalier roi. | Puis Cc4, a4, g3 et f4 si besoin.
> c5 | Il le soutient.
? e5/g3/Nc4/a4 | Libère e4. | Le pion e. | Ton cavalier d2 aura e4 ou c4 : deux belles cases d'un coup.
@ e4 e6 d3 b6 | Il ne prend rien : alors oublie la maison !
? d4/g3/Nf3 | Prends le centre. | Le pion d avance encore. | Un temps perdu, mais tout le centre. Il ne faut pas être prisonnier de son système.
> Bb7 | Il attaque e4.
? Nc3/Bd3/Nd2 | Défends. | Le cavalier dame. | Cf3, Fd3, O-O : le jeu classique, avec l'espace.
@ e4 e6 d3 c6 | Encore un petit coup.
? d4/c3/Nf3/Nd2 | Même remarque. | Le pion d. | Il a joué ...e6 et ...c6, tu as joué d3-d4 : personne n'a gagné de temps, et tu as le centre.

# kia-e4-traps | Pièges à éviter, motif à poser | L'échange des dames, e5 abandonné, et le sacrifice en h7.
@ e4 e6 d3 d5 Nf3 dxe4 dxe4 Qxd1+ Kxd1 | Le mauvais ordre : Cf3 trop tôt. Les dames partent, ton roque aussi. Égal, mais l'attaque s'envole.
@ e4 e6 d3 d5 | Reprends au même endroit.
? Nd2/Qe2/exd5 | Quel coup jouer avant Cf3 ? | Défends e4 avec une pièce. | Voilà le bon ordre : si ...dxe4, dxe4, la colonne d est bouchée et les dames restent.
> Nf6 Ngf3 Be7 g3 O-O Bg2 c5 O-O Nc6 Re1 Qc7 | Il vise e5 avant que tu n'y sois.
? e5/Qe2 | Avance quand même. | Le pion e. | La tour e1 et le cavalier f3 le gardent. Ce sera assez.
> Nd7 | Il attaque e5 une troisième fois.
? Qe2 | Et toi, tu le défends une troisième fois. | La dame, une case. | Compte toujours attaquants et défenseurs sur e5 avant d'envoyer le cavalier d2 en f1.
q Quand e5 est pris et que ses pièces sont à l'aile dame, quel sacrifice faut-il chercher ? | Avec Cg5, Dh5 et un fou qui vise h7 ou f6, le roque noir manque de défenseurs. Cherche aussi Cf6+ depuis g4.
+ Un sacrifice en h7 ou en f6 contre le roi
- Un sacrifice en a7
- Un sacrifice en b5
`,
);
