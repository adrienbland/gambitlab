/** More defences for Black against 1.e4 (and set-ups good against everything). Format: see build.ts. */
import { opening } from "./build";

const nimzowitsch = opening(
  {
    id: "nimzowitsch",
    title: "La défense Nimzowitsch",
    description: "1.e4 Cc6, et ...d5 au coup suivant. Très peu de théorie, des positions neuves : avance, échange, 3.Cc3, 2.Cf3 et même 1.d4.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 Nc6 d4 d5",
  },
  `
# nimzowitsch-idea | L'idée : ...Cc6 puis ...d5 | Attaquer d4 et e4 avant que le centre soit posé.
> e4 | Un cavalier au premier coup, quand tout le monde pousse un pion. Aaron Nimzowitsch aimait surprendre.
? Nc6 | Vise d4 et e5. | Le cavalier dame. | Il attaque déjà la case où le pion blanc veut aller.
> d4 | Il prend le centre, naturellement.
? d5 | Attaque-le aussitôt. | Le pion d, deux cases. | e4 est attaqué, d4 est visé. Il doit décider au troisième coup.
* g:c6d4 g:d5e4
> exd5 | La réponse la plus simple.
? Qxd5 | Reprends. | La dame. | Contrairement à la scandinave, elle vise d4 avec le cavalier : le chasser coûtera un pion.
> Nf3 | Il défend d4.
? e5/Bg4 | Frappe encore d4. | Le pion e, deux cases. | Le pion d4 est attaqué trois fois. Le centre se vide, tu n'as aucun retard.
q Quel est le défaut du cavalier en c6 ? | On ne peut pas jouer ...c5 ni ...c6 facilement. Il faut donc attaquer le centre avec des pièces, et vite.
+ Il bloque le pion c, si utile dans les autres défenses
- Il est mal placé pour attaquer d4
- Il empêche le petit roque

# nimzowitsch-exchange | L'échange en d5 : jeu de pièces | 3.exd5 Dxd5 4.Cf3 e5 et le clouage en b4.
@ e4 Nc6 d4 d5 exd5 Qxd5 Nf3 e5 | Il a deux bonnes idées : chasser la dame ou prendre e5.
> Nc3 | Il chasse la dame... croit-il.
? Bb4 | Cloue l'attaquant. | Le fou f8 sort loin. | La dame reste au centre. Tes pièces sortent toutes avec une menace.
> Bd2 | Il casse le clouage : ta dame est de nouveau attaquée.
? Bxc3 | Échange l'attaquant. | Prends le cavalier. | Tu donnes un fou pour garder ta dame au centre et du temps.
> Bxc3 | Il reprend et vise e5.
? e4/Nge7/Bg4 | Ferme sa diagonale en chassant l'autre pièce. | Le pion e avance. | Le cavalier f3 doit partir, et le fou c3 bute sur d4.
> Ne5 | Il s'installe.
? Nxe5 | Échange-le. | Prends. | Ce cavalier était sa seule pièce active.
> dxe5 | Il reprend.
? Ne7 | Développe et soutiens d5. | Le cavalier roi, une case devant le roi. | Plan : ...Ff5, ...O-O-O ou ...O-O, et la pression sur e5. Sa paire de fous le rend un peu mieux.

# nimzowitsch-advance | L'avance : 3.e5 Ff5 | Une Caro-Kann où le cavalier est déjà dehors.
@ e4 Nc6 d4 d5 e5 | Le plus fréquent : trois joueurs sur cinq. Il gagne de l'espace et ferme le centre.
? Bf5/f6 | Sors le bon fou avant ...e6. | Le fou c8, deux cases. | La règle de la Caro-Kann vaut ici aussi : le fou d'abord, la porte ensuite.
> Nf3 | Il se développe.
? e6 | Ferme la porte. | Un petit pion. | Solide. Ton camp n'a pas de mauvaise pièce.
> c3 | Il soutient d4.
? f6/a6 | Attaque la pointe de la chaîne. | Le pion f, une case. | Ici, on ne peut pas viser d4 par ...c5 : on frappe la tête, e5.
> Bb5 | Il cloue le cavalier qui attaque e5.
? Ne7/Nge7/a6 | Défends sans doubler tes pions. | Le cavalier roi soutient l'autre. | Puis ...a6, ...Dd7 et ...O-O-O. e5 va devoir s'échanger.
q Où attaquer la chaîne blanche dans cette ouverture ? | Le cavalier c6 bloque le pion c : ...f6 remplace ...c5. Après l'échange, ton cavalier et tes tours auront e5 et la colonne f.
+ À la tête, par ...f6
- À la base, par ...c5 tout de suite
- Nulle part, on attend

# nimzowitsch-f6 | L'avance : 3...f6 tout de suite | Frapper e5 avant même de sortir le fou.
@ e4 Nc6 d4 d5 e5 f6 | La version directe. Il doit répondre maintenant, sans livre pour l'aider.
> f4 | Le plus solide : il soutient sa pointe.
? Bf5/Nh6 | Profite de la case qu'il a oubliée. | Le fou c8. | Son pion f4 bouche son propre fou c1 et laisse e4 sans garde.
> Nf3 | Il se développe.
? e6/Nh6 | Consolide. | Un petit pion. | Ensuite ...Ch6 et ...Fe7 : toutes tes pièces ont une case.
> c3 | Il soutient d4.
? Nh6 | Le cavalier passe par le bord. | Vers f7 ou f5. | De f7, il attaquera encore e5. Puis ...Fe7 et ...O-O.
@ e4 Nc6 d4 d5 e5 f6 Nf3 | Souvent il défend avec le cavalier.
? Bg4 | Cloue le défenseur. | Le fou c8 va plus loin. | e5 est attaqué deux fois, et l'un de ses gardiens est cloué.
> Be2 | Il casse le clouage.
? fxe5/e6/Bxf3 | Ouvre la colonne f. | Prends en e5. | S'il reprend avec le cavalier, l'échange te libère. S'il reprend du pion, e5 est faible.
@ e4 Nc6 d4 d5 e5 f6 exf6 | Il échange la tension : tu respires.
? exf6/Nxf6 | Reprends en ouvrant ton fou. | Le pion e7. | Centre égal, colonne e ouverte. ...Fd6 et ...Cge7 : tu n'as aucun problème.

# nimzowitsch-nc3 | 3.Cc3 : il laisse le pion | ...dxe4 et le saut du cavalier en e5.
@ e4 Nc6 d4 d5 Nc3 | Il défend e4, mais plus rien ne soutient d4.
? dxe4 | Prends. | Le pion d5. | Et regarde bien d4 : ta dame le voit maintenant.
> Nxe4 | L'erreur la plus fréquente ! Il oublie d4.
? Qxd4 | Mange le pion. | La dame. | Un pion central entier. Si Fd3, ...Cb4 ou un simple recul de la dame suffit.
@ e4 Nc6 d4 d5 Nc3 dxe4 d5 | Le bon coup : il chasse ton cavalier.
? Ne5/Nb8 | Saute au centre. | Vers e5. | De là, il peut aller en g6. Le recul en b8 est aussi très jouable.
> Qd4 | Il attaque le cavalier et e4.
? Ng6 | Range-le près du roi. | L'aile roi. | Ne t'accroche pas au pion e4 : rends-le et développe-toi.
> Qxe4 | Il reprend.
? Nf6 | Gagne un temps sur la dame. | Le cavalier roi. | Sa dame a joué deux fois. Ensuite ...a6, ...e6 ou ...c6 attaquent le pion d5.
q Que faire si 3.Cc3 dxe4 4.f3 ? | Comme d4 n'est plus soutenu, ...Dxd4 prend un pion avec un gain net. Le gambit Blackmar ne marche pas ici.
+ ...Dxd4, tout simplement
- ...exf3, par politesse
- ...f5, pour garder e4

# nimzowitsch-nf3 | 2.Cf3 : la partie de positions | ...d6, ...Cf6, ...Fg4 : presser d4 avec les pièces.
@ e4 Nc6 Nf3 | Un joueur sur trois attend. Tu peux aussi revenir à 2...e5, et c'est une partie du roi classique.
? d6/e5 | Garde ton originalité. | Un petit pion. | Il ouvre la diagonale du fou c8, qui vise le cavalier f3.
> d4 | Il occupe le centre.
? Nf6 | Attaque e4. | Le cavalier roi. | Toujours la même méthode : les pièces d'abord.
> Nc3 | Il défend e4.
? Bg4/e5/e6/g6 | Cloue le gardien de d4. | Le fou c8. | d4 n'a plus que la dame. Les blancs restent un peu mieux, mais le jeu est à toi.
> Be3 | Il renforce d4.
? e5/a6 | Frappe d4. | Le pion e, deux cases. | Il doit fermer le centre ou échanger.
> d5 | Il ferme.
? Ne7 | Recule vers l'aile roi. | Devant ton roi. | Direction g6, puis f4. Plan : ...Cg6, ...Fe7, ...O-O et ...Ch5-f4.
* g:e7g6 g:g6f4

# nimzowitsch-traps | Les pièges à poser | d4 est toujours moins gardé qu'il n'y paraît.
@ e4 Nc6 d4 d5 exd5 Qxd5 Nc3 | Il chasse la dame comme dans une scandinave. Mauvaise ouverture !
* happy
? Qxd4 | Ne recule pas : regarde d4. | La dame prend. | Un pion gratuit. Voilà la différence avec la scandinave.
> Qxd4 | Il échange.
? Nxd4 | Reprends. | Le cavalier. | Et ...Cxc2+ est déjà une menace.
> Be3 | Il attaque ton cavalier et oublie c2.
? Nxc2+ | Fourchette. | Un échec du cavalier. | Le roi, la tour a1 et le fou e3 : il ne sauvera pas tout.
@ e4 Nc6 d4 d5 e5 Bf5 Bd3 | Il propose l'échange des fous. Tentant pour lui, coûteux.
? Nxd4 | Compte les défenseurs de d4. | Le cavalier c6 prend. | Le fou d3 coupe la dame de d4 ! Encore un pion.
> Bxf5 | Il prend ton fou.
? Nxf5 | Reprends et recule en même temps. | Le même cavalier. | Tout est défendu et tu as un pion net.
q Pourquoi 3.exd5 Dxd5 4.Cc3 est-il une erreur ici ? | Dans la scandinave, d4 n'est pas encore joué. Ici, le pion d4 est attaqué par la dame et le cavalier.
+ La dame n'a pas à reculer : elle prend d4
- Le cavalier c3 est cloué
- La dame donne mat en g2

# nimzowitsch-autrement | S'il ne joue ni d4 ni Cf3 | 2.Fc4, 2.Cc3, 2.f4, 2.Fb5.
@ e4 Nc6 Bc4 | Le fou vise f7. Il n'y a encore rien à attaquer.
? Nf6/e6/e5 | Attaque e4. | Le cavalier roi. | Il doit défendre avant de rêver.
> d3 | Il défend.
? d5/e6/e5 | Prends le centre avec un temps. | Le pion d, deux cases. | Le fou c4 sera attaqué deux fois. Il échange, et tu es à l'aise.
> exd5 | Il échange.
? Nxd5 | Reprends. | Le cavalier. | ...Ff5, ...e6 ou ...g6 suivent. Aucun problème d'ouverture.
@ e4 Nc6 Nc3 | Il empêche ...d5. Change de plan.
? e5 | Occupe le centre autrement. | Le pion e, deux cases. | Te voilà dans une viennoise saine, sans risque.
> Bc4 Nf6 d3 | Il protège e4.
? Na5/Bb4/Bc5 | Va chercher le fou. | Le cavalier au bord, avec un but. | Il échange ou il recule : dans les deux cas, f7 est tranquille.
@ e4 Nc6 f4 | Trois pions en deux coups. Ouvre le jeu.
? d5 | Frappe tout de suite. | Le pion d, deux cases. | Son roi est déjà un peu nu : plus le centre s'ouvre, mieux c'est pour toi.
> exd5 | Il prend.
? Qxd5 | Reprends. | La dame. | Si Cc3, donne échec en e6 : la colonne e est ouverte sur son roi.
> Nc3 | Il chasse.
? Qe6+ | Recule avec échec. | Sur la colonne e. | Il doit bloquer son propre développement. Ensuite ...Cd4 ou ...Cf6.

# nimzowitsch-d4 | Le même coup contre 1.d4 | 1.d4 Cc6 : un seul début à apprendre ?
> d4 | Tu peux garder ton cavalier fétiche contre 1.d4, si tu acceptes un peu moins d'espace.
? Nc6 | Vise d4 et e5. | Le cavalier dame. | La défense Mikenas. S'il pousse e4, tu retrouves tes lignes avec ...d5.
> c4 | Le plus joué.
? e5 | Attaque d4. | Le pion e, deux cases. | Il ne peut pas tout garder : il doit avancer ou prendre.
> d5 | Il avance.
? Bb4+/Nce7 | Donne échec avant de bouger le cavalier. | Le fou f8. | Ce fou serait enfermé par ...d6. Le voilà dehors.
> Bd2 | Il s'interpose.
? Bxd2+ | Échange le fou gênant. | Prends. | Tes pions iront sur cases noires : ce fou n'avait pas d'avenir.
> Qxd2 | Il reprend.
? Nce7 | Recule maintenant. | Devant le roi. | Plan : ...d6, ...Cf6, ...O-O et ...Cg6, puis ...f5. Une est-indienne sans mauvais fou.
@ d4 Nc6 d5 | Il chasse tout de suite.
? Ne5/Nb8 | Reste actif. | Vers le centre. | Il veut te faire perdre des temps. Fais-lui dépenser les siens.
> e4 | Il s'étend.
? e6/Ng6/d6 | Attaque d5. | Un petit pion. | Son centre est grand, mais toutes ses pièces dorment encore.
`,
);

const owen = opening(
  {
    id: "owen",
    title: "Owen et défense anglaise : ...b6",
    description: "1...b6 contre e4 et 1...e6 2...b6 contre d4 : le fou b7 contre e4, le clouage ...Fb4, ...f5, et le vieux piège à éviter.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 b6 d4 Bb7",
  },
  `
# owen-idea | L'idée de l'Owen | Un fou en b7, un pion en c5 : e4 et d4 sous pression.
> e4 | Une défense de caractère, solide si l'on connaît sa géographie.
? b6 | Prépare la grande diagonale. | Un petit pion à l'aile dame. | La défense Owen. Elle donne le centre, mais elle sait où taper.
> d4 | Il prend tout.
? Bb7/e6 | Vise e4. | Le fou c8. | Il doit déjà défendre un pion.
> Bd3 | Le meilleur : le fou garde e4.
? e6/Nf6 | Ouvre l'autre fou. | Un petit pion. | Et surtout pas ...f5 : une leçon entière t'attend là-dessus.
> Nf3 | Il se développe.
? c5 | Attaque d4. | Le pion c, deux cases. | Voilà la structure : fou b7 contre e4, pion c5 contre d4.
* g:b7e4 g:c5d4
> c3 | Il soutient d4.
? Nf6/Be7/d5/d6 | Attaque e4 encore. | Le cavalier roi. | Son cavalier b1 n'a plus c3 : e4 dépend du fou et de la dame.
q Quel est le prix de cette défense ? | Contre 3.Fd3 et 4.Cf3, les blancs ont un vrai avantage. Il se gagne avec des coups précis, que peu de joueurs connaissent.
+ Moins d'espace et un désavantage réel contre le bon jeu
- Un pion de moins
- Un roi qui ne peut plus roquer

# owen-main | La ligne principale | 5.c3 Cf6 6.De2 : jouer à l'aile dame ou fermer par ...d5.
@ e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 | Tout est défendu. Il a le centre, à toi de trouver des cases.
? Be7/d6/d5/cxd4 | Prépare le roque. | Le fou, une case. | Pas de hâte : ton camp n'a aucune faiblesse.
> O-O | Il roque.
? O-O/Nc6 | Roque. | Petit roque. | Ton fou b7 veille sur les cases blanches autour de ton roi.
> Nbd2 | Il soutient e4.
? cxd4/Nc6/d5/d6 | Ouvre la colonne c. | Échange en d4. | Une colonne pour ta tour, et la case b4 pour ton cavalier.
> cxd4 | Il reprend.
? Nc6/d5/Nh5 | Vise b4 et d4. | Le cavalier dame. | Menace ...Cb4, qui attaque le bon fou d3.
> a3 | Il l'empêche.
? a5 | Arrête b4 et vise la case b3. | Le pion a, deux cases. | ...a4 puis ...Ca5-b3 : une route de cases blanches vers sa tour. ...Tc8 suivra.
q Et si le centre se ferme par ...d5 et e5, que devient ton fou b7 ? | Le fou b7 bute alors sur d5 ; en a6, il s'échange contre le bon fou d3. Puis la colonne c devient ton terrain.
+ ...Fa6 pour échanger les fous, puis la colonne c
- ...g5 et ...h5
- Reculer toutes les pièces

# owen-nc3 | Contre 3.Cc3 | ...Fb4 : une Nimzo contre 1.e4.
@ e4 b6 d4 Bb7 Nc3 | Le plus naturel, et le plus agréable pour toi : ce cavalier peut être cloué.
? e6/Nf6 | Libère ton fou f8. | Un petit pion. | Il vise b4.
> Nf3 | Il se développe.
? Bb4/Nf6 | Cloue le gardien de e4. | Le fou f8. | Ton fou b7 menace maintenant ...Fxe4.
> Bd3 | Il défend.
? Nf6/Ne7 | Ajoute un attaquant. | Le cavalier roi. | e4 est attaqué deux fois.
> Qe2 | Il défend encore.
? d5 | Oblige-le à choisir. | Le pion d, deux cases. | Il doit avancer ou échanger.
> e5 | Il avance.
? Ne4 | Plante ton cavalier. | Au centre. | c3 est attaqué deux fois. Les cases blanches t'appartiennent.
> Bd2 | Il défend c3.
? Bxc3/Nxd2 | Simplifie. | Échange en c3. | Puis ...c5 contre la base d4. Position presque égale.

# owen-d5 | S'il pousse d5 | Il ferme ta diagonale : fais-la rouvrir.
@ e4 b6 d4 Bb7 d5 | Un joueur sur quatre veut endormir ton fou. Mais une pointe se mine.
? e6/Nf6/c6 | Attaque la pointe. | Un petit pion au centre. | S'il prend en e6, ta diagonale se rouvre.
> c4 | Il soutient.
? Bb4+/Nf6 | Profite de la case ouverte. | Un échec du fou f8. | Il a joué quatre pions et aucune pièce.
> Bd2 | Il s'interpose.
? Qe7/Bxd2+/a5 | Défends ton fou en développant. | La dame, une case. | Elle regarde e4 par-dessus le pion e6.
> Bxb4 | Il échange.
? Qxb4+ | Reprends avec échec. | La dame. | b2 est attaqué en même temps. Il doit rendre du temps.
> Qd2 | Il propose l'échange.
? Qxd2+ | Accepte. | Prends. | Sans dames, son grand centre n'est qu'une liste de cibles. Ensuite ...exd5 et ...Cf6.
@ e4 b6 d4 Bb7 d5 e6 dxe6 | Beaucoup prennent. Cadeau.
? dxe6/fxe6 | Reprends et rouvre tout. | Le pion d7. | Ton fou b7 attaque e4. S'il échange les dames, ton roi en d8 ne risque rien.

# owen-f5-trap | Le piège à éviter : 3...f5 ? | Une miniature de quatre siècles.
@ e4 b6 d4 Bb7 Bd3 | Une idée semble géniale : ...f5, il prend, et ...Fxg2 gagne la tour. Laisse-la au voisin et joue le coup sain.
? e6/Nf6/d6 | Garde la diagonale e8-h5 fermée. | Un petit pion. | f7 et g6 restent solides. ...f5 a sa place ailleurs : dans la défense anglaise.
! f5 | exf5 Fxg2 Dh5+ ! et ton roi ne s'en remet pas.
q Que se passe-t-il après 3...f5 4.exf5 Fxg2 5.Dh5+ ? | 5...g6 6.fxg6 et la dame blanche reste en h5. Si ...Cf6, alors gxh7+ Cxh5 et Fg6 mat.
+ Le roi noir est mal pris : g6, fxg6 et l'attaque gagne
- Les noirs gagnent une tour nette
- La dame blanche est enfermée
@ e4 b6 d4 Bb7 Bd3 f5 exf5 Bxg2 Qh5+ g6 fxg6 Nf6 | Voici la suite. Le cavalier attaque la dame. Tout a l'air d'aller bien...
> gxh7+ Nxh5 Bg6 | Mat. Ce modèle est déjà dans les cahiers de Gioachino Greco, au dix-septième siècle.
* worried

# owen-traps | Les pièges à poser | e4 n'est pas toujours défendu.
@ e4 b6 Nf3 Bb7 d4 | Il pousse d4 au mauvais moment. Regarde ta diagonale.
? Bxe4 | Prends ce qui n'est pas gardé. | Le fou b7. | Un pion central. Très fréquent en partie rapide.
@ e4 b6 d4 Bb7 Nc3 e6 Nf3 Bb4 Bd2 | Il casse le clouage sans regarder e4. Un joueur sur quatre fait cela ici.
? Bxc3 | Enlève le gardien. | Le fou b4. | e4 n'aura plus personne.
> Bxc3 | Il reprend.
? Bxe4 | Cueille. | L'autre fou. | Un pion net. Range ensuite ce fou en b7 et développe-toi.
@ e4 b6 Bc4 Bb7 Bxf7+ | L'attaque du désespoir, vue en ligne une fois sur vingt.
? Kxf7 | Prends. | Le roi. | Une pièce contre un pion.
> Nh3 | Il prépare Cg5+ et Dh5.
? e6/Nf6 | Ouvre une fuite et garde g5. | Un petit pion. | La dame d8 contrôle g5. Ensuite ...h6, ...Cf6 et ton roi rentre en g8.

# owen-autrement | S'il ne prend pas tout le centre | 2.Cf3, 2.Fc4, 2.Cc3 et f4.
@ e4 b6 Nf3 | Il se développe d'abord. Ton plan ne change pas.
? Bb7/e6 | Vise e4. | Le fou c8. | e4 doit être défendu.
> Nc3 | Il défend.
? e6 | Prépare ...Fb4 ou ...d5. | Un petit pion. | Garde les deux options.
> Bc4 | Le fou vise e6, qui est solide.
? d5 | Chasse-le au centre. | Deux cases. | Il doit échanger, et tu prends ta part du centre.
> exd5 exd5 Bb3 | Il recule.
? Nf6 | Développe. | Le cavalier roi. | Puis ...Fe7 ou ...Fd6 et ...O-O. Égalité, avec un fou b7 qui soutient d5.
@ e4 b6 Bc4 | Le coup des attaquants pressés.
? Bb7/e6 | Attaque e4. | Le fou c8. | Une cible avant même son attaque.
> Qf3 | Il menace mat en f7.
? Nf6 | Bouche et développe. | Le cavalier roi. | Mat paré. Sa dame va gêner son propre cavalier.
> d3 | Il défend e4.
? Nc6/e6 | Prépare ...Cd4 contre la dame. | Le cavalier dame. | ...Cd4 ou ...Ce5 va gagner un temps. Tu es déjà mieux.
@ e4 b6 Nc3 Bb7 f4 | L'attaque à trois pions.
? e6 | Garde f5 fermé. | Un petit pion. | Et prépare ...d5.
> Nf3 | Il se développe.
? d5 | Frappe le centre avant qu'il attaque. | Deux cases. | La règle : une avance à l'aile se punit au centre.

# owen-english | La défense anglaise contre 1.d4 | 1.d4 e6 2.c4 b6 : laisser e4, puis exploser par ...f5.
> d4 | Le même fou b7 marche encore mieux contre d4 et c4 : son pion c ne soutiendra plus d4.
? e6 | Souple : ...b6 suit. | Un petit pion. | On garde aussi une française si e4.
> c4 | Il s'étend.
? b6 | Voilà la défense anglaise. | Un petit pion à l'aile dame. | ...Fb7 et ...Fb4 vont viser e4 et c3.
> e4 | Il prend tout. C'est ce que tu veux.
? Bb7/Bb4+ | Attaque e4. | Le fou c8. | Ce centre a besoin de beaucoup de gardiens.
> Nc3 | Il défend.
? Bb4 | Cloue le gardien. | Le fou f8. | Deux fous contre un pion.
> Bd3 | Il défend encore. Ici, le vieux piège change de camp.
? f5 | Ici, oui ! | Le pion f, deux cases. | Ton fou f8 est déjà sorti et e6 est fait : Dh5+ ne fait plus peur.
> Qh5+ | Il essaie quand même.
? g6 | Chasse la dame. | Un petit pion. | Elle recule, et tu gagnes encore un temps par ...Cf6.
> Qe2 Nf6 | Ta pression sur e4 est maximale : tu es au moins égal.

# owen-english-test | Défense anglaise : 4.Fd3 et 5.f3 | ...Cc6-b4 et l'échec en h4.
@ d4 e6 c4 b6 e4 Bb7 Bd3 | Sans Cc3 : pas de clouage. Le fou d3 devient la cible.
? Nc6/Bb4+ | Attaque d4, et vise b4. | Le cavalier dame. | Le fou d3 cache d4 à la dame.
> Ne2 | Il défend d4.
? Nb4 | Va chercher le fou. | Le cavalier saute. | Il perdra son fou ou son roque confortable.
> O-O | Il laisse faire.
? Nxd3/d5 | Prends la paire de fous. | Le cavalier. | Son meilleur défenseur de e4 disparaît.
> Qxd3 | Il reprend.
? Ne7/d5/d6/Qh4 | Développe vers g6. | Le cavalier roi. | Plan : ...d5 ou ...f5 contre e4, avec deux fous.
@ d4 e6 c4 b6 e4 Bb7 Nc3 Bb4 f3 | Il soutient e4 avec un pion. Son roi, lui, vient de s'ouvrir.
? Qh4+/Bxc3+ | Punis la diagonale e1-h4. | La dame. | g3 est forcé, et de nouvelles cases s'affaiblissent.
> g3 | Forcé.
? Bxc3+ | Double ses pions d'abord. | Prends. | c4 ne bougera plus.
> bxc3 | Il reprend.
? Qe7 | Reviens. | La dame rentre. | Ensuite ...f5 ou ...d6 et ...e5. Son centre est grand, ses cases blanches sont trouées.

# owen-autrement-2 | Les réactions tièdes | 3.f3, 3.e5, 4.f4 et les défenses anglaises sans e4.
@ e4 b6 d4 Bb7 f3 | Il bétonne e4 et bouche son cavalier.
? d5/e6/e5 | Frappe au centre. | Le pion d, deux cases. | S'il avance e5, ...c5 attaque la base. f3 n'aide aucune de ses pièces.
> e5 | Il avance.
? c5 | Attaque la base de la chaîne. | Le pion c. | Une française où ton fou est dehors et son pion f3 mal placé.
@ e4 b6 d4 Bb7 e5 | Il ouvre lui-même ta diagonale.
? e6/d6 | Prépare ...c5 et ...d6. | Un petit pion. | Ton fou b7 rayonne sur toute la planche.
> Nf3 | Il se développe.
? c5/Ne7/d6 | Attaque d4. | Le pion c, deux cases. | Le centre blanc est fixe : une cible.
@ e4 b6 d4 Bb7 Bd3 e6 f4 | Trois pions au centre, aucun développement.
? c5/f5 | Attaque d4. | Le pion c. | Un grand centre sans pièces ne tient pas.
> Nf3 | Il défend.
? cxd4 | Ouvre. | Prends. | Le cavalier reprendra, et ...Cc6 ou ...Cf6 l'attaquera avec e4.
@ d4 e6 c4 b6 Nf3 | Contre d4, beaucoup jouent sans e4.
? Bb7/Bb4+ | Contrôle e4. | Le fou c8. | La case e4 est déjà un peu à toi.
> Nc3 | Il se développe.
? Bb4/Nf6 | Cloue. | Le fou f8. | Puis ...Cf6 ou ...f5 : une Nimzo-indienne avec des options en plus.
`,
);

const hippo = opening(
  {
    id: "hippo",
    title: "L'Hippopotame : un dispositif pour tout",
    description: "Tous les pions sur la sixième rangée, les pièces derrière. Contre e4, d4, le Londres : quand et où sortir de l'eau.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 g6 d4 Bg7 Nf3 d6 Bc4 e6 O-O Ne7 Nc3 a6 a4 b6",
  },
  `
# hippo-idea | Le dispositif complet | ...g6, ...Fg7, ...d6, ...e6, ...Ce7, ...a6, ...b6, ...Fb7, ...Cd7, ...h6.
> e4 | Un animal calme : on ne voit que ses yeux. Gare à qui s'approche trop.
? g6 | Prépare le premier fou. | Un petit pion, aile roi. | Tous tes pions resteront sur la sixième rangée : rien à attaquer.
> d4 Bg7 Nf3 | Il a le centre. Tu as le temps.
? d6 | Contrôle e5. | Un petit pion. | Un centre qui veut avancer devra d'abord échanger.
> Bc4 | Le fou vise f7. Réponse du dispositif ?
? e6 | Ferme sa diagonale. | Un petit pion. | f7 est tranquille pour toute la partie.
> O-O | Il roque.
? Ne7 | Développe sans gêner le fou g7. | Pas en f6 : devant le roi. | e5 ne chassera jamais ce cavalier.
> Nc3 | Il prend sa meilleure place.
? a6/b6/h6/O-O/Nd7 | Prends b5 à ses pièces. | Un petit pion au bord. | Ni Cb5, ni Fb5. Et ...b5 reste possible.
> a4 | Il empêche ...b5.
? b6/h6/O-O/Nd7 | Prépare la seconde diagonale. | Le pion b, une case. | Le fou c8 ira en b7, face à e4.
> Re1 h6 Be3 Nd7 Qd2 | Il a sorti toutes ses pièces. Et maintenant ?
? Bb7 | Termine le dispositif. | Le dernier fou. | L'Hippopotame complet ! Le moteur préfère les blancs d'un pion environ. Encore faut-il percer.
q Pourquoi ne roque-t-on pas toujours tout de suite ? | Son attaque type est Dd2, Fh6 et h4. Tant que le roi n'a pas choisi, elle n'a pas d'adresse.
+ Pour ne pas donner de cible à Dd2 et Fh6
- Parce que le roque est interdit ici
- Pour roquer du côté dame à coup sûr

# hippo-strike | Sortir de l'eau au bon moment | S'il pousse e5 : ouvre. S'il pousse d5 : ferme.
@ e4 g6 d4 Bg7 Nf3 d6 Bc4 e6 O-O Ne7 Nc3 a6 a4 b6 Re1 h6 Be3 Nd7 Qd2 Bb7 e5 | Il perd patience et ouvre le jeu. Tes fous n'attendaient que ça.
? Bxf3/dxe5 | Supprime d'abord le défenseur de e5. | Le fou b7. | Son roque est abîmé et e5 perd son gardien.
> gxf3 | Il reprend.
? Nf5/dxe5 | Installe-toi devant son roi. | Le cavalier e7 bondit. | Il vise e3, d4 et h4. Le pion f3 ne protège plus personne.
@ e4 g6 d4 Bg7 Nf3 d6 Bc4 e6 O-O Ne7 Nc3 a6 a4 b6 Re1 h6 Be3 Nd7 Qd2 Bb7 d5 | L'autre poussée. Ouvrir aiderait ses pièces : fais le contraire.
? e5 | Ferme la porte. | Le pion e dépasse le sien. | Le centre est bloqué : ses fous ne voient plus rien.
> Bd3 | Il se regroupe.
? Nc5/Nf6 | Occupe la case que d5 a donnée. | Le cavalier d7. | Il vise le fou d3 et e4. Ensuite ...O-O et ...f5 : te voilà dans une est-indienne.
q La règle de l'Hippopotame en une phrase ? | e5 ouvre tes diagonales, donc on échange. d5 ferme le jeu, donc on bloque par ...e5 puis on joue ...f5.
+ S'il pousse e5 j'ouvre, s'il pousse d5 je ferme
- Je n'avance jamais aucun pion
- J'échange toujours les dames

# hippo-attack | Contre Dd2, O-O-O et h4 | Le roi reste au centre, l'aile dame avance.
@ e4 g6 d4 Bg7 Nc3 d6 Be3 | Il prépare Dd2 et Fh6. Ne lui montre pas ton roi.
? a6/Nd7/c6/Nf6 | Commence par l'aile dame. | Un petit pion au bord. | ...b5 sera ton attaque s'il roque de ce côté.
> Qd2 | Comme prévu.
? b5/Nd7 | Avance avant son roque. | Le pion b, deux cases. | ...b4 menacera le cavalier qui défend e4.
> f3 | Il soutient e4.
? Nd7/Bb7/c6/Nf6 | Développe. | Le cavalier dame. | Il regarde c5, e5 et b6.
> O-O-O | Il roque sous tes pions.
? Bb7/Nb6/c6/Rb8 | Complète la batterie. | Le fou c8. | Puis ...Cb6-c4 ou ...c5 : les lignes s'ouvriront sur son roi.
> h4 | Il lance son pion.
? h5/Ngf6/h6 | Arrête-le net. | Le même pion, de l'autre côté. | Sans h5 à jouer, son attaque piétine. La tienne continue.
* g:d7b6 g:b6c4
q Contre h4, quelle est la bonne habitude ? | ...h5 bloque définitivement. ...h6 permet h5 et ...g5, jouable aussi. Laisser h4-h5xg6 gratuit est l'erreur.
+ Répondre ...h5 ou préparer ...h6
- Roquer immédiatement
- Prendre le pion avec le fou

# hippo-f4 | Contre les trois pions : f4 | Frapper par ...c5 au lieu d'attendre.
@ e4 g6 d4 Bg7 f4 | Il veut t'écraser. Ici, l'Hippopotame pur est trop lent.
? d6/c5 | Freine e5. | Un petit pion. | Et garde ...c5 en réserve.
> Nf3 | Il se développe.
? c5/Nf6/a6 | Attaque la base d4. | Le pion c, deux cases. | Trois pions en ligne ont toujours un pied fragile.
> dxc5 | Il prend.
? Qa5+ | Récupère avec un échec. | La dame, vers le bord. | c5 tombera, et ton fou g7 voit b2 sans obstacle.
> Nc3 | Il pare.
? Bxc3+ | Abîme ses pions avant de reprendre. | Le fou g7. | Après bxc3 Dxc3+ ou ...Dxc5, ses pions sont en ruine et son roi reste au centre.
q Quand sort-on du dispositif ? | L'Hippopotame attend, il ne dort pas. Contre une avance rapide sans développement, on frappe avant qu'elle soit soutenue.
+ Quand l'adversaire avance trop de pions sans pièces
- Jamais, on joue toujours les mêmes coups
- Dès que la dame blanche sort

# hippo-d4 | Contre 1.d4 et c4 | Le même mur, avec ...f5 comme bélier.
> d4 | Même recette contre le pion dame.
? g6 | Rien ne change. | Un petit pion. | C'est l'avantage du système.
> c4 Bg7 Nc3 | Il prend de l'espace.
? d6 | Contrôle e5. | Un petit pion. | Tu peux encore choisir une est-indienne.
> e4 | Le centre complet.
? e6/Nf6/e5/c5 | Garde le dispositif. | Un petit pion. | Contre c4, ...d5 devient aussi une rupture : le pion c4 peut être échangé.
> Nf3 | Il se développe.
? Ne7/Nd7/a6/Nf6 | Le cavalier devant le roi. | Une case familière. | Le pion f reste libre.
> Be2 | Il prépare le roque.
? O-O/b6/h6/Nd7 | Ici, on peut roquer. | Petit roque. | Son fou en e2 annonce le petit roque : pas d'attaque avec h4.
> O-O | Chacun est chez soi.
? b6/Nd7/d5/f5 | Prépare le second fou. | Le pion b, une case. | Ensuite ...Fb7, ...Cd7, puis ...f5 contre e4 ou ...d5 contre c4.
* g:f7f5 g:c8b7

# hippo-london | Contre le Londres et les petits systèmes | Le fou f4 bute sur d6 : prépare ...e5.
@ d4 g6 Bf4 | Il veut jouer ses coups habituels. Toi aussi, et les tiens gênent les siens.
? Bg7/Nf6/d5 | Développe. | Le fou f8. | Il vise d4 et b2, que le fou f4 a abandonné.
> e3 | Sa pyramide.
? d6/Nf6/d5 | Le petit pion qui l'agace. | Une case. | Le fou f4 mord sur d6, et ...e5 l'attaquera avec gain de temps.
> Nf3 | Il contrôle e5.
? Nd7/Nf6/h6 | Prépare ...e5. | Le cavalier dame. | Ton pion, ton cavalier et ton fou regardent tous les trois e5.
> h3 | Il garde une case pour son fou.
? Ngf6/e6/b6/h6 | Développe. | Le cavalier roi. | Ici f6 est mieux que e7 : il n'y a pas de pion e4 pour le chasser.
> Be2 | Il prépare le roque.
? O-O/b6 | Roque. | Petit roque. | Puis ...b6, ...Fb7, ...De8 et ...e5 : tout se joue sur un seul coup de pion.

# hippo-traps | Les attaques naïves | Fc4, Df3, Cg5 : rien ne passe.
@ e4 g6 Bc4 Bg7 Qf3 | Mat en un ? Un joueur sur quatre essaie dans cette position.
* r:f3f7 r:c4f7
? e6 | Ferme tout d'un seul coup. | Un petit pion. | La diagonale du fou et celle de la dame sont coupées.
! d5 | Fxd5 et tu donnes un pion pour rien.
> d4 | Il s'emballe et oublie de regarder ta diagonale.
? Bxd4 | Prends. | Le fou g7. | Un pion central net. Attention seulement à rentrer ce fou à temps.
@ e4 g6 Bc4 Bg7 Nf3 e6 d4 Ne7 Ng5 | L'autre idée classique : fondre sur f7.
? d5/O-O/h6 | Chasse le fou au centre. | Le pion d, deux cases. | f7 n'est plus attaqué que par un cavalier, et lui sera chassé par ...h6.
> exd5 | Il prend.
? exd5 | Reprends. | Le pion e6. | Ton fou c8 est libre. Puis ...O-O et ...h6 : il a perdu trois coups.
@ e4 g6 Bc4 Bg7 Nf3 | Et contre un développement normal ?
? e6/d6/c5 | Prépare ...d5 avec un temps sur le fou. | Un petit pion. | Fc4 est moins fort contre ...e6. Le dispositif gagne un coup entier.

# hippo-autrement | S'il choisit la patience | Fd3 et c3, ou h4 dès le troisième coup.
@ e4 g6 d4 Bg7 Nf3 d6 Bd3 | Un joueur prudent : c3, O-O, Te1. Il ne t'attaque pas, il attend.
? e6/Nf6/Nc6/Nd7 | Ton dispositif reste bon. | Un petit pion. | Face à la patience, tu as tout ton temps aussi.
> O-O Ne7 c3 | d4 est très solide. Il faudra jouer sur les côtés.
? b6/O-O/a6/h6 | Vise e4. | Le pion b, une case. | ...Fb7 obligera Te1 ou Cbd2.
> Re1 | Il défend d'avance.
? O-O/Bb7 | Roque. | Petit roque. | Il a mis sa dame et son fou c1 loin de h6 : ton roi est bien.
> Nbd2 | Il se regroupe.
? Bb7/Nd7 | Complète. | Le fou c8. | Plan : ...Cd7, ...c5 contre d4, et ...Tc8. La rupture ...c5 est la bonne contre c3.
@ e4 g6 d4 Bg7 h4 | Il veut ouvrir la colonne h avant même de se développer.
? d5/h5 | Punis au centre. | Le pion d, deux cases. | Une attaque à l'aile sans pièces : le centre s'ouvre, et ton fou g7 parle.
> exd5 | Il prend.
? Qxd5 | Reprends en attaquant g2 et d4. | La dame. | Il doit défendre deux pions. Son coup h4 ne sert plus à rien.
`,
);

const berlin = opening(
  {
    id: "berlin",
    title: "La défense berlinoise",
    description: "3...Cf6 contre l'espagnole : le mur, la finale sans dames, 5.Te1, 4.d3, 4.Fxc6, et le mat en Tour h5 à connaître.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4",
  },
  `
# berlin-idea | L'idée du mur | Attaquer e4 au lieu de défendre e5.
> e4 e5 Nf3 | L'arme de Kramnik contre Kasparov en 2000. Depuis, l'espagnole n'a plus jamais dormi tranquille.
? Nc6 | Défends e5. | Le cavalier dame. | Bien.
> Bb5 | L'espagnole.
? Nf6 | Contre-attaque sans ...a6. | Le cavalier roi vise e4. | La Berlinoise : on gagne un temps, on ne chasse pas le fou.
> O-O | Le coup principal : il laisse e4.
? Nxe4 | Prends-le. | Le cavalier. | Tu ne comptes pas le garder. Mais il devra perdre du temps pour le reprendre.
> Re1 | Il récupère le pion.
? Nd6 | Recule en attaquant le fou. | Une case qui semble bizarre : devant ton pion d. | Le fou b5 est attaqué : voilà le temps regagné.
* g:d6b5
q Pourquoi le cavalier va-t-il en d6, où il bloque le pion d ? | Il chasse le fou b5 et contrôle e4, f5 et c4. Il repartira vite en f5, et le pion d sera libéré.
+ Il attaque le fou b5 et ne craint aucun pion
- Pour empêcher le roque blanc
- Pour protéger e5 deux fois

# berlin-wall | La finale : 5.d4 | Les dames partent au huitième coup, ton roi reste au centre.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 | Il ouvre le centre. Le coup le plus ambitieux.
? Nd6/Be7/a6 | Attaque le fou. | Le même recul. | S'il prend e5, tu prends b5 : à lui de choisir.
> Bxc6 | Il échange pour ne pas perdre de temps.
? dxc6 | Reprends vers l'extérieur. | Le pion d, pour ouvrir ton fou c8. | Tes pions sont doublés, mais tu as les deux fous.
> dxe5 | Il attaque ton cavalier.
? Nf5 | La case idéale. | Vers l'aile roi. | Aucun pion blanc ne le chassera facilement : g4 affaiblirait tout.
> Qxd8+ | Il échange les dames.
? Kxd8 | Reprends. | Le roi. | Plus de roque, plus de dames, plus de danger. Le mur de Berlin est debout.
> Nc3 | Il se développe.
? Ke8/a5/Bd7/h6 | Laisse d8 à une tour. | Le roi fait un pas. | Il sera bien en e8, ou à l'aile dame. Le moteur donne une position tenable, un rien inférieure.
q Qui a les meilleurs pions dans cette finale ? | Quatre pions blancs contre trois à l'aile roi, dont un pion passé possible. Les noirs ont la paire de fous et aucune faiblesse.
+ Les blancs, mais les noirs ont les deux fous
- Les noirs, à cause des pions doublés
- Personne, la structure est symétrique

# berlin-wall-plan | Tenir et jouer la finale | ...Ce7-g6, ...h6, ...Fe6, ...a5-a4 : un plan par pièce.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 | Il prépare g4 pour chasser ton cavalier.
? h6/a5/h5/Be7 | Prends g5 à ses pièces. | Un petit pion. | Ton cavalier et ton fou auront e6 et g6 sans être dérangés.
> Rd1 | Il prend la colonne.
? Ne7/a5/Be6/Be7 | Pars avant g4. | Le cavalier recule vers g6. | De g6, il attaque e5 : ce pion avancé devient ta cible.
> Bf4 | Il soutient e5.
? Ng6 | Vise le fou et e5. | Le cavalier. | Un temps gagné. Ensuite ...Fe6, ...a5-a4 et ...Fc5 ou ...Fe7.
> Bg3 | Il recule.
? h5/Be6/a5/Bf5 | Dérange encore ce fou. | Le pion h avance. | ...h4 menace. En finale, chaque pion bien placé compte double.
q Que faire de ton roi ? | La case e8 suffit : ...Fe6 et ...Td8 le relient à ses tours. Il ne risque rien sans les dames.
+ Le garder en e8, près du centre
- Le cacher en h8 à tout prix
- L'envoyer attaquer e5

# berlin-re1 | La ligne calme : 5.Te1 | Égalité simple : échanger deux paires de pièces.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 | Son choix le plus fréquent. Suis la recette, elle est courte.
> Nxe5 | Il reprend le pion.
? Be7 | Coupe la colonne e. | Le fou f8, une case. | Le roi d'abord. On échangera les cavaliers au coup suivant.
! Nxe5 | Jouable, mais Txe5+ et Cc3 demandent de la précision. Mets d'abord ton fou en e7.
> Bf1 | Il sauve son fou et garde la colonne.
? Nxe5/Nf5/O-O | Échange maintenant. | Prends. | Avec le fou en e7, il n'y a plus d'échec.
> Rxe5 | Il reprend.
? O-O | Roque. | Petit roque. | Et sa tour en l'air va te donner un temps.
> d4 | Il prend le centre.
? Bf6/Ne8/Re8/b6 | Chasse la tour. | Le fou sort de la colonne. | Il vise d4 et libère e8 pour ta tour.
> Re1 | Elle rentre.
? Re8/Nf5/h6/a5 | Dispute la colonne. | La tour f8. | Tout s'échange. Puis ...b6 et ...Fb7 ou ...Cf5 et ...d5 : une égalité sans histoire.

# berlin-d3 | Le mur évité : 4.d3 | Ce que jouent ceux qui veulent garder du bois.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 d3 | Il protège e4 et refuse la finale.
? Bc5/d6 | Développe activement. | Le fou f8, loin. | Avec d3 joué, plus de d4 rapide : ce fou est bien en c5.
> c3 | Il prépare d4 en deux temps.
? O-O/d5/d6 | Roque. | Petit roque. | Ton roi est à l'abri avant que le centre s'ouvre.
> O-O | Lui aussi.
? d6/d5/Re8 | Solidifie e5. | Un petit pion. | ...d5 est aussi très bon : tu n'as pas perdu de temps avec ...a6.
> Nbd2 | Il part vers f1 et g3.
? a6/Ne7/h6/Bb6 | Demande au fou. | Un petit pion. | S'il échange, tu as le centre et les deux fous. Sinon, ton fou c5 a sa case a7.
> Ba4 | Il reste.
? Ba7/b5/h6/Re8/Be6 | Mets ton fou à l'abri de d4. | Tout au fond, sur la même diagonale. | Plan : ...Ce7-g6, ...c6 et ...d5. Une italienne où son fou est loin de f7.
* g:c6e7 g:e7g6

# berlin-traps | Les pièges : celui à poser, celui à éviter | ...Dd4 gagne une pièce ; 13.Th5 mate.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Bxc6 dxc6 Nxe5 | Près d'un joueur sur deux mange ce pion. Regarde f2 et e5.
? Qd4 | Attaque deux choses à la fois. | La dame entre au centre. | Mat en f2 et le cavalier e5 : il ne peut pas parer les deux !
> Be3 | Il pare le mat.
? Qxe5 | Encaisse le cavalier. | La dame. | Une pièce nette. S'il joue d4, ...Dxe4 cloue et prend encore.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nc3 | À toi de te méfier. Il offre son fou.
? Nxb5/Be7 | Tu peux le prendre. | Le cavalier d6. | Bon coup. C'est le suivant qui compte.
> Nxe5 | Il menace une découverte sur la colonne e.
? Be7 | Un seul coup garde l'avantage. | Bouche la colonne e. | Ton roi pourra roquer à temps. Tu es même un peu mieux.
! Nxe5 | Txe5+ Fe7 Cd5 O-O Cxe7+ Rh8 Dh5 ! et l'attaque mate.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nc3 Nxb5 Nxe5 Nxe5 Rxe5+ Be7 Nd5 O-O Nxe7+ Kh8 Qh5 | Voici le désastre, pour que tu ne l'oublies pas. Il menace Dxh7+ et Th5 mat.
> g6 Qh6 d6 Rh5 | Sublime : si ...gxh5, Df6 est mat. Et sinon, Dxh7 est mat.
* r:h5h7 r:h6h7 worried

# berlin-exchange | S'il échange en c6 | 4.Fxc6 et 5.Fxc6 : plus d'un joueur sur quatre.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 Bxc6 | Il échange tout de suite. Tu as déjà la paire de fous.
? dxc6 | Reprends en ouvrant c8. | Le pion d. | Et la case d4 est à ta dame.
> Nxe5 | Il se croit gagnant d'un pion.
? Qd4/Nxe4/Bd6 | Frappe e5 et e4 ensemble. | La dame au centre. | Le cavalier doit fuir, et e4 tombe avec échec.
> Nf3 | Il attaque ta dame.
? Qxe4+ | Reprends ton pion. | Avec échec. | Il doit bloquer en e2 et échanger les dames.
> Qe2 | Il s'interpose.
? Qxe2+/Bf5 | Simplifie. | Prends. | Égalité de pions, deux fous et un développement rapide : une finale agréable.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Bxc6 | La même idée un peu plus tard.
? dxc6 | Toujours vers l'extérieur. | Le pion d. | Ton cavalier d6 garde f7 et e4.
> Nxe5 | Il reprend son pion.
? Be7/Be6 | Bouche la colonne e. | Le fou, une case. | Roque ensuite.
> d4 | Il s'installe.
? O-O | Roque. | Petit roque. | Plan : ...Te8, ...Ff8, ...f6 pour chasser le cavalier. Tes fous vont grandir.

# berlin-nc3 | S'il défend e4 par 4.Cc3 | Les quatre cavaliers espagnols.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 Nc3 | Une position classique et tranquille.
? Bb4/Nd4 | Copie-le avec profit. | Le fou f8 cloue. | ...Cd4 est la version active, si tu aimes les complications.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | Bien.
> d3 | Il défend e4.
? Bxc3/d6/Nd4/Re8 | Échange pour doubler ses pions. | Prends en c3. | Son cavalier ne viendra jamais en d5.
> bxc3 | Il reprend.
? d6 | Soutiens e5. | Un petit pion. | Une structure de pierre : e5 et d6 ne bougent pas.
> Bg5 | Il cloue.
? Qe7/h6/a6/Bd7 | Prépare la manœuvre de Metger. | La dame, une case. | ...Cd8 puis ...Ce6 chassera le fou g5. Un plan centenaire et toujours bon.
* g:c6d8 g:d8e6

# berlin-autrement | S'il improvise au coup 4 ou 5 | 4.d4, 5.d3, 4.De2.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 d4 | Il ouvre le centre sans avoir roqué.
? exd4/Nxe4/Nxd4 | Prends. | Le pion e5. | e4 reste attaqué.
> Nxd4 | Il reprend, comme dans une écossaise.
? Nxe4 | Profite de son retard. | Le cavalier. | Il n'a pas roqué : la colonne e joue pour toi aussi.
> O-O | Il se sauve enfin.
? Nxd4 | Échange, tu as un pion de plus. | Le cavalier c6. | Moins il reste de pièces, moins la colonne e est dangereuse.
> Qxd4 | Il reprend et attaque ton cavalier.
? Nc5 | Range-le en route vers e6. | Quitte la colonne e sans la perdre de vue. | Sur Te1+, ...Ce6 bouche la colonne en attaquant la dame. Le pion reste à toi.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d3 | Il chasse simplement ton cavalier.
? Nd6/Nc5/Nf6 | Même case, même réponse. | Le recul qui attaque le fou. | d3 ne menace rien au centre. Tu garderas l'égalité, avec de belles pièces.
> Bxc6 dxc6 Nxe5 | Le pion est rendu.
? Be7/Be6/Qf6 | Prépare le roque. | Le fou. | Puis ...O-O, ...f6 et ...Fe6. La paire de fous est à toi.
@ e4 e5 Nf3 Nc6 Bb5 Nf6 Qe2 | Il garde e4 avec la dame, sur la colonne de ton roi.
? Bc5/Bd6/a6 | Profite de d4. | Le fou f8, loin. | Sa dame ne garde plus d4 : ton cavalier y pense déjà.
> Bxc6 | Il menace Cxe5.
? bxc6 | Reprends vers le centre. | Le pion b. | S'il prend e5, ta tour viendra en e8 et sa dame sera sur la mauvaise colonne.
`,
);

const twoKnights = opening(
  {
    id: "two-knights",
    title: "Les deux cavaliers, côté noir",
    description: "3...Cf6 contre l'italienne : 4.Cg5 d5 et 5...Ca5 en détail, la Traxler, le calme 4.d3, 4.d4 et la fourchette de pion.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 e5 Nf3 Nc6 Bc4 Nf6",
  },
  `
# two-knights-idea | L'idée : attaquer e4 avant tout | 3...Cf6 oblige les blancs à choisir.
> e4 e5 Nf3 | La partie italienne arrive. Tu vas la prendre de vitesse.
? Nc6 | Défends e5. | Le cavalier dame. | Bien.
> Bc4 | Le fou vise f7.
? Nf6 | Attaque e4 au lieu de copier. | Le cavalier roi. | Les deux cavaliers. Il a quatre réponses : d3, Cg5, d4 et Cc3. On les verra toutes.
> d3 | La plus fréquente : il défend.
? Bc5/Be7/h6 | Sors ton fou et prépare le roque. | Le fou f8, loin. | ...Fe7 est plus prudent, ...Fc5 plus actif.
> O-O | Il roque.
? d6/O-O/a6 | Soutiens e5. | Un petit pion. | Le fou c8 s'ouvre. Ton camp n'a aucune faiblesse.
q Pourquoi 3...Cf6 est-il plus ambitieux que 3...Fc5 ? | Il doit réagir tout de suite, donc il n'a pas le temps de construire c3 et d4. En échange, tu dois connaître 4.Cg5.
+ Il attaque e4 et gagne du temps
- Il empêche le roque blanc
- Il évite tout danger en f7

# two-knights-na5 | 4.Cg5 : la ligne principale | 5...Ca5, 8.Fe2 : un pion contre l'initiative.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 | Tu connais le début. Allons au bout : que vaut ton pion sacrifié ?
? h6 | Chasse le cavalier. | Un petit pion. | Il va reculer, et reculer encore.
> Nf3 | Il rentre.
? e4 | Encore ! | Le pion e avance. | Trois coups de cavalier pour lui, trois coups utiles pour toi.
> Ne5 | La meilleure case.
? Bd6/Bc5/Qc7/Qd4 | Attaque-le de nouveau. | Le fou f8. | Développement et menace, toujours ensemble.
> d4 | Il le soutient.
? exd3/O-O | Prends en passant. | Le pion e4. | Sinon son cavalier devient trop solide.
> Nxd3 | Il reprend.
? O-O/Qc7/Bf5 | Mets ton roi à l'abri. | Petit roque. | Tu as un pion de moins, des lignes ouvertes et de l'avance. Le moteur dit : égal.
q Quel est le plan maintenant ? | ...Dc7 vise h2, ...Te8 prend la colonne, ...c5-c4 chasse le cavalier d3. Le cavalier a5 soutient cette avance.
+ ...Te8, ...Dc7 contre h2, puis ...c5 et ...c4
- Récupérer le pion à tout prix
- Échanger toutes les pièces

# two-knights-eighth | 4.Cg5 : les autres huitièmes coups | 8.Fd3 et 8.Df3.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 | Un coup laid mais sérieux : le fou garde e4 pour son cavalier.
? Nd5/Ng4 | Coupe la retraite du cavalier g5. | Le cavalier va au centre. | Il vise f4, et ta dame voit maintenant g5 !
> Nf3 | Il rentre.
? Bd6 | Défends e5 en développant. | Le fou f8. | Il gêne aussi le roque : h2 est visé.
> O-O | Il roque.
? Nf4/O-O | Attaque ce fou mal placé. | Le cavalier avance. | Son fou d3 bloque d2 : tout son côté dame dort. Et ...Cxd3 te donnera les deux fous.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 | Il cloue c6 et vise la tour a8. Un joueur sur cinq.
? Rb8/cxb5/Be7/h6 | Sors la tour avec une menace. | La tour a8, une case. | Le fou b5 est vraiment attaqué maintenant.
> Bxc6+ | Il prend un deuxième pion.
? Nxc6 | Reprends. | Le cavalier. | Bien.
> Qxc6+ | Deux pions pour lui... et tout son côté dame qui dort.
? Nd7 | Pare sans échanger. | Le cavalier f6 recule. | Le cavalier g5 est attaqué par ta dame ! Puis ...Fe7, ...O-O, ...Fb7 : tu as une forte attaque.

# two-knights-ba4 | 8.Fa4 ? : l'erreur la plus jouée | Trois temps gagnés, et la dame au centre.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Ba4 | Le recul le plus courant entre amateurs. Le fou ne garde plus rien à l'aile roi.
* happy
? h6 | Chasse le cavalier. | Le petit pion. | Et cette fois, il n'a pas de bonne case.
> Nf3 | Il rentre.
? e4 | Encore. | Le pion e. | Le cavalier cherche une case qui n'existe pas.
> Ne5 | Il croit avoir trouvé.
? Qd4 | Double attaque. | La dame au centre. | Elle attaque e5 et a4 en même temps. Une pièce tombe !
* g:d4e5 g:d4a4
> c3 | Il tente quelque chose.
? Qxe5 | Encaisse. | La dame. | Une pièce de plus, et ...e4 étouffe son camp.
q Et s'il joue 10.Cd4 au lieu de 10.Ce5 ? | La dame prend en d4 gratuitement : ni pion ni pièce ne le protège. Il devait choisir 10.De2 ou 10.Cg1, et tu restes bien mieux.
+ ...Dxd4 gagne une pièce
- Il est bien placé, il faut roquer
- Il faut l'échanger par ...Cb7 et ...Cc5

# two-knights-na5-autrement | 4.Cg5 d5 5.exd5 Ca5 : s'il ne donne pas échec | 6.d3, 6.De2, 6.Fb3, 6.b3.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 | Il garde son fou en c4 et compte sur son pion de plus. L'ancienne ligne de Morphy.
? h6 | Chasse le cavalier. | Le petit pion. | Le même refrain.
> Nf3 | Il rentre.
? e4 | Pousse. | Le pion e attaque ce cavalier. | Le pion d3 est cloué à la défense de c4.
> Qe2 | Il cloue ton pion e4.
? Nxc4 | Échange le fou. | Prends. | La diagonale f7 n'existe plus.
> dxc4 | Il reprend.
? Bc5/Be7/Bd6 | Développe vite. | Le fou f8. | Puis ...O-O et ...c6 ou ...b5. Un pion de moins, mais ses pièces sont figées derrière e4.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Qe2 | Il défend le fou avec la dame et vise e5.
? Nxc4 | Prends la paire de fous. | Le cavalier a5. | f7 est délivré.
> Qxc4 | Il reprend.
? Qxd5 | Récupère le pion. | La dame. | Échange ou pas, tu es mieux : deux fous et du temps.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb3 | Il laisse son fou en prise contre un cavalier.
? Nxb3/h6 | Échange-le. | Le cavalier. | Encore la paire de fous.
> axb3 | Il reprend.
? h6/Nxd5 | Chasse d'abord l'autre cavalier. | Le petit pion. | Ensuite ...e4 ou ...Cxd5. Son attaque a disparu, tes fous restent.

# two-knights-bxd5 | S'il prend en d5 avec le fou | 5.Fxd5 : un cadeau que l'on ne voit pas toujours.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 Bxd5 | Il croit garder la pression sur f7. Regarde bien le cavalier g5.
? Nxd5 | Prends le fou. | Le cavalier f6. | Et la diagonale de ta dame s'ouvre jusqu'en g5 !
> exd5 | Il reprend ton cavalier et croit être quitte.
? Qxg5 | Et voilà. | La dame, tout au bout. | Une pièce nette. Beaucoup reprennent en d5 sans regarder g5 : pas toi.
! Qxd5 | Bon coup, mais il y avait bien mieux : une pièce gratuite en g5.
> dxc6 | Il prend l'autre cavalier : il espère s'en sortir.
? Qxg2 | Continue l'attaque. | La dame va chercher g2. | La tour h1 est attaquée. Une pièce blanche contre une ruine : tu es gagnant.
> Rf1 | Forcé.
? Bh3/Bg4/bxc6 | Sors avec une menace de mat. | Le fou c8, à côté de ta dame. | ...Dxf1 mat est menacé ! Il doit jouer De2, et tu gardes une pièce et l'attaque.
q Quand un cavalier est en g5 sans défenseur, quel réflexe avoir ? | Dès que le cavalier f6 bouge avec une menace, la dame attaque g5. C'est la découverte la plus fréquente de cette ouverture.
+ Chercher un coup du cavalier f6 qui découvre la dame
- Jouer ...h6 à tout prix
- Roquer immédiatement

# two-knights-traxler | La Traxler : 4...Fc5 !? | Laisser f7 et viser f2 : la ligne 5.Cxf7 Fxf2+ 6.Rxf2.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 | L'autre façon de répondre, pour les audacieux. Elle porte le nom d'un prêtre tchèque, Karel Traxler.
? Bc5/d5 | Ignore la menace. | Le fou f8 vise f2. | Objectivement douteux, en pratique redoutable. ...d5 reste le coup sérieux.
> Nxf7 | Il prend : fourchette sur la dame et la tour.
? Bxf2+ | À ton tour. | Un échec. | Son roi doit bouger, et il n'a que de mauvaises cases.
> Kxf2 | Il accepte.
? Nxe4+ | Ajoute un attaquant. | Le cavalier prend avec échec. | Ta dame a maintenant h4.
> Kg1 | La retraite naturelle.
? Qh4 | Menace mat en f2. | La dame. | Il a pris ta tour des yeux, mais il n'a pas le temps de la croquer.
> g3 | La meilleure défense.
? Nxg3 | Démolis l'abri. | Le cavalier. | S'il reprend, ta dame entre en g3 avec échec.
> hxg3 | Il reprend.
? Qxg3+ | Entre. | La dame. | Au moins la nulle par échec perpétuel, et souvent mieux.
> Kf1 | Forcé.
? Rf8/d5/d6 | Amène la tour. | La tour h8 sur la colonne f. | Le cavalier f7 est cloué devant son roi. Ensuite ...d5 et ...Fg4 ou ...Fh3+.

# two-knights-traxler-mates | La Traxler : les mats à connaître | 7.Re3, 7.Re1 : le roi s'égare.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Ke3 | Il marche vers le centre pour garder sa pièce. Très courageux.
? Qh4 | Garde e4 et prépare le filet. | La dame. | S'il prend e4, ...d5+ ouvre tout.
> Nxh8 | Il mange la tour. C'est la fin.
? Qf4+ | Commence le filet. | Un échec de la dame. | Il n'a que deux cases, et les deux perdent.
> Kd3 | Il s'enfuit vers l'aile dame.
? Nb4+ | L'autre cavalier entre. | Un échec de la case c6. | e2 est la dernière case.
> Ke2 | Forcé.
? Qf2 | Termine. | La dame, protégée par le cavalier e4. | Mat ! Une bouteille ouverte et vidée en dix coups.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Ke1 | L'autre fuite fréquente, encore pire.
? Qh4+ | Échec tout de suite. | La dame. | g3 est forcé.
> g3 | Forcé.
? Nxg3 | Prends. | Le cavalier. | La tour h1 est attaquée à travers le pion.
> hxg3 | Il reprend.
? Qxh1+ | Regarde bien la colonne h. | La dame prend la tour. | hxg3 a ouvert la colonne : une tour entière avec échec.

# two-knights-traxler-truth | La Traxler : ce qu'elle vaut | 5.Fxf7+ et 6.Rf1 : la bonne défense blanche.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ | La réponse solide : un pion, et ton roi perd le roque.
* worried
? Ke7 | Le meilleur des deux coups. | Avance d'une case. | La case f8 reste libre pour ta tour. Tu as un pion de moins contre du développement.
! Kf8 | Jouable, mais ton roi enferme ta tour h8. En e7, il lui laisse la colonne f.
> Bb3 | Il rentre le fou à l'abri.
? Qe8/d6/Rf8 | Prépare ...Dg6 ou ...Dh5. | La dame, une case. | Ton plan : ...d6, ...Tf8 et l'attaque sur le roque. Le moteur donne presque un pion d'avantage aux blancs.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kf1 | Et ici, le refus : le roi se cache en f1.
? Qe7 | Sauve la dame et vise c5. | Une case. | La tour h8 est perdue, mais le cavalier blanc n'en sortira peut-être pas.
> Nxh8 | Il prend.
? d5 | Ouvre le fou c8. | Deux cases. | ...Fg4 menacera la dame. Tu as une attaque contre une tour.
> exd5 | Il prend.
? Nd4 | Centralise. | Le cavalier attaqué bondit. | ...Fg4 et ...Dc5 suivent. Un joueur préparé s'en sort, les autres rarement.
q Quand choisir la Traxler ? | Les deux bonnes défenses blanches donnent l'avantage. Sur 5.Cxf7 et 6.Rxf2, en revanche, tu as au moins la nulle.
+ En partie rapide, contre un attaquant peu préparé
- Quand il faut absolument annuler
- Dans toutes tes parties sérieuses

# two-knights-d4 | S'il ouvre par 4.d4 | Prendre, puis frapper par ...d5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 | L'attaque de ceux qui aiment les lignes ouvertes.
? exd4 | Prends. | Le pion e5. | Et regarde e4 : il n'est plus gardé.
> O-O | Il sacrifie pour la colonne e.
? Nxe4/Bc5 | Prends-le. | Le cavalier. | Deux pions. Tu en rendras un au bon moment.
> Re1 | Il cloue.
? d5 | Soutiens et attaque le fou. | Le pion d, deux cases. | Le coup clé.
> Bxd5 | Une petite combinaison.
? Qxd5 | Reprends. | La dame. | Il a son idée : Cc3 ! Ton pion d4 ne pourra pas prendre, il protège ta dame de la sienne.
> Nc3 | Il attaque la dame.
? Qa5/Qh5/Qd8/Qd7 | Range-la au bord, utile. | Sur la cinquième rangée. | De a5, elle vise e1 et garde e5.
> Nxe4 | Il reprend.
? Be6/Be7 | Bouche la colonne e. | Le fou c8. | Puis ...O-O-O : ton roi sera à l'abri. Le pion de plus, il le reprendra souvent : c'est égal.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 | L'autre suite : il chasse ton cavalier.
? d5 | Contre-attaque, ne recule pas. | Le pion d attaque le fou. | La règle contre e5 dans toutes les parties ouvertes.
> exf6 | Il prend ton cavalier.
? dxc4 | Prends le fou. | Le pion d5. | Tu as un pion de plus, et deux pions passés au centre.

# two-knights-nc3 | S'il défend par 4.Cc3 | La fourchette de pion : ...Cxe4 et ...d5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 | Il défend e4. En apparence.
? Nxe4/Bc5 | Prends quand même ! | Un sacrifice temporaire. | S'il reprend, un simple pion attaquera deux pièces.
> Nxe4 | Il reprend.
? d5 | La fourchette de pion. | Le pion d, deux cases. | Le fou c4 et le cavalier e4 : tu récupères ta pièce.
> Bd3 | La meilleure réponse.
? dxe4 | Prends. | Le cavalier. | Et tu as deux pions au centre contre un.
> Bxe4 | Il reprend.
? Bd6/Be6 | Développe et garde e5. | Le fou f8. | Puis ...O-O et ...f5. Position libre et agréable.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Bxf7+ | Beaucoup cherchent à gâcher ton roque.
? Kxf7 | Prends. | Le roi. | Ne crains rien : c'est toi qui auras le centre.
> Nxe4 | Il a récupéré sa pièce.
? d5 | Occupe tout. | Le pion d, deux cases. | Il recule, et ...e4 le chassera encore.
> Neg5+ | L'échec habituel.
? Kg8 | Rentre au chaud. | Une case d'angle. | Puis ...h6 : le cavalier repart. Tu as le centre et les deux fous.

# two-knights-d3-ng5 | Le calme 4.d3, puis Cg5 | Un joueur sur cinq attaque f7 après 4.d3 Fc5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 Ng5 | L'attaque à deux pièces contre un roi qui peut roquer.
? O-O | Voilà toute la défense. | Petit roque. | f7 est gardé deux fois : par la tour et par le roi.
> Nxf7 | Il échange quand même ses deux pièces actives.
? Rxf7 | Reprends. | La tour. | Laisse-le finir son compte.
> Bxf7+ | Il prend la tour.
? Kxf7 | Reprends. | Le roi. | Deux pièces contre une tour et un pion : tes pièces valent plus. Ton roi rentre en g8 et ...d5 prend le centre.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 Ng5 O-O O-O | S'il est plus sage, il roque et garde son cavalier en g5.
? d5/h6/Na5/Ne7 | Frappe au centre. | Le pion d, deux cases. | Il n'a plus d'attaque, et son cavalier est loin du centre.
> exd5 | Il prend.
? Bg4/Nxd5 | Gagne un temps sur la dame. | Le fou c8. | Tu reprendras d5 ensuite, avec toutes tes pièces dehors.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 | Le plan sérieux : c3, O-O, Te1, Cbd2-f1.
? d6/a6/a5/O-O | Soutiens e5. | Un petit pion. | Une partie de manœuvre commence.
> O-O | Il roque.
? a6/O-O/a5/h6 | Donne une case à ton fou. | Un petit pion au bord. | ...Fa7 le met à l'abri de b4 et d4.
> Re1 O-O Nbd2 | Il part vers f1 et g3.
? Ba7/h6/Re8 | Anticipe d4. | Le fou recule sur sa diagonale. | Plan : ...Ce7-g6, ...c6 et ...d5. Le premier qui joue bien la poussée centrale gagne la bataille.
`,
);

export const MORE_BLACK_E4 = [nimzowitsch, owen, hippo, berlin, twoKnights];
