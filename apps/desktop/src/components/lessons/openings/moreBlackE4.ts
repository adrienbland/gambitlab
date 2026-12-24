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
@ e4 b6 d4 Bb7 Bd3 | L'idée semble géniale : ...f5, il prend, et ...Fxg2 gagne la tour.
q Que se passe-t-il après 3...f5 4.exf5 Fxg2 5.Dh5+ ? | 5...g6 6.fxg6 et la dame blanche reste en h5. Si ...Cf6, alors gxh7+ Cxh5 et Fg6 mat.
+ Le roi noir est mal pris : g6, fxg6 et l'attaque gagne
- Les noirs gagnent une tour nette
- La dame blanche est enfermée
> f5 exf5 Bxg2 Qh5+ g6 fxg6 Nf6 | Il attaque la dame. Tout a l'air d'aller bien...
> gxh7+ Nxh5 Bg6 | Mat. Ce modèle est déjà dans les cahiers de Gioachino Greco, au dix-septième siècle.
* worried
@ e4 b6 d4 Bb7 Bd3 | Retour au calme. Joue le coup sain.
? e6/Nf6/d6 | Garde la diagonale e8-h5 fermée. | Un petit pion. | f7 et g6 restent solides. ...f5 a sa place ailleurs : dans la défense anglaise.
! f5 | exf5 Fxg2 Dh5+ ! et ton roi ne s'en remet pas.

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

export const MORE_BLACK_E4 = [nimzowitsch, owen];
