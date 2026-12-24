/** Complete weapons against the Sicilian, one per course. Format: see build.ts. */
import { opening } from "./build";

export const grandPrix = opening(
  {
    id: "grand-prix",
    title: "L'attaque Grand Prix",
    description: "1.e4 c5 2.Cc3 et f4. Un seul plan contre toutes les siciliennes : Cf3, le fou, le roque, puis De1-h4 et f5.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 Nc3 Nc6 f4",
  },
  `
# grandprix-idea | L'idée : tout vers le roi | f4, Cf3, le fou, O-O, De1-h4 et f5.
> e4 c5 | Il refuse le jeu ouvert. Toi, tu refuses sa théorie : un plan, toujours le même, tout droit vers son roi.
? Nc3 | Garde e4 et retiens ...d5. | Le cavalier dame. | L'ordre compte : f4 tout de suite permettrait ...d5 dans de bonnes conditions.
> Nc6 | Il se développe.
? f4 | Prends l'espace à l'aile roi. | Le pion f, deux cases. | L'attaque Grand Prix, née dans les tournois du week-end anglais.
> d6 Nf3 g6 Bc4 Bg7 O-O Nf6 d3 O-O | La mise en place complète. Regarde où vont tes pièces : tout regarde f7, g7 et h7.
? Qe1/a4/h3/Be3 | Lance la manœuvre typique. | La dame, une case de côté. | De1-h4, f5, Fh6, Cg5 : quatre coups à retenir, dans n'importe quel ordre utile.
* g:e1h4 g:f4f5 g:c1h6
q Quel est le coup clé de l'attaque quand les noirs ont ...g6 et ...Fg7 ? | f5 ouvre la colonne f et la diagonale du fou c1. Même au prix d'un pion, l'attaque y gagne souvent.
+ La poussée f5
- La poussée a4
- L'échange des dames

# grandprix-bc4 | Le fou en c4 : la version attaquante | Contre ...g6, avant ou après ...e6.
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 | Son fou regarde c3 et b2. Le tien a deux cases : c4 pour l'attaque, b5 pour la structure.
? Bc4/Bb5/d3/g3 | Vise f7. | Le fou f1, sur la grande diagonale. | Il oblige presque ...e6, et ce coup affaiblit d6 et f6.
> d6 | Il laisse la diagonale ouverte : parfait pour toi.
? O-O | Roque d'abord. | Petit roque. | La tour f1 est déjà derrière ton pion f : elle attend f5.
> Nf6 | Son cavalier gêne ta dame, mais il bloque aussi son fou.
? d3 | Soutiens e4 et libère le fou c1. | Un petit pion. | Le fou c1 vise h6. Tout est prêt.
> O-O | Il roque où tu l'attends.
? Qe1/a4/h3/a3 | En route vers h4. | La dame, une case. | Elle quitte aussi la première diagonale : plus rien ne traîne.
> Nd4 | La bonne défense : il attaque f3 et c2.
? Nxd4 | Échange. | Prends-le. | Le garder te coûterait c2 ou tes pions.
> cxd4 | Il reprend et attaque ton cavalier.
? Nd5/Ne2 | Saute au centre. | Le cavalier dame. | S'il prend, ton fou domine d5. Tu continues par f5 et Dh4 : partie équilibrée, mais c'est toi qui attaques.

# grandprix-bb5 | Le fou en b5 : la version moderne | Prendre en c6 et jouer contre les pions doublés.
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 | Si tu préfères une attaque avec des fondations, voici la version sérieuse.
? Bb5/Bc4 | Vise le cavalier. | Le fou, en b5. | L'idée : Fxc6, puis d3 et un avantage de structure pour toujours.
> e6 | Il laisse faire.
? Bxc6 | Prends. | Le fou. | Ses pions doublés en c n'avanceront plus sans créer une faiblesse.
> bxc6 | Il reprend.
? e5/d3/O-O | Fixe ses faiblesses. | Le pion e avance. | d6 devient un trou : ton cavalier en rêve, par e4.
* g:c3e4 g:e4d6
> d5 | Il gagne de la place.
? d3/exd6/O-O | Tiens tout en place. | Un petit pion. | Ses deux fous n'ont pas de lignes. Plan : O-O, Ca4, b3 et la pression sur c5.
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 | La meilleure réponse : il évite les pions doublés.
? O-O/a4/Bd3 | Roque sans répondre. | Petit roque. | S'il prend b5, ton cavalier reprend et vise d6. Tu as deux pièces de plus dehors.
> a6 | Il chasse le fou.
? Bd3/Be2 | Recule d'une façon étonnante. | Devant ton pion d. | Il garde e4 et attend f5. Après Cxd4 et Ce2, il retrouvera de l'air.
q Quand choisir Fb5 plutôt que Fc4 ? | Fb5 joue pour la structure. Fc4 joue pour le roi, mais ...e6 et ...d5 peuvent lui faire perdre du temps.
+ Quand tu veux abîmer ses pions
- Quand tu veux mater en f7
- Quand il a déjà joué ...a6

# grandprix-e6 | Contre ...e6 et ...d5 | La meilleure défense : il ferme la porte au fou c4.
@ e4 c5 Nc3 Nc6 f4 e6 | Le plan des connaisseurs : ...d5, et plus de diagonale pour ton fou.
? Nf3 | Développe d'abord. | Le cavalier roi. | On verra où va le fou selon ce qu'il fait.
> d5 | Voilà. Fc4 n'existe plus.
? Bb5/d3/g3 | Cloue le cavalier c6. | Le fou, b5. | Fb5 est l'arme contre ...d5 : la pression se déplace sur c6 et e5.
> Nge7 | Il garde c6 et évite les pions doublés.
? exd5/Qe2 | Ouvre la colonne e. | Prends. | Son roi est encore au centre et deux de ses pièces se gênent.
> exd5 | Il reprend.
? Qe2 | Profite de la colonne ouverte. | La dame, devant ton roi. | Son cavalier e7 est cloué, son fou f8 est enfermé.
> g6 | Il cherche une sortie.
? Bxc6+/O-O | Échange au bon moment. | Prends en c6. | Puis Ce5 : un cavalier inexpugnable au centre. Voilà ton plan de milieu de partie.
@ e4 c5 Nc3 Nc6 f4 e6 Nf3 d5 Bb5 d4 | S'il avance plutôt que de développer.
? Bxc6+ | Prends avant de bouger ton cavalier. | Le fou, échec. | D'abord abîmer, ensuite sauver.
> bxc6 | Il reprend.
? Na4/Ne2 | Vise c5. | Le cavalier, au bord. | Ses pions c5 et c6 sont fixés : b3, d3 et Fa3 iront les chercher un par un.

# grandprix-d6 | Contre ...d6 et ...Cf6 | Pas de fianchetto ? Alors pas de fou en c4.
@ e4 c5 Nc3 d6 f4 Nc6 Nf3 Nf6 | Sans ...g6, l'attaque sur h7 est plus lente. Change de recette.
? Bb5/d4/e5 | Cloue c6 et prépare e5. | Le fou, b5. | La menace est e5 : son cavalier f6 n'aura pas de belle case.
> Bd7 | Il décloue.
? d3/O-O/Bxc6/e5 | Consolide, garde e5 en réserve. | Un petit pion. | Position souple : O-O, De1, puis e5 ou f5 selon où il roque.
> e6 | Il construit.
? O-O | Range ton roi. | Petit roque. | Tu échangeras en c6 quand il t'y obligera, et tu joueras sur les cases noires du centre.
@ e4 c5 Nc3 d6 f4 Nc6 Nf3 Bg4 | Il cloue ton cavalier. Un joueur sur cinq.
? Bb5/h3/Bc4 | Cloue le sien. | Le fou en b5. | Clouage contre clouage. h3 suivra au bon moment.
> Bd7 | Il revient : un temps perdu.
? O-O/d4/d3 | Continue. | Petit roque. | Tu as roqué, il n'a rien sorti à l'aile roi. d4 ouvrira encore plus de lignes.

# grandprix-autrement | S'il joue autre chose : ...e5, ...a6, ...Cf6 | Au deuxième ou au troisième coup.
@ e4 c5 Nc3 Nc6 f4 e5 | Il bloque ton pion f. Mais e5 n'est pas si solide.
? fxe5 | Prends. | Le pion f. | Tu ouvres la colonne f avant même d'avoir roqué.
> d6 | Le mieux : s'il reprend du cavalier, d4 le chasse.
? Nf3 | Développe et garde e5 un instant. | Le cavalier roi. | Pas la peine de prendre d6 : tu lui ouvrirais ses lignes.
> dxe5 | Il récupère son pion.
? Bb5/Bc4 | Cloue le défenseur de e5. | Le fou. | Son pion e5 est isolé, la colonne f est à toi. Plan : O-O, d3, Fg5 et Cd5.
@ e4 c5 Nc3 a6 | Il prépare ...b5. Il n'attaque rien, alors ne change rien.
? f4/Nf3/a4/Nge2/g3 | Déroule ton plan. | Le pion f. | Contre ...b5, ta réponse sera d4 ou d3, jamais la panique.
> b5 | Il avance à l'aile dame.
? d4/Nf3/d3 | Punis au centre. | Le pion d, deux cases. | Il a joué trois coups de pions. Ouvre tant qu'il n'a aucune pièce dehors.
> cxd4 | Il prend.
? Qxd4 | Ta dame est très bien là. | Elle reprend. | Aucun cavalier en c6 pour la chasser. Suite : Cf3, Fd3, O-O.
@ e4 c5 Nc3 Nf6 | Il sort trop tôt ce cavalier.
? e5/Nf3 | Chasse-le ! | Le pion e avance. | Ici f4 serait trop lent : prends ce qu'il donne.
> Ng8 | Il rentre chez lui.
? d4/Nf3/f4 | Prends tout le centre. | Le pion d. | Trois coups d'avance pour toi. La dame reprendra en d4 et ira en f4 ou g4.

# grandprix-autrement-2 | S'il frappe par ...d5 tout de suite | Contre 2.f4 comme contre 2.Cc3.
@ e4 c5 Nc3 d5 | Il frappe alors que tu contrôles deux fois d5.
? exd5/Bb5+/Nxd5 | Prends. | Le pion e4. | Un pion de plus. Il espère ...Cf6 et ...Cxd5.
> Nf6 | Il veut le récupérer.
? Bb5+ | Gêne-le avec un échec. | Le fou. | Chaque réponse retarde ...Cxd5.
> Nbd7 | Il bloque.
? d4/Nf3 | Ouvre avant qu'il ne se remette. | Le pion d, deux cases. | Ton avance est énorme. Ensuite Cf3 et O-O.
@ e4 c5 Nc3 e6 f4 d5 Nf3 dxe4 | Il ouvre le jeu : ton cavalier arrive au centre.
? Nxe4 | Reprends. | Le cavalier dame. | Il vise d6 et f6, et ton fou retrouve ses diagonales.
> Nc6 | Il se développe.
? Bb5/b3/c3 | Prends la bonne diagonale. | Le fou, b5. | Plan : O-O, De2, b3 et Fb2. Ton fou b2 prendra d'assaut g7.
@ e4 c5 Nc3 e6 f4 d5 Nf3 d4 | Il avance pour chasser ton cavalier.
? Ne2/Bb5+/Nb1 | Recule vers l'aile roi. | Juste devant ton roi. | Il ira en g3 ou f2. La position est fermée : d3, g3, Fg2 et f5 plus tard.
q Pourquoi l'ordre 2.Cc3 puis 3.f4 est-il plus précis que 2.f4 ? | Après 2.f4, ...d5 ! est immédiatement bon, car exd5 Cf6 donne un jeu facile aux noirs. Avec Cc3, d5 est surveillé.
+ Il retient ...d5
- Il permet de roquer long
- Il protège le pion f4

# grandprix-traps | Les coups qui font mal | f5 en sacrifice, e5 qui chasse, et la limite de l'attaque.
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 | Il a joué ...e6. Voici le sacrifice le plus célèbre de l'ouverture.
? f5/e5/d3/O-O | Offre le pion f. | Il avance encore. | Tu ouvres la colonne f et la diagonale c4-f7. C'est risqué, mais redoutable en partie rapide.
> Nge7 | Il n'ose pas prendre : la réaction la plus courante.
? fxe6 | Ouvre la colonne. | Prends. | f7 et e6 sont sous le feu.
> dxe6 | S'il reprend du pion f, il ouvre lui-même ta colonne.
? d3/O-O | Continue en développant. | Un petit pion. | O-O, De1-h4, Fh6 : tout le programme, avec la colonne f grande ouverte.
q Que se passe-t-il s'il accepte par 6...gxf5 7.exf5 d5 ? | Avec ...d5, les noirs tiennent et gardent le centre. Le sacrifice f5 est une arme pratique, pas une vérité.
+ Les noirs sont un peu mieux s'ils jouent juste
- C'est mat en trois coups
- Les blancs gagnent une pièce
@ e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 Nf6 | Il oublie que ce cavalier peut être chassé.
? e5/d3 | Chasse-le. | Le pion e avance. | Plus de défenseur pour h7 et g4.
> Ng4 | Il saute en avant, vers f2.
? h3/O-O | Demande-lui où il va. | Un petit pion. | Il devra aller en h6, au bord, où il ne fait plus rien.
`,
);

export const alapin = opening(
  {
    id: "alapin",
    title: "La sicilienne Alapin",
    description: "1.e4 c5 2.c3. Le grand centre par la porte principale : une seule structure à comprendre, contre toutes les siciliennes.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 c3",
  },
  `
# alapin-idea | L'idée : d4 avec un pion de réserve | Deux pions au centre, ou une cible claire.
> e4 c5 | La sicilienne échange un pion c contre ton pion d. Et si tu refusais cet échange ?
? c3 | Prépare d4 avec un soutien. | Un petit pion. | Si ...cxd4, tu reprends du pion et tu gardes deux pions au centre.
* g:c3d4 g:d2d4
> Nc6 | Le coup le plus fréquent chez les amateurs... et il te laisse faire.
? d4 | Prends ton centre. | Le pion d, deux cases. | C'était tout le but. Les noirs doivent réagir.
> cxd4 | Il prend.
? cxd4 | Reprends du pion. | Le pion c3. | Voilà le centre idéal. Et la case c3 est redevenue libre pour ton cavalier.
q Quels sont les deux seuls coups noirs qui profitent vraiment de 2.c3 ? | Le cavalier b1 ne peut plus aller en c3 : ...Cf6 attaque e4, et ...d5 sort la dame sans craindre Cc3.
+ 2...Cf6 et 2...d5
- 2...a6 et 2...b6
- 2...e5 et 2...g6

# alapin-knight | 2...Cf6 3.e5 Cd5 : le cavalier errant | La ligne la plus riche : ne pas reprendre d4 trop vite.
@ e4 c5 c3 Nf6 e5 Nd5 | Le cavalier est bien au centre, tant qu'aucun pion ne l'attaque.
? d4/Nf3 | Prends l'espace. | Le pion d. | Tu ouvres ton fou c1 et ta dame.
> cxd4 | Il échange.
? Nf3 | Développe au lieu de reprendre. | Le cavalier roi. | Une finesse : tu gardes le choix de reprendre du cavalier, et c3 servira de levier.
> Nc6 | Le plus précis.
? Bc4/cxd4 | Attaque le cavalier d5. | Le fou f1. | Un temps gagné, et f7 en ligne de mire.
> Nb6 | Il fuit en attaquant le fou.
? Bb3 | Garde la diagonale. | Une case en arrière. | De b3, il voit toujours f7.
> d5 | La rupture qui égalise presque.
? exd6 | Prends en passant ! | Le pion e5. | Sinon ses pièces respirent et ton pion d4 ne revient pas.
> Qxd6 | Il reprend.
? O-O/Na3 | Roque, d4 peut attendre. | Petit roque. | Ca3-b5 ou Cxd4 suivent. Pièces actives contre dame exposée : ton milieu de partie, c'est la vitesse.

# alapin-knight-e6 | 2...Cf6 et ...e6 : la structure tranquille | Le pion e5 éloigne les défenseurs de son roi.
@ e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 e6 | Il construit derrière. C'est le choix de deux joueurs sur trois.
? cxd4 | Reprends maintenant. | Le pion c3. | Deux pions en d4 et e5 : de l'espace, et l'aile roi pour toi.
> d6 | Il attaque la pointe.
? Bc4/a3/Bd3 | Développe et demande au cavalier. | Le fou, c4. | Il ne partira pas sans te laisser du champ.
> Be7 | Il prépare le roque.
? O-O | Mets-toi à l'abri. | Petit roque. | Ta tour ira en e1, ta dame en e4 par e2.
> dxe5 | Il échange.
? dxe5/Nxe5 | Garde une pointe en e5. | Le pion d. | Ce pion prive son cavalier de f6 : son roi aura peu de défenseurs.
> O-O | Il roque.
? Qe2/Nbd2/Qd3 | Dirige la dame vers l'aile roi. | La dame, une case. | De4, Fd3 et h7 est visé. Voilà pourquoi la case f6 comptait tant.
* g:e2e4 g:e4h7
q Quelle est la formation d'attaque dans cette structure ? | Le pion e5 chasse les défenseurs. La dame en e4 et le fou en d3 forcent ...g6, puis Fh6 s'installe.
+ De4 et Fd3 contre h7
- a4-a5 et b4-b5
- Le roi en g1 et h4 sans pièces

# alapin-d5-main | 2...d5 : le jeu du pion isolé | Sa dame est au centre. Gagne du temps sans la poursuivre.
@ e4 c5 c3 d5 exd5 Qxd5 d4 | Presque la moitié des joueurs prennent ici, et c'est une bonne nouvelle.
> cxd4 | Il échange, et libère la case c3.
? cxd4 | Reprends. | Le pion. | Et maintenant, Cc3 menace d'arriver avec un temps.
> Nc6 | Il attaque d4.
? Nf3 | Défends. | Le cavalier roi. | d4 tient. Cc3 arrive.
> e5 | Le coup critique, rare chez les amateurs : il veut égaliser tout de suite.
? Nc3 | Chasse la dame. | Le cavalier dame, enfin. | La dame doit bouger ou se faire protéger par ...Fb4.
> Bb4 | Il cloue pour la garder au centre.
? Bd2 | Décloue avec menace. | Le fou c1. | Cette fois Cxd5 est vraiment menacé.
> Bxc3 | Il échange.
? Bxc3 | Reprends. | Le fou. | Tu as les deux fous dans une position ouverte : un avantage durable.
> e4 | Il gagne un temps sur ton cavalier.
? Ne5 | Saute au centre. | Le cavalier f3. | S'il prend, dxe5 et tes fous balaient tout l'échiquier. Plan : De2 ou Fc4, O-O, Tfe1.

# alapin-d5-bg4 | 2...d5 et ...Fg4 : la fourchette amusante | Deux joueurs sur trois clouent ton cavalier.
@ e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 | Il attaque d4 en clouant son défenseur. Naturel, mais sa dame est en l'air.
? Nc3/Be2 | Attaque la dame. | Le cavalier dame. | Elle doit bouger, ou prendre un risque.
> Bxf3 | Il compte sur ce coup intermédiaire.
? Nxd5 | Prends sa dame, il prend la tienne. | Le cavalier. | Tout va très vite, mais tu as un coup d'avance.
> Bxd1 | Dames échangées.
? Nc7+ | Échec avant de reprendre. | Le cavalier saute. | Fourchette : le roi et la tour a8.
> Kd8 | Le roi attaque ton cavalier.
? Nxa8 | Prends la tour. | Dans le coin. | Tour contre cavalier. Mais le tien est enfermé en a8 : il faudra jouer vite et activement.
> Bh5 | Il sauve son fou.
? f3/Bf4/d5 | Enferme ce fou à ton tour. | Un petit pion. | Plan : Ff4, d5 et sauver ce que tu peux du coin. Position tendue où les blancs ont le choix.
q Tu préfères rester calme ? | 7.Fe2 décloue simplement : tu gardes Cc3 et l'initiative, sans aventure.
+ 7.Fe2, puis Cc3 et O-O
- 7.h3 en laissant d4 en l'air
- 7.Re2 pour protéger la dame

# alapin-d5-nf6 | 2...d5 et ...Cf6 : garder la tension | Il ne prend pas en d4 : la case c3 reste bouchée.
@ e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 | Le bon choix noir. S'il ne prend pas d4, ton cavalier b1 reste sans emploi.
? Nf3 | Développe. | Le cavalier roi. | Et maintenant dxc5 devient une vraie idée.
> Bg4 | Le plus joué. Il cloue.
? dxc5/Nbd2/Be2/Qa4+ | Prends et ouvre la colonne d. | Le pion d4. | S'il échange les dames, tu gardes un pion avec b4. S'il reprend, tu joues h3 et Fd3 avec du temps.
> Qxc5 | Il reprend : sa dame a déjà joué trois fois.
? h3/Na3/Be3 | Demande au fou. | Un petit pion. | Fe3 ou Ca3 suivront, avec un nouveau temps sur la dame.
@ e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Nc6 | La version la plus solide.
? Be2/Be3/dxc5/Na3 | Prépare le roque. | Le fou f1. | c4 et Cc3 viendront quand il aura choisi.
> cxd4 | Il se décide.
? cxd4 | Reprends. | Le pion. | Cc3 redevient possible.
> e6 | Il se construit.
? Nc3 | Gagne ton temps. | Le cavalier dame. | Un pion isolé en d4, des pièces libres. O-O, Fe3, Tc1, et la case e5.

# alapin-autrement | S'il joue autre chose : ...d6 et ...Cc6 | Il te laisse le centre, avec un rappel utile.
@ e4 c5 c3 d6 | Un joueur sur cinq. Il croit jouer sa sicilienne habituelle.
? d4 | Prends. | Le pion d, deux cases. | C'est ton meilleur scénario.
> cxd4 | Il échange.
? cxd4 | Reprends. | Le pion c. | Un centre parfait.
> Nf6 | Il attaque e4.
? Nc3 | Et la case c3 est libre ! | Le cavalier dame. | Tu as obtenu un grand centre sans rien donner. Suite : Cf3, h3, Fd3, O-O.
> Nc6 | Tentant, mais ce cavalier est mal placé.
? d5/Nf3 | Chasse-le. | Le pion d avance. | Il recule, et tes pièces ont la moitié de l'échiquier.
@ e4 c5 c3 Nc6 d4 cxd4 cxd4 e6 | L'idée noire la plus courante après l'échange.
? d5/Nf3/Nc3 | Profite de c6 tout de suite. | Le pion d. | S'il prend, exd5 et le cavalier doit encore partir.
@ e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 | Mieux : il conteste enfin.
? exd5/Nc3 | Prends. | Le pion e. | Tu retrouves la ligne 2...d5, avec sa dame bientôt chassée.
> Qxd5 | Il reprend.
? Nf3 | Garde d4. | Le cavalier roi. | Cc3 arrive avec gain de temps : tu connais la suite par cœur.

# alapin-autrement-2 | S'il joue autre chose : ...e6, ...e5, ...g6 | Une française déguisée, un trou en d5, un fianchetto.
@ e4 c5 c3 e6 | Il prépare ...d5. Tu as le choix entre deux structures.
? d4/Nf3 | Occupe le centre. | Le pion d. | S'il pousse ...d5, tu choisiras entre l'avance et l'échange.
> d5 | Voilà.
? e5/exd5/Nd2 | Avance : c'est la française d'avance. | Le pion e. | Il s'est transformé en joueur de française, souvent sans le savoir.
> Nc6 | Il attaque d4.
? Nf3 | Soutiens. | Le cavalier roi. | Plan : Fe2 ou a3, O-O, puis l'aile roi. Son fou c8 est enfermé.
@ e4 c5 c3 e5 | Il bloque d4... et laisse un trou en d5 pour la vie.
* g:d5
? Nf3 | Attaque e5. | Le cavalier roi. | d4 reste d'actualité.
> Nc6 | Il défend.
? Bc4/Bb5 | Vise f7 et la case d5. | Le fou f1. | Une italienne où il a joué ...c5 : son fou f8 est coupé de la diagonale.
> h6 | Il craint Cg5.
? O-O/d4/d3 | Développe. | Petit roque. | Ensuite d4, ou Ca3-c2-e3 vers le trou d5.
@ e4 c5 c3 g6 | Le Dragon ? Il n'en aura pas le temps.
? d4 | Occupe. | Toujours lui. | Son fou g7 mordra sur c3 et d4, deux pions solides.
> cxd4 cxd4 d5 | Son meilleur espoir.
? e5/exd5 | Ferme son fou. | Le pion e avance. | Son fou g7 regarde un mur. Tu joueras Cc3, h3, Cf3 et f4.

# alapin-traps | Pièges à poser et à éviter | Le cavalier e4 perdu, et le pion d4 intouchable.
@ e4 c5 c3 Nf6 e5 | Attention à ce que fait ce cavalier : toutes les cases ne se valent pas.
> Ne4 | Il avance au lieu de d5.
* happy
? d3 | Chasse-le : il n'a plus de retraite. | Un petit pion. | Toutes ses cases sont prises. Il va prendre f2 ou se faire manger.
> Nxf2 | Le dernier soupir.
? Kxf2 | Prends. | Le roi. | Une pièce pour un pion, et la partie est à toi si tu te développes calmement.
@ e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Nf6 | Il se développe... et oublie où est sa dame.
? Nc3 | Attaque-la. | Le cavalier dame. | Elle n'a presque plus de bonnes cases.
> Qf5 | Elle se croit active.
? d5 | Avance sur le cavalier. | Le pion d. | Un nouveau temps. Il recule, et tes pièces envahissent : Cd4, Fb5+, O-O.
@ e4 c5 c3 d5 exd5 Qxd5 | Un piège pour toi, maintenant : la tentation de chasser la dame trop tôt.
? d4/Nf3 | Joue le centre. | Le pion d. | La dame ne gêne pas encore. On la chassera quand c3 sera libre.
! c4 | Tu chasses la dame, mais d4 et d3 restent faibles pour toujours. Un temps ne vaut pas une structure.
q Quelle est la règle de l'Alapin contre une dame en d5 ? | Tant que ton pion est en c3, laisse-la. Dès qu'il a échangé en d4, Cc3 arrive avec un temps.
+ Attendre ...cxd4, puis jouer Cc3
- Jouer c4 immédiatement
- Échanger les dames à tout prix
`,
);

export const rossolimo = opening(
  {
    id: "rossolimo",
    title: "La Rossolimo",
    description: "1.e4 c5 2.Cf3 Cc6 3.Fb5. Un fou contre un cavalier, des pions doublés, et presque plus rien de la théorie sicilienne.",
    level: "advanced",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 Nf3 Nc6 Bb5",
  },
  `
# rossolimo-idea | L'idée : donner le fou, garder la structure | Fxc6 au bon moment, puis une partie de cavaliers.
> e4 c5 Nf3 Nc6 | Il espère d4 et sa variante préférée. Changeons de cave.
? Bb5 | Vise le cavalier. | Le fou f1, comme dans l'espagnole. | La Rossolimo. Tu roques au coup suivant, et tu gardes la menace Fxc6.
* g:b5c6
> a6 | Il demande tout de suite : un joueur sur cinq.
? Bxc6 | Prends. | Le fou. | Il a dépensé un coup pour te faire faire ce que tu voulais.
> bxc6 | La reprise habituelle, vers le centre.
? O-O | Roque avant toute rupture. | Petit roque. | Tu as deux pièces et un roi rangé. Lui n'a que des pions.
> d6 | Il prépare ...e5.
? e5/h3/Re1/c3/d3 | Frappe avant qu'il ne se bâtisse un mur. | Le pion e avance. | S'il prend, ses pions c sont isolés et doublés : ton cavalier se régalera en e5.
q Que gagnes-tu en donnant ton fou contre ce cavalier ? | Les pions c5 et c6 ne se défendent plus entre eux. Tes cavaliers trouvent des cases fixes, ses fous manquent de lignes.
+ Une structure noire abîmée et du temps
- Un pion net
- La paire de fous

# rossolimo-g6 | 3...g6 4.Fxc6 dxc6 : fermer, puis manœuvrer | La grande ligne. Pas de d4 : on garde le centre fermé.
@ e4 c5 Nf3 Nc6 Bb5 g6 | La réponse la plus respectée : le fou ira en g7.
? Bxc6/O-O | Choisis la version la plus claire. | Prends c6. | On abîme avant que le fou g7 n'arrive.
> dxc6 | Vers l'extérieur : il ouvre son fou c8 et la colonne d.
? d3 | Ferme. | Un petit pion. | d4 aiderait ses fous. d3 les enterre.
> Bg7 | Le fou regarde b2.
? h3/O-O/a4 | Empêche ...Fg4. | Un petit pion au bord. | S'il échangeait son mauvais fou c8 contre ton cavalier, son problème serait réglé. On refuse.
> Nf6 | Il se développe.
? Nc3/O-O/Be3 | Développe. | Le cavalier dame. | Le schéma : Fe3, Dd2, Fh6 pour échanger le fou g7.
> O-O | Il roque.
? Be3/Qe2/Bf4 | Vise c5 et prépare Dd2. | Le fou c1. | c5 doit être défendu par ...b6 : encore un pion fixé sur case noire.
> b6 | Comme prévu.
? Qd2/O-O/a4 | Prépare Fh6. | La dame derrière le fou. | Puis Fh6, e5 ou a4-a5 selon ses choix. Le grand roque reste possible.
q Quelle poussée veux-tu éviter dans cette structure ? | d4 ouvre les diagonales pour ses deux fous. Tu joues e5, a4-a5, ou f4 après avoir bougé ton cavalier.
+ d4, qui réveille ses fous
- a4, qui fixe b6
- e5, qui prend de l'espace

# rossolimo-g6-2 | 3...g6 4.O-O : garder le fou et jouer c3-d4 | L'autre école : un grand centre.
@ e4 c5 Nf3 Nc6 Bb5 g6 | Tu n'aimes pas donner tes fous ? Voici l'autre plan.
? O-O/Bxc6 | Roque, sans te presser. | Petit roque. | Fxc6 reste possible au coup suivant. Rien n'est perdu.
> Bg7 | Il met son fou.
? c3/Re1 | Prépare d4. | Un petit pion. | Et tu rétrécis la diagonale de ce fou.
> Nf6 | Il attaque e4.
? Re1/d4 | Défends avec la tour. | La tour f1. | Si ...Cxe4, elle avale tout. e5 menace.
> O-O | Il roque.
? d4 | Prends le centre. | Le pion d, deux cases. | c3 soutient, e4 tient. Voilà le centre d'une Alapin, avec toutes tes pièces dehors.
> cxd4 | Il échange.
? cxd4 | Reprends. | Le pion c3. | Plan : Cc3, h3, puis e5 ou d5 selon ce que fait son cavalier.
> d5 | Il frappe à son tour.
? e5 | Gagne de l'espace. | Le pion e. | Son cavalier doit bouger, son fou g7 est muet. Suite : Cc3, h3, Ff4.

# rossolimo-e6 | 3...e6 : il veut ...Cge7 | Garder c6 intact : il te faut un autre plan.
@ e4 c5 Nf3 Nc6 Bb5 e6 | Il prépare ...Cge7 pour reprendre c6 avec un cavalier.
? O-O/Bxc6 | Roque. | Petit roque. | Fxc6 tout de suite est bon aussi : ses pions sont doublés avant qu'il ne puisse l'empêcher.
> Nge7 | Voilà. Mais son fou f8 est bouché un moment.
? Re1/c3 | Prépare une retraite à ton fou. | La tour f1 libère sa case. | Le fou pourra rentrer en f1, chez lui, et ressortir plus tard.
> a6 | Il demande.
? Bf1 | La surprise. | Tout au fond. | Tu n'as rien donné, et ses pièces sont serrées. d4 arrive.
> d5 | Il prend sa part du centre.
? exd5 | Ouvre la colonne e. | Prends. | Ta tour e1 est déjà en face de son roi.
> Nxd5 | Il reprend.
? d4 | Ouvre tout. | Le pion d, deux cases. | Il n'a pas encore roqué. Plan : c4 pour chasser le cavalier, Cc3, et la colonne e.

# rossolimo-d6 | 3...d6 et la variante de Moscou | 2...d6 3.Fb5+ : deux ordres de coups, un même plan.
@ e4 c5 Nf3 Nc6 Bb5 d6 | Le coup le plus joué chez les amateurs. Il défend e5 et prépare ...Fd7.
? O-O/c3/Bxc6+ | Roque. | Petit roque. | Encore une fois, rien ne presse : la menace vaut mieux que l'exécution.
> Bd7 | Il décloue.
? Re1/c3 | Soutiens e4 et libère f1. | La tour. | Le fou garde sa porte de sortie.
> Nf6 | Il vise e4.
? c3 | Prépare d4. | Un petit pion. | Et le fou a aussi c2 par a4. Tu as tout ton temps.
> a6 | Il demande.
? Bf1/Ba4/Bxc6 | Range ton fou. | En f1, ou en a4. | Suite : d4, puis Cbd2 et h3. C'est une espagnole où il a joué ...c5.
@ e4 c5 Nf3 d6 | Et s'il joue 2...d6 ? La même idée existe, avec échec.
? Bb5+/d4 | Donne échec. | Le même fou. | La variante de Moscou.
> Nc6 | Un joueur sur cinq bloque ainsi : on rejoint exactement notre leçon.
? O-O | Tu connais la suite. | Petit roque. | Te1, c3, d4. Un seul plan pour deux débuts différents.
@ e4 c5 Nf3 d6 Bb5+ Nd7 | Il veut garder ses deux fous.
? O-O/d4/Nc3/c3 | Développe plus vite que lui. | Petit roque. | Il perdra encore un temps avec ...a6. Ouvre par d4 : ses pièces sont en retard.

# rossolimo-nf6 | 3...Cf6 et 3...Cd4 | Il contre-attaque e4, ou ton fou.
@ e4 c5 Nf3 Nc6 Bb5 Nf6 | Il attaque e4.
? e5/Nc3/Bxc6 | Chasse-le. | Le pion e avance. | Il ira en d5, d'où c4 pourra le déloger.
> Nd5 | Au centre.
? O-O | Roque, le reste suivra. | Petit roque. | Tu gardes c4, d4 et Cc3. Lui doit développer ses fous derrière tes pions.
> Nc7 | Il attaque ton fou.
? Bxc6 | Échange. | Prends. | Le moment est venu : il perdrait sinon un temps pour toi.
> dxc6 | Il reprend.
? d3/h3 | Soutiens e5 à distance. | Un petit pion. | Plan : h3, Cbd2-e4 ou c4, Ff4. Le pion e5 serre tout son camp.
@ e4 c5 Nf3 Nc6 Bb5 Nd4 | Il attaque ton fou avec un cavalier déjà sorti.
? Nxd4 | Échange. | Prends. | Il doit doubler ses pions, sur la colonne d cette fois.
> cxd4 | Il reprend.
? c3/O-O | Attaque ce pion avancé. | Un petit pion. | Il est loin de ses défenseurs. Suite : O-O, d3, et une majorité au centre.
q Combien de fois ce cavalier a-t-il joué ? | Deux coups pour être échangé : tu as gagné du temps sans rien faire. C'est la clé contre ces sauts précoces.
+ Deux coups, pour être échangé
- Un seul, donc il est en avance
- Aucun, il est cloué

# rossolimo-autrement | S'il joue autre chose : ...Db6, ...Dc7, ...e5 | Les réponses naturelles sans théorie.
@ e4 c5 Nf3 Nc6 Bb5 Qb6 | Un joueur sur dix attaque ton fou avec la dame.
? Nc3/Bxc6/Ba4 | Défends en développant. | Le cavalier dame. | Cd5 est déjà une menace contre cette dame.
> a6 | Il insiste.
? Bxc6 | Prends. | Le fou. | La dame doit reprendre, et elle sera exposée en c6.
> Qxc6 | Voilà.
? O-O/d4 | Roque et prépare d4. | Petit roque. | Il n'a que sa dame dehors. Ouvre par d4 au prochain coup : ta tour viendra en e1.
@ e4 c5 Nf3 Nc6 Bb5 Qc7 | Il protège c6 pour reprendre sans doubler ses pions.
? O-O/Nc3/c3 | Développe. | Petit roque. | Sa dame est mieux placée, mais il n'a toujours aucune pièce à l'aile roi.
> e6 | Il se prépare.
? Re1/c3/Nc3 | Garde f1 pour ton fou. | La tour. | Plan : c3 et d4. Le même qu'ailleurs, avec un temps de plus.
@ e4 c5 Nf3 Nc6 Bb5 e5 | Il défend d4 mais creuse d5.
* g:d5
? O-O/Bxc6/d3/Nc3 | Développe. | Petit roque. | Prendre c6 est possible. Mais un trou en d5 se savoure lentement.
> Nge7 | Il protège c6.
? c3/Nc3/d3 | Prépare d4. | Un petit pion. | Ouvre avant qu'il ne roque. Si tout se ferme, ton cavalier ira en d5 par a3-c4-e3.

# rossolimo-traps | Pièges et erreurs fréquentes | Le clouage raté de ...Fg4, le mauvais ...d5 et le bon moment pour prendre.
@ e4 c5 Nf3 Nc6 Bb5 d6 O-O Bg4 | Il cloue ton cavalier. Mais son propre cavalier c6 l'est aussi !
? h3 | Demande-lui. | Un petit pion. | Il doit donner son bon fou ou reculer.
> Bxf3 | Il prend.
? Qxf3 | Reprends avec la dame. | Elle regarde f7 et b7. | Tu as la paire de fous dans une position facile : d3, Cd2-c4, puis f4.
> e6 | Il se construit.
? Bxc6+/c3/d3/Qg3 | Abîme maintenant. | Le fou. | Ses pions sont doublés et il a déjà donné un fou. Tout est pour toi.
@ e4 c5 Nf3 Nc6 Bb5 a6 Bxc6 bxc6 O-O d5 | Il prend le centre trop vite, sans une pièce dehors.
? Re1/d3/exd5/e5 | Mets la pression sur la colonne. | La tour. | Son roi est derrière un seul pion.
> Bg4 | Il développe en clouant.
? h3/exd5/d3 | Chasse-le d'abord. | Un petit pion. | S'il recule, exd5 cxd5 puis c4 : son centre explose.
q Quand prendre en c6, en règle générale ? | Le mieux : quand il reprendra du pion, ou quand il a perdu un temps par ...a6. Contre ...Cge7, garde plutôt ton fou.
+ Quand il devra doubler ses pions
- Toujours au quatrième coup
- Jamais, un fou vaut mieux
`,
);

export const closedSicilian = opening(
  {
    id: "closed-sicilian",
    title: "La sicilienne fermée",
    description: "1.e4 c5 2.Cc3 puis g3, Fg2, d3 et f4. Une attaque lente, sans théorie, où chacun court de son côté.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 c5 Nc3 Nc6 g3",
  },
  `
# closed-idea | L'idée : garder les portes fermées | Fg2, d3, f4 : le centre bloqué, l'aile roi en marche.
> e4 c5 | Tu ne joueras pas d4. Pas du tout. Et c'est précisément ce qui le dérange.
? Nc3 | Contrôle d5. | Le cavalier dame. | La rupture ...d5 est la seule qui te gênerait.
> Nc6 | Il se développe.
? g3 | Prépare le fou. | Un petit pion à l'aile roi. | En g2, il protège e4, surveille d5, et défendra ton futur roque.
> g6 | Le miroir : il fait pareil.
? Bg2 | Installe-le. | La case prévue. | Deux fous qui se regardent, un centre qui se ferme.
> Bg7 | Voilà.
? d3 | Ferme et libère le fou c1. | Un petit pion. | Ta structure e4-d3 est du granit. Suivront Fe3 ou f4.
* g:g2d5 g:f2f4
q Comment se partagent les rôles ? | Tes pions pointent vers son roi, les siens vers ton aile dame. Personne n'attaque au centre : le plus rapide gagne.
+ Toi à l'aile roi, lui à l'aile dame
- Toi à l'aile dame, lui à l'aile roi
- Tout se joue au centre

# closed-spassky | Le système de Spassky : 6.f4 | f4, Cf3, O-O, puis f5 ou g4.
@ e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 | La position de base. Spassky a gagné ici de très belles attaques.
? f4/Be3/Nge2/Nh3 | Avance le pion f d'abord. | Deux cases. | Le cavalier passera derrière lui, et la tour f1 aura une colonne à ouvrir.
> e6 | Le meilleur : ...Cge7 pourra répondre à f5.
? Nf3/a4/Nh3 | Développe. | Le cavalier roi. | Prêt à roquer.
> Nge7 | Il surveille f5 et d5.
? O-O | Roque. | Petit roque. | Ton roi est derrière un fou solide.
> O-O | Il roque aussi.
? Be3/a4/Bd2/Qe2/Qd2 | Complète ton développement. | Le fou c1. | Il vise c5 et prépare d4 en surprise. Ensuite : Dd2, Tae1, Ch4 et f5.
> Nd4 | Il s'installe avant que tu ne joues d4.
? Rb1/Qd2/a4/e5 | Protège b2 et patiente. | La tour a1, une case. | Puis Ce2 pour échanger ce cavalier. Ne prends pas d4 trop vite : son pion y serait bien.
q Que prépare la poussée f4-f5 ? | f5 menace f6 ou fxg6, et rouvre le fou c1. Même quand il coûte un pion, ce pion lui ferme e5.
+ L'ouverture de la colonne f contre son roi
- Le grand roque
- L'échange des dames

# closed-be3 | Le plan Fe3, Dd2, Fh6 | Échanger son meilleur défenseur.
@ e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 | Autre plan, encore plus facile à retenir : la batterie.
? Be3/f4 | Vise h6. | Le fou c1. | La dame ira en d2, derrière lui.
> Nf6 | Il se développe. Attention à ...Cg4.
? h3 | Empêche ...Cg4. | Un petit pion au bord. | Ton fou e3 est trop précieux pour être échangé contre un cavalier.
> O-O | Il roque.
? Qd2/f4/Nge2 | Forme la batterie. | La dame. | Fh6 arrive. Sans le fou g7, son roi a froid.
* g:d2h6
> Rb8 | Il prépare ...b5-b4.
? f4/Nge2/Bh6/Nf3 | Avance de ton côté. | Le pion f. | Cf3, O-O, g4, f5 : le rouleau compresseur. S'il joue ...b4, ton cavalier recule en d1 ou e2 et revient à l'attaque.
> b5 | La course est lancée.
? Nf3/Nge2 | Développe avant d'attaquer. | Le cavalier roi. | Ne réponds pas à l'aile dame. Une seule règle : chaque coup doit rapprocher une pièce de son roi.
q Il joue ...b4 et attaque ton cavalier c3. Où va-t-il ? | De d1 il soutient e3 et f2, de e2 il va en f4 ou h4. Il ne retourne jamais en b1.
+ En d1 ou e2, vers l'aile roi
- En a4, pour gêner c5
- Il prend b4 en sacrifice

# closed-e5 | Contre ...e5 : la case d5 | Il ferme, tu t'installes.
@ e4 c5 Nc3 Nc6 g3 e5 | Il bloque f4 et d4... mais d5 est à toi pour toute la partie.
* g:d5
? Bg2/d3/Nge2 | Vise d5 encore une fois. | Le fou. | Pion e4, cavalier c3, fou g2 : trois gardiens pour une case.
> d6 | Il consolide.
? d3/Nge2 | Libère ton fou. | Un petit pion. | Fg5 pourra éliminer un cavalier qui défend d5.
> Nf6 | Son cavalier surveille d5.
? Nge2/Bg5/f4/h3 | Développe sans bloquer f4. | Le cavalier roi, par e2. | f4 reste possible.
> Be7 | Il va roquer.
? O-O/f4/h3 | Roque. | Petit roque. | Plan : h3, f4, Fe3, et Cd5 quand l'échange te donne un avantage.
q Quand poser le cavalier en d5 ? | S'il prend et que tu reprends du pion, d5 est bouché. Le mieux est d'échanger d'abord ses défenseurs : fou contre f6.
+ Quand tu peux y reprendre avec une pièce
- Au tout premier moment possible
- Jamais, la case est un leurre

# closed-d5 | Contre ...e6 et ...d5 | La réponse la plus gênante : il ouvre le centre.
@ e4 c5 Nc3 e6 g3 d5 | Il frappe avant ton fou g2. Là, il faut changer d'habitude.
? exd5 | Prends. | Le pion e4. | On ouvre avant ...d4.
> exd5 | Il reprend : son pion d5 est isolé dès que tu joues d4.
? d4/Bg2/Nf3 | Oui, d4, pour une fois ! | Le pion d, deux cases. | Il est plus développé en pions qu'en pièces. Ouvre.
> cxd4 | Il prend.
? Qxd4 | Reprends avec la dame. | Elle attaque d5. | d5 est attaqué deux fois.
> Nf6 | Il défend.
? Bg5/Bg2 | Vise le défenseur. | Le fou c1. | Plan : O-O-O ou Fg2, et tout le monde contre d5.
@ e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 | S'il prépare ...d5 avec ses cavaliers.
? Nge2/Nf3 | Développe et garde d4. | Le cavalier roi. | Contre ...d5, tu répondras exd5 puis d4 : la même recette.
> d5 | Voilà.
? exd5 | Prends. | Le pion. | Il reprend, et d4 fixe sa faiblesse.
> exd5 | Pion isolé en vue.
? d4 | Fixe-le. | Le pion d. | Fg5, O-O, Cf4 : cinq pièces pour un seul pion. Voilà ton milieu de partie.

# closed-autrement | S'il joue autre chose : ...d6, ...Cf6, ...a6 | Les mises en place tranquilles, et la vraie sicilienne en réserve.
@ e4 c5 Nc3 d6 g3 Nf6 | Il joue comme contre la sicilienne ouverte. Prends-le au mot.
? Bg2/Nge2/d3 | Continue ton dispositif. | Le fou. | Avec Cge2, tu gardes aussi la possibilité d'un d4 surprise.
> g6 | Le Dragon se dessine.
? Nge2/d3/f4/Nf3 | Garde tes options. | Le cavalier roi, par e2. | S'il roque et s'endort, d4 rouvre le jeu dans une version agréable.
> Bg7 | Il finit son fianchetto.
? O-O/d3/d4 | Mets ton roi à l'abri. | Petit roque. | Plan : h3, d3, Fe3, f4. Le même décor, l'attaque avec un temps d'avance.
@ e4 c5 Nc3 a6 g3 b5 | Il étend l'aile dame tout de suite.
? Bg2 | Ton fou vise sa tour a8. | Il prend la grande diagonale. | Attention à toi : ...b4 suivra. Mais e5 découvrirait une attaque sur a8 !
> Bb7 | Il s'oppose.
? Nf3/d3/Nge2 | Développe, garde d4. | Le cavalier roi. | Contre ce dispositif lent, d4 est très fort : ouvre avant qu'il n'ait roqué.
@ e4 c5 Nc3 Nc6 g3 Nf6 Bg2 e6 | S'il ne montre rien.
? Nge2/Nf3/d3 | Reste souple. | Le cavalier roi. | Selon ses coups, tu joueras f4 lentement ou d4 vite. Le premier qui se dévoile donne la réponse à l'autre.
q Quand ouvrir par d4 malgré le nom de l'ouverture ? | Fermée ne veut pas dire figée. Si ses pièces sont en retard, l'ouverture du jeu est toujours un bon verre à servir.
+ Quand il est en retard de développement
- Jamais
- Seulement en finale

# closed-traps | Pièges à poser et à éviter | Le pion e5 qui découvre une attaque, la course mal comptée.
@ e4 c5 Nc3 Nc6 g3 e6 Bg2 d5 | Il pousse ...d5 un coup trop tôt : ses pièces ne le gardent pas.
* happy
? exd5 | Prends. | Le pion e4. | Compte : cavalier et fou visent d5. Lui n'a que la dame après l'échange.
> exd5 | Il reprend.
? Nxd5 | Encaisse un pion. | Le cavalier dame. | Et le fou g2 le protège. Un pion propre, au sixième coup.
@ e4 c5 Nc3 a6 g3 b5 Bg2 b4 | Il chasse ton cavalier. Où est la menace cachée ?
? Nd5/Na4/Nce2 | Reste au centre. | Il saute en d5. | S'il le chasse par ...e6, Cf4 ou Ce3 le replace vers son roi. Rien n'est perdu.
@ e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e5 | Il bloque ton pion f. Ne te précipite pas.
? Nh3/Nf3/fxe5 | Développe : garde la tension. | Le cavalier roi, par le côté. | De h3, il laisse passer la dame et la tour, et peut aller en g5 ou f2.
! f5 | ...gxf5 exf5 Fxf5 : tu donnes un pion sans être prêt. Pas encore roqué, pas encore f5.
> Nge7 | Il se développe.
? O-O/Be3 | Roque. | Petit roque. | Maintenant ta tour soutient f5 : la poussée devient une vraie menace.
`,
);
