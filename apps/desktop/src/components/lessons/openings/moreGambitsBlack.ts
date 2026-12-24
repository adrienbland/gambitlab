/** Gambits for Black, one course each. Format: see build.ts. */
import { opening } from "./build";

const schliemann = opening(
  {
    id: "schliemann",
    title: "Le gambit Schliemann (Jaenisch)",
    description: "1.e4 e5 2.Cf3 Cc6 3.Fb5 f5 : répondre à l'espagnole par un coup de tonnerre. 4.d3, 4.Cc3, 4.exf5, 4.Fxc6 et les erreurs.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 Bb5 f5",
  },
  `
# schliemann-idea | L'idée : prendre l'initiative à l'espagnole | ...f5 frappe e4 pendant que son fou regarde ailleurs.
> e4 e5 Nf3 | Il veut une longue espagnole tranquille. Tu vas changer le menu.
? Nc6 | Défends e5. | Le cavalier dame. | Tout à fait normal, pour l'instant.
> Bb5 | L'espagnole. Son fou n'est plus sur la diagonale de g8 : c'est ce qui rend la suite possible.
? f5 | Attaque e4. | Le pion f avance de deux cases. | Le Schliemann. Tu veux la colonne f et le centre. L'italienne, elle, punirait ce coup.
* r:f5e4 y:f8
q Pourquoi ...f5 est-il meilleur ici que contre l'italienne ? | Avec le fou en c4, ton roi ne peut plus roquer et g8 est pris pour cible. En b5, le fou ne gêne pas ton petit roque.
+ Le fou b5 ne contrôle pas g8 ni f7
- Le fou b5 est cloué
- Le pion e4 n'est jamais défendu
> d3 | La réponse solide des bons joueurs.
? fxe4 | Ouvre ta colonne. | Le pion f5 prend. | La tour h8 la rejoindra par le roque.
> dxe4 | Il reprend.
? Nf6 | Attaque e4 en développant. | Le cavalier roi. | Un cavalier actif, une colonne : ta partie est déjà facile à comprendre.
> Nc3 | Il défend e4.
? Bb4/Bc5/d6 | Cloue le défenseur. | Le fou f8 va loin. | e4 perd son gardien. Puis ...d6, ...O-O et ...Fg4 pour gêner f3 : la colonne f fera le reste.

# schliemann-d3 | La critique : 4.d3 et 6.O-O | Offrir e5 pour jouer sur f2.
@ e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O | Le meilleur ordre blanc : il laisse e4 pour l'instant, car ...Cxe4 se paie par Fxc6 et De1 ou Dd5.
? Bc5/d6 | Vise f2. | Le fou f8, sur la grande diagonale. | Ton fou et la colonne f regardent le même pion. Et e5 ? Laisse-le lui.
* g:c5f2
> Bxc6 | Il va chercher le pion.
? bxc6 | Reprends vers le centre. | Le pion b. | Ta colonne b s'ouvre et d5 est contrôlé.
> Nxe5 | Un pion de plus pour lui.
? O-O | Roque au lieu de compter. | Petit roque. | Tour f8, fou c5, cavalier f6 : trois pièces pointées sur f2 et e4.
> Nc3 | Il se développe.
? d6 | Chasse le cavalier. | Le petit pion d. | Il doit reculer, et ton fou c8 est libéré.
> Nd3 | Il attaque ton fou.
? Bd4/Bb6 | Garde le fou actif. | Au centre, face au cavalier. | Deux fous, la colonne f et ...Fa6 ou ...Fg4 à venir : une vraie compensation pour un pion.
q Que vaut le Schliemann contre 4.d3 ? | Les blancs gardent un petit plus, un demi-pion environ. Des grands maîtres comme Radjabov l'ont joué au plus haut niveau.
+ Un léger retard, tout à fait jouable
- Il est réfuté
- Les noirs sont gagnants

# schliemann-nc3 | 4.Cc3 fxe4 5.Cxe4 Cf6 | La suite simple : échanger et activer le fou g7.
@ e4 e5 Nf3 Nc6 Bb5 f5 Nc3 | Il défend e4 avec une pièce et espère un combat.
? fxe4 | Prends. | Le pion f5. | On ouvre la colonne f, toujours.
> Nxe4 | Il reprend.
? Nf6/d5 | Propose l'échange. | Le cavalier roi. | La voie raisonnable. ...d5 est la voie des artistes : leçon suivante.
> Qe2 | Il soutient et regarde e5.
? d5 | Chasse au centre. | Le pion d, deux cases. | Tu rends tes pions mobiles au lieu de défendre e5.
> Nxf6+ | Il échange.
? gxf6 | Reprends avec le pion. | Vers le centre. | Un mur de pions centraux e5, d5, f6 : laid sur les bords, magnifique au milieu.
> d4 | Il attaque ce mur.
? Bg7/e4 | Développe derrière. | Le fou f8 en g7. | Roque ensuite. Tes fous auront tout l'échiquier dès que le centre bouge.
@ e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 Nf6 Nxf6+ | S'il échange tout de suite...
? Qxf6 | Reprends avec la dame. | Elle entre en jeu sur la colonne f. | Elle défend e5 et regarde f2.
> Qe2 | Il attaque e5.
? Be7 | Laisse e5 et prépare le roque. | Le fou, une case devant le roi. | Pas besoin de défendre : le roque va plus vite que son butin.
> Bxc6 | Il échange pour gagner e5.
? bxc6/dxc6 | Reprends. | Le pion b, vers le centre. | Puis Cxe5 O-O : colonne b, colonne f, deux fous. Le pion est payé.

# schliemann-nc3-d5 | 5...d5 : la ligne furieuse | Donner c6 pour une avalanche.
@ e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 | Accroche ton verre.
? d5/Nf6 | Chasse le cavalier sans regarder e5. | Le pion d, deux cases. | Tu offres e5 et même c6. À jouer seulement si tu connais la suite.
> Nxe5 | La critique : il ignore ta menace.
? dxe4 | Prends la pièce. | Le pion d5. | Il reprend c6, et ton camp explose de partout.
> Nxc6 | Il attaque ta dame.
? Qg5/Qd5 | Contre-attaque. | La dame vise g2 et b5. | Son fou b5 et son pion g2 sont en prise ensemble.
* g:g5g2 g:g5b5
> Qe2 | Il défend tout ce qu'il peut.
? Nf6 | Développe et garde e4. | Le cavalier roi. | Le cavalier c6 est toujours suspendu à la découverte d'un échec.
> f4 | Il attaque ta dame.
? Qxf4 | Prends. | La dame. | Attention : en h4, g3 la chasserait et tu perdrais le fil.
! Qh4+ | g3 ! et ta dame n'a plus de bonne case, pendant que son cavalier part avec échec.
> Ne5+ | L'échec à la découverte.
? c6 | Pare en attaquant le fou. | Un petit pion. | Tu regagnes le temps.
> d4 | Il attaque ta dame.
? Qh4+ | Et maintenant, oui. | L'échec au bord. | g3 affaiblit ses cases blanches, puis ta dame va en h3.
q Quel est le risque de cette ligne ? | Le moteur donne un bon avantage aux blancs s'ils jouent parfaitement. En échange, un seul faux pas et c'est leur roi qui tombe.
+ Un blanc bien préparé obtient l'avantage
- Tu perds ta dame par force
- La partie est nulle à chaque fois

# schliemann-exf5 | 4.exf5 e4 ! | Il prend, tu chasses son cavalier.
@ e4 e5 Nf3 Nc6 Bb5 f5 exf5 | Plus d'un joueur sur quatre prend. Bonne nouvelle.
? e4 | Avance avec gain de temps. | Le pion e. | Le cavalier f3 n'a pas de bonne case : c6 et d8 surveillent d4 et g5.
> Qe2 | Il cloue ton pion sur la colonne e.
? Qe7 | Oppose ta dame. | Une case devant le roi. | Le clouage n'existe plus, et le cavalier est encore attaqué.
> Bxc6 | Il échange pour libérer d4.
? bxc6 | Reprends vers le centre. | Le pion b. | d4 va être contesté par ...c5.
> Nd4 | Il s'installe.
? Nf6/c5 | Développe et couvre e4. | Le cavalier roi. | f5 tombera après ...De5 ou ...c5. Égalité, et ton centre est plus beau.
@ e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 Bxc6 | Une autre réponse courante.
? dxc6 | Cette fois, ouvre le fou c8. | Le pion d. | Il vise tout de suite f5.
> Qe2 | Il attaque e4.
? Bxf5 | Reprends en défendant. | Le fou c8. | Matériel égal, paire de fous, e4 gênant : tu es déjà mieux.
@ e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 Ng1 | Et s'il rentre à la maison ?
? Qg5/Nf6 | Attaque g2, f5 et b5. | La dame sort loin. | Trois cibles d'un coup. Son avance de développement a fondu.

# schliemann-bxc6 | 4.Fxc6 dxc6 | Le coup le plus joué par les amateurs, et ta réponse ...Dd4.
@ e4 e5 Nf3 Nc6 Bb5 f5 Bxc6 | Un tiers des joueurs échange aussitôt pour gagner e5.
? dxc6 | Reprends en ouvrant la colonne d. | Le pion d. | Ta dame a maintenant la case d4.
> Nxe5 | Il croit avoir gagné un pion.
? Qd4 | Double attaque. | La dame au centre. | e5 et e4 sont touchés. Il ne peut pas garder les deux.
* g:d4e5 g:d4e4
> Qh5+ | L'échec tentant, joué trois fois sur quatre. C'est une erreur.
? g6 | Pare. | Le petit pion g. | Il croit au sacrifice...
> Nxg6 | Le voilà.
? hxg6 | Prends. | Le pion h. | Et la tour h8 attaque sa dame !
> Qxg6+ | Il prend avec échec.
? Kd8 | Cache ton roi. | Vers l'aile dame, en d8. | Une pièce de plus pour toi, e4 tombe. Partie gagnée. En d7, il aurait un échec en f5.
* happy
@ e4 e5 Nf3 Nc6 Bb5 f5 Bxc6 dxc6 Nxe5 Qd4 Nf3 | S'il recule sagement...
? Qxe4+ | Récupère ton pion. | La dame prend avec échec. | Matériel égal, paire de fous, développement facile : ...Fd7 et ...O-O-O.
@ e4 e5 Nf3 Nc6 Bb5 f5 Bxc6 dxc6 Nc3 | Et s'il développe d'abord ?
? Nf6 | Développe-toi aussi. | Le cavalier roi. | e5 est défendu par la menace ...Dd4 et par ton jeu. Fais ...Fd6 et roque.

# schliemann-autrement | S'il joue autre chose : 4.O-O, 4.d4 | Les coups naturels sans théorie.
@ e4 e5 Nf3 Nc6 Bb5 f5 O-O | Il roque par habitude. Mais e4 était attaqué.
? fxe4 | Prends en attaquant le cavalier. | Le pion f5. | Il doit réagir tout de suite.
> Bxc6 | Il échange pour sauver un pion.
? dxc6 | Reprends. | Le pion d. | La dame voit d4.
> Nxe5 | Il croit s'en sortir.
? Qd4 | La même arme. | La dame au centre. | Le cavalier est attaqué, et e4 est solide : tu gardes un pion au centre et l'initiative.
@ e4 e5 Nf3 Nc6 Bb5 f5 d4 | Il ouvre tout.
? fxe4 | Prends l'attaquant du centre. | Le pion f5. | Le cavalier f3 est touché : il n'a pas le temps de prendre deux fois.
> Bxc6 | Il élimine le défenseur de e5.
? dxc6 | Reprends. | Le pion d. | La paire de fous est à toi.
> Nxe5 | Il s'installe.
? Nf6/Bf5/Qh4 | Développe et garde e4. | Le cavalier roi. | ...Fe7, ...O-O, ...c5 ensuite. Égalité, avec un pion e4 qui gêne ses pièces.
@ e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 Bxc6 | Dans la ligne 4.d3, certains échangent trop tôt.
? bxc6 | Reprends vers le centre. | Le pion b. | Ses deux fous sont devenus un seul, et ta colonne b s'ouvre.
> O-O | Il roque sans prendre e5.
? d6 | Consolide. | Le petit pion d. | Tu es déjà un peu mieux : centre solide, deux fous, deux colonnes pour tes tours.
`,
);

const rousseau = opening(
  {
    id: "rousseau",
    title: "Le gambit Rousseau",
    description: "1.e4 e5 2.Cf3 Cc6 3.Fc4 f5 : surprendre l'italienne. Très piégeux quand il prend, délicat contre 4.d3 et 4.d4.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 Bc4 f5",
  },
  `
# rousseau-idea | L'idée : 3...f5 et 4.exf5 e4 | Un joueur sur deux prend, et son cavalier se perd.
> e4 e5 Nf3 | Encore une italienne ? On va lui servir autre chose.
? Nc6 | Défends e5. | Le cavalier dame. | Comme toujours.
> Bc4 | L'italienne. Son fou regarde f7.
? f5 | Attaque e4 quand même. | Le pion f, deux cases. | Le gambit Rousseau. Risqué, car g8 est visé. Mais il doit calculer dès le quatrième coup.
> exf5 | La réponse d'un joueur sur deux.
? e4 | Chasse le cavalier. | Le pion e avance. | Voilà ce qu'il n'avait pas vu : f3 est attaqué et d5 arrive.
> Nd4 | La meilleure case, et la moins jouée.
? Nf6 | Développe et couvre e4 et d5. | Le cavalier roi. | ...d5 va frapper le fou c4 et ouvrir ton fou c8.
> Nxc6 | Il échange.
? dxc6 | Ouvre la diagonale vers f5. | Le pion d. | f5 va tomber et tes pièces sortent toutes seules.
> d3 | Il attaque la pointe.
? Bxf5 | Reprends. | Le fou c8. | Matériel égal, partie égale. Il a perdu tout l'avantage du trait.
q Qu'est-ce qui rend ...e4 si fort ici ? | Le cavalier f3 est la pièce qui protège tout son roque. Chassé, il laisse le centre et f5 à tes pièces.
+ Il chasse le cavalier avec gain de temps
- Il menace mat en h2
- Il cloue le fou c4

# rousseau-exf5 | Après 4.exf5 e4 : les reculs | 5.Cg1 et 5.De2 : le cavalier rentre à la maison.
@ e4 e5 Nf3 Nc6 Bc4 f5 exf5 e4 Ng1 | Le recul le plus fréquent. Toutes ses pièces sauf un fou sont chez elles.
? Nf6/d5 | Développe et prépare ...d5. | Le cavalier roi. | Il couvre h5 : plus d'échec de dame. Très important !
> d3 | Il attaque e4.
? d5 | Frappe le fou. | Le pion d, deux cases. | Deux pions au centre, et le fou doit fuir.
> Bb5 | Il cloue.
? Bxf5 | Reprends f5. | Le fou c8. | Tu as tout : centre, développement, pion rendu. L'avantage est noir.
@ e4 e5 Nf3 Nc6 Bc4 f5 exf5 e4 Qe2 | Il cloue le pion e4 au roi.
? Qe7 | Oppose ta dame. | Devant ton roi. | Le cavalier est de nouveau attaqué.
> Ng1 | Il recule.
? Nf6 | Développe et consolide e4. | Le cavalier roi. | Sa dame bouche son propre fou... et ta case d4 est libre.
> Nc3 | Il attaque e4.
? Nd4 | Saute ! | Le cavalier dame au centre. | La dame et c2 sont attaqués ensemble.
* g:d4e2 g:d4c2 happy
> Qd1 | Elle rentre.
? Qe5/d5/c6 | Centralise. | Ta dame soutient d4 et regarde f5. | Il a tout défait. Chaque coup de développement creuse l'écart.

# rousseau-d3 | La réponse solide : 4.d3 | Un tiers des joueurs. Se tenir au plan du milieu de partie.
@ e4 e5 Nf3 Nc6 Bc4 f5 d3 | Il soutient e4. C'est bon, et tu dois jouer sérieusement.
? Nf6/Be7/d6 | Garde la tension et développe. | Le cavalier roi. | Ne prends pas trop vite en e4 : dxe4 ouvre sa dame et la case g5.
> O-O | Il roque.
? Bc5 | Occupe la diagonale de son roi. | Le fou f8. | Ton propre roque est bouché par le fou c4 : tu devras l'échanger.
* r:c4g8
> Nc3 | Il se développe.
? d6 | Soutiens e5 et ouvre le fou c8. | Le petit pion d. | Ton plan : ...Ca5 pour supprimer le fou c4, puis ...O-O.
> Bg5 | Il cloue ton cavalier.
? Na5 | Va chercher ce fou. | Le cavalier au bord. | Sans lui, ta case g8 redevient libre. C'est la clé de toute l'ouverture.
q Quelle pièce blanche faut-il échanger en priorité ? | Tant que le fou contrôle g8, ton roi reste au centre avec un pion f envolé. ...Ca5 est le meilleur remède.
+ Le fou c4, par ...Ca5
- Le cavalier c3
- La tour f1

# rousseau-ng5 | 4.d3 Cf6 5.Cg5 : pas de panique | La défense des deux cavaliers en version noire.
@ e4 e5 Nf3 Nc6 Bc4 f5 d3 Nf6 Ng5 | Il vise f7 deux fois. Tu connais le remède.
* r:g5f7 r:c4f7 worried
? d5 | Coupe la diagonale. | Le pion d, deux cases. | Le seul bon coup.
> exd5 | Il prend.
? Na5 | Attaque le fou, ne reprends pas en d5. | Le cavalier au bord. | Le même réflexe que dans les deux cavaliers.
! Nxd5 | f7 et d5 tremblent ensemble : Cc3 ou Df3 et tu souffres.
> Bb5+ | Il sauve son fou avec échec.
? c6 | Offre un pion pour des lignes. | Le petit pion c. | Tu gagnes des temps contre ce fou.
> dxc6 | Il prend.
? bxc6 | Reprends en attaquant. | Le pion b. | Le fou doit encore bouger, et ...h6 suivra contre le cavalier.
> Ba4 | Il recule.
? h6/Bd6 | Chasse le cavalier. | Le petit pion h. | Il a un pion de plus, tu as un énorme centre e5-f5 et tous les temps.

# rousseau-d4 | La réponse la plus forte : 4.d4 | Ce que tu dois savoir avant d'inscrire ce gambit à ta carte.
@ e4 e5 Nf3 Nc6 Bc4 f5 d4 | Il contre-attaque au centre. Rare chez les amateurs, mais c'est le meilleur coup.
* worried
? fxe4/exd4 | Prends l'attaquant de d5. | Le pion f5. | Le cavalier f3 est attaqué : il doit choisir.
> Nxe5 | Il va au centre et menace f7.
? d5 | Ferme la diagonale. | Le pion d, deux cases. | Son fou est attaqué, e4 est soutenu. Le seul coup solide.
! Nxe5 | dxe5 et Dh5+ dans l'air : ton roi n'a plus rien pour se couvrir.
> Bb5 | Il cloue c6.
? Qd6 | Défends c6 et vise e5. | La dame au centre. | Elle prépare ...Cf6, ...Fd7 et le grand roque.
> O-O | Il roque.
? Nf6 | Développe. | Le cavalier roi. | Il est nettement mieux, mais e4 et d5 te donnent de quoi te battre.
q Que vaut ce gambit contre un joueur préparé ? | Avec 4.d4 ou 4.d3, il a plus d'un pion d'avantage selon le moteur. C'est une arme de partie rapide, à varier avec 3...Fc5.
+ Douteux : une arme de surprise seulement
- Aussi bon que 3...Fc5
- Il gagne une pièce par force

# rousseau-errors | Les erreurs du quatrième coup | 4.O-O, 4.Cc3 et 4.Cg5 : trois coups naturels, trois punitions.
@ e4 e5 Nf3 Nc6 Bc4 f5 O-O | Il roque, comme dans toutes ses parties.
? fxe4 | Prends en attaquant le cavalier. | Le pion f5. | Il n'a pas de bonne réponse.
> Bxg8 | Il cherche à éviter ...d5.
? Rxg8 | Reprends. | La tour h8. | Le cavalier est toujours attaqué, et g2 vient d'entrer dans ton viseur.
> Ne1 | Un triste recul.
? d5 | Occupe tout. | Le pion d. | Centre, paire de fous, pion de plus. Grand roque ensuite.
@ e4 e5 Nf3 Nc6 Bc4 f5 Nc3 | Il protège e4... croit-il.
? fxe4 | Prends. | Le pion f5. | S'il reprend, une fourchette l'attend.
> Nxe4 | Naturel, et perdant.
? d5 | Fourchette de pion. | Le pion d, deux cases. | Le fou et le cavalier sont attaqués ensemble. Une pièce tombe.
* g:d5c4 g:d5e4 happy
@ e4 e5 Nf3 Nc6 Bc4 f5 Ng5 | Il se jette sur f7, comme d'habitude. Regarde ta dame avant de t'inquiéter.
? Qxg5 | Prends ce cavalier. | La dame, le long de la diagonale. | Sans cavalier en f6, rien ne protège g5. Une pièce entière, gratuite.
! d5 | Trop subtil : il reste une pièce à cueillir en g5, tout de suite.
> O-O | Il espère du temps.
? Nf6/f4/fxe4 | Reste simple. | Le cavalier roi. | Développe-toi et rentre ta dame quand il l'attaque. Une pièce de plus suffit.

# rousseau-autrement | S'il joue autre chose : 4.Fxg8 et 4.d3 fxe4 | Les échanges et les parties calmes.
@ e4 e5 Nf3 Nc6 Bc4 f5 Bxg8 | Il échange le défenseur de h5. Son bon fou contre un cavalier à peine sorti.
? Rxg8 | Reprends. | La tour h8. | Tu ne roqueras plus de ce côté : prévois l'aile dame.
> exf5 | Il prend le pion.
? e4 | Chasse le cavalier, encore. | Le pion e. | Tu connais la suite : il n'a que de mauvaises cases.
> Ng1 | Il rentre.
? Qg5 | Attaque g2 et f5. | La dame sort. | La tour g8 aide. Tu as la paire de fous et tout le développement.
@ e4 e5 Nf3 Nc6 Bc4 f5 Bxg8 Rxg8 d4 | S'il réagit au centre, c'est plus sérieux.
? exd4/fxe4 | Prends. | Le pion e5. | Le jeu s'ouvre, tu as la paire de fous.
> Nxd4 | Il reprend.
? d5/fxe4 | Ouvre pour tes fous. | Le pion d, deux cases. | Égalité. Ton roi ira en f7 s'il le faut : c'est lui qui n'a plus de fou de cases blanches.
@ e4 e5 Nf3 Nc6 Bc4 f5 exf5 Nf6 | À éviter : 4...Cf6 au lieu de 4...e4. Deux joueurs noirs sur trois se trompent ici.
* worried
q Que joue alors un blanc attentif ? | d4 ouvre le centre pendant que ton roi est coincé par le fou c4. Avec 4...e4 !, son cavalier f3 n'a pas le temps.
+ 5.d4, et le centre s'ouvre contre ton roi
- 5.Fxf7+, et mat
- 5.h3, et rien ne se passe
`,
);

export const GAMBITS_BLACK = [schliemann, rousseau];
