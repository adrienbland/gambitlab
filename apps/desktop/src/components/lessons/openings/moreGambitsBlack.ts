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

const stafford = opening(
  {
    id: "stafford",
    title: "Le gambit Stafford en profondeur",
    description: "1.e4 e5 2.Cf3 Cf6 3.Cxe5 Cc6 : un pion pour des lignes ouvertes. Tous les cinquièmes coups blancs, et ce qu'il vaut vraiment.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6",
  },
  `
# stafford-idea | L'idée : un pion pour f2 | Trois pièces qui partent toutes seules vers le roi blanc.
> e4 e5 Nf3 | Il attaque e5.
? Nf6 | Contre-attaque e4. | Le cavalier roi. | La Petroff... en apparence.
> Nxe5 | Il prend le pion.
? Nc6 | Offre l'échange au lieu de chasser. | Le cavalier dame, face au sien. | Le Stafford : tu ne récupères pas le pion, tu achètes du temps.
> Nxc6 | Presque tout le monde prend.
? dxc6 | Ouvre deux lignes d'un coup. | Le pion d, vers le centre. | Ta dame voit d4 et h4, ton fou c8 voit g4. Voilà la compensation.
* r:d8h4 r:c8g4
> d3 | Le coup le plus joué. Il soutient e4.
? Bc5 | Vise f2. | Le fou f8. | f2 n'est défendu que par le roi : tout le gambit est là.
* g:c5f2
> Be2 | Il prépare son roque.
? Ng4/h5 | Ajoute un attaquant sur f2. | Le cavalier saute sur l'aile roi. | Deux attaquants contre un défenseur. S'il prend le cavalier, ta dame arrive en h4.
> Bxg4 | Il élimine le cavalier.
? Qh4 | Ne reprends pas tout de suite ! | La dame, tout au bord. | Mat en f2, et le fou g4 est toujours attaqué. Il ne peut parer qu'une chose.
* g:h4f2 y:g4 happy
q Qu'as-tu contre le pion ? | Il n'a aucune pièce dehors, tu en as deux ou trois. Mais cet avantage s'évapore : si tu joues lentement, il reste un pion de moins.
+ Du temps, la paire de fous et la case f2
- Une pièce de plus
- Une meilleure structure de pions

# stafford-nc3 | 5.Cc3 : le développement naturel | Deux coups normaux de plus et il est perdu.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Nc3 | Il développe et protège e4. Raisonnable.
? Bc5 | Vise f2. | Le fou f8. | Toujours lui d'abord. Maintenant il doit jouer h3 : le sait-il ?
> d3 | Le coup machinal. C'est déjà une erreur.
? Ng4 | Attaque f2. | Le cavalier roi. | Son cavalier en c3 bloque c2-c3, et plus rien ne défend f2.
> Be3 | La seule parade qui tienne à peu près.
? Nxe3 | Échange. | Le cavalier prend le fou. | Le pion f doit reprendre, et la diagonale reste ouverte.
> fxe3 | Forcé.
? Bxe3 | Reprends ton pion. | Le fou c5. | Matériel égal, deux fous, et son roi coincé au centre.
> Qf3 | Il attaque ton fou.
? Bg5/Bh6 | Garde ce fou sur sa diagonale. | Il recule de deux cases. | Tant qu'il tient c1, le grand roque est interdit. Roque ensuite, puis ...f5.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Nc3 Bc5 Bc4 | Il vise f7. Mais tu vas plus vite que lui.
? Ng4 | Vise f2 le premier. | Le cavalier roi. | Deux attaquants sur f2, un seul sur f7.
> O-O | Il croit s'abriter.
? Qh4 | Menace mat en h2. | La dame au bord. | Mat en h2, et f2 est attaqué trois fois. Une seule parade : h3.
* g:h4h2 y:f2
> h3 | Il chasse le cavalier.
? Nxf2 | Ne recule surtout pas. | Le cavalier entre. | La dame blanche est attaquée et la tour f1 aussi. Son roque est en miettes.
> Rxf2 | Il rend la qualité.
? Qxf2+ | Reprends avec échec. | La dame. | Tour et pion pour un cavalier, et ton fou c8 arrive.
* happy

# stafford-be2 | 6.Fe2 Cg4 : les quatre réponses | Le coup le plus fréquent : quoi faire après chaque défense.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 Ng4 O-O | Il ne prend pas et roque. Déjà une imprécision.
? h5 | Protège le cavalier : la colonne h devient ton arme. | Le pion h, deux cases. | S'il prend en g4, hxg4 ouvre la colonne h droit sur son roi.
> Bxg4 | Il prend quand même.
? hxg4 | Ouvre la colonne. | Le pion h. | Ta tour h8 travaille sans avoir bougé.
> Bf4 | Il couvre h2.
? Be6 | Développe. | Le fou c8. | Puis ...De7 et le grand roque : tes deux tours frapperont en h et en d.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 Ng4 Bxg4 Qh4 O-O | Il roque pour défendre f2.
? Bxg4 | Reprends en attaquant la dame. | Le fou c8. | Tes deux fous traversent l'échiquier.
> Qe1 | Il propose l'échange des dames, malin.
? Bd6 | Vise h2 au lieu d'échanger. | Le fou recule d'une case. | Mat en h2 : il doit affaiblir son roque avec f4.
> f4 | Il ferme la diagonale.
? Qxe1 | Maintenant, échange. | La dame. | Grand roque ensuite : paire de fous contre un pion. Il est un peu mieux, tu peux tenir.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 Ng4 Bxg4 Qh4 g3 | Il chasse la dame.
? Qxg4 | Prends le fou. | La dame. | Les cases blanches autour de son roi n'ont plus de gardien.
> Qxg4 | Il échange avant d'être mangé.
? Bxg4 | Reprends. | Le fou c8. | Pas de dames, mais f3 et h3 sont à toi. ...O-O-O, puis ...Fh3 l'empêche de roquer.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 Ng4 Bxg4 Qh4 Qf3 | La vraie défense, rare en ligne.
? Qxg4/Bxg4 | Récupère la pièce. | La dame ou le fou. | Il garde un pion sain. Tu joues la paire de fous, sans illusion.

# stafford-e5 | 5.e5 : chasser le cavalier | Un joueur sur trois. Le piège le plus rapide de l'ouverture.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 | Il attaque ton cavalier.
? Ne4/Nd5 | Avance dans son camp ! | Le cavalier au centre, tout devant. | Il a l'air perdu, si l'on oublie f2.
> d3 | Il l'attaque. Perdant !
? Bc5 | Laisse-le en prise. | Le fou f8. | Fxf2+ arrive. Le cavalier vaut bien moins que ce qui suit.
* g:c5f2 g:e4f2 happy
> dxe4 | Il mange.
? Bxf2+ | Attire le roi. | Le fou se sacrifie. | S'il prend, sa dame n'a plus de gardien : ...Dxd1.
> Ke2 | Il refuse d'approcher.
? Bg4+ | Un échec de plus. | L'autre fou. | Le roi est touché, et la dame est derrière lui. Il perd la dame dans tous les cas.
* r:g4d1
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Ne4 d3 Bc5 Be3 | S'il voit venir et bouche la diagonale.
? Bxe3 | Prends. | Le fou c5. | Le pion f quitte f2 : h4 s'ouvre.
> fxe3 | Il reprend.
? Qh4+ | Échec. | La dame, au bord. | Le roi n'a que e2, ou g3 à offrir.
> g3 | Il se couvre.
? Nxg3 | Pille ! | Le cavalier. | hxg3 Dxh1 : la tour tombe. Sinon le cavalier la mange.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Nd5 | Le coup solide : 5...Cd5. À jouer si tu sens qu'il connaît le piège.
> d4 | Il soutient e5.
? Bf5 | Développe sur la bonne diagonale. | Le fou c8. | Pas un pion en moins qui se voie : cavalier d5 et fou f5 tiennent le centre. Suite : ...Dd7, ...O-O-O.
q Et si, après 5...Ce4, il répond 6.d4 ? | 6.d4 défend tout et chasse le cavalier par f3 ensuite. Le piège vaut le coup en blitz ; 5...Cd5 est le bon coup.
+ Il est bien mieux : plus de piège
- Fc5 gagne quand même
- Cxf2 gagne une tour

# stafford-bc4 | 5.Fc4 : là, tu égalises | Il vise f7, tu prends e4. Plus aucun pion de retard.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Bc4 | Un coup actif... qui oublie e4.
? Nxe4 | Reprends ton pion. | Le cavalier. | Égalité parfaite. Mais fais attention à la suite.
> Bxf7+ | Il croit gagner : Dh5+ va récupérer la pièce, pense-t-il.
? Kxf7 | Prends. | Le roi. | Une pièce de plus. Il reste à bien choisir la case.
> Qh5+ | L'échec prévu.
? Kg8/g6 | Rentre te mettre à l'abri. | Une case en arrière, vers le coin. | e4 n'est pas attaqué par la dame : il n'a rien pour son fou.
! Ke6 | Non ! Dg4+ et ton cavalier retombe : tu rendrais tout.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Bc4 Nxe4 Qe2 | Le meilleur : il cloue ton cavalier au roi.
? Qe7 | Protège, dame contre dame. | Devant ton roi. | Le seul coup. Tout le reste perd une pièce.
! Bf5 | d3 arrive, et le cavalier cloué tombe.
> d3 | Il attaque.
? Nd6 | Recule en attaquant le fou. | Le cavalier, sur la colonne d. | Fou c4 touché. Les dames vont s'échanger : partie égale.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Bc4 Nxe4 O-O | Il roque et prépare Te1.
? Be7 | Bouche la colonne e. | Le fou, une seule case. | Pas de fantaisie : ...Fd6 semble actif, mais Te1 cloue le cavalier.
! Bd6 | Te1 cloue et gagne le cavalier : ...Fxh2+ ne suffit pas.
> Re1 | Il attaque le cavalier.
? Nd6 | Attaque son fou en reculant. | Sur la colonne d. | Puis petit roque, ...Ff5 : tu n'as rien sacrifié du tout.

# stafford-refus | Il ne prend pas en c6 : 4.Cf3 et 4.d4 | Tu récupères ton pion. Mais pas n'importe comment.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nf3 | Le recul prudent, un joueur sur dix.
? Nxe4 | Reprends e4. | Le cavalier roi. | Matériel égal. Le gambit est fini, la partie commence.
> d3 | Il chasse.
? Nf6 | Rentre. | D'où il vient. | Une Petroff où ton cavalier dame est déjà sorti : confortable.
> Be2 | Il se développe.
? d5 | Prends le centre. | Le pion d, deux cases. | ...Fd6, ...O-O, ...Te8 : le plan le plus simple du monde.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nf3 Nxe4 Qe2 | Il cloue le cavalier.
? Qe7 | Protège. | Dame devant le roi. | Si d3, le cavalier rentre et les dames s'échangent.
> d3 | Il attaque.
? Nf6 | Recule, l'esprit tranquille. | Vers f6. | Ta dame couvre e2 comme la sienne couvre e7. Égalité.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 d4 | Il garde son cavalier au centre.
? Qe7 | Attaque e5 et e4 ensemble. | La dame devant le roi. | Bien mieux que ...Cxe4, joué par tout le monde et puni par De2.
! Nxe4 | De2 ! et ton cavalier est cloué, sans bonne défense.
> Nxc6 | Il échange.
? Qxe4+ | Prends avec échec d'abord. | La dame. | Le cavalier c6 ne s'envole pas.
> Be2 | Il se couvre.
? dxc6 | Reprends maintenant. | Le pion d. | Pion rendu. Ta dame est exposée : rentre-la bientôt en g6 ou d5.
q Contre 4.d4, pourquoi pas 4...Cxe4 ? | 5.De2 et le cavalier e4 est attaqué, avec ton roi derrière. Le même clouage revient dans toute la Petroff.
+ 5.De2 cloue et gagne du matériel
- 5.Cxf7 fait mat
- 5.dxc5 gagne un pion

# stafford-autrement | S'il joue autre chose : 4.Cxf7, 5.d4, 6.Fe3, 6.h3 | Les fautes et les demi-fautes, avec la réponse.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxf7 | Il confond avec un gambit blanc. C'est un simple don.
? Kxf7 | Accepte. | Le roi. | Un cavalier contre un pion. ...d5 vient ensuite boucher la diagonale c4.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d4 | Il veut tout le centre et oublie e4.
? Nxe4 | Mange. | Le cavalier. | Le pion revient gratuitement.
> Bd3 | Il attaque le cavalier et tend un piège.
? Nf6 | Rentre, sans prendre d4. | Vers f6. | Égalité, et tes pièces sortent aussi vite que les siennes.
! Qxd4 | Gourmand ! De2 et ton cavalier e4 est en difficulté sur la colonne.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be3 | Il échange ton meilleur fou. Bonne idée, mauvaise structure.
? Bxe3 | Échange. | Le fou c5. | Ses pions e sont doublés et le roque blanc perd son pion f.
> fxe3 | Il reprend.
? Qd6 | Vise h2 et les cases noires. | La dame, une case devant. | ...h5, ...Cg4 et le grand roque. Tu as presque tout ton pion en activité.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 h3 | Il interdit ...Cg4. En blitz, tente ta chance.
? Bxf2+/Qe7/Be6 | Sors son roi. | Le fou se jette sur f2. | Pas correct, mais une seule case sauve le roi blanc : Rf3 !
> Kxf2 | Il prend.
? Nxe4+ | Encore un échec. | Le cavalier. | dxe4 perdrait la dame d1. Il doit bouger son roi.
> Ke1 | Le réflexe : rentrer à la maison. C'est perdu.
? Qh4+ | La dame entre. | Tout au bord. | g3 est forcé.
> g3 | Il se couvre.
? Qxg3+ | Prends. | La dame. | Le roi n'a plus que e2.
> Ke2 | Forcé.
? Qf2# | Mat ! | Une case à côté. | Mat au dixième coup. Avec 8.Rf3, il gardait sa pièce : à réserver au blitz.
* happy

# stafford-solide | Quand il connaît : f3, h3, c3 | Un jeu de position avec un pion de moins. Où vont les pièces ?
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 f3 | Il ferme g4 et protège e4. Le bon réflexe.
? Nh5 | Vise g3 et libère le pion f. | Le cavalier au bord. | f3 affaiblit g3 et la diagonale g1-a7. Menace : ...Dh4+.
> g3 | Il couvre h4.
? f5 | Ouvre la partie. | Le pion f, deux cases. | Il lui faut de l'air avant de roquer : attaque avant.
> Qe2 | Il protège.
? f4 | Avance encore. | Le pion f. | Lignes ouvertes contre un roi au centre. Tu n'as pas égalisé, tu as des chances.
@ e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 h3 | L'autre bon coup. Voici la façon sérieuse de répondre.
? Qe7/Be6 | Prépare le grand roque. | La dame devant le roi. | ...Fe6, ...O-O-O, puis ...Cd7-e5 et ...f5 : ouvre la partie avant qu'il ait fini de se ranger.
> Be2 | Il se développe.
? Be6 | Le dernier avant le roque. | Le fou c8. | Tour en d8, tour en e8, et tu pousses f5. Voilà un vrai plan.
> O-O | Il roque.
? O-O-O | Roque de l'autre côté. | Le grand roque. | Maintenant tes pions g et h peuvent courir vers son roi.
q Que vaut le Stafford contre quelqu'un qui le connaît ? | 5.d3 et 6.c3, 6.f3 ou 6.h3 lui donnent près de deux pions au moteur. Une cuvée de fête : en blitz oui, en tournoi non.
+ Peu : un pion de moins, à garder pour le blitz
- Autant que la Petroff normale
- Il gagne par force s'il est bien joué
`,
);

const latvian = opening(
  {
    id: "latvian",
    title: "Le gambit letton en profondeur",
    description: "1.e4 e5 2.Cf3 f5 : le gambit du roi avec les Noirs. La grande ligne, 4.Cc4, la folie de 3.Fc4, et toutes les réponses des amateurs.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 f5",
  },
  `
# latvian-idea | L'idée et la grande ligne | Une colonne f, une dame active, un pion en e4 : ce que tu gagnes et ce que tu risques.
> e4 e5 Nf3 | Il attaque e5. D'ordinaire on le défend.
? f5 | Attaque e4 sans défendre e5. | Le pion f, deux cases. | Un gambit du roi avec un coup de retard. C'est tout le problème, et tout le charme.
> Nxe5 | La meilleure réponse.
? Qf6 | Attaque le cavalier et couvre h5... presque. | La dame sort. | Elle protège g6 : l'échec Dh5+ ne marche plus. Elle visera e4 et g2.
> d4 | Il soutient le cavalier.
? d6 | Chasse-le. | Le petit pion d. | Il doit bouger une troisième fois.
> Nc4 | La bonne case.
? fxe4 | Reprends le pion. | Le pion f. | Matériel égal. Ton pion e4 gêne f3, la case naturelle de son cavalier.
> Nc3 | Il attaque e4.
? Qg6 | Protège e4 et vise g2. | La dame, une case. | Son fou f1 est cloué à la défense de g2.
* g:g6g2 y:e4
> f3 | Il casse la pointe.
? exf3 | Prends. | Le pion e. | Tu ouvres la colonne f pour ta tour.
> Qxf3 | Il reprend et devance ton développement.
? Nc6/Nf6 | Développe en attaquant d4. | Le cavalier dame. | ...Fg4 suit, puis ...O-O-O. Il est mieux, mais chaque pièce noire a une case.
q Pourquoi la dame en f6, si tôt ? | Après 3...d6 ou 3...Cc6, Dh5+ fait mal car le pion f a quitté sa case. La dame f6 tient g6 et attaque e5.
+ Elle tient g6 contre Dh5+ et attaque e5
- Elle menace mat en f2
- Elle prépare le petit roque

# latvian-plans | Où vont les pièces | 6.Fe2, 6.De2 et 6.Fe3 : le même plan contre tous.
@ e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Be2 | Un joueur sur trois. Il prépare Fh5+.
? Nc6/Qd8 | Attaque d4. | Le cavalier dame. | Ton roi ira à l'aile dame ; d'ici là, fais-lui jouer des coups de pions.
> d5 | Il chasse.
? Ne5 | Au centre. | Le cavalier avance. | Il bloque la colonne e et propose l'échange du cavalier c4, son meilleur.
> O-O | Il roque.
? Nxc4/Be7 | Échange. | Le cavalier. | Moins de pièces blanches actives : ton roi respire.
> Bxc4 | Il reprend.
? Be7 | Prépare ...Cf6 et le roque. | Le fou, une case. | Le pion e4 te donne de l'espace. Si tu roques, tu es sorti d'affaire.
@ e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 Qe2 | Il attaque e4 avec la dame.
? Nf6 | Protège en développant. | Le cavalier roi. | Sa dame bouche son fou f1 : g2 et f1 restent bloqués.
> Bg5 | Il attaque ton défenseur... en oubliant ta dame.
? Qxg5 | Regarde bien la colonne g. | La dame descend d'une case. | Un fou gratuit. Depuis g6, elle surveille toute la colonne : on l'oublie sans cesse.
> Nxe4 | Il espère une fourchette.
? Nxe4 | Prends. | Le cavalier. | La dame g5 n'est plus attaquée.
> Qxe4+ | Il reprend avec échec.
? Qe7 | Propose l'échange. | La dame, devant ton roi. | Quand on a une pièce de plus, on échange les dames et on respire.
q Après ...fxe4, quel pion blanc t'arrange le plus ? | S'il ne joue jamais f3, ton pion e4 reste une épine qui prive ses pièces de f3 et d3. C'est pour cela que 7.f3 est critique.
+ Un pion f resté en f2 : ton e4 le paralyse
- Un pion en h3
- Un pion en a4

# latvian-nc4 | 4.Cc4 : la réponse des connaisseurs | Sans d4, il garde tout son temps. Apprends la suite.
@ e4 e5 Nf3 f5 Nxe5 Qf6 Nc4 | Il recule avant d'être chassé. Le meilleur coup du moteur.
? fxe4 | Reprends. | Le pion f. | Matériel égal.
> Nc3 | Il attaque e4.
? Qf7 | Vise le cavalier c4. | La dame recule d'une case. | Elle prépare ...d5 : si Cxe4 tout de suite, ...d5 fait fourchette.
> Ne3 | Il se retire et regarde d5.
? c6 | Prépare ...d5. | Le petit pion c. | Ton centre contre son pion : il va reprendre e4, tu auras des temps.
> Nxe4 | Il se sert.
? d5 | Attaque le cavalier. | Le pion d, deux cases. | Le centre est à toi, et il doit rejouer son cavalier.
> Ng5 | Il attaque ta dame.
? Qf6 | Recule en attaquant à ton tour. | Une case devant. | Le cavalier g5 est en l'air : il doit encore bouger.
> Nf3 | Il rentre. Compte ses coups de cavalier !
? Bd6 | Développe. | Le fou f8. | Un pion de moins, du centre et du temps : ...Ce7, ...O-O et la colonne f.
@ e4 e5 Nf3 f5 Nxe5 Qf6 Nc4 fxe4 Nc3 Qf7 Ne3 c6 d3 | L'autre façon : il ouvre le jeu.
? exd3 | Échange. | Le pion e. | Le laisser prendre en e4 serait pire.
> Bxd3 | Il se développe.
? d5 | Ferme la porte au cavalier. | Le pion d, deux cases. | ...Fd6, ...Ce7, ...O-O. Il a un temps d'avance, pas plus.
q Que vaut le letton dans cette ligne ? | Le moteur donne un pion et demi aux Blancs, et ton roi reste fragile. En partie longue contre un joueur préparé, choisis autre chose.
+ Les Blancs sont nettement mieux
- C'est égal
- Les Noirs gagnent par force

# latvian-reculs | Il se trompe au quatrième coup | 4.Cf3, 5.Cf3 et 4.Dh5+ : trois idées naturelles, trois cadeaux.
@ e4 e5 Nf3 f5 Nxe5 Qf6 Nf3 | Il rentre à la maison.
? fxe4 | Prends en le chassant. | Le pion f. | Le cavalier va jouer un quatrième coup.
> Qe2 | Il cloue e4.
? Qe7 | Protège. | La dame, en face de la sienne. | Le cavalier f3 reste en prise : tu es déjà un peu mieux.
> Nd4 | Il s'enfuit.
? Nc6 | Développe en l'attaquant. | Le cavalier dame. | Toutes tes pièces sortent avec gain de temps.
@ e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nf3 | La même erreur, un coup plus tard.
? fxe4 | Prends. | Le pion f. | Le cavalier est attaqué, et d4 n'a plus de défenseur.
> Nfd2 | Un triste recul.
? Qxd4 | Ramasse le pion. | La dame. | Il reprendra e4, et c'est l'égalité : tu as effacé tout le retard du gambit.
@ e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nf3 fxe4 Ng5 | Il attaque e4 au lieu de reculer.
? d5 | Soutiens. | Le pion d, encore une case. | ...h6 va demander ses papiers à ce cavalier.
@ e4 e5 Nf3 f5 Nxe5 Qf6 Qh5+ | Il se croit contre 3...Cc6.
? g6 | Pare et attaque la dame. | Le pion g. | Ta dame f6 garde g6 une deuxième fois. C'est toute la différence.
> Nxg6 | Il suit sa recette : le pion h serait cloué devant la tour.
? hxg6 | Prends quand même ! | Le pion h. | Ta dame f6 garde h8 par la grande diagonale. La recette ne marche pas.
* g:f6h8
> Qxh8 | Il mange la tour sans regarder.
? Qxh8 | Présente l'addition. | La dame, au bout de la diagonale. | Dame contre tour et cavalier rendus : la partie est finie.
* happy

# latvian-bc4 | 3.Fc4 fxe4 4.Cxe5 Dg5 : la folie | La variante la plus sauvage. Il faut la connaître par cœur, sinon l'éviter.
@ e4 e5 Nf3 f5 Bc4 | Il ignore ton gambit et vise g8.
? fxe4 | Prends. | Le pion f. | Le cavalier est attaqué : il doit sauter dans la bagarre.
> Nxe5 | Il menace f7 et Dh5+.
? Qg5/d5 | Attaque deux choses. | La dame, droit sur g5. | Le cavalier e5 et le pion g2 sont touchés.
! Nf6 | Trop calme : Cf7 ! et la tour h8 est perdue.
> d4 | Il protège et attaque ta dame.
? Qxg2 | Prends g2. | La dame plonge. | La tour h1 est la suivante. Mais ton roi va voyager.
> Qh5+ | Il lance l'attaque.
? g6 | Le seul coup. | Le pion g. | Tout le reste perd tout de suite.
> Bf7+ | Il s'invite.
? Kd8 | Écarte-toi. | Le roi vers l'aile dame. | Le fou est imprenable : le cavalier e5 le protège.
> Bxg6 | Il coupe et menace partout.
? Qxh1+ | Prends la tour avec échec. | La dame, dans le coin. | Un échec d'abord : tu gagnes le temps qui manque.
> Ke2 | Il monte.
? Qxc1 | Prends encore, sans trembler. | La dame, le long de la première rangée. | Tu empêches Fg5+. Après Cf7+ Re8, le moteur dit : égalité ! Tu as de quoi rendre.
q Que retenir de cette variante ? | Un coup de travers et c'est mat, pour l'un comme pour l'autre. Si tu n'aimes pas calculer, joue 4...d5.
+ C'est équilibré si on la connaît, perdu sinon
- Les Noirs gagnent toujours
- C'est une variante calme

# latvian-bc4-d5 | 3.Fc4 fxe4 4.Cxe5 d5 | L'autre voie : fermer la diagonale et rendre la tour.
@ e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 d5 Qh5+ | Il donne l'échec prévu.
? g6 | Pare. | Le pion g. | Forcé. La suite l'est aussi.
> Nxg6 | Il sacrifie.
? hxg6 | Prends. | Le pion h. | Ici la dame n'est plus en f6 : il faut accepter de perdre la tour.
> Qxh8 | Il l'a prise. Deuxième choix : Dxg6+, on le verra.
? Kf7 | Protège g8 et libère le fou. | Le roi monte d'une case. | ...Fg7 va enfermer la dame blanche dans le coin.
> Bb3 | Il sauve son fou.
? Bg7 | Attaque la dame. | Le fou f8. | Elle a mangé, elle doit digérer : une seule case, h7.
> Qh7 | Forcé.
? Be6 | Développe. | Le fou c8. | ...Cd7-f8 et la dame est chassée encore. Il a la qualité, tu as tous les temps : égalité.
@ e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 d5 Qh5+ g6 Nxg6 hxg6 Qxg6+ | Il préfère l'échec à la tour.
? Kd7 | Va vers l'aile dame. | Le roi en diagonale. | Une pièce entière d'avance contre deux pions et une attaque.
> Bxd5 | Il en prend un troisième.
? Qf6 | Propose l'échange des dames. | La dame, une case en biais de d8. | Sans les dames, son attaque s'éteint et ta pièce de plus compte. Sinon, ...Cc6 et ...Cge7.
@ e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 d5 Bb3 | S'il recule au lieu de donner l'échec.
? Qg5 | Attaque le cavalier et g2. | La dame sort. | Maintenant sans danger pour toi : tu es gagnant.
* g:g5e5 g:g5g2 happy

# latvian-exf5-suite | 3.exf5 e4 : les quatre cases du cavalier | La réponse la plus fréquente. 4.Cd4, 4.Ce5, 4.Cg1, 4.De2.
@ e4 e5 Nf3 f5 exf5 e4 Nd4 | Une fois sur deux, il saute ici.
? Nf6/Qf6 | Couvre h5. | Le cavalier roi. | Toujours ce coup d'abord : sans lui, Dh5+ gâche tout.
! d5 | Dh5+ ! et ton roi part se promener en e7.
> Nc3 | Il se développe.
? Nc6/c5 | Attaque le cavalier. | Le cavalier dame. | S'il échange, dxc6 ouvre ton fou c8 sur f5.
> Nxc6 | Il échange.
? dxc6 | Reprends vers f5. | Le pion d. | Le pion f5 est faible, ton pion e4 le paralyse. Presque égal.
@ e4 e5 Nf3 f5 exf5 e4 Ne5 | Il s'installe devant.
? Nf6 | Couvre h5. | Le cavalier roi. | Dh5+ était la seule raison de ce saut.
> Bc4 | Il vise f7. Un faux pas : Fe2 était mieux.
? d5 | Repousse. | Le pion d, deux cases. | Diagonale fermée, fou attaqué.
> Be2 | Il recule.
? Bxf5 | Reprends ton pion. | Le fou c8. | Tout est rendu, et ton centre vaut mieux que le sien.
@ e4 e5 Nf3 f5 exf5 e4 Ng1 | Il rentre à l'écurie.
? Nf6/Qf6 | Développe. | Le cavalier roi. | ...d5 et ...Fxf5 suivent. Il a un pion, et pas une pièce dehors.
@ e4 e5 Nf3 f5 exf5 e4 Qe2 Qe7 Nd4 Nc6 Nxc6 dxc6 Nc3 | Après l'échange, il attaque e4.
? Bxf5 | Reprends en protégeant. | Le fou c8. | Matériel égal, grand roque prêt : c'est toi qui es bien.

# latvian-autrement | S'il joue autre chose : 3.d3, 3.d4, 3.Cc3 | Les coups de développement des amateurs.
@ e4 e5 Nf3 f5 d3 | Il soutient e4 tranquillement. Un joueur sur dix.
? Nc6/d6 | Défends e5. | Le cavalier dame. | Le gambit est refusé : ne prends pas en e4, tu lui ouvrirais e5.
! fxe4 | Cxe5 ! et ton roi est en courant d'air.
> d4 | Il réagit au centre.
? fxe4 | Maintenant, prends. | Le pion f. | Il a perdu un temps avec son pion d : tout change.
> Nxe5 | Il se place.
? Nf6 | Couvre h5. | Le cavalier roi. | ...d6 va chasser l'intrus. Partie égale et vivante.
@ e4 e5 Nf3 f5 d4 | Il ouvre le centre.
? fxe4 | Prends. | Le pion f. | Le cavalier f3 est attaqué.
> Nxe5 | Il avance.
? Nf6 | Couvre h5. | Le cavalier roi. | Le même coup clé que partout ailleurs.
> Bg5 | Il cloue.
? Be7 | Décloue et prépare le roque. | Le fou, une case. | ...O-O, ...d6 et la colonne f est à toi.
@ e4 e5 Nf3 f5 Nc3 | Il développe et protège e4.
? Nf6/Nc6 | Développe aussi. | Le cavalier roi. | Un gambit du roi refusé, couleurs inversées.
> exf5 | Il prend enfin.
? Nc6 | Défends e5. | Le cavalier dame. | Tu n'as plus ...e4 ? Si : il reste dans l'air dès que d4 n'est pas joué.
> d4 | Il s'en occupe.
? exd4 | Échange. | Le pion e. | ...Fc5, ...O-O, et la tour f8 reprendra f5. Il est mieux, sans plus.
@ e4 e5 Nf3 f5 Nxe5 Nc6 | Pour finir : 3...Cc6, un piège à la mode. Que risques-tu ?
q Quel est le coup que tu crains ? | Dh5+ g6 Cxg6 : tu perds un pion et la tour h8 est attaquée. Avec 3...Df6, rien de tout cela. Reste sur la grande ligne.
+ 4.Dh5+, qui gagne du matériel
- 4.Cc3, tranquille
- 4.f3, solide
`,
);

const elephant = opening(
  {
    id: "elephant",
    title: "Le gambit éléphant en profondeur",
    description: "1.e4 e5 2.Cf3 d5 : charger au centre au deuxième coup. 3...e4, 3...Fd6, 3.Cxe5 et les réponses timides.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 d5",
  },
  `
# elephant-idea | L'idée : 3.exd5 e4 | Donner d5 pour chasser le cavalier et sortir avant lui.
> e4 e5 Nf3 | Il attaque e5.
? d5 | Charge au centre au lieu de défendre. | Le pion d, deux cases. | L'éléphant. Deux pions noirs sont attaqués : il doit choisir lequel, et chaque choix te donne un temps.
> exd5 | Six joueurs sur dix.
? e4/Bd6 | Chasse le cavalier. | Le pion e avance. | Il perd le temps que tu cherchais. C'est l'idée la plus incisive.
> Qe2 | La meilleure réponse : il cloue e4 au roi.
? Nf6 | Développe et défends e4. | Le cavalier roi. | Sa dame en e2 enferme le fou f1. Voilà ta compensation.
> d3 | Il attaque e4 une troisième fois.
? Qxd5 | Récupère d5 en soutenant e4. | La dame. | Matériel égal pour l'instant. e4 tombera, mais tes pièces sortent vite.
> Nc3 | Il attaque la dame.
? Bb4 | Cloue ce cavalier au lieu de reculer. | Le fou f8. | Ta dame n'est plus attaquée : le cavalier ne peut plus prendre.
* r:b4e1
q Pourquoi ne pas reprendre d5 tout de suite, au 3e coup ? | Dans la scandinave aussi, ...Dxd5 perd un temps sur Cc3. Ici tu as en plus e5 en prise. Pousse e4 d'abord.
+ Cc3 attaque ta dame avec gain de temps
- La dame serait perdue
- C'est interdit par la règle

# elephant-nc3 | 4.De2 Cf6 5.Cc3 : le gambit accepté | Un pion de moins, un roque de plus.
@ e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 Nc3 | Il ajoute un attaquant sur e4.
? Be7 | Laisse e4 et prépare ton roque. | Le fou, une seule case. | La colonne e va s'ouvrir, et c'est son roi à lui qui est encore dessus.
> Nxe4 | Il prend.
? O-O | Roque avant tout. | Le petit roque. | Maintenant ...Te8 menace sa dame et son roi alignés.
* r:f8e8 r:e8e2
> Nxf6+ | Il échange pour souffler.
? Bxf6 | Reprends vers le centre. | Le fou. | Le fou f6 regarde b2, ta tour arrive en e8.
> d4 | Il ferme ta diagonale.
? Qxd5 | Reprends le pion. | La dame au centre. | Un pion de moins, mais lui n'a pas roqué. ...Te8, ...Ff5, ...Cc6 : chaque coup gagne du temps.
@ e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 Ng5 | Il attaque e4 avec le cavalier.
? Be7 | Développe toujours. | Le fou, une case. | Même recette : roque d'abord.
> Nxe4 | Il prend.
? Nxd5/O-O | Reprends d5. | Le cavalier. | Ses pièces en e2 et e4 seront clouées par ...Te8. Le moteur dit égal.
q Qu'est-ce qui compense le pion dans ces lignes ? | Sa dame en e2 bloque son fou et se trouve face à son roi. Ta tour en e8 le lui rappellera à chaque coup.
+ La colonne e et le retard de son aile roi
- Une attaque sur a2
- Un pion passé

# elephant-reculs | Le cavalier s'enfuit : 4.Cd4, 4.Ce5, 4.Cg1 | Les réponses naturelles, et déjà l'égalité.
@ e4 e5 Nf3 d5 exd5 e4 Nd4 | Un amateur sur cinq fait ce saut.
? Qxd5 | Reprends en attaquant le cavalier. | La dame. | Maintenant elle gagne un temps au lieu d'en perdre.
> Nb5 | Il vise c7.
? Qd7 | Garde c7 calmement. | La dame recule de deux cases. | Trois coups de cavalier pour rien. ...a6 va encore le chasser.
> N5c3 | Il rentre.
? Nf6 | Soutiens e4. | Le cavalier roi. | Il n'a que ce cavalier dehors, et il bouche l'autre. Tu es bien.
@ e4 e5 Nf3 d5 exd5 e4 Ne5 | Il s'avance au lieu de reculer.
? Qxd5 | Même réponse : reprends en attaquant. | La dame. | Le cavalier e5 est en l'air.
> d4 | Il le défend.
? exd3 | Prends en passant. | Le pion e. | Sinon le cavalier serait installé pour longtemps.
> Nxd3 | Il reprend.
? Nf6 | Développe. | Le cavalier roi. | Égalité parfaite : ...Cc6, ...Ff5, ...O-O-O.
@ e4 e5 Nf3 d5 exd5 e4 Ng1 | Il rentre à l'écurie.
? Qxd5 | Reprends. | La dame. | Rien n'est développé chez lui.
> Nc3 | Il attaque ta dame.
? Qe6/Qe5 | Protège e4. | Trois cases vers l'aile roi. | Ton pion e4 le gêne partout. Si d4, exd3 est un échec à la découverte.

# elephant-bd6 | 3...Fd6 : la version solide | Garder e5 et construire. Un pion de moins, mais aucun trou.
@ e4 e5 Nf3 d5 exd5 | Si tu préfères construire plutôt que chasser.
? Bd6/e4 | Protège e5 et prépare ton roque. | Le fou f8. | ...f5 et ...e4 viendront plus tard, avec tout le monde derrière.
> d4 | La réaction la plus forte.
? e4 | Avance maintenant. | Le pion e. | Le cavalier doit encore bouger, et ton fou d6 regarde h2.
> Ne5 | Il s'installe.
? Nf6 | Attaque d5. | Le cavalier roi. | Pas de prise en e5 : tu perdrais ton bon fou.
> Bb5+ | L'échec le plus gênant.
? Nbd7/Bd7 | Interpose en attaquant e5. | Le cavalier dame. | Si Cxd7, Fxd7 et tu as la paire de fous. ...O-O ensuite.
@ e4 e5 Nf3 d5 exd5 Bd6 Nc3 | Le développement naturel, un joueur sur deux.
? Nf6 | Attaque d5. | Le cavalier roi. | Et ...O-O arrive.
> Bb5+ | Il échange pour garder le pion.
? c6 | Rends la partie ouverte. | Le petit pion c. | Tu donnes un pion, mais un vrai gambit de développement commence.
> dxc6 | Il prend.
? Nxc6 | Développe en reprenant. | Le cavalier. | ...O-O, ...Fg4, ...e4 : trois pièces prêtes à attaquer.
@ e4 e5 Nf3 d5 exd5 Bd6 Bc4 | Il protège d5 par le fou.
? Nf6/e4 | Attaque-le encore. | Le cavalier roi. | ...O-O puis ...c6 pour tout ouvrir.
> d3 | Il consolide.
? O-O | Roque. | Le petit roque. | Tes tours iront en e8 et d8. ...h6 empêchera Fg5, ...c6 ouvrira le jeu.

# elephant-nxe5 | 3.Cxe5 : l'autre pion | Un joueur sur cinq prend ici. Réponds par le fou.
@ e4 e5 Nf3 d5 Nxe5 | Il prend e5 et laisse e4 en prise.
? Bd6/dxe4 | Attaque le cavalier. | Le fou f8. | Il doit choisir entre son cavalier et son pion.
> d4 | Il défend le cavalier.
? dxe4 | Reprends ton pion. | Le pion d. | Matériel égal.
> Bc4 | Il vise f7. Le meilleur coup.
? Bxe5 | Échange l'attaquant de f7. | Le fou d6. | Ne laisse pas Cxf7 dans l'air.
> Qh5 | Le coup malin : double attaque sur f7 et e5.
? Qe7 | Garde les deux. | La dame devant le roi. | Tout tient. Il reprend une pièce, tu gardes un pion d'espace.
> Qxe5 | Il récupère la pièce.
? Qxe5 | Échange les dames. | La dame. | Son attaque s'éteint.
> dxe5 | Il reprend.
? Nc6 | Attaque e5. | Le cavalier dame. | Il a la paire de fous, toi un jeu sain. Un peu moins bien, sans danger.
@ e4 e5 Nf3 d5 Nxe5 Bd6 exd5 | Le glouton prend l'autre pion.
? Bxe5 | Mange la pièce. | Le fou. | Il a oublié que son cavalier n'était plus défendu.
> Qe2 | Il cloue le fou, avec un petit espoir.
? Qe7 | Protège. | La dame devant le roi. | S'il joue f4 ou d4, le fou part avec un temps. Une pièce entière.
* happy

# elephant-piege | 3.Cxe5 dxe4 4.Fc4 Dg5 : le piège | Une bouteille à ouvrir en blitz seulement.
@ e4 e5 Nf3 d5 Nxe5 dxe4 Bc4 | Il vise f7 sans voir g2.
? Qg5 | Attaque e5 et g2. | La dame sort. | Le même piège que dans le Blackburne : l'appât est en f7.
> Nxf7 | Tous les amateurs mordent : fourchette sur la tour !
? Qxg2 | Ignore la tour. | La dame en g2. | La sienne tombe avant la tienne.
> Rf1 | Il sauve sa tour.
? Bg4 | Attaque sa dame. | Le fou c8. | Si f3, exf3 et ton pion devient un monstre. Ta tour h8 peut attendre.
@ e4 e5 Nf3 d5 Nxe5 dxe4 Bc4 Nh6 | La réponse sérieuse : défendre f7 sans fantaisie.
> d4 | Il soutient son cavalier.
? Nd7 | Attaque ce cavalier. | Le cavalier dame. | Échange-le, puis développe. Il reste mieux d'un pion au moteur, sans attaque.
q Que se passe-t-il si, après 4...Dg5, il joue 5.Fxf7+ ? | 5.Fxf7+ Re7 6.d4 ! attaque ta dame : il est très bien. Le piège ne marche que contre 5.Cxf7.
+ Il est bien mieux après 6.d4
- Tu gagnes le fou
- C'est mat en deux

# elephant-autrement | S'il joue autre chose : 3.d3, 3.d4, 3.Cc3 | Les coups qui refusent : tu as déjà égalisé.
@ e4 e5 Nf3 d5 d3 | Il soutient e4. Prudent.
? dxe4/Nc6/Nf6 | Prends. | Le pion d. | Il va perdre le roque ou un temps.
> dxe4 | Il reprend.
? Qxd1+ | Échange les dames. | La dame. | Son roi doit reprendre : plus de roque.
> Kxd1 | Forcé.
? Nf6 | Attaque e4. | Le cavalier roi. | Et e5 ? S'il prend, ...Cxe4 menace f2. Égalité, avec un roi blanc mal logé.
@ e4 e5 Nf3 d5 d4 | Tout le centre explose.
? exd4/Nf6/dxe4 | Prends d4. | Le pion e. | On va tout échanger.
> Qxd4 | Il reprend de la dame.
? Nf6 | Développe en attaquant e4. | Le cavalier roi. | Pas ...Cc6 tout de suite : Fb5 clouerait.
> exd5 | Il prend.
? Qxd5 | Reprends. | La dame. | Partie symétrique, calme. Rien à craindre.
@ e4 e5 Nf3 d5 Nc3 | Il protège e4, mais ce cavalier va souffrir.
? d4 | Chasse-le. | Le pion d avance. | Gain de temps et d'espace : tu es déjà un peu mieux.
> Nd5 | Un quart des joueurs saute en avant. Erreur.
? c6 | Demande-lui où il va. | Le petit pion c. | Plus une case sûre : en b4, ton fou f8 l'attend. Une pièce gagnée.
* r:c6d5 r:f8b4 happy
@ e4 e5 Nf3 d5 Nc3 d4 Ne2 | Le bon recul.
? Nc6/f6 | Défends e5. | Le cavalier dame. | Centre avancé, pièces libres : ...Fe6, ...Dd7, grand roque.
q Que vaut l'éléphant ? | Contre 3.exd5 ou 3.Cxe5 bien joués, il est mieux d'un pion au moteur. Contre tout le reste, c'est toi qui es à l'aise.
+ Jouable en rapide, un pion de moins si l'autre connaît
- Meilleur que 2...Cc6
- Perdu en cinq coups
`,
);

const fromGambit = opening(
  {
    id: "from-gambit",
    title: "Le gambit From en profondeur",
    description: "1.f4 e5 ! La réponse qui fait trembler le Bird : menace de mat au cinquième coup, attaque Lasker et version positionnelle.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "f4 e5 fxe5 d6 exd6 Bxd6",
  },
  `
# from-idea | L'idée : la diagonale h4-e1 | Il a poussé f4. Son roi a un trou, on y entre.
> f4 | L'ouverture Bird. Il veut contrôler e5... et il a affaibli son roi.
? e5 | Attaque tout de suite. | Le pion e, deux cases. | Le gambit From. Sans pion f, la diagonale e1-h4 n'a plus de volet.
* r:h4e1
> fxe5 | Il accepte.
? d6 | Offre-lui un deuxième morceau. | Le petit pion d. | Tu ne veux pas le pion, tu veux ton fou en d6.
> exd6 | Il prend.
? Bxd6 | Développe en reprenant. | Le fou f8. | Tu menaces déjà mat ! Dh4+, g3, puis ça saute en g3.
* r:d8h4 r:d6g3
> Nf3 | Le bon coup : il couvre h4.
? g5/Nf6 | Chasse ce gardien. | Le pion g, deux cases. | L'attaque Lasker : ...g4 arrive et la case h4 se rouvre.
q Que menacent les Noirs après 4...Fxd6 ? | 5.Cc3 ? Dh4+ 6.g3 Fxg3+ 7.hxg3 Dxg3 mat. Beaucoup de joueurs de Bird l'ont appris à leurs dépens.
+ Dh4+ suivi d'une prise en g3 et mat
- La prise du pion a2
- Un échec en b4

# from-mat | Le mat de 5.Cc3 et ses cousins | Trois erreurs, trois exécutions.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nc3 | Il développe sans regarder h4.
? Qh4+ | Échec. | La dame au bord. | Aucune pièce ne peut s'interposer, sauf le pion g.
> g3 | Forcé.
? Qxg3+/Bxg3+ | Sacrifie la dame ! | Elle prend en g3. | Le fou suit derrière.
> hxg3 | Forcé.
? Bxg3# | Mat. | Le fou. | Le roi n'a aucune case. Mat au septième coup.
* happy
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 h3 | Il croit empêcher ...g4.
? Bg3# | Regarde le roi. | Le fou sur la diagonale. | Mat tout de suite ! h3 a enlevé la dernière défense de g3.
* happy
@ f4 e5 g3 | Il refuse par g3 : solide ? Voyons.
? exf4 | Prends. | Le pion e. | Et s'il reprend du pion g...
> gxf4 | Il reprend.
? Qh4# | Termine. | La dame au bord. | Le mat le plus court des échecs, ou presque.
* happy
@ f4 e5 fxe5 d6 e4 | Il soutient e5 par un pion.
? Qh4+ | Échec. | La dame au bord. | Toujours la même diagonale.
> g3 | Il se couvre.
? Qxe4+ | Prends avec échec. | La dame. | Le roi et la tour h1 sont sur ta route.
> Qe2 | Il s'interpose.
? Qxh1 | Ramasse la tour. | Au bout de la grande diagonale. | Une tour entière.

# from-lasker-g3 | 5...g5 6.g3 : la défense la plus sûre | Il ouvre une case en g2. Voici ton plan de pression.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 g3 | Il prépare Cg2 ou Fg2.
? g4 | Chasse quand même. | Le pion g avance. | Le cavalier part au bord.
> Nh4 | Au bord, loin du centre.
? Ne7/Be7 | Prépare ...Cg6. | Le cavalier roi, en e7. | Tu veux échanger son seul défenseur.
> d4 | Il prend le centre.
? Ng6 | Propose l'échange. | Vers g6. | S'il prend, ta colonne h s'ouvre.
> Nxg6 | Il échange.
? hxg6 | Reprends vers le centre. | Le pion h. | La tour h8 vise h2 sans avoir bougé.
* r:h8h2
> Qd3 | Il cherche un échec en e4.
? Nc6 | Développe et vise d4 et b4. | Le cavalier dame. | Puis ...De7, ...Ff5, ...O-O-O. Toutes tes pièces attaquent pour un pion.
q Dans cette ligne, où va ton roi ? | Ton aile roi est ta ligne d'attaque : pions partis, tour en h8. Le grand roque met aussi l'autre tour en d8.
+ À l'aile dame, par ...O-O-O
- En g8, par le petit roque
- Il reste en e8

# from-lasker-d4 | 5...g5 6.d4 : au centre | Il ignore ...g4. Finale ou sacrifice, à toi de savoir répondre.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 | Il prépare Ce5.
? g4 | Chasse. | Le pion g. | Il a deux cases : e5 ou g5.
> Ne5 | La bonne.
? Bxe5 | Échange. | Le fou. | Oui, ton bon fou. Mais il va perdre son roque.
> dxe5 | Il reprend.
? Qxd1+ | Échange les dames. | La dame. | Son roi doit reprendre et reste au centre.
> Kxd1 | Forcé.
? Nc6 | Attaque e5. | Le cavalier dame. | ...Fe6, ...O-O-O+, ...Cge7-g6 : e5 tombera et la partie est égale.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4 Ng5 | L'autre case. Le cavalier s'enferme.
? f5 | Coupe sa retraite. | Le pion f, deux cases. | ...h6 va le piéger. Il doit réagir tout de suite.
> e4 | Il ouvre pour ses pièces.
? h6 | Attaque-le. | Le petit pion h. | Il n'a pas de case de recul.
> e5 | Sa seule idée : attaquer ton fou.
? Be7 | Recule sans lâcher ta prise. | Une case en arrière. | Le cavalier est toujours perdu. Il aura deux pions et du jeu : reste prudent.
> Nh3 | Il essaie de fuir.
? gxh3 | Prends. | Le pion g. | Attention à Dh5+ : ton roi va en f8 et tout tient.

# from-lasker-fautes | 5...g5 : quand il se trompe | 6.e4, 6.e3 : deux coups naturels, un seul verdict.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 e4 | Il occupe le centre.
? g4 | Chasse. | Le pion g. | La diagonale h4-e1 va s'ouvrir.
> Nd4 | Le cavalier fuit.
? Qh4+ | Entre. | La dame au bord. | g3 ne marche plus : ...Fxg3+ suit.
> Ke2 | Le roi sort. Mauvais signe.
? g3 | Ajoute le pion à l'attaque. | Le pion g continue. | Dxe4+ et ...Fg4+ sont dans l'air. Il est perdu.
* r:h4e4 r:c8g4 happy
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 e4 g4 e5 | S'il contre-attaque au lieu de fuir.
? gxf3 | Prends le cavalier. | Le pion g. | Il attaque un fou, tu as déjà une pièce et la route vers son roi.
> exd6 | Il reprend une pièce.
? Qh4+ | Échec. | La dame au bord. | g3 et ...De4+ : la tour h1 tombe.
> g3 | Il se couvre.
? Qe4+ | Centralise avec échec. | La dame au centre. | Roi en e1, tour en h1, pion en f3 : rien ne tient.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 e3 | Il prépare une case en e2... pour son roi.
? g4 | Chasse. | Le pion g. | Comme toujours.
> Nd4 | Il va au centre.
? Qh4+ | Échec. | La dame. | Il peut encore répondre g3, mais alors ...Fxg3+.
> Ke2 | Il renonce au roque.
? Nf6 | Développe. | Le cavalier roi. | ...Cc6, ...Fd7, ...O-O-O : son roi en e2 n'a pas une minute de paix.

# from-nf6 | 5...Cf6 : la version posée | Tu gardes tes pions. L'attaque vient du cavalier et du pion h.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nf6 | Moins brutal que 5...g5, et plus facile à jouer.
> g3 | Il ferme la diagonale.
? O-O/h5 | Roque. | Le petit roque. | Tes tours vont en e8 et d8. Son pion de plus est en e2, en retard.
> Bg2 | Il se développe.
? Re8/c5/Nc6 | Occupe la colonne e. | La tour f8. | Le pion e2 est sa faiblesse : il ne pourra pas avancer facilement.
> O-O | Il roque.
? c5/Nc6 | Prends de l'espace. | Le pion c, deux cases. | ...Cc6, ...Fg4 : tu contrôles d4 et e4. Un pion pour toute la place.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nf6 d4 | Le coup de l'amateur : tout le centre.
? Ng4/c5 | Vise h2 et e3. | Le cavalier saute. | Il menace ...Fxh2 : si Cxh2, Dh4+ gagne.
* g:d6h2 r:d8h4
> Qd3 | Il défend et lorgne h7.
? c5 | Frappe d4. | Le pion c, deux cases. | Son centre tombe avant qu'il ne soit développé. Égalité, et tu as l'initiative.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nf6 d3 | Le coup timide.
? Ng4 | Saute. | Le cavalier. | ...Fxh2 ! est une vraie menace : si Cxh2, l'échec en h4 arrive.
> Nc3 | Il développe quand même.
? Bxh2 | Prends en h2. | Le fou. | Pion rendu, roque blanc détruit.

# from-ne5 | Il ne prend pas en d6 : 3.Cf3 et 3.d4 | Rendre le pion plutôt que d'ouvrir la diagonale.
@ f4 e5 fxe5 d6 Nf3 | Un joueur sur deux préfère développer.
? dxe5/Nc6 | Reprends le pion. | Le pion d. | S'il ne reprend pas e5, tu as déjà tout gagné.
> Nxe5 | Il prend.
? Bd6 | Attaque le cavalier. | Le fou f8. | La diagonale h2 et l'échec en h4 sont de nouveau là.
> Nf3 | Il rentre couvrir h4.
? Nf6 | Développe. | Le cavalier roi. | La même position que 5...Cf6, mais lui a perdu un temps et gardé... un pion.
> g3 | Il se protège.
? h5/O-O | Attaque g3. | Le pion h, deux cases. | ...h4 va ouvrir ta tour. C'est le plan simple contre g3 : souviens-t'en.
* r:h5h4
@ f4 e5 fxe5 d6 d4 | Il soutient e5.
? dxe5 | Prends. | Le pion d. | Il doit reprendre et perdre le roque.
> dxe5 | Il reprend.
? Qxd1+ | Échange. | La dame. | Le roi blanc reste au centre.
> Kxd1 | Forcé.
? Nc6 | Attaque e5. | Le cavalier dame. | ...Ff5, ...O-O-O+, ...Cge7-g6. Le pion revient, tu es mieux.

# from-refus | S'il joue autre chose au 2e coup | 2.e4, 2.d3, 2.Cf3, 2.e3 : le gambit refusé.
@ f4 e5 e4 | Il change d'avis : c'est devenu un gambit du roi !
? exf4/d5/Bc5 | Accepte. | Le pion e. | Joue ta défense habituelle au gambit du roi. Sinon, ...d5 est le Falkbeer.
@ f4 e5 d3 | Il protège e4 et ouvre son fou.
? exf4/Nc6 | Prends. | Le pion e. | Il devra perdre un temps de fou.
> Bxf4 | Il reprend.
? d5 | Occupe le centre. | Le pion d, deux cases. | ...Fd6 va échanger ce fou, et son aile roi reste percée.
@ f4 e5 Nf3 | Il attaque e5 et oublie son cavalier.
? e4 | Chasse-le. | Le pion e. | Un bon pion d'espace gratuit.
> Nd4 | Il va au centre.
? c5 | Chasse encore. | Le pion c, deux cases. | Il a joué trois coups de cavalier pour rien.
> Nb3 | Il recule encore.
? Nf6/d5 | Développe. | Le cavalier roi. | ...d5 suit : tu as tout le centre et l'avantage net.
@ f4 e5 e3 | Il défend f4 sans ambition.
? exf4/Nc6 | Ouvre. | Le pion e. | Sa colonne e s'ouvre devant son roi.
> exf4 | Il reprend.
? d5 | Prends le centre. | Le pion d. | ...Cf6, ...Fd6, ...O-O, ...Te8+ : tu attaques, il se défend.
q Que vaut le gambit From ? | Bien défendu (6.g3 ou 5...Cf6 6.g3), il garde un petit avantage. Mais c'est lui, le joueur de Bird, qui doit savoir ses coups.
+ Presque sain : un pion contre une vraie initiative
- Réfuté par 2.e4
- Gagnant par force
`,
);

const marshall = opening(
  {
    id: "marshall-attack",
    title: "L'attaque Marshall",
    description: "8...O-O et 9...d5 ! dans l'espagnole : un vrai pion contre une vraie attaque. Le gambit noir le plus respecté de tous.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5",
  },
  `
# marshall-idea | L'idée : 8...O-O et 9...d5 | Retiens l'ordre des coups : tout se joue sur un petit détail.
> e4 e5 Nf3 | Le jeu ouvert.
? Nc6 | Défends e5. | Le cavalier dame. | Classique.
> Bb5 | L'espagnole. Il jouera tranquillement... croit-il.
? a6 | Interroge le fou. | Le petit pion a. | Il garde la tension.
> Ba4 | Il la garde.
? Nf6 | Attaque e4. | Le cavalier roi. | Il roque presque toujours.
> O-O | Il roque.
? Be7 | Prépare ton roque. | Le fou, une case. | La variante fermée.
> Re1 | Il protège e4 et menace Fxc6 puis Cxe5.
? b5 | Chasse le fou. | Le pion b, deux cases. | Maintenant e5 est vraiment protégé.
> Bb3 | Il recule.
? O-O | Roque sans jouer ...d6. | Le petit roque. | Voilà le détail : ton pion d garde ses deux cases d'élan.
> c3 | Il prépare d4.
? d5 | Donne e5 pour l'initiative. | Le pion d, deux cases. | L'attaque Marshall. Il a pris un temps pour c3 : tu l'encaisses.
* r:d5e4
q Que gagnes-tu à roquer avant ...d6 ? | Avec ...d6 c'est l'espagnole fermée normale. En gardant le pion d en d7, tu peux ouvrir le centre d'un seul coup.
+ Tu peux jouer ...d5 en un seul coup
- Tu protèges mieux e5
- Tu évites le mat du berger

# marshall-pion | La ligne principale : jusqu'à ...Dh3 | Six coups à savoir par cœur. Ensuite, il doit trouver des seuls coups.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 | Il prend. Presque tout le monde.
? Nxd5 | Reprends. | Le cavalier roi. | e5 est maintenant en prise deux fois : c'est voulu.
> Nxe5 | Il accepte le gambit.
? Nxe5 | Échange. | Le cavalier dame. | Le seul défenseur de son aile roi disparaît.
> Rxe5 | Sa tour se promène seule.
? c6 | Soutiens d5 et attends. | Le petit pion c. | Le coup de la variante : ton cavalier d5 est solide, ...Fd6 va gagner un temps.
> d4 | Il se développe enfin.
? Bd6 | Chasse la tour. | Le fou e7. | Il vise h2. Cinq pièces blanches ne sont pas encore dans la partie.
* r:d6h2
> Re1 | Elle rentre.
? Qh4 | Menace mat en h2. | La dame au bord. | L'attaque commence.
> g3 | Le bon pion.
? Qh3 | Reste collée. | Une case devant. | Les cases blanches f3, g2, h3 n'ont plus de gardien. Ton fou c8 arrive en g4.
* r:c8g4 y:g2 y:f3

# marshall-plan | L'attaque : chaque pièce à sa place | ...Fg4, ...Tae8, ...Te6 et le pion f. Le plan que tu dois connaître.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3 Be3 | Il bouche la colonne e. Le coup principal.
? Bg4 | Attaque la dame et prends f3. | Le fou c8. | Il garde f3 et d1 : la dame doit bouger.
> Qd3 | Elle vient surveiller f1.
? Rae8 | Amène la dernière pièce. | La tour a8. | Toutes tes pièces jouent. Les tours vont servir à e6 et à la colonne f.
> Nd2 | Il se développe enfin.
? Re6/f5 | Vise h6. | La tour monte de deux cases. | ...Th6 attaquera h2. L'autre plan, tout aussi bon : ...f5-f4 tout de suite.
* r:e6h6
> Qf1 | Il propose l'échange des dames. C'est sa défense.
? Qh5 | Refuse ! | La dame recule d'une rangée. | Sans dames, tu es juste un pion de moins. Elle garde la diagonale vers e2 et d1.
q Quelle est la règle d'or de cette attaque ? | Le pion en moins ne compte pas tant que son roi est sous pression. Un échange de dames sans compensation, et il compte.
+ Garder les dames
- Récupérer le pion au plus vite
- Avancer le pion a

# marshall-h3 | 14.h3 ? et la faute au bon moment | Il pousse le mauvais pion : le sacrifice à connaître.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 h3 | Le réflexe : chasser rien du tout et garder g3.
? Bxh3 | Fais sauter le verrou. | Le fou c8, tout droit en h3. | S'il prend, la dame entre et le mat suit.
* r:h4h3 r:d6h2 happy
> gxh3 | Il accepte.
? Qxh3 | Entre. | La dame. | Menace : ...Fh2+, ...Fg3+ et mat en f2.
> Re4 | Il cherche Th4. Trop tard d'un coup.
? Bh2+ | Le fou d'abord. | En h2, devant ta dame. | Un va-et-vient de fou : retiens-le, il gagne des dizaines de parties.
> Kh1 | Forcé.
? Bg3+ | Recule à la découverte. | Le fou, une case en arrière. | L'échec vient de ta dame, et le fou vise maintenant f2.
> Kg1 | Forcé.
? Qh2+ | Entre. | La dame devant le roi. | Le fou g3 la protège.
> Kf1 | La seule case.
? Qxf2# | Mat. | Le pion f2. | Dame protégée par le fou : le roi n'a plus rien.
* happy
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 e4 | Une curiosité : 10...e4, au lieu de 10...Cxd5. Un piège à éviter.
q Que répond un blanc bien réveillé ? | 11.dxc6 exf3 12.g3 ! et ton attaque tombe à côté, avec un pion de moins. Reste sur 10...Cxd5.
+ 11.dxc6 exf3 12.g3, et il est mieux
- 11.Te3, et il perd
- 11.h3, sans danger

# marshall-re4 | 15.Te4 et 13.Te2 : les défenses modernes | Il refuse de s'enfermer. Réponds avec calme.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3 Re4 | Sa tour veut chasser ta dame par Th4.
? g5 | Interdis h4. | Le pion g, deux cases. | Un coup laid et profond : la case h4 est prise, et il y a un piège.
> Bxg5 | Il tombe dedans.
? Qf5 | Double attaque. | La dame recule de deux cases. | La tour e4 et le fou g5 sont touchés. Une pièce tombe.
* g:f5e4 g:f5g5 happy
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re2 | Elle s'arrête en e2 pour surveiller g2 et h2.
? Bg4/Bf5 | Attaque-la tout de suite. | Le fou c8. | Elle gêne sa propre dame : il doit affaiblir f3.
> f3 | Il chasse.
? Bf5 | Recule sur la bonne diagonale. | Le fou, une case en biais. | f3 bouche son roque et ouvre la diagonale g1-a7. Égalité.
q Que cherche 15.Te4 ? | Th4 forcerait l'échange ou la fuite de la dame. ...g5 ou ...Df5 évitent cela.
+ Chasser la dame par Th4
- Doubler les tours en e1
- Sacrifier en h7

# marshall-d3 | 12.d3 : la version discrète | Il garde e4 pour ses pièces. Attaque son pion d3.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d3 | Le pion s'arrête en d3 : il surveille e4.
? Bd6 | Chasse la tour, comme toujours. | Le fou. | Rien ne change pour ce coup.
> Re1 | Elle rentre.
? Bf5/Qh4 | Attaque d3. | Le fou c8. | Ici, pas besoin de foncer : d3 est faible.
> Nd2 | Il se développe.
? Nf4 | Un attaquant de plus sur d3. | Le cavalier. | Trois pièces contre un pion : il va tomber.
> Ne4 | Il se bouche la vue.
? Nxd3 | Reprends ton pion. | Le cavalier. | Matériel égal, et ton cavalier vit chez lui.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 Bxd5 | L'échange radical : il supprime ton cavalier.
? cxd5 | Reprends. | Le pion c. | Tu gagnes la paire de fous.
> d4 | Il bloque.
? Bd6 | Toujours le même temps. | Le fou. | La tour doit choisir sa case.
> Re3 | La case la plus solide : elle peut aller en h3 ou g3.
? Qh4/Qc7/f5 | Vise h2. | La dame au bord. | Fous de couleurs opposées et initiative : tu tiens la nulle sans effort, et tu peux gagner.

# marshall-refuse | Il refuse au centre : 10.d3, 9.d4, 9.d3 | Pas de pion, pas d'attaque... mais une partie facile.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 d4 | Il répond au centre par le centre.
? dxe4/Nxe4 | Prends. | Le pion d. | Le cavalier f3 est attaqué.
> Nxe5 | Il prend à son tour.
? Nxe5 | Échange. | Le cavalier. | Tout se simplifie.
> dxe5 | Il reprend.
? Qxd1 | Échange les dames, cette fois. | La dame. | Tu n'as rien sacrifié : la finale est égale.
> Bxd1 | Il reprend.
? Nd7 | Attaque e5. | Le cavalier recule d'un bond. | ...Cxe5 menace. Partie équilibrée.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 d3 | Il maintient e4 et refuse tout.
? dxe4 | Simplifie. | Le pion d. | Il a perdu un temps, c'est déjà égal.
> dxe4 | Il reprend.
? Qxd1 | Échange. | La dame. | Ses pièces sont en retard : ...h6, ...Fe6, ...Tfd8 et la colonne d est à toi.

# marshall-anti | Il évite le gambit : 8.a4, 8.h3, 8.d4 | Les « anti-Marshall ». Même réponse deux fois sur trois.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 | Il attaque b5 avant que tu joues ...d5.
? Bb7 | Protège a8 et vise e4. | Le fou c8. | ...d5 redevient possible au coup suivant.
> d3 | Il soutient e4.
? d6 | Construis tranquillement. | Le petit pion d. | Le gambit attendra : c'est une espagnole normale.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O h3 | Il empêche ...Fg4 d'avance.
? Bb7/d6 | Vise e4 encore. | Le fou c8. | Même coup que contre 8.a4 : une seule idée à retenir.
> c3 | Il croit pouvoir enfin construire.
? d5 | Voilà ton coup ! | Le pion d, deux cases. | La Marshall avec ...Fb7 en plus. Égalité au moins.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O d4 | Il ouvre tout de suite.
? Nxd4/d6 | Prends du cavalier. | Le cavalier dame. | Pas ...exd4 : e5 suivrait et ton cavalier f6 serait mal.
! exd4 | e5 ! et le cavalier n'a que de mauvaises cases.
> Nxd4 | Il reprend.
? exd4 | Reprends. | Le pion e. | S'il joue Dxd4, ...c5 ! attaque la dame, et ...c4 enfermera son fou.

# marshall-avant | S'il s'écarte plus tôt : 6.d3, 6.d4, 6.Cc3, 6.Fxc6 | Les coups des amateurs avant même Te1.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3 | Il protège e4 : plus de gambit possible.
? b5 | Chasse le fou. | Le pion b. | Toujours, avant de roquer.
> Bb3 | Il recule.
? d6/O-O | Soutiens e5. | Le petit pion d. | ...Ca5 et ...c5 : tu prends ses fous et l'aile dame.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d4 | Il ouvre le centre.
? exd4 | Prends. | Le pion e. | Ici c'est bon : ton roque arrive.
> e5 | Il pousse.
? Ne4 | Saute au centre. | Le cavalier. | Il vise c5 et f2. ...O-O et ...d5 ensuite.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Bxc6 | Il échange avec un temps de retard.
? dxc6 | Reprends vers la colonne d. | Le pion d. | Tu as la paire de fous.
> Nxe5 | Il croit gagner un pion.
? Nxe4 | Reprends-le. | Le cavalier roi. | ...Dd4 est dans l'air. Égalité, avec les deux fous pour toi.
@ e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Nc3 | Il développe simplement.
? b5 | Chasse. | Le pion b. | Le même automatisme.
> Bb3 | Il recule.
? d6/O-O | Construis. | Le petit pion d. | ...Ca5 prendra ce fou. Sans c3, il n'a pas de case de repli.
q Que vaut la Marshall ? | Elle se joue jusqu'en championnat du monde. Avec le meilleur jeu blanc, elle fait nulle ; sans lui, elle fait mat.
+ Elle est saine à tous les niveaux
- Elle ne marche qu'en blitz
- Elle est réfutée par 12.d4
`,
);

const icelandicPortuguese = opening(
  {
    id: "icelandic-portuguese",
    title: "Gambits islandais et portugais",
    description: "1.e4 d5 2.exd5 Cf6 ! Deux gambits en un : 3.c4 e6 et 3.d4 Fg4. Développement éclair contre un pion.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 d5 exd5 Nf6 c4 e6",
  },
  `
# icelandic-portuguese-idea | L'idée islandaise : 3.c4 e6 | Il s'accroche à d5 ? Donne-lui tout et ouvre les lignes.
> e4 | Le pion roi.
? d5 | Attaque e4 aussitôt. | Le pion d, deux cases. | La scandinave.
> exd5 | Il prend.
? Nf6 | Ne reprends pas de la dame. | Le cavalier roi. | Pas de Cc3 avec gain de temps : c'est toi qui développes.
> c4 | Il défend son pion. Gourmand.
? e6 | Offre un deuxième échange. | Le petit pion e. | Le gambit islandais. Ses pions c et d ont bougé, ses pièces non.
> dxe6 | Trois joueurs sur quatre acceptent.
? Bxe6 | Reprends en attaquant c4. | Le fou c8. | Un pion contre deux pièces dehors, la colonne e et un trou en d4 et d3.
* r:e6c4 y:d3 y:d4
> d3 | Il protège c4.
? Nc6/Qe7/Bc5 | Développe. | Le cavalier dame. | Plan : ...De7, ...O-O-O, et tes deux tours au centre avant qu'il ait roqué.
q Où vas-tu presque toujours roquer ? | Le grand roque met la tour en d8 en un coup, face au pion d3 ou d4. C'est le plus rapide.
+ À l'aile dame
- À l'aile roi
- Nulle part

# icelandic-portuguese-d4 | 5.d4 : il veut tout | Le coup le plus joué et le plus dangereux... pour lui.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 | Tout le centre, aucune pièce.
? Bb4+ | Échec tout de suite. | Le fou f8. | Il doit se clouer ou échanger.
> Nc3 | Trois fois sur quatre.
? Ne4 | Saute sur le cloué. | Le cavalier roi. | c3 est attaqué deux fois. Le coup qui fait tout.
* r:e4c3 r:b4c3
> Bd2 | Il défend, naturellement. Et il perd.
? Qxd4 | Prends le pion gratuit. | La dame au centre. | f2 est attaqué par la dame et le cavalier !
* g:d4f2 happy
> Nxe4 | Il échange.
? Qxe4+ | Reprends avec échec. | La dame. | Un pion de plus, et son roi est bloqué. ...Cc6 et ...O-O-O : c'est presque gagné.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4 Ne2 | La bonne défense.
? Bxc4 | Reprends ton pion. | Le fou e6. | Matériel égal. Et derrière le cavalier e2, le fou f1 ne sort plus.
> Qc2 | Il attaque deux pièces.
? Qe7 | Défends et mets-toi en face du roi. | La dame. | S'il prend en e4, tu reprends. Matériel égal, initiative pour toi.
! Qxd4 | Cxd4 ! Le cavalier e2 n'était pas cloué : tu perds la dame.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 | L'échange, plus sobre.
? Qe7 | Garde la tension. | La dame devant le roi. | ...Fxc4 à la découverte arrive avec échec.
> Bxb4 | Il prend.
? Qxb4+ | Reprends avec échec. | La dame. | b2 et c4 sont attaqués.
> Qd2 | Il propose l'échange.
? Nc6 | Développe plutôt. | Le cavalier dame. | d4 est touché, ...O-O-O arrive. Tu es légèrement mieux.

# icelandic-portuguese-nf3 | 5.Cf3 : le seul coup qui gêne | Il développe avant de tenir ses pions. Voici ta réponse.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nf3 | Un joueur sur cinq. Le bon coup.
? Qe7/c5 | Prépare le grand roque et la découverte. | La dame devant le roi. | ...Fxc4+ découvert est la menace. Il doit parer.
* r:e7e1
> Qe2 | Il propose l'échange.
? Nc6/Bg4 | Développe. | Le cavalier dame. | Si les dames s'échangent, tu garderas tes temps.
> d4 | Il prend le centre.
? Bg4/Bf5 | Cloue le cavalier. | Le fou. | d4 perd un défenseur. ...O-O-O suivra.
q Que vaut l'islandais après 5.Cf3 ? | Il a un petit avantage : un pion contre tes temps. Mais il doit jouer juste, et la plupart jouent 5.d4.
+ Un peu moins bien, mais très jouable
- Perdant
- Gagnant

# icelandic-portuguese-dev | 5.Cc3, 5.d3, 5.Fe2, 5.b3 | Les coups de développement. Un plan unique.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nc3 | Il développe et laisse c4.
? Nc6/Qe7 | Développe encore. | Le cavalier dame. | c4 ne s'enfuit pas. ...Cd4 et ...Cb4 visent c2.
> Be2 | Il prépare le roque.
? Qe7 | Prépare ...O-O-O. | La dame. | Le fou e2 est face à ta dame : attention à lui !
> Nf3 | Il couvre d4.
? Bxc4 | Maintenant, reprends ton pion. | Le fou. | Le fou e2 est cloué : il ne peut pas prendre. Égalité au moins.
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 b3 | Il s'accroche à c4 par un pion.
? Nc6 | Profite de la grande diagonale. | Le cavalier dame. | b3 a affaibli a1-h8 : ...Df6 et ...Ce4 arrivent.
> Nf3 | Il se développe.
? Ne4 | Installe-toi. | Le cavalier roi. | ...Df6 menacera la tour a1 et f2 en même temps. Tu es déjà nettement mieux.
* r:d8f6 r:f6a1
@ e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Qe2 | Il cloue ton fou et bouche le sien.
? Bc5/Nc6/Bb4 | Développe sans peur. | Le fou f8. | Ton fou e6 est solidement gardé par f7. Lui ne roquera pas de sitôt.
> Nf3 | Il se prépare.
? O-O | Roque. | Le petit roque. | ...Te8 arrive : sa dame est en face de tout. Gros avantage noir.

# icelandic-portuguese-refus | Il ne prend pas en e6 | 4.d4, 4.Cc3, 4.Cf3 : une partie saine.
@ e4 d5 exd5 Nf6 c4 e6 Nc3 | Il renonce au pion.
? exd5 | Reprends. | Le pion e. | Matériel égal.
> d4 | On dirait une Caro-Kann, structure de Panov.
? Bb4/Nc6/Be6 | Cloue. | Le fou f8. | Il n'a pas de fou f1 dehors, tu roques avant lui.
> Bd3 | Il se développe.
? O-O/dxc4 | Roque. | Le petit roque. | Puis ...dxc4 au moment où son fou a déjà bougé : son pion d4 sera isolé.
@ e4 d5 exd5 Nf6 c4 e6 d4 | Il tient le centre.
? exd5/Bb4+ | Reprends. | Le pion e. | La colonne e s'ouvre pour toi.
> Nc3 | Il protège.
? Bb4 | Cloue le cavalier. | Le fou f8. | ...O-O et ...Te8+ : le même plan que toujours.
@ e4 d5 exd5 Nf6 c4 e6 Qa4+ | Un échec pour déranger.
? Bd7 | Interpose avec un temps. | Le fou c8. | Elle doit bouger encore.
> Qb3 | Elle vise b7 et d5.
? exd5 | Reprends. | Le pion e. | S'il prend b7, ...Fc6 l'enferme. ...Fc5 et ...O-O suivent.

# icelandic-portuguese-bg4 | Le gambit portugais : 3.d4 Fg4 | Il occupe le centre ? Le fou sort avant tout le monde.
@ e4 d5 exd5 Nf6 d4 | Le coup de principe : il laisse d5.
? Bg4/Nxd5 | Attaque la dame. | Le fou c8. | Le portugais. Il doit affaiblir f3 ou échanger.
> f3 | Il chasse le fou. Le plus critique.
? Bf5 | Recule sur la diagonale de c2. | Le fou, une case. | f3 prive son cavalier de sa case. ...Cxd5 ou ...e6 suivent.
> c4 | Il veut garder le pion.
? e6 | Même recette que l'islandais. | Le petit pion e. | Il a joué quatre coups de pion.
> dxe6 | Il accepte.
? Nc6 | Ignore e6 et attaque d4. | Le cavalier dame. | Le coup clé ! ...Cb4 menace ...Cc2+.
* r:c6b4 r:b4c2
> exf7+ | Il se sert encore.
? Kxf7 | Reprends. | Le roi. | Trois pions blancs au vestiaire contre trois pièces et deux tours prêtes.
> d5 | Il chasse le cavalier.
? Nb4 | Vers c2. | Le cavalier. | ...Cc2+ et ...Fc5 : son roi est pris entre deux feux. Gros avantage noir.
* happy

# icelandic-portuguese-bg4-2 | Portugais : 4.Fe2, 4.Cf3, 4.Fb5+ | Les réponses calmes. Tu reprends d5 et tu respires.
@ e4 d5 exd5 Nf6 d4 Bg4 Be2 | Il propose l'échange.
? Bxe2 | Échange. | Le fou. | Il perdra un temps avec la dame.
> Qxe2 | Il reprend.
? Qxd5/Nxd5 | Reprends le pion et vise g2. | La dame. | Deux cibles : g2 et d4. Matériel égal, partie facile.
@ e4 d5 exd5 Nf6 d4 Bg4 Nf3 | Il se cloue pour se développer.
? Qxd5 | Reprends. | La dame. | Ici Cc3 n'est plus si fort : le cavalier f3 est cloué.
> Be2 | Il décloue.
? Nc6 | Attaque d4. | Le cavalier dame. | ...O-O-O arrive, et tout ton jeu porte sur d4.
> c3 | Il soutient.
? O-O-O | Roque long. | Le grand roque. | ...e5 ensuite, pour casser le centre tant que son roi est là.
@ e4 d5 exd5 Nf6 d4 Bg4 Bb5+ | Un échec avant de chasser.
? Nbd7 | Interpose. | Le cavalier dame. | Garde ton fou en g4.
> f3 | Il chasse.
? Bf5 | Recule. | Une case. | ...a6 et ...Cb6 reprendront d5. Il est un peu mieux, rien de grave.
> c4 | Il protège d5.
? a6/e6 | Interroge le fou. | Le petit pion a. | S'il recule en a4, ...b5 ! ouvre tout en gagnant du temps.

# icelandic-portuguese-autrement | S'il joue autre chose : 3.Cc3, 3.Fb5+, 3.Cf3, 3.Fc4 | Les coups les plus fréquents en club.
@ e4 d5 exd5 Nf6 Nc3 | Un joueur sur trois. Il renonce au pion.
? Nxd5 | Reprends. | Le cavalier. | Égalité.
> Nxd5 | Il échange, deux fois sur trois.
? Qxd5 | Reprends. | La dame. | Elle est bien au centre : plus de cavalier pour la chasser !
> Qf3 | Il propose l'échange.
? Qe6+ | Refuse avec échec. | La dame. | Il doit bloquer son fou. Tu gagnes un temps.
> Ne2 | Il s'interpose.
? Nc6 | Développe. | Le cavalier dame. | ...Cd4 ou ...Cb4 vise c2. Très agréable.
@ e4 d5 exd5 Nf6 Bb5+ | L'échec pour garder d5.
? Bd7 | Interpose. | Le fou c8. | L'échange te développe.
> Bc4 | Il tient d5.
? Bg4 | Reviens attaquer la dame. | Le fou. | L'esprit portugais encore : f3 l'affaiblira.
> f3 | Il chasse.
? Bf5 | Garde la diagonale. | Une case. | ...Cbd7-b6 ou ...c6 récupérera d5 avec du jeu.
@ e4 d5 exd5 Nf6 Bb5+ Bd7 Bxd7+ | Il échange.
? Qxd7 | Reprends. | La dame. | d5 va tomber au coup suivant.
> Nf3 | Il se développe.
? Qxd5/Nxd5 | Ramasse. | La dame. | Égalité, sans avoir rien risqué.
@ e4 d5 exd5 Nf6 Bc4 | Il protège par le fou.
? Nxd5 | Prends quand même. | Le cavalier. | S'il échange en d5, ta dame prend et vise g2.
> Bxd5 | Il échange son bon fou.
? Qxd5 | Reprends en attaquant g2. | La dame. | Paire de fous et temps : tu es mieux.
@ e4 d5 exd5 Nf6 Nf3 | Le développement simple.
? Nxd5 | Reprends. | Le cavalier. | Une scandinave moderne normale.
> d4 | Il prend le centre.
? Bf5/Bg4 | Sors le fou avant ...e6. | Le fou c8. | ...e6, ...Fe7, ...O-O, ...c5. Solide.
`,
);

const englund = opening(
  {
    id: "englund",
    title: "Le gambit Englund en profondeur",
    description: "1.d4 e5 : le roi des pièges en blitz. Tous les coups blancs au 4e coup, la version ...d6 et les refus. Avec sa vraie valeur.",
    level: "beginner",
    side: "black",
    group: "gambits",
    moves: "d4 e5 dxe5 Nc6 Nf3 Qe7",
  },
  `
# englund-idee | L'idée : ...De7 et ...Db4+ | Une dame qui attaque trois choses au cinquième coup.
> d4 | Le pion dame. Il attend une partie calme.
? e5 | Frappe tout de suite. | Le pion e, deux cases. | L'Englund. Objectivement douteux, pratiquement empoisonné.
> dxe5 | Six joueurs sur dix.
? Nc6 | Attaque e5. | Le cavalier dame. | Tu forces Cf3 : il se défend dès le troisième coup.
> Nf3 | Il protège.
? Qe7 | Un attaquant de plus. | La dame, une case. | Elle bouche ton fou, oui. Mais elle vise e5 et surtout b4.
* r:e7b4
> Bf4 | Le coup le plus joué, et celui que tu espères.
? Qb4+ | Triple attaque. | La dame. | Le roi, le fou f4 et le pion b2. Une seule bonne réponse.
* g:b4e1 g:b4f4 g:b4b2 happy
> Nbd2 | Un sur cinq : il pare l'échec et oublie le fou.
? Qxf4 | Ramasse. | La dame le long de la rangée. | Une pièce entière au sixième coup. Rentre ta dame et développe-toi.
q Pourquoi le fou f4 est-il la cible ? | Un fou qui sort tôt laisse b2 et ses propres arrières sans défense. La dame en b4 attaque tout sur une rangée.
+ Il n'est défendu par personne sur la 4e rangée
- Il bloque le roque
- Il est cloué

# englund-bf4 | 4.Ff4 Db4+ : les cinq réponses | 5.Fd2, 5.Dd2, 5.c3, 5.Cc3 : qui perd, qui survit.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Qd2 | Il défend tout... sauf b2.
? Qxb2 | Prends. | Le pion b2. | La tour a1 n'a plus de sortie.
> c3 | Il croit enfermer ta dame.
? Qxa1 | Prends la tour. | La dame dans le coin. | Elle ressortira par a2. Une tour entière.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ c3 | Il chasse la dame.
? Qxf4 | Prends le fou, tout simplement. | La dame. | Une pièce de plus.
> e3 | Il attaque la dame.
? Qf5/Qe4 | Rentre à l'abri en gardant un œil sur e5. | La dame recule d'une case. | ...Cxe5 suit. C'est gagné si tu te développes calmement.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Nc3 | Le plus rusé : il laisse le fou.
? Qxf4 | Prends. | La dame. | Attention, il a une idée.
> Nd5 | La voilà : fourchette sur la dame et c7.
? Qe4 | Attaque le cavalier. | La dame, une case de côté. | Tu surveilles d5. Il va prendre c7 et la tour a8.
> Nxc7+ | Échec et tour.
? Kd8 | Écarte-toi et attaque-le. | Le roi. | Il prendra a8, mais son cavalier n'en sortira plus. Partie égale et folle.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 | Le bon 5.Fd2, puis la faute célèbre.
? Bb4 | Cloue le fou au roi. | Le fou f8. | Il n'a plus de bonne réponse : perdre la tour ou se faire mater.
> Qd2 | Il défend le fou. Le pire.
? Bxc3 | Échange. | Le fou. | Regarde c1...
> Qxc3 | Il reprend.
? Qc1# | Mat. | La dame descend. | Le mat le plus célèbre du blitz en ligne.
* happy

# englund-defense | Il connaît : 6.Cc3 ! | Le moment désagréable. Voici comment t'en sortir.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 | Il offre b2 et prépare Tb1. Il sait.
? Bb4 | Cloue le cavalier. | Le fou f8. | Le seul coup sérieux : il protège ta dame contre l'enfermement.
! Nb4 | Joué deux fois sur trois en blitz : Cd4 ! et tu n'as aucune pièce sortie.
> Rb1 | Il chasse la dame.
? Qa3 | La seule fuite. | La dame au bord. | Elle garde un œil sur c3.
> Rb3 | Il insiste.
? Qa5 | Recule. | La dame. | Le fou b4 est défendu. Il a une belle avance, mais matériel égal.
> a3 | Il interroge le fou.
? Bxc3 | Échange. | Le fou. | Moins de pièces, moins d'attaque.
> Bxc3 | Il reprend.
? Qc5 | Sors du feu, attaque c3 et e3. | La dame au milieu. | ...Cge7 et ...O-O au plus vite. Tu souffres, mais tu joues.
q Que dit cette variante sur l'Englund ? | Deux pions d'avantage au moteur pour lui. Un joueur qui a vu une seule vidéo connaît 6.Cc3 : varie avec la version ...d6.
+ Contre un joueur préparé, c'est mauvais
- C'est égal
- C'est gagné pour toi

# englund-bg5 | 4.Fg5, 4.Dd5, 4.Cc3, 4.e3, 4.e4 | Il ne tombe pas dans le piège de 4.Ff4. Récupère au moins ton pion.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 | Il développe et laisse e5.
? Nxe5 | Reprends ton pion. | Le cavalier. | Matériel égal : voilà déjà une réussite.
> Nxe5 | Il échange.
? Qxe5 | Reprends. | La dame au centre. | Il a un peu d'avance. ...Cf6, ...Fb4, ...O-O : rien de grave.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 e3 | Modeste.
? Nxe5 | Reprends. | Le cavalier. | Égalité complète.
> Nxe5 | Il échange.
? Qxe5 | Reprends. | La dame. | ...Cf6, ...d5, ...Fd6 : partie normale, et lui n'a plus rien d'un avantage de trait.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 | Il défend e5 par la dame.
? f6/b6 | Attaque la chaîne. | Le petit pion f. | S'il prend, ton cavalier sort en attaquant sa dame.
> exf6 | Il prend.
? Nxf6 | Reprends en chassant la dame. | Le cavalier roi. | Un vrai gambit cette fois : temps, colonnes e et f. ...d5 et ...Fg4 suivent.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bg5 | Il attaque ta dame et évite l'attaque sur f4.
? Qb4+ | Le même échec. | La dame. | b2 est toujours sans défense. Le fou g5, lui, ne craint rien.
> c3 | Un tiers des joueurs.
? Qxb2 | Prends. | Le pion b. | La tour a1 est visée. S'il joue Cbd2, prends encore en c3.

# englund-hartlaub | 2...d6 : le vrai gambit | La version sans piège immédiat, avec un jeu sain et des lignes ouvertes.
@ d4 e5 dxe5 d6 | Le gambit Hartlaub-Charlick : au lieu de récupérer e5, tu l'offres.
> exd6 | Quatre joueurs sur cinq prennent.
? Bxd6 | Développe en reprenant. | Le fou f8. | Il vise h2. La colonne e et la colonne d sont à toi.
> Nf3 | Il se développe.
? Nf6 | Développe. | Le cavalier roi. | Roque dans deux coups, il en est à trois ou quatre.
> Bg5 | Il cloue.
? h6 | Demande-lui. | Le petit pion h. | S'il prend en f6, ta dame sort toute seule.
> Bh4 | Il garde le clouage.
? Qe7 | Prépare ...Fb4+ ou ...O-O-O. | La dame. | b4 est une menace : échec et b2 en prise.
* r:e7b4
> e3 | Il ouvre son fou.
? Nc6 | Développe. | Le cavalier dame. | ...Fg4, ...O-O-O : un pion de moins, tout le jeu.
@ d4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nf6 Nc3 | Le plus précis : il vise Cb5.
? O-O | Roque d'abord. | Le petit roque. | Il peut échanger ton fou, tu auras la colonne e.
> Nb5 | Il attaque le fou.
? Re8/Nc6/Bf5 | Laisse-le prendre. | La tour f8. | Il a joué trois coups de cavalier pour un fou. ...cxd6 te donne un centre.
q Pourquoi préférer ...d6 à ...Cc6 contre un joueur préparé ? | Le moteur donne un pion et quart aux Blancs, mais aucun coup ne perd tout de suite pour toi. C'est un gambit honnête.
+ Tes pièces sortent sainement, sans dame aventurée
- Il gagne une pièce
- Il évite 2.dxe5

# englund-troisieme | 3.f4, 3.Ff4, 3.e4 : il défend autrement | Trois façons de tenir e5. Aucune n'est meilleure que 3.Cf3.
@ d4 e5 dxe5 Nc6 f4 | Il soutient e5 par un pion et ouvre son roi.
? d6 | Attaque la chaîne. | Le petit pion d. | f4 a affaibli e3 et la diagonale g1-a7.
> exd6 | Il prend.
? Bxd6 | Développe. | Le fou f8. | Deux pièces contre zéro. Égalité complète, et f4 est une cible.
> Nc3 | Il se développe.
? Bg4/Nf6 | Empêche Cf3 d'être confortable. | Le fou c8. | ...De7, ...O-O-O : son roi restera au centre.
@ d4 e5 dxe5 Nc6 e4 | Il garde le centre et rend le pion.
? Nxe5 | Reprends. | Le cavalier. | Matériel égal. Il a de l'espace, tu as la case e5.
> Nf3 | Il attaque ton cavalier.
? d6 | Soutiens-le. | Le petit pion d. | Si échange, dxe5 : dames échangées, partie égale.
@ d4 e5 dxe5 Nc6 Bf4 | Le fou défend e5.
? d6/g5 | Offre l'ouverture. | Le petit pion d. | S'il prend, Dxd1+ ou ...Df6 avec attaque sur f4 et b2.
> Nf3 | Il se développe.
? Bg4 | Cloue le défenseur de e5. | Le fou c8. | Puis ...dxe5 et ...De7 : ton pion revient presque toujours.

# englund-refus | S'il refuse : 2.d5, 2.e3, 2.e4, 2.Cf3 | Quatre refus sur dix. Tu es déjà à l'aise.
@ d4 e5 d5 | Il ferme.
? Bc5/f5 | Occupe la belle diagonale. | Le fou f8. | Ce fou n'aura plus de pion d4 devant lui. Rare plaisir contre 1.d4.
> e4 | Il construit.
? d6 | Consolide. | Le petit pion d. | Plan : ...Ce7, ...O-O et ...f5 pour attaquer sa chaîne.
@ d4 e5 e3 | Il défend d4.
? exd4 | Échange. | Le pion e. | Structure française d'échange, avec le trait pour rien chez lui.
> exd4 | Il reprend.
? d5/Nf6 | Prends le centre. | Le pion d. | Symétrie parfaite, égalité.
@ d4 e5 e4 | C'est devenu la partie du centre : 1.e4 e5 2.d4.
? exd4 | Prends. | Le pion e. | Tu connais : la dame blanche va sortir trop tôt.
> Qxd4 | Il reprend.
? Nc6 | Gagne un temps. | Le cavalier dame. | Égalité, et tu développes gratuitement.
@ d4 e5 Nf3 | Il attaque e5 sans prendre.
? e4 | Chasse le cavalier. | Le pion e. | Un pion fort en e4 dès le deuxième coup.
> Nfd2 | Il vise e4.
? Nf6/d5 | Protège en développant. | Le cavalier roi. | ...d5 et ...c6 : une française inversée, où c'est toi qui as l'espace.
@ d4 e5 c3 | Il soutient d4.
? exd4/e4 | Échange ou avance. | Le pion e. | Simple et sain.
> cxd4 | Il reprend.
? d5 | Bloque le centre. | Le pion d. | Une Caro d'échange inversée : égalité.
`,
);

const falkbeer = opening(
  {
    id: "falkbeer",
    title: "Le contre-gambit Falkbeer",
    description: "1.e4 e5 2.f4 d5 ! Répondre au gambit par un gambit : 3...e4, la moderne 3...exf4 et 3...c6 de Nimzowitsch.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 f4 d5 exd5 e4",
  },
  `
# falkbeer-idee | L'idée : retourner le gambit du roi | f4 devait ouvrir la colonne f. ...e4 la referme pour toujours.
> e4 | Le pion roi.
? e5 | Réponds au centre. | Le pion e. | Classique.
> f4 | Le gambit du roi !
? d5 | Attaque au centre au lieu de prendre. | Le pion d, deux cases. | Le contre-gambit Falkbeer. Son pion f4 devient un problème... pour lui.
> exd5 | Trois joueurs sur quatre.
? e4/exf4/c6 | Avance et étouffe-le. | Le pion e. | f3 est interdite à son cavalier, et f4 enferme son propre fou c1.
* y:f3 r:c1f4
> d3 | Le meilleur : il attaque la pointe.
? Nf6 | Soutiens e4 en te développant. | Le cavalier roi. | Un pion de moins contre un vrai temps d'avance.
> dxe4 | Il échange.
? Nxe4 | Centralise. | Le cavalier. | Il vise f2, et la diagonale h4-e1 est ouverte. Voilà ton jeu.
* r:d8h4 y:f2
q Qu'est-ce que f4 a affaibli chez lui ? | La diagonale e1-h4 et la case f2. Tous tes pièges du Falkbeer passent par ...Dh4+.
+ La diagonale de son roi
- La case a4
- Son aile dame

# falkbeer-d3 | 4.d3 Cf6 5.dxe4 Cxe4 : la grande ligne | 6.Cf3 Fc5 7.De2 Ff5, et les raccourcis qui perdent.
@ e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 | Il couvre h4.
? Bc5 | Vise f2. | Le fou f8. | ...Ff2+ et ...Cf2 sont dans l'air.
> Qe2 | Il attaque le cavalier cloué.
? Bf5 | Protège-le en te développant. | Le fou c8. | Tentation : g4 pour déloger le fou. Mais son roi n'a plus d'abri.
> Nc3 | Il ajoute un attaquant.
? Qe7 | Défends encore. | La dame devant le roi. | Tout le monde se regarde sur la colonne e.
> Be3 | Il ferme.
? Nd7/Nxc3 | Développe. | Le cavalier dame. | Il garde un pion et un petit avantage. ...O-O-O et d5 reste une cible.
@ e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Bd3 | Il attaque le cavalier autrement, et oublie f2.
? Nf2/Qe7 | Fourchette. | Le cavalier. | La dame et la tour h1. Il doit donner un échec pour respirer.
* g:f2d1 g:f2h1
> Qe2+ | L'échec prévu.
? Qe7 | Interpose, dame contre dame. | Devant ton roi. | La fourchette tient toujours. Après l'échange, tu reprends en d3 ou en h1.
@ e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Be3 | Il ferme la colonne e, mais oublie h4.
? Qh4+ | Échec. | La dame au bord. | La diagonale classique.
> g3 | Il se couvre.
? Nxg3 | Prends. | Le cavalier. | hxg3 Dxh1. Le pion h est cloué à la tour.
* happy

# falkbeer-nc3 | 4.Cc3 : l'autre coup principal | Il développe et vise e4. Un coup surprenant t'attend : ...e3 !
@ e4 e5 f4 d5 exd5 e4 Nc3 | Il attaque e4.
? Nf6 | Soutiens. | Le cavalier roi. | Toujours lui.
> d3 | Il attaque encore.
? Bb4 | Cloue le cavalier. | Le fou f8. | c3 ne défend plus rien.
> Bd2 | Il décloue. Quatre fois sur cinq.
? exd3/e3 | Ouvre la colonne e. | Le pion e. | Plus joli encore : ...e3 !, pour attirer le fou loin de d2.
> Bxd3 | Il reprend.
? O-O | Roque. | Le petit roque. | ...Te8+ vient. Il ne trouvera pas de bonne case pour son roi.
* r:f8e8 r:e8e1
@ e4 e5 f4 d5 exd5 e4 Nc3 Nf6 Bc4 | Il protège d5 et vise f7.
? Bc5 | Vise g1 et f2. | Le fou f8. | Son cavalier g1 est gêné : f3 est interdite, e2 bouche tout.
> d3 | Il attaque e4.
? exd3 | Prends. | Le pion e. | Les lignes s'ouvrent vers son roi, pas vers le tien.
> cxd3 | Il reprend du pion.
? O-O | Roque. | Le petit roque. | ...Te8+ et ...Cg4 : tu es nettement mieux.
q Pourquoi ne pas te presser de reprendre d5 ? | Le pion d5 est faible et ne bouge pas. Tes temps servent à attaquer le roi ; d5 tombera plus tard tout seul.
+ d5 est faible, l'attaque presse davantage
- Il est défendu trop solidement
- Le reprendre est illégal

# falkbeer-quatre | 4.Fb5+, 4.d4, 4.De2, 4.c4 | Les autres quatrièmes coups. Un amateur sur trois est ici.
@ e4 e5 f4 d5 exd5 e4 Bb5+ | Un échec pour garder le pion.
? c6 | Sacrifie un pion de plus. | Le petit pion c. | Tu ouvres le b et le c pour tes pièces.
> dxc6 | Il prend.
? bxc6/Nxc6 | Attaque le fou. | Le pion b. | Encore un temps gagné, et la case a6 pour ton fou.
> Bc4 | Il vise f7.
? Nf6 | Développe. | Le cavalier roi. | ...Fc5 et ...O-O : e4 l'étouffe toujours. Égalité.
@ e4 e5 f4 d5 exd5 e4 d4 | Il essaie de s'installer.
? Nf6 | Vise d5. | Le cavalier roi. | Prendre en passant lâcherait la pointe : e4 vaut plus que cela.
> c4 | Il protège.
? Bb4+/c6 | Développe avec échec. | Le fou f8. | ...O-O et ...c6 vont casser cette muraille de pions.
@ e4 e5 f4 d5 exd5 e4 Qe2 | Il attaque e4 et bouche son fou.
? Nf6 | Défends. | Le cavalier roi. | Sa dame en e2 est mal : ton roque et ...Te8 la clouent.
> Nc3 | Il insiste.
? Be7 | Prépare le roque. | Le fou, une case. | S'il prend e4, ...O-O et la colonne e devient un piège.
@ e4 e5 f4 d5 exd5 e4 c4 | Il s'accroche à d5.
? c6/Nf6 | Mine d5. | Le petit pion c. | Ses pions avancent, ses pièces dorment. ...cxd5, ...Cc6, ...Fc5.

# falkbeer-moderne | 3...exf4 : la réponse moderne | Le coup que les moteurs préfèrent : tu rends, tu ouvres, tu es mieux.
@ e4 e5 f4 d5 exd5 exf4 | On peut aussi prendre, une fois que son pion e est parti en d5.
> Nf3 | Il couvre h4.
? Nf6 | Attaque d5. | Le cavalier roi. | Un gambit du roi où il a déjà ouvert son centre.
> Bc4 | Il défend d5.
? Nxd5 | Prends quand même. | Le cavalier. | Il a le roque, tu as un pion en f4 qui le gêne.
> O-O | Il roque.
? Be6 | Défends et regarde c4. | Le fou c8. | ...Fe7, ...O-O : tu as un pion de plus et rien à craindre.
@ e4 e5 f4 d5 exd5 exf4 Nf3 Nf6 c4 | Il tient d5 par un pion.
? c6 | Mine. | Le petit pion c. | Un gambit dans le gambit.
> dxc6 | Il prend.
? Nxc6 | Développe. | Le cavalier dame. | d4 est faible pour toujours.
> d4 | Il s'étend.
? Bg4 | Cloue. | Le fou c8. | d4 tremble, ...Fb4+ arrive. Avantage noir.
@ e4 e5 f4 d5 exd5 exf4 Nc3 | Il oublie h4.
? Qh4+ | Profite tout de suite. | La dame. | g3 fxg3 et ta case g3 devient un gouffre.
> Ke2 | Le roi sort.
? Bg4+ | Encore un échec. | Le fou c8. | Il doit se couper de sa propre dame.

# falkbeer-c6 | 3...c6 : la version de Nimzowitsch | Un pion contre un développement parfait.
@ e4 e5 f4 d5 exd5 c6 | Tu proposes un échange : c6 contre des lignes.
> dxc6 | Un sur deux accepte.
? Nxc6 | Développe en reprenant. | Le cavalier dame. | Trois lignes ouvertes. e5 et f4 se regardent toujours.
> Nf3 | Le bon coup.
? exf4/e4 | Prends f4 maintenant. | Le pion e. | Matériel égal ! Et tes pièces ont une avance.
> Nc3 | Il se développe.
? Nf6 | Développe. | Le cavalier roi. | ...Fd6 et ...O-O : partie idéale contre un gambit du roi.
@ e4 e5 f4 d5 exd5 c6 Nc3 | Il préfère le développement.
? exf4 | Prends. | Le pion e. | Le pion f4 gêne son fou et prend g3.
> Nf3 | Il couvre h4.
? Bd6 | Protège f4. | Le fou f8. | ...Ce7 et ...O-O suivent, sans bloquer les colonnes.
> d4 | Il prend le centre.
? Ne7 | Développe par e7. | Le cavalier roi. | Il soutient c6 et d5, et laisse la dame voir la 6e rangée. Égalité.

# falkbeer-pieges | 3.fxe5 ?? et ses cousins | Le même échec, trois fois : une tour à chaque fois.
@ e4 e5 f4 d5 fxe5 | Il prend le mauvais pion. Cela arrive une fois sur vingt-cinq.
? Qh4+ | Échec. | La dame au bord. | f4 a ouvert, fxe5 a vidé : la route est libre.
> g3 | Il se couvre.
? Qxe4+ | Prends avec échec. | La dame. | Le roi et la tour h1 sont sur la même ligne de tir.
* g:e4h1 g:e4e1
> Qe2 | Il s'interpose.
? Qxh1 | Ramasse. | La tour dans le coin. | Une tour de plus. Ressors ta dame par d5 ou e4.
@ e4 e5 f4 d5 fxe5 Qh4+ Ke2 | S'il sort le roi.
? Qxe4+ | Prends avec échec. | La dame. | Il n'a que f2.
> Kf2 | Forcé.
? Bc5+ | Amène le fou. | Le fou f8. | Le roi est à découvert : s'il met d4, tu manges tout avec échec.
@ e4 e5 f4 d5 exd5 c6 fxe5 | La même faute dans l'autre version.
? Qh4+ | Tu connais. | La dame au bord. | Un pion blanc quitte f4 : cherche toujours h4.
> g3 | Il se couvre.
? Qe4+ | Centralise. | La dame. | Roi et tour encore. La tour h1 tombe.
q À quel signe reconnais-tu ce piège ? | Dès que le pion f4 disparaît et que Cf3 n'est pas joué, ...Dh4+ est à calculer en premier.
+ Le pion f4 est parti et f3 est vide
- Le fou f1 est sorti
- Le roi a roqué

# falkbeer-refus | Il ne prend pas d5 : 3.Cf3, 3.Cc3, 3.d3, 3.d4 | Tu es déjà un peu mieux dans tous les cas.
@ e4 e5 f4 d5 Nf3 | Il développe et laisse tout en prise.
? dxe4/exf4 | Prends e4. | Le pion d. | Le cavalier f3 est attaqué.
> Nxe5 | Il prend à son tour.
? Nd7/Bd6 | Échange ce cavalier. | Le cavalier dame. | Attention à Fc4 : son cavalier e5 vise f7. Supprime-le.
! f6 | Dh5+ ! et ton roi est tout nu.
> d4 | Il le soutient.
? exd3 | Prends en passant. | Le pion e. | La colonne e s'ouvre devant son roi.
@ e4 e5 f4 d5 Nc3 | Il protège e4 par le cavalier.
? d4 | Chasse-le. | Le pion d avance. | Un temps et de l'espace.
> Nce2 | Le recul habituel.
? Nc6/Bg4 | Soutiens tout. | Le cavalier dame. | Son cavalier e2 enferme son fou et sa dame. Avantage noir.
@ e4 e5 f4 d5 d3 | Il tient e4.
? dxe4/exf4/Nc6 | Prends. | Le pion d. | Il va perdre le roque.
> dxe4 | Il reprend.
? Qxd1+ | Échange les dames. | La dame. | Le roi doit reprendre.
> Kxd1 | Forcé.
? Nc6 | Développe. | Le cavalier dame. | f4 est une faiblesse, son roi est au centre. ...Fg4+, ...O-O-O+.
@ e4 e5 f4 d5 d4 | Tout le centre d'un coup.
? exd4 | Prends d4. | Le pion e. | Sa dame doit sortir.
> Qxd4 | Il reprend.
? Nf6/dxe4 | Attaque e4. | Le cavalier roi. | Il a trop ouvert pour un joueur sans pièces dehors. Tu es mieux.
`,
);

const scharaHennig = opening(
  {
    id: "schara-hennig",
    title: "Gambit Schara-Hennig",
    description: "La Tarrasch en version gambit : 4...cxd4 ! donne un pion pour sortir toutes les pièces avant les blancs.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "d4 d5 c4 e6 Nc3 c5 cxd5 cxd4",
  },
  `
# schara-hennig-idee | Un pion pour trois temps | La dame blanche va sortir trois fois. Toi, tu développes.
> d4 | La partie de pion dame.
? d5 | Occupe le centre. | Le pion d. | La base solide.
> c4 | Le gambit dame.
? e6/c6 | Soutiens. | Le pion e. | Ton fou f8 voit déjà le jour.
> Nc3 | Il ajoute un attaquant.
? c5/Nf6 | Conteste le centre. | Le pion c, deux cases. | La Tarrasch. Tu refuses de jouer passif.
> cxd5 | Il échange.
? cxd4/exd5 | La surprise. | Le pion c. | Au lieu de reprendre d5, tu attaques le cavalier c3. Le gambit Schara-Hennig.
* surprised
> Qxd4 | Sa dame sort : c'est ce que tu veux.
? Nc6 | Gagne un temps. | Le cavalier dame. | Le pion d5 est cloué : s'il prend c6, ta dame prend la sienne.
* g:c6d4
> Qd1 | Elle rentre.
? exd5 | Reprends. | Le pion e. | Tes deux fous sont libres. Il doit encore prendre d5 s'il veut son pion.
> Qxd5 | Il l'a, son pion.
? Bd7/Qc7 | Évite l'échange. | Le fou dame. | Avec un pion de moins, on garde les dames. ...Cf6 va la chasser encore.
> Nf3 | Il se développe enfin.
? Nf6 | Chasse la dame. | Le cavalier roi. | Troisième sortie de sa dame, troisième temps pour toi.
> Qd1 | Encore elle.
? Bc5/Rc8 | Vise f2. | Le fou roi. | ...De7, puis roque court ou long : tes tours iront en d8 et c8 ou e8.
q Pourquoi refuser l'échange des dames ? | Ton pion est payé en temps. Sans dames, le temps ne sert plus à rien et le pion manque.
+ Ton avance ne vaut que s'il y a une attaque
- Pour gagner sa dame
- Parce que le roi noir est en danger

# schara-hennig-plan | Où vont les pièces | Dame en e7, tours au centre, cavalier en e5. Et la version à l'assaut.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Bd7 Nf3 Nf6 Qd1 Bc5 e3 | Il ferme la diagonale du fou.
? Qe7/O-O | Relie tes tours. | La dame, une case. | Elle surveille e3 : tout sacrifice en e3 passera par là.
> Be2 | Il veut roquer.
? O-O | Roque. | Le petit roque. | La version saine. Tu gardes la possibilité ...Tad8 et ...Ce5.
> O-O | Lui aussi.
? Rfd8/Rad8/Ne5/Rac8 | Une tour vers sa dame. | La tour f8. | ...Ff5 ou ...Fg4 va découvrir cette tour. Sa dame n'a pas de case tranquille.
* r:d8d1
> Qc2 | Elle s'écarte.
? Nb4/Rac8/Ne5 | Chasse-la encore. | Le cavalier dame. | Elle doit garder c2 et b1. ...Ff5 arrive : tes pièces jouent toutes avec gain de temps.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Bd7 Nf3 Nf6 Qd1 Bc5 e3 Qe7 Be2 | Et si tu veux du sport ?
? O-O-O/O-O | L'autre côté. | Le grand roque. | Rois opposés : tu lances g et h. La machine tousse un peu, l'adversaire aussi.
> O-O | Il se met à l'abri.
? g5 | Charge. | Le pion g. | ...g4 chasse le cavalier f3, gardien de h2. À réserver aux parties rapides.
* r:g5g4 r:h7h5

# schara-hennig-da4 | 5.Da4+ : l'échec des théoriciens | Un temps pour placer mieux sa dame. Un seul bon coup.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 | Il ne veut pas rentrer en d1.
> Qa4+ | L'échec intermédiaire.
? Bd7 | Le fou. | Il pare et attaque. | La dame doit bouger encore. Tu fais semblant de défendre, tu développes.
! Qd7 | Cb5 ! menace c7. Ta dame gêne ton fou et tu perds du matériel.
> Qxd4 | Il prend.
? exd5 | Ouvre. | Le pion e. | S'il prend d5, tes deux cavaliers sortiront sur sa dame.
> Qxd5 | Il prend.
? Nf6/Nc6 | Attaque-la. | Le cavalier roi. | b7 est en l'air : tu le lui offres avec plaisir.
> Qxb7 | Il est vraiment gourmand.
? Nc6 | Enferme-la. | Le cavalier dame. | ...Tb8 et ...Cb4 arrivent. Deux pions contre quatre pièces d'avance : l'attaque vaut le prix.
* r:a8b8 r:c6b4
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qa4+ Bd7 Qxd4 exd5 Qxd5 Nf6 | Le coup sage.
> Qd1 | Elle rentre tout de suite.
? Bc5/Nc6 | Développe. | Le fou roi. | Même plan que la ligne principale : ...De7, ...Cc6, roque.
> e3 | Il se ferme.
? Qe7/Nc6/O-O | Prépare. | La dame. | Tu connais la suite. Le fou c1 reste enfermé : c'est ta vraie compensation.

# schara-hennig-fg5 | 8.Fg5 et les sorties actives | Il sort son fou avant e3 : b2 devient une cible.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Bd7 | Son fou c1 peut encore sortir.
> Bg5 | Il attaque ta dame.
? Nf6 | Bloque en attaquant. | Le cavalier roi. | Sa dame est touchée. Un temps contre un temps.
> Qd2 | Elle garde b2.
? h6/Be7 | Demande au fou. | Le petit pion h. | S'il échange, ta dame arrive en f6 avec toute la diagonale.
> Bxf6 | Il échange.
? Qxf6 | Reprends. | La dame. | Deux fous, grand roque possible. Ton pion est largement payé.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Bd7 Bg5 Nf6 | Il préfère rentrer.
> Qd1 | b2 n'a plus de gardien.
? Qb6 | Attaque b2. | La dame. | Le fou est sorti trop tôt : il ne défend plus b2.
* r:b6b2
> Qc1 | Un coup triste.
? Bf5/Rd8/Be6 | Coupe-lui la route. | Le fou dame. | ...Ce4, ...Fb4 : il n'a sorti qu'un fou et sa dame est rentrée à la cuisine.
q Son fou c1 sort avant e3. Que regardes-tu en premier ? | Le fou c1 est le gardien de b2. Dès qu'il part, ...Db6 pose une question gênante.
+ Le pion b2
- Le pion h2
- Le pion a2

# schara-hennig-erreurs | Ses erreurs au coup 5 et 6 | dxc6, dxe6, Cb5, De3, e3 : ce que les amateurs jouent.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 | Le piège le plus simple du gambit.
> dxc6 | Il prend un cavalier et oublie sa dame.
? Qxd4 | Sers-toi. | La dame. | Une dame contre une pièce. Prends ensuite b7 et respire.
* happy
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 | Il mange encore.
> dxe6 | Son cavalier reste attaqué.
? Bxe6 | Développe et menace. | Le fou dame. | ...dxc3 arrive, avec échange de dames ou pion b2 en danger.
> Ne4 | Il sauve le cavalier.
? Nc6/Nf6 | Développe. | Le cavalier dame. | Tu as rendu le pion et tu gardes d4 : un pion qui le coupe en deux.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 | Il saute en avant.
> Nb5 | Il vise c7 et d4.
? Qa5+ | Double attaque. | La dame. | Échec, et le cavalier b5 est au bout de la rangée.
* r:a5e1 g:a5b5 happy
> Bd2 | Il pare.
? Qxb5 | Prends. | La dame. | Une pièce entière. Ensuite rentre ta dame et compte.
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 | Une case active, mais fausse.
> Qe3 | Elle cloue ton pion e6.
? Nb4 | Attaque c2 et d5. | Le cavalier. | Une fourchette en c2 menace. Il doit tout lâcher pour la parer.
* r:b4c2
@ d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 | Il ne prend pas ton pion d5.
> Nf3 | Trop poli.
? d4/Nf6 | Avance. | Le pion d. | Il chasse le cavalier et tient tout le centre. Plus de gambit : tu es mieux.

# schara-hennig-autre | S'il ne prend pas en d5 | 4.e3, 4.Cf3, 4.dxc5 : trois parties sur quatre !
@ d4 d5 c4 e6 Nc3 c5 | Chez les amateurs, 4.cxd5 n'arrive qu'une fois sur quatre.
> e3 | Le coup prudent, le plus joué.
? Nc6/Nf6 | Développe. | Le cavalier dame. | Positions symétriques, sans gambit. ...Cf6, puis ...dxc4 dès que son fou roi a bougé.
> Nf3 | Il se développe.
? Nf6/a6 | Pareil. | Le cavalier roi. | Attends que son fou aille en d3 : ...dxc4 lui fera perdre un temps.
@ d4 d5 c4 e6 Nc3 c5 | Presque aussi fréquent.
> Nf3 | Il laisse l'échange en d4.
? cxd4/Nc6 | Échange. | Le pion c. | Tu veux ouvrir la voie à ...e5.
> Nxd4 | Il reprend.
? e5/Nf6 | Chasse. | Le pion e. | Le cavalier doit partir et ton centre avance. Un jeu vivant.
> Ndb5 | Il vise c7 et d6.
? a6 | Demande-lui. | Le petit pion a. | Da4 compliquera, mais ...Fd7 répond. Tu as la paire de pions centraux.
! d4 | Trop tôt : Cd5 et c7 tombe.
@ d4 d5 c4 e6 Nc3 c5 | Le preneur.
> dxc5 | Il prend un pion.
? d4/Nf6 | Avance. | Le pion d. | Le cavalier est attaqué, et le pion c5 tombera plus tard.
> Ne4 | Au centre.
? Nf6 | Conteste. | Le cavalier roi. | Après l'échange, ton fou prend c5. Ton pion d4 lui prend toute la place.
`,
);

const blumenfeld = opening(
  {
    id: "blumenfeld",
    title: "Gambit Blumenfeld",
    description: "...b5 contre d5 : un pion de l'aile pour un mur de pions au centre et une attaque sur le roi.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5",
  },
  `
# blumenfeld-idee | Un pion b contre tout le centre | Le gambit le plus positionnel de ce catalogue.
> d4 | Il ouvre du pion dame.
? Nf6 | Contrôle e4. | Le cavalier roi. | On garde le choix.
> c4 | De l'espace.
? e6 | Prépare. | Le pion e. | Nimzo, Benoni ou Blumenfeld : il doit deviner.
> Nf3 | Il évite la nimzo.
? c5/d5/b6 | Attaque d4. | Le pion c, deux cases. | S'il avance en d5, le gambit est possible.
> d5 | Il avance.
? b5/exd5 | Attaque sa base. | Le pion b, deux cases. | c4 tient d5. Casse c4, et son centre tombe. Le gambit Blumenfeld.
* r:b5c4 surprised
> dxe6 | Il accepte.
? fxe6 | Reprends vers le centre. | Le pion f. | Tu ouvres la colonne f pour ta tour et tu prépares ...d5.
! dxe6 | L'échange des dames suit, et tu n'as ni centre ni attaque.
> cxb5 | Le pion b est à lui.
? d5/a6 | Construis le mur. | Le pion d, deux cases. | c5, d5, e6 : trois pions contre un seul au centre. Voilà ce que tu as acheté.
* g:e6e5 g:d5d4
q Où sont tes chances ? | Les pions centraux gagnent de l'espace, la colonne f et les fous en d6 et b7 visent son roque.
+ Au centre et contre son roi
- À l'aile dame
- En finale tout de suite

# blumenfeld-plan | Accepté : où vont les pièces | Fous en d6 et b7, dame en e7, puis ...e5.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5 | Le mur est debout.
> e3 | Il reste derrière.
? Bd6/Bb7 | Vise h2. | Le fou roi. | La diagonale b8-h2 est ton arme principale.
* r:d6h2
> Nc3 | Il se développe.
? O-O/Bb7 | Roque. | Le petit roque. | Ta tour f8 regarde déjà f2.
> Be2 | Il va roquer aussi.
? Bb7/Nbd7 | L'autre diagonale. | Le fou dame. | Il soutient d5 et regarde g2. Le jour où ...d4 passe, il s'ouvre.
> O-O | Il est arrivé.
? Nbd7/Qe7 | Prépare ...e5. | Le cavalier dame. | ...e5 puis ...e4 chasse le cavalier f3, gardien de h2.
> a4 | Il cherche du jeu à l'aile dame.
? Qe7 | Soutiens ...e5. | La dame. | ...Tad8, ...e5, ...e4, et ...Fxh2+ devient une vraie menace. Le jeu est équilibré.
* r:e6e5 r:e5e4
q Quel pion pousses-tu d'abord dans ce mur ? | ...e5 prépare ...e4 et ouvre la diagonale. ...d4 trop tôt laisserait e4 et c4 à ses pièces.
+ Le pion e
- Le pion d, tout de suite
- Le pion c

# blumenfeld-accepte-autre | Accepté : 8.Cc3, 8.g3, 8.Fg5 et le pion b5 | Selon son développement, ta priorité change.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5 | Il met son fou en g2.
> g3 | Il vise ta chaîne.
? a6 | Ouvre l'aile dame. | Le petit pion a. | Sans fou en f1 pour garder b5, tu ouvres la colonne a tout de suite.
> bxa6 | Il prend.
? Nc6/Bxa6 | Développe. | Le cavalier dame. | Le pion a6 ne s'enfuira pas : ton fou le reprendra au bon moment.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5 | Il sort son cavalier et prépare e4.
> Nc3 | e4 est dans l'air.
? Be7/Bb7 | Prudence. | Le fou roi, une case. | Il ne sera pas fourchu par e4-e5.
> e4 | Il ose.
? d4 | Passe à côté. | Le pion d. | Le cavalier recule et ton pion passé d4 lui serre la gorge.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5 | Il cloue.
> Bg5 | Il veut supprimer le défenseur de d5.
? Nbd7/Be7/Bb7 | Soutiens. | Le cavalier dame. | Si Fxf6, l'autre cavalier reprend. Puis ...Fd6 et roque.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 | Il n'a pas pris b5.
> Nc3 | Il attaque b5 autrement.
? b4 | Avance. | Le pion b. | Le cavalier part au bord et tu gardes ton pion. ...d5 suivra.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 | Ou bien il protège c4.
> e3 | Il est timide.
? bxc4 | Prends. | Le pion b. | Le fou reprend... et ton pion d l'attaque.
> Bxc4 | Il reprend.
? d5 | Le mur, gratuitement. | Le pion d. | Le fou recule et tu n'as donné aucun pion.
* happy

# blumenfeld-fg5 | 5.Fg5 : la meilleure réponse | Il refuse ton pion et cloue. Tu passes en Benoni.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Le coup des connaisseurs.
> Bg5 | Il garde la tension.
? exd5 | Clarifie. | Le pion e. | Il doit reprendre du pion c, et b5 reste chez toi.
> cxd5 | Il reprend.
? h6/d6 | Demande au fou. | Le petit pion h. | S'il échange, tu as deux fous et b2 en ligne de mire.
> Bxf6 | Il échange.
? Qxf6 | Reprends. | La dame. | Elle attaque b2 et soutient le centre.
* r:f6b2
> Qc2 | Il protège b2 et vise e4.
? c4 | Bloque l'aile dame. | Le pion c. | Le fou f8 s'ouvre vers b4 ou c5. Ta majorité avance déjà.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 Bg5 exd5 cxd5 h6 | Il veut garder le clouage.
> Bh4 | Il recule.
? g5/d6/a6 | Chasse-le. | Le pion g. | Un peu d'air pour ton roi, mais son fou n'a plus de vis-à-vis.
> Bg3 | Il part.
? Bg7 | La grande diagonale. | Le fou roi. | b2 au bout. Puis roque, ...d6, ...Te8 : une Benoni avec le pion b déjà en b5.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 Bg5 exd5 cxd5 d6 | L'autre ordre de coups.
> e4 | Il attaque b5.
? a6 | Protège. | Le petit pion a. | Pas ...Fe7 : Fxb5+ prendrait un pion avec échec.
! Be7 | Fxb5+ gagne un pion et ton aile dame s'écroule.
q 5.Fg5 est-il gênant ? | Il garde un petit avantage d'espace. Mais tu as ta majorité à l'aile dame et une partie à jouer.
+ Un peu : il est légèrement mieux
- Oui : tu es perdu
- Non : tu gagnes un pion

# blumenfeld-refus | S'il refuse autrement | 5.cxb5, 5.Cc3, 5.e3, 5.a4, 5.b3, 5.e4.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Il prend le pion b sans échanger en e6.
> cxb5 | Il abandonne d5.
? exd5 | Prends. | Le pion e. | Tu as le centre et aucun pion de moins.
> Nc3 | Il attaque d5.
? Bb7/d4 | Protège. | Le fou dame. | ...a6 et ...Fe7 suivent. Un Blumenfeld gratuit.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Un coup naturel.
> Nc3 | Il attaque b5 et défend d5.
? b4 | Chasse-le. | Le pion b. | S'il va en b5, ...a6 le ridiculise. En a4, il est au bord.
> Na4 | Au bord.
? exd5 | Échange. | Le pion e. | Il reprend, tu joues ...d6 et ...Fe7 : une Benoni avec un cavalier blanc hors jeu.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Il attaque la base.
> a4 | Il veut b5.
? b4/bxc4 | Passe. | Le pion b. | Le pion a4 lui a coûté un temps et la case b3.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Il protège c4.
> e3 | Trop calme.
? bxc4/Bb7 | Prends. | Le pion b. | d5 perd son soutien. ...Fa6 garde c4 un moment.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Il se jette en avant.
> e4 | Il espère ...d6.
? Nxe4 | Prends. | Le cavalier roi. | Un pion central, gratuit : Fd3 le chassera, et ce sera tout.
@ d4 Nf6 c4 e6 Nf3 c5 d5 b5 | Le dernier.
> b3 | Il protège c4 à l'ancienne.
? exd5/bxc4/Bb7 | Ouvre. | Le pion e. | Après cxd5, ...Fb7 attaque d5. La diagonale a1-h8 est affaiblie.
`,
);

const fajarowiczGambit = opening(
  {
    id: "fajarowicz-gambit",
    title: "Gambit Fajarowicz",
    description: "Le Budapest avec 3...Ce4 : on ne récupère pas le pion, on tend des pièges. Les bons, et ce qu'ils valent.",
    level: "advanced",
    side: "black",
    group: "gambits",
    moves: "d4 Nf6 c4 e5 dxe5 Ne4",
  },
  `
# fajarowicz-gambit-idee | 3...Ce4 : le cavalier au milieu | Il gêne d2, c3 et f2. Et ton pion ? On verra.
> d4 | Le pion dame.
? Nf6 | Attends. | Le cavalier roi. | Il ne sait pas ce qui l'attend.
> c4 | Il prend de l'espace.
? e5 | La surprise. | Le pion e, deux cases. | Le Budapest. Il n'a presque qu'un bon coup : prendre.
* surprised
> dxe5 | Il prend.
? Ne4/Ng4 | Au centre. | Le cavalier. | ...Cg4 attaque e5, ...Ce4 gêne tout son développement. La Fajarowicz.
* g:f8b4 r:e4f2
> Nf3 | Un amateur sur deux le trouve.
? Bb4+/Nc6 | Un échec gênant. | Le fou roi. | Cc3 est mauvais, Cbd2 passif, Fd2 perd la paire de fous.
> Nbd2 | Il bloque.
? Nc6/Qe7 | Attaque e5. | Le cavalier dame. | ...De7 suit et le pion e5 a deux attaquants. S'il joue a3, tu échanges en d2.
> a3 | Il demande.
? Bxd2+/Nxd2 | Échange. | Le fou, avec échec. | Le cavalier e4 garde sa place une seconde de plus.
> Nxd2 | Il reprend du cavalier.
? Nxd2 | Échange encore. | Le cavalier. | Il n'a plus personne pour garder e5.
> Bxd2 | Il reprend.
? Nxe5/O-O | Récupère. | Le cavalier. | Le pion est revenu. Il a la paire de fous : c'est son petit plus.
q Que vaut la Fajarowicz ? | Contre les meilleurs coups, il est nettement mieux. Contre tous les autres, c'est toi qui poses les questions.
+ Une arme surprise, pas un répertoire
- Une défense parfaite
- Un gambit qui perd en dix coups

# fajarowicz-gambit-piege | Le piège de f2 | ...d6, exd6, ...Fxd6 : et le roi ne voit rien venir.
@ d4 Nf6 c4 e5 dxe5 Ne4 Nf3 | Une version plus risquée, avec du venin.
? Nc6/Bb4+ | Développe. | Le cavalier dame. | Pas d'échec : tu prépares ...d6.
> a3 | Il empêche ...Fb4+.
? d6 | Offre un second pion. | Le pion d. | Tu veux ouvrir la colonne d et la diagonale de h2.
> exd6 | Il prend, par réflexe.
? Bxd6 | Reprends. | Le fou roi. | Regarde f2 et g3. Regarde aussi la colonne d.
* r:e4f2 r:d6g3
> g3 | Il veut développer son fou. Catastrophe.
? Nxf2 | Frappe ! | Le cavalier. | Il attaque dame et tour. Le roi doit prendre.
* happy
> Kxf2 | Il prend.
? Bxg3+ | Dévie. | Le fou, avec échec. | La colonne d s'ouvre avec échec. Sa dame est toute seule.
> hxg3 | Il prend encore.
? Qxd1 | Ramasse. | La dame. | Dame contre deux pièces. Le piège le plus célèbre de l'ouverture.
@ d4 Nf6 c4 e5 dxe5 Ne4 Nf3 Nc6 a3 d6 | S'il connaît, il ne prend pas.
> Qc2 | Il attaque ton cavalier. Le bon coup.
? Nc5 | Recule. | Le cavalier. | Voilà le défaut de cette version : b4 puis exd6, et tu cours après un pion.
q Quelle version choisir contre 4.Cf3 ? | ...Fb4+ limite les dégâts. ...Cc6 et ...d6 gagnent brillamment ou pas du tout.
+ ...Fb4+ en partie longue, ...Cc6 en blitz
- Toujours ...Cc6
- ...Dh4 contre tout

# fajarowicz-gambit-a3 | 4.a3 : la meilleure réponse | Il t'enlève l'échec en b4. Joue vite et ouvert.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Le coup du connaisseur.
> a3 | Plus d'échec en b4.
? d6 | Ouvre les lignes. | Le pion d. | Le piège de f2 marche ici aussi : exd6 Fxd6, puis g3 ? Cxf2.
> Qc2 | Il attaque le cavalier.
? Nc5 | Recule bien. | Le cavalier. | Il vise b3 et d3. ...Cc6 et ...Fe6 suivront.
> exd6 | Il garde le pion.
? Bxd6 | Développe. | Le fou roi. | Tu as deux pièces sorties contre une dame. Un pion de moins, du jeu.
> b4 | Il gagne de l'espace.
? Ne6 | La bonne case. | Le cavalier. | Il regarde d4 et f4. ...a5 attaquera b4 : trouve des cibles, ne reste pas passif.
@ d4 Nf6 c4 e5 dxe5 Ne4 a3 d6 | Il prend tout de suite.
> exd6 | Sans regarder.
? Bxd6 | Reprends. | Le fou roi. | Toujours la même menace cachée en f2.
> g3 | Le même oubli.
? Nxf2 | Encore ! | Le cavalier. | Si le roi prend, ...Fxg3+ et la dame d1 tombe.
* happy

# fajarowicz-gambit-dc2 | 4.Dc2, 4.Cd2 et 4.Dd5 | Il attaque ton cavalier. Trois réponses à connaître.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il attaque tout de suite.
> Qc2 | La dame vise e4.
? Bb4+/d5 | Échec d'abord. | Le fou roi. | Il doit bloquer, et ton cavalier gagne un soutien.
> Nc3 | Il bloque.
? d5 | Soutiens. | Le pion d. | Le cavalier e4 est défendu, c3 est cloué, et ...Ff5 regarde sa dame.
* r:c8f5
> e3 | Il se ferme.
? Bf5/O-O | Vise la dame. | Le fou dame. | Une découverte du cavalier e4 menace. Il doit y penser à chaque coup.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il propose l'échange.
> Nd2 | Solide.
? Nc5/Bb4/Nxd2 | Garde les pièces. | Le cavalier. | Son cavalier d2 bouche son fou et sa dame. ...Cc6 attaquera e5.
> Ngf3 | Il protège e5.
? Nc6 | Attaque-le. | Le cavalier dame. | ...De7 ou ...d6 ensuite. Il est à l'étroit dans sa propre cave.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il veut chasser le cavalier avec la dame.
> Qd5 | Elle sort seule.
? Bb4+/Nc5 | Échec. | Le fou roi. | S'il bouge le roi, ...Cxf2+ gagne. Il doit bloquer.
> Nd2 | Il bloque.
? Bxd2+ | Échange. | Le fou. | Tu ne laisses pas ton cavalier mourir. Ensuite roque, ...Cc6 et ...De7.
> Bxd2 | Il reprend.
? Nxd2 | Prends la paire. | Le cavalier. | Il n'a plus de fou dame. Puis roque et ...De7 sur e5.

# fajarowicz-gambit-erreurs | Ses erreurs naturelles | 4.Dd4, 4.Ff4, 4.e3, 4.f3, 4.Cc3 : ce que tu verras vraiment.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Un amateur sur trois le joue.
> Qd4 | Elle attaque et protège.
? Bb4+ | Échec. | Le fou roi. | Il doit bloquer, et sa dame va être chassée.
> Nd2 | Il bloque.
? Nxd2 | Échange. | Le cavalier. | Tu gagnes le temps qu'il te faut.
> Bxd2 | Il reprend.
? Nc6 | Attaque la dame. | Le cavalier dame. | Elle fuit, tu échanges en d2 et ...De7 reprend e5. Égalité, et c'est toi qui joues.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il développe et protège.
> Bf4 | Le fou quitte d2.
? Bb4+ | Échec. | Le fou roi. | Cc3 est cassé par ...Cxc3 : il doit rentrer son fou en d2.
> Bd2 | Il rentre.
? Nxd2 | Prends le fou. | Le cavalier. | Deux coups de fou pour rien, et tu as la paire.
> Nxd2 | Il reprend.
? Qe7/Nc6 | Attaque e5. | La dame. | Le pion revient toujours quand il a perdu du temps.
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il chasse ton cavalier avec le mauvais pion.
> f3 | Une horreur.
? Qh4+ | Échec. | La dame. | La diagonale e1-h4 est ouverte.
> g3 | Forcé, ou presque.
? Nxg3 | Prends. | Le cavalier. | Le pion h est cloué sur la tour : s'il prend, ta dame prend h1.
* r:h4h1 happy
@ d4 Nf6 c4 e5 dxe5 Ne4 | Il développe le mauvais cavalier.
> Nc3 | Il accepte des pions doublés.
? Nxc3/Bb4 | Abîme sa structure. | Le cavalier. | c3 et c4 doublés : deux cibles pour toute la partie.
> bxc3 | Il reprend.
? d6/Nc6 | Ouvre. | Le pion d. | S'il prend, ton fou arrive en d6. Sinon tu prends e5 : pion rendu, structure cassée.
`,
);

const petitsGambitsNoirs = opening(
  {
    id: "petits-gambits-noirs",
    title: "Petits gambits noirs en f5",
    description: "Calabrais, Adélaïde et Duras : trois façons de pousser ...f5 très tôt. L'une est bonne, l'autre amusante, la dernière est une folie.",
    level: "intermediate",
    side: "black",
    group: "gambits",
    moves: "e4 e5 f4 Nc6 Nf3 f5 exf5 e4",
  },
  `
# petits-gambits-noirs-adelaide | L'Adélaïde : 2...Cc6 et 3...f5 | Le contre-gambit le plus sain contre le gambit du roi.
> e4 | Un pion roi.
? e5 | Pareil. | Le pion e. | On attend son gambit.
> f4 | Le gambit du roi !
? Nc6/exf4/d5 | Développe sans prendre. | Le cavalier dame. | Tu gardes f4 en l'air et tu lui poses une question : que fait-il de son pion ?
> Nf3 | Huit amateurs sur dix.
? f5/exf4/d6 | Réponds par la même arme. | Le pion f, deux cases. | Le contre-gambit Adélaïde. Son pion e4 est attaqué, et ton pion e5 tient toujours f4.
* r:f5e4 surprised
> exf5 | Il prend.
? e4 | Chasse le cavalier. | Le pion e. | Ton pion e4 coupe son jeu en deux : le fou f1 et le cavalier f3 n'ont plus de cases.
> Ne5 | La seule bonne case.
? Nf6 | Garde e4. | Le cavalier roi. | Ton fou c8 regarde f5. Tu reprendras ce pion quand tu voudras.
> Nxc6 | Il échange, une fois sur trois. Un cadeau.
? dxc6 | Vers l'extérieur ! | Le pion d. | Tu ouvres le fou c8 et la colonne d. ...Fxf5 suit, et f4 l'enferme lui-même.
* r:c8f5
> d4 | Il cherche de l'air.
? Bxf5 | Reprends ton pion. | Le fou dame. | Matériel égal, deux pièces de mieux. Puis ...Dd7 et ...O-O-O.
q Quel pion blanc souffre le plus dans l'Adélaïde ? | Après ...e4, le pion f4 ferme la route de son propre fou c1.
+ Le pion f4 : il bloque son fou c1
- Le pion a2
- Le pion h2

# petits-gambits-noirs-adelaide-autre | Adélaïde : s'il joue autre chose | 4.fxe5, 4.Cxe5, 4.d3, 4.Cc3, 4.Fb5, 4.Fc4 et 3.fxe5.
@ e4 e5 f4 Nc6 Nf3 f5 | Il prend l'autre pion.
> fxe5 | Une faute.
? fxe4 | Attaque le cavalier. | Le pion f. | S'il bouge, tu prends e5. S'il reste, tu le manges.
> Ng1 | Retour à la maison, déjà.
? Nxe5 | Reprends. | Le cavalier. | Matériel égal, et il n'a pas une pièce dehors. Presque gagné au cinquième coup.
* happy
@ e4 e5 f4 Nc6 Nf3 f5 | Il prend avec le cavalier.
> Nxe5 | Il oublie que tu défends.
? Nxe5 | Prends. | Le cavalier. | fxe5 est interdit...
> fxe5 | Et pourtant il le fait.
? Qh4+ | L'échec qui punit f4. | La dame. | g3 ? Dxe4+ et la tour h1 tombe. Sinon son roi se promène.
* r:h4e1 happy
@ e4 e5 f4 Nc6 Nf3 f5 | Il se protège.
> d3 | Calme.
? d6 | Protège e5. | Le pion d. | Même structure des deux côtés, et tu es très bien. ...Cf6, ...Fe7, roque.
> Nc3 | Il développe.
? Nf6 | Toi aussi. | Le cavalier roi. | e4 est attaqué deux fois. Garde la tension : elle le gêne plus que toi.
@ e4 e5 f4 Nc6 Nf3 f5 | Il développe.
> Nc3 | Il défend e4.
? fxe4 | Prends. | Le pion f. | Son cavalier f3 est attaqué.
> Nxe5 | Il prend e5.
? Nf6 | Défends e4 et bloque h5. | Le cavalier roi. | Sans lui, Dh5+ faisait mal. Maintenant tout tient.
! Nxe5 | fxe5 : puis Dh5+ et Cxe4 arrivent. Le roque d'abord.
@ e4 e5 f4 Nc6 Nf3 f5 | Il sort le fou.
> Bb5 | Il cloue... trop tard.
? fxe4 | Prends. | Le pion f. | Le cavalier f3 doit bouger.
> Nxe5 | Il prend e5.
? Nxe5 | Prends. | Le cavalier. | Il reprend, et ...c6 gagne un temps sur le fou b5.
@ e4 e5 f4 Nc6 | Un amateur sur vingt-cinq ne développe même pas.
> fxe5 | Il croit gagner un pion.
? Qh4+ | Punis. | La dame. | Le grand classique contre f4 et fxe5.
> g3 | Il bloque.
? Qxe4+ | Fourchette. | La dame. | Roi et tour h1. Merci.
* happy

# petits-gambits-noirs-calabrais | Le calabrais : 1.e4 e5 2.Fc4 f5 | Un gambit du roi à l'envers contre le début du fou.
> e4 | Un pion roi.
? e5 | Pareil. | Le pion e. | Classique.
> Bc4 | Le début du fou.
? f5/Nf6/Nc6 | Frappe e4. | Le pion f, deux cases. | Le contre-gambit calabrais. Risqué : la diagonale de ton roi est ouverte.
* r:f5e4 surprised
> exf5 | Il prend, une fois sur deux.
? Nf6 | Bloque l'échec en h5. | Le cavalier roi. | Et tu prépares ...d5, qui chasse le fou et libère f5.
! d5 | Dh5+ ! d'abord, et ton roi doit marcher en e7.
> d3 | Le plus joué. Trop lent.
? d5 | Le centre entier. | Le pion d. | Le fou recule, ton fou reprend f5.
> Bb3 | Il recule.
? Bxf5 | Reprends. | Le fou dame. | Tu as rendu le gambit : pions égaux, centre à toi. ...Cc6, ...Fd6, roque.
* happy
@ e4 e5 Bc4 f5 exf5 Nf6 | L'autre coup fréquent.
> Nf3 | Il attaque e5.
? e4/d5 | Chasse. | Le pion e. | Le cavalier part au bord.
> Nh4 | Au bord.
? d5 | Gagne un temps. | Le pion d. | Deux pions au centre, fou attaqué. Ton pion f vaut bien cela.
q Que vaut le calabrais ? | Avec 3.d4 ou 3.d3 bien joués, il est mieux de presque un pion. En pratique, un amateur sur dix les trouve.
+ Douteux, mais les erreurs viennent vite
- Parfaitement sain
- Perdant par force

# petits-gambits-noirs-calabrais-autre | Calabrais : ses autres coups | 3.d3, 3.Dh5+, 3.Fxg8, 3.Df3, 3.Cf3, 3.Cc3, 3.d4.
@ e4 e5 Bc4 f5 | Il court après le mat du berger.
> Qh5+ | Un échec sans suite.
? g6 | Chasse-la. | Le pion g. | Ton pion f5 lui coupe la rangée : elle ne peut pas prendre e5.
> Qf3 | Elle recule vers f7.
? Nc6/Nf6 | Développe. | Le cavalier dame. | ...Cd4 ou ...Ca5 gagneront un temps. Sa dame a joué deux fois pour rien.
@ e4 e5 Bc4 f5 | Il échange son bon fou.
> Bxg8 | Il veut Dh5+.
? Rxg8 | Reprends. | La tour. | Tu as la paire de fous. Ne crains pas l'échec.
> Qh5+ | Il gagne h7.
? g6 | Laisse-lui h7. | Le pion g. | Sa dame va s'enfoncer loin de ses pièces.
> Qxh7 | Il prend.
? Rg7 | Chasse-la. | La tour. | Elle doit aller en h8, seule. ...fxe4 ou ...f4 et tu as le centre.
@ e4 e5 Bc4 f5 | Il joue un coup d'italienne.
> Nf3 | Il attaque e5.
? fxe4 | Prends. | Le pion f. | Le cavalier doit prendre e5 ou reculer.
> Nxe5 | Il menace Dh5+ et Ff7+.
? Qg5 | Double attaque ! | La dame. | Le cavalier e5 et le pion g2. Une bagarre où tu n'es pas moins bien.
* r:g5e5 r:g5g2
@ e4 e5 Bc4 f5 | Il soutient e4.
> d3 | Le bon plan.
? Nf6 | Développe. | Le cavalier roi. | Tu as une structure de gambit du roi, un temps en moins. Joue ...Cc6 et ...Fc5.
> Nf3 | Il attaque e5.
? fxe4 | Ouvre la colonne f. | Le pion f. | Après dxe4, ...Fc5 ou ...Fb4+ : ton roque court regardera f2.
@ e4 e5 Bc4 f5 | Il ouvre le centre.
> d4 | Le coup le plus fort.
? exd4 | Prends. | Le pion e. | Il va jouer Ch3 et roquer. Tu dois vite sortir ...Cf6 et te mettre à l'abri.
@ e4 e5 Bc4 f5 | Elle vise f5 et f7.
> Qf3 | Un peu simplet.
? Nf6/Nc6 | Développe. | Le cavalier roi. | Il bouche la colonne f : la dame ne voit plus f7.
! f4 | Dh5+ ! g6, puis Dxe5+ et la tour h8 tombe.

# petits-gambits-noirs-duras | Le Duras : 1.e4 f5 | Un pion et ton roi en courant d'air. Pour les soirs de fête.
> e4 | Il a à peine joué.
? f5/e5/c5 | Et tu fais ça. | Le pion f, deux cases. | Le gambit Duras. Franchement mauvais : presque deux pions de retard d'après la machine.
* surprised
> exf5 | Il prend, bien sûr.
? Nf6 | Le seul coup raisonnable. | Le cavalier roi. | Il garde h5. Dh5+ est la réfutation de tout le reste.
! Kf7 | Un amateur sur cinq ose. Dh5+ g6 fxg6+ : ton roi n'aura jamais de paix.
! d5 | Dh5+, et ton roi part en promenade en d7.
> d4 | Il prend le centre.
? d5 | Prends ta part. | Le pion d. | Ton fou c8 attaque f5. C'est la seule compensation.
* r:c8f5
> Nf3 | Naturel, mais il lâche f5.
? Bxf5 | Reprends. | Le fou dame. | Pion regagné. Il reste un peu mieux : la case e5 est un trou chez toi.
> Bd3 | Il propose l'échange.
? Bxd3/e6 | Accepte. | Le fou. | ...e6, ...Fd6, ...O-O. Une position jouable : tu as survécu.
@ e4 f5 exf5 Nf6 d4 d5 | S'il connaît la bonne case, il garde f5.
> Bd3 | Le bon coup.
? c5/e6 | Mets le feu au centre. | Le pion c. | Un pion de moins, donc pas de calme. ...e6 ouvrira ensuite tes fous.
> c3 | Il soutient d4.
? e6 | Ouvre encore. | Le pion e. | S'il prend, ton fou va en d6, puis roque : la colonne f est à toi.
q Pourquoi 1...f5 est-il si mauvais ? | Le pion f protège la diagonale e8-h5. Le donner au premier coup, sans pièce sortie, expose le roi pour rien.
+ Il ouvre la diagonale de ton roi sans rien gagner
- Il perd une pièce
- Il bloque ton fou f8

# petits-gambits-noirs-duras-autre | Duras : s'il ne prend pas simplement | 2.e5, 2.Cc3, 2.d3 et 3.g4.
@ e4 f5 | Il passe à côté.
> e5 | Un coup sur dix parties... et un soulagement.
? d6/Nc6 | Attaque la pointe. | Le pion d. | Tu as une sorte de hollandaise avec le pion e blanc avancé trop tôt.
> Nf3 | Il soutient.
? Nc6/dxe5 | Ajoute un attaquant. | Le cavalier dame. | Fb5 viendra : réponds ...dxe5. Ta colonne d et ton fou c8 s'ouvrent.
@ e4 f5 | Il défend e4.
> Nc3 | Il développe.
? fxe4 | Prends. | Le pion f. | Tu échanges ton mauvais pion contre son pion central.
> Nxe4 | Il reprend.
? Nf6/d5 | Conteste. | Le cavalier roi. | L'échange ouvre la colonne e ou g : ...d5 prendra le centre ensuite. À peine moins bien.
@ e4 f5 | Très timide.
> d3 | Il protège.
? d6 | Protège à ton tour. | Le pion d. | ...e5 et ...Cf6 suivent. Un gambit du roi avec un temps de moins : c'est jouable.
! fxe4 | dxe4 lui donne le centre et la colonne d.
@ e4 f5 exf5 Nf6 | Il s'accroche au pion.
> g4 | Il veut chasser ton cavalier.
? h6/g6 | Empêche g5. | Le petit pion h. | Son aile roi est trouée. ...d5 et ...e6 vont ouvrir les lignes.
! h5 | g5 ! Ce4, et ton cavalier manque de cases.
> d4 | Il prend le centre.
? e6/d5 | Casse la chaîne. | Le pion e. | S'il prend, tu reprends en ouvrant tes deux fous. Un pion de moins, mais du jeu.
q Laquelle des trois jouer en partie longue ? | L'Adélaïde tient la route ; le calabrais demande des nerfs ; le Duras est pour les copains.
+ L'Adélaïde
- Le Duras
- Aucune ne se joue jamais
`,
);

export const GAMBITS_BLACK = [schliemann, rousseau, stafford, latvian, elephant, fromGambit, marshall, icelandicPortuguese, englund, falkbeer, scharaHennig, blumenfeld, fajarowiczGambit, petitsGambitsNoirs];
