/** White after 1.e4 e5, beyond the Italian and the Spanish. Format: see build.ts. */
import { opening } from "./build";

export const ponziani = opening(
  {
    id: "ponziani",
    title: "La Ponziani",
    description: "1.e4 e5 2.Cf3 Cc6 3.c3. Vieille de plusieurs siècles, presque oubliée : un grand centre, peu de théorie et beaucoup de pièges.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nf3 Nc6 c3",
  },
  `
# ponziani-idea | L'idée : c3, puis d4 | Un grand centre, au prix de la case c3.
> e4 e5 Nf3 Nc6 | Le début le plus connu du monde. Et voici une bouteille que presque personne n'ouvre plus.
? c3 | Prépare d4 sans attendre. | Un petit pion soutient la case d4. | La Ponziani. Si ...exd4, tu reprendras avec un pion : e4 et d4 côte à côte.
* g:c3d4 g:d2d4
> Bc5 | La réponse la plus naturelle... et justement celle qui t'arrange.
? d4 | Prends le centre en attaquant le fou. | Le pion d avance de deux cases. | Trois effets d'un coup : le centre, le fou c5 et le pion e5.
> exd4 | Il doit prendre.
? cxd4 | Reprends avec le pion. | Le pion c3. | Voilà le grand centre promis, et il est arrivé avec un temps d'avance.
q Quel est le prix du coup 3.c3 ? | Le cavalier b1 perd sa case naturelle, et e4 n'est pas défendu. Les noirs doivent donc frapper vite : ...Cf6 ou ...d5.
+ Le cavalier b1 n'a plus la case c3, et e4 reste sans défense
- Le roi ne pourra plus roquer
- Le pion d2 est bloqué

# ponziani-exd4 | 3...Cf6 4.d4 exd4 : la pointe e5 | La réponse la plus jouée : tu avances et tu t'installes.
@ e4 e5 Nf3 Nc6 c3 Nf6 | Il attaque e4, que ton cavalier ne peut plus défendre par c3. Ne défends pas : contre-attaque.
? d4 | Frappe e5 au lieu de garder e4. | Le pion d avance de deux cases. | Tu menaces à la fois dxe5 et d5. À lui de choisir.
> exd4 | La prise la plus fréquente.
? e5 | Chasse le cavalier avant de reprendre. | Le pion e4 avance. | Le pion d4 ne s'envolera pas. Le cavalier, lui, doit partir tout de suite.
> Nd5 | La meilleure case.
? cxd4/Bc4 | Reprends ton pion. | Le pion c3. | Deux pions au centre et de l'espace. Le cavalier d5 est beau, mais il ne menace rien.
> d6 | Il attaque la pointe e5 : c'est tout son plan.
? Bb5 | Cloue le cavalier qui attaque e5. | Le fou f1 va loin. | c6 cloué, e5 respire. Tu vas roquer, puis jouer Cc3 pour échanger ce cavalier d5.
> Be7 O-O O-O | Chacun son abri.
? Nc3 | Demande au cavalier d5 ce qu'il veut. | Le cavalier b1 trouve enfin sa case. | S'il prend, bxc3 renforce d4. Plan : Te1, Ff4, et l'aile roi avec De2-e4.

# ponziani-nxe4 | 3...Cf6 4.d4 Cxe4 : le coup de fouet d5 | Il prend le pion, tu chasses l'autre cavalier.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 | Il prend. Ne cours pas après ce cavalier : regarde plutôt l'autre.
? d5/Bd3 | Avance sur le cavalier c6. | Le pion d fait un pas de plus. | Le cavalier part, et le pion e5 perd son seul défenseur.
> Ne7 | La retraite habituelle. Elle enferme le fou f8.
? Nxe5 | Récupère ton pion. | Le cavalier f3 capture. | Matériel égal, et ton pion d5 gêne tout son développement.
> Ng6 | Le bon coup : il demande au cavalier e5 de s'expliquer.
? Nxg6/Qe2/Qd4 | Échange, tout simplement. | Prends le cavalier. | Tu simplifies. Le cavalier e4 est maintenant seul au milieu de l'échiquier.
> hxg6 | Il reprend vers le centre et ouvre la colonne h.
? Qe2 | Attaque le cavalier sur la colonne du roi. | La dame devant ton roi. | Il doit défendre par la dame : les deux dames se retrouvent face à face.
> Qe7 | Forcé, ou presque.
? Be3 | Ferme la colonne avant qu'il ne la rouvre à son profit. | Le fou c1. | Les dames restent, et son cavalier e4 flotte. Suivent c4, Cd2 et le grand roque.
q Que vaut ton pion d5 dans cette structure ? | Il prend c6 et e6 : le cavalier dame et le fou c8 noirs manquent de cases. Soutiens-le par c4.
+ Il serre les noirs : garde-le avec c4
- Il est perdu, il faut l'échanger
- Il sert seulement à faire dame

# ponziani-d5 | 3...d5 : la réponse la plus sérieuse | Il frappe avant toi. Reste simple.
@ e4 e5 Nf3 Nc6 c3 d5 | Le test des connaisseurs : ton cavalier ne peut pas aller en c3 chasser la dame.
? exd5/Qa4 | Prends. | Le pion e4 capture. | Le plus sain. 4.Da4, qui cloue le cavalier, est l'autre grande idée.
> Qxd5 | La dame arrive au centre sans craindre Cc3.
? d4 | Prends ta place au centre. | Le pion d avance de deux cases. | Tu libères ton fou c1 et tu presses e5.
> exd4 | Il échange avant que tu ne pousses.
? cxd4 | Reprends. | Le pion c3. | Et maintenant la case c3 est libre : le cavalier va chasser la dame !
> Bg4 | Il cloue le cavalier qui garde d4.
? Be2/Nc3 | Décloue en développant. | Le fou f1, juste devant ton roi. | Simple. Si ...Fxf3, ton autre fou reprend et attaque la dame.
> Bb4+ | Un échec pour finir son développement.
? Nc3 | Pare en gagnant une case. | Le cavalier b1. | Jeu égal : tu as un pion isolé en d4 et des pièces libres. Roque, puis vise d5.
q Que faire de ce pion isolé en d4 ? | Il donne e5 et c5 à tes pièces. Garde du monde sur l'échiquier et prépare la poussée d5 ; en finale, il serait faible.
+ Garder les pièces et préparer d5
- Échanger toutes les pièces
- Le donner au plus vite

# ponziani-bc5 | 3...Fc5 : ton rêve se réalise | Un joueur sur cinq te laisse tout le centre.
@ e4 e5 Nf3 Nc6 c3 Bc5 d4 exd4 cxd4 | Tu as deux pions au centre et son fou est attaqué. Il a deux cases habituelles.
> Bb4+ | La plus fréquente. Cette fois, le pion c a quitté c3...
? Nc3 | ... donc le cavalier peut s'y mettre ! | Développe en parant l'échec. | Si le fou prend, ton centre devient encore plus gros.
> Nf6 | Il attaque e4, comme dans l'italienne. Mais ton fou n'est pas en c4 : ...d5 ne gagnera pas de temps.
? Bd3/d5 | Défends e4 en regardant h7. | Le fou f1, d'une diagonale modeste. | Tout tient : e4, d4, et bientôt ton roi. Tu es nettement mieux.
> d5 | Il doit réagir avant d'étouffer.
? e5 | Gagne de l'espace et chasse le cavalier. | Le pion e avance. | Le fou d3 se réveille : il vise h7. Le plan : O-O, puis jouer sur l'aile roi.
@ e4 e5 Nf3 Nc6 c3 Bc5 d4 exd4 cxd4 Bb6 | L'autre retraite. Le fou est à l'abri, mais le cavalier c6 ne l'est pas.
? d5 | Avance avec gain de temps. | Le pion d attaque le cavalier. | Il doit reculer, et le fou b6 regarde maintenant dans le vide.
> Nce7 | La meilleure case. En a5, b4 le gagnerait tout de suite.
? d6/Nc3 | Sacrifie ce pion pour l'étouffer. | Le pion d avance encore. | Superbe : s'il prend, son pion d7 et son fou c8 restent enfermés. Cc3 est plus calme.

# ponziani-autrement | S'il joue autre chose : ...d6, ...a6, ...h6 | Les coups prudents te donnent le centre.
@ e4 e5 Nf3 Nc6 c3 d6 | Le coup prudent. Il défend e5, mais enferme son fou f8. Rien ne presse e4.
? d4 | Prends ce qu'il te laisse. | Le pion d, deux cases. | Il ne peut pas tenir e5 confortablement.
> Bg4 | Il cloue le cavalier. Souvenir utile : quand ce fou sort, b7 n'est plus gardé.
? Qb3/Bb5/d5 | Vise b7. | La dame, sur la colonne b. | b7 est attaqué, et f7 le sera dès que ton fou ira en c4.
* g:b3b7 g:b3f7
@ e4 e5 Nf3 Nc6 c3 d6 d4 exd4 cxd4 Bg4 | S'il échange d'abord en d4 avant de clouer.
? Be2/Nc3/Qa4/Bb5 | Décloue simplement. | Le fou, une case. | Tu as le centre, bientôt le roque. Ton plan : Cc3, Fe3, h3, puis d5 au bon moment.
@ e4 e5 Nf3 Nc6 c3 a6 | Il craint Fb5... que tu ne comptais pas jouer. Un temps perdu, et h6 ne vaut pas mieux.
? d4 | Même recette. | Le grand coup de pion. | Contre un coup de bord, le centre.
> exd4 cxd4 d5 | Son meilleur sursaut.
? exd5 | Prends. | Le pion e4. | Sa dame va sortir, et ta case c3 est libre.
> Qxd5 | La voilà.
? Nc3 | Chasse-la. | Le cavalier b1. | Un temps de gagné. Son ...a6 n'a servi à rien : Fd3, O-O, Te1, et tu joues avec une pièce d'avance.
@ e4 e5 Nf3 Nc6 c3 f5 | Plus rare, plus agressif : il ouvre la chasse... devant son propre roi.
? d4/exf5 | Réponds au centre. | Toujours lui, le pion d. | e5 est attaqué, et la diagonale h5-e8 est ouverte pour ta dame.
> fxe4 | Il prend.
? Nxe5 | Prends aussi. | Le cavalier. | Dh5+ menace déjà. Son roi n'aura plus d'abri confortable.
q Comment reconnaître que tu peux jouer d4 sans calculer ? | Seuls ...Cf6, ...d5 et le rare ...f5 attaquent e4. Tout autre coup te laisse un tempo pour bâtir ton centre.
+ Quand son troisième coup n'attaque pas e4
- Quand il a roqué
- Quand la dame noire est sortie

# ponziani-autrement-2 | S'il joue autre chose après 4.d4 | ...d6, ...De7, ...Cg4 et ...Ce4.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 d6 | Il défend e5 et oublie e4... mais surtout, il se serre.
? Bb5/d5/Bd3 | Cloue le défenseur de e5. | Le fou f1 va loin. | Une espagnole où tu as déjà c3 et d4. Suite : Cbd2, O-O, et un centre qui ne bouge plus.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 e5 Qe7 | Il cloue ton pion e5 à ton roi. Malin, mais son fou f8 est enfermé.
? cxd4 | Reprends sans t'affoler. | Le pion c3. | e5 est défendu par d4, et sa dame bouche tout.
> d6 | Il insiste sur e5.
? Bb5 | Cloue le cavalier c6. | Toujours le même fou. | Un attaquant de moins sur e5. Tu roques, et la colonne e deviendra la tienne.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 e5 Ng4 | Le cavalier attaque e5, mais il n'a plus de case de retour.
? cxd4 | Reprends d'abord. | Tu connais ce coup. | e5 est solide. Au prochain coup, h3 enverra ce cavalier au bord.
> d6 | Il croit gagner e5.
? h3 | Chasse-le. | Un petit pion. | Il n'a que h6...
> Nh6 | ... et là-bas, il attend le bourreau.
? Bxh6/Nc3/Bb5 | Casse son aile roi. | Le fou c1. | Après gxh6, son roi n'aura plus d'abri. Continue par Fb5 et O-O.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 e5 Ne4 | Il va au centre sans soutien : la même erreur que d'habitude.
? Qe2/cxd4 | Attaque-le. | La dame, sur la colonne du roi. | S'il le soutient par ...d5, tu prends en passant : exd6, et le cavalier est cloué.

# ponziani-traps | Pièges à poser, pièges à éviter | Fb5+ qui rafle tout, et la suite folle avec ...Fxf2+.
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Ne7 Nxe5 d6 | Le piège le plus rentable de l'ouverture : il chasse ton cavalier d'un geste naturel.
* happy
? Bb5+ | N'y va pas du recul : donne échec ! | Le fou f1. | Le roi n'a pas de bonne réponse. Le cavalier e5 peut rester en prise.
! Nf3 | Trop sage. Ici un échec gagne bien davantage.
> c6 | Il bouche. Sur ...Fd7, Fxd7+ Dxd7 Cxd7 gagne la dame.
? dxc6 | Ouvre la diagonale. | Le pion d5 capture. | Ton cavalier e5 reste en l'air exprès : s'il le prend, cxb7+ détruit tout.
> bxc6 | Il reprend.
? Nxc6 | Sauve le cavalier en gagnant un pion. | Il prend en c6. | Il attaque la dame et le cavalier e7. Les noirs s'effondrent.
* g:c6d8 g:c6e7
@ e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Bc5 | À l'inverse, voici LE coup qui fait peur : il laisse son cavalier c6 et vise f2.
* r:c5f2 r:e4f2 worried
? dxc6 | Prends : c'est la moins mauvaise suite. | Le pion d5 capture. | Tu gagnes une pièce, mais ton roi va se promener.
! Be3 | ...Fxe3 et ta structure est ruinée, sans rien en échange.
> Bxf2+ | Comme prévu.
? Ke2 | Le seul coup. | Le roi, une case en avant. | Matériel énorme, roi au grand air : jeu très difficile pour toi.
q Tu joues la Ponziani et tu crains cette suite. Que faire au cinquième coup ? | Après 4...Cxe4, 5.Fd3 ! d5 6.Cxe5 est calme et équilibré : la bonne réponse aux adversaires préparés.
+ Choisir 5.Fd3, plus calme que 5.d5
- Jouer 5.dxe5, qui gagne une pièce
- Reprendre le cavalier avec le roi
`,
);
