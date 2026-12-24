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
