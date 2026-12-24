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
> e5 | Il avance.
? c5 | Attaque la base. | Tu connais : le pied de la chaîne. | Toujours d4.
> a3 | Il demande au fou de choisir.
? Bxc3+ | Prends. | Échange le fou contre le cavalier. | Ses pions c sont doublés pour toute la partie. En échange, il a la paire de fous.
> bxc3 | Il reprend.
? Ne7/Qc7 | Développe le cavalier. | Pas en f6 : la case est prise. | Il ira en f5. Attention à Dg4, qui vise g7.
q Que vise Dg4 pour les blancs ? | Sans ton fou de cases noires, g7 est faible. Tu réponds par ...Dc7 ou ...O-O selon ton courage.
+ Le pion g7
- Le pion a6
- La tour a8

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

# caro-advance | La variante d'avance | 3.e5 Ff5 : le bon fou d'abord.
@ e4 c6 d4 d5 e5 | Le centre est fermé.
? Bf5/c5 | Sors ton fou avant ...e6. | Il a une belle diagonale. | Voilà tout l'intérêt de ...c6.
! e6 | Tu enfermes ton fou : c'est une française, avec un temps de moins.
> Nf3 | Le système Short, calme.
? e6 | Maintenant, oui. | Un petit pion solide. | Le fou est dehors, on peut fermer la porte.
> Be2 | Il prépare le roque.
? c5/Nd7/Ne7 | Attaque la base d4. | Le pion c avance encore. | Comme dans la française : la base de la chaîne.
> Be3 | Il soutient d4.
? Nd7/cxd4/Qb6/Nc6 | Développe avec pression. | Un cavalier. | Position saine, avec un bon fou. Que demander de plus ?

# caro-advance-h4 | L'avance avec 4.h4 | L'attaque agressive contre ton fou.
@ e4 c6 d4 d5 e5 Bf5 h4 | Il veut enfermer ton fou par g4 et h5.
* r:g2g4 r:h4h5 worried
? h5 | Bloque ce plan. | Ton pion h avance aussi. | g4 ne marche plus.
! e6 | g4 ! et ton fou n'a plus de bonne case : après ...Fe4 f3 Fg6 h5, il est perdu.
> Bg5 | Il gêne ton développement.
? Qb6/f6 | Contre-attaque. | La dame vise b2 et d4. | Son fou a quitté l'aile dame : b2 est faible.
> Bd3 Bxd3 Qxd3 | Les fous s'échangent.
? Qa6/e6 | Propose l'échange des dames. | Ta dame se place en face de la sienne. | Sans dames, son avance h4 n'est plus qu'une faiblesse. S'il refuse, tu contrôles les cases blanches.

# caro-exchange | La variante d'échange | 3.exd5 cxd5 : la structure de Carlsbad.
@ e4 c6 d4 d5 exd5 | L'échange. Très fréquent à tous les niveaux.
? cxd5 | Reprends vers le centre. | Le pion c6. | Tu as une majorité au centre et une colonne c à demi ouverte.
> Bd3 | Le fou empêche ...Ff5.
? Nc6 | Attaque d4. | Le cavalier dame. | Développement et pression.
> c3 | Il soutient d4.
? Nf6/Qc7 | Développe. | Le cavalier roi. | Simple.
> Bf4 | Il occupe la belle diagonale avant toi.
? Bg4 | Sors ton fou. | Il gêne le cavalier et la dame. | Le voilà dehors, avant ...e6.
> Qb3 | Il vise b7.
? Qd7/Na5/Qc8 | Défends b7. | La dame, tout près. | Et maintenant ...e6, ...Fd6 et roque. Ton plan : ...b5-b4, l'attaque de minorité.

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
? Nd7/Nf6 | Contrôle e5. | Un cavalier. | Le grand classique. Ensuite ...Cgf6, ...e6 et le roque de ton choix.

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
? Nc6/e5/f5 | Attaque encore d4. | Le cavalier dame. | Puis ...e5 ou ...Ff5. Ton jeu est clair.

# alekhine-chase | La chasse au cavalier | 3.c4 Cb6 4.c5 : trop de pions.
@ e4 Nf6 e5 Nd5 c4 | Il chasse encore.
? Nb6 | Recule. | Vers l'aile dame. | c4 devient une cible à son tour.
> c5 | Et encore !
? Nd5 | Reviens au centre. | Le centre t'appartient. | Il n'a joué que des pions. Ils sont partout, donc nulle part.
> Bc4 | Il attaque.
? e6/c6 | Soutiens ton cavalier. | Un petit pion. | Puis ...d6 et ...b6 : ses pions avancés vont tomber un à un.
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

# najdorf-bg5 | Contre 6.Fg5 | La ligne la plus violente.
@ e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 | Il cloue et prépare f4.
? e6/Nbd7 | Évite les pions doublés. | Un petit pion au centre. | La dame pourra reprendre en f6.
> f4 | Il menace e5.
? Be7/Qb6/Nbd7/Qc7/h6 | Brise le clouage. | Le fou f8 se place devant. | La ligne classique. ...Db6 est le célèbre pion empoisonné.
> Qf3 | Il prépare le grand roque.
? Qc7 | Contrôle e5 et la colonne c. | La dame. | e5 ne passe plus facilement.
> O-O-O | Il roque.
? Nbd7 | Renforce f6 et e5. | Le cavalier dame. | Puis ...b5 et ...Fb7. Ne roque pas trop tôt !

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
`,
);

export const BLACK_E4 = { e5, caroKann, scandinavian, pirc, alekhine, petroff, philidor, najdorf, dragon, sicilianNc6, antiSicilians };
