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

# bdg-teichmann | La défense Teichmann | 5...Fg4 : il échange un attaquant.
@ d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 | Il cloue ton cavalier.
? h3 | Demande-lui. | Un petit pion. | Il doit choisir.
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame, active. | Tu as la paire de fous, et b7 est attaqué.
> c6 | Il défend b7.
? Be3/g4 | Défends d4 en développant. | Le fou c1. | Puis O-O-O et g4 : l'attaque roule.
> e6 | Il se construit.
? Bd3/O-O-O/g4 | Continue. | Vers h7, encore. | Deux fous et une colonne ouverte contre un pion.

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
@ d4 d5 e4 dxe4 Nc3 e5 | Il refuse ton attaque.
? Nxe4/Nge2/dxe5 | Reste simple. | Reprends ton pion. | Pas de pion de moins cette fois.
> Qxd4 | Il prend.
? Bd3 | Développe et garde e4. | Le fou f1. | Sa dame est exposée, tu vas gagner des temps.
q Que faire si l'adversaire refuse un gambit ? | Le gambit donne du temps. S'il refuse, garde le centre et développe-toi : tu n'as rien perdu.
+ Jouer simplement, avec un bon centre
- Sacrifier autre chose à tout prix
- Proposer nulle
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
