/** Openings for Black against 1.e4. Format: see build.ts. */
import type { Lesson, Course } from "../types";
import { opening } from "./build";

const e5 = opening(
  {
    id: "black-e5",
    title: "Répondre 1...e5",
    description: "Une réponse saine à tout : italienne, espagnole, écossaise, gambit du roi, viennoise, gambit du centre.",
    level: "beginner",
    side: "black",
    group: "black-e4",
    moves: "e4 e5",
  },
  `
# e5-italian | Face à l'italienne | 3...Fc5 et une partie tranquille.
> e4 e5 Nf3 | Ton pion e5 est attaqué.
? Nc6 | Défends-le en développant. | Le cavalier dame. | Le coup le plus naturel des échecs.
> Bc4 | Le fou regarde f7.
? Bc5/Nf6 | Sors une pièce à ton tour. | Le fou, en miroir. | Fc5 est simple. Cf6 demande de connaître 4.Cg5 : la leçon suivante.
> c3 | Il prépare d4.
? Nf6 | Attaque e4 et prépare le roque. | Le cavalier roi. | Développement et contre-attaque d'un seul coup.
> d3 | Le jeu lent.
? d6/O-O/a6 | Solidifie ton centre. | Un petit pion, ou le roque. | Ensuite roque, ...a6, ...Fa7 : ton fou garde sa belle diagonale.

# e5-italian-plan | L'italienne lente : le plan | ...a5 ou ...a6, ...Fa7, ...Te8 et la poussée ...d5.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 h3 | Neuf coups raisonnables. Personne n'attaque : c'est là que les plans comptent.
? a5/a6/Bb6/O-O | Donne une cachette à ton fou c5. | Un pion de l'aile dame. | S'il joue b4, ton fou ira en a7 et gardera sa diagonale vers f2.
> O-O | Il roque.
? O-O/h6/Ba7 | Toi aussi. | Petit roque. | Ton roi est à l'abri, tu peux penser au centre.
> Re1 | Il prépare Cbd2-f1-g3, la promenade classique du cavalier.
? Ba7/h6/Be6/Re8 | Mets ton fou hors de portée. | Une retraite d'avance. | Plus aucun coup de pion ne l'embêtera avec gain de temps.
* g:a7f2
q Quel est ton grand coup libérateur dans l'italienne lente ? | Prépare-le par ...h6, ...Te8 et ...Fe6. Quand e5 est solide et e4 surveillé, ...d5 te donne la moitié du centre.
+ ...d5, une fois e5 bien gardé
- ...f5, dès que le roi a roqué | La diagonale c4-g8 s'ouvrirait sur ton roi.
- ...b5 et ...b4, pour attaquer c3 | Possible un jour, mais le centre d'abord.
q Son fou c4 et ton fou e6 se regardent. Faut-il échanger ? | Si c'est lui qui prend en e6, ton pion f6-e6 couvre d5 et f5 et ta tour f8 s'éveille. Laisse-le faire.
+ Laisser le Fe6 et l'inviter à prendre
- Fuir l'échange à tout prix | Son fou c4 est sa meilleure pièce : l'échange t'arrange.
- Prendre toujours le premier | Tu ouvrirais sa colonne d et tu perdrais l'occasion.

# e5-fried-liver | Face à 4.Cg5 | Survivre à l'attaque sur f7.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 | f7 est attaqué deux fois. Pas de panique : une seule défense, mais elle est bonne.
* r:g5f7 r:c4f7 worried
? d5 | Coupe la diagonale du fou. | Le pion d avance de deux cases. | f7 ne craint plus que le cavalier.
> exd5 | Il prend. Voilà le moment dangereux.
? Na5 | Attaque le fou plutôt que reprendre. | Ton cavalier va au bord, et c'est bien ici. | Le bon réflexe !
! Nxd5 | Cxf7 ! Rxf7 Df3+ : c'est l'attaque du foie frit. Ton roi va souffrir.
> Bb5+ | Le fou se sauve avec échec.
? c6 | Bloque en offrant un pion. | Le pion c avance d'une case. | Tu donnes un pion pour une grande avance de développement.
> dxc6 bxc6 Be2 | Il se retire.
? h6 | Chasse le cavalier. | Un petit pion à l'aile roi. | Le cavalier recule, puis ...e4 le chasse encore. Tu mènes la danse.

# e5-cg5-suite | Après 4.Cg5 : jouer avec l'initiative | ...h6, ...e4 et ...Fd6, et ses autres retraites.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 | Tu as donné un pion. Voici ce que tu as acheté avec.
? e4 | Continue la chasse. | Le pion e avance. | Son cavalier bouge pour la quatrième fois.
! Bd6 | Jouable, mais tu laisses souffler son cavalier. ...e4 d'abord.
> Ne5 | Il s'accroche au centre.
? Bd6/Bc5/Qc7 | Attaque-le encore. | Le fou f8. | Un coup de développement par menace : voilà ce que vaut ton pion.
> d4 | Il soutient.
? exd3/O-O | Ouvre les lignes en passant. | Prise en passant. | Tes tours auront les colonnes b et e, tes fous visent son roque.
> Nxd3 | Il reprend.
? O-O/Bf5/Rb8/Qc7 | Roque. | Petit roque. | Puis ...Dc7, ...Te8, ...c5 et ...Fb7 : tout le monde regarde g2 et h2.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Ba4 | Une fois sur trois, il laisse son fou au bord.
? h6 | Chasse d'abord le cavalier. | Le pion h. | Son fou est loin, son cavalier errant, son roi au centre.
> Nf3 | Il recule.
? e4 | Encore ! | Le pion e. | Il doit rentrer en g1 ou se perdre en e5. Tu as trois temps d'avance pour un pion.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 | Il cloue c6 à ta tour. C'est l'essai malin.
* r:f3a8
? Be7/Rb8/cxb5 | Ignore la menace et développe. | Le fou f8, modeste. | S'il prend en c6 avec échec, ton cavalier a5 reprend et tu roques. Il a deux pions, tu as tout le reste.
! Bd7 | Trop passif : Fd3 garde le pion sans souci.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 | La mode actuelle : il garde e4 sous contrôle, mais bouche son pion d.
? Nd5/Ng4 | Ouvre la dame sur g5. | Le cavalier va au centre. | Le cavalier g5 est attaqué, et ...Cf4 vise le fou d3.
> Nf3 | Il se sauve.
? Bd6/Nb4/Nf4 | Défends e5 et développe. | Le fou. | Il ne peut plus jouer d4 ni sortir son fou c1. ...O-O et ...Cf4 suivent.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Qe2 | Il oublie de sauver son fou !
? Nxc4 | Prends-le. | Le cavalier du bord. | La paire de fous est à toi, et d5 tombera ensuite.
> Qxc4 | Il reprend.
? Qxd5/h6/Nxd5 | Récupère ton pion. | La dame au centre. | Propose l'échange : tu as les deux fous et une meilleure structure.

# e5-spanish | Face à l'espagnole | Les coups simples de la ligne principale.
@ e4 e5 Nf3 Nc6 Bb5 | Le fou presse ton cavalier.
? a6/Nf6 | Demande-lui ce qu'il veut. | Un petit pion au bord. | ...a6 est le grand classique. ...Cf6, le mur de Berlin.
> Ba4 | Il garde la pression.
? Nf6 | Attaque e4. | Le cavalier roi. | Développe avec menace.
> O-O | Il laisse e4.
? Be7/Nxe4 | Prépare ton roque. | Le fou f8, tout près. | Solide. Ton roi sera bientôt à l'abri.
> Re1 | Il défend e4 : e5 est maintenant menacé pour de bon.
? b5 | Chasse le fou. | Le pion b avance de deux cases. | Il était temps : Fxc6 suivi de Cxe5 menaçait.
> Bb3 | Il recule.
? d6/O-O | Consolide e5. | Un petit pion. | Voilà la forteresse de l'espagnole. Ensuite ...O-O, ...Ca5 et ...c5.

# e5-spanish-plan | L'espagnole : le plan de la fermée | ...O-O, ...Te8, ...Fb7, ...Ff8 : garder e5 à tout prix.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 | La position la plus jouée de l'histoire des échecs. Il prépare d4.
? O-O | Roque avant l'orage. | Petit roque. | d4 va venir : ton roi doit être rentré avant l'ouverture du centre.
> h3 | Il empêche ...Fg4, qui clouerait le gardien de d4.
? Re8/Bb7/h6/Nb8/Na5 | Surveille e4. | La tour sur la colonne du roi blanc. | Le plan de Zaïtsev : ...Te8, ...Fb7, ...Ff8. Toute ta pression va sur e4.
> d4 | Le voilà.
? Bb7/Bf8/h6 | Ajoute un attaquant sur e4. | Le fou c8 prend la grande diagonale. | S'il ferme par d5, tu joues ...Cb8-d7 et ...c6. S'il garde la tension, e4 devient lourd.
> Nbd2 | Il défend e4.
? Bf8 | Ouvre la tour. | Une retraite qui attaque. | Maintenant ...exd4 menace vraiment e4. C'est lui qui doit se justifier.
* g:e8e4 g:b7e4
q Faut-il échanger ...exd4 tout de suite ? | Tant que e5 tient, son fou b3 et son cavalier manquent de cases. On n'ouvre que quand e4 tombe ou que ...c5 suit.
+ Seulement si cela gagne e4 ou prépare ...c5
- Oui, dès qu'il joue d4 | cxd4 lui donnerait un centre idéal, gratuitement.
- Jamais | ...exd4 suivi de ...c5 est une vraie idée, au bon moment.

# e5-scotch | Face à l'écossaise | 4...Cf6 ou 4...Fc5.
@ e4 e5 Nf3 Nc6 d4 | Il ouvre le centre.
? exd4 | Prends. | Le pion e5 capture. | Le seul bon choix.
> Nxd4 | Son cavalier est au centre.
? Bc5/Nf6 | Développe avec une menace. | Le fou attaque le cavalier. | Tu gagnes un temps : il doit s'occuper de d4.
> Be3 | Il défend, et menace Cxc6 à la découverte.
? Qf6 | Ajoute un attaquant. | La dame sur la même colonne que ton fou... presque. | Trois pièces regardent d4.
> c3 | Il consolide.
? Nge7 | Développe sans gêner la dame. | Le dernier cavalier. | Ensuite ...O-O et ...d5 au bon moment. Tu es très bien.

# e5-kings-gambit | Face au gambit du roi | Prendre, puis rendre avec ...d5.
> e4 e5 f4 | Il offre un pion et affaiblit son roi.
? exf4/d5/Bc5 | Accepte. | Prends en f4. | Accepter est bon. ...d5 ou ...Fc5 le sont aussi.
> Nf3 | Il empêche ...Dh4+.
? d5/g5/d6 | Rends le pion au bon moment. | Frappe au centre. | La défense moderne : tu te développes librement.
> exd5 | Il prend.
? Nf6 | Développe en visant d5. | Le cavalier roi. | Le pion d5 tombera, et ton roi roquera vite.
> Bc4 Nxd5 O-O | Il a roqué, toi pas encore.
? Be7/Be6 | Prépare ton roque. | Le fou sort juste ce qu'il faut. | Égalité, et son roi restera un peu découvert.

# e5-vienna | Face à la viennoise | 2.Cc3 puis f4 : frappe avec ...d5.
> e4 e5 Nc3 | Il garde f4 en réserve.
? Nf6/Nc6 | Développe et prépare ...d5. | Le cavalier roi. | Le meilleur contre f4.
> f4 | Le gambit viennois.
? d5 | Réponds au centre. | Le pion d avance de deux cases. | La règle d'or : une attaque à l'aile se punit au centre.
! exf4 | e5 ! et ton cavalier doit rentrer en g8. Mauvaise affaire.
> fxe5 | Il prend.
? Nxe4 | Installe ton cavalier. | Prends en e4. | Très bien. Il ne peut pas rester là pour toujours, mais il gêne tout le monde.
> Nf3 | Il se développe.
? Be7/Nc6/Bc5/Bb4 | Prépare le roque. | Sors un fou. | Puis ...O-O et ...f6 ou ...f5. Position égale.

# e5-danish | Face au gambit danois | Rendre un pion et sourire.
> e4 e5 d4 exd4 c3 | Il offre déjà un pion.
? d5/dxc3 | Choisis la réponse tranquille. | Frappe au centre au lieu de prendre. | ...d5 ! Il voulait une bagarre, tu lui sers une tisane.
> exd5 | Il prend.
? Qxd5/Nf6 | Reprends. | La dame. | Et son cavalier n'a pas la case c3 pour te chasser.
> cxd4 | Son pion sera isolé.
? Nc6/Bb4+ | Développe en visant d4. | Le cavalier dame. | Puis ...Fg4 : toute la pression est sur d4.
q Que faire si tu as pris deux pions, avec 3...dxc3 4.Fc4 cxb2 5.Fxb2 ? | ...d5 rend un pion et ferme la diagonale du fou c4. Le cadeau rendu au bon moment est la meilleure défense contre un gambit.
+ Jouer ...d5 pour rendre un pion
- Prendre encore tout ce qui passe
- Sortir le roi

# e5-autrement | S'il joue autre chose : 2.Fc4, 2.Dh5, 2.d3 et 3.c3 | Les débuts sans théorie que tu verras tout le temps.
@ e4 e5 Bc4 | Un joueur sur huit. Il vise f7 avant de sortir ses cavaliers.
? Nf6/Bc5/Nc6 | Attaque e4. | Le cavalier roi. | Il doit défendre, et la dame ne viendra pas en h5.
> d3 | Il défend e4.
? c6/Bc5/Nc6 | Prépare ...d5. | Un petit pion. | Le fou c4 va être bousculé : ...d5 prend tout le centre avec gain de temps.
> Nf3 | Il attaque e5.
? d5/d6 | Frappe. | Deux cases. | Si exd5 cxd5, tu as deux pions au centre et son fou doit reculer. e5 est protégé par la tactique ...Da5+.
@ e4 e5 Qh5 | L'attaque du berger ! Il vise e5, et bientôt f7.
* r:h5e5 r:h5f7
? Nc6/d6 | Défends e5, tout simplement. | Le cavalier dame. | Une pièce sortie pour une dame trop pressée.
! g6 | Dxe5+ ! puis Dxh8 : la tour est perdue.
> Bc4 | Il menace mat en f7.
? g6 | Maintenant, oui. | Le petit pion chasse la dame. | e5 est gardé, donc ...g6 est bon. Tout est une question d'ordre.
! Nf6 | Dxf7 est mat !
> Qf3 | Encore mat en f7 !
? Nf6/Qe7 | Bloque en développant. | Le cavalier roi. | Ses menaces sont finies, et sa dame gêne son propre cavalier. Puis ...Fg7, ...d6 et ...Cd4.
@ e4 e5 d3 | Il veut une partie lente.
? Nf6/Nc6/d5 | Développe et prépare ...d5. | Le cavalier roi. | Il a renoncé au centre : c'est toi qui joueras comme les blancs.
> Nf3 | Il attaque e5.
? Nc6/d6 | Défends. | Le cavalier dame. | Voilà.
! Bc5 | Cxe5 et ton pion est parti pour rien.
> Nc3 | Il se développe.
? d5/Bb4 | Prends le centre. | Deux cases. | C'est une Philidor à l'envers, avec toi du bon côté. Puis ...Fe7, ...O-O et ...Te8.
@ e4 e5 Nf3 Nc6 c3 | La Ponziani : il prépare d4, et prend la case c3 à son cavalier.
? Nf6/d5/Nge7 | Attaque e4, sans gardien naturel. | Le cavalier roi. | Cc3 est impossible : e4 est sa faiblesse. ...d5 marche aussi, pour la même raison.
! Bc5 | d4 ! exd4 cxd4 : il a son centre idéal avec gain de temps.
> d4 | Il continue.
? Nxe4/d5/exd4 | Prends. | Le cavalier. | Après d5, ton cavalier c6 ira en e7 ou b8 et tu frapperas par ...d6. Égalité et bataille.

# e5-autrement-2 | S'il joue autre chose : l'italienne et les cavaliers | 3.Cc3, 4.d3, 4.Cc3, 4.O-O et 4.d4.
@ e4 e5 Nf3 Nc6 Nc3 | Les quatre cavaliers. Tranquille, mais ne t'endors pas.
? Nf6 | Le quatrième. | Le cavalier roi. | Symétrie parfaite, et ...d5 dans l'air.
> Bc4 | L'erreur la plus jouée du monde ! Regarde e4.
* happy
? Nxe4 | La petite combinaison. | Le cavalier prend, même défendu. | S'il reprend, ...d5 ! fourche le fou et le cavalier. C'est l'un des coups à connaître par cœur.
> Nxe4 | Il reprend.
? d5 | La fourchette. | Le pion d attaque deux pièces. | Tu récupères ta pièce avec un centre superbe.
* g:d5c4 g:d5e4
> Bd3 | Le mieux pour lui.
? dxe4 | Reprends. | Le pion. | Après Fxe4 Fd6 et ...O-O, tu as l'espace et les deux fous. Avec les noirs, au septième coup !
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d3 | La plus jouée à côté de 4.Cg5 : il défend e4 et prépare le jeu lent.
? Bc5/h6/a6/Be7 | Développe comme lui. | Le fou f8, sur sa plus belle case. | Rien à craindre de l'attaque de f7... presque.
> Ng5 | Beaucoup essaient quand même.
? O-O | Une seule défense, la meilleure. | Mets la tour à côté de f7. | Deux attaquants, deux défenseurs. S'il prend, il donne fou et cavalier contre tour et pion : bon pour toi.
> O-O | Il s'arrête.
? d5/Na5/h6 | Punis la visite. | Frappe au centre. | Le cavalier g5 ne contrôle plus d4 et e5 : c'est le moment d'ouvrir.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 d3 | L'italienne la plus modeste.
? d6/Nf6/a5 | Consolide e5. | Un petit pion. | Et ton fou c8 est libre.
> Ng5 | Encore cette attaque.
? Nh6/Qf6 | Défends f7 une deuxième fois. | Le cavalier au bord. | Rare exception : ici, h6 est une bonne case, car le fou c1 est encore bloqué par le cavalier g5.
! Be6 | Fxe6 fxe6 Dg4 ! e6 et g7 tombent.
> Qf3 | Trois attaquants ?
? Nd4/O-O | Contre-attaque ! | Le cavalier dame vise la dame et c2. | Une fourchette arrive en c2. Son attaque se transforme en fuite.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 O-O | Il laisse e4 sans défense.
? Nxe4/Bc5 | Prends. | Le cavalier. | Le pion est bon, à condition de rendre vite le jeu simple.
! d5 | exd5 Cxd5 Te1 : e5 est en danger et ton roi est encore au centre.
> Re1 | Il veut reprendre.
? d5 | Soutiens et attaque. | Le pion d. | Le fou c4 est touché : tu gardes le pion et tu prends le centre.
! Nf6 | Cxe5 Cxe5 d4 : la colonne e s'ouvre sur ton roi.
> Bb5 | Il cloue.
? Bc5 | Développe avec menace sur f2. | L'autre fou. | Un cavalier e4 et un fou c5 qui visent f2 : tu es presque gagnant.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 d4 | L'attaque du Centre. Il ouvre avant toi.
? exd4 | Prends. | Le pion e. | Le seul coup simple.
> e5 | La pointe.
? d5 | La règle d'or. | Contre-attaque le fou au lieu de fuir. | Quand il joue e5 contre ton cavalier f6 et que son fou est en c4, pense toujours à ...d5.
! Qe7 | O-O ! et si ...Cxe5, Cxe5 Dxe5 Te1 : ta dame est perdue.
> Bb5 | Il se sauve en clouant.
? Ne4/Nd7 | Au centre. | Le cavalier attaqué saute. | Après Cxd4, joue ...Fc5 ou ...Fd7 et roque. Position équilibrée et vivante.

# e5-autrement-3 | S'il joue autre chose : espagnole, écossaise, Evans | L'échange 4.Fxc6, 5.d3, 5.Cxc6, le gambit écossais et 4.b4.
@ e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 | Une fois sur deux ! Il te double les pions et donne son bon fou.
? dxc6 | Reprends vers l'extérieur. | Le pion d. | Ta dame et ton fou c8 s'ouvrent tout de suite. Et e5 ? Il est protégé par la tactique.
> Nxe5 | Il croit gagner un pion.
? Qd4/Qe7/Qg5 | Attaque deux choses. | La dame saute au centre. | Le cavalier e5 et le pion e4 : tu récupères ton pion, avec la paire de fous.
! c5 | Tu défends trop : après O-O, son cavalier e5 règne.
> Nf3 | Il se sauve.
? Qxe4+ | Récupère, avec échec. | La dame. | S'il s'interpose avec la dame, échange : sans dames, tes deux fous seront les rois de la finale.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 | Il défend e4 et menace enfin e5.
* r:a4c6 r:f3e5
? b5/d6/Bc5 | Pare la menace Fxc6 et Cxe5. | Chasse le fou, ou défends e5. | Avant d3, e5 était protégé par ...Cxe4 ou ...Dd4. Maintenant, non.
! Be7 | Fxc6 ! dxc6 Cxe5 : et là, il a vraiment gagné un pion.
> Bb3 | Il recule.
? Bc5/d6/Be7 | Développe activement. | Vers f2. | ...d6, ...O-O, ...Ca5 : tu joues une italienne avec des temps d'avance à l'aile dame.
@ e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 | Une fois sur deux. Il échange avant que tu attaques d4.
? Qf6/bxc6/dxc6 | Un petit coup intermédiaire. | La dame menace mat ! | ...Dxf2 est mat. Il doit parer, et tu reprends en c6 ensuite, dame déjà sortie.
* g:f6f2 g:c5f2
> Qf3 | Il propose l'échange.
? bxc6/dxc6/Qxf3 | Reprends maintenant. | Le pion b vers le centre. | S'il prend en f6, ton cavalier reprend et tu es développé. Plan : ...d6, ...Ce7-g6, ...O-O.
@ e4 e5 Nf3 Nc6 d4 exd4 Bc4 | Le gambit écossais : il se développe au lieu de reprendre.
? Nf6/Bc5/Bb4+ | Attaque e4. | Le cavalier roi. | Tu es dans l'attaque du Centre, que tu connais : si e5, alors ...d5 !
> e5 | Il fonce.
? d5 | La règle d'or. | Contre-attaque le fou. | Tu te souviens : jamais fuir, toujours frapper.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 | Le gambit Evans : un pion pour bâtir un centre avec gain de temps.
? Bxb4/Bb6 | Accepte. | Le fou prend. | Le pion est bon, si tu sais où retourner ensuite.
> c3 | Il chasse ton fou.
? Be7/Ba5 | Range-le bien. | Vers la case la plus sûre. | De e7, il protège ton roi. S'il joue d4, réponds ...Ca5 contre son fou c4.
> d4 | Son centre.
? Na5 | Débarrasse-toi du fou c4. | Le cavalier dame. | Rends le pion s'il le faut : l'important est d'échanger ce fou et de roquer.

# e5-autrement-4 | S'il joue autre chose : gambits et parties ouvertes | 3.Dxd4, 3.Cf3, 3.Fc4 au gambit du roi, 4.e5, et la viennoise calme.
@ e4 e5 d4 exd4 Qxd4 | La partie du Centre. Sa dame sort au troisième coup : chasse-la.
? Nc6/Nf6 | Attaque-la. | Le cavalier dame. | Un coup de développement gratuit.
> Qd1 | Elle rentre à la maison. Il a joué trois coups pour rien.
? Nf6/Bb4+/Bc5 | Développe avec menace. | L'autre cavalier. | Deux pièces contre zéro, avec les noirs !
! d6 | Trop timide : tu as l'avance, sors tes pièces vers le centre.
> Nc3 | Il défend e4.
? Bb4/Bc5 | Cloue le défenseur. | Le fou f8. | ...Cxe4 menace, et ...d5 va ouvrir le jeu pendant qu'il dort encore. Et s'il joue De3 au lieu de rentrer ? Même recette.
@ e4 e5 d4 exd4 Nf3 | Il attend pour reprendre, ou il veut un gambit.
? Bb4+/Bc5/Nc6 | Un échec utile. | Le fou f8. | c3 est obligé, ou presque : et tu choisiras si tu veux un pion.
> c3 | Il offre encore.
? dxc3 | Prends. | Le pion d4. | Son cavalier n'aura plus c3, et ton fou b4 est déjà sorti.
> bxc3 | Il reprend.
? Bc5/Ba5/Be7 | Garde une bonne diagonale. | Vers f2. | Un pion de plus. Rends-le par ...d5 si son attaque devient sérieuse : c'est toujours la meilleure monnaie.
@ e4 e5 f4 exf4 Bc4 | Le gambit du fou : il laisse ...Dh4+ volontairement.
? Nf6/d5/Qh4+ | Attaque e4 et prépare ...d5. | Le cavalier roi. | Plus simple que l'échec : tu te développes et tu frappes son fou au coup suivant.
! g5 | h4 ! et ta chaîne de pions s'écroule.
> Nc3 | Il défend e4.
? c6/Nc6/Bb4 | Prépare ...d5. | Un petit pion. | ...d5 rend le pion f4 si nécessaire, mais avec un centre et un roi en sécurité.
@ e4 e5 f4 exf4 Nf3 d5 e5 | Il avance au lieu de prendre. Il a oublié pourquoi il avait donné f4.
? g5 | Garde le pion f4. | Le pion g le soutient. | D'habitude risqué, ici excellent : sa diagonale c4-f7 est fermée par ton pion d5.
! Bg4 | Correct, mais tu laisses échapper beaucoup mieux : f4 est à garder.
> d4 | Il se développe.
? g4 | Chasse le défenseur. | Encore un pas. | Le cavalier f3 doit partir, et ...Dh4+ menace un roi sans pions.
@ e4 e5 Nc3 Nf6 Bc4 | La viennoise calme. Attention, un piège : ...Cxe4 mène à des lignes folles.
? Nc6/Bc5/Bb4 | Développe simplement. | L'autre cavalier. | Tu gardes e5 et tu prépares ...Fc5, ...d6, ...O-O.
> Nf3 | Il se développe... et laisse la petite combinaison !
* happy
? Nxe4 | Tu la reconnais ? | Celle des quatre cavaliers. | ...Cxe4, Cxe4 ...d5 ! Fourchette. Elle revient dans quatre ouvertures différentes.
@ e4 e5 Nc3 Nf6 d3 | Viennoise de patience.
? Bb4/d5/Nc6/Bc5 | Prends l'initiative. | Cloue le cavalier. | ...d5 arrive : tu auras le centre et l'avance de développement.
> Bd2 | Il se décloue.
? d5/Nc6/Bxc3/O-O | Occupe le centre. | Deux cases. | exd5 Cxd5 : tes pièces sont plus actives que les siennes. Roque et mets la tour en e8.
q Trois réflexes contre tous ces débuts : lequel est faux ? | Défendre e5, attaquer e4, frapper par ...d5 : ces trois-là suffisent. Sortir la dame pour copier ses menaces, non.
+ Répondre à une dame sortie par une dame sortie
- Attaquer e4 avec le cavalier f6 | C'est un bon réflexe : il oblige le blanc à défendre.
- Frapper par ...d5 dès que possible | C'est même le meilleur d'entre eux.
`,
);

export const frenchCourse = (before: Lesson[]): Course =>
  opening(
    {
      id: "french",
      title: "La défense française",
      description: "1.e4 e6. Une muraille et une contre-attaque sur d4 : avance, échange, Tarrasch, Winawer, classique, Rubinstein.",
      level: "intermediate",
      side: "black",
      group: "black-e4",
      moves: "e4 e6 d4 d5",
      before,
    },
    `
# french-advance | La variante d'avance | 3.e5 c5 : attaquer la base de la chaîne.
@ e4 e6 d4 d5 e5 | Les blancs prennent l'espace. Toi, tu attaques la base : d4.
? c5 | Attaque la base. | Le pion c avance de deux cases. | Une chaîne s'attaque par le pied.
> c3 | Il soutient d4.
? Nc6/Qb6 | Ajoute un attaquant. | Le cavalier dame. | d4 est attaqué deux fois.
> Nf3 | Un défenseur de plus.
? Qb6/Bd7 | Encore un attaquant. | La dame vise d4 et b2. | La recette complète : c5, Cc6, Db6, et bientôt Ch6-f5.
> a3 | Il prépare b4.
? c4/Nh6/Bd7 | Réponds à ce plan. | Le pion c peut fermer le passage. | ...c4 empêche b4 ; la case b3 devient à toi, avec ...Ca5.
q Pourquoi le cavalier g8 va-t-il en h6 ou en e7 ? | La case f6 est prise par le pion e5. De f5, il vise d4 : tout tourne autour de ce pion.
+ Pour aller en f5 et attaquer d4
- Pour protéger h7
- Pour laisser roquer du côté dame

# french-advance-plan | L'avance : gagner d4 pour de bon | ...Ch6-f5, l'échange en d4 et la poussée ...f6.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 | Le développement naturel. Ouvre ton carnet : la recette se joue maintenant.
? cxd4/Nh6/Nge7 | Fixe la cible. | Échange avant de presser. | Après cxd4, son pion d4 n'a plus de pion pour le soutenir. Il ne bougera plus.
> cxd4 | Il reprend.
? Nh6/Nge7 | Vise f5. | Ton cavalier roi contourne le pion e5. | De f5, il attaque d4 pour la troisième fois. Et s'il prend en h6, Dxb2 te rembourse.
! Bb4+ | Cc3 le développe gratuitement. Ton fou f8 a mieux à faire.
* g:h6f5 g:f5d4 g:b6d4 g:c6d4
> O-O Nf5 | Trois attaquants sur d4 : lui a Cf3, la dame, et rien d'autre.
> Kh1 | Il traîne une seconde.
? Ncxd4/Nfxd4 | Ramasse. | Compte : trois contre deux. | Un pion central gagné par simple addition. C'est la récompense de toute la variante.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Nf5 dxc5 Bxc5 Bd3 | Autre version : il rend d4 pour attaquer ton cavalier.
? O-O/Nh4 | Mets ton roi à l'abri. | Petit roque. | S'il prend en f5, ta colonne e s'ouvre et ton mauvais fou d7 devient bon.
q Son centre n'est plus qu'un pion e5. Par quel coup l'attaquer ? | La chaîne a deux bouts : ...c5 attaque le pied, ...f6 la tête. Roque d'abord, car ...f6 ouvre aussi ta diagonale.
+ ...f6, une fois roqué
- ...g6, pour préparer ...Fg7 | Tes cases noires seraient des trous, et e5 ne serait pas inquiété.
- ...a5, pour gagner de l'espace | Cela n'attaque pas e5.

# french-exchange | La variante d'échange | 3.exd5 : rester ambitieux.
@ e4 e6 d4 d5 exd5 | La variante la plus calme. Ton fou c8 est libéré : bonne nouvelle.
? exd5 | Reprends. | Le pion e6. | Position symétrique, mais pas forcément nulle.
> Nf3 | Il se développe.
? Bd6/Nf6/Nc6/Bg4 | Sors une pièce active. | Le fou vise h2. | Le fou d6 regarde le futur roque blanc.
> Bd3 | Il fait pareil.
? Ne7/Nc6/Nf6 | Casse la symétrie. | Le cavalier roi, sans bloquer la colonne f. | ...Ce7 permet ...Ff5 pour échanger le bon fou.
> O-O O-O | Chacun son roque.
q Comment gagner une position symétrique ? | Roquer de l'autre côté, placer mieux ses pièces, prendre la colonne e. La symétrie se casse avec des idées.
+ En jouant plus activement
- En copiant tous les coups
- C'est impossible

# french-tarrasch | La Tarrasch | 3.Cd2 : il évite le clouage.
@ e4 e6 d4 d5 Nd2 | Le cavalier évite ...Fb4, mais bloque son propre fou.
? c5/Nf6/Be7 | Frappe au centre. | Le pion c, toujours lui. | Contre Cd2, d5 n'est pas sous pression : ...c5 est idéal.
> exd5 | Il prend.
? exd5/Qxd5 | Reprends. | Avec le pion, ou la dame. | exd5 accepte un pion isolé et des pièces libres. Dxd5 garde une structure saine.
> Ngf3 | Il se développe.
? Nc6/Nf6 | Développe. | Le cavalier dame. | L'activité compense le futur pion isolé.
> Bb5 Bd6 dxc5 Bxc5 | Tu as le pion isolé d5.
q Que faire avec un pion isolé en d5 ? | Il te donne les cases e4 et c4, et des lignes ouvertes. En finale, il serait faible : joue avec tes pièces.
+ Jouer activement avec les pièces
- Échanger toutes les pièces
- Le pousser à tout prix

# french-winawer | La Winawer | 3.Cc3 Fb4 : clouer et abîmer.
@ e4 e6 d4 d5 Nc3 | Le cavalier défend e4.
? Bb4/Nf6 | Cloue-le. | Le fou f8 va loin. | La Winawer : la ligne la plus tranchante.
! c5 | exd5 exd5 Fb5+ ou dxc5 : ton pion d5 se retrouve isolé et attaqué par le cavalier c3.
> e5 | Il avance.
? c5 | Attaque la base. | Tu connais : le pied de la chaîne. | Toujours d4.
! Bxc3+ | Trop tôt : bxc3 soutient d4 et ...c5 n'a plus d'effet. Attends a3.
> a3 | Il demande au fou de choisir.
? Bxc3+ | Prends. | Échange le fou contre le cavalier. | Ses pions c sont doublés pour toute la partie. En échange, il a la paire de fous.
> bxc3 | Il reprend.
? Ne7/Qc7 | Développe le cavalier. | Pas en f6 : la case est prise. | Il ira en f5. Attention à Dg4, qui vise g7.
> Qg4 | La réponse principale, trois fois sur quatre.
* r:g4g7
? O-O/Qc7/cxd4 | Défends g7 avec ton roi. | Le petit roque. | Courageux et sain : la tour f8 est prête pour ...f5.
> Bd3 | Il vise h7.
? f5/Nbc6/f6 | Bouche la diagonale et chasse la dame. | Le pion f avance de deux cases. | S'il prend en passant, ta tour f8 s'ouvre. Ensuite ...Cbc6, ...c4 et ...Da5 contre ses pions doublés.
q Où joues-tu, et où joue-t-il ? | Il a l'espace et les fous à l'aile roi. Toi, ses pions c3, c2 et a3 : ...Da5, ...Fd7-a4 et ...Tb8.
+ Toi à l'aile dame, contre c3 et a3 ; lui contre ton roi
- Toi à l'aile roi, lui au centre | Il a trois pièces braquées sur ton roi : ce n'est pas ton terrain.
- Partout, il faut ouvrir toutes les lignes | Ouvrir le jeu profite à sa paire de fous.

# french-classical | La classique | 3.Cc3 Cf6 4.Fg5 : la vieille école.
@ e4 e6 d4 d5 Nc3 Nf6 | Le cavalier attaque e4 encore une fois.
> Bg5 | Il cloue ton cavalier.
? Be7/dxe4/Bb4 | Brise le clouage. | Le fou se glisse entre roi et cavalier. | Simple et solide.
> e5 | Il avance.
? Nfd7 | Recule en gardant l'œil sur c5. | Le cavalier va en d7. | Il soutiendra ...c5.
> Bxe7 | Il échange les fous.
? Qxe7 | Reprends. | La dame. | Ton mauvais fou reste, mais tu respires mieux.
> f4 | Il soutient e5.
? O-O/a6/Nb6 | Roque avant la bataille. | Le roi à l'abri. | Puis ...c5, ...Cc6 et parfois ...f6 pour casser la pointe.

# french-steinitz | 3...Cf6 4.e5 : la chaîne géante | f4, Cf3, Fe3 contre ...c5, ...a6, ...b5.
@ e4 e6 d4 d5 Nc3 Nf6 e5 | Une fois sur deux, il n'attend pas : il chasse ton cavalier.
? Nfd7 | Recule. | Le cavalier va soutenir ...c5. | Il paraît passif. En réalité, il est exactement là où il faut pour attaquer la chaîne.
! Ne4 | Cxe4 dxe4 : ton pion e4 est seul au milieu de ses pièces.
> f4 | Il blinde e5.
? c5 | Le pied de la chaîne. | Comme toujours en française. | Plus il a de pions, plus il a de choses à défendre.
> Nf3 | Il soutient d4.
? Nc6/Be7/cxd4 | Ajoute un attaquant. | L'autre cavalier. | d4 est attaqué deux fois, bientôt trois.
> Be3 | Il défend encore.
? a6/cxd4/Be7 | Prépare l'expansion. | Un petit pion au bord. | ...b5-b4 chassera le cavalier c3, qui tient d5 et e4.
> Qd2 | Il veut le grand roque.
? b5/Be7/Qc7 | En avant. | Deux cases. | S'il roque long, tu es déjà en marche contre lui. S'il roque court, tu prends l'espace.
* g:b5b4 r:c3
q Et ton fou c8, dans tout ça ? | Après ...b5, il va en b7 où il soutient d5, ou en a6 quand le pion b est parti. Il défend, puis il attaque.
+ Il ira en b7, et s'ouvrira avec ...b4 et ...a5
- Il faut le sortir avant de jouer ...b5 | Il n'a pas de case avant : b7 et a6 dépendent justement du pion b.
- Il ne servira jamais | Beaucoup de françaises se gagnent grâce à lui, en finale.

# french-rubinstein | La Rubinstein | 3...dxe4 : simplifier.
@ e4 e6 d4 d5 Nc3 | Tu n'aimes pas les chaînes de pions ? Échange.
? dxe4/Nf6/Bb4 | Prends en e4. | Le pion d5 capture. | La plus simple des françaises : aucun pion bloqué.
> Nxe4 | Il reprend.
? Nd7/Bd7 | Prépare ...Cf6 sans doubler tes pions. | Le cavalier dame soutient l'autre. | Si Cxf6, tu reprendras avec un cavalier.
> Nf3 Ngf6 Nxf6+ | L'échange attendu.
? Nxf6 | Reprends. | Le cavalier d7. | Ton camp est sain. Ensuite ...c5, puis ...b6 et ...Fb7 pour ton fou.
> Bd3 | Il vise h7.
? c5/Be7/b6 | Frappe d4. | Le pion c. | Tu échanges son dernier pion central : l'égalité approche.

# french-bad-bishop | Que faire du fou c8 ? | Le problème numéro un de la française.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 | Ton fou c8 est derrière ses propres pions. Il faut lui trouver un travail.
* r:c8 y:e6 y:d5
q Quelles sont les sorties classiques de ce fou ? | ...b6 et ...Fa6 l'échange contre le fou f1. ...Fd7-b5 aussi. Ou bien ...f6 ouvre e6 et la diagonale vers h5.
+ L'échanger par a6 ou b5, ou ouvrir avec ...f6
- Le laisser en c8 toute la partie
- Le sacrifier en h3
? Bd7/Qb6 | Commence simplement. | Une petite case pour ce fou. | De d7, il vise b5. Ne sous-estime jamais un mauvais fou : il défend de bons pions.
> Be2 Nge7 O-O Nf5 | Le cavalier s'installe et vise d4.

# french-autrement | S'il joue autre chose : il ne prend pas le centre | 2.Cf3, 2.d3, 2.f4, 2.Fc4 et 2.e5.
@ e4 e6 Nf3 | Une partie sur quatre. Il se développe sans jouer d4 : ton plan ne change pas.
? d5/c5 | Le coup de la française. | Le pion d avance de deux cases. | e4 est attaqué et il n'a pas de grand centre.
> exd5 | Il prend, le plus souvent.
? exd5 | Reprends avec le pion. | Ouvre ton fou c8. | Une variante d'échange tranquille : ton problème de fou est réglé dès le troisième coup.
! Qxd5 | Cc3 chasse ta dame et te prend un temps.
> d4 | Il s'installe.
? Nf6/Nc6/Bd6 | Développe. | Un cavalier. | Ensuite ...Fd6, ...O-O et ...Fg4 : tu joues avec les mêmes armes que lui.
@ e4 e6 d3 | Il prépare Cd2, Cgf3, g3 et Fg2 : l'attaque est-indienne. Il voudra e5 puis h4-h5 contre ton roi.
? d5/c5 | Prends le centre. | Comme d'habitude. | Il ne le dispute pas : installe tes pions.
> exd5 | Beaucoup se découragent et échangent.
? exd5 | Reprends. | Avec le pion. | Tu as un pion en d5, lui en d3 : c'est toi qui as l'espace.
> Nf3 | Il se développe.
? Nf6/Bd6/h6 | Développe. | Le cavalier roi. | ...Fd6, ...O-O, ...Te8 et ...c5. Contre un jeu lent, prends de la place.
@ e4 e6 f4 | L'attaquant : il veut f5 ou e5 et Cf3-g5.
? c5/d5 | Frappe au centre sans attendre. | Le pion c ou le pion d. | f4 affaiblit la diagonale g1-a7 : ton fou f8 en rêve déjà.
> Nf3 | Il se développe.
? d5/Nc6 | Attaque e4. | Le pion d, maintenant. | S'il avance en e5, son fou c1 est enterré derrière f4 : c'est LUI qui a le mauvais fou.
@ e4 e6 Bc4 | Il vise f7... à travers ton pion e6. Merci pour le temps offert !
* r:c4f7 y:e6
? d5/Nc6 | Chasse-le en prenant le centre. | Deux cases sous son nez. | Un coup utile avec menace : rien de meilleur dans une ouverture.
> exd5 | Il prend.
? exd5 | Reprends et attaque encore. | Avec le pion. | Le fou doit bouger une deuxième fois. Tu as l'avance de développement avec les noirs.
> Bb3 | Il recule.
? Nf6/Nc6/a5 | Développe. | Un cavalier. | ...Fd6, ...O-O, ...c6 : et son fou b3 mord sur du granit.
@ e4 e6 e5 | Il avance tout de suite, sans pion d4 pour soutenir.
? c5/d6/Nc6 | Contrôle d4. | Le pion c empêche le soutien. | Son pion e5 est tout seul. Tu vas l'entourer.
> Nf3 | Un premier gardien.
? Nc6/d6/Ne7 | Attaque-le. | Le cavalier dame. | ...Dc7 et ...Cge7-g6 suivent : e5 tombera ou s'échangera.
> Bb5 | Il veut supprimer l'attaquant.
? Qc7/Nge7/Nd4 | Encore un attaquant. | La dame, sur la diagonale du pion. | S'il prend en c6, ta dame reprend et domine la grande diagonale.

# french-autrement-2 | S'il joue autre chose : l'échange, version active | 4.c4, 4.Cc3, 4.Fd3 et l'échec 4.De2+.
@ e4 e6 d4 d5 exd5 exd5 c4 | Il veut une bagarre avec un pion isolé, à la façon de la Panov.
? Nf6/Bb4+/Be7 | Défends d5 en développant. | Le cavalier roi. | S'il échange en d5, son pion d4 sera isolé. S'il avance en c5, tu frappes par ...b6.
> Nc3 | Il presse d5.
? Bb4/Be7/Be6 | Cloue ce cavalier. | Le fou f8. | d5 respire, et le roque arrive au coup suivant.
> Nf3 | Il se développe.
? O-O/Nc6/Bg4 | Mets ton roi à l'abri. | Petit roque. | Ensuite ...dxc4 au moment où son fou f1 aura bougé : un temps gagné, et d4 devient ta cible.
@ e4 e6 d4 d5 exd5 exd5 Nc3 | Le plus fréquent. Il lorgne d5 et prépare Fg5.
? Nf6/c6/Nc6 | Défends d5. | Le cavalier roi. | Tout est symétrique, sauf son cavalier c3 qui bloque son pion c. Le tien est libre : ...c6, ...c5.
> Nf3 | Il se développe.
? Bd6/Be7/Be6 | Développe activement. | Le fou regarde h2. | Tu prépares le roque.
> Bg5 | Le moment délicat : d5 n'a plus qu'un gardien, et il est cloué.
* r:g5f6 r:c3d5 worried
? c6 | Soutiens d5. | Un petit pion. | Solide. Maintenant tu peux roquer.
! O-O | Cxd5 ! gagne un pion : le cavalier f6 est cloué et ne peut pas reprendre sans perdre ta dame.
@ e4 e6 d4 d5 exd5 exd5 Bd3 | Le coup le plus sage : il empêche ...Ff5.
? Bd6/Nf6/Nc6 | Fais comme lui. | Le fou, vers le roque adverse. | Copier un coup sain n'est pas honteux. On cassera la symétrie bientôt.
> Nf3 | Il se développe.
? Ne7/Nf6/c6 | Garde la colonne f et la case f5. | Le cavalier passe par e7. | ...Ff5 échangera son meilleur fou. Puis ...Cbc6, ...Dd7 et même ...O-O-O si tu veux te battre.
> O-O | Il roque court.
? O-O/Be6 | Toi aussi, ou garde le choix. | Petit roque. | Tu peux aussi attendre et roquer long : ...Cbc6, ...Fg4, ...Dd7. Voilà comment on gagne une position « nulle ».
@ e4 e6 d4 d5 exd5 exd5 Qe2+ | Un échec qui semble gênant. Il gêne surtout son propre fou f1.
? Be7/Be6/Ne7 | Bloque en développant. | Le fou f8. | La dame e2 devra bouger pour laisser sortir le fou. Tu as déjà un temps d'avance.
> Bg5 | Il veut échanger.
? Nc6/Nd7/Be6 | Attaque d4. | Le cavalier dame. | Laisse-le prendre en e7 : ton autre cavalier reprendra, et tu roqueras.
> Bxe7 | Il échange.
? Ngxe7 | Reprends en te développant. | Le cavalier roi. | Trois pièces sorties contre une dame mal placée : tu roques, puis ...Cf5 et ...Te8 contre elle.

# french-autrement-3 | S'il joue autre chose : dans l'avance | 4.Cf3, 4.Fb5+, 4.f4, 5.Fe3, 6.Fd3 et 6.b3.
@ e4 e6 d4 d5 e5 c5 Nf3 | Une fois sur cinq, il oublie c3. La base de sa chaîne n'est plus soutenue !
? cxd4/Nc6/Bd7 | Profites-en. | Prends en d4. | Il doit reprendre avec une pièce : sa chaîne n'a plus de pied, et e5 est orphelin.
! c4 | Tu fermes au lieu d'attaquer : b3 ! et ta chaîne s'effondre avant la sienne.
> Nxd4 | Il reprend.
? Nc6/Ne7 | Attaque ce cavalier. | Le cavalier dame. | Et e5 est attaqué aussi : deux cibles pour un coup.
> Bb5 | Il cloue.
? Bd7/Qc7/Ne7 | Décloue en développant. | Ton mauvais fou, enfin utile. | S'il prend en c6 deux fois, ton centre c6-d5 est énorme et ta colonne b ouverte.
@ e4 e6 d4 d5 e5 c5 Bb5+ | Un échec sans plan.
? Nc6/Bd7 | Interpose une pièce. | Un cavalier ou un fou. | ...Fd7 échange ton mauvais fou, ...Cc6 garde la tension. Les deux te font plaisir.
> Bxc6+ | Il se débarrasse de son bon fou.
? bxc6 | Reprends vers le centre. | Le pion b. | Ton fou c8 aura la case a6 : la plus belle diagonale de la française, et plus personne en face.
> Nf3 | Il se développe.
? cxd4/Ba6/Qb6 | Attaque la base. | Échange, ou sors vite ton fou. | ...Fa6 l'empêche de roquer. Tu es déjà mieux.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 f4 | Il soutient e5 au lieu de d4. Regarde qui va craquer.
? Nh6/Qb6/Bd7 | Dirige-toi vers f5. | Ton cavalier roi. | De f5, il vise d4 et la case e3, affaiblie par f4.
> Nf3 | Il se rattrape.
? Qb6/cxd4 | Presse d4 et b2. | La dame. | Quatre attaquants possibles contre d4 : la recette n'a pas changé.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be3 | Il défend d4 avec le fou... et oublie b2.
* y:b2 happy
? Qxb2 | Prends. | La dame se sert. | Pion gratuit. La règle « ne prends jamais b2 » a des exceptions : calcule sa réponse.
> Nbd2 | Il espère enfermer ta dame.
? c4 | Donne-lui une porte de sortie. | Ferme la case b3. | Sa menace Cc4 ou Tb1 tombe à plat, et ta dame ressort par a3. Un pion net de plus.
! Qxc3 | Tc1 ! Da3 puis dxc5 : ta dame court partout et il se développe.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 | Un piège célèbre : d4 semble tomber gratuitement.
? cxd4/Bd7 | Échange d'abord. | Le pion c. | Rien ne presse : regarde ce qui se cache derrière le pion d4.
> cxd4 | Il reprend.
? Bd7 | Prépare la vraie menace. | Couvre la case b5. | Tant que Fb5+ est possible, ...Cxd4 perd ta dame. Maintenant, tu menaces pour de bon.
! Nxd4 | Cxd4 Dxd4 Fb5+ ! et ta dame tombe par la découverte.
> O-O | Le gambit Milner-Barry : il te laisse d4.
? Nxd4/Rc8 | Accepte. | Le cavalier prend. | Reste sage ensuite : après l'échange, ne prends pas e5. Développe-toi avec ...a6 et ...Ce7.
@ e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 b3 | Il protège b2 par un pion et prépare Fb2. Trop lent.
? cxd4/Bd7/f6 | Ouvre la diagonale vers son roi. | Échange. | Un échec en b4 devient très gênant.
> cxd4 | Il reprend.
? Bb4+ | Donne-le. | Le fou f8. | Il doit jouer Fd2, et d4 perd un gardien : il tombera.

# french-autrement-4 | S'il joue autre chose : après 3.Cc3 et 3.Cd2 | 4.exd5, 4.a3, 4.Fd2, 4.Fd3, 4.Dg4 et la Tarrasch douce.
@ e4 e6 d4 d5 Nc3 Bb4 exd5 | Il échange : c'est la Winawer sans venin.
? exd5 | Reprends. | Ouvre ton fou c8. | Ton fou b4 est déjà actif. Tu es dans une bonne version de l'échange.
> Bd2 | Il se décloue.
? Nf6/c6/Nc6 | Développe. | Le cavalier roi. | ...O-O, ...Te8 et ...Fg4 : toutes tes pièces ont de bonnes cases.
> a3 | Il demande.
? Bd6/Be7/Bxc3 | Replace-le vers h2. | Une retraite active. | a3 ne sert à rien dans cette structure : un temps de gagné.
@ e4 e6 d4 d5 Nc3 Bb4 a3 | Il force ton choix trop tôt.
? Bxc3+ | Prends. | Pas de retraite. | e4 perd son défenseur : c'est tout le but.
! Ba5 | b4 Fb6 e5 : ton fou est loin et il prend toute la place.
> bxc3 | Il reprend.
? dxe4 | Ramasse. | Le pion e4 n'est plus gardé. | Il cherchera Dg4 contre g7. Réponds ...Cf6 : s'il prend g7, ...Tg8 et ...c5 te donnent un jeu superbe.
@ e4 e6 d4 d5 Nc3 Bb4 Bd2 | Il offre d4 sans le savoir, ou en le sachant.
? dxe4/Nc6 | Prends d'abord e4. | Le pion d5. | Le cavalier reprendra, et d4 sera à toi.
> Nxe4 | Il reprend.
? Qxd4 | Continue. | La dame. | Un pion de plus. Il a un peu d'avance : échange les dames ou les fous dès que possible.
@ e4 e6 d4 d5 Nc3 Bb4 Bd3 | Il défend e4 avec le fou. Frappe à la base.
? c5/dxe4 | Attaque d4. | Le pion c. | Deux tensions au centre : il ne peut pas tout tenir.
! Nf6 | e5 ! chasse ton cavalier, puis Dg4 vise g7. Tu recules sur toute la ligne.
> dxc5 | Il prend.
? dxe4 | Prends à ton tour. | Le pion d5. | Ton fou b4 récupérera c5. Égalité, avec une structure plus saine que la sienne.
@ e4 e6 d4 d5 Nc3 Bb4 Qg4 | L'attaque directe sur g7, sans attendre.
* r:g4g7
? Nf6 | Laisse-le prendre ! | Attaque la dame. | Elle va manger, puis courir. Tu gagnes deux temps et la colonne g.
> Qxg7 Rg8 Qh6 | Elle est affamée, et seule.
? c5/Rg6 | Ouvre le centre. | Le pion c. | Son roi est au milieu et sa dame est loin. Ton avance de développement vaut plus qu'un pion.
@ e4 e6 d4 d5 Nd2 c5 c3 | Le choix de la prudence.
? cxd4/dxe4/Nc6 | Fixe le pion isolé. | Échange au centre. | Il va se retrouver avec un pion isolé en d4 : bloque-le par ...Cd5 et vise-le.
> cxd4 | Il reprend.
? dxe4/Nc6 | Échange encore. | Le pion d5. | La case d5 est libre pour ton cavalier.
> Nxe4 | Il reprend.
? Nf6/Bb4+/Be7 | Vise d5. | Le cavalier roi. | ...Cbd5 ou ...Cd5, ...Fe7, ...b6 et ...Fb7. Contre un pion isolé : bloquer, échanger, puis prendre.
`,
  );

const caroKann = opening(
  {
    id: "caro-kann",
    title: "La Caro-Kann",
    description: "1.e4 c6. Aussi solide que la française, avec un fou c8 libre : avance, échange, Panov, classique, deux cavaliers, fantaisie.",
    level: "beginner",
    side: "black",
    group: "black-e4",
    moves: "e4 c6 d4 d5",
  },
  `
# caro-idea | L'idée de la Caro-Kann | Soutenir d5 sans enfermer le fou.
> e4 | Il prend le centre.
? c6 | Prépare ...d5. | Un petit pion soutiendra d5. | La Caro-Kann : un vin de garde, solide et sans surprise.
> d4 | Il prend tout le centre.
? d5 | Attaque-le. | Le pion d avance de deux cases. | e4 est attaqué, et ton fou c8 garde sa diagonale ouverte.
* g:c8f5
q Quelle est la différence avec la française ? | Dans la française, ...e6 enferme ce fou. Ici, il sort en f5 ou g4 avant ...e6.
+ Le fou c8 peut sortir
- On roque plus vite
- On gagne un pion

# caro-advance | La variante d'avance | 3.e5 Ff5 : le bon fou d'abord, puis ...c5.
@ e4 c6 d4 d5 e5 | Le centre est fermé. C'est le coup le plus joué contre toi : presque une partie sur deux.
? Bf5/c5 | Sors ton fou avant ...e6. | Il a une belle diagonale. | Voilà tout l'intérêt de ...c6.
! e6 | Tu enfermes ton fou : c'est une française, avec un temps de moins.
> Nf3 | Le système Short, calme.
? e6 | Maintenant, oui. | Un petit pion solide. | Le fou est dehors, on peut fermer la porte.
> Be2 | Il prépare le roque.
? c5/Nd7/Ne7 | Attaque la base d4. | Le pion c avance encore. | Une chaîne de pions s'attaque par le pied : d4 soutient tout le reste.
* r:c5d4
> Be3 | Il soutient d4.
? cxd4/Nd7/Qb6/Nc6 | Ouvre le jeu, ou développe avec pression. | Échange d'abord en d4. | Ton cavalier aura la case c6 avec un temps sur d4.
> Nxd4 | Son cavalier attaque ton fou.
? Ne7 | Développe en gardant f5. | Ton cavalier roi n'a pas f6 : quelle autre case ? | S'il prend en f5, ton cavalier reprend et s'installe sur la meilleure case de la position.
> O-O Nbc6 | Voilà ta position rêvée : cavaliers en e7 et c6, tour en c8, fou en f5. e5 devient une cible.
q Tes pièces sont sorties. Quels sont tes deux grands plans ici ? | La colonne c t'appartient avec ...Tc8, et ...Cxd4 suivi de ...Cc6 attaque e5. Le roi roque court quand Fe7 est joué.
+ Presser sur la colonne c et contre e5
- Avancer ...g5 et ...h5 pour mater | Ton roi est encore au centre : ouvrir l'aile roi l'exposerait lui, pas l'autre.
- Échanger ton fou f5 au plus vite | C'est ta meilleure pièce légère, on ne la donne pas sans raison.

# caro-advance-h4 | L'avance avec 4.h4 | L'attaque agressive contre ton fou.
@ e4 c6 d4 d5 e5 Bf5 h4 | Il veut enfermer ton fou par g4 et h5.
* r:g2g4 r:h4h5 worried
? h5 | Bloque ce plan. | Ton pion h avance aussi. | g4 ne marche plus.
! e6 | g4 ! et ton fou n'a plus de bonne case : après ...Fe4 f3 Fg6 h5, il est perdu.
> Bg5 | Il gêne ton développement.
? Qb6 | Contre-attaque. | La dame vise b2 et d4. | Son fou a quitté l'aile dame : b2 est faible.
> Bd3 Bxd3 Qxd3 | Les fous s'échangent.
? Qa6/e6 | Propose l'échange des dames. | Ta dame se place en face de la sienne. | Sans dames, son avance h4 n'est plus qu'une faiblesse. S'il refuse, tu contrôles les cases blanches.

# caro-exchange | La variante d'échange | 3.exd5 cxd5 : la structure de Carlsbad.
@ e4 c6 d4 d5 exd5 | L'échange. Une partie sur quatre.
? cxd5 | Reprends vers le centre. | Le pion c6. | Tu as une majorité au centre et une colonne c à demi ouverte.
! Qxd5 | Cc3 ou c4 chassera ta dame avec gain de temps. Garde un pion au centre.
> Bd3 | Le fou empêche ...Ff5.
? Nc6 | Attaque d4. | Le cavalier dame. | Développement et pression.
> c3 | Il soutient d4.
? Nf6/Qc7 | Développe. | Le cavalier roi. | Simple.
> Bf4 | Il occupe la belle diagonale avant toi.
? Bg4 | Sors ton fou. | Il gêne le cavalier et la dame. | Le voilà dehors, avant ...e6.
> Qb3 | Il vise b7.
? Qd7/Na5/Qc8 | Défends b7. | La dame, tout près. | Et maintenant ...e6, ...Fd6 et le roque.
> Nd2 e6 Ngf3 | Il te laisse souffler.
? Bd6 | Oppose-toi à son meilleur fou. | Ton fou f8 veut discuter avec le sien. | Échanger les fous de cases noires l'affaiblit en e5 et f4.
> Bxd6 Qxd6 O-O O-O | Tout le monde a roqué. Le plan du milieu de partie est dans la leçon suivante.

# caro-minority | Le plan : l'attaque de minorité | Échange : quoi faire une fois roqué.
@ e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bd6 Bxd6 Qxd6 O-O O-O | Regarde les pions : à l'aile dame, il en a trois, toi deux.
* y:a2 y:b2 y:c3 g:a7 g:b7
q Avec deux pions contre trois, que peux-tu faire de mieux ? | On envoie la minorité : ...b5-b4. S'il laisse prendre en c3, son pion c3 devient faible pour toujours.
+ Les avancer pour abîmer ses trois pions
- Les laisser tranquilles pour ne rien perdre | Tu n'aurais aucun jeu, et lui préparerait Ce5 et une attaque.
- Les échanger tous pour faire nulle | L'idée n'est pas de vider l'aile dame, mais d'y laisser un pion malade.
> Rfe1 | Il vise la case e5, son trésor.
? Rab8/Bh5/Rfc8/a6/Bxf3/Rac8/Qc7 | Prépare ...b5. | Place une tour derrière le pion que tu veux avancer. | La tour soutient b7-b5-b4 et ta dame est libérée de la garde de b7.
* g:b7b5 g:b5b4 r:c3
> h3 | Il chasse le fou.
? Bh5/Bxf3 | Garde-le, ou échange-le contre le gardien de e5. | Une case de plus sur la même diagonale. | Contre un cavalier qui veut e5, ce fou est précieux.
> Ne5 | Le cavalier saute sur sa case.
q Comment juger l'échange ...Cxe5, dxe5 ? | Il gagne de l'espace près de ton roi, mais perd le pion d4 : ta majorité centrale ...e6, ...d5 respire. Compte ta dame et ton cavalier f6, tous deux attaqués par ce pion.
+ Attention : e5 attaque ta dame et ton cavalier à la fois
- Il est toujours gagnant | Regarde où tombe le pion d4 quand il reprend en e5.
- Il est interdit par le clouage | Rien n'est cloué ici : c'est une fourchette de pion.
? Rfc8/Bg6/Qc7/Nd7 | Reste patient, garde ton plan. | L'autre tour, vers sa colonne naturelle. | Tours en b8 et c8, puis ...b5-b4. S'il reste passif, ses pions tomberont en finale.

# caro-panov | L'attaque Panov | 4.c4 : le jeu du pion isolé.
@ e4 c6 d4 d5 exd5 cxd5 c4 | Il attaque ton centre : la partie devient un gambit dame.
? Nf6 | Défends d5 en développant. | Le cavalier roi. | Bien.
> Nc3 | Encore de la pression.
? e6/Nc6/g6 | Soutiens d5. | Un pion solide. | Il aura bientôt un pion isolé en d4.
> Nf3 | Il se développe.
? Bb4/Be7/Nc6 | Sors ton fou. | Il peut clouer le cavalier c3. | Actif et pratique.
> cxd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Ton cavalier bloque le pion isolé. C'est sa place.
q Comment jouer contre un pion isolé ? | On pose une pièce devant, on échange les autres, puis on l'attaque. En finale, il tombera.
+ Le bloquer, puis échanger des pièces
- L'ignorer
- Avancer tous ses pions

# caro-classical | La classique | 3.Cc3 dxe4 4.Cxe4 Ff5.
@ e4 c6 d4 d5 Nc3 | Il défend e4.
? dxe4 | Prends. | Le pion d5 capture. | On libère la case f5.
> Nxe4 | Il reprend.
? Bf5/Nd7/Nf6 | Sors ton fou avec une menace. | Il attaque le cavalier. | La variante classique, celle de Capablanca et de Karpov.
> Ng3 | Il t'attaque à son tour.
? Bg6 | Recule. | Une case derrière. | Toujours sur la bonne diagonale.
> h4 | Il menace h5.
? h6 | Donne une cachette au fou. | Un petit pion. | Le fou ira en h7.
! Nf6 | h5 ! et ton fou est mal pris.
> Nf3 | Il veut Ce5.
? Nd7/Nf6/e6 | Contrôle e5. | Un cavalier. | Le grand classique : le cavalier d7 empêche Ce5 et soutiendra l'autre en f6.
> h5 Bh7 Bd3 | Il propose l'échange des fous.
? Bxd3 | Accepte. | Prends. | Ce fou a fait son travail. Tu échanges sa meilleure pièce d'attaque.
> Qxd3 | Sa dame prend la place.
? e6/Ngf6/Qc7 | Consolide. | Un petit pion au centre. | Ton camp n'a aucune faiblesse. La suite dans la leçon « Le plan de la classique ».

# caro-classical-plan | Le plan de la classique | Les deux roques et la poussée ...c5.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 | Il va roquer du côté dame. Et toi, que veux-tu ?
? Ngf6 | Développe. | Le dernier cavalier. | Il surveille e4 et d5, les deux cases où passent ses pièces.
> O-O-O | Son roi est à l'aile dame.
? Be7/Qc7 | Prépare ton roque. | Le fou f8, tout près. | Tu peux roquer court : h5 et h6 se bloquent, sa colonne h reste fermée.
> Ne4 | Il veut échanger ou s'installer.
? Nxe4/O-O/c5 | Simplifie. | Prends. | Il a plus d'espace que toi : chaque échange te donne de l'air.
> Qxe4 | Sa dame est belle au centre.
? Nf6 | Chasse-la. | Ton autre cavalier attaque e4. | Un temps gagné, et ton cavalier est sur sa meilleure case.
> Qd3 | Elle recule.
? c5/O-O/Qc7/b5 | Le coup libérateur. | Attaque d4 avec le pion c. | ...c5 ! La clé de toute la Caro-Kann : quand ton camp est prêt, tu fais sauter son dernier pion central.
* r:c5d4
q Pourquoi attendre d'être développé pour jouer ...c5 ? | ...c5 ouvre le centre. Celui qui est le mieux développé en profite : assure-toi que c'est toi, ou que vous êtes à égalité.
+ Parce que le centre s'ouvre : il faut être prêt
- Parce que le pion c6 est cloué | Rien ne le cloue : c'est une question de développement.
- Pour cacher son plan à l'adversaire | Il le connaît. C'est la position des pièces qui compte.

# caro-tartakower | Plus simple encore : 4...Cf6 | Doubler ses pions exprès, et roquer en paix.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 | Il existe une réponse que les champions d'aujourd'hui aiment beaucoup, et qui s'apprend en dix minutes.
? Nf6/Bf5/Nd7 | Attaque le cavalier. | Ton cavalier roi, en face du sien. | Tu l'invites à prendre. Trois fois sur quatre, il le fera.
> Nxf6+ | Il prend avec échec.
? exf6 | Reprends en ouvrant ton fou roi. | Le pion e. | Pions doublés, oui. Mais ton roi sera très bien gardé et tes deux fous sont libres.
> Nf3 | Il se développe.
? Bd6/Be7 | Vise h2. | Le fou f8 prend la grande diagonale vers son roque. | Il regarde h2, là où son roi va dormir.
> Bd3 | Il en fait autant.
? O-O | Roque. | Petit roque. | Les pions f7, f6, g7, h7 : une vraie muraille.
> O-O | Il roque.
? Bg4/Re8/Nd7 | Cloue son cavalier. | Ton autre fou sort sans attendre. | Tu es développé avant lui. Ensuite ...Te8, ...Cd7-f8 et ...Dc7 contre h2.
* g:g4f3 g:d6h2
q Quel est le défaut de cette structure, et que faut-il en conclure ? | Sa majorité à l'aile dame (4 contre 3) donne un pion passé, la tienne à l'aile roi est doublée. En finale de pions, tu perdrais.
+ La finale de pions est mauvaise : garde des pièces
- Le roi est faible : il faut échanger les dames | Au contraire, ton roi est l'un des mieux gardés de toutes les ouvertures.
- Le pion f6 va tomber | Il est défendu deux fois et ne craint rien.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng3 | Et s'il évite l'échange ? Son cavalier g3 est un peu bête, comme un pion h qui n'attend que ça...
? h5/c5/e6/g6 | Harcèle ce cavalier. | Un pion de l'aile roi avance de deux cases. | Il menace ...h4. ...c5 et ...e6 sont tout aussi sains si tu préfères le calme.
> h4 | Il bloque.
? c5/Bg4 | Frappe au centre. | Le pion c, comme toujours. | Son pion h4 restera faible. Puis ...Cc6 : tu as déjà l'égalité.

# caro-two-knights | Les deux cavaliers | 2.Cc3 d5 3.Cf3 Fg4.
@ e4 c6 Nc3 d5 Nf3 | Il ne joue pas d4. Un piège attend le joueur pressé.
? Bg4/Nf6/dxe4 | Cloue le cavalier. | Le fou, mais pas en f5. | ...Fg4 est le bon coup : simple et sûr.
> h3 | Il demande.
? Bxf3/Bh5 | Échange. | Prends le cavalier. | Tu donnes un fou, mais ta structure est parfaite.
> Qxf3 | Il reprend.
? e6/Nf6 | Soutiens d5. | Un petit pion. | Toutes tes cases blanches sont tenues par des pions.
> d3 Nf6 | Puis ...Cbd7, ...Fd6 ou ...Fb4. Une position sans faiblesse.

# caro-fantasy | La fantaisie et les pièges | 3.f3, et le mat à connaître.
@ e4 c6 d4 d5 f3 | La variante fantaisie : il garde un gros centre.
? e6/dxe4/Qb6/g6 | Réponds solidement. | Un petit pion soutient d5. | Son roi est un peu découvert. Garde ton calme.
> Nc3 | Il défend.
? Bb4/Nf6 | Cloue. | Le fou f8 sort. | La même idée que dans la Winawer.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 | Un piège célèbre : la dame en e2 a une idée derrière la tête.
* r:e4d6 worried
q Que se passe-t-il après 5...Cgf6 ? | 6.Cd6 mat ! Le pion e7 est cloué par la dame e2, et ton roi est étouffé par ses propres pièces.
+ 6.Cd6 est mat !
- Les blancs perdent un cavalier
- Rien de spécial
? Ndf6/e6 | Évite-le. | Donne de l'air à ton roi, ou bloque la colonne e. | Le cavalier d7 libère sa case. Piège évité.
! Ngf6 | Cd6 est mat. À ne jamais oublier !

# caro-autrement | S'il joue autre chose : 2.Cf3, 2.Fc4, 2.f4 | Presque une partie sur deux : il ne joue pas 2.d4.
@ e4 c6 Nf3 | Une partie sur quatre ! Il se développe sans prendre le centre. Tant mieux : prends-le, toi.
? d5 | Rien ne change. | Le coup que ...c6 préparait. | Quoi qu'il joue au deuxième coup, ta réponse est presque toujours ...d5.
> exd5 | Le plus fréquent.
? cxd5 | Reprends. | Avec le pion. | Vous voilà dans l'échange, mais son cavalier est déjà en f3 : ton fou pourra le clouer.
> d4 | Il prend enfin sa part.
? Nc6/Nf6/Bg4 | Développe. | Un cavalier vers d4. | d4 est ta cible, comme dans la vraie variante d'échange.
> Bb5 | Il cloue ton cavalier.
? e6/Nf6/a6/Qa5+ | Pas de panique, solidifie. | Un petit pion défend d5 et ouvre ton fou f8. | Puis ...Fd6, ...Cge7 et le roque. S'il prend en c6, ton centre devient énorme.
@ e4 c6 Nf3 d5 e5 | L'autre suite : il avance, avec son cavalier déjà sorti.
? Bg4/Bf5/c5 | Sors ton fou avant ...e6. | Il peut clouer le cavalier. | Toujours la même règle : le fou d'abord, la porte ensuite.
> d4 | Il soutient e5.
? e6 | Ferme la porte. | Un petit pion. | Ton fou est du bon côté du mur.
> Be2 | Il brise le clouage.
? c5/Ne7/Bxf3/Nd7 | Attaque la base. | Le pion c, encore. | ...Cc6 arrive, d4 tremble : tu joues une avance où tout est déjà en place.
@ e4 c6 Bc4 | Il vise f7, comme en 1.e4 e5. Contre la Caro-Kann, ce fou est mal tombé.
* r:c4f7
? d5/e6 | Fais-lui regretter ce coup. | Ton pion d avance de deux cases sous le nez du fou. | Tu prends le centre avec gain de temps : c'est toi qui joues comme si tu avais les blancs.
> exd5 cxd5 Bb3 | Son fou regarde un mur de pions.
? Nf6/Nc6/Bf5/h6 | Développe. | Un cavalier, vers le centre. | Aucune menace en vue, et un plus beau centre que le sien.
> d3 | Modeste.
? Nc6/e6/Bg4/h6/g6/e5 | Continue simplement. | L'autre cavalier. | Plan : ...Fg4 ou ...Ff5, puis ...e6 et ...Fd6. Tu as l'espace, lui un fou au chômage.
! Ne4 | dxe4 : ce cavalier n'est pas soutenu.
@ e4 c6 f4 | Un joueur d'attaque : il veut f5 et mat. Il a surtout affaibli son roi.
? d5/e5 | Frappe au centre. | Comme d'habitude. | Contre une attaque à l'aile, on répond au centre.
> e5 | Il ferme, et son fou c1 est coincé derrière f4.
? Bf5/c5/h5 | Occupe la case qu'il voulait. | Ton fou sort. | f5 est à toi : son attaque n'a plus de carburant.
> Nf3 | Il se développe.
? e6/h5/c5/a6 | Construis. | Un petit pion. | Ensuite ...c5, ...Cc6 et ...Ch6 ou ...h5 pour empêcher g4 à jamais.

# caro-autrement-2 | S'il joue autre chose : 2.d3, 2.c4 et 2.Cc3 | Le jeu lent, l'échange de pions, la chasse à d5.
@ e4 c6 d3 | Il garde son centre petit : Cd2, Cgf3, g3, Fg2 suivront. C'est l'attaque est-indienne.
? d5/e5 | Prends le centre. | Tu connais la chanson. | Il ne le dispute pas : installe-toi.
> Nd2 | Il évite l'échange des dames en d1.
? e5/g6/Qc7 | Prends tout. | Un deuxième pion au centre. | Deux pions côte à côte en d5 et e5 : le rêve, et sans enfermer le fou c8.
> Ngf3 | Il attaque e5.
? Bd6 | Défends en développant. | Le fou, derrière le pion. | Puis ...Cf6 ou ...Ce7, ...O-O et ...Te8. Garde la tension : ne pousse ...d4 que si tu y gagnes du temps.
@ e4 c6 c4 | Il empêche ...d5 ? Pas du tout.
? d5/e5 | Joue-le quand même. | Le coup de la maison. | Il va échanger deux fois en d5. Laisse faire.
> exd5 cxd5 cxd5 | Il a un pion de plus... pour un instant.
? Nf6/a6 | Attaque d5 sans te presser. | Un cavalier, pas la dame. | Le pion d5 est condamné, et ton cavalier est sorti gratuitement.
! Qxd5 | Jouable, mais Cc3 chasse ta dame avec gain de temps. Le cavalier d'abord.
> Nc3 | Il le défend une fois.
? Nxd5/Nbd7/a6 | Récupère. | Le cavalier prend. | Matériel égal. Il lui reste un pion d2 qui bouche son propre jeu.
> Nxd5 | Il échange : c'est une aide.
? Qxd5 | Reprends. | Maintenant, la dame. | Plus de cavalier en c3 pour la chasser : elle est parfaite au centre.
> Nf3 Nc6 | Puis ...Fg4 ou ...Ff5, ...e6 et ...Td8. Ton pion d est parti, le sien est arriéré sur ta colonne.
@ e4 c6 Nc3 d5 exd5 | Il joue Cc3, puis prend : un mélange fréquent.
? cxd5 | Reprends. | Le pion c. | C'est l'échange, avec son cavalier en c3 : il ne pourra plus soutenir d4 par c3.
! Nf6 | dxc6 et tu as juste perdu un pion.
> d4 | Il prend le centre.
? Nc6/Nf6/Bf5/a6 | Vise d4. | Le cavalier dame. | Le pion d4 n'aura jamais de pion pour le garder.
> Nf3 | Il le défend.
? Bg4/Bf5/a6/Nf6 | Attaque le défenseur. | Ton fou cloue le cavalier. | d4 perd son gardien. Puis ...e6, ...Fd6, ...Cge7.
> Be2 | Il se dégage.
? e6/Nf6/Rc8/h6 | Consolide. | Un petit pion. | Ta tour ira en c8, face au cavalier c3 : la colonne c est ton terrain.
@ e4 c6 Nc3 d5 Qf3 | Un coup bizarre qui protège e4 avec la dame. Elle prend la place du cavalier.
? d4/dxe4/Nf6/e5/g6 | Gagne de l'espace avec un temps. | Attaque le cavalier c3. | Il doit bouger encore : toi, tu as un pion bien planté en d4.
> Bc4 | Il menace mat en f7 !
* r:f3f7 r:c4f7 worried
? Nf6/e6 | Pare simplement. | Un cavalier ferme la colonne f. | La menace est morte, et la dame f3 gêne tout son camp.
! dxc3 | Dxf7 est mat. Toujours regarder la menace avant de prendre.

# caro-autrement-3 | S'il joue autre chose : dans l'avance | 4.Fd3, 4.g4, 4.f4 et 4.Cc3.
@ e4 c6 d4 d5 e5 Bf5 Bd3 | Une fois sur quatre, il veut échanger ton beau fou. Laisse-toi faire !
? Bxd3 | Échange. | Prends. | Ses pions d4 et e5 sont sur cases noires : ce fou de cases blanches était son bon fou. Merci !
! Bg6 | e6 ! brise ta structure : après ...fxe6, tes pions sont malades et ton roi exposé.
! e6 | Fxf5 double tes pions pour rien.
> Qxd3 | Sa dame reprend.
? e6/c5/Qa5+ | Construis. | Le petit pion habituel. | Il ne lui reste que le fou c1, qui bute sur ses propres pions d4 et e5.
> Nf3 | Il se développe.
? c5/Qa5+/Ne7/Nd7/Qb6 | Attaque la base. | Tu sais où frapper une chaîne. | ...Cc6, ...Cge7-f5, ...Db6 : tout sur d4. Sans son fou d3, il n'a plus d'attaque.
@ e4 c6 d4 d5 e5 Bf5 g4 | Le fonceur : il chasse ton fou et veut f3, h4, h5.
* surprised
? Be4 | Provoque-le encore. | Ton fou saute au milieu de son camp. | Il attaque la tour h1 : il doit jouer f3, qui prive son cavalier de sa case.
> f3 Bg6 h4 | Il continue la chasse. Ton fou va-t-il mourir ?
? h5 | Arrête tout. | Bloque avec le pion h. | Ses pions sont des trous : g3, f4 et h4 sont à toi.
! h6 | h5 ! Fh7 e6 ! et ton roi est pris dans la mousse. Bloque avec ...h5.
> g5 | Il passe à côté.
? e6 | Consolide. | Le petit pion, maintenant sans danger. | Ton fou g6 est superbe et ses cases blanches percées. Ensuite ...Ce7-f5 et ...c5.
* g:g6d3 y:f5
@ e4 c6 d4 d5 e5 Bf5 f4 | Il soutient e5, mais enferme son fou c1.
? e6/h5/Nd7 | Ferme la porte derrière ton fou. | Le coup attendu. | Tu n'as rien à craindre : g4 seul ne suffit pas.
> Nf3 | Il se développe.
? c5/h5/Be7 | Frappe d4. | Le pion c. | Plus il a avancé de pions, plus la base est lourde à porter.
> c3 | Il soutient.
? Nc6/Qb6/h5 | Ajoute un attaquant. | Le cavalier dame. | Puis ...Db6, ...Ch6-f5 ou ...Tc8. Le cavalier f5 sera ton roi de la fête.
> Bb5 | Il cloue.
? Rc8/Qb6/h5/Nh6/a6 | Soutiens c6 avec une pièce utile. | Une tour, sur la colonne qui va s'ouvrir. | Quand tu joueras ...cxd4, elle sera déjà là.
@ e4 c6 d4 d5 e5 Bf5 Nc3 | Développement naturel, souvent suivi de g4 et Cge2 : le plan le plus dangereux.
? e6/Nd7/Qc7 | Ouvre ton fou f8. | Le petit pion. | Bien. Garde un œil sur g4.
> Nf3 | Le jeu calme. S'il joue 5.g4, ton fou recule en g6 et ...c5 ! vient aussitôt, comme toujours contre une attaque à l'aile.
? Nd7/Bg4/a6/Ne7 | Prépare ...c5. | Le cavalier dame, sans bloquer le pion c. | ...c5 sera soutenu, et ...Ce7-g6 attaquera e5.
> Bd3 | Il propose l'échange.
? Bxd3 | Prends. | Toujours le même raisonnement. | Il perd son attaquant.
> Qxd3 | Il reprend.
? c5 | Le coup de la maison. | La base ! | S'il prend, ...Fxc5 développe ton fou, et e5 devient orphelin.

# caro-autrement-4 | S'il joue autre chose : échange et classique | 4.Cf3, 4.Fb5+, 4.c3, et les sorties de route après 3.Cc3.
@ e4 c6 d4 d5 exd5 cxd5 Nf3 | Le coup naturel. Il oublie d'empêcher ...Ff5 et ...Fg4.
? Nc6/Nf6/Bg4 | Vise d4. | Le cavalier dame. | Contre toutes les versions de l'échange, ce coup est bon.
> Bd3 | Il bloque ...Ff5.
? Bg4/a6 | Cloue. | Ton fou sort de l'autre côté. | Voilà ce qu'il a permis en jouant Cf3 si tôt.
> c3 | Il soutient d4.
? Qc7/e6/Rc8/Nf6 | Empêche Ff4. | La dame prend la diagonale b8-h2. | Son fou c1 perd sa meilleure case. Puis ...e6, ...Fd6 et le roque.
@ e4 c6 d4 d5 exd5 cxd5 Bb5+ | Un échec « gratuit ». Il t'aide à sortir une pièce.
? Bd7/Nc6 | Interpose-toi. | Le fou c8, ton problème habituel. | Tu échanges ton fou le moins actif contre son bon fou.
> Bxd7+ | Il échange.
? Nxd7/Qxd7 | Reprends en développant. | Un cavalier. | Une pièce sortie de plus, sans effort. Tu as déjà égalisé.
> Nf3 | Il se développe.
? e6/Ngf6/Rc8/Qc7 | Construis. | Un petit pion. | Sans ton fou de cases blanches, tes pions d5 et e6 ne gênent plus personne. ...Fd6, ...Ce7, roque.
@ e4 c6 d4 d5 exd5 cxd5 c3 | Il est prudent : il empêche une Panov qui n'existe plus.
? Bf5/Nc6/e6 | Prends la diagonale avant lui. | Le coup que 4.Fd3 empêchait. | Il a oublié Fd3 : profite de l'occasion.
> Bd3 | Trop tard.
? Bxd3/Bg6/Qd7 | Échange. | Prends. | Structure de Carlsbad sans son meilleur attaquant : l'attaque de minorité n'en sera que plus facile.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Bd3 | Il défend son cavalier avec le fou et laisse d4 !
* surprised
? Qxd4/Bxe4/Nd7 | Prends ce qu'il donne. | Ta dame regarde la colonne d. | Un vrai pion de plus. Il aura du développement : reste calme.
> Nf3 | Il chasse ta dame en sortant une pièce.
? Qd8/Qd5/Qb6 | Ramène-la en sécurité. | Tout droit à la maison. | Un pion, c'est un pion. Développe-toi avec ...e6, ...Cf6 et rends-le seulement contre quelque chose.
> O-O | Il roque.
? e6/Bxe4 | Ouvre ton fou f8 et ton roque. | Un petit pion. | Ensuite ...Cd7, ...Cgf6, ...Fe7. Échange les cavaliers : avec un pion de plus, moins de pièces, c'est mieux.
@ e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 | Il oublie h4, ou il ment : Ce5 suivi de h4 arrive.
? Nd7/e6 | Contrôle e5 tout de suite. | Le cavalier dame. | Le réflexe à avoir contre TOUS les cavaliers qui lorgnent e5.
! h6 | Ce5 ! Ton fou g6 est attaqué, f7 et c6 aussi : tu souffres dès le sixième coup.

# caro-pieges | Les pièges à éviter, les pièges à poser | Ce5 et Dh5, la dame trop curieuse, le fou enfermé.
@ e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 | Les deux cavaliers. Ici, ton habituel ...Ff5 demande beaucoup de précision.
* worried
? Nf6/Bg4/Nd7 | Joue plutôt un cavalier. | Attaque e4. | ...Cf6 ou ...Fg4 : les deux sont sûrs.
! Bf5 | Cg3 et ton fou n'a qu'une bonne case, g4. En g6, h4 h6 Ce5 ! Fh7 Dh5 et f7 s'écroule.
@ e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Ne5 | Et si tu t'es laissé prendre ? Limite les dégâts.
? Qd6 | Garde f7 et attaque le cavalier. | La dame, au centre. | Il prendra ton fou en g6, ta dame reprendra : un peu moins bien, mais vivant.
! Bh7 | Dh5 ! g6, puis Df3 menace f7 et b7 : tu perds au moins un pion et ton roque.
! Nd7 | Cxg6 fxg6 : ton camp est en ruine, et Dg4 vise g6 et e6.
@ e4 c6 d4 d5 e5 Bf5 h4 | Rappel : le piège le plus fréquent de toute la Caro-Kann.
* r:g2g4 r:h4h5
? h5/Qb6/c5 | Empêche g4 et h5. | Le pion h. | Ton fou garde sa maison.
! e6 | g4 ! Fe4 f3 et ton fou n'a plus de case. Une personne sur six tombe dedans.
@ e4 c6 d4 d5 exd5 cxd5 c4 Nf6 c5 | À toi de punir : il avance trop vite et oublie le centre.
? e5/Nc6/b6/g6 | Fais sauter son centre. | Attaque d4 par le côté. | ...e5 ! S'il prend, ...Fxc5 et tes pièces jaillissent.
> dxe5 | Il prend.
? Ne4/Ng4 | Active ton cavalier avec menace. | Saute vers f2. | f2 et c5 sont attaqués en même temps. Son avance de pions n'a servi qu'à ouvrir tes lignes.
q Quel est le réflexe à garder de toute la Caro-Kann ? | Ce5 ou e6 sont ses coups dangereux, h4 et g4 ses menaces contre le fou. Avant chaque coup naturel, vérifie ces quatre-là.
+ Toujours vérifier la sécurité du fou f5 et la case e5
- Ne jamais échanger son fou de cases blanches | L'échanger contre le fou d3 est très bien. C'est le perdre qui est mauvais.
- Jouer ...c5 dès que c'est légal | Il faut d'abord un peu de développement derrière.
`,
);

const scandinavian = opening(
  {
    id: "scandinavian",
    title: "La scandinave",
    description: "1.e4 d5. On frappe au premier coup : Da5, Dd6 ou Cf6, très peu de théorie à retenir.",
    level: "beginner",
    side: "black",
    group: "black-e4",
    moves: "e4 d5",
  },
  `
# scandi-qa5 | La ligne principale : 3...Da5 | La dame sort et reste utile.
> e4 | Une défense franche.
? d5 | Attaque e4 tout de suite. | Le pion d avance de deux cases. | La scandinave.
> exd5 | Il prend.
? Qxd5/Nf6 | Reprends. | La dame. | Elle sera chassée une fois. C'est prévu.
> Nc3 | Il gagne un temps.
? Qa5/Qd6/Qd8 | Range-la activement. | Au bord, sur la diagonale du roi blanc. | De a5, elle cloue à moitié le cavalier c3.
> d4 | Il prend le centre.
? Nf6/c6 | Développe. | Le cavalier roi. | Continue.
> Nf3 | Il se développe.
? c6/Bf5/Bg4 | Prépare une retraite pour ta dame. | Un petit pion ouvre c7 et d8. | Toujours penser à la porte de sortie.
> Bc4 Bf5 | Puis ...e6, ...Cbd7 et roque. On dirait une Caro-Kann.

# scandi-plan | Le plan de la ligne principale | ...e6, ...Cbd7, ...h6 et le fou à l'abri : que faire ensuite ?
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O | Tu as la structure Caro-Kann, avec une dame déjà dehors.
? e6/Nbd7 | Ferme la porte derrière ton fou. | Un petit pion au centre. | Pions c6 et e6 : le cavalier c3 et le fou c4 n'ont plus aucune case d'avenir.
> Re1 | Il regarde e6 et prépare d5.
? Nbd7/Be7 | Surveille e5. | Le cavalier dame. | Si Ce5, tu échanges. Et ...Cb6 pourra gêner le fou c4.
> h3 | Il veut g4, pour courir après ton fou.
? h6/Be7 | Prépare une cachette. | Un petit pion. | Ton fou aura h7 : c'est la même idée que dans la Caro-Kann.
> Ne2 | Il manœuvre vers g3 ou f4.
? Be7/Qc7 | Prépare ton roque. | Le dernier fou. | Tu peux roquer court. ...O-O-O existe aussi, si tu aimes le risque.
q Quand ta dame doit-elle quitter a5 ? | Dès qu'un cavalier peut se poser en d5, e4 ou c4 avec une découverte de Fd2. Elle va en c7, où elle soutient tout, ou en b6.
+ Dès que Fd2 menace une attaque à la découverte
- Jamais : a5 est sa meilleure case | Avec Fd2 suivi de Cd5 ou Ce4, elle peut y être prise.
- Dès le quatrième coup | Trop tôt : tu perdrais encore un temps sans raison.
q Quel coup de pion libère ta position ? | Quand tu es roqué, ...c5 attaque d4 et ouvre des lignes pour tes tours en c8 et d8.
+ ...c5, une fois roqué
- ...g5, pour gagner de l'espace | Ton roi roqué court n'aimerait pas cela.
- ...b5, tout de suite | Cela affaiblit c6 et c5 sans attaquer son centre.

# scandi-qd6 | La moderne : 3...Dd6 | Une dame au centre, plus surprenante.
@ e4 d5 exd5 Qxd5 Nc3 | Autre case pour la dame.
? Qd6/Qa5/Qd8 | Garde-la au centre. | Une case sur la colonne d. | Elle surveille d4 et permet ...a6 et ...b5.
> d4 | Il prend le centre.
? Nf6 | Développe. | Le cavalier roi. | Bien.
> Nf3 | Il menace un jour Cb5.
? a6/c6/g6/Bg4 | Interdis Cb5. | Un petit pion au bord. | Ta dame est tranquille, et ...b5 devient possible.
! Nc6 | Jouable, mais Cb5 ! attaque ta dame et c7 : tu vas perdre du temps.
> g3 Bg4 Bg2 | Ensuite ...Cc6 et le grand roque : une position très active.

# scandi-nf6 | Le gambit : 2...Cf6 | Garder la dame à la maison.
@ e4 d5 exd5 | On peut aussi laisser le pion un moment.
? Nf6/Qxd5 | Développe d'abord. | Le cavalier attaque d5. | Tu récupéreras le pion sans exposer ta dame.
> d4 | Il se développe.
? Nxd5/Bg4 | Reprends, ou provoque. | Le cavalier prend. | Simple. ...Fg4 est la version sauvage, dite portugaise.
> Nf3 | Il se développe.
? g6/Bg4/Bf5 | Choisis ton fou. | Prépare ...Fg7, ou sors l'autre. | Pression sur d4 dans tous les cas.
> c4 Nb6 | Ton cavalier surveille c4.

# scandi-icelandic | Le gambit islandais | 2...Cf6 3.c4 e6 : pour les aventuriers.
@ e4 d5 exd5 Nf6 c4 | Il s'accroche au pion.
? e6/c6 | Offre-lui en plus. | Un autre pion attaque d5. | Le gambit islandais : du développement contre un pion.
> dxe6 | Il accepte.
? Bxe6 | Reprends en développant. | Le fou c8. | Deux pièces sorties contre zéro. Son pion d2 reste en retard.
> d4 | Le centre blanc avance.
? Bb4+ | Donne échec. | Le fou f8 sort avec tempo. | Puis ...De7 et ...O-O-O : la colonne e fera mal.
* g:b4e1

# scandi-traps | Les erreurs à éviter | Le sort de la dame trop gourmande.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 Bd2 | Danger : Cd5 ou Ce4 découvrira une attaque sur ta dame.
* r:d2a5 worried
? c6/Bb4 | Prépare la retraite de la dame. | Le petit pion qui garde d5 et ouvre c7. | ...c6 : la meilleure assurance de la scandinave.
q Quelle est la règle avec une dame sortie tôt ? | Elle a déjà bougé deux fois. Chaque temps perdu de plus est un cadeau : prévois sa case de repli.
+ Toujours lui garder une case de retraite
- Prendre le plus de pions possible
- L'échanger contre une tour

# scandi-autrement | S'il joue autre chose : il ne prend pas | 2.e5, 2.Cc3, 2.d3 et 2.d4.
@ e4 d5 e5 | Presque un joueur sur cinq avance. Une Caro-Kann... où tu n'as pas eu besoin de jouer ...c6 !
? c5/Bf5/d4 | Prends l'espace avec un temps de plus. | Le pion c avance de deux cases d'un coup. | Dans la Caro-Kann, ce pion passe par c6. Ici, il gagne un temps entier.
> d4 | Il soutient e5.
? cxd4/Nc6 | Prends. | Le pion c. | Sa dame doit reprendre, et tu vas la chasser.
! c4 | Tu relâches la pression : b3 ! attaque ta chaîne et son centre respire.
> Qxd4 | Forcé, ou il perd un pion.
? Nc6 | Attaque la dame. | Le cavalier dame. | Un temps de plus, et e5 est attaqué aussi.
> Bb5 | Il cloue.
? e6/Bf5/a6/Bd7 | Consolide. | Un petit pion, ou d'abord ton fou. | Ton fou f8 et ton cavalier e7 sortent. Il a un pion e5 à nourrir et une dame sans maison.
@ e4 d5 e5 c5 Nf3 | Il se développe sans soutenir par d4.
? Bg4/Nc6 | Cloue le gardien de e5. | Ton fou c8 sort avant ...e6. | e5 perd son défenseur. ...Cc6 et ...e6 suivent : une française où ton mauvais fou est déjà bon.
> Be2 | Il se dégage.
? Nc6/e6 | Attaque e5. | Le cavalier dame. | Ensuite ...e6, ...Cge7-f5, et ...Fxf3 au bon moment pour gagner d4 ou e5.
@ e4 d5 Nc3 | Il défend e4 au lieu de prendre.
? d4/dxe4 | Gagne de l'espace. | Avance en chassant le cavalier. | Un temps gagné, et ton pion d4 le gênera longtemps.
> Nd5 | Le saut le plus joué, et le plus mauvais.
? e5/c6/e6 | Soutiens d4 d'abord. | Le pion e avance de deux cases. | Son cavalier est tout seul au milieu de tes pions. ...c6 va l'enfermer.
> Nf3 | Il attaque e5 sans regarder.
? c6 | Prends-le au piège. | Un petit pion. | Le cavalier d5 n'a plus aucune case. Tu gagnes une pièce.
* happy g:c6d5
@ e4 d5 d3 | Il soutient e4 timidement.
? dxe4/e5/e6 | Prends et échange. | Le pion d5. | Il doit perdre le roque ou donner e4.
> dxe4 | Il reprend.
? Qxd1+ | Échange les dames. | La dame prend avec échec. | Son roi reste au centre toute la partie. Calme, agréable, sans aucun risque.
> Kxd1 | Forcé.
? e5/Nc6/Bd7/Nf6/Bg4+ | Prends ta part du centre. | Un pion, deux cases. | ...Fe6, ...Cc6, ...O-O-O avec échec sur la colonne d : ton roi dormira mieux que le sien.
@ e4 d5 d4 | Un gambit : le Blackmar-Diemer. Il veut ouvrir la colonne f.
? dxe4 | Accepte. | Prends. | Un vrai pion.
> Nc3 | Il attaque e4.
? Nf6/e5 | Défends en développant. | Le cavalier roi. | S'il joue f3, prends encore : ...exf3, puis ...g6, ...Fg7 et ...O-O. Son attaque manque alors de cibles.

# scandi-autrement-2 | S'il joue autre chose : après 2...Dxd5 | 3.Cf3, 3.d4, et 4.d3, 4.Fc4, 4.b4 contre ta dame.
@ e4 d5 exd5 Qxd5 Nf3 | Il ne chasse pas ta dame ! Un temps d'offert.
? Bg4/Nf6 | Développe avec un clouage. | Ton fou c8. | Ta dame au centre et ton fou en g4 : tu prépares le grand roque en trois coups.
! Qe6+ | Un échec pour rien : Fe2, O-O, Te1, et c'est ta dame qui souffre.
> Be2 | Il se décloue.
? Nc6/Nf6 | Développe. | Le cavalier dame. | ...O-O-O arrive. Ta dame reste en d5 tant que Cc3 n'est pas joué.
> O-O | Il roque.
? O-O-O/Nf6 | Roque long. | La tour arrive en d8. | Pression sur la colonne d. Et s'il joue Cc3 maintenant, ta dame va en f5 ou h5, prête à attaquer.
@ e4 d5 exd5 Qxd5 d4 | Il prend le centre avant de chasser ta dame.
? Nc6/e5 | Attaque d4 tout de suite. | Le cavalier dame. | Deux attaquants sur d4 : il doit défendre au lieu de jouer Cc3.
! Qe4+ | Fe3 Cf6 Cd2 : ta dame recule encore. Ne la promène pas.
> Nf3 | Il défend.
? e5/Bg4 | Frappe une deuxième fois. | Le pion e avance de deux cases. | S'il prend, les dames s'échangent et tu récupères ton pion.
> Nc3 | Il chasse enfin ta dame.
? Bb4 | Cloue au lieu de reculer. | Le fou f8. | Ton pion e5, ta dame et ton fou travaillent ensemble. Position déjà égale.
! Qa5 | d5 ! ton cavalier s'en va et e5 tombe.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 d3 | Modeste : il ne prend pas le centre.
? Nf6/g6/c5 | Développe librement. | Le cavalier roi. | Sans pion en d4, il n'a pas d'espace. Tu peux jouer ...c5 et ...Cc6 en paix.
> Bd2 | Il prépare une découverte contre ta dame.
* r:d2a5
? c6/Bg4/g6/c5/Nc6 | Prévois la case c7. | Le petit pion habituel. | La porte de sortie est ouverte : Cd5 ne fait plus peur.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 Bc4 | Il vise f7.
? Nf6/Bf5/Nc6 | Développe sans t'affoler. | Le cavalier roi. | f7 est gardé par ton roi, et sa dame n'a pas de case pour aider.
! e5 | Df3 ! attaque f7 et b7 : voilà la seule vraie menace de cette ligne.
> d3 | Il prépare Fd2.
? c6/Bg4/e6/Nc6 | Ouvre la retraite de ta dame. | Tu sais lequel. | ...Ff5, ...e6, ...Cbd7 : exactement le même dispositif que dans la ligne principale.
@ e4 d5 exd5 Qxd5 Nc3 Qa5 b4 | Un gambit surprise : il offre b4 pour du temps.
* surprised
? Qxb4 | Accepte. | La dame. | Le pion est bon, si tu ramènes ta dame aussitôt après.
> Rb1 | Il la chasse.
? Qd6/Qd4 | Reviens au centre. | Une case sûre sur la colonne d. | Puis ...Cf6, ...g6, ...Fg7 et ...O-O. Un pion d'avance, aucune faiblesse.

# scandi-autrement-3 | S'il joue autre chose : contre 2...Cf6 | 3.Cc3, 3.Cf3, 3.Fc4, 3.Fb5+ et 4.c4.
@ e4 d5 exd5 Nf6 Nc3 | Un tiers des joueurs défendent d5 avec le cavalier.
? Nxd5 | Reprends. | Le cavalier. | Le pion est rendu, et ta dame n'est pas sortie : c'est ce que tu voulais.
> Nxd5 | Il échange.
? Qxd5 | Reprends. | Maintenant, la dame. | Elle est au centre et il n'a plus de cavalier en c3 pour la chasser !
> Nf3 | Il se développe.
? Nc6/e5/Bg4 | Développe. | L'autre cavalier. | ...Fg4 et ...O-O-O : tu as l'initiative avec les noirs.
@ e4 d5 exd5 Nf6 Nf3 | Il laisse d5.
? Nxd5/Qxd5 | Reprends. | Le cavalier. | Ton cavalier est au centre, et s'il le chasse par c4, il va en b6 ou f6.
> d4 | Il prend le centre.
? Bf5/Bg4/g6/c5 | Sors ton fou avant ...e6. | Toujours la même règle. | ...e6, ...Fe7, ...O-O, puis ...c5 contre d4.
> Bd3 | Il propose l'échange.
? Bxd3 | Accepte. | Prends. | Moins de pièces, plus d'air : avec moins d'espace que lui, chaque échange t'aide.
@ e4 d5 exd5 Nf6 Bc4 | Il s'accroche à d5 avec le fou.
? Nxd5/Bg4/a6 | Prends quand même. | Le cavalier. | d5 était attaqué une fois, défendu une fois. S'il échange, tu gagnes la paire de fous.
! e6 | dxe6 et tu as donné un pion sans raison.
> Bxd5 | Il donne son bon fou.
? Qxd5 | Reprends. | La dame vise g2. | Dame au centre, deux fous, et g2 en prise. Il doit perdre un temps de plus.
> Nf3 | Il défend.
? Bg4/Nc6/Qe6+ | Cloue. | Le fou c8. | ...Cc6, ...O-O-O : il n'a plus de fou pour les cases blanches, attaque-les.
@ e4 d5 exd5 Nf6 Bb5+ | L'échec le plus gênant. Il veut garder d5 après c4.
? Bd7/Nbd7 | Interpose le fou. | Le fou c8. | Si l'échange a lieu, tu reprends en d7 et d5 tombera.
> Bc4 | Il revient garder d5.
? Bg4 | Profite du temps perdu. | Ton fou ressort avec menace sur la dame. | Il doit jouer f3, qui affaiblit tout son roque.
> f3 | Forcé.
? Bf5/Bc8 | Recule où tu veux. | La diagonale c8-h3. | ...Cbd7-b6 viendra reprendre d5, et le trou en e3 restera pour toujours.
@ e4 d5 exd5 Nf6 d4 Nxd5 c4 | Il chasse ton cavalier. Où va-t-il ?
? Nb6/Nf6 | Attaque c4. | Vers l'aile dame. | De b6, il surveille c4 et d5. ...g6 et ...Fg7 mettront d4 sous pression.
> Nc3 | Il se développe.
? g6/e5 | Vise d4. | Prépare la grande diagonale. | S'il joue c5, ton cavalier va en d5 : la plus belle case, offerte par son propre pion.
q Quelle est sa faiblesse après c4 et d4 ? | Deux pions avancés sans soutien : attaque d4 avec ...Fg7, ...Cc6 et ...Fg4, l'un après l'autre.
+ Le pion d4, qu'aucun pion ne peut plus soutenir
- Le pion a2 | Il ne craint rien pour l'instant.
- Son roi, à mater tout de suite | Il va roquer dans deux coups : joue contre le centre.
`,
);

const pirc = opening(
  {
    id: "pirc-modern",
    title: "Pirc et Moderne",
    description: "Laisser le centre, puis l'attaquer : 1...d6 et 1...g6 face à l'attaque autrichienne, la 150 et le jeu classique.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 d6 d4 Nf6 Nc3 g6",
  },
  `
# pirc-idea | L'idée de la Pirc | Inviter le centre, puis le miner.
> e4 | On va lui laisser le centre. Pas par gentillesse.
? d6 | Prépare ...Cf6. | Un petit pion au centre. | Il empêche e5 pour l'instant.
> d4 | Il prend tout.
? Nf6 | Attaque e4. | Le cavalier roi. | Il doit défendre.
> Nc3 | Il défend.
? g6/e5/c6 | Prépare ton fou. | Le petit pion devant la case g7. | La Pirc est là.
> Nf3 Bg7 Be2 | La ligne classique.
? O-O | Mets ton roi à l'abri. | Petit roque. | Ensuite viendront ...e5 ou ...c5, contre le centre.
q Comment attaquer le centre blanc ? | Le fou g7 vise d4. Les coups de pion ...e5 et ...c5 ouvrent sa diagonale.
+ Avec ...e5 ou ...c5
- Avec ...h5 et ...h4
- En échangeant les dames

# pirc-plan | La ligne classique : quoi faire ensuite ? | ...Fg4, ...Cc6 et ...e5 : attaquer d4 par ses gardiens.
@ e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O | Position de base. Il a deux pions au centre, tu as deux façons de les attaquer.
? Bg4/e5/Nc6 | Cloue le gardien de d4. | Ton fou c8. | Sans ce cavalier, d4 ne tient plus que par sa dame.
* g:g4f3 g:g7d4
> Be3 | Il soutient d4.
? Nc6/Bxf3/e5 | Ajoute un attaquant. | Le cavalier dame. | Il va devoir avancer d5 : c'est exactement ce que tu veux.
> d5 | Il chasse.
? Bxf3 | Un échange intermédiaire. | Prends d'abord. | Ton cavalier ira en e5 sans laisser un cavalier blanc l'y attaquer.
> Bxf3 | Il reprend.
? Ne5 | Installe-toi. | La plus belle case de l'échiquier. | Ton cavalier et ton fou g7 règnent sur les cases noires.
> Be2 | Il garde ses deux fous.
? c6 | Attaque la pointe d5. | Un petit pion. | S'il prend, la colonne b ou c s'ouvre. Puis ...Da5 et ...Tfc8 : l'aile dame est à toi.
q Et si tu choisis ...e5 plutôt que ...Fg4 ? | Après dxe5 dxe5 et Cxe5, tu reprends e4 par ...Cxe4 : le fou g7 récupère tout. Il n'a rien gagné.
+ e5 est défendu par une petite tactique : ...Cxe4
- Il gagne le pion e5 | Regarde le pion e4 : le cavalier f3 n'est plus là pour le soutenir.
- Les dames ne peuvent pas s'échanger | Elles le peuvent, et ta tour f8 reprend en d8 très activement.

# pirc-austrian | L'attaque autrichienne | 4.f4 : le grand test.
@ e4 d6 d4 Nf6 Nc3 g6 f4 | Trois pions au centre : il veut t'écraser.
* worried
? Bg7 | Développe. | Le fou va sur la grande diagonale. | Tu te prépares à frapper.
> Nf3 | Il se développe.
? c5/O-O | Frappe d4 tout de suite. | Le pion c avance de deux cases. | Plus le centre est grand, plus il faut frapper tôt.
> dxc5 | Il prend.
? Qa5 | Cloue et attaque e4. | La dame sort vers le bord. | e4 et c5 sont visés. Tu récupères le pion.
> Bd3 | Il défend e4.
? Qxc5 | Reprends. | La dame. | Elle empêche même le roque blanc un moment !

# pirc-150 | Contre l'attaque 150 | Fe3, Dd2, Fh6.
@ e4 d6 d4 Nf6 Nc3 g6 Be3 | Il veut Dd2, Fh6 et mat. Ne te presse pas de roquer.
? c6/Bg7/a6 | Cherche du jeu à l'aile dame. | Un petit pion prépare ...b5. | Si tu ne roques pas, il n'a rien à attaquer.
> Qd2 | Comme prévu. Tant que ton roi reste au centre, son attaque vise le vide.
? b5/Nbd7/Bg7 | Contre-attaque. | Le pion b avance de deux cases. | ...b4 chassera le cavalier qui défend e4.
> Bd3 | Il défend e4.
? Nbd7/Bg7 | Développe. | Le cavalier dame. | Puis ...Fb7, ...a6, et ...e5 ou ...c5.

# modern-main | La Moderne : 1...g6 | Le fou d'abord, le cavalier plus tard.
> e4 | Même idée, autre ordre.
? g6 | Prépare le fou. | Un petit pion. | La défense moderne.
> d4 | Le centre.
? Bg7 | Vise d4. | Le fou f8 en g7. | Ton cavalier g8 garde ses options : e5 ne le chassera pas.
> Nc3 | Il se développe.
? d6/c6 | Contrôle e5. | Un petit pion. | Souple.
> Be3 | Encore ce plan.
? a6/c6/Nf6 | Prépare ...b5. | Un pion de l'aile dame. | Le système du tigre : ...a6, ...b5, ...Fb7, ...Cd7, ...c5.

# modern-autrement | La Moderne : il ne joue pas Cc3 | 3.e5, 3.c3, 3.c4, 3.f4 et 3.Fe3.
@ e4 g6 d4 Bg7 e5 | Il croit enfermer ton fou.
? c5/d6 | Frappe la base. | Le pion c. | Sa chaîne d4-e5 n'a encore aucun soutien.
! e6 | Tu bouches ton jeu toi-même : tes cases noires d6 et f6 seront à lui.
> c3 | Il soutient.
? cxd4 | Échange. | Prends. | Son pion d4 perd son soutien de pion.
> cxd4 | Il reprend.
? d6/Nc6 | Attaque la tête. | Le pion d. | Des deux côtés à la fois : son centre va fondre.
@ e4 g6 d4 Bg7 c3 | Il bétonne d4 contre ton fou.
? d5/Nf6/d6 | Change de plan : attaque e4. | Le pion d avance de deux cases. | Il a pris la case c3 à son propre cavalier : e4 n'a plus de défenseur naturel.
> e5 | Il avance.
? Nh6/c5/f6 | Vise f5. | Le cavalier roi, par le bord. | Tu joues une Caro-Kann où il a perdu un temps. ...O-O, ...f6 et ...c5 feront sauter la chaîne.
@ e4 g6 d4 Bg7 c4 | Trois pions au centre : on glisse vers l'est-indienne.
? d6/Nf6 | Contrôle e5. | Un petit pion. | Garde le choix : ...e5, ...Cc6 ou ...Cf6.
> Nc3 | Il se développe.
? e5/Nf6 | Frappe d4. | Le pion e avance de deux cases. | S'il prend, l'échange des dames te va très bien. S'il avance d5, tu joues ...f5.
> d5 | Il ferme.
? f5/a5/Na6 | Attaque la chaîne. | Le pion f, puisque f6 est libre. | Voilà l'avantage de la Moderne : ton cavalier ne gêne pas ce pion.
@ e4 g6 d4 Bg7 f4 | Il veut t'écraser tout de suite.
? c5/d5/d6 | Frappe le côté. | Le pion c. | Le pion f4 affaiblit e3 et g1 : ouvre les diagonales avant qu'il soit développé.
> c3 | Il soutient.
? cxd4/d5/d6 | Ouvre. | Échange. | Puis ...d5 : son centre avancé se bloque, et le fou c1 reste derrière f4.
@ e4 g6 d4 Bg7 Be3 | Il prépare Dd2 et Fh6 avant même Cc3.
? d5/c6/Nf6/d6 | Profite de e4 non défendu. | Le pion d, d'un seul coup. | Son cavalier n'est pas encore en c3 : c'est le moment.
> e5 | Il ferme.
? f6/c5/Nh6 | Attaque la tête de la chaîne. | Le pion f. | e5 tombe ou s'échange, et ton fou g7 se réveille.

# pirc-autrement | S'il joue autre chose : il ne joue pas 3.Cc3 | 2.Cf3, 2.Fc4, 2.f4, 3.Fd3, 3.f3 et 3.e5.
@ e4 d6 Nf3 | Une fois sur quatre, il retient d4.
? Nf6/c5/e5/g6 | Continue ton plan. | Attaque e4. | S'il joue Cc3 et d4, tu es dans la Pirc. S'il joue d3, tu as déjà égalisé.
> Nc3 | Il défend.
? g6/e5/c5 | Prépare ton fou. | Le petit pion. | Tout transpose : ne change rien à tes habitudes.
> Bc4 | Une menace se prépare : e5, puis Cg5 ou Fxf7+.
? Bg7 | Développe. | La grande diagonale. | Ensuite ...O-O, et la petite combinaison ...Cxe4 suivie de ...d5 sera dans l'air.
@ e4 d6 Bc4 | Il vise f7 dès le deuxième coup.
? Nf6/e6/c5 | Attaque e4. | Le cavalier roi. | Il doit défendre avec un pion ou une pièce passive.
> d3 | Il soutient.
? e6/c5/a6/g6 | Ferme la diagonale. | Un petit pion devant le fou. | Ce fou ne reverra plus f7. Puis ...Fe7, ...O-O et ...d5 avec gain de temps.
> Bb3 | Il anticipe.
? b5/c5/Be7 | Prends de l'espace. | Un pion de l'aile dame. | ...Fb7 visera e4, ...c5-c4 enfermera ce fou. C'est lui qui n'a plus de plan.
@ e4 d6 f4 | Un centre d'attaque sans d4.
? c5/Nf6/e6 | Prends la case d4. | Une sicilienne ! | Contre un pion f4, la case d4 et la diagonale a7-g1 sont tes meilleures armes.
> Nf3 | Il se développe.
? Nf6/Nc6/g6 | Attaque e4. | Le cavalier roi. | ...g6, ...Fg7, ...O-O : tu connais déjà cette maison.
@ e4 d6 d4 Nf6 Bd3 | Il défend e4 avec le fou, et d4 perd la protection de sa dame.
* g:e7e5
? e5/Nbd7/g6 | Attaque d4 tout de suite. | Deux cases. | S'il échange les dames, ton roi en d8 est très bien. S'il avance d5, sa chaîne est bloquée et son fou d3 mauvais.
> d5 | Il ferme.
? Nbd7/a5/g6 | Vise c5. | Le cavalier dame. | De c5, il attaquera ce fou d3. ...a5 l'y maintiendra. Puis ...Fe7, ...O-O et ...c6.
@ e4 d6 d4 Nf6 f3 | Il blinde e4 sans développer.
? e5/c6/a6 | Punis sa lenteur. | Au centre. | f3 prend la case de son cavalier et affaiblit ses cases noires.
> d5 | Il ferme.
? Be7/c6 | Vise g5 et h4. | Le fou f8 par la diagonale libre. | ...Ch5 puis ...Fh4+ ou ...Fg5 : ton « mauvais » fou s'échange contre son bon.
@ e4 d6 d4 Nf6 e5 | Un pion lancé trop tôt.
? dxe5 | Prends. | Le pion d6. | Rien n'est défendu correctement chez lui.
> dxe5 | Il reprend.
? Qxd1+ | Échange. | Avec échec. | Son roi perd le roque.
> Kxd1 | Forcé.
? Ng4 | Attaque deux cibles. | f2 et e5. | Fourchette ! Il perd un pion, et son roi est au centre.
* happy g:g4f2 g:g4e5
! Nfd7 | Trop gentil : f4 et son pion est défendu. Regarde f2.

# pirc-autrement-2 | S'il joue autre chose : contre ...g6 | 4.Fg5, 4.Fc4, 4.Fd3, 4.h3, 5.e5 et 5.Fc4.
@ e4 d6 d4 Nf6 Nc3 g6 Bg5 | Il veut Dd2, Fh6 et O-O-O, ou e5.
? c6/Bg7/h6 | Prépare ...b5 et garde d5. | Un petit pion à l'aile dame. | Comme contre l'attaque 150 : pas de roque tant qu'il n'a pas montré le sien.
> Qd2 | Il prépare l'échange de ton fou.
? Nbd7/h6/b5/Bg7 | Développe en gardant f6. | Le cavalier dame. | S'il prend en f6, tu reprends avec un cavalier. Et ...e5 est soutenu.
> Nf3 | Il se développe.
? h6/Qa5/Bg7 | Demande au fou de choisir. | Un petit pion. | S'il part en h4, ...g5 le gêne ; s'il prend, la paire de fous est à toi. S'il va en e3, ...Cg4 peut suivre.
@ e4 d6 d4 Nf6 Nc3 g6 Bc4 | Il vise f7 et prépare e5.
* r:e4e5 r:c4f7
? Bg7/Nc6/c6 | Développe. | Le fou. | Si e5, tu échanges et tu joues ...Cg4 ou ...Cfd7 selon la situation.
> Nf3 | Il se développe.
? O-O/c6 | Roque. | Petit roque. | f7 a deux gardiens. Et une surprise se prépare en e4...
> O-O | Il roque sans méfiance.
? Nxe4 | La petite combinaison ! | Le cavalier prend e4. | S'il reprend, ...d5 fourche. Tu la connais des quatre cavaliers : c'est la même.
! Nbd7 | e5 ! Ch5 e6 ! et f7 explose.
> Nxe4 | Il reprend.
? d5 | La fourchette. | Le pion d avance. | Fou et cavalier attaqués : tu récupères la pièce, et son centre a disparu.
@ e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 e5 | Il attaque trop tôt.
? dxe5 | Prends. | Le pion d6. | Il devra reprendre, et compte bien les attaquants de e5.
> dxe5 | Avec le pion : une erreur.
? Qxd1+ | Échange d'abord. | Avec échec. | Le défenseur de son centre disparaît.
> Nxd1 | Il reprend.
? Ng4 | Et maintenant e5. | Le cavalier. | Ton fou g7 et ton cavalier attaquent e5 : deux contre un, bientôt trois. Le pion tombe.
@ e4 d6 d4 Nf6 Nc3 g6 Bd3 | Solide d'apparence, mais d4 n'est plus gardé par la dame.
? Bg7/Nc6/e5 | Développe, avec d4 dans le viseur. | Le fou. | ...Cc6 et ...Fg4 vont tout de suite attaquer d4.
> Nf3 | Il défend.
? Nc6/O-O/Bg4 | Attaque d4. | Le cavalier dame. | S'il joue d5, ...Cb4 attaque son fou d3. Sinon ...Fg4 et ...e5.
@ e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 h3 | Il empêche ...Fg4 et prend son temps.
? O-O/d5/a6 | Roque. | Petit roque. | Un coup lent mérite une réponse rapide : prépare la rupture.
> Be3 | Il se construit.
? d5/e5/c5 | Frappe immédiatement ! | Le pion d avance encore d'une case. | Son roi est au centre. S'il prend, ton cavalier reprend et ta diagonale est ouverte ; s'il avance, ...Ce4 ou ...Ce8 suit.
q Quel est le vrai secret de la Pirc ? | On laisse le centre, mais jamais longtemps : au plus tard au huitième coup, frappe par ...e5, ...c5 ou ...d5.
+ Frapper au centre avant que tout soit prêt chez lui
- Attendre qu'il attaque, puis contre-attaquer | Si tu attends trop, son centre avance et t'étouffe.
- Roquer toujours au cinquième coup | Contre Fe3 ou Fg5 suivi de Dd2, roquer trop tôt donne une cible.
`,
);

const alekhine = opening(
  {
    id: "alekhine",
    title: "La défense Alekhine",
    description: "1.e4 Cf6. Provoquer les pions blancs, puis les attaquer : quatre pions, moderne, échange, chasse.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 Nf6 e5 Nd5",
  },
  `
# alekhine-modern | La variante moderne | 4.Cf3 : la plus jouée.
> e4 | Provoquons-le.
? Nf6 | Attaque e4 avec une pièce. | Le cavalier roi. | La défense Alekhine : viens, avance donc !
> e5 | Il avance.
? Nd5 | Va au centre. | La seule bonne case. | Il sera encore chassé, mais chaque pion avancé est une cible.
> d4 | Il s'étend.
? d6 | Attaque la pointe. | Un petit pion. | La démolition commence.
> Nf3 | Il soutient e5.
? Bg4/dxe5/g6/c6 | Cloue le défenseur. | Le fou c8 sort. | e5 perd un gardien.
> Be2 | Il brise le clouage.
? e6/c6 | Libère ton autre fou. | Un petit pion. | Solide : ton fou est déjà dehors.

# alekhine-modern-plan | La moderne : tenir, puis attaquer c4 et d4 | ...Fe7, ...O-O, ...Cb6 et l'échange en f3.
@ e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O | Il a un peu plus d'espace. Tu as une position sans trou.
? Be7/Nb6/dxe5 | Prépare le roque. | Le fou f8. | Rien ne presse : son centre ne peut pas avancer davantage.
> c4 | Il chasse ton cavalier.
? Nb6 | Attaque c4. | La case habituelle. | c4 devra être gardé toute la partie.
> Nc3 | Il se développe.
? O-O | Roque. | Petit roque. | Maintenant seulement, on attaque.
> h3 | Il questionne ton fou.
? Bxf3/Bh5 | Échange le gardien. | Prends. | Ce cavalier défendait d4 et e5. Un fou contre deux faiblesses : bonne affaire.
> Bxf3 | Il reprend.
? Nc6 | Attaque d4 et e5. | L'autre cavalier. | Ton fou n'est plus là pour gêner ce cavalier. Ses deux pions centraux ont besoin de toute son armée.
* g:c6d4 g:c6e5 g:b6c4
q Quel est le plan long terme ? | Trois cibles : c4, d4, e5. Tu ajoutes ...a5 pour fixer b2, ...Dd7 et ...Tad8. Il est lié à la défense.
+ Assiéger les pions c4, d4 et e5
- Attaquer le roi par ...g5 et ...h5 | Tes pièces sont tournées vers le centre, pas vers son roi.
- Échanger toutes les pièces sans plan | Les échanges aident, mais seulement si ses pions deviennent faibles.

# alekhine-four | Les quatre pions | 5.f4 : le centre géant.
@ e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 | Quatre pions ! Impressionnant, et fragile.
* surprised
? dxe5/Bf5/g6 | Ouvre le jeu. | Prends en e5. | Plus de lignes, plus de cibles.
> fxe5 | Il reprend.
? Nc6/Bf5/c5 | Attaque d4. | Le cavalier dame. | Ses pions ont besoin de gardiens.
> Be3 | Il défend d4.
? Bf5 | Développe. | Le fou c8. | Ensuite ...e6, ...Fe7 et ...f6 pour casser le centre.
> Nc3 e6 Nf3 Be7 | Tu es développé, son centre est grand mais figé.
q Comment juger un grand centre de pions ? | S'il tient, il étouffe. S'il se bloque, il devient une cible. Attaque-le vite, avant qu'il soit soutenu.
+ Fort s'il avance, faible s'il est bloqué
- Toujours gagnant
- Toujours perdant

# alekhine-exchange | La variante d'échange | 5.exd6 : le calme.
@ e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 | Il échange la pointe.
? cxd6/exd6 | Choisis ta reprise. | Avec le pion c, plus combatif. | cxd6 crée une majorité au centre. exd6 est plus sage.
> Nc3 | Il se développe.
? g6 | Vise d4 avec un fou. | Prépare la case g7. | Le pion d4 sera ta cible.
> Be3 | Il défend.
? Bg7 | Installe-le. | Le fou f8. | Pression sur d4.
> Rc1 O-O b3 | Il renforce c4.
? Nc6/e5 | Attaque encore d4. | Le cavalier dame. | Puis ...e5 ou ...Ff5. Ton jeu est clair.

# alekhine-chase | La chasse au cavalier | 3.c4 Cb6 4.c5 : trop de pions.
@ e4 Nf6 e5 Nd5 c4 | Il chasse encore.
? Nb6 | Recule. | Vers l'aile dame. | c4 devient une cible à son tour.
> c5 | Et encore !
? Nd5 | Reviens au centre. | Le centre t'appartient. | Il n'a joué que des pions. Ils sont partout, donc nulle part.
> Bc4 | Il attaque.
? e6/c6 | Soutiens ton cavalier. | Un petit pion. | Puis ...d6 et ...b6 : ses pions avancés vont tomber un à un.

# alekhine-autrement | S'il joue autre chose : il n'avance pas | 2.Cc3 et 2.d3 : près de la moitié des parties.
@ e4 Nf6 Nc3 | Un joueur sur trois refuse la chasse et défend e4.
? d5/e5/e6 | Attaque e4 encore une fois. | Le pion d avance de deux cases. | Deux attaquants contre un défenseur : il doit décider.
> e5 | Il avance quand même.
? Nfd7/d4 | Recule vers le centre. | Près de ton fou. | Tu as une française où ton fou c8 n'est pas enfermé : ...e6 n'est pas encore joué !
! Ng4 | d4 ! et ton cavalier ne reviendra pas vivant.
! Ne4 | Cxe4 dxe4, puis d4 : ton pion e4 est orphelin.
> d4 | Il soutient.
? c5/e6 | Attaque la base. | Le pion c. | Tu connais : le pied de la chaîne. ...Cc6 et ...e6 suivront.
> f4 | Il blinde.
? Nc6/e6/cxd4 | Encore un attaquant. | Le cavalier dame. | d4 est attaqué deux fois. Son cavalier c3 l'empêche de soutenir par c3.
@ e4 Nf6 Nc3 d5 exd5 | L'autre choix : il échange.
? Nxd5 | Reprends. | Le cavalier. | C'est une scandinave améliorée.
> Nxd5 | Il échange encore.
? Qxd5 | Reprends. | La dame au centre. | Et plus aucun cavalier pour la déranger : ...Cc6, ...Fg4 et ...O-O-O.
@ e4 Nf6 d3 | Il protège e4, tout doucement.
? e5/Nc6/c5 | Prends le centre. | Deux cases. | Il a renoncé à te chasser : tu joues comme si tu avais les blancs.
! d5 | e5 ! Cd7 d4 : il gagne l'espace, et ton cavalier est mal placé.
> Nf3 | Il attaque e5.
? Nc6/d6 | Défends. | Le cavalier dame. | Simple et sain.
> Nc3 | Il se développe.
? d5/Bb4/g6 | Maintenant, oui. | Deux cases. | Avec e5 déjà planté, ...d5 te donne tout le centre.

# alekhine-autrement-2 | S'il joue autre chose : la chasse ratée | 3.Fc4, 3.Cf3, 4.f4, 4.exd6, 4.Fc4 et 4.a4.
@ e4 Nf6 e5 Nd5 Bc4 | Il attaque ton cavalier avec une pièce au lieu d'un pion.
? Nb6/c6/e6 | Recule avec gain de temps. | Vers l'aile dame. | C'est toi qui chasses son fou maintenant !
> Bb3 | Il se sauve.
? c5/d6/d5/a5 | Prends de l'espace. | Le pion c. | ...c4 menace d'enfermer ce fou, et ...d6 attaquera e5.
> c3 | Il lui ouvre c2.
? d6/d5 | Démolis la pointe. | Un petit pion. | Il a joué quatre coups de pion et de fou : toi, tu es déjà chez toi au centre.
@ e4 Nf6 e5 Nd5 Nf3 | Il se développe sans d4.
? d6/c5 | Attaque e5. | Un petit pion. | Rien ne change à ton plan.
> exd6 | Il échange.
? exd6/cxd6 | Reprends. | Avec le pion e, tranquille ; avec le pion c, combatif. | Tu te développes facilement : ...Fe7, ...O-O, ...Cc6 et ...Fg4.
@ e4 Nf6 e5 Nd5 d4 d6 f4 | Il oublie c4 et avance tout droit.
? Bf5/dxe5 | Sors ton fou avant ...e6. | La diagonale vers c2. | Ton cavalier d5 n'a même pas été chassé : tu es déjà mieux.
! Nc6 | c4 ! Cb6 d5 : tu perds des temps et tu n'as plus de cases.
> Nf3 | Il se développe.
? dxe5/e6/Nb4 | Ouvre le centre. | Prends en e5. | Ses pions f4 et d4 laissent des trous en e3 et e4 : tes pièces vont s'y poser.
@ e4 Nf6 e5 Nd5 d4 d6 exd6 | Il échange sans avoir chassé ton cavalier.
? cxd6/exd6 | Choisis. | Vers le centre. | Ton cavalier est resté en d5 : c'est une version meilleure pour toi que la variante d'échange normale.
> Nf3 | Il se développe.
? g6/Nf6 | Prépare ton fou. | La grande diagonale. | ...Fg7, ...O-O, ...Cc6, ...Fg4 : tout converge sur d4.
@ e4 Nf6 e5 Nd5 d4 d6 Bc4 | Il attaque le cavalier et vise f7.
? Nb6 | Attaque son fou. | Recule. | Et garde un œil sur Dg4 ou Cf3-g5 : f7 reste sa seule cible.
> Bb3 | Il recule.
? a5/dxe5/Bf5 | Harcèle-le. | Le pion a avance de deux cases. | ...a4 menace. S'il joue a4 ou a3, sa structure se déforme pour rien.
@ e4 Nf6 e5 Nd5 c4 Nb6 a4 | Il veut a5 et te chasser encore.
? a5/d6 | Arrête-le. | Le pion a avance aussi. | Il a affaibli b3 et b4 : ton cavalier dame ira en b4 par a6 ou c6.
> Qf3 | Il espère mat en f7 avec Fc4.
? d6 | Attaque e5, qui n'est plus gardé. | Un petit pion. | Sa dame ne défend pas e5. S'il prend, tu reprends avec la dame et ...Cc6 fait mal.

# alekhine-pieges | Les pièges de l'Alekhine | Les cavaliers trop optimistes : les tiens, et les siens.
@ e4 Nf6 e5 | Un cavalier attaqué : où NE PAS aller ?
? Nd5 | La bonne case. | Au centre. | Une seule bonne case, celle-ci.
! Ne4 | d3 ! Cc5 d4 : il gagne deux temps de plus. Et d4 suivi de f3 peut même t'enfermer.
! Ng8 | Tu as perdu deux temps. Il a le centre et le trait.
> d4 | Il s'étend.
? d6 | Attaque la pointe. | Le petit pion. | Avant toute autre chose.
! Nc6 | c4 ! Cb6 d5 ! Cxe5 c5 ! : tes deux cavaliers sont attaqués. Tu en perds un.
@ e4 Nf6 e5 Nd5 c4 Nb6 Nc3 | Un piège discret : c5 suivi de d4 veut t'étouffer.
? d6/d5 | Frappe avant c5. | Un pion central. | S'il joue c5 maintenant, ...dxc5 et tu as un pion.
! Nc6 | c5 ! et ton cavalier b6 n'a plus que a4, d5 ou un mauvais coin.
@ e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 | Il a joué ses pions trop loin, et veut prendre ton cavalier.
? e6/c6 | Soutiens-le. | Un petit pion. | S'il échange en d5, ton pion d5 bloque tout et ton fou c8 s'ouvre.
! Nf4 | d4 ! Ce6 : ton cavalier gêne toutes tes autres pièces.
> d4 | Il soutient c5.
? b6/d6 | Mine la chaîne par le côté. | Attaque c5. | c5, d4, e5 : trois pions avancés et trois cibles. Toute l'Alekhine est là.
q Combien de fois ton cavalier peut-il bouger sans danger ? | Chaque coup de pion blanc gagne un temps et perd une case. Trois ou quatre sauts, ça va, si tu attaques ses pions ensuite.
+ Autant qu'il faut, si ses pions avancés deviennent des cibles
- Jamais plus de deux fois | L'Alekhine en joue souvent trois, volontairement.
- Aucune limite, le temps ne compte pas | Il compte : tu dois frapper son centre aussitôt après.
`,
);

const petroff = opening(
  {
    id: "petroff",
    title: "Petroff et gambit Stafford",
    description: "1.e4 e5 2.Cf3 Cf6. La défense la plus solide, et son frère terrible : le Stafford, roi des pièges en ligne.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 e5 Nf3 Nf6",
  },
  `
# petroff-main | La ligne principale | 3.Cxe5 d6 4.Cf3 Cxe4.
> e4 e5 Nf3 | Au lieu de défendre, on contre-attaque.
? Nf6/Nc6 | Attaque e4. | Le cavalier roi. | La Petroff, ou défense russe.
> Nxe5 | Il prend.
? d6 | Chasse d'abord le cavalier ! | Un petit pion. | Le bon ordre, à ne jamais inverser.
! Nxe4 | De2 ! S'il bouge, Cc6 à la découverte gagne ta dame. Au mieux, tu perds un pion.
> Nf3 | Il recule.
? Nxe4 | Reprends ton pion. | Maintenant, oui. | Matériel égal.
> d4 | Il prend le centre.
? d5 | Soutiens ton cavalier. | Le pion d avance d'une case de plus. | Un cavalier fier en e4.
> Bd3 | Il l'attaque.
? Nc6/Bd6/Be7/Bf5 | Développe. | Un cavalier, ou un fou. | Puis ...Fe7 et ...O-O. Très difficile à battre.

# petroff-plan | La ligne principale : la suite | ...Fe7, ...Cc6, ...Fg4 et la pression sur d4.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O | Ton cavalier e4 est fier, mais il va être attaqué par Te1 et c4.
? Be7/Bf5/Nf6 | Prépare ton roque. | Le fou, une case. | Tant que ton roi est en e8, la colonne e est dangereuse.
> Re1 | Il vise e4.
? Bg4/Bf5/O-O | Cloue le gardien de d4. | L'autre fou. | Tu attaques d4 pendant qu'il attaque e4.
* g:g4f3 g:c6d4
> c4 | Il frappe d5.
? Nf6 | Recule et défends d5. | Le cavalier. | Il a passé des temps à le chasser : tu es développé, et d4 est faible.
> Nc3 | Il se développe.
? O-O/Bxf3/Nxd4/dxc4 | Mets-toi à l'abri, ou prends d4 tout de suite. | Roque. | Ensuite ...Fxf3 et ...Cxd4, ou ...dxc4 : il aura un pion isolé à défendre toute la partie.
q Position symétrique ou presque : comment jouer pour gagner avec la Petroff ? | Son cavalier manque à la défense dès que tu cloues f3. d4 est la cible, et la colonne e se dispute.
+ Presser d4 avec ...Fg4 et ...Cc6
- Échanger les dames au plus vite | C'est une bonne nulle, pas une victoire.
- Pousser ...f5 et ...g5 avant de roquer | Ton roi est encore au centre.

# petroff-d4 | Face à 3.d4 | L'autre grande ligne.
@ e4 e5 Nf3 Nf6 d4 | Il ouvre le centre.
? Nxe4/exd4 | Prends en e4. | Le cavalier. | Le bon réflexe.
> Bd3 | Il attaque ton cavalier.
? d5 | Soutiens-le. | Le pion d avance de deux cases. | Solide.
> Nxe5 | Il récupère le pion.
? Nd7/Bd6 | Attaque ce cavalier. | Le cavalier dame. | L'échange te libère.
> Nxd7 Bxd7 O-O | Position symétrique et active.
? Bd6/Be7/Qh4 | Prépare le roque. | Vise h2. | Tu es prêt à attaquer toi aussi.

# petroff-cochrane | Le gambit Cochrane | 4.Cxf7 : le cavalier contre deux pions.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 | Surprise ! Il sacrifie une pièce.
* surprised
? Kxf7 | Prends. | Le roi, sans peur. | Il n'y a rien d'autre, et c'est bon pour toi.
> d4 | Il veut un gros centre.
? c5/Be7 | Attaque ou développe. | Frappe le centre avec le pion c. | Tu as une pièce de plus. Mets ton roi à l'abri, sans hâte.
> dxc5 | Il prend.
? d5 | Frappe encore au centre. | Le pion d avance. | Son centre s'ouvre et ta pièce de plus va parler. Reste calme : il n'a que des pions.

# stafford | Le gambit Stafford | 3...Cc6 : un pion contre dix pièges.
@ e4 e5 Nf3 Nf6 Nxe5 | La version sauvage.
? Nc6/d6 | Offre le pion. | Le cavalier dame attaque l'intrus. | Le Stafford ! Mauvais selon le moteur, terrible en blitz.
> Nxc6 | Il échange.
? dxc6 | Ouvre tes lignes. | Reprends vers l'extérieur. | Tes deux fous et ta dame sont libres.
> d3 | La défense saine.
? Bc5 | Vise f2. | Le fou f8. | Tu prépares ...Cg4.
> Bg5 | Erreur ! Il croit clouer ton cavalier.
* happy
? Nxe4 | Trouve le coup de tonnerre. | Le cavalier « cloué » n'est pas cloué du tout. | Si Fxd8, alors ...Fxf2+ et ...Fg4 est mat. C'est le mat de Légal en noir !
> Be3 | Il renonce à la dame.
? Bxe3 | Prends la pièce offerte. | Le fou c5. | S'il reprend avec le pion, ...Dh4+ gagne tout. Tu as une pièce de plus.

# stafford-h5 | Le Stafford : l'attaque ...h5 | Quand les blancs jouent Fe2 et roquent.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 | Il se développe proprement.
? h5/Ng4 | Prépare ...Cg4. | Le pion h avance de deux cases. | Si h3 et hxg4, la colonne h s'ouvre sur son roi.
> O-O | Il roque dans l'orage.
? Ng4 | Vise f2 et h2. | Le cavalier saute. | Il ne peut pas le prendre sans danger.
> h3 | Il chasse.
? Qd6 | Ignore, et menace mat. | La dame vise h2. | Si hxg4 hxg4, ta tour h8 parle. L'attaque est réelle.
q Pourquoi ne pas jouer le Stafford en partie sérieuse ? | Avec f3 ou d4 et des coups calmes, les blancs gardent leur pion. Le Stafford vit de l'erreur adverse.
+ Un adversaire préparé garde le pion
- C'est interdit
- On perd la dame par force

# petroff-stafford-autrement | Le Stafford : s'il se défend | e5, Cc3, h3, d4, ou le refus 4.Cf3 : la vérité.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nf3 | Il refuse le cadeau empoisonné et recule.
? Nxe4 | Reprends ton pion. | Le cavalier. | Égalité matérielle, et tu es déjà développé.
> Qe2 | Il cloue ce cavalier.
? Qe7 | Oppose-toi. | La dame en face. | Le clouage ne marche plus : s'il chasse ton cavalier, les dames s'échangent.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 | Une fois sur trois, il chasse ton cavalier.
? Nd5 | Au centre. | Pas en e4, pas en g8. | De d5, il gêne d4 et surveille e3 et f4. Tu as des lignes ouvertes pour ton pion.
> d4 | Il soutient e5.
? c5/Bf5 | Ouvre encore. | Attaque la base. | Ta dame derrière le cavalier regarde d4. Il est encore loin du roque.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d4 | Il rend le pion pour respirer.
? Nxe4 | Prends-le. | Le cavalier. | Matériel égal : le gambit t'a tout remboursé.
> c3 | Il soutient d4.
? Bf5/Qf6/Qh4 | Développe avec des yeux sur f2. | Un fou, ou la dame. | Lignes ouvertes, roi blanc au centre : un Stafford réussi.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Bc4 | Il se développe... et oublie e4.
? Nxe4/Bc5 | Prends. | Le cavalier. | S'il joue Fxf7+, ton roi prend, et après Dh5+ g6 Df3+ Cf6 il n'a plus rien.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 h3 | Il connaît : h3 prend la case g4 à toutes tes pièces.
* worried
? Qe7/Be6 | Garde de l'activité. | La dame, ou l'autre fou. | Tu vas roquer du côté dame et pousser ...g5-g4. Il te manque un pion : complique !
! Nxe4 | Pas de fou en g5 cette fois : dxe4 et tu as perdu une pièce pour deux pions.
q Que vaut le Stafford contre la bonne défense ? | Environ deux pions de moins selon la machine, dont un seul est réel. Les coups à craindre : d3 puis Fe2 et c3, ou h3.
+ Il est objectivement mauvais, à garder pour les parties rapides
- Il est égal, comme la Petroff principale | La machine le juge nettement perdant contre la bonne défense.
- Il perd une pièce de force | Non, seulement un pion et du temps.

# petroff-autrement | S'il joue autre chose : 3.Cc3, 3.Fc4 et 3.d3 | Six parties sur dix n'entrent pas dans la Petroff.
@ e4 e5 Nf3 Nf6 Nc3 | Le plus fréquent : il défend e4.
? Nc6/Bb4 | Les quatre cavaliers. | Le cavalier dame défend e5. | Solide. Et tu connais peut-être la petite surprise qui suit...
! Bc5 | Cxe5 ! Tu ne peux pas reprendre e4 : le cavalier c3 le garde.
> Bc4 | La grande erreur populaire.
? Nxe4 | Prends. | Le cavalier, même si e4 est défendu. | S'il reprend, ...d5 attaque le fou et le cavalier.
> Nxe4 | Il reprend.
? d5 | La fourchette. | Le pion d. | Tu récupères la pièce avec un beau centre. Ensuite ...dxe4 et ...Fd6.
@ e4 e5 Nf3 Nf6 Bc4 | Il laisse e4 et vise f7.
? Nxe4 | Prends. | Le cavalier. | Un vrai pion... si tu connais la réponse à Cxe5.
! Bc5 | Cxe5 ! et f7 est attaqué deux fois. Tu perds un pion sans rien.
! h6 | Cxe5 et f7 tombe bientôt. Il faut prendre e4.
> Nxe5 | Il menace f7.
? d5 | Coupe la diagonale. | Attaque le fou. | f7 est sauvé, et ton cavalier e4 est soutenu.
! Qe7 | Fxf7+ Rd8 : ton roi est au milieu, et d4 arrive.
> Qf3 | Il vise f7 et e4.
? Be6 | Bloque tout. | Le fou c8. | f7 est gardé, d5 soutenu. Son fou, son cavalier et sa dame sont tous attaqués ou mal placés.
! Qf6 | Fxd5 ! Dxe5 Dxe4 : il a gagné un pion et les dames s'échangent.
@ e4 e5 Nf3 Nf6 d3 | Timide.
? Nc6/d6/d5 | Défends e5. | Le cavalier dame. | Maintenant e5 est vraiment attaqué : défends d'abord.
! Bc5 | Cxe5 : e4 est gardé par d3, tu ne reprendras rien.
> Nc3 | Il se développe.
? d5/Bb4 | Prends le centre. | Deux cases. | exd5 Cxd5 : tu as l'espace et des pièces libres.

# petroff-autrement-2 | S'il joue autre chose : après 3...d6 et 4...Cxe4 | 5.De2, 5.d3, 5.Cc3, 5.Fc4, 5.Fe2 et 4.Cc4.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Qe2 | Un sur trois : il cloue ton cavalier.
? Qe7 | La seule bonne réponse. | La dame en face. | Ton cavalier pourra reculer sans craindre l'échec à la découverte.
! d5 | d3 ! et ton cavalier est perdu : il ne peut pas bouger.
> d3 | Il chasse.
? Nf6 | Recule. | D'où il vient. | Les dames vont s'échanger : égalité tranquille, et la nulle n'est jamais loin.
> Bg5 | Il cloue.
? Nc6/Qxe2+/Bg4 | Développe, ou échange. | Le cavalier dame, ou la dame. | Ensuite ...h6, ...Fe7 : aucune faiblesse chez toi.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d3 | Il chasse sans ambition.
? Nf6 | Recule. | Là où il contrôle d5. | Structure symétrique, position égale. C'est la variante française d'échange, sans les pions e.
! Nc5 | d4 ! le chasse encore : un temps perdu.
> Bg5 | Il se développe.
? Be7/h6/Nc6 | Décloue-toi. | Le fou f8. | ...O-O, ...Te8, ...d5 et ...c6 : bien rangé. Puis la colonne e se dispute.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 | L'attaque Nimzowitsch : il veut O-O-O et l'attaque.
? Nxc3/Nf6 | Échange. | Prends. | Il doublera ses pions pour ouvrir ses lignes.
> dxc3 | Vers le dehors, pour sa dame et son fou c1.
? Be7/Nc6/Nd7 | Prépare un roque souple. | Le fou f8. | S'il roque long, réponds ...Cd7-f6 et ...c6. S'il roque court, tu n'as aucun souci.
> Be3 | Il prépare Dd2 et O-O-O.
? Nd7/O-O/Nc6 | Garde le choix du roque. | Le cavalier, qui ira en f6 ou c5. | Tu peux aussi roquer du côté dame : ton roi y est aussi bien gardé que le sien.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bc4 | Il développe son fou sur f7. Mais le centre est ouvert !
? d5/Be7 | Chasse-le. | Le pion d. | Un temps gagné : ton cavalier est soutenu et tu as l'espace.
> Bb3 | Il recule.
? Nc5/Nc6/Be7/c6 | Vise ce fou, ou développe. | Le cavalier attaque b3. | Échange-le si tu aimes la paire de fous. Tu joues la ligne principale avec un temps de plus.
@ e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 | Le recul Paulsen : inhabituel, pas dangereux.
? Nxe4 | Reprends ton pion. | Le cavalier. | Rien de spécial à craindre.
> Qe2 | Il cloue.
? d5/Qe7 | Contre-attaque. | Le pion attaque le cavalier c4. | S'il prend e4, tu prends c4. Tout le monde est quitte, et tu es bien développé.

# petroff-d4-suite | Face à 3.d4 : 4.dxe5 et 4.Cxe5 | Les deux réponses les plus jouées à ton niveau.
@ e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 | Il a un pion avancé, toi un cavalier au milieu de son camp.
? Bc5/d5/d6 | Vise f2 ! | Le fou f8. | ...Fxf2+ et ...Cxf2 menacent. Il doit réagir tout de suite.
* g:c5f2 g:e4f2
! Nc6 | De2 ! ton cavalier est chassé et la colonne e s'ouvre sur ton roi.
> Be3 | Il s'interpose.
? d5/Bxe3 | Soutiens ton cavalier. | Le pion d. | S'il prend en passant, tu échanges en e3 et tu reprends d6 avec une belle activité.
@ e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5 | Il se développe avant d'attaquer ton cavalier.
? d5/d6 | Soutiens-le. | Deux cases. | C'est la ligne symétrique de la leçon précédente.
! Qe7 | Fd3 d5 O-O : ta dame est sur la colonne qui va s'ouvrir.
> Bd3 | Il l'attaque.
? Nd7/Bd6 | Attaque le cavalier e5. | L'autre cavalier. | Échange-le : il est sa meilleure pièce.
> Nxd7 | Il échange.
? Bxd7 | Reprends. | Le fou, avec un développement. | ...Fd6, ...Dh4 ou ...Df6, ...O-O-O : à toi d'attaquer.
@ e4 e5 Nf3 Nf6 d4 Nc6 | Et si tu défends e5 avec le cavalier, par habitude ? Regarde.
> d5 | Voilà pourquoi il ne fallait pas : ton cavalier doit fuir, et e5 tombe.
> Nb8 Nxe5 | Il a gagné un pion et du temps. Contre 3.d4, c'est ...Cxe4 ou ...exd4, jamais ...Cc6.
q Quelle est la règle d'or de la Petroff ? | L'ordre : attaquer e4, chasser le cavalier e5 par ...d6, et seulement ensuite prendre en e4.
+ Chasser le cavalier e5 par ...d6 avant de prendre en e4
- Prendre en e4 le plus vite possible | De2 punit cette hâte : on y perd au moins un pion, parfois la dame.
- Défendre e5 avec le cavalier dame | C'est une autre ouverture, et contre 3.d4 cela perd un pion.
`,
);

const philidor = opening(
  {
    id: "philidor",
    title: "La défense Philidor",
    description: "1.e4 e5 2.Cf3 d6. Le coffre-fort : la formation Hanham, l'échange, et les pièges autour de f7.",
    level: "beginner",
    side: "black",
    group: "black-e4",
    moves: "e4 e5 Nf3 d6",
  },
  `
# philidor-hanham | La formation Hanham | ...Cd7, ...c6, ...Fe7 : le coffre-fort.
@ e4 d6 d4 Nf6 Nc3 | L'ordre moderne : ...d6 et ...Cf6 d'abord, ...e5 ensuite.
? e5 | Entre dans la Philidor. | Le pion e avance de deux cases. | Bien.
> Nf3 | Il garde la tension.
? Nbd7/exd4 | Soutiens e5. | Le cavalier dame passe par d7. | e5 est gardé deux fois.
> Bc4 | Il vise f7.
? Be7 | Prépare le roque. | Le fou, tout près. | Modeste, mais utile.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | À l'abri.
> Re1 | Il soutient e4.
? c6/a6 | Contrôle d5 et prépare ...b5. | Un petit pion. | Puis ...Dc7, ...b5 : ton jeu est à l'aile dame.

# philidor-hanham-plan | La Hanham : sortir du coffre | ...Te8, ...h6, ...Ff8 et la poussée ...d5.
@ e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 | Il empêche ...b5 : tout joueur sérieux le fait. Quel est le plan B ?
? Re8/a5/h6 | Donne du poids à la colonne e. | La tour roque sur sa colonne. | Ta tour regarde e4 à travers le fou e7, qui ira en f8.
> h3 | Il évite ...Cg4.
? exd4/h6/a5 | Ouvre ta tour. | Prends en d4. | Tant que e4 n'est gardé que deux fois, l'échange pose un problème.
> Nxd4 | Il reprend.
? d5/Bf8/h6 | Le coup que le coffre-fort cachait. | Le pion d avance d'une case de plus. | ...d5 ! Tout s'ouvre, son fou c4 est attaqué et tes pièces se réveillent d'un coup.
* g:e8e4 g:d6d5
q Pourquoi ne pas jouer ...d5 dès le début ? | Il faut c6 pour reprendre avec un pion, la tour en e8 et le roque. Sans cela, l'ouverture du centre profite à celui qui est développé.
+ Parce que le centre s'ouvre : il faut être prêt avant
- Parce que le pion d est cloué | Il ne l'est pas ; c'est une question de préparation.
- Parce que ...d5 est toujours mauvais dans la Philidor | C'est au contraire son grand coup libérateur.

# philidor-exchange | La variante d'échange | 3.d4 exd4 : libérer ses pièces.
@ e4 e5 Nf3 d6 d4 | Il attaque e5 encore.
? exd4/Nf6/Nd7 | Libère-toi. | Prends en d4. | Moins de centre, plus d'air.
> Nxd4 | Il reprend.
? Nf6/g6 | Attaque e4. | Le cavalier roi. | Développe avec menace.
> Nc3 | Il défend.
? Be7/g6 | Prépare le roque. | Le fou f8. | Ou ...g6, plus ambitieux.
> Be2 O-O O-O | Tout le monde est rentré.
? Re8/Nc6/c5 | Presse e4. | La tour sur la colonne à demi ouverte. | Puis ...Ff8 et ...Cbd7. Un jeu solide.

# philidor-legal | Le mat de Légal | Le piège le plus célèbre contre la Philidor.
@ e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 | Il laisse sa dame en prise ! Faut-il la prendre ?
* r:g4d1 surprised
q Que se passe-t-il après ...Fxd1 ? | Fxf7+ Re7, puis Cd5 mat. Trois pièces légères contre un roi trop curieux.
+ Fxf7+ Re7 et Cd5 mat
- Tu gagnes simplement une dame
- C'est nul
? dxe5 | Prends autre chose. | Le cavalier, plutôt que la dame. | Il reprend en g4 avec un pion de plus, mais tu es en vie.
! Bxd1 | Fxf7+ Re7 Cd5 mat. Le mat de Légal, vieux de trois siècles.
> Qxg4 | Il a gagné un pion. La leçon : ne cloue pas sans regarder f7.

# philidor-ordre | Quel ordre de coups choisir ? | 1...d6 d'abord, et les échanges de dames.
@ e4 d6 d4 Nf6 Nc3 e5 dxe5 | Deux fois sur trois, il échange les dames. Est-ce grave ? Pas du tout.
? dxe5 | Reprends. | Le pion d6. | Tes pions e5 et c6 tiendront toutes les cases centrales.
> Qxd8+ | Il échange.
? Kxd8 | Reprends avec le roi. | Il n'y a que lui. | Sans dames, ton roi au centre est un atout : il ira en c7 et gardera l'aile dame.
> Nf3 | Il attaque e5.
? Bd6 | Défends en développant. | Le fou. | ...c6, ...Rc7, ...Fe6 et ...Cbd7 : solide comme une cave voûtée. C'est à lui de prouver quelque chose.
@ e4 e5 Nf3 d6 d4 Nf6 | L'autre ordre, 3...Cf6, a un défaut à connaître.
> dxe5 | Il prend, et ton cavalier doit bouger.
? Nxe4 | Prends en e4. | Le cavalier. | La seule réponse. ...dxe5 perdrait e5 après l'échange des dames.
! dxe5 | Dxd8+ Rxd8 Cxe5 : un pion de moins, sans rien.
> Qd5 | Il attaque ton cavalier et f7.
? Nc5 | Sauve-le, en gardant e6. | Le cavalier recule. | Tu tiens, mais il est un peu mieux. Voilà pourquoi ce cours préfère 1...d6 et 2...Cf6.

# philidor-autrement | S'il joue autre chose : il ne joue pas d4 | 3.Cc3, 3.h3, 2.Fc4 et les fous qui visent f7.
@ e4 e5 Nf3 d6 Nc3 | Un développement naturel, sans attaquer ton centre.
? Nf6/c5/Nd7 | Développe à ton tour. | Le cavalier roi. | S'il joue d4, tu es dans la Hanham par ...Cbd7. S'il joue Fc4, ...Fe7 et le roque.
> Bc4 | Il vise f7. Attention à Cg5.
? Be7 | Garde g5. | Une case suffit. | Le fou e7 empêche Cg5 de faire peur, et ton roi est à un coup de l'abri.
! Bg4 | Fxf7+ ! Rxf7 Cg5+ puis Dxg4 : un pion perdu et un roi en promenade.
> d3 | Il ferme le jeu.
? O-O/c6/Nbd7 | Roque. | Petit roque. | Puis ...c6, ...Cbd7, ...Te8 et ...d5 au bon moment : tu auras le centre.
@ e4 e5 Nf3 d6 h3 | Il a peur de ...Fg4. Un temps offert.
? Nf6/c5/Be7 | Attaque e4. | Le cavalier roi. | Quand il perd un temps, développe. ...c5 est aussi intéressant pour prendre d4.
> Nc3 | Il défend.
? c5/Nc6/Nbd7/Be7 | Empêche d4 pour de bon. | Le pion c avance de deux cases. | Sans d4, il n'a plus de plan. Ensuite ...Fe7, ...O-O et ...Cc6.
> Bc4 | Il vise f7.
? Be7 | Prépare le roque. | Une seule case. | ...O-O, ...Cc6-d4 : la case d4 est à toi pour toujours.
@ e4 e5 Bc4 | Il commence par le fou.
? Nf6/d6/Nc6/Bc5 | Attaque e4. | Le cavalier roi. | Le plus actif, et tu gardes ...d6 ou ...c6 suivi de ...d5.
> d3 | Il défend.
? c6/d6/Be7 | Prépare ...d5. | Un petit pion. | Son fou c4 sera chassé avec gain de temps. C'est la meilleure Philidor du monde : celle avec ...d5 en un coup.
@ e4 d6 d4 Nf6 Bd3 | Il défend e4 avec le fou.
? e5/Nbd7 | Attaque d4. | Deux cases. | La dame blanche est coupée de d4 par son propre fou.
> d5 | Il ferme.
? Nbd7/a5/Be7 | Dirige-toi vers c5. | Le cavalier dame. | Il attaquera ce fou d3. Puis ...a5, ...Fe7, ...O-O et ...c6 contre sa chaîne.

# philidor-autrement-2 | S'il joue autre chose : contre ...Fg4 et l'échange | 4.h3, 4.O-O, 4.d4, 4.Dxd4, 5.Fd3, 5.Fg5 et 6.Fc4.
@ e4 e5 Nf3 d6 Bc4 Bg4 | Si tu cloues tôt, retiens cette règle : f7 d'abord, le clouage ensuite.
> h3 | Il demande.
? Bh5/Be6 | Garde ton fou, ou propose l'échange. | Une case de plus sur la diagonale. | ...Fe6 est aussi très sain : il éteint le fou c4.
> g4 | Il court après.
? Bg6 | Recule. | La seule case. | Ses pions avancés sont des trous : ...h5 les attaquera. Ne prends rien, développe-toi.
@ e4 e5 Nf3 d6 Bc4 Bg4 d4 | Il ouvre pendant que ton fou est sorti.
? exd4/Nd7 | Prends en d4. | Le pion e5. | Tu élimines la menace dxe5 suivi de Fxf7+.
! Bxf3 | Dxf3 ! menace mat en f7, puis Db3 vise b7 et f7 : tout tombe.
! Nf6 | dxe5 ! et si ...dxe5, Fxf7+ gagne ta dame.
> Qxd4 | Il reprend.
? Nc6/Nf6 | Chasse la dame. | Le cavalier dame. | Un temps de gagné. Puis ...Cf6, ...Fe7 et le roque.
@ e4 e5 Nf3 d6 d4 exd4 Qxd4 | Il reprend avec la dame : c'est la ligne de Morphy.
? Nc6/Nf6/a6 | Attaque-la. | Le cavalier dame. | Il devra clouer par Fb5 et donner son bon fou.
> Bb5 | Il cloue.
? Ne7/Bd7/Nf6 | Protège c6 une deuxième fois. | L'autre cavalier, modestement. | S'il échange en c6, ton cavalier reprend et tu gardes une structure parfaite.
> O-O | Il roque.
? a6/Bd7 | Force-le à décider. | Un petit pion. | Fou ou temps : il perd l'un des deux.
@ e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Bg5 | Il cloue avant de défendre e4 !
? Be7/h6/Nc6 | Décloue tranquillement. | Le fou f8. | Maintenant ...Cxe4 est une vraie menace.
> Nc3 | Il croit défendre e4.
* happy
? Nxe4 | Prends quand même. | Le cavalier « cloué » ne l'est plus. | S'il prend en e7, ta dame reprend, et la colonne e fait mal à son roi. Un pion net.
@ e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Bc4 | L'attaque sur f7, version moderne.
? O-O/Nc6/c6 | Roque. | Petit roque. | Rien ne menace encore.
> O-O | Il roque.
? Nxe4/c6/Re8 | La petite combinaison, encore elle. | Le cavalier prend e4. | S'il reprend, ...d5 attaque deux pièces. Tu connais maintenant ce truc par cœur !
@ e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be3 | Il prépare f3, Dd2 et O-O-O : le plan agressif.
? O-O/Nc6/a6 | Roque quand même. | Petit roque. | Tu as un coup très fort en réserve.
> f3 | Il soutient e4 et prépare g4.
? d5/Re8/c6 | Réponds au centre. | Le pion d avance encore. | Son roi est au centre et le fou e3 en l'air sur la colonne e. S'il prend, ton cavalier reprend et attaque e3.
* happy
`,
);

const najdorf = opening(
  {
    id: "najdorf",
    title: "Sicilienne Najdorf",
    description: "5...a6. L'arme de Fischer et de Kasparov : attaque anglaise, 6.Fg5, 6.Fe2, 6.Fc4 et 6.f4, avec les bons plans.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",
  },
  `
# najdorf-idea | L'idée de la Najdorf | Un petit coup de pion qui change tout.
> e4 | L'ouverture des champions.
? c5 | Joue la sicilienne. | Le pion c avance de deux cases. | On se bat pour d4 sans copier l'adversaire.
> Nf3 | Il prépare d4.
? d6/Nc6/e6 | Contrôle e5. | Un petit pion au centre. | Vers la Najdorf.
> d4 cxd4 Nxd4 | Ton pion c contre son pion d : tu auras deux pions centraux contre un.
? Nf6 | Attaque e4. | Le cavalier roi. | Il doit sortir Cc3 et bloquer son pion c.
> Nc3 | Voilà.
? a6/g6/Nc6/e6 | Le coup de Najdorf. | Un petit pion au bord. | Il interdit Cb5 et Fb5+, et prépare ...e5 ou ...b5.
q Pourquoi 5...a6 plutôt que 5...e5 tout de suite ? | Après 5...e5, 6.Fb5+ gêne beaucoup. Avec ...a6, l'échec n'existe plus.
+ Pour empêcher Fb5+ et Cb5
- Pour roquer du côté dame
- Pour attaquer a2

# najdorf-english | Contre l'attaque anglaise | 6.Fe3 e5 : le jeu sur d5.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 | Il prépare f3, Dd2, O-O-O et g4.
? e5/e6/Ng4 | Chasse le cavalier. | Le pion e avance de deux cases. | Tu prends le centre, en acceptant un trou en d5.
> Nb3 | Il recule.
? Be6/Be7 | Surveille d5. | Le fou c8. | Et ...d5 devient ton rêve.
> f3 | Il soutient e4.
? Be7/h5/Nbd7 | Développe. | Le dernier fou. | ...h5 est une autre idée, contre g4.
> Qd2 O-O O-O-O | Roques opposés : à toi d'attaquer aussi.
? Nbd7/a5/b5 | Lance ton jeu à l'aile dame. | Un cavalier, qui ira en b6. | Puis ...b5, ...Cb6 et ...Tc8. Le premier arrivé gagne.

# najdorf-english-race | L'attaque anglaise : la course | Qui arrive le premier ? ...b5-b4, ...a5-a4, et la case d5.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 | Il lance g4-g5. Ton cavalier f6 sera chassé, ton roi visé. Ne regarde pas : avance.
* r:g4g5
? b5/Qc7 | Lance ta propre attaque. | Le pion b avance de deux cases. | ...b4 chassera le cavalier c3, et ...a5-a4 le cavalier b3. Ses deux défenseurs sont tes cibles.
* g:b5b4 g:a6a5
> g5 | Il chasse ton cavalier.
? b4/Nh5 | Réponds par une attaque. | Pousse encore. | Son cavalier c3 est attaqué aussi : dans une course, on ne recule pas sans y être obligé.
> Ne2 | Il range son cavalier.
? Ne8/Nh5 | Sauve maintenant le tien. | En arrière, vers c7 ou g7. | Ensuite ...a5-a4 et ...Db8. Tes pions arrivent sur son roi avant les siens sur le tien.
q Dans une course de roques opposés, qu'est-ce qui compte le plus ? | Un coup qui attaque vaut deux coups lents. Et n'avance aucun pion devant ton propre roi : chaque avance lui offrirait une ligne.
+ Les coups avec menace, et ne pas toucher aux pions de son roi
- Capturer tous les pions qui passent | Un pion de moins n'a pas d'importance quand un roi va tomber.
- Échanger les dames au plus vite | C'est possible, mais tu renonces alors à ton attaque, qui est la bonne.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 | Rappel : tous les ...b5 ne se valent pas.
? e5/e6/Ng4 | Le coup de ce cours. | Chasse le cavalier d4. | ...e5 d'abord, ...b5 ensuite.
! b5 | Cd5 ! e6 Cxf6+ Dxf6 c4 : ton aile dame est ouverte avant que tu sois développé.

# najdorf-bg5 | Contre 6.Fg5 | La ligne la plus violente.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 | Il cloue et prépare f4.
? e6/Nbd7 | Évite les pions doublés. | Un petit pion au centre. | La dame pourra reprendre en f6.
> f4 | Il menace e5.
? Be7/Qb6/Nbd7/Qc7/h6 | Brise le clouage. | Le fou f8 se place devant. | La ligne classique. ...Db6 est le célèbre pion empoisonné.
> Qf3 | Il prépare le grand roque.
? Qc7 | Contrôle e5 et la colonne c. | La dame. | e5 ne passe plus facilement.
> O-O-O | Il roque.
? Nbd7 | Renforce f6 et e5. | Le cavalier dame. | Puis ...b5 et ...Fb7. Ne roque pas trop tôt !

# najdorf-poisoned | Le pion empoisonné | 6.Fg5 e6 7.f4 Db6 : manger b2 et survivre.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 | Fischer adorait ce moment.
? Qb6/Be7/Nbd7/Qc7 | Attaque d4 et b2 d'un coup. | La dame sort vers l'aile dame. | Deux cibles. Il doit choisir entre défendre et attaquer.
* g:b6b2 g:b6d4
> Qd2 | Il laisse b2 : c'est l'appât.
? Qxb2/Nc6/h6 | Tu peux goûter. | La dame prend. | Le pion est mangeable, à condition de connaître la sortie. ...Cc6 est le choix du sage.
> Rb1 | Il ferme la porte derrière elle.
? Qa3 | La seule case d'où elle respire. | Au bord, trois cases plus haut que son départ. | De a3, elle cloue presque le cavalier c3 et peut rentrer par a5 ou c5.
> f5 | Il ouvre le centre avant que tu roques.
? Nc6/Be7 | Échange des attaquants. | Le dernier cavalier. | Chaque pièce échangée éteint son attaque, et ton pion de plus restera.
q Qui devrait jouer cette variante ? | Un pion contre un gros retard de développement : elle est bonne, mais une seule erreur suffit. Apprends d'abord la ligne avec ...Fe7.
+ Celui qui accepte d'apprendre des coups par cœur
- Tout le monde, un pion est un pion | Beaucoup de parties se perdent en vingt coups faute de connaître la suite.
- Personne, elle est réfutée | Au plus haut niveau, elle tient toujours très bien.

# najdorf-be2 | Contre 6.Fe2 | Le jeu calme, préféré de Karpov.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 | Pas d'attaque : il veut roquer et jouer sur d5.
? e5/e6 | Prends le centre. | Deux cases en avant. | Le coup de Najdorf par excellence.
> Nb3 | Il recule.
? Be7/Be6 | Développe. | Le fou f8. | Roque bientôt.
> O-O O-O | Position de base.
> Be3 | Il vise b6.
? Be6/Nc6/Qc7 | Surveille d5. | Le fou. | Ensuite ...Cbd7, ...Tc8, ...Cb6 : tout regarde d5 et c4.

# najdorf-bc4 | Contre 6.Fc4 | L'attaque Fischer-Sozine.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 | Le fou vise f7 et e6.
* r:c4f7
? e6 | Ferme la diagonale. | Un petit pion. | Le fou mord dans le granit.
> Bb3 | Il se met à l'abri de ...d5 et ...b5.
? b5/Nbd7/Be7/Nc6 | Prends de l'espace. | Le pion b avance de deux cases. | ...b4 attaquera le cavalier, donc e4.
> O-O | Il roque.
? Be7/Bb7 | Développe. | Un fou, en pensant au roque. | Attention aux sacrifices en e6 : ne traîne pas.
q Quel danger guette dans cette ligne ? | Avec un cavalier d4 et un fou b3, e6 est la cible. Roque vite et compte les attaquants.
+ Un sacrifice en e6
- Un mat en h2
- La perte du pion a6

# najdorf-f4 | Contre 6.f4, 6.f3 et 6.g3 | Trois coups de pion, une réponse : ...e5.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4 | Il veut e5 et une attaque rapide avec De1-h4.
? e5/Qc7/Nbd7 | Empêche e5... en le jouant toi-même. | Deux cases. | Le cavalier d4 doit bouger, et f4 est attaqué.
> Nf3 | Le recul normal, avec un œil sur e5.
? Qc7/Nbd7 | Garde e5 et la colonne c. | La dame. | Il ne pourra pas jouer Fc4 : ta dame surveille c4.
> a4 | Il freine ...b5.
? Be7/Nbd7/h6 | Prépare le roque. | Le fou f8. | Ensuite ...Cbd7, ...O-O, ...b6 et ...Fb7 : toute la pression sur e4, qui n'a plus de pion f pour le garder.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f3 | Il prépare l'attaque anglaise dans un autre ordre.
? e5/e6 | Rien ne change. | Chasse le cavalier. | Tu retrouveras presque toujours la ligne avec Fe3.
> Nb3 | Il recule.
? Be6/Be7/h5 | Surveille d5. | Le fou c8. | S'il oublie de jouer Fe3, ...d5 vient tout de suite et libère toutes tes pièces.
> Be3 | On y est.
? Be7/h5/Nbd7 | Développe. | Le dernier fou. | Tu connais la suite : ...O-O, ...Cbd7, ...b5.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 g3 | Le fianchetto : son fou g2 visera d5.
? e5/g6/Bd7 | Prends l'espace. | Le coup de la maison. | Avec son fou en g2, il n'attaque plus ton roi. La partie devient positionnelle.
> Nb3 | Il recule.
? Be7/h6/Qc7 | Développe. | Le fou f8. | Puis ...O-O, ...Cbd7, ...b5 et ...Fb7. Surveille d5 : c'est la seule case dont il rêve.
> Bg5 | Il attaque le gardien de d5.
? Nbd7/Be6/O-O | Soutiens f6. | Le cavalier dame. | S'il prend en f6, ce cavalier reprend et d5 reste gardé. Voilà pourquoi il va en d7, pas en c6.

# najdorf-autrement | S'il joue autre chose : il n'ouvre pas le centre | 3.Fc4, 3.Cc3, 3.c3, 3.Fb5+ et 3.d3.
@ e4 c5 Nf3 d6 Bc4 | Le plus fréquent à ton niveau : il joue la sicilienne comme une italienne.
? Nf6/Nc6/g6 | Attaque e4. | Le cavalier roi. | Son fou c4 mordra bientôt sur ton pion e6 : il est mal placé contre la sicilienne.
> d3 | Il défend.
? Nc6/e6/a6 | Développe. | Le cavalier dame. | ...e6 va éteindre son fou, puis ...a6 et ...b5 le chasser.
> a3 | Il donne une cachette à son fou.
? g6/e6/Bg4 | Choisis ton dispositif. | Le petit pion devant g7, ou celui du centre. | Avec ...Fg7, ...O-O et ...Tb8, ...b5 : l'aile dame est à toi, comme dans la fermée.
@ e4 c5 Nf3 d6 Nc3 | Il se développe sans d4.
? Nf6/a6/e5 | Garde toutes tes options. | Le cavalier roi. | S'il joue d4 maintenant, tu retrouves ta Najdorf. Sinon, tu as déjà égalisé.
> d4 | Il se décide.
? cxd4 | Échange. | Le pion c contre le pion d. | Voilà ta structure préférée : deux pions centraux contre un.
> Nxd4 | Il reprend.
? a6 | Ta Najdorf. | Le petit pion. | Par un autre chemin, la même position. C'est souvent ainsi qu'on y arrive.
@ e4 c5 Nf3 d6 c3 | Une Alapin déguisée : il veut d4 et un centre complet.
? Nf6 | Attaque e4, qui n'a plus la case c3 pour se défendre. | Le cavalier roi. | S'il défend, tu joues ...Cc6 et ...Fg4 contre d4.
! Nc6 | d4 ! et il a tout ce qu'il voulait.
! e5 | d4 ! exd4 cxd4 : ton pion d6 est faible et son centre magnifique.
> e5 | Il chasse.
? dxe5/Nd5 | Prends. | Le pion d6. | Il reprend avec le cavalier, et n'a plus de centre du tout.
> Nxe5 | Il reprend.
? Nbd7/e6 | Attaque ce cavalier isolé. | L'autre cavalier. | L'échange te développe. Puis ...e6, ...Fe7, ...O-O : égalité tranquille.
@ e4 c5 Nf3 d6 Bb5+ | L'échec de Moscou : il échange pour jouer c4 ou d4 sans théorie.
? Bd7/Nd7/Nc6 | Interpose ton fou. | Le fou c8. | Un échange qui te sort une pièce de plus, sans créer la moindre faiblesse.
> Bxd7+ | Il échange.
? Qxd7/Nxd7 | Reprends. | La dame, pour garder c6 au cavalier. | ...Cc6, ...Cf6, ...g6 et ...Fg7 : tu vises d4 avec tout le monde.
> O-O | Il roque.
? Nc6/Nf6/e6 | Développe. | Vers d4. | Si c3 et d4, tu échanges et tu frappes par ...d5 : son centre devient une cible.
@ e4 c5 Nf3 d6 d3 | Il veut une est-indienne à l'envers : g3, Fg2, O-O.
? Nf6/Nc6/e5/g6 | Développe tranquillement. | Un cavalier. | Il a renoncé à d4 : la case devient la tienne.
> Be2 | Il se développe modestement.
? Nc6/e5/g6 | Contrôle d4. | L'autre cavalier. | ...g6, ...Fg7, ...O-O, puis ...Tb8 et ...b5. Un plan simple et sans danger.

# najdorf-autrement-2 | S'il joue autre chose : dans la sicilienne ouverte | 4.Dxd4, 5.Fd3, 5.f3, 6.Fd3, et ses petits écarts plus loin.
@ e4 c5 Nf3 d6 d4 cxd4 Qxd4 | Il reprend avec la dame. Ce n'est pas une faute : Cc6 sera cloué.
? Nc6/Nf6/a6 | Attaque-la quand même. | Le cavalier dame. | Il répondra Fb5 et échangera. Tu auras la paire de fous.
> Bb5 | Il cloue.
? Bd7/a6/e6 | Décloue. | Le fou se place derrière. | Il doit prendre ou bouger sa dame.
> Bxc6 | Il prend.
? Bxc6/bxc6 | Reprends. | Le fou, sur sa grande diagonale. | Deux fous contre deux cavaliers. ...Cf6, ...e6, ...Fe7 : e4 sera ta cible.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Bd3 | Il défend e4 avec le fou au lieu du cavalier.
? Nc6/g6/a6 | Attaque d4. | Le cavalier dame. | Le fou d3 ne protège plus d4 : la dame blanche est coupée de lui !
> Nxc6 | Il échange.
? bxc6 | Reprends vers le centre. | Le pion b. | Ton centre grossit : ...g6, ...Fg7, puis ...d5. Il t'a offert un pion central et la colonne b.
> O-O | Il roque.
? g6/Rb8/Qc7/e5 | Développe ton fou en g7. | Le petit pion. | Sur la grande diagonale, avec ta tour en b8 : b2 aura bien du souci.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 | Il soutient e4 avant Cc3 : il garde c4 en réserve pour l'étau de Maroczy.
? e5 | Réagis tout de suite. | Chasse le cavalier avant c4. | S'il recule, ...d5 est presque immédiat.
> Nb3 | Le recul habituel.
? Be7/Be6/d5 | Prépare ...d5. | Le fou f8, ou l'autre. | Roque, ...Fe6, ...a5-a4 : le cavalier b3 sera un souffre-douleur.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bd3 | Un coup naturel, fréquent, sans venin.
? Nc6/g6/e5/e6 | Attaque le cavalier d4, coupé de sa dame. | L'autre cavalier. | Il devra échanger ou perdre un temps.
> Nxc6 | Il échange.
? bxc6 | Reprends. | Le pion b. | Avec ...g6, ...Fg7, ...O-O et ...Tb8, ta partie se joue toute seule.
> O-O | Il roque.
? g6/e5/Qc7 | Prépare la grande diagonale. | Tu sais. | Ensuite ...d5 au bon moment : quatre pions centraux contre deux.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O | Il oublie de mettre son fou à l'abri.
? b5/Be7/Qc7 | Gagne un temps. | Le pion b chasse le fou. | Il doit reculer. Tu as ce que tu voulais sans préparation. Reste prudent : Fxe6 est son rêve.
> Bb3 | Il recule.
? Be7/Bb7 | Prépare ton roque. | Le fou f8. | ...O-O, ...Fb7 et ...b4 contre e4. Pas de coup superflu avant le roque.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 Bd3 | Il ne joue pas f4 : l'attaque n'existe plus.
? Be7/Nbd7/b5 | Brise le clouage. | Le fou f8. | Tu menaces déjà une petite combinaison...
> O-O | Il ne l'a pas vue.
? Nxe4/O-O | Trouve-la. | Le cavalier « cloué » n'est pas cloué. | ...Cxe4 ! S'il prend en e7, ...Cxc3 attaque sa dame. Un pion net.
* happy g:f6e4 g:e7g5
`,
);

const dragon = opening(
  {
    id: "dragon",
    title: "Sicilienne Dragon",
    description: "Le fou g7 crache le feu : attaque yougoslave, ligne classique, Dragon accéléré et étau de Maroczy.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6",
  },
  `
# dragon-idea | Le fou de la grande diagonale | ...g6 et ...Fg7.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 | Le Dragon tire son nom de la forme des pions noirs, comme la constellation.
? g6/a6/Nc6 | Prépare le dragon. | Un petit pion devant g7. | Le fou va prendre feu.
> Be2 | La ligne calme.
? Bg7 | Installe-le. | La grande diagonale. | Il vise d4, c3 et b2.
* g:g7b2
> O-O O-O Be3 | Il défend d4.
? Nc6 | Presse d4. | Le cavalier dame. | Position harmonieuse.
> Nb3 | Il évite les échanges.
? Be6/a6/b6/a5 | Développe et vise c4. | Le fou c8. | ...Ca5 et ...Cc4 suivront. L'aile dame est ton terrain.

# dragon-yugoslav | Survivre à l'attaque yougoslave | La course la plus célèbre des échecs.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 | Il veut Dd2, O-O-O, h4 et mat.
* worried
? O-O/Nc6 | Roque quand même. | Le petit roque. | Oui, dans la tempête. Ton attaque sera aussi rapide.
! Ng4 | f3 est justement là pour l'interdire.
> Qd2 | Il prépare Fh6.
? Nc6 | Développe. | Le cavalier dame. | Chaque temps compte.
> Bc4 | Il empêche ...d5.
? Bd7/Nxd4 | Libère la colonne c. | Le fou c8 se range. | La tour arrive en c8.
> O-O-O | Le grand roque.
? Rc8/Ne5/Rb8/Qa5 | Mets la tour face à son roi. | La colonne c est à toi. | Puis ...Ce5 et ...Cc4.
q Quel sacrifice est la signature du Dragon ? | ...Txc3 ! casse les pions du roque blanc et ouvre la diagonale du fou g7. Souvent bon, même sans calcul complet.
+ La tour en c3
- La dame en h2
- Le fou en h3

# dragon-d5 | Contre 9.O-O-O : la rupture ...d5 | S'il ne joue pas Fc4, frappe au centre.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O | Quatre fois sur cinq, il roque avant de jouer Fc4. Rien n'empêche plus ton coup de rêve.
? d5 | Trouve-le. | Attaque une aile ? Réponds au centre. | ...d5 ! Le pion d6 avance d'une case de plus, et toute ta position s'ouvre.
! Bd7 | Tu laisses passer l'occasion : g4 et h4 arrivent, et ...d5 ne viendra plus.
> exd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Le fou g7 voit maintenant jusqu'en b2. Et si Cxc6 bxc6 Cxd5 cxd5 Dxd5, tu joues ...Dc7 avec une attaque terrible.
> Nxc6 | Il échange.
? bxc6 | Reprends. | Le pion b. | La colonne b s'ouvre droit sur son roi : ...Tb8 et ...Da5.
* g:g7b2 g:a8b8
q Pourquoi un pion vaut-il si peu ici ? | Son roi est en c1, ta colonne b et ta diagonale sont ouvertes. Chaque pion qu'il prend t'ouvre une ligne de plus.
+ Parce que les lignes s'ouvrent toutes vers son roi
- Parce que tu vas le reprendre au coup suivant | Pas toujours, et ce n'est pas nécessaire.
- Parce que les dames vont s'échanger | Justement non : garde les dames, son roi est exposé.

# dragon-yugo-plan | Le Dragon : ta contre-attaque | ...Ce5, ...h5, ...Cc4 et la tour en c3.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 | Tout le monde est en place. Le bourreau blanc : Fh6, h4, h5.
? Ne5/Nxd4 | Vise c4. | Le cavalier dame saute au centre. | ...Cc4 forcera l'échange de son fou b3, et ouvrira la colonne c pour ta tour.
> h4 | Il court.
? h5 | Bloque ! | Ton pion h avance de deux cases. | La défense Soltis : son attaque met deux coups de plus, et dans une course, deux coups valent une dame.
* r:h4h5
! Nc4 | Trop tôt : Fxc4 Txc4 h5 ! et il arrive le premier.
> Kb1 | Il se met à l'abri.
? Nc4 | Maintenant. | La case que tu préparais. | Il doit échanger, sinon tu prends son fou e3, son meilleur attaquant.
> Bxc4 | Il échange.
? Rxc4 | Reprends avec la tour. | Elle entre dans le jeu. | ...Dc7 ou ...Da5, ...Tfc8, puis ...Txc3 : la qualité pour un roi nu. Voilà le Dragon.
* g:c4c3
q Il joue Cd5 et propose l'échange. À quoi dois-tu penser d'abord ? | Le fou g7 garde ton roi et attaque b2. S'il disparaît contre son fou e3 par Fh6, la partie bascule.
+ Garder ton fou g7 à tout prix
- Garder ton pion a7 | Il peut tomber sans que cela change grand-chose.
- Garder ta tour c4 contre un cavalier | Tu es prêt à la sacrifier en c3, au contraire.

# accelerated | Le Dragon accéléré | 2...Cc6 et 4...g6 : gagner un temps pour ...d5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 | On garde le pion d7 : il pourra avancer de deux cases en une fois.
? g6/Nf6 | Prépare le fou tout de suite. | Le petit pion. | Contre l'attaque yougoslave, ...d5 viendra d'un seul coup.
> Nc3 | Il se développe.
? Bg7 | Installe-le. | La grande diagonale. | d4 est attaqué.
> Be3 | Il défend.
? Nf6 | Développe. | Le cavalier roi. | Bien.
> Bc4 | Il empêche ...d5.
? O-O/Qa5 | Roque. | Petit roque. | Si Fb3, alors ...d5 devient possible dans beaucoup de lignes.
> Bb3 | Prudent.
? d6/a5/d5 | Choisis ton plan. | Solide, ou audacieux. | ...d6 rejoint le Dragon. ...a5 et ...d5 sont plus originaux.

# maroczy | L'étau de Maroczy | 5.c4 : respirer malgré tout.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 | Deux pions, c4 et e4, bloquent ...d5. C'est l'étau de Maroczy.
* r:c4 r:e4 g:d5
? Bg7/Nf6 | Presse d4 quand même. | Le fou. | Le cavalier d4 est ta cible.
> Be3 | Il défend.
? Nf6 | Développe. | Le cavalier roi. | Il vise e4.
> Nc3 | Il défend.
? O-O/Ng4 | Roque, ou échange. | À l'abri d'abord. | Dans un camp étroit, on échange des pièces.
> Be2 | Il roquera.
? d6/b6 | Libère ton fou c8. | Un petit pion. | Puis ...Fd7, ...Cxd4, ...Fc6. L'étau serre, mais ne casse pas.
q Que faire quand on manque d'espace ? | Moins de pièces, plus de place pour chacune. C'est vrai dans toutes les ouvertures.
+ Échanger des pièces
- Avancer les pions du roque
- Attendre sans rien faire

# maroczy-plan | L'étau : comment respirer | Échanger en d4, ...Fd7-c6, ...a5 et la case c5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O | Il a l'espace, tu as une position sans faiblesse. La patience est une arme.
? Nxd4/Nd7/Bd7 | Échange une pièce. | Le cavalier dame. | Camp étroit, une pièce de moins : tout le monde respire.
> Bxd4 | Il reprend.
? Bd7/a5/a6 | Prépare ...Fc6. | Le fou, par la petite porte. | De c6, il visera e4 : la seule cible de l'étau.
> Qd3 | Il protège e4.
? a5/Bc6/a6 | Fixe l'aile dame. | Le pion a avance de deux cases. | b4 devient difficile, et ton cavalier aura c5 pour toujours, par ...Cd7.
* g:f6d7 g:d7c5
> b3 | Il prépare a3 et b4.
? Bc6 | Vise e4. | Le fou. | Ensuite ...Cd7 : tu proposes l'échange des fous noirs, puis ...Cc5. Il aura l'espace, toi toutes les bonnes cases.
q Quelles sont les deux poussées qui cassent l'étau ? | ...b5 après ...a6 et ...Tb8, ou ...f5 quand tes pièces sont échangées. Sans elles, attends et échange.
+ ...b5 et ...f5
- ...e5 et ...h5 | ...e5 donnerait la case d5 à son cavalier.
- ...g5 et ...h6 | Cela affaiblit ton roi sans toucher à c4 ou e4.

# dragon-autrement | S'il joue autre chose : avant la bataille | 3.Fc4, 3.Fb5, 3.c3, 3.Cc3, et 4.Dxd4.
@ e4 c5 Nf3 Nc6 Bc4 | Près d'un joueur sur cinq. Il vise f7 comme dans l'italienne.
? Nf6/e6/d6 | Attaque e4. | Le cavalier roi. | Ton fou ira en g7 comme d'habitude, et le sien va s'ennuyer.
> d3 | Il soutient.
? d6/e6/d5/g6 | Construis ton Dragon. | Un petit pion. | ...g6, ...Fg7, ...O-O, puis ...Tb8 et ...b5 : le fou c4 sera chassé.
> a3 | Il prépare Fa2.
? g6/Bg4/e6 | Installe ton fou roi. | Le petit pion du dragon. | Sans d4, la grande diagonale t'appartient encore plus : b2 et d4 sont tes cases.
@ e4 c5 Nf3 Nc6 Bb5 | La Rossolimo : il veut doubler tes pions c.
? g6/e6 | Ignore la menace. | Le dragon, encore. | S'il prend, tu auras la paire de fous et le contrôle de d4.
> Bxc6 | Une fois sur deux, il prend.
? bxc6/dxc6 | Reprends. | Vers le centre, ou vers la sortie du fou c8. | bxc6 garde un gros centre pour ...d5. dxc6 ouvre ton fou et ta dame. Les deux se jouent.
> O-O | Il roque.
? Bg7 | Installe ton fou. | La grande diagonale. | ...Cf6, ...O-O, puis ...d6 et ...e5. Tes fous attendront l'ouverture du jeu.
@ e4 c5 Nf3 Nc6 c3 | Il prépare d4.
? Nf6/d5/e6 | Attaque e4. | Son cavalier n'a plus la case c3. | Le remède universel contre c3.
> e5 | Il avance.
? Nd5 | Au centre. | La case libre. | Aucun pion ne le chassera vite : c4 affaiblirait d4.
! Ng4 | d4 et h3 : ton cavalier est perdu au bord.
> d4 | Son centre est là.
? cxd4 | Prends. | Le pion c. | Puis ...d6 : tu attaques la pointe e5, et le centre blanc se vide.
@ e4 c5 Nf3 d6 Nc3 | Il se développe sans ouvrir.
? Nf6/g6/e5/a6 | Reste souple. | Le cavalier roi. | S'il joue d4, on retrouve ton Dragon.
> d4 | Il se ravise.
? cxd4 | Échange. | Le pion c. | Tout rentre dans l'ordre.
> Nxd4 | Il reprend.
? g6 | Ton Dragon. | Le petit pion. | Le chemin importe peu, c'est la position qui compte.
@ e4 c5 Nf3 d6 d4 cxd4 Qxd4 | Sa dame est belle au centre, et elle gêne ton futur fou g7.
? Nc6/Nf6/a6 | Chasse-la. | Le cavalier dame. | Même s'il cloue par Fb5, il devra donner son fou.
> Bb5 | Il cloue.
? Bd7/e6/a6 | Décloue. | Le fou c8. | Après l'échange en c6, joue ...Cf6, ...g6 et ...Fg7 : sa dame devra encore bouger.

# dragon-autrement-2 | S'il joue autre chose : contre le Dragon | 6.Fc4, 6.Fg5, 6.f4, 6.Fb5+, 6.f3 et 5.Fd3.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Bd3 | Il défend e4 mais coupe sa dame de d4.
? Nc6/g6 | Attaque d4 aussitôt. | Le cavalier dame. | Il doit échanger ou reculer.
> Nxc6 | Il échange.
? bxc6 | Renforce ton centre. | Le pion b. | ...g6, ...Fg7, ...Tb8 : et b2 tremblera longtemps.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bc4 | Il vise f7. Attention à e5 et aux sacrifices en f7.
? Bg7 | Continue ton développement. | La case g7. | Le roque arrive, et f7 sera gardé deux fois.
> O-O | Il roque court : pas d'attaque yougoslave !
? O-O/Nc6 | Roque. | Petit roque. | Tu es dans une version douce. ...Cc6, puis la petite combinaison ...Cxe4 et ...d5.
> f4 | Il attaque sans regarder derrière lui.
* happy y:d4 y:g1
? Qb6 | Punis f4. | La diagonale de son roi est ouverte. | Le cavalier d4 est cloué sur la diagonale g1 : ...Cg4 ou ...Cc6 arrive, et il tombe.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bg5 | Il veut prendre en f6 ou jouer Dd2 et Fh6.
? Bg7 | Développe. | Comme toujours. | S'il prend en f6, ton fou reprend et devient un géant.
> Qd2 | Vers h6.
? h6/Nc6/O-O | Demande au fou. | Un petit pion. | Tant que tu n'as pas roqué, ...h6 ne coûte rien. Ensuite ...Cc6 et le roque.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 | L'attaque Löwenfisch : e5 est son idée, et elle est méchante.
* r:e4e5 worried
? Nc6/a6/Nbd7 | Contrôle e5. | Un cavalier, avant ton fou. | Une fois e5 surveillé, tu joues ...Fg7 en paix.
! Bg7 | e5 ! dxe5 fxe5 : ton cavalier n'a plus que de mauvaises cases, et Fb5+ arrive.
> Nb3 | Il évite l'échange.
? Bg7/Bg4/a5/a6 | Maintenant, oui. | La grande diagonale. | ...O-O, ...a5-a4 contre ce cavalier, et ...Fg4.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bb5+ | Un échec de passage.
? Bd7/Nbd7 | Bloque et propose l'échange. | Le fou c8. | L'échange de ces fous ne te gêne pas : ton trésor, c'est l'autre.
> O-O | Il laisse faire.
? Bxb5/Bg7/Nc6 | Échange. | Prends. | Il doit reprendre avec un cavalier, qui se retrouve loin du centre. Puis ...Fg7 et ...O-O.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 Qd2 | Il a oublié f3 ! La case g4 est libre.
? Ng4 | Attaque son fou e3. | Le cavalier saute. | Son fou de cases noires est l'âme de son attaque. S'il recule, il a perdu deux temps.
* g:f6g4 g:g4e3
> Bg5 | Il le sauve.
? h6/Qb6/Nc6 | Chasse-le encore. | Un petit pion. | ...Cc6 et ...O-O suivront avec tous les temps gagnés.

# accelere-autrement | S'il joue autre chose : contre l'accéléré | 5.Cxc6, 5.Fc4, 7.f3 et 7.Fe2 : le coup ...d5 d'un trait.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nxc6 | Un joueur sur quatre échange tout de suite.
? bxc6 | Reprends vers le centre. | Le pion b. | Les pions c6, d7, e7 : ...d5 sera soutenu, et la colonne b t'attend.
! dxc6 | Dxd8+ Rxd8 : ton roi perd le roque pour rien.
> Qd4 | Il attaque ta tour h8 !
* r:d4h8
? Nf6 | Bloque en développant. | Le cavalier roi. | ...Fg7 viendra gagner un temps sur cette dame.
> e5 | Il chasse.
? Nd5 | Au centre. | Soutenu par ton pion c6. | S'il joue c4, ...Cb6 et ...Fg7 attaquent c4 et e5. Son avance a créé des cibles.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Bc4 | Il vise f7 avant de se développer.
? Bg7/Qa5+ | Attaque d4. | Ton fou. | Le cavalier d4 est attaqué deux fois, défendu une seule.
> Nxc6 | Il échange.
? bxc6 | Reprends. | Le pion b. | ...d5 menace déjà de chasser le fou c4 avec gain de temps.
> Qf3 | Mat en f7 ?
? Nf6/e6 | Bloque. | Le cavalier. | Sa menace est finie, et ...d5 vient au coup suivant.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 f3 | Il joue comme contre le Dragon normal. Grosse différence : ton pion d est encore en d7 !
? O-O | Roque d'abord. | Petit roque. | Et prépare le coup qui justifie tout l'accéléré.
> Qd2 | Il continue son plan.
? d5 | Le voilà ! | Deux cases d'un seul coup. | Un temps entier de gagné sur le Dragon classique. S'il prend, tes pièces jaillissent.
* happy
> exd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | Son roi est au centre, ta diagonale est ouverte et le fou e3 est attaqué. Tu es mieux.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Be2 | Le jeu calme.
? O-O/d5/d6 | Roque. | Petit roque. | Là aussi, ...d5 est dans l'air.
> O-O | Il roque.
? d5/d6 | Frappe. | Le même coup. | Égalité immédiate. S'il laisse faire, tu n'as plus aucun problème d'ouverture.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 | Une faute que tout le monde fait ici, une fois : laquelle ?
? Nf6 | Joue le bon coup. | Développe. | Le seul coup sans histoire.
! e6 | Cdb5 ! et d6 est un trou énorme : Cd6+ t'enlève le roque.
! a6 | Cd5 ! vise b6 et c7 : tes cases noires n'ont plus de gardien.
`,
);

const sicilianNc6 = opening(
  {
    id: "sicilian-others",
    title: "Sveshnikov, Taïmanov, Kan et classique",
    description: "Les autres grandes siciliennes : le trou en d5 de la Sveshnikov, la souplesse de la Taïmanov et de la Kan.",
    level: "advanced",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5",
  },
  `
# sveshnikov | La Sveshnikov | ...e5 : un trou contre du jeu.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 | L'arme de Magnus Carlsen en championnat du monde.
? e5/d6/e6 | Chasse le cavalier. | Le pion e avance de deux cases. | Tu laisses d5, mais tu prends l'initiative.
> Ndb5 | Il vise d6.
? d6 | Empêche Cd6+. | Un petit pion. | Obligatoire.
> Bg5 | Il attaque le gardien de d5.
? a6 | Chasse le cavalier b5. | Le petit pion au bord. | Il part en a3, loin de tout.
> Na3 | Au bord.
? b5 | Prends encore de l'espace. | Le pion b avance de deux cases. | ...b4 ferait une fourchette sur ses deux cavaliers !
> Nd5 | Il occupe le trou.
? Be7/Qa5+ | Brise le clouage. | Le fou f8. | Tu pourras reprendre en f6 avec ce fou.

# sveshnikov-bxf6 | La Sveshnikov avec 9.Fxf6 | Les pions doublés et la paire de fous.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 | L'autre grande ligne : il abîme tes pions.
? gxf6 | Reprends. | Le pion g, pas la dame. | La dame doit garder les cases, car Cd5 arrive.
! Qxf6 | Cd5 ! attaque ta dame et la case c7 en même temps.
> Nd5 | Le cavalier domine.
? f5/Bg7 | Attaque e4. | Le pion f avance. | Le pion doublé se rend utile : il frappe le centre.
> Bd3 | Il défend e4.
? Be6 | Attaque le cavalier d5. | Le fou c8. | Deux fous, un centre mobile : la compensation est réelle.
q Quel est le marché de la Sveshnikov ? | Une faiblesse permanente contre une activité permanente. Les moteurs disent : égal.
+ La case d5 contre l'activité et les deux fous
- Un pion contre une attaque de mat
- La sécurité du roi contre un cavalier

# sicilienne-sveshnikov-autrement | Sveshnikov : s'il recule ailleurs | 6.Cxc6, 6.Cb3, 6.Cf3, 6.Cf5 : quatre fois ...d5.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nxc6 | Un sur cinq échange. C'est ce que tu préfères.
? bxc6/dxc6 | Reprends vers le centre. | Le pion b. | d5 n'est plus un trou : ton pion c6 le garde, et ...d5 arrive.
> Bg5 | Il cloue pour freiner ...d5.
? Rb8/h6/Bb4 | Attaque b2. | La tour sur la colonne ouverte. | Son fou est parti de c1 : b2 n'a plus de gardien.
> Rb1 | Il défend passivement.
? h6/Bc5/Bb4 | Demande au fou. | Un petit pion. | S'il prend, ta dame reprend et domine. Tu as la paire de fous et le centre.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nb3 | Il oublie d6 et d5.
? Bb4 | Cloue le gardien de e4 et de d5. | Le fou f8. | Il ne peut plus empêcher ...d5.
> Bd3 | Il défend e4.
? d5/d6/Bxc3+ | Le grand coup. | Deux cases. | Dans la sicilienne, réussir ...d5 sans dommage veut dire que l'ouverture est gagnée pour toi.
* happy
> exd5 | Il prend.
? Nxd5 | Reprends. | Le cavalier. | c3 est attaqué deux fois, tes fous sont libres. Tu es déjà mieux.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf3 | Le recul le plus naïf.
? Bb4/h6 | Même réponse. | Cloue. | e4 est attaqué. Et ...d5 suit toujours.
> Bd3 | Il défend.
? d5/Bxc3+/O-O | Frappe. | Deux cases. | S'il prend, ta dame ou ton cavalier reprend au centre, et ...Fg4 cloue encore.
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf5 | Il saute vers d6 et g7.
? d5 | Sacrifie un pion pour l'ouvrir. | Deux cases, avant qu'il ne joue Fg5. | Ton fou c8 attaque f5 et le centre explose. ...d6 serait trop lent.
* g:c8f5 g:d5e4
@ e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 | Et la vraie ligne ? Rappelle-toi l'ordre exact.
? d6 | D'abord ce coup. | Ferme la case d6. | Ensuite seulement ...a6.
! a6 | Cd6+ ! Fxd6 Dxd6 : il a la paire de fous et tes cases noires.
> Bg5 | Il cloue.
? a6 | Maintenant. | Chasse le cavalier. | Il devra aller en a3, au bord.
! Be7 | Fxf6 gxf6 Cd5 : ton roque est cassé et d5 à lui.

# taimanov | La Taïmanov | ...e6, ...Cc6, ...Dc7 : souple.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 | Garde tes options. Ton fou f8 pourra aller en b4, c5 ou e7.
? Nc6/a6/Nf6 | Développe. | Le cavalier dame. | La Taïmanov.
> Nc3 | Il fait de même.
? Qc7/a6 | Contrôle e5. | La dame sur la colonne c. | Souple et actif.
> Be3 | L'attaque anglaise.
? a6 | Interdis Cb5. | Le petit pion. | Et ...b5 viendra.
> Qd2 | Il prépare O-O-O.
? Nf6 | Attaque e4. | Le cavalier roi. | ...Fb4 va clouer le défenseur.
> O-O-O | Il roque.
? Bb4/Be7 | Cloue. | Le fou f8. | e4 est sous pression : il devra jouer f3.

# kan | La Kan | 4...a6 : attendre avant de choisir.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 | Encore plus souple que la Taïmanov.
? a6/Nc6 | Garde ton cavalier dame en réserve. | Le petit pion. | La Kan : le cavalier ira en c6 ou d7, selon lui.
> Bd3 | Il soutient e4.
? Bc5/Nf6/g6 | Attaque son cavalier. | Le fou f8. | Il devra le reculer.
> Nb3 | Il chasse ton fou.
? Be7/Ba7 | Recule. | Ou garde la grande diagonale. | Fe7 est solide, Fa7 est actif.
> O-O d6 c4 Nf6 | On appelle ça un « hérisson » : petits pions, grandes épines.
q Quel coup libère le hérisson ? | Les noirs attendent, bien rangés, puis ouvrent le jeu par ...b5 ou ...d5 quand les blancs s'endorment.
+ ...b5 ou ...d5 au bon moment
- ...h5 immédiatement
- ...f5 dès que possible

# kan-autrement | La Kan : les autres cinquièmes coups | 5.Cc3, 5.c4, 5.Fe3, 5.Fe2 et 5.Fc4.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 | Le plus joué, une fois sur deux.
? b5/Qc7/Nc6 | Prends de l'espace. | Le pion b avance de deux cases. | Voilà l'autre raison de ...a6 : ...Fb7 et ...b4 vont attaquer e4.
> a3 | Il empêche ...b4.
? Bb7/Qc7/Be7 | Vise e4. | La grande diagonale. | Ton fou c8 est déjà heureux au sixième coup.
> Bd3 | Il défend.
? Qc7/d6/Nc6 | Contrôle e5. | La dame. | ...Cf6, ...Cc6, ...Fe7 : souple. Attends qu'il se découvre, puis ...d5 ou ...b4.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 | L'étau : il empêche ...b5 et ...d5.
? Nf6/Qc7/Nc6 | Attaque e4. | Le cavalier roi. | Il doit bloquer son cavalier dame devant son pion c... déjà avancé. ...Fb4 menacera.
> Nc3 | Il défend.
? Qc7/Bb4 | Vise c4. | La dame. | Tu montes un hérisson : ...b6, ...Fb7, ...d6, ...Cbd7. Et tu guettes ...b5 et ...d5.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bc4 | Il met son fou face à ton mur.
? b5/Nf6/Qc7 | Chasse-le. | Le pion b. | Un temps gratuit, comme toujours contre ce fou.
> Bb3 | Il recule.
? Bb7 | Attaque e4. | La grande diagonale. | S'il ne fait rien, tu gagnes un pion. Son fou b3 regarde un pion e6 bien gardé.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Be3 | Il se développe sans défendre e4.
? Nf6/Qc7/Nc6 | Attaque e4. | Le cavalier roi. | Il doit choisir entre Cc3, qui permet ...Fb4 et ...b5, et Fd3 plus passif.
> Bd3 | Il défend.
? Nc6/e5/Qc7 | Attaque d4. | L'autre cavalier. | Sa dame est coupée de d4. S'il échange, tu as un gros centre et la colonne b.

# sicilian-four-knights | Les quatre cavaliers | Un raccourci simple pour bien débuter.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 | Attaque e4 tout de suite.
> Nc3 | Il défend.
? Nc6/d6/Bb4 | Développe le quatrième cavalier. | Le cavalier dame. | Tout le monde est là.
> Ndb5 | Il vise d6.
? Bb4/d6 | Contre-attaque. | Le fou cloue l'autre cavalier. | Plus de complexes : tu joues activement.
> a3 | Il demande.
? Bxc3+ | Échange. | Prends le cavalier. | Le cavalier b5 devra reprendre.
> Nxc3 | Il reprend.
? d5 | Libère-toi. | Le grand coup de pion au centre. | ...d5 ! Le rêve de toutes les siciliennes : égalité.

# four-knights-autrement | Quatre cavaliers : les réponses normales | 6.Cxc6, 6.Fe3, 6.Fe2, 6.f3, 5.Fd3 et 5.e5.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Nxc6 | Il échange, puis veut e5.
? bxc6/dxc6 | Reprends vers le centre. | Le pion b. | S'il joue e5, ton cavalier va en d5, soutenu par deux pions.
> Bg5 | Il hésite.
? h6/Qc7/d5 | Interroge-le. | Un petit pion. | S'il recule, ...d5 te donne tout le centre. S'il prend, ta dame domine les cases noires.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be3 | Un coup normal, qui oublie e4.
? Bb4 | Cloue le gardien de e4. | Le fou f8. | ...Cxe4 menace pour de bon.
> f3 | Il soutient.
? d5/Qa5/O-O | Le coup de la maison. | Deux cases. | Son fou e3, son roi au centre, sa diagonale e1-h4 : tout est en prise ou presque. Tu es mieux.
* happy
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 | Tranquille.
? Bb4/Qc7/d5 | Active-toi. | Cloue. | Il devra jouer Cxc6 et accepter des pions malades, ou perdre e4.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 f3 | Il soutient e4 trop tôt.
? d5/Bb4/Be7 | Punis-le. | Frappe au centre. | Ses cases noires e3 et g1 sont ouvertes, son roi est au centre : c'est le bon moment.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 e5 | Un coup spontané. Cherche la double attaque !
* surprised
? Qa5+ | Échec... et quoi d'autre ? | La dame sur la cinquième rangée. | Roi et pion e5 en même temps : e5 tombe.
* g:a5e1 g:a5e5 happy
! Nd5 | c4 ! te chasse, et il garde sa pointe e5. Tu as raté un pion gratuit.
> Nc3 | Il pare l'échec.
? Qxe5+ | Prends. | La dame. | Encore avec échec. Un pion entier dès le sixième coup.
@ e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Bd3 | Il défend e4 avec le fou.
? Nc6 | Attaque d4. | L'autre cavalier. | Sa dame ne voit plus d4.
> Nxc6 | Il échange.
? bxc6/dxc6 | Reprends. | Vers le centre. | ...d5, ...Fe7, ...O-O : tu as deux pions centraux et la colonne b.

# sicilienne-autrement | S'il joue autre chose : il ne joue pas d4 | Après 2...Cc6 ou 2...e6 : Fc4, Fb5, c3 et Cc3.
@ e4 c5 Nf3 e6 Bc4 | Il vise un pion déjà défendu.
? d5/Nf6/a6 | Chasse-le au centre. | Deux cases. | Gain de temps, gain d'espace : voilà pourquoi Fc4 est mauvais contre ...e6.
> exd5 | Il prend.
? exd5 | Reprends, le fou est encore attaqué. | Le pion e6. | Tes deux fous sont ouverts.
> Bb5+ | Il s'échappe avec échec.
? Nc6/Bd7/Nd7 | Développe en parant. | Le cavalier dame. | ...Cf6, ...Fd6, ...O-O : tu joues avec le centre et le trait. Rêve de noir.
@ e4 c5 Nf3 e6 c3 | L'Alapin : il veut d4.
? d5/Nf6/Nc6 | Empêche son centre. | Le pion d. | Cc3 n'existe pas : ta dame pourrait même reprendre en d5 sans être chassée.
> exd5 | Il prend.
? exd5/Qxd5 | Reprends. | Le pion, ou la dame. | Avec le pion : tu auras peut-être un pion isolé, et beaucoup d'activité.
> d4 | Il fixe.
? Nc6/Bd6/Nf6/cxd4 | Développe. | Un cavalier. | ...Fd6, ...Cge7, ...O-O : tes pièces ont toutes de bonnes cases.
@ e4 c5 Nf3 Nc6 Bb5 | La Rossolimo, contre ton cavalier.
? g6/e6 | Réponds sans t'inquiéter. | Prépare ton fou f8. | Doubler tes pions te donnerait la colonne b et la paire de fous. Ce n'est pas une menace.
> Bxc6 | Il prend.
? bxc6/dxc6 | Reprends. | L'un ou l'autre pion. | bxc6 pour le centre, dxc6 pour le développement.
> O-O | Il roque.
? Bg7 | Termine ton fianchetto. | La case g7. | ...Cf6 ou ...Ch6, ...O-O, ...d6 et ...e5.
@ e4 c5 Nf3 Nc6 Bc4 | L'italienne contre la sicilienne.
? Nf6/e6/d6 | Attaque e4. | Le cavalier roi. | Il défendra par d3 ou Cc3 ; dans tous les cas, ...e6 et ...d5 viennent avec un temps.
> d3 | Il défend.
? e6/d6/d5 | Prépare ...d5. | Un petit pion. | Le fou devra bouger une troisième fois.
@ e4 c5 Nf3 Nc6 Nc3 | Il retarde d4.
? g6/e5/Nf6 | Mets ton fou en face de d4. | Un petit pion. | S'il joue d4, tu es dans un Dragon accéléré ; sinon, dans une fermée très agréable.
> d4 | Il se décide.
? cxd4 | Échange. | Le pion c. | Sa structure ouverte habituelle.
> Nxd4 | Il reprend.
? Bg7/Nf6 | Vise d4. | Le fou. | ...Cf6 et ...O-O. Souviens-toi que ...d5 est possible en un seul coup.
q Quel est le grand rêve de toutes les siciliennes de ce cours ? | Quand ...d5 passe sans dommage, tes pièces se libèrent toutes ensemble. Vérifie-le à chaque coup.
+ Réussir la poussée ...d5
- Échanger les dames | Agréable parfois, mais ce n'est pas le plan de l'ouverture.
- Gagner le pion a2 | Il peut attendre.
`,
);

const antiSicilians = opening(
  {
    id: "black-vs-antisicilians",
    title: "Sicilienne : répondre aux anti-siciliennes",
    description: "Alapin, Smith-Morra, Grand Prix, fermée, Rossolimo, Moscou : ce que les blancs jouent quand ils évitent le combat.",
    level: "intermediate",
    side: "black",
    group: "black-e4",
    moves: "e4 c5 c3 Nf6",
  },
  `
# b-alapin | Face à l'Alapin | 2.c3 Cf6 : attaquer e4.
> e4 c5 c3 | Il prépare d4. Son cavalier n'a plus la case c3.
? Nf6/d5 | Profites-en. | Attaque e4 : Cc3 est impossible. | Les deux meilleurs coups sont ...Cf6 et ...d5.
> e5 | Il avance.
? Nd5 | Va au centre. | La seule bonne case. | Et aucun pion ne le chasse facilement.
> d4 | Il prend le centre.
? cxd4 | Échange. | Ton pion c. | Le centre se fixe.
> Nf3 | Il ne reprend pas tout de suite.
? Nc6/e6/d6 | Développe. | Le cavalier dame. | Puis ...d6 attaque la pointe e5.
> cxd4 | Il reprend.
? d6 | Attaque e5. | Un petit pion. | Son centre doit se justifier. Tu as une bonne position.

# b-alapin-plan | L'Alapin : la suite | ...Cb6, ...dxe5, ...Fd7 : échanger son centre.
@ e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 | Il reprend tout de suite, trois fois sur quatre.
? d6/Nc6/e6 | Attaque la pointe. | Un petit pion. | Le centre blanc a deux pions, tu vas t'en prendre au plus avancé.
> Nf3 | Il soutient e5.
? Nc6/dxe5/e6 | Ajoute un attaquant. | Le cavalier dame. | e5 et d4 sont sous pression ensemble.
> Bc4 | Il attaque ton cavalier d5.
? Nb6/e6/dxe5 | Rends la pareille. | Le cavalier attaque le fou. | Un temps pour un temps, et e5 est toujours visé.
> Bb5 | Il cloue.
? dxe5 | Simplifie. | Prends la pointe. | Il ne lui restera qu'un pion d4 isolé.
> Nxe5 | Il reprend.
? Bd7 | Décloue en proposant l'échange. | Le fou. | Tout s'échange, sauf son pion faible en d4. Ensuite ...e6, ...Fe7, ...O-O.
q Que faire contre le pion isolé qui reste ? | Mets une pièce en d5, échange les pièces légères, puis double tes tours sur la colonne d. La finale est pour toi.
+ Bloquer en d5, échanger, puis l'attaquer
- L'échanger contre un des tiens tout de suite | Tu ferais disparaître sa seule faiblesse.
- L'ignorer et attaquer le roi | Tu n'as pas assez de pièces en face de son roi.

# b-morra | Face au Smith-Morra | Accepter, avec le bon ordre.
> e4 c5 d4 cxd4 c3 | Il offre un pion. Prends-le sans trembler.
? dxc3/Nf6/d5 | Accepte. | Ton pion d4 capture. | Et garde la tête froide.
> Nxc3 | Il a du développement.
? Nc6/d6/e6 | Développe. | Le cavalier dame. | Bien.
> Nf3 | Encore une pièce.
? d6/e6 | Contrôle e5. | Un petit pion. | Le coup e5 est sa grande idée : on l'empêche.
> Bc4 | Il vise f7.
? e6/a6 | Ferme la diagonale AVANT ...Cf6. | Le deuxième petit pion. | Le bon ordre. C'est toute la leçon.
! Nf6 | e5 ! frappe tout de suite. Si ...dxe5, Dxd8+ et Cb5 font très mal.
> O-O Nf6 Qe2 Be7 Rd1 | Tu as un pion de plus et pas de faiblesse.
? e5/Bd7/Qc7 | Pare e5. | Occupe la case toi-même. | Ensuite ...O-O et ...Fe6. Le pion compte.

# b-morra-suite | Smith-Morra : prendre sans avoir peur | 4.Fc4, 4.Cf3 sans c3, et 3.Dxd4.
@ e4 c5 d4 cxd4 c3 dxc3 Bc4 | Il offre un deuxième pion, façon gambit danois.
? cxb2/e6/Nc6 | Prends-le, celui-là aussi. | Le pion c3 avance en mangeant. | C'est sain à une condition : ...e6 juste après.
> Bxb2 | Ses fous sont beaux.
? e6 | Éteins le premier. | Le petit pion. | Le fou c4 mord dans e6. Il a deux pions de moins et une seule diagonale.
> Nf3 | Il se développe.
? Nf6/a6/Nc6 | Développe. | Un cavalier. | ...a6, ...b5, ...Fb7 : ton aile dame avance avec des temps. Roque dès que tu peux.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 | Souviens-toi du piège.
? e6/a6 | Le petit pion salvateur. | Ferme la diagonale. | Toujours avant les autres coups.
! Bg4 | Fxf7+ ! Rxf7 Cg5+ et Dxg4 : l'autre visage du mat de Légal.
@ e4 c5 d4 cxd4 Nf3 | Il ne reprend pas : gambit à retardement.
? e5/d6/a6/Nc6 | Garde le pion pour rire... ou pour de bon. | Le pion e soutient d4. | S'il prend en e5, ...Da5+ gagne ce cavalier !
> Bc4 | Il vise f7.
? Nf6/Qc7/Nc6 | Développe. | Le cavalier roi. | Un pion de plus et un beau centre. S'il joue Cg5, ...d5 ! comme dans l'italienne.
@ e4 c5 d4 cxd4 Qxd4 | Une fois sur deux, à ton niveau, il reprend avec la dame.
? Nc6/Nf6/e6 | Attaque-la. | Le cavalier dame. | Le principe le plus simple des échecs : une dame sortie tôt fait gagner des temps.
> Qd1 | Elle rentre.
? Nf6/g6/e6 | Développe avec menace. | L'autre cavalier. | Deux pièces contre zéro : tu as les blancs, en fait.

# b-grandprix | Face au Grand Prix | Ne pas roquer trop tôt.
> e4 c5 Nc3 | Il prépare f4.
? Nc6/d6/e6/a6 | Développe. | Le cavalier dame. | On prépare ...g6.
> f4 | L'attaque commence.
? g6/e6 | Mets ton fou sur la grande diagonale. | Un petit pion. | Le meilleur défenseur de ton roi.
> Nf3 | Il se développe.
? Bg7 | Installe le fou. | La case g7. | Il tient d4 et e5.
> Bc4 | Il vise f7.
? e6 | Ferme la diagonale. | Un petit pion. | Le fou c4 est muet, et ...d5 menace.
> f5 | Le sacrifice !
? Nge7/exf5/gxf5 | Reste calme. | Développe un cavalier vers f5. | ...Cge7 ! Ton roi attend, ton centre tient.

# b-closed | Face à la fermée | Avancer à l'aile dame.
@ e4 c5 Nc3 Nc6 g3 | Il joue lentement. Toi aussi.
? g6 | Copie son fou. | Un petit pion. | Ton fou sera meilleur que le sien : il vise d4 et b2.
> Bg2 | Le voilà.
? Bg7 | Pareil. | La case g7. | La grande diagonale est à toi.
> d3 d6 | Le centre se fige.
> f4 | Il prépare f5.
? e6/Nf6/e5 | Freine f5. | Un petit pion. | Puis ...Cge7 : f5 sera bien gardé.
> Nf3 Nge7 O-O O-O | Chacun son aile.
q Quel est ton plan ? | L'aile dame t'appartient : ...Tb8, ...b5, ...b4 chassent le cavalier et ouvrent des lignes.
+ ...Tb8, ...b5 et ...b4
- ...f5 et ...g5 à l'aile roi
- Échanger les dames

# b-closed-plan | La fermée : ton attaque à l'aile dame | ...Tb8, ...b5-b4, ...Cd4 et l'arrêt de f5.
@ e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O Be3 | Il prépare d4 ou f5. Tu as le temps, à condition de l'utiliser.
? Nd4/Rb8/b6 | Bloque d4. | Le cavalier dame, au centre. | Son fou e3 et son pion d ne bougent plus. S'il prend, tu reprends avec le pion et tu ouvres la colonne c.
* g:c6d4
> Qd2 | Il pense à Fh6.
? Rb8/b6/a5 | Prépare ...b5. | La tour derrière le pion. | ...b5-b4 chasse le cavalier c3, puis ...a5-a4 ouvre b2 à ton fou g7.
q Il joue g4 et f5. Que fais-tu ? | Avec ...e6 et ...Ce7, f5 est contrôlé trois fois. S'il pousse quand même, prends deux fois : ses lignes ouvertes sont aussi les tiennes.
+ Prendre en f5, puis continuer à l'aile dame
- Pousser ...h5 et ...g5 pour contre-attaquer | On ne touche pas aux pions de son roi quand l'adversaire l'attaque.
- Reculer le cavalier e7 en g8 | Il garde f5 : c'est ton meilleur défenseur.
@ e4 c5 Nc3 Nc6 Bc4 | Un mélange fréquent : la fermée avec le fou en c4.
? a6/Nf6/e6 | Prépare ...b5. | Un petit pion. | Le fou devra reculer, et tu auras l'espace.
! e5 | d3, Cge2-g3 et f4 : d5 est un trou que son fou adore.
> Nf3 | Il se développe.
? b5/e6 | Chasse-le. | Le pion b. | Puis ...e6, ...Fb7, ...Cf6 et ...d5.
@ e4 c5 Nc3 Nc6 Bb5 | Il veut doubler tes pions.
? Nd4/g6/d6 | Saute. | Le cavalier attaque ce fou. | Il ne pourra plus prendre en c6. S'il joue Fc4, ...e6 et ...a6 le chassent encore.
> Nf3 | Il attaque ton cavalier.
? a6/e6/Nxb5 | Chasse le fou. | Un petit pion. | Fc4 b5 : tu gagnes un nouveau temps.
@ e4 c5 Nc3 Nc6 d3 | Sans fianchetto, il est passif.
? e6/Nf6/d6 | Prépare ...d5. | Un petit pion. | ...d5 te donnera tout le centre d'un coup.
> Nf3 | Il se développe.
? d5/Nf6 | Prends-le. | Deux cases. | S'il échange, tu reprends avec le pion : tu as l'espace, et ...d4 en réserve.

# b-rossolimo | Face à la Rossolimo | 3.Fb5 g6.
@ e4 c5 Nf3 Nc6 Bb5 | Il veut abîmer tes pions.
? g6/e6/d6 | Prépare ton fou. | Un petit pion. | La réponse la plus solide.
> Bxc6 | Il échange.
? dxc6/bxc6 | Reprends. | Vers l'extérieur : ton fou c8 est libre. | Tu as les deux fous et la colonne d.
> d3 | Il ferme.
? Bg7 | Développe. | La grande diagonale. | Bien.
> h3 | Il retire g4 à ton fou.
? Nf6/e5/b6 | Développe. | Le cavalier roi. | Puis ...Cd7-f8-e6 : il vise la case d4.
> Nc3 Nd7 Be3 e5 | Un centre solide, et de l'avenir pour tes fous.

# b-moscow | Face à la variante de Moscou | 3.Fb5+ Fd7.
@ e4 c5 Nf3 d6 Bb5+ | Un échec gênant ? Pas vraiment.
? Bd7/Nd7/Nc6 | Pare simplement. | Le fou c8 s'interpose. | L'échange t'aide à te développer.
> Bxd7+ | Il échange.
? Qxd7/Nxd7 | Reprends. | La dame, pour laisser c6 au cavalier. | Harmonieux.
> c4 | Il veut l'étau sur d5.
? Nf6/e5/Nc6 | Attaque e4. | Le cavalier roi. | Il doit défendre.
> Nc3 | Il défend.
? g6/Nc6/e5 | Prépare ton fou. | Un petit pion. | Ton fou de cases noires sera le roi de l'échiquier.
> O-O | Il roque.

# b-autrement | S'il joue autre chose : les coups d'instinct | 2.Fc4, 2.f4, 2.b4, 2.b3 et 2.Dh5.
@ e4 c5 Bc4 | Le premier réflexe de beaucoup : viser f7.
? Nf6/Nc6/e6 | Attaque e4, ou ferme la diagonale. | Le cavalier roi. | f7 est loin d'être en danger, et ...d5 arrivera avec un temps.
> d3 | Il défend.
? e6/d5/Nc6 | Prépare ...d5. | Un petit pion. | Le fou devra reculer deux fois. Tu as déjà l'égalité, et mieux.
! e5 | Cf3, Cc3 : tu lui donnes la case d5 et la diagonale de son fou. Exactement ce qu'il voulait.
@ e4 c5 f4 | Le Grand Prix tout de suite, sans Cc3.
? Nc6/e6/g6/d5 | Prépare ...d5. | Un cavalier, ou le pion e. | Son cavalier n'est pas en c3 : ...d5 viendra facilement.
> Nf3 | Il se développe.
? e6/d6/a6 | Prépare la rupture. | Un petit pion. | ...d5 et ...Ch6-f5 : f4 deviendra une faiblesse.
> c3 | Il veut d4.
? d5 | Empêche tout. | Deux cases. | S'il avance e5, son fou c1 est mort. ...d4, ...Ch6-f5 : tu joues une belle française avec l'espace.
@ e4 c5 b4 | Le gambit de l'aile.
? cxb4/d5/e5 | Accepte. | Prends. | Puis frappe tout de suite au centre : c'est là qu'il voulait gagner du temps.
> a3 | Il veut ouvrir la colonne a.
? d5/e5/e6 | Le centre ! | Deux cases, au milieu. | Ne prends pas a3 : son cavalier ou son fou reprendrait en se développant.
> axb4 | Il reprend.
? dxe4 | Prends e4. | Le pion d5. | Un pion de plus et le centre pour toi. Son gambit s'est retourné.
@ e4 c5 b3 | Il prépare Fb2 contre ton futur fou g7.
? g6/d6/Nc6 | Mets-le quand même. | Un petit pion. | Diagonale contre diagonale : tout dépend de qui est mieux soutenu.
> Bb2 | Il attaque h8 !
? Nf6 | Bloque. | Le cavalier. | S'il joue e5, ...Cd5 et son fou b2 ne voit plus rien.
@ e4 c5 Qh5 | Il attaque c5 et rêve de f7.
? e6/d6/b6 | Protège les deux d'un coup. | Un petit pion libère le fou. | f7 est gardé, c5 aussi. Sa dame va être chassée.
> Nf3 | Il se développe.
? Nf6/Be7/g6 | Chasse la dame. | Le cavalier roi. | Encore un temps pour toi. Développe-toi : elle aura joué quatre fois avant d'être utile.

# b-autrement-2 | S'il joue autre chose : contre 2...Cc6 et 2...d6 | 3.c3, 3.Cc3, 3.Fc4, et la Moscou sans l'échange.
@ e4 c5 Nf3 Nc6 c3 | Une Alapin avec les cavaliers sortis.
? Nf6/e6/d5 | Le même remède. | Attaque e4. | Cc3 est impossible : il doit avancer ou défendre passivement.
> e5 | Il avance.
? Nd5 | Au centre. | La seule bonne case. | Tu retrouves la leçon sur l'Alapin.
! Ng4 | d4 cxd4 cxd4 : e5 tient, et ton cavalier est perdu au bord après h3.
> d4 | Son centre.
? cxd4/d6 | Échange. | Prends. | Puis ...d6 et ...Cb6 : tu connais le plan.
@ e4 c5 Nf3 d6 c3 | Contre 2...d6 aussi, il existe.
? Nf6 | Encore. | Le cavalier. | Trois Alapin, une seule réponse : voilà une ouverture bon marché.
! Nc6 | d4 ! et son centre est parfait, avant que tu l'aies attaqué.
> e5 | Il chasse.
? dxe5 | Prends. | Le pion d. | Il reprend avec le cavalier, et tu échanges par ...Cbd7.
@ e4 c5 Nf3 Nc6 Nc3 | Il hésite entre tout.
? g6/e5/Nf6 | Le fianchetto, qui marche contre tout. | Un petit pion. | d4, Fc4, Fb5, g3 : ton fou g7 est bien placé dans chaque cas.
> d4 | Il ouvre.
? cxd4 | Prends. | Le pion c. | Un Dragon accéléré, avec ...d5 en un coup dans ta poche.
@ e4 c5 Nf3 d6 Bc4 | Il vise f7.
? Nf6/Nc6/g6 | Attaque e4. | Le cavalier roi. | S'il joue Cg5, ...e6 suffit : ce n'est pas l'italienne.
> d3 | Il soutient.
? Nc6/e6/a6 | Développe. | Le cavalier dame. | ...g6, ...Fg7, ...O-O, puis ...a6 et ...b5 : le fou sera chassé et l'aile dame gagnée.
@ e4 c5 Nf3 d6 Bb5+ Bd7 Nc3 | Il ne prend pas : il laisse son fou en l'air.
? Bxb5/Nf6/g6 | Échange, toi. | Prends. | Son cavalier reprend et devra perdre un temps.
> Nxb5 | Il reprend.
? Nf6/a6/e6 | Attaque e4. | Le cavalier. | Son gardien de e4 est parti : il doit revenir en c3. Un temps de gagné.
@ e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O | La Moscou tranquille, une fois sur deux.
? Nf6/Nc6/e6 | Attaque e4. | Le cavalier. | Il défendra par Te1 ou De2.
> Re1 | Il défend.
? Nc6/e6/g6 | Développe. | L'autre cavalier. | S'il joue c3 et d4, échange et frappe ...d5 : tu auras une française avec le fou c8 déjà échangé.
`,
);

export const BLACK_E4 = { e5, caroKann, scandinavian, pirc, alekhine, petroff, philidor, najdorf, dragon, sicilianNc6, antiSicilians };
