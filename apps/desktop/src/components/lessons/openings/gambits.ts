/** Gambits, for both sides. Format: see build.ts. */
import { opening } from "./build";

const danish = opening(
  {
    id: "danish",
    title: "Danois, Göring et Halloween",
    description: "Des pions, et même une pièce, contre l'initiative. À servir en partie rapide. Avec la réponse au gambit Englund.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 e5 d4 exd4 c3 dxc3 Bc4",
  },
  `
# danish | Le gambit danois | Deux pions pour deux fous furieux.
@ e4 e5 d4 exd4 | On ouvre le centre au deuxième coup.
? c3 | Offre un pion. | Le pion c avance d'une case. | Le gambit danois.
> dxc3 | Accepté.
? Bc4/Nxc3 | Offre même le deuxième, ou reprends. | Le fou f1 vise f7. | Fc4 ! Deux pions contre deux fous merveilleux.
> cxb2 | Ils prennent tout.
? Bxb2 | Reprends avec le fou. | Il attend déjà en c1. | Tes fous balaient toute la planche, vers f7 et vers g7.
* g:c4f7 g:b2g7
q Quelle est la meilleure défense noire ? | ...d5 ! rend un pion pour fermer la diagonale du fou c4 et sortir les pièces. Le jeu devient égal.
+ Rendre un pion avec ...d5
- Prendre un troisième pion
- Sortir la dame en h4

# danish-d5 | Le danois refusé par ...d5 | La réponse des joueurs prudents.
@ e4 e5 d4 exd4 c3 d5 | Ils connaissent : ils ne prennent pas.
? exd5 | Prends. | Le pion e4 capture. | Le centre s'ouvre.
> Qxd5 | La dame au centre.
? cxd4 | Reprends ton pion. | Le pion c3 capture. | Un pion isolé en d4, mais des pièces libres.
> Nc6 Nf3 Bg4 | Ils appuient sur d4.
? Be2/Nc3 | Développe et brise le clouage. | Le fou f1 se place derrière le cavalier. | Matériel égal, jeu ouvert. Cc3 viendra chasser la dame.

# goring | Le gambit Göring | L'écossaise version gambit.
@ e4 e5 Nf3 Nc6 d4 exd4 | Nous sommes dans l'écossaise.
? c3 | Offre un pion. | Le pion c2 avance d'une case. | Le gambit Göring, cousin du danois.
> dxc3 | Accepté.
? Nxc3/Bc4 | Reprends en développant. | Le cavalier b1. | Centre, colonnes, développement : le trio des gambits.
> Bb4 | Ils clouent ton cavalier.
? Bc4 | Vise f7. | Le fou f1 sort. | Puis roque ou Db3, avec une pression réelle pour ton pion.

# halloween | Le gambit Halloween | Un cavalier contre le centre : pour s'amuser.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 | Les quatre cavaliers, position tranquille... sauf si tu décides autrement.
? Nxe5 | Sacrifie un cavalier ! | Prends le pion e5. | Le gambit Halloween. Objectivement mauvais, mais effrayant en blitz.
> Nxe5 | Ils prennent.
? d4 | Chasse le cavalier. | Le pion d avance de deux cases. | Tes pions vont pourchasser leurs cavaliers.
> Ng6 | Il recule.
? e5 | Chasse l'autre. | Le pion e avance. | Le cavalier rentre souvent en g8. Tu as le centre, ils ont une pièce de plus.
> Ng8 | Tout est rentré au garage.
q Faut-il jouer ce gambit en partie sérieuse ? | Une pièce contre un pion et du temps, c'est trop cher si l'adversaire reste calme. Garde-le pour rire.
+ Non, seulement en partie rapide
- Oui, il gagne par force
- Oui, contre les plus forts

# englund-white | Réfuter le gambit Englund | 1.d4 e5 : l'arme des pièges en ligne.
> d4 e5 | Tu le croiseras souvent en ligne. Prends, et connais le piège.
? dxe5 | Prends le pion. | Le pion d4 capture. | Un pion de plus. Maintenant, prudence.
> Nc6 Nf3 Qe7 | La dame vise e5... et prépare ...Db4+.
? Nc3/Bg5/Bf4 | Développe sans tomber dans le piège. | Le cavalier dame est le plus simple. | Cc3 menace déjà Cd5.
> Nxe5 | Ils récupèrent le pion, mais ils sont en retard.
? Nd5 | Attaque la dame et c7. | Ton cavalier saute au centre. | La dame doit bouger en gardant c7 : les noirs souffrent.
* g:d5e7 g:d5c7
`,
);

const blackmar = opening(
  {
    id: "blackmar-diemer",
    title: "Le gambit Blackmar-Diemer",
    description: "1.d4 d5 2.e4 : un pion contre la colonne f. Toutes les défenses noires, l'attaque De1-h4 et le piège Halosar.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "d4 d5 e4 dxe4 Nc3 Nf6 f3",
  },
  `
# bdg-idea | L'idée du gambit | e4, Cc3, f3 : ouvrir la colonne f.
> d4 d5 | On attend de toi une partie calme de l'aile dame. Surprise !
? e4 | Offre le pion e. | Il avance de deux cases. | Le gambit Blackmar-Diemer, le préféré des attaquants pressés.
> dxe4 | Il prend.
? Nc3 | Attaque e4 en développant. | Le cavalier dame. | Ne reprends pas : prépare.
! f3 | Trop tôt : ...e5 ! est très bon pour les noirs. Cc3 d'abord.
> Nf6 | Il défend.
? f3 | Le cœur du gambit. | Un petit pion attaque e4. | Il prend, et ta colonne f s'ouvre.
> exf3 | Accepté.
? Nxf3 | Reprends en développant. | Le cavalier roi. | Deux cavaliers sortis, un centre, une colonne. Pour un seul pion.
q Quelle est la formation d'attaque ? | Le fou en d3 ou c4, la tour f1 sur la colonne ouverte, la dame par e1 vers h4 : toujours la même recette.
+ Fd3, O-O, De1 et Dh4
- O-O-O et h4-h5 à chaque fois
- Échanger les dames, puis pousser d5

# bdg-euwe | La défense Euwe | 5...e6 : solide mais serrée.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 | Il enferme son fou c8.
? Bg5/Bd3 | Cloue le cavalier. | Le fou c1. | Le gardien de h7 est occupé.
> Be7 | Il brise le clouage.
? Bd3 | Vise h7. | Le fou f1. | Toute la recette se met en place.
> O-O | Il roque dans la gueule du loup.
? O-O/Qd2 | Roque d'abord : la tour rejoint la colonne f. | Petit roque. | Et e1 est libre pour ta dame.
> Nc6 | Il attaque d4.
? Qe1/Kh1 | Amène ta dame. | Vers h4, en passant par e1. | Dh4 arrive : f6 et h7 ont trop de travail. Tant pis pour d4 !
> Nxd4 | Il prend.
? Rd1 | Amène la dernière pièce. | Ta tour a1, derrière le fou d3. | Le fou d3 cache ta tour : dès qu'il part avec échec en h7, d4 tombe.
* r:d3h7 r:d1d4 happy

# bdg-attaque | L'attaque sur h7, coup par coup | Fg5, Fd3, De1-h4 : ce qui se passe quand il traîne.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5 Be7 Bd3 O-O O-O Nbd7 | Un coup normal, et déjà trop lent. Ton monde est en place : amène la dame.
? Qe1 | Vers h4. | Une case à côté de sa maison. | De h4, elle vise h7 avec le fou d3. Le cavalier f6 est le seul gardien, et ton fou g5 le cloue presque.
* g:e1h4 g:d3h7 r:g5f6
> h6 | Il croit te faire reculer.
? Qh4 | Ne recule pas ! | La dame continue son chemin. | Tu laisses le fou en prise : s'il le mange, la colonne h s'ouvre.
! Bh4 | Trop sage : ta dame n'a plus h4, et il respire.
> hxg5 | Il a faim : c'est la faute. ...Cd5 tenait mieux.
? Nxg5 | Reprends en menaçant mat. | Le cavalier f3. | Dh7+ arrive, et la tour f1 vient de s'ouvrir sur f6.
> g6 | Il bouche la diagonale.
? Qh6 | Approche encore. | Une case de plus sur la colonne h. | Tf3-h3 suit, et Fxg6 aussi. Une pièce de moins, une attaque gagnante.
q Pourquoi ce sacrifice marche-t-il ici ? | Compte : dame, fou, cavalier et tour f1 attaquent, son fou c8 et sa tour a8 dorment. Quatre contre deux autour du roi.
+ Quatre attaquants contre deux défenseurs
- Parce qu'un fou ne vaut rien contre un roi roqué | C'est le nombre de pièces près du roi qui décide, pas leur valeur.
- Parce qu'il n'a pas encore bougé sa dame | Détail : ce sont ses pièces de l'aile dame, encore couchées, qui manquent à la défense.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5 Be7 Bd3 O-O O-O b6 Qe1 Bb7 Qh4 Nbd7 | Autre décor : il sort son fou en b7. Le coup naturel ...Cbd7 était une erreur.
? Bxh7+ | Regarde h7 : combien d'attaquants ? | Le fou frappe avec échec. | Si ...Cxh7, le fou e7 n'est plus défendu que par la dame.
> Nxh7 | Il reprend.
? Bxe7 | Ramasse le reste. | L'autre fou. | Dame et tour f8 sont attaquées ensemble : tu gagnes la qualité et un pion, avec l'attaque en prime.

# bdg-teichmann | La défense Teichmann | 5...Fg4 : il échange un attaquant.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 | Il cloue ton cavalier.
? h3 | Demande-lui. | Un petit pion. | Il doit choisir.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame, active. | Tu as la paire de fous, et b7 est attaqué.
> c6 | Il défend b7.
? Be3/g4 | Défends d4 en développant. | Le fou c1. | Puis O-O-O et g4 : l'attaque roule.
> e6 | Il se construit.
? Bd3/O-O-O/g4 | Continue. | Vers h7, encore. | Deux fous et une colonne ouverte contre un pion.

# bdg-teichmann-2 | Teichmann : quand il est gourmand | ...Dxd4, ...Cc6 et la retraite ...Fh5.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 Qxd4 | Un deuxième pion gratuit ? Regarde b7.
* g:f3b7 happy
? Qxb7 | Punis-le. | Ta dame plonge à l'aile dame. | La tour a8 est attaquée, et ...Dd7 perdrait encore du temps.
> Qb6 | Il propose l'échange pour sauver la tour. Mais qui garde encore la huitième rangée ?
? Qxc8# | Conclus. | Regarde tous les échecs. | Mat ! La dame d8 est partie, le fou c8 et la tour a8 dormaient.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 Qxd4 Qxb7 c6 | S'il ouvre une porte à son roi, il sauve le mat, pas la tour.
? Qxa8 | Prends. | Le coin. | Une tour entière. Ta dame ressortira : Ca4, Fd2 et O-O-O viennent à son secours.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 Nc6 | Il développe et attaque d4. Naturel, mais ton fou f1 est libre et b7 tremble.
? Bb5 | Cloue ce cavalier. | Le fou des cases blanches, loin. | d5 menace de gagner la pièce clouée, et Fxc6+ d'ouvrir son aile dame.
! Bc4 | Cxd4 ! attaque ta dame. Il faut d'abord clouer ce cavalier.
> Qd6 | La dame garde c6 et déplace le problème.
? d5 | Attaque le cloué. | Le pion d. | Le cavalier est cloué. Il s'en sort par ...a6, mais tu ramasses au moins deux pions et b7 s'ouvre.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bh5 | Une fois sur trois, il garde son fou. Alors on le chasse.
? g4 | Poursuis-le. | Encore un pion. | Il n'a que g6.
> Bg6 | La seule case.
? Ne5/h4/Qe2 | Installe-toi, et menace h4-h5. | Le cavalier saute au centre. | C'est la Gunderam avec h3 en plus. Le fou g6 n'a plus d'air, et Fg2 visera b7.

# bdg-gunderam | La défense Gunderam | 5...Ff5 : on chasse le fou.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bf5 | Son fou se croit bien là.
? Ne5 | Prépare g4. | Le cavalier saute au centre. | Il vise f7 et soutient g4.
> e6 | Il se construit.
? g4 | Chasse le fou. | Deux cases. | En avant !
> Bg6 | Il recule. Le voilà presque enfermé.
? Qf3/Bg2/h4 | Continue la chasse. | Le pion h, ou une pièce vers b7. | h5 menace. Il devra affaiblir son camp.
q Que faire si 6...e6 7.g4 Fe4 ? | Cxe4 Cxe4, puis Df3 attaque e4 et f7 en même temps : une double menace.
+ Cxe4 suivi de Df3
- Roquer sans attendre
- Reculer le cavalier e5

# bdg-bogoljubov | La défense Bogoljubov | 5...g6 : l'attaque Studier.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 | La meilleure défense pour beaucoup : le fou en g7.
? Bc4/Bg5 | Vise f7. | Le fou f1. | Contre ...g6, c'est f7 la cible, pas h7.
> Bg7 | Voilà.
? O-O/Ne5 | Roque. | Petit roque. | La tour f1 regarde f7.
> O-O | Il roque.
? Qe1 | La manœuvre typique. | Vers h4. | L'attaque Studier : même d4 est offert.
> Nc6 | Il attaque d4.
? Qh4 | N'y pense pas : attaque. | La colonne h. | Fh6, Cg5, et la tour f1 : tout converge.
* g:h4h7 g:c4f7

# bdg-bogo-2 | Contre ...g6 : le grand roque | Ff4, Dd2, O-O-O et Fh6 : le plan le plus sain.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 | L'attaque De1-h4 est spectaculaire, mais une bonne défense la repousse. Voici plus solide.
? Bf4/Bg5/Bc4 | Prépare le grand roque. | Le fou c1 sort. | Dd2 et O-O-O suivent : ta tour sera en d1, derrière d4.
> Bg7 | Il installe son fou, son meilleur défenseur.
? Qd2 | Vise h6. | La dame derrière le fou. | Fh6 échangera ce fou g7. Sans lui, les cases noires autour de son roi sont vides.
* g:f4h6 g:d2h6
> O-O | Il roque.
? O-O-O | Toi aussi, de l'autre côté. | Grand roque. | Roques opposés : tes pions g et h peuvent courir sans exposer ton roi.
> c6 | Il se prépare à l'aile dame.
? Bh6/Kb1/h4/h3/Bd3 | Échange le défenseur. | Le fou entre en h6. | Puis Fxg7, h4-h5 et Dh6. Tu as toujours un pion de moins, mais un plan simple et lui un seul : tenir.
q Quel est l'ordre des opérations contre un roi en g8 avec un fou g7 ? | D'abord supprimer le fou g7, ensuite ouvrir la colonne h, enfin amener la dame en h6. Dans un autre ordre, le fou tient tout.
+ Échanger le fou g7, ouvrir la colonne h, puis entrer avec la dame
- Dame en h6 d'abord, on verra ensuite | Le fou g7 la chasserait, ou l'enfermerait.
- Échanger les dames, puis pousser les pions | Avec un pion de moins, on garde les dames !

# bdg-halosar | Le piège Halosar | La version Ryder : 5.Dxf3 et mat en c7.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 | Il existe une version encore plus folle.
? Qxf3/Nxf3 | Offre un deuxième pion. | Reprends avec la dame. | Le gambit Ryder : d4 est en prise.
> Qxd4 | Il accepte.
? Be3 | Chasse la dame en développant. | Le fou c1. | Elle va où ?
> Qb4 | L'erreur naturelle.
? O-O-O | Roque, sans défendre b2. | Du côté dame. | La tour arrive en d1, face au roi noir.
> Bg4 | Il croit gagner une pièce entière.
* happy
? Nb5 | Laisse-lui la dame. | Le cavalier vise c7. | Si ...Fxf3, alors Cxc7 est mat !
> Bxf3 | Il n'a rien vu.
? Nxc7# | Conclus. | c7. | Mat ! Le piège Halosar.

# bdg-lemberger | Le contre-gambit Lemberger | 3...e5 : il contre-attaque.
@ d4 d5 e4 dxe4 Nc3 e5 | Il refuse ton attaque et ouvre le centre lui aussi.
? Nxe4/Nge2/dxe5 | Reste simple. | Reprends ton pion. | Pas de pion de moins cette fois.
! d5 | f5 ! et son centre avance tout seul. Il ne faut pas fermer.
> Qxd4 | Il prend.
? Bd3 | Développe et garde e4. | Le fou f1. | Sa dame est exposée, tu vas gagner des temps.
> Nc6 | Il se développe.
? Nf3 | Chasse la dame. | Le cavalier roi. | Un temps de gagné, un de plus vers le roque.
> Qd5 | Elle s'écarte.
? O-O/Qe2 | Roque. | Petit roque. | Te1 arrive contre e5. Tu as un pion de moins, une grande avance de développement et une dame adverse au milieu.
@ d4 d5 e4 dxe4 Nc3 e5 Nge2 | Si tu préfères récupérer ton pion sans discuter, voici l'autre choix.
> exd4 | Il prend.
? Qxd4 | Propose l'échange. | La dame, pas le cavalier. | Sans les dames, ton avance de développement compte double.
> Qxd4 | Il accepte.
? Nxd4 | Reprends. | Le cavalier. | Cdb5 menace c7 tout de suite, et e4 est à ta portée. Égalité avec le trait : très jouable.
q Que faire si l'adversaire refuse un gambit ? | Le gambit donne du temps. S'il refuse, garde le centre et développe-toi : tu n'as rien perdu.
+ Jouer simplement, avec un bon centre
- Sacrifier autre chose à tout prix
- Proposer nulle

# bdg-nc6 | Les autres défenses : 5...Cc6 et 5...c6 | Le coup naturel, et la défense Ziegler.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Nc6 | Un développement normal. Il vise d4 et prépare ...Fg4.
? Bb5/Bc4 | Cloue ce cavalier. | Le fou f1, plus loin que d'habitude. | Tant qu'il est cloué, d4 ne risque rien. Ce5 devient une vraie menace.
> Bg4 | L'erreur la plus naturelle !
? d5 | Frappe le cloué. | Un pion attaque le cavalier c6. | Il ne peut pas bouger : tu gagnes une pièce, ou presque.
* g:b5e8 g:d5c6 happy
> a6 Ba4 b5 | Il se débat.
? Nxb5 | Continue de prendre. | Le cavalier entre à son tour. | Si ...axb5, Fxb5 et c6 tombe. Son roi est toujours au centre.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 c6 | La défense Ziegler : solide, et souvent choisie par ceux qui ont étudié.
? Bd3/Bc4/Bf4 | Développe vers son roi. | Le fou roi. | Contre un mur, on n'attaque pas trop tôt : on empile les pièces.
> Bg4 | Il cloue.
? h3/O-O/Be3 | Demande-lui. | Le petit pion habituel. | S'il prend, tu reprends avec la dame et tu as les deux fous, comme dans la Teichmann.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame. | d4 est offert : s'il le prend, Fe3 et O-O-O gagnent des temps contre sa dame.
q Il a tout bien défendu et garde son pion. Que faire ? | Un gambit se paie en activité. Garde les dames, double tes tours sur les colonnes e et f, et cherche les cases e5 et f7.
+ Garder les dames et les tours, presser sur e et f
- Échanger pour simplifier | Chaque échange rapproche la finale, où son pion de plus gagne.
- Tout sacrifier avant qu'il soit trop tard | Tant que tes pièces sont actives, il n'est pas trop tard. Attends la vraie cible.

# bdg-autrement | S'il joue autre chose : 2...e6, 2...c6, 2...Cf6 | Un joueur sur trois ne prend pas ton pion.
@ d4 d5 e4 e6 | Il refuse et te voilà... dans une française ! Pas de panique, tu as l'espace.
? Nc3/Nd2/e5 | Soutiens e4 simplement. | Le cavalier dame. | Même coup que dans ton gambit. Ton centre est plus grand que le sien.
> Bb4 | Il cloue le cavalier.
? e5/exd5 | Gagne de l'espace. | Avance ton pion attaqué. | e4 n'a plus besoin de gardien. Ton pion e5 lui prend la case f6.
> c5 | Il attaque la base, comme il se doit.
? a3/Nf3/Bd2 | Demande au fou. | Un petit pion au bord. | S'il échange, tu as les deux fous et g7 sans gardien : Dg4 sera pour toi.
@ d4 d5 e4 c6 | Une Caro-Kann. Il n'aime pas les gambits.
? e5/Nc3/Nd2/exd5 | Prends l'espace. | Le pion avance d'une case. | La variante d'avance va bien à ton style : tu attaqueras à l'aile roi.
> Bf5 | Son fou sort, comme toujours.
? h4/Nf3/Be2/Nc3 | Mets ce fou en danger. | Un pion du bord. | g4 puis h5 menacent de l'enfermer. Une personne sur six se trompe ici.
* g:g2g4 g:h4h5
> h6 | Il lui fait une cachette.
? g4 | Chasse-le. | Deux cases. | Fe4 f3 Fh7, puis e6 ! et son roi ne trouvera plus de repos.
@ d4 d5 e4 Nf6 | Il contre-attaque ton pion au lieu de le prendre.
? e5/exd5 | Punis-le. | Avance avec gain de temps. | Son cavalier recule et tu as pris tout le centre sans rien donner. C'est nettement mieux pour toi.
! Nc3 | Cxe4 ! Cxe4 dxe4 : tu as perdu ton pion sans avoir la colonne f.
> Nfd7 | Il recule, ou il va en e4 où f3 le chassera.
? Nf3/c3/Bd3/f4 | Développe derrière ta chaîne. | Le cavalier roi. | ...c5 va venir : soutiens d4. Tu joues une française où son cavalier est mal placé.
@ d4 d5 e4 c5 | Tout s'ouvre ! Un joueur agressif, un peu trop.
? dxc5/exd5 | Prends. | Un pion au choix, le plus simple est en c5. | Il ne peut pas tout reprendre à la fois.
> Qa5+ | Il veut récupérer c5 avec échec.
? Qd2/c3/Nc3 | Pare en proposant l'échange. | La dame s'interpose. | S'il échange, tu gardes un pion de plus et tu es développé.

# bdg-autrement-2 | S'il joue autre chose : au troisième coup | 3...f5, 3...Ff5, 3...Cc6 et 3...e6.
@ d4 d5 e4 dxe4 Nc3 f5 | Il s'accroche au pion. Un joueur sur six ! Et il ouvre son propre roi.
? f3/Bg5 | Ouvre des lignes, comme prévu. | Le même petit pion que d'habitude. | S'il prend, sa diagonale h5-e8 et sa colonne e sont à toi.
> exf3 | Il prend.
? Nxf3 | Reprends en développant. | Le cavalier roi. | Tu as déjà un avantage réel : son pion f5 affaiblit e6, e5 et tout son roque.
> Nf6 | Il se développe.
? Bc4/Bb5+/Bg5 | Vise f7 et e6. | Le fou, en pleine diagonale. | Il ne peut plus roquer facilement. Ensuite O-O, Ce5 et Dh5+ dans l'air.
@ d4 d5 e4 dxe4 Nc3 Bf5 | Il défend e4 avec son fou. Chassons le gardien.
? g4/f3 | Attaque le défenseur. | Deux cases, à l'aile roi. | Le fou doit garder e4 depuis g6, et il n'y sera pas tranquille.
! Bf4 | Cf6 et il a un pion de plus sans aucun souci.
> Bg6 | Comme prévu.
? Nge2/Bg2 | Prépare Cg3 ou Cf4. | Le cavalier passe par la petite porte. | De f4, il attaque ce fou ; de g3, il reprend e4. h4-h5 est aussi dans l'air.
> e5 | Il frappe au centre.
? Be3/h4/dxe5 | Soutiens d4. | Un fou. | Fg2, Cg3 et Cgxe4 : ton pion revient, et ton aile roi est plus active que faible.
@ d4 d5 e4 dxe4 Nc3 Nc6 | Il attaque d4 au lieu de garder e4.
? d5 | Chasse-le. | Le pion avance d'une case. | Un temps gagné, et e4 tombera ensuite.
! Nxe4 | Dxd4 et il a récupéré ton pion d4 avec la dame au centre.
> Nb4 | Il va se perdre.
? a3 | Encore ! | Un petit pion au bord. | Il n'a plus que a6 : un cavalier au bord dès le cinquième coup.
> Na6 | Au bord.
? Nxe4/Be3/Bxa6/Bb5+ | Reprends ton pion. | Le cavalier. | Matériel égal, gros centre, trois temps d'avance : c'est mieux que le gambit lui-même.
@ d4 d5 e4 dxe4 Nc3 e6 | Il rend le pion et joue une française Rubinstein.
? Nxe4 | Reprends-le. | Rien de plus simple. | Tu as l'espace et des pièces libres. Aucun pion à regretter.
> Nf6 | Il propose un échange.
? Nxf6+/Bd3/Bg5 | Échange ou soutiens. | Prends avec échec. | S'il reprend avec la dame, tu la chasseras avec Fg5 ou Ce5.
> Qxf6 | La dame sort tôt.
? Nf3/Bd3/c3 | Développe. | Le cavalier roi. | Fg5 arrive avec gain de temps. Fd3, O-O et Te1 suivent : une belle attaque sans pion de moins.

# bdg-autrement-3 | S'il joue autre chose : après 4.f3 | 4...Ff5, 4...e6, 4...e5, 4...e3 et 4...c5.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 Bf5 | Il refuse d'ouvrir ta colonne f. C'est un bon coup : respecte-le.
? fxe4/g4 | Reprends ton pion. | Le pion f3. | Le matériel est égal après la suite, et ton centre est plus large.
> Nxe4 | Il compte sur l'échange pour tenir.
? Qf3 | Attaque deux pièces. | La dame derrière la colonne ouverte. | Le cavalier e4 et le fou f5 sont attaqués ensemble.
* g:f3e4 g:f3f5
> Nxc3 | Le plus précis.
? Qxf5/bxc3 | Prends le fou. | La dame. | Il a pris un cavalier, tu prends un fou. Il gardera un pion ; toi, les cases blanches et du jeu.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 e6 | Il se défend trop doucement.
? fxe4 | Reprends. | Le pion f. | Pion récupéré, deux pions au centre, colonne f ouverte : tout ton gambit, et gratuit !
> Bb4 | Il cloue pour attaquer e4.
? a3/Qd3/e5 | Demande-lui. | Le petit pion du bord. | S'il prend en c3, ses cases noires et g7 n'ont plus de gardien.
> Bxc3+ | Il échange.
? bxc3 | Reprends. | Le pion b. | S'il prend e4, Dg4 ! attaque le cavalier et g7 en même temps.
* g:d1g4 g:g4g7
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 e5 | Il frappe au centre une case trop loin.
? dxe5 | Prends. | Le pion d. | Son cavalier est attaqué, et s'il échange les dames, tu as le roi au centre mais un bon jeu.
> Nfd7 | Il veut reprendre e5.
? f4/Nxe4/Qd5 | Garde-le. | Un pion soutient l'autre. | Tu as un pion de plus maintenant. Le gambiteur, c'est lui !
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 e3 | Il rend le pion pour garder la colonne f fermée.
? Bxe3 | Prends-le. | Le fou c1. | Pion rendu, et tu as un centre, un développement et un plan tout prêt.
> e6 | Il se construit.
? Qd2/Bd3/h4 | Prépare le grand roque. | La dame devant le roi. | O-O-O, g4, h4 : f3 soutient tout l'assaut. On dirait une attaque anglaise, sans la sicilienne.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 c5 | La meilleure des petites réponses : il attaque d4.
? dxc5/d5 | Prends. | Le pion c5. | Une position ouverte, à peu près égale. Tu récupéreras e4 si tu joues vite.
> Qxd1+ | Il échange les dames.
? Kxd1/Nxd1 | Reprends avec le roi. | Au centre, sans les dames, il ne risque presque rien. | Le cavalier c3 reste sur e4. Ensuite Cxe4 et Fe3 pour garder c5 un moment.

# bdg-ordre | Y arriver par 1...Cf6, et la vérité sur ce gambit | L'ordre des coups, la version Ryder honnête, la valeur réelle.
@ d4 Nf6 | Il ne joue pas ...d5 : ton gambit est-il perdu ? Pas forcément.
? Nc3/f3 | Prépare e4. | Le cavalier dame. | S'il répond ...d5, tu joues e4 et tu retrouves ton gambit. Sinon, e4 te donne un grand centre.
> d5 | Il empêche e4... pense-t-il.
? e4 | Joue-le quand même. | Ton pion e. | Après ...dxe4, f3 : c'est exactement ta position.
> Nxe4 | La parade : il prend avec le cavalier. On l'appelle la défense Hübsch.
? Nxe4 | Échange. | Prends. | Son pion ira en e4, loin de chez lui.
> dxe4 | Il reprend.
? Be3/Bc4/Ne2/Bf4 | Développe et vise e4. | Un fou, sans te presser. | Ce2-g3 puis Dd2 : e4 devra être gardé longtemps. Un gambit sage, avec un pion de moins.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Qxf3 e6 | Attention avec le Ryder, 5.Dxf3 : s'il ne tombe pas dans le piège, tu dois jouer juste.
? Bf4/Be3 | Développe en gardant d4 par tactique. | Un fou, mais pas en g5. | O-O-O suit. Tu es un peu moins bien : c'est le prix du piège Halosar.
! Bg5 | Dxd4 et cette fois, il n'y a plus de piège : deux pions de moins.
q Que vaut honnêtement le Blackmar-Diemer ? | La machine dit que les noirs sont un peu mieux, environ un demi-pion. Entre humains, l'attaque est facile à jouer et la défense difficile.
+ Un demi-pion de moins, mais une attaque facile à jouer
- Il gagne par force | Aucun gambit ne gagne par force. Contre ...g6 ou ...c6 bien joués, il faut manœuvrer.
- Il perd par force | Loin de là : avec 5.Cxf3, tu gardes de vraies compensations.
`,
);

const evans = opening(
  {
    id: "evans",
    title: "Le gambit Evans complet",
    description: "Italienne et 4.b4 : les réponses 5...Fa5, 5...Fe7, 5...Fc5 et le refus 4...Fb6. L'arme de Morphy et de Kasparov.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 b4",
  },
  `
# evans-ba5 | Contre 5...Fa5 | La ligne principale : d4 et Db3.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 | Le capitaine Evans a inventé ce coup en mer, dit-on.
? b4 | Offre le pion. | Le pion b avance de deux cases. | Gambit !
> Bxb4 c3 Ba5 | Son fou évite d4 et garde un œil sur c3.
? d4 | Prends le centre. | Deux cases. | L'essentiel.
> d6 | La bonne défense.
? Qb3 | Vise f7. | La dame sort. | Deux attaquants sur f7.
> Qd7 | Il défend.
? dxe5/O-O/Nbd2 | Ouvre le jeu. | Prends en e5. | Fa3 arrivera sur la diagonale ouverte. Son roi n'a pas encore roqué.

# evans-be7 | Contre 5...Fe7 | La ligne de Kasparov contre Anand.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 | La retraite prudente.
? d4 | Prends le centre. | Deux cases. | Comme toujours.
> Na5 | Il attaque ton fou.
? Be2/Nxe5/Bd3 | Garde ton fou. | Une petite case. | L'idée de Kasparov : modeste et profonde.
> exd4 | Il prend.
? Qxd4 | Reprends avec la dame ! | Elle vise g7. | g7 et a5 tremblent.
> Nf6 | Il se développe.
? e5 | Chasse. | Le pion e avance. | Le centre et l'initiative valent bien un pion. Kasparov gagna ainsi en 25 coups.

# evans-bc5 | Contre 5...Fc5 | Le centre idéal.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 | Le fou reste sur sa diagonale : il va se faire bousculer.
? d4 | Frappe avec gain de temps. | Deux cases. | Voilà.
> exd4 | Il prend.
? cxd4/O-O | Reprends. | Le pion c3. | Un centre parfait.
> Bb6 | Il recule.
? O-O | Roque. | Petit roque. | Le roi d'abord.
> d6 | La « position normale » de l'Evans, analysée depuis 1850.
? Nc3/d5/Bb2 | Développe, ou avance. | Le cavalier dame. | Un pion de moins, tout le reste en plus.

# evans-declined | Le gambit refusé | 4...Fb6 : gagner de l'espace.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 | Il refuse poliment.
? a4 | Menace a5. | Le pion a avance de deux cases. | Son fou pourrait être enfermé.
> a6 | Il lui donne une cachette.
? Nc3/c3/O-O | Développe. | Un cavalier. | Tu vises d5.
> Nf6 | Il se développe.
? Nd5 | Saute au centre. | La case forte. | Il attaque le fou b6.
> Nxd5 | Il échange.
? exd5 | Gagne un temps. | Le pion e4. | Son autre cavalier doit partir. Tu as l'espace sans avoir donné de pion !
`,
);

const morra = opening(
  {
    id: "smith-morra",
    title: "Le gambit Smith-Morra complet",
    description: "Contre la sicilienne : développement éclair, colonnes c et d, sacrifice en d5, et le piège sibérien à éviter.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 c5 d4 cxd4 c3 dxc3 Nxc3",
  },
  `
# sm-classical | La mise en place | Cf3, Fc4, O-O, De2, Td1.
> e4 c5 | La sicilienne ? Très bien, on ouvre tout.
? d4 | Frappe tout de suite. | Deux cases. | Voilà.
> cxd4 | Il prend.
? c3 | Offre. | Un petit pion. | Le gambit.
> dxc3 Nxc3 Nc6 | Il se développe.
? Nf3 | Développe. | Le cavalier roi. | Vite.
> d6 | Il garde e5.
? Bc4 | Vise f7. | Le fou f1. | La case idéale.
> e6 | Il ferme la diagonale.
? O-O | Roque. | Petit roque. | Tout est rapide.
> Nf6 | Il se développe.
? Qe2 | Libère la case d1. | Un pas devant. | La tour f1 ira en d1, face à sa dame.

# sm-nd5 | Le sacrifice Cd5 | Quand son roi reste au centre.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 | Il tarde à roquer. Tes pièces, elles, sont prêtes.
? Bg5/Re1/Qe2 | Cloue et provoque. | Le fou c1. | Il va affaiblir son camp.
> f6 | Il chasse.
? Be3 | Recule. | Vers b6. | Ses cases noires et e6 sont faibles maintenant.
> b5 | Il gagne de l'espace.
? Bb3 | Garde ta diagonale. | Un pas en arrière. | e6 est ta cible. Cd5 est dans l'air !
q Quand le sacrifice en d5 est-il bon ? | Une pièce contre deux colonnes et son roi coincé. Compte tes attaquants avant de te lancer.
+ Son roi est au centre et tes tours sont en d1 et e1
- Quand les dames sont échangées
- Dès le cinquième coup

# sm-siberian | Le piège sibérien | Le seul vrai danger pour toi.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 | Attention : sa dame regarde h2.
* r:c7h2 r:g4h2 worried
q Pourquoi 9.h3 perd-il la partie ? | ...Cd4 ! attaque ta dame, et ...Dh2 mat menace. Si Cxd4, c'est mat en h2.
+ 9...Cd4 ! et la dame ou le roi tombe
- Le cavalier g4 est protégé par h5
- 9...Cxf2 gagne la tour
? Nb5/Rd1 | Trouve mieux. | Attaque sa dame. | Cb5 ! La dame doit bouger et le piège s'évapore.
! h3 | ...Cd4 ! Le piège sibérien : tu perds la dame.

# sm-declined | Refusé par 3...Cf6 ou 3...d3 | Une Alapin gratuite.
@ e4 c5 d4 cxd4 c3 Nf6 | Il attaque e4.
? e5 | Chasse. | Le pion e avance. | On rejoint l'Alapin.
> Nd5 | Au centre.
? Nf3/cxd4/Qxd4 | Développe. | Le cavalier roi. | d4 sera repris tranquillement.
> Nc6 | Il se développe.
? cxd4/Bc4 | Reprends. | Le pion c3. | Un beau centre, sans risque.
@ e4 c5 d4 cxd4 c3 d3 | Et s'il rend le pion ?
? Bxd3/c4 | Prends. | Le fou. | Développement et espace. c4 plus tard donnerait un étau de Maroczy.
`,
);

const wild = opening(
  {
    id: "wild-gambits",
    title: "Gambits blancs méconnus",
    description: "Aile, Tennison, Urusov, Milner-Barry, Cochrane : cinq surprises, avec leurs pièges et leur vraie valeur.",
    level: "intermediate",
    side: "white",
    group: "gambits",
    moves: "e4 c5 b4",
  },
  `
# wing-gambit | Le gambit de l'aile | 1.e4 c5 2.b4.
> e4 c5 | Encore la sicilienne. Attaquons son pion c.
? b4 | Offre l'aile. | Le pion b avance de deux cases. | Il va quitter le centre pour prendre.
> cxb4 | Il prend.
? a3/d4 | Ouvre la colonne a. | Un petit pion. | Et tu prendras tout le centre.
> d5 | La meilleure défense : au centre, encore.
? exd5 | Prends. | Le pion e4. | Bien.
> Qxd5 | Sa dame sort.
? Nf3/Bb2 | Développe. | Le cavalier roi. | Tu menaces axb4, et Cc3 un jour. Compensation correcte, sans plus.

# tennison | Le gambit Tennison | Contre la scandinave : le piège du fou g6.
> e4 d5 | La scandinave. Au lieu de prendre...
? Nf3/exd5 | Offre le pion e4. | Le cavalier roi. | Le gambit Tennison.
> dxe4 | Il prend.
? Ng5 | Attaque le pion. | Le cavalier avance. | Il vise aussi f7.
> Nf6 | Il défend.
? d3/Bc4 | Offre encore. | Un petit pion. | Et le piège s'arme.
> exd3 | Il prend.
? Bxd3 | Reprends. | Le fou f1. | Regarde sa dame, sur la colonne d...
> h6 | L'erreur ! Il chasse ton cavalier.
* happy
? Nxf7 | Sacrifie. | f7. | Le roi doit prendre.
> Kxf7 | Forcé, ou il perd une tour.
? Bg6+ | Le coup de grâce. | Un échec de fou. | Le fou s'offre, et ta dame prend la sienne en d8 !

# urusov | Le gambit Urusov | 1.e4 e5 2.Fc4 Cf6 3.d4.
@ e4 e5 Bc4 Nf6 | Le début du fou.
? d4/d3 | Ouvre. | Deux cases. | Le gambit Urusov.
> exd4 | Il prend.
? Nf3 | Développe. | Le cavalier roi. | e4 est offert.
> Nxe4 | Il prend.
? Qxd4 | Reprends en attaquant. | La dame au centre. | Son cavalier est attaqué et g7 est visé.
> Nf6 | Il recule.
? Bg5/Nc3 | Développe avec pression. | Le fou c1. | Puis Cc3 et O-O-O : une avance de développement énorme.
> Be7 | Il se défend.
? Nc3 | Continue. | L'autre cavalier. | Grand roque, Dh4 : une attaque à la Morphy.

# milner-barry | Le gambit Milner-Barry | Contre la française, variante d'avance.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 | Il presse d4. Et si on le donnait ?
? Bd3/a3/Be2 | Développe quand même. | Vers h7. | Le gambit Milner-Barry.
> cxd4 | Il prend.
? cxd4/O-O | Reprends. | Le pion c3. | Attention, la vraie idée vient.
> Bd7 | Il prépare ...Cxd4.
? O-O/Nc3 | Laisse d4. | Petit roque. | Si ...Cxd4 Cxd4 Dxd4, tu joues Cc3 avec un développement géant.
> Nxd4 Nxd4 Qxd4 | Il a pris.
? Nc3 | Développe. | Le cavalier dame. | Cb5 et Te1 arrivent. Son roi est au centre.
q Pourquoi pas ...Dxe5 ensuite ? | La colonne e s'ouvre : Te1 attaque la dame, puis Cxd5 ou Cb5. Son roi ne roquera jamais.
+ Te1 donne une attaque terrible
- C'est interdit
- La dame y est enfermée tout de suite

# cochrane | Le gambit Cochrane | Contre la Petroff : 4.Cxf7.
@ e4 e5 Nf3 Nf6 Nxe5 d6 | Tu connais la suite calme. Voici l'autre.
? Nxf7/Nf3 | Sacrifie un cavalier. | f7. | Le gambit Cochrane, vieux de deux siècles.
> Kxf7 | Il prend.
? d4 | Prends le centre. | Deux cases. | Deux pions et un roi baladeur contre une pièce.
> g6 | Il range son roi en g7.
? Nc3 | Développe. | Le cavalier dame. | Bien.
> Kg7 | Voilà.
? Be2/Bc4/Bf4 | Avance ton armée. | Un fou, ou le pion f. | f4, e5 : tes pions roulent. Le moteur préfère les noirs, les humains hésitent.
`,
);

const budapest = opening(
  {
    id: "budapest",
    title: "Le gambit de Budapest",
    description: "1.d4 Cf6 2.c4 e5. Récupérer le pion et attaquer : 4.Ff4, 4.Cf3, 4.e4, et le mat étouffé en d3.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "d4 Nf6 c4 e5 dxe5 Ng4",
  },
  `
# budapest-bf4 | Contre 4.Ff4 | La ligne principale, et le mat en d3.
> d4 Nf6 c4 | Il attend une ouverture sérieuse. Servons-lui un vin de Hongrie.
? e5 | Offre le pion. | Deux cases. | Le gambit de Budapest.
> dxe5 | Il prend.
? Ng4 | Attaque e5. | Le cavalier saute. | Le pion sera récupéré.
> Bf4 | Il le garde.
? Nc6 | Encore un attaquant. | Le cavalier dame. | Bien.
> Nf3 | Un défenseur de plus.
? Bb4+ | Donne échec. | Le fou f8. | Il doit choisir.
> Nbd2 | Il s'interpose.
? Qe7 | Dernier attaquant. | La dame devant le roi. | e5 va tomber. Et un piège est prêt.
> a3 | Il chasse ton fou...
* surprised
? Ngxe5 | Ignore-le ! | Prends avec le cavalier g4. | Si axb4, alors ...Cd3 est mat ! Le pion e2 est cloué.
* g:e5d3

# budapest-nf3 | Contre 4.Cf3 | ...Fc5 et l'attaque de tour.
@ d4 Nf6 c4 e5 dxe5 Ng4 Nf3 | Il se développe.
? Bc5 | Vise f2. | Le fou f8. | Il doit jouer e3.
> e3 | Forcé.
? Nc6 | Attaque e5. | Le cavalier dame. | Tu récupères bientôt.
> Be2 | Il se développe.
? Ngxe5/O-O | Reprends, ou roque. | Le cavalier g4. | Matériel égal.
> Nxe5 | Il échange.
? Nxe5 | Reprends. | L'autre. | Un beau cavalier central.
> O-O | Il roque.
? O-O/a5 | Roque, ou prépare la tour. | Petit roque. | ...a5 et ...Ta6-h6 : la célèbre montée de tour du Budapest !

# budapest-e4 | Contre 4.e4 | Il rend le pion pour l'espace.
@ d4 Nf6 c4 e5 dxe5 Ng4 e4 | Il préfère le centre.
? Nxe5 | Reprends. | Le cavalier. | Déjà égalité matérielle.
> f4 | Il chasse.
? Nec6/Ng6 | Recule bien. | Vers c6. | Ses pions avancés ont laissé des trous.
> Be3 | Il empêche ...Fc5.
? Bb4+ | Gêne-le. | Le fou f8. | Un échec utile.
> Nc3 | Il pare.
? Qh4+/Bxc3+ | Encore. | La dame va loin. | g3 affaiblira ses cases blanches. Puis ...Fxc3+ et ...De7 contre e4.

# fajarowicz | La Fajarowicz | 3...Ce4 : le cousin plus rusé.
@ d4 Nf6 c4 e5 dxe5 | Il existe une autre case pour ton cavalier.
? Ne4/Ng4 | Va au centre. | Une case centrale. | La Fajarowicz. On ne reprend pas le pion tout de suite.
> Nf3 | Il se développe.
? Bb4+/Nc6 | Un échec gênant. | Le fou f8. | f2 et d2 sont sous pression.
> Nbd2 | Il s'interpose.
? Nc6 | Développe. | L'autre cavalier. | Puis ...De7. Moins solide que ...Cg4, mais plein de venin.
q Que vaut le Budapest face à un bon joueur ? | Il récupère son pion et joue une vraie partie. Avec un petit désavantage d'espace.
+ C'est correct : le pion revient presque toujours
- Il perd par force
- Il gagne par force
`,
);

const albinEnglund = opening(
  {
    id: "albin-englund",
    title: "Gambits Albin et Englund",
    description: "Contre 1.d4 : le pion d4 qui étouffe, la promotion en cavalier de Lasker et le mat en c1.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "d4 d5 c4 e5",
  },
  `
# albin-main | L'Albin : la ligne principale | ...d4, ...Cc6 et grand roque.
> d4 d5 c4 | Le gambit dame. On répond par un gambit.
? e5 | Contre-attaque. | Deux cases. | Le contre-gambit Albin.
> dxe5 | Il prend.
? d4 | Avance ! | Encore un pas. | Une épine dans son camp : elle gêne tout son développement.
> Nf3 | La bonne réponse.
? Nc6 | Soutiens d4. | Le cavalier dame. | Et attaque e5.
> g3 | Son plan principal.
? Bg4/Nge7 | Développe. | Le fou c8. | ...Dd7 et ...O-O-O suivent.
> Bg2 | Voilà.
? Qd7 | Prépare le grand roque. | Une case devant. | ...Fh3 pour échanger son fou, puis ...h5-h4 : à l'attaque !

# albin-lasker | L'Albin : le piège de Lasker | Une promotion en cavalier dès le septième coup.
@ d4 d5 c4 e5 dxe5 d4 e3 | L'erreur naturelle : il attaque ton pion.
? Bb4+ | Donne échec. | Le fou f8. | Le piège s'ouvre.
> Bd2 | Forcé, presque.
? dxe3 | Laisse ton fou ! | Prends le pion. | Il ne faut surtout pas qu'il prenne en b4... mais il va le faire.
> Bxb4 | Il prend.
? exf2+ | Échec. | Prends en f2. | Le roi doit monter : s'il prend, ta dame prend la sienne.
> Ke2 | Forcé.
* surprised
? fxg1=N+ | Et maintenant, le coup de génie. | Une promotion, mais pas en dame ! | Un CAVALIER, avec échec ! Ensuite ...Dh4+ ou ...Fg4+ et tout s'écroule.
! fxg1=Q | Dxd8+ ! et tu n'as plus rien. Il faut un échec.

# englund-trap | L'Englund : le piège | 1.d4 e5 : mat en c1.
> d4 | Un gambit douteux, mais quel piège.
? e5 | Offre. | Deux cases. | L'Englund. Pour le blitz seulement.
> dxe5 | Il prend.
? Nc6 | Attaque e5. | Le cavalier dame. | Oui.
> Nf3 | Il défend.
? Qe7 | Encore. | La dame. | e5, et une autre idée.
> Bf4 | Le coup que tout le monde joue.
? Qb4+ | Double attaque. | Un échec. | Le fou f4 et b2 sont en prise.
> Bd2 | Il pare.
? Qxb2 | Prends. | Le pion b. | Et a1 est visé.
> Bc3 | L'erreur fatale.
* happy
? Bb4 | Cloue le fou. | Le fou f8. | Il ne peut plus prendre ta dame. Si Dd2, ...Fxc3 et mat en c1 !

# englund-honest | L'Englund : la vérité | Ce qui arrive si l'adversaire sait.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 | Il connaît : Cc3 menace Cd5.
* worried
? Nxe5 | Récupère au moins ton pion. | Le cavalier dame. | Matériel égal.
> Nd5 | Il attaque ta dame et c7.
? Nxf3+ | Échange d'abord. | Prends avec échec. | Un temps utile.
> gxf3 | Il reprend.
? Qd8 | Défends c7. | Retour à la maison. | Tu es en retard de développement, mais en vie.
q Quel gambit est le plus sain contre 1.d4 ? | Le Budapest et l'Albin se jouent en tournoi. L'Englund ne vit que des erreurs.
+ Le Budapest ou l'Albin
- L'Englund
- Ils se valent tous
`,
);

const latvian = opening(
  {
    id: "latvian-elephant",
    title: "Letton, éléphant et Blackburne",
    description: "Les gambits noirs après 1.e4 e5 2.Cf3 : ...f5, ...d5 et ...Cd4. Peu sains, très amusants.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 f5",
  },
  `
# latvian-main | Le gambit letton | 2...f5 : un gambit du roi à l'envers.
> e4 e5 Nf3 | On te sert toujours la même chose ? Change de cru.
? f5 | Attaque e4. | Le pion f avance de deux cases. | Le gambit letton.
> Nxe5 | La meilleure réponse.
? Qf6 | Attaque le cavalier. | La dame. | Il doit décider.
> d4 | Il soutient.
? d6 | Chasse. | Un petit pion. | Oui.
> Nc4 | Il recule.
? fxe4 | Récupère. | Le pion f5. | Matériel égal, un pion e4 gênant. Ton roi est un peu frais.
> Nc3 | Il attaque e4.
? Qg6 | Garde e4 et vise g2. | La dame recule. | La position clé. Le moteur préfère les blancs, le public préfère les noirs.

# latvian-exf5 | Letton contre 3.exf5 | S'il prend, il aide.
@ e4 e5 Nf3 f5 exf5 | Il accepte.
? e4 | Chasse le cavalier. | Le pion e avance. | Il est embarrassé.
> Qe2 | Il cloue ton pion.
? Qe7 | Oppose-toi. | La dame, en face. | Bien vu.
> Nd4 | Il s'installe.
? Nc6 | Attaque-le. | Le cavalier dame. | L'échange t'aide.
> Nb5 | Il vise c7.
? d5/Kd8 | Contre-attaque au centre ! | Laisse-le prendre en c7. | S'il prend c7 puis a8, ...Cd4 attaque sa dame et c2 : il est mal.

# elephant | Le gambit éléphant | 2...d5 : charger au centre.
> e4 e5 Nf3 | Autre charge.
? d5 | Attaque e4. | Deux cases. | L'éléphant !
> exd5 | Il prend le bon pion.
? Bd6/e4 | Garde e5 et développe. | Le fou f8. | La version la plus solide. ...e4 est plus violente.
> d4 | Il ouvre.
? e4 | Avance. | Encore un pas. | Son cavalier doit partir.
> Ne5 | Il va au centre.
? Nf6 | Développe. | Le cavalier roi. | d5 tombera peut-être. Tu as du jeu pour un pion.

# blackburne | Le piège de Blackburne | 3...Cd4 : le mat du septième coup.
@ e4 e5 Nf3 Nc6 Bc4 | Contre l'italienne, un piège vieux comme le vin.
? Nd4/Bc5/Nf6 | Tends l'appât. | Le cavalier saute au centre. | e5 est sans défense... en apparence.
> Nxe5 | Il mord !
* happy
? Qg5 | Double attaque. | La dame. | e5 et g2.
> Nxf7 | Il croit gagner ta tour.
? Qxg2 | Prends. | Le pion g. | Sa tour h1 est attaquée.
> Rf1 | Il la sauve.
? Qxe4+ | Échec. | Prends au centre. | Une seule parade.
> Be2 | Forcé.
? Nf3# | Finis. | Le cavalier. | Mat étouffé au huitième coup ! Si l'adversaire connaît, tu es juste un peu moins bien.
`,
);

export const GAMBITS = { blackmar, evans, danish, morra, wild, budapest, albinEnglund, latvian };
