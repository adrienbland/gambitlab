/** More Dutch defences for Black: Leningrad and Stonewall in depth. Format: see build.ts. */
import { opening } from "./build";

const leningrad = opening(
  {
    id: "leningrad-dutch",
    title: "La hollandaise Leningrad",
    description: "...f5 et ...Fg7 ensemble : préparer ...e5 par ...De8 ou ...c6, tenir contre h4, le Londres et les coups rares.",
    level: "advanced",
    side: "black",
    group: "black-d4",
    moves: "d4 f5 c4 Nf6 g3 g6 Bg2 Bg7 Nf3 O-O O-O d6",
  },
  `
# leningrad-dutch-idea | L'idée : deux ouvertures en une | L'est-indienne, avec le pion f déjà en jeu.
> d4 | Dans l'est-indienne, il faut bouger le cavalier f6 pour jouer ...f5. Ici, c'est déjà fait.
? f5 | Contrôle e4. | Le pion f, deux cases. | Un temps gagné... et un roi un peu plus aéré.
> c4 | Il prend de l'espace.
? Nf6/g6 | Développe. | Le cavalier roi. | Deux gardiens sur e4.
> g3 | Son fou visera ton roque et b7.
? g6 | Prépare le tien. | Un petit pion. | Les deux fous vont se croiser sans se voir.
> Bg2 Bg7 Nf3 | Développement normal.
? O-O/d6 | Roque. | Petit roque. | Ton roi avant tout : la diagonale a2-g8 est à surveiller.
> O-O | Il roque.
? d6 | Prépare ...e5. | Un petit pion. | Toute la partie tourne autour de cette poussée.
> Nc3 | Il contrôle e4 et d5.
? c6/Qe8/a5/Nc6 | Prends d5 à ce cavalier. | Un petit pion. | Et ta dame pourra passer par c7 ou b6. ...De8 est l'autre grand plan.
q Que se passe-t-il si tu réussis ...e5 ? | Tes pions e5 et f5 marchent ensemble, ton fou et ta tour f8 poussent derrière. C'est ce que les blancs veulent empêcher par d5.
+ Deux pions centraux côte à côte, prêts à avancer
- Le pion d6 devient passé
- La partie est nulle

# leningrad-dutch-c6 | La ligne ...c6 et la prise en passant | 8.d5 e5 ! 9.dxe6 Fxe6 : jouer avec d6 faible.
@ d4 f5 c4 Nf6 g3 g6 Bg2 Bg7 Nf3 O-O O-O d6 Nc3 c6 d5 | Il ferme avant que tu pousses.
? e5 | Pousse quand même ! | Le pion e, deux cases. | S'il laisse faire, tu as tout ce que tu voulais.
> dxe6 | Il doit prendre en passant.
? Bxe6 | Reprends. | Le fou c8. | Ton dernier problème, ce fou, est résolu. Il attaque c4.
> b3 | Il protège c4.
? Na6/Qe7/Ne4 | Amène ton cavalier. | Par le bord. | Il ira en c5, où il garde e4 et d3.
> Bb2 | Il s'oppose sur la diagonale.
? Qe7/Re8/Nc5 | Relie tes tours. | La dame, une case. | ...Tad8 protégera d6. Plan : ...Tad8, ...Cc5, ...Tfe8.
q Quelle est ta faiblesse, et ta compensation ? | Le pion d6 est arriéré, mais la colonne e, la case c5 et tes pièces actives l'équilibrent. Sans activité, il tomberait.
+ d6 est faible, mais toutes mes pièces sont actives
- Mon roi est mat dans trois coups
- Je n'ai aucune faiblesse

# leningrad-dutch-qe8 | La ligne ...De8 | Une dame qui regarde e5, h5 et f7.
@ d4 f5 c4 Nf6 g3 g6 Bg2 Bg7 Nf3 O-O O-O d6 Nc3 Qe8 | Un coup étrange et très logique : la dame soutient ...e5 et peut filer vers le roi blanc.
> d5 | La réponse la plus sérieuse.
? Na6/a5/Bd7 | Développe par le bord. | Le cavalier dame. | c5 est libre maintenant que d5 est joué.
> Nd4 | Il vise e6.
? Bd7/Nc5 | Garde e6. | Le fou, une case. | Le trou en e6 est le vrai souci de la Leningrad. Surveille-le toujours.
> e4 | Il ouvre le centre.
? fxe4/c5/Nxe4 | Échange. | Prends. | La colonne f s'ouvre pour ta tour.
> Nxe4 | Il reprend.
? Nxe4 | Échange encore. | Prends. | Tu manques d'espace : chaque échange aide.
> Bxe4 | Il reprend.
? c5/Nc5/c6 | Chasse le cavalier d4. | Le pion c, deux cases. | Il quitte e6. Plan : ...Cc7, ...b5, et ton fou g7 devient énorme.

# leningrad-dutch-e5 | Quand il laisse ...e5 | Le centre rêvé, et l'attaque qui suit.
@ d4 f5 c4 Nf6 Nf3 g6 Nc3 Bg7 e3 | Un développement modeste, fréquent entre amateurs.
? O-O/d6 | Roque. | Petit roque. | Bien.
> Be2 | Il prépare le roque.
? d6 | Prépare ta poussée. | Un petit pion. | Rien ne l'empêche.
> O-O | Il roque.
? e5/Nc6/a5 | Vas-y. | Le pion e, deux cases. | Déjà ! Tes deux pions regardent tout le plateau.
> dxe5 | Il échange.
? dxe5 | Reprends. | Le pion d6. | S'il prend le pion e5, ...Dxd1 puis ...Ce4 ou ...Cg4 récupère le pion avec du jeu.
> Qxd8 | Il échange les dames.
? Rxd8 | Reprends. | La tour. | Tu as l'espace et la colonne d.
> Nxe5 | Le gourmand.
? Ne4 | Découvre ton fou. | Le cavalier au centre. | Le fou g7 voit e5, et c3 est attaqué. Tu récupères tout.
@ d4 f5 c4 Nf6 Nf3 g6 Nc3 Bg7 e3 O-O Be2 d6 O-O e5 d5 | S'il ferme, on attaque.
? Nbd7/a5/e4/Ne8/Nh5 | Développe vers c5. | Le cavalier dame. | Comme dans l'est-indienne, avec un coup d'avance : ...f5 est déjà joué.
> Qc2 | Il vise f5.
? a5/Nc5/Qe7/Nh5/e4 | Garde c5. | Le pion a. | Puis ...Cc5, ...g5 et ...g4 : l'aile roi est à toi.

# leningrad-dutch-h4 | Contre h4 et Fg5 | Les blancs veulent ouvrir ton roi.
@ d4 f5 c4 Nf6 Nc3 g6 h4 | Une attaque directe : h5 et la colonne h.
* r:h4h5 worried
? d6 | Développe sans te presser. | Un petit pion. | Le fou f8 n'a pas besoin d'aller vite en g7 : là, h5-h6 le gênerait.
> h5 | Il sacrifie ce pion.
? Nxh5 | Prends. | Le cavalier. | Il doit prouver quelque chose maintenant.
> e4 | Il ouvre tout.
? Nf6 | Rentre avec ton pion. | Le cavalier recule à sa place. | Sur ...fxe4, Txh5 ! gxh5 Dxh5+ promènerait ton roi. Inutile de l'inviter.
> Bd3 | Il vise f5 et g6.
? Bg7/e6 | Développe maintenant. | La grande diagonale. | Le pion h blanc a disparu : plus rien ne viendra chasser ce fou.
> exf5 | Il ouvre.
? Bxf5/gxf5 | Reprends en développant. | Le fou c8. | L'échange des fous éteint l'attaque. Tu gardes un pion, il garde un peu d'initiative.
@ d4 f5 c4 Nf6 Nc3 g6 Bg5 | Le plus joué par les amateurs : gêner f6.
? Bg7 | Développe. | La grande diagonale. | S'il échange, tu as les deux fous.
> e3 | Il se développe.
? d6/O-O/c5 | Prépare ...h6. | Un petit pion. | Bien.
> Nf3 | Il se développe.
? O-O/h6 | Roque. | Petit roque. | Bien.
> Be2 | Il prépare le roque.
? h6 | Demande au fou. | Un petit pion. | S'il recule en h4, ...g5 le chasse et ton aile roi avance avec des temps.

# leningrad-dutch-system | Contre le Londres et les petits coups | Ff4 contre ...d6 : tu gagnes le fou ou la case.
@ d4 f5 Nf3 Nf6 Bf4 | Le Londres. Contre ...f5, il manque de mordant.
? g6/d6/e6 | Construis. | Un petit pion. | Ton fou g7 regardera la case que ce fou a quittée : b2.
> e3 | Sa pyramide.
? Bg7/d6 | Développe. | La grande diagonale. | Bien.
> Be2 | Il prépare le roque.
? d6/O-O | Prends e5 à son fou. | Un petit pion. | Le fou f4 ne mord plus rien.
> O-O | Il roque.
? O-O | Roque. | Petit roque. | Bien.
> h3 | Il garde une case pour son fou.
? Nc6/a5/Kh8/Ne4/h6 | Prépare ...e5. | Le cavalier dame. | ...Cd7 et ...e5 arrivent. Ou ...h6 et ...g5 pour prendre le fou.
> c4 | Il prend de l'espace.
? Nd7/Kh8/h6/Ne4/e6 | Soutiens la poussée. | Le cavalier roi recule. | Il ouvre aussi la diagonale. Au prochain coup, ...e5 avec trois soutiens.

# leningrad-dutch-second | Les deuxièmes coups gênants | 2.Cc3, 2.Fg5 et 2.Dd3.
@ d4 f5 Nc3 | Il prépare e4. La Leningrad attendra : ici, bloque.
? d5/Nf6 | Prends la case e4. | Le pion d, deux cases. | Son cavalier est devant son pion c : il ne pourra pas jouer c4.
> Bf4 | Il se développe.
? a6/Nf6/c6/e6 | Prends b5 à ce cavalier. | Un petit pion au bord. | Cb5 contre c7 était la seule menace. Suit ...Cf6 et ...e6.
> e3 | Il se développe.
? Nf6/e6 | Développe. | Le cavalier roi. | Structure de mur : ...e6, ...Fd6, ...c5 en réserve.
@ d4 f5 Bg5 | Il gêne ...Cf6 et espère une gaffe en h6-g5.
? g6/d6 | Joue la Leningrad, tout simplement. | Un petit pion. | Le fou en g5 ne gêne plus rien.
> Nc3 | Il prépare e4.
? Bg7/d5 | Développe. | La grande diagonale. | d4 est déjà visé.
> e4 | Il ouvre.
? fxe4 | Prends. | Le pion f5. | Sinon ta structure souffre.
> Nxe4 | Il reprend.
? d5 | Chasse le cavalier. | Le pion d, deux cases. | Un temps gagné, une case au centre. ...Cc6 et ...Cf6 viendront vite.
@ d4 f5 Qd3 | Il attaque f5 et prépare g4.
? e6/d5/Nc6 | Soutiens f5. | Un petit pion. | Ta diagonale e8-h5 reste ouverte, mais aucune pièce ne l'attaque encore.
> g4 | Le gambit annoncé.
? d5/fxg4/Nc6/Nf6 | Ne te laisse pas distraire. | Le pion d, deux cases. | S'il prend f5, ...exf5 ouvre ton fou. Sa dame est mal placée devant tes pièces.

# leningrad-dutch-gambits | Contre 2.e4 et 2.g4 | Accepter, puis rendre au bon moment.
@ d4 f5 e4 fxe4 Nc3 Nf6 Bg5 | Le gambit Staunton, version la plus jouée. Voici la réponse dans l'esprit de la Leningrad.
? g6/c6/Nc6 | Prépare ton fou. | Un petit pion. | On n'essaie pas de garder e4 à tout prix.
> f3 | Il veut ouvrir la colonne f.
? exf3/d5 | Prends, et développe-toi ensuite. | Le pion e4. | Il aura de l'avance, toi un pion de plus.
> Nxf3 | Il reprend en se développant.
? Bg7/d5 | Développe. | La grande diagonale. | Le roque suit.
> Bd3 | Il vise ton roque.
? O-O/d5 | Roque. | Petit roque. | Puis ...d5 pour bloquer, et ...Fg4. Joue solide pendant dix coups et tu auras un pion net.
@ d4 f5 e4 fxe4 Qh5+ | Un débutant sur six essaie cet échec.
? g6 | Pare. | Un petit pion. | Et la dame va perdre du temps.
> Qh4 | Elle vise e4.
? Nf6/d5 | Garde ton pion. | Le cavalier roi. | Un pion de plus et du développement gratuit.
@ d4 f5 g4 | Encore un gambit, plus grossier.
? fxg4/d5 | Accepte. | Prends. | Il ouvre surtout son propre roi.
> h3 | Il insiste.
? d5/e5 | Ouvre la voie à ton fou. | Le pion d, deux cases. | Ne cours pas après un second pion : ton fou c8 soutient g4, et le centre est à toi.
> hxg4 | Il reprend.
? Bxg4 | Prends. | Le fou c8. | Un pion de plus et une pièce dehors.

# leningrad-dutch-autrement | S'il échange ou retarde tout | 2.c4 et 3.Cc3, 2.Cf3 sans c4.
@ d4 f5 c4 Nf6 Nc3 g6 Nf3 Bg7 Bf4 | Sans g3 : ses pièces vont vers le centre.
? d6/O-O | Limite son fou. | Un petit pion. | Le mur contre ce fou, comme contre le Londres.
> e3 | Il se développe.
? O-O | Roque. | Petit roque. | Bien.
> Be2 | Il prépare son roque.
? Nc6/a5/Ne4/Nh5/h6 | Prépare ...e5. | Le cavalier dame. | S'il pousse d5, ...e5 ! tout de même : le fou f4 est attaqué.
> d5 | Il chasse.
? e5 | Le voilà ! | Le pion e, deux cases. | Il attaque le fou f4. S'il prend en passant, tes pièces s'ouvrent.
> dxe6 | Il prend.
? Bxe6 | Reprends. | Le fou. | Tu connais cette structure : activité contre d6. Ici, tu as même un temps de plus.
@ d4 f5 Nf3 Nf6 Bg5 | Un clouage qui n'en est pas un.
? g6/e6/d5 | Continue ton plan. | Un petit pion. | Le cavalier f6 est gardé par e7.
> Bxf6 | Il échange.
? exf6 | Reprends vers le centre... du roi. | Le pion e. | Structure serrée, paire de fous. ...d5, ...Fd6 et ...f4 un jour.
`,
);

const stonewall = opening(
  {
    id: "stonewall-dutch",
    title: "Le Stonewall noir",
    description: "f5, e6, d5, c6 : le mur. Le mauvais fou, le saut en e4, l'attaque Tf6-h6, et l'ordre des coups qui évite tout.",
    level: "intermediate",
    side: "black",
    group: "black-d4",
    moves: "d4 e6 c4 f5 g3 Nf6 Bg2 d5 Nf3 c6 O-O Bd6",
  },
  `
# stonewall-dutch-idea | Le mur et son prix | e4 pour toi, e5 pour lui.
> d4 | Quatre pions, un mur, et la porte d'entrée est en e4.
? e6/f5 | Commence prudemment. | Un petit pion. | Astuce : 1...e6 évite le gambit Staunton et 2.Fg5. Mais il faut savoir jouer la française si 2.e4.
> c4 | Il prend de l'espace.
? f5 | Maintenant, la hollandaise. | Le pion f, deux cases. | e4 est sous ta garde.
> g3 | La meilleure formation contre toi.
? Nf6 | Développe. | Le cavalier roi. | Son but est e4.
> Bg2 | Son fou regarde d5.
? d5/c6/Be7 | Pose la pierre centrale. | Le pion d, deux cases. | Son fou g2 mord dans le granit.
> Nf3 | Il se développe.
? c6 | Termine le mur. | Un petit pion. | d5 est soutenu deux fois.
> O-O | Il roque.
? Bd6 | Choisis la bonne case. | Le fou, deux cases. | De là, il dispute e5 et vise h2. En e7, il serait passif.
q Pourquoi échanger son fou de cases noires est-il bon pour lui ? | Tes pions sont sur cases blanches. Le fou d6 est ton meilleur défenseur de e5, d6 et f4 : il ne se donne pas pour rien.
+ Parce que mes cases noires ne seraient plus gardées
- Parce que le fou c8 serait échangé aussi
- Parce qu'il gagnerait un pion

# stonewall-dutch-b3 | 7.b3 : il veut échanger par Fa3 | ...De7 l'empêche, puis ...b6 ou ...Fd7-e8-h5.
@ d4 f5 c4 e6 g3 Nf6 Bg2 d5 Nf3 c6 O-O Bd6 b3 | Un petit coup, un vrai plan : Fa3 pour échanger ton bon fou.
? Qe7 | Garde a3. | La dame, une case. | Voilà l'échange retardé.
> Bb2 | Il change de diagonale et vise e5.
? O-O/b6/a5/Nbd7 | Roque. | Petit roque. | Bien.
> Nbd2 | Il prépare Ce5 et Cdf3.
? b6/a5/Bd7/Nbd7 | Donne un avenir au fou c8. | Un petit pion. | En b7, il attendra ...c5. L'ancien chemin est ...Fd7-e8-h5.
> Ne5 | Il s'installe.
? Bb7 | Développe. | Le fou c8. | Ne prends pas e5 trop vite : dxe5 lui ouvrirait la colonne d et chasserait f6.
> Rc1 | Il prend la colonne.
? Nbd7/a5/Ne4/c5/Rc8 | Conteste e5. | Le cavalier dame. | Ensuite ...Tac8 et ...c5 : ton mur se met à avancer.
q Quand jouer ...c5 dans le Stonewall ? | La poussée ouvre la diagonale de ton fou b7 et attaque d4. Mal préparée, elle affaiblit d5.
+ Après ...b6, ...Fb7 et ...Cbd7
- Au cinquième coup
- Jamais, le mur ne bouge pas

# stonewall-dutch-bf4 | 7.Ff4 : l'échange direct | Tu doubles ses pions, il gagne e5.
@ d4 f5 c4 e6 g3 Nf6 Bg2 d5 Nf3 c6 O-O Bd6 Bf4 | Il propose l'échange tout de suite.
? Bxf4 | Accepte en abîmant son roque. | Prends. | Son pion g ne protège plus h4 ni f4.
> gxf4 | Il reprend.
? O-O/Nbd7/Qe7 | Roque. | Petit roque. | La colonne g est ouverte, pour lui comme pour toi.
> e3 | Il consolide.
? Nbd7/Qe7/Ne4/Kh8/Bd7 | Développe. | Le cavalier dame. | Il garde e5 et passera par f8 ou f6.
> Qc2 | Il vise f5.
? Kh8/Qe7/Ne4/a5/Qe8 | Libère g8. | Le roi au coin. | Plan : ...Tg8, ...Ce4, ...Cdf6 et ...g5. La colonne g sera à toi.
> Nc3 | Il se développe.
? Ne4/Qe8/Qe7/a5/dxc4 | Prends l'avant-poste. | Le cavalier roi. | S'il échange en e4, ...fxe4 chasse son cavalier et ouvre ta colonne f.

# stonewall-dutch-attack | L'attaque : ...Ce4, ...Tf6, ...Th6 | Contre e3 et Fd3, le mur devient une rampe.
@ d4 f5 c4 e6 Nc3 Nf6 e3 d5 Nf3 c6 Bd3 | La formation la plus fréquente entre amateurs : son fou mord sur f5.
? Bd6/Ne4 | Vise h2. | Le fou, deux cases. | Pas de fou en g2 : son roi sera moins gardé.
> O-O | Il roque juste devant tes pièces.
? O-O/Ne4 | Roque. | Petit roque. | La tour f8 a un avenir.
> Qc2 | Il surveille e4.
? Ne4 | Installe-toi. | Le cavalier roi. | S'il prend deux fois, ton pion arrive en e4 et chasse f3.
> b3 | Il se développe lentement.
? Nd7/Rf6/Qf6/Bd7/Qe7/Nxc3 | Amène du renfort. | Le cavalier dame. | Il garde e5, le dernier refuge de ses pièces.
> Bb2 | Il achève son développement.
? Rf6/Qe7/Ndf6/Qf6 | Lance la tour. | La tour f8, deux cases. | Direction h6. Avec ...Dh4, trois pièces regardent h2.
> Rfe1 | Il donne une case à son roi.
? Rh6 | Complète la rampe. | La tour glisse. | h2 est attaqué par la tour et le fou. ...Dh4 est la suite. Il doit déjà affaiblir son roque.
* r:h6h2 r:d6h2 g:d8h4

# stonewall-dutch-nh3 | Contre Ch3 et Ff4 | Le plan le plus savant des blancs.
@ d4 f5 c4 e6 g3 Nf6 Bg2 d5 Nh3 | Une idée fine : de h3, ce cavalier ira en f4 ou d3 pour tenir e5.
? c6/Be7/Bd6 | Pose ton mur. | Un petit pion. | Bien.
> O-O | Il roque.
? Bd6/Be7 | Développe. | Le fou, deux cases. | S'il joue Ff4, tu auras le choix.
> Bf4 | Il propose l'échange. Cette fois, refuse !
? Be7/O-O | Garde ton fou. | Une case en arrière. | Si tu prenais en f4, Cxf4 donnerait à ce cavalier sa case de rêve.
> Nd2 | Il prépare Cf3.
? O-O | Roque. | Petit roque. | Et ...h6 puis ...g5 menace de gagner le fou f4.
> Nf3 | Il se place.
? Ne4/dxc4/h6/a5/Nbd7/Nh5 | Prends l'avant-poste. | Le cavalier roi. | Ensuite ...Cd7 et ...g5 : tu gagnes de l'espace en attaquant ce fou.

# stonewall-dutch-order | Quand le mur est une erreur | Le clouage 4.Fg5 et le gênant Ff4.
@ d4 e6 c4 f5 Nc3 Nf6 Bg5 | Il cloue avant que tu construises.
? Be7/Bb4 | Décloue. | Le fou, une case. | Pas de panique : le mur peut attendre un coup.
> Bxf6 | Quatre fois sur dix, il échange.
? Bxf6 | Reprends. | Le fou. | Les deux fous et une belle diagonale : tu as gagné au change.
> e3 | Il se développe.
? O-O/c5/d6 | Roque. | Petit roque. | Ici, oublie le Stonewall : avec ce fou en f6, vise ...d6 et ...e5 ou ...c5.
@ d4 e6 c4 f5 Nc3 Nf6 Nf3 d5 Bf4 | La vraie critique du mur : son bon fou est déjà dehors.
? Nc6/Bd6/a6/Be7 | Conteste e5 autrement. | Le cavalier dame. | Moins classique que ...c6, mais plus actif ici.
> e3 | Il se développe.
? Bd6 | Propose l'échange. | Le fou, deux cases. | S'il prend, ta dame arrive en d6 et garde e5.
> Bxd6 | Il échange.
? Qxd6/cxd6 | Reprends. | La dame. | Puis ...O-O, ...b6, ...Ce4. Le moteur donne presque un pion aux blancs : retiens qu'il vaut mieux attendre g3 pour poser le mur.
q Quand faut-il éviter le mur Stonewall ? | Le mur enferme ton fou c8, et son fou dehors contrôle e5. Contre Ff4 précoce, ...Fe7 et ...d6, la classique, est souvent meilleur.
+ Quand son fou de cases noires est déjà actif en f4 ou g5
- Quand il joue g3 et Fg2
- Quand il a roqué

# stonewall-dutch-exchange | S'il échange en d5 | cxd5 exd5 : ton fou c8 dit merci.
@ d4 e6 c4 f5 Nc3 Nf6 e3 d5 cxd5 | Il ouvre la colonne c, plus d'une fois sur trois.
? exd5 | Reprends vers le centre. | Le pion e6. | Ton mauvais fou vient de guérir : la diagonale c8-h3 est à moitié ouverte.
> Bd3 | Il se développe.
? c6/g6/Bd6 | Consolide d5. | Un petit pion. | d5 et f5 tiennent ensemble la case e4.
> Nf3 | Il se développe.
? Bd6 | Vise h2. | Le fou. | Bien.
> O-O | Il roque.
? O-O | Roque. | Petit roque. | Bien.
> Qc2 | Il vise f5.
? Ne4/g6 | Garde f5 en prenant l'avant-poste. | Le cavalier roi. | Colonne e à toi, attaque à l'aile roi. Lui cherchera b4-b5 : va plus vite.
q Que gagne chacun à cet échange ? | Lui, la colonne c et l'attaque b4-b5. Toi, un fou libre, la colonne e et un avant-poste en e4 qui ne bougera plus.
+ Lui la colonne c, moi la colonne e et mon fou c8
- Rien ne change
- Je perds le pion d5

# stonewall-dutch-autrement | S'il n'avance pas c4 | Le Londres, le Colle, et 2.e4.
@ d4 e6 Nf3 f5 e3 | Le Colle ou un Londres en retard.
? Nf6 | Développe. | Le cavalier roi. | Bien.
> Bd3 | Son fou vise h7, mais f5 le bloque.
? b6/d5/c5 | Sans c4, choisis mieux que le mur. | Un petit pion. | ...Fb7 prend la diagonale : aucun pion d5 ne la ferme.
> O-O | Il roque.
? Bb7 | Développe. | Le fou c8. | Il vise g2, ta tour f8 suivra.
> c4 | Il prend de l'espace enfin.
? Be7/Bd6/Bb4 | Développe. | Une case. | ...O-O, ...Ce4, ...Tf6 : la même attaque, avec un très bon fou.
@ d4 e6 e4 | Voici le prix de 1...e6 : il entre dans la française.
? d5 | Joue-la : tu y seras chez toi. | Le pion d, deux cases. | Près d'un adversaire sur deux pousse e5. Le cours sur la française t'attend.
> exd5 | Un sur quatre échange.
? exd5 | Reprends. | Le pion e6. | Partie ouverte et équilibrée. Si tu refuses la française, joue 1...f5 tout de suite.
@ d4 f5 Nf3 e6 Bf4 Nf6 e3 | Le Londres contre ton début de mur.
? b6/Be7/d6 | Évite d5 ici aussi. | Un petit pion. | Son fou f4 est dehors : le mur lui donnerait e5.
> Be2 | Il se développe.
? Bb7/Be7 | Développe. | Le fou c8. | ...Fe7, ...O-O, ...Ce4 et ...d6 : tout est harmonieux, et rien n'est faible.

# stonewall-dutch-mirror | Mur contre mur | Ce5 et f4 : son avant-poste contre le tien.
@ d4 f5 c4 e6 Nc3 Nf6 e3 d5 Nf3 c6 Bd3 Bd6 O-O O-O Ne5 | Son cavalier est superbe. Que faire ?
? Nbd7/Ne4 | Conteste-le. | Le cavalier dame. | Un cavalier en e5 ne se laisse jamais tranquille.
> f4 | Il le bétonne : un mur contre un mur.
? Ne4 | Réponds par ton propre avant-poste. | Le cavalier roi. | Son fou c1 est aussi mauvais que ton fou c8. Égalité.
> Nxe4 | Il échange.
? fxe4 | Chasse son fou. | Le pion f. | La colonne f est semi-ouverte, son fou d3 doit partir.
> Be2 | Il recule.
? Nxe5 | Échange son meilleur cavalier. | Prends. | Quel que soit le pion qui reprend, e5 deviendra une cible.
> fxe5 | Il reprend, et la colonne f s'ouvre.
? Rxf1+/Bc7/Be7 | Échange les tours actives. | Prends avec échec. | Puis ...Fc7, ...Fd7 et ...Dh4 ou ...Dg5 : c'est toi qui joues.
`,
);

export const MORE_BLACK_DUTCH = [leningrad, stonewall];
