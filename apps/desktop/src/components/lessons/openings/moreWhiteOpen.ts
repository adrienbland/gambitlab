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

export const fourKnights = opening(
  {
    id: "four-knights",
    title: "Les quatre cavaliers",
    description: "1.e4 e5 2.Cf3 Cc6 3.Cc3. L'ouverture la plus saine qui soit : espagnole tranquille ou écossaise ouverte, à toi de choisir.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nf3 Nc6 Nc3 Nf6",
  },
  `
# four-knights-idea | L'idée : tout le monde dehors | Développer, puis choisir entre Fb5 et d4.
> e4 e5 Nf3 Nc6 | Pas de piège, pas de folie : l'ouverture des principes, un petit blanc sec et franc.
? Nc3 | Défends e4 en développant. | Le cavalier dame. | Ton pion e4 est tenu. C'est maintenant e5 qui est vraiment menacé.
> Nf6 | Il fait la même chose. Quatre cavaliers, deux pions, un miroir parfait.
? Bb5/d4 | Casse le miroir : presse c6, ou ouvre le centre. | Le fou f1 va jusqu'en b5. | Fb5 menace Fxc6 puis Cxe5. d4 ouvre tout : c'est l'écossaise des quatre cavaliers.
* g:b5c6 g:f3e5
q Pourquoi 4.Fc4, si naturel, est-il un peu moins bon ici ? | ...Cxe4 ! et si Cxe4, ...d5 attaque ton fou et ton cavalier ensemble : c'est la fourchette du centre.
+ À cause de 4...Cxe4 5.Cxe4 d5, la fourchette du centre
- Parce que le fou bloque le roque
- Parce que f7 est trop bien défendu

# four-knights-symmetry | L'espagnole symétrique : 4...Fb4 | Casser le miroir au bon moment, puis jouer d4.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 | Il te copie jusqu'au bout. Ne t'énerve pas : celui qui joue le premier garde l'initiative.
? O-O | Roque. | Petit roque. | Ton roi est à l'abri, et le cavalier c3 n'est plus cloué.
> O-O | Encore pareil.
? d3 | Consolide e4. | Un petit pion. | Le fou c1 respire, il va clouer à son tour.
> d6 | Toujours le miroir.
? Bg5/Ne2/Bxc6 | Cloue le cavalier f6. | Le fou c1. | La menace : Cd5, et son roque se fissure.
> Bxc3 | Il doit sortir du miroir, car Cd5 arrivait.
? bxc3 | Reprends. | Le pion b. | Tes pions sont doublés, mais tu as les deux fous et la case d4 pour tes pions.
> Qe7 | Il prépare ...Cd8-e6, pour chasser ton fou g5.
? Re1/Bh4/d4 | Soutiens e4 avant de jouer d4. | La tour f1. | Le plan : d4, puis Fc4 ou Ff1. Ton centre avance pendant que son cavalier voyage.
q Combien de temps peut-il te copier ? | Dès que ton coup crée une menace, il doit répondre. Après 7.Fg5, copier par ...Fg4 permet Cd5, et tu arrives le premier.
+ Jusqu'à ta première vraie menace
- Toute la partie, sans risque
- Jusqu'au roque seulement

# four-knights-rubinstein | 4...Cd4 : la variante Rubinstein | Il rend coup pour coup. Simplifie ou garde le fou.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 | Au lieu de défendre e5, il attaque ton fou. C'est la meilleure réponse noire.
? Nxd4/Bc4/O-O | Échange, et tu as une position saine. | Prends ce cavalier. | Simple. Fc4 garde plus de pièces, avec une partie plus riche.
> exd4 | Il attaque ton cavalier c3.
? e5 | Contre-attaque au lieu de reculer. | Ton pion e4 attaque aussi un cavalier. | Chacun menace un cavalier : tout va s'échanger.
> dxc3 | Il prend.
? exf6 | Prends aussi. | Le pion e5. | Égalité parfaite. Mais il reste un pion en c3 à surveiller.
> Qxf6 | La bonne reprise. S'il avale d2 avec échec, Fxd2 te donne une belle avance.
? dxc3 | Reprends. | Le pion d. | Ton fou c1 et ta dame ont des lignes ouvertes.
> Qe5+ | L'échec habituel, qui vise aussi ton fou b5.
? Be2/Qe2 | Pare en protégeant tout. | Le fou revient devant ton roi. | Fe2 garde les dames. De2 les échange : la position est égale, sans une ride.
q Quel est ton plan si les dames restent ? | O-O, Fd3, Te1 : sa dame en e5 est exposée, chaque pièce qui sort peut gagner un temps contre elle.
+ Roquer et gagner des temps contre la dame e5
- Pousser les pions de l'aile roi tout de suite
- Prendre c7 à tout prix

# four-knights-scotch | L'écossaise des quatre cavaliers : 4.d4 | La grande ligne, claire et facile à jouer.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 | Si tu aimes les lignes ouvertes, voici l'autre porte.
? d4/Bb5 | Ouvre le centre. | Le pion d avance de deux cases. | Toutes tes pièces auront des diagonales.
> exd4 | Il prend.
? Nxd4 | Reprends. | Le cavalier f3. | Un cavalier au centre, e4 bien gardé.
> Bb4 | La meilleure réponse : il cloue le gardien de e4.
? Nxc6 | Échange avant de défendre e4. | Prends le cavalier c6. | Sinon ...Cxe4 devenait gênant.
> bxc6 | Il reprend vers le centre.
? Bd3 | Défends e4 et vise h7. | Le fou f1. | Une pièce, deux services. Et la case g1 attend ton roi.
> d5 | Il se libère.
? exd5 | Échange. | Le pion e4. | Tu ouvres la colonne e.
> cxd5 O-O O-O | Tout le monde est couché.
? Bg5/h3 | Cloue le cavalier qui défend d5. | Le fou c1. | d5 est attaqué une fois de plus.
> c6 | Il le soutient.
? Qf3 | Amène la dame. | Vers l'aile roi. | Elle menace Fxf6. Plan : Ca4 ou Ce2-g3, tours en e1 et d1, et le trou de c5 pour ton cavalier.

# four-knights-scotch-2 | L'écossaise : il prend en d4, ou sort ...Fc5 | Les deux réponses les plus jouées après 4...Fb4.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4 | Quatre joueurs sur dix font ça. Ils amènent ta dame au centre, et plus rien ne peut la chasser.
* happy
? Qxd4 | Reprends. | La dame. | Il n'a plus de cavalier en c6 pour l'attaquer. ...c5 la chasserait, mais abandonnerait d5 et d6.
> d6 | Il prépare son développement.
? Bf4/Be3/Bg5/f3 | Développe côté dame. | Le fou c1. | Ta dame est splendide : O-O-O vient avec du jeu sur d6.
> Be7 | Il va roquer.
? O-O-O | Place ta tour face à d6. | Grand roque. | Maintenant f3, puis g4-h4 : l'attaque part toute seule, tu as plus d'espace.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bc5 | Il attaque ton cavalier d4. Ne défends pas : échange.
? Nxc6/Be3 | Débarrasse-toi du problème. | Le cavalier prend c6. | S'il reprend du pion d, tu échanges les dames et son roi reste au centre.
> bxc6 | Le bon côté.
? Bd3 | Même recette qu'avant. | Le fou, vers h7. | O-O, puis Ca4 pour attaquer ce fou c5 : tu connais déjà cette musique.

# four-knights-center-fork | 3...Fc5 : ton tour de magie | Un joueur sur quatre oublie d'attaquer e4.
@ e4 e5 Nf3 Nc6 Nc3 Bc5 | Le coup paraît naturel. Il permet pourtant la fourchette du centre, à ton avantage.
* g:f3e5 surprised
? Nxe5 | Prends quand même ! | Le cavalier f3 capture un pion défendu. | Tu donnes un cavalier... pour une seconde.
> Nxe5 | Il reprend.
? d4 | Attaque deux pièces. | Le pion d avance de deux cases. | Fourchette ! Le fou et le cavalier sont touchés : la pièce revient.
> Bd6 | La moins mauvaise réponse.
? dxe5 | Reprends ta pièce. | Le pion d. | Matériel égal.
> Bxe5 | Il a sauvé son pion.
? Bd3/f4 | Développe, et prépare f4. | Le fou f1. | Tu auras O-O et f4 avec un temps sur ce fou. Un grand centre mobile.
@ e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Bxf2+ | Beaucoup préfèrent abîmer ton roi avant de reprendre. Garde ton calme.
? Kxf2 | Prends. | Le roi. | Tu ne roqueras plus, mais tu vas avoir tout le centre.
> Nxe5 | Voilà.
? d4 | Prends le centre avec un temps. | Le pion d. | Son cavalier doit fuir. Tu as les deux fous et deux pions centraux.
> Qf6+ | L'échec naturel.
? Kg1 | Mets-toi à l'abri. | Le roi rentre à la maison. | Dame et cavalier noirs sont tous les deux gênés par e5. Puis h3 et Rh2 : le roque à la main.

# four-knights-blancs-autrement | S'il joue autre chose après 4.Fb5 | ...d6, ...a6 et ...Fc5.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 d6 | Le plus fréquent. Il défend e5, mais cloue lui-même son cavalier c6.
? d4 | Frappe tant que c6 est cloué. | Le pion d, deux cases. | d5 menace de gagner le cavalier.
> Bd7 | Il décloue.
? Bxc6/O-O | Échange pour ouvrir le jeu. | Le fou contre le cavalier. | Il cède e5 ou d4. Plan : De2, O-O, Td1 et la pression sur e5.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 | Comme dans l'espagnole. Mais ici e4 est défendu, et cela change tout.
? Bxc6 | Prends ! | Le fou. | Le pion e5 ne tient plus qu'à un fil.
> dxc6 | Il reprend.
? Nxe5 | Sers-toi. | Le cavalier. | Dans l'espagnole, ...Dd4 reprenait le pion. Ici, le cavalier c3 garde e4.
> Qd4 | Il essaie la vieille recette.
? Nf3 | Recule en chassant la dame. | D'où il vient. | S'il prend en e4, ton cavalier c3 ramasse la dame ! Tu as un pion net.
! Nxf7 | Trop gourmand : le roi reprend et tu n'as pas assez d'attaque.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 | Le fou se place en face du tien. Et e5 est de nouveau en l'air.
? O-O/Nxe5/Bxc6 | Roque d'abord, la menace reste. | Petit roque. | Tu gardes Cxe5 suivi de d4 en réserve.
> O-O | Il n'a rien vu.
? Nxe5 | La fourchette du centre, encore. | Le cavalier. | Tu connais le tour.
> Nxe5 | Il prend.
? d4 | Reprends ta pièce. | Le pion d. | Puis f4 et e5 : tes pions roulent sur ses cavaliers.

# four-knights-blancs-autrement-2 | S'il joue autre chose au troisième coup | ...d6, ...Fb4 et ...a6.
@ e4 e5 Nf3 Nc6 Nc3 d6 | Prudent. Il ne menace rien : prends le centre.
? d4 | Ouvre. | Le pion d avance de deux cases. | Contre tout coup passif, c'est la même réponse.
> Bg4 | Il cloue ton cavalier pour attaquer d4.
? Bb5 | Cloue le sien ! | Le fou f1. | Clouage contre clouage : la menace d5 est la tienne.
> a6 | Il demande.
? Bxc6+ | Échange avec échec. | Prends. | Ses pions sont cassés, et tu garderas un centre fort. Suite : h3, Fe3, Dd3 et le grand roque.
@ e4 e5 Nf3 Nc6 Nc3 Bb4 | Il cloue déjà... sauf que ton roi n'est pas sur la diagonale : d2 te protège.
? Nd5/Bc4/Bd3 | Attaque ce fou. | Le cavalier saute au centre. | Il doit bouger encore, ou se laisser échanger.
> Nf6 | Il laisse le fou.
? Nxb4 | Prends la paire de fous. | Le cavalier. | Un avantage modeste mais durable.
> Nxb4 | Il reprend.
? d4/Nxe5/c3 | Ouvre pour tes deux fous. | Le centre, toujours. | Les fous aiment l'espace. Après a3, son cavalier devra encore reculer.
@ e4 e5 Nf3 Nc6 Nc3 a6 | Il évite Fb5. Un coup de bord pour rien.
? d4 | Punis au centre. | Tu connais ce coup. | Écossaise avec un temps de plus : Cxd4, puis Fe2 ou Fg5, et O-O.

# four-knights-traps | Pièges à poser et à éviter | Le miroir de trop, et la gourmandise en e5.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bg4 | Il a copié un coup de trop. Voici pourquoi le premier arrivé gagne.
? Nd5 | Profite du clouage de f6. | Le cavalier c3 saute au centre. | Deux attaquants sur f6, et le fou b4 est en prise.
> Nd4 | Il copie encore !
? c3 | Attaque deux pièces d'un seul pion. | Un petit pion, à l'aile dame. | Le cavalier d4 et le fou b4 sont touchés ensemble. Lui n'a pas de coup aussi fort à copier.
* g:c3d4 g:c3b4 happy
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 | Maintenant, un piège pour toi. Le pion e5 a l'air gratuit...
* r:f3e5 worried
q Que se passe-t-il après 5.Cxe5 De7 6.Cf3 ? | 6...Cxb5 7.Cxb5 Dxe4+ et la dame reprend b5 : tu perds une pièce. Si tu prends e5, il faut soutenir par 6.f4.
+ 6...Cxb5 puis ...Dxe4+ gagne une pièce
- Tu as un pion de plus, tout va bien
- La dame noire est perdue
? Nxd4/Bc4/O-O/Ba4 | Joue sain. | Échange, ou garde ton fou. | Prendre en e5 n'est pas perdant, mais il faut connaître la suite. Reste simple.
`,
);

export const bishopsOpening = opening(
  {
    id: "bishops-opening",
    title: "L'ouverture du fou",
    description: "1.e4 e5 2.Fc4. Une italienne sans la Petroff, avec le gambit Ourousov en réserve et f4 toujours possible.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Bc4",
  },
  `
# bishops-idea | L'idée : le fou d'abord | Viser f7 et garder le pion f libre.
> e4 e5 | Presque tout le monde sort le cavalier. Toi, tu commences par le fou.
? Bc4 | Vise f7. | Le fou f1, sur la grande diagonale. | L'ouverture du fou. Il empêche aussi ...d5, le coup libérateur des noirs.
* g:c4f7 g:c4d5
> Nf6 | La réponse la plus fréquente. Il attaque e4.
? d3/d4 | Défends e4 sans te presser. | Un petit pion. | Simple et solide. d4, plus piquant, lance le gambit Ourousov : une autre leçon.
> Nc6 | Il se développe.
? Nf3/Nc3 | Choisis ta partie. | Le cavalier roi, ou le cavalier dame. | Cf3 rejoint l'italienne lente. Cc3 garde f4 en réserve, comme dans la viennoise.
q Quel est l'intérêt de jouer Fc4 avant Cf3 ? | Il évite la Petroff (2.Cf3 Cf6) et laisse le pion f libre pour f4. En échange, e5 n'est pas encore attaqué.
+ Éviter la Petroff et garder f4 possible
- Mater en f7 au quatrième coup
- Empêcher les noirs de roquer

# bishops-c6 | Contre ...c6 et ...d5 | Son meilleur plan : bâtir un centre. Tu le mets sous pression.
@ e4 e5 Bc4 Nf6 d3 c6 | Il prépare ...d5 avec gain de temps sur ton fou. C'est le plan le plus logique.
? Nf3/Bb3 | Attaque e5 avant qu'il n'avance. | Le cavalier roi. | Son centre sera grand, mais il faudra le nourrir.
> d5 | Voilà.
? Bb3 | Recule, garde la tension. | Sur la même diagonale. | Ne prends pas en d5 : cela réunirait ses pions. Ici e4 et e5 restent face à face.

> Bd6 | Il défend e5.
? Nc3/exd5/O-O | Ajoute un attaquant sur d5. | Le cavalier dame. | Il doit décider : avancer, prendre, ou laisser le centre sous tension.
> dxe4 | Il simplifie.
? Ng5/dxe4/Nxe4 | Vise f7 avant de reprendre. | Le cavalier f3 saute. | f7 est attaqué deux fois, et e4 ne se sauvera pas.
> O-O | Il défend f7 en roquant.
? Ncxe4/Ngxe4 | Reprends. | Un cavalier. | Deux cavaliers actifs, un fou en b3 qui voit loin. Plan : O-O, Df3, et la case f5.

# bishops-nc6 | Contre ...Cc6 : une italienne sur mesure | Et ce qui arrive s'il joue ...d6 ou ...d5 trop vite.
@ e4 e5 Bc4 Nf6 d3 Nc6 Nf3 | La position la plus fréquente du cours : une italienne, et il n'a jamais eu le choix de la Petroff.
> Bc5 | Le coup normal.
? c3/O-O/Nc3 | Construis comme dans l'italienne. | Un petit pion pour soutenir d4. | Ton plan : O-O, Te1, Cbd2-f1-g3, et d4 au bon moment. Tu connais déjà cette maison.
@ e4 e5 Bc4 Nf6 d3 Nc6 Nf3 d6 | Très joué, et imprudent : le fou f8 est enfermé et f7 n'est gardé que par le roi.
? Ng5 | Vise f7 avec deux pièces. | Le cavalier saute. | Il ne peut pas roquer, ni défendre f7 autrement que par ...d5.
* g:g5f7 g:c4f7
> d5 | Forcé, et il a donc perdu un temps avec ...d6.
? exd5 | Prends. | Le pion e4. | Comme dans les deux cavaliers, mais avec un coup de plus pour toi.
> Nxd5 | L'erreur habituelle.
? Nc3/O-O/Nxf7 | Ajoute une pièce avant de frapper. | Le cavalier dame. | d5 et f7 craquent ensemble. Cxf7 immédiat est bon aussi : ton d3 a déjà ouvert le fou c1.
@ e4 e5 Bc4 Nf6 d3 Nc6 Nf3 d5 | Il ouvre le centre avant d'avoir roqué.
? exd5 | Prends. | Le pion e4. | Son roi est encore au milieu.
> Nxd5 | Il reprend.
? O-O | Roque : la tour ira en e1. | Petit roque. | e5 devient une cible : Te1 vient, et la moindre pièce mal défendue tombera.

# bishops-bc5 | Contre 2...Fc5 : jouer Cc3 et chasser le fou | Le miroir, avec un petit plan facile.
@ e4 e5 Bc4 Bc5 | Il te copie. Deux fous qui se regardent en chiens de faïence.
? Nc3/Nf3/d3 | Protège e4 et surveille d5. | Le cavalier dame. | Dg4 et f4 deviennent possibles, et une menace discrète existe : Ca4.
> Nf6 | Son meilleur coup : il garde g4.
? d3/Nf3 | Consolide e4. | Un petit pion. | Ton fou c1 est libre, le pion f aussi.
> d6 | Il consolide à son tour.
? Na4/Nf3/f4/h3 | Va échanger son bon fou. | Le cavalier c3, au bord. | Contre un fou en c5, cette manœuvre donne la paire de fous.
> Bb6 | Il attend.
? Nxb6 | Prends-le. | Le cavalier. | Tu as les deux fous dans une position qui peut s'ouvrir par f4 : un petit avantage durable.
@ e4 e5 Bc4 Bc5 Nc3 Nc6 | S'il sort l'autre cavalier, g7 n'est gardé par personne.
? Qg4/d3/Nf3 | Attaque g7. | La dame, loin sur la colonne g. | Une vraie question posée tout de suite.
> g6 | Il défend en trouant ses cases noires.
? Qf3 | Change de cible. | La dame, sur la colonne f. | Dxf7 mat est menacé.
> Nf6 | Il pare.
? Nge2 | Développe sans gêner la dame. | Le cavalier roi, par e2. | Puis d3, Fg5 : le trou en f6 le fera souffrir longtemps.

# bishops-urusov | Le gambit Ourousov : 3.d4 | Un pion possible contre des lignes ouvertes.
@ e4 e5 Bc4 Nf6 | La version épicée. Tout va dépendre de la vitesse.
? d4/d3 | Ouvre le centre. | Le pion d avance de deux cases. | Tu laisses e4 en prise. L'idée : dame au centre et grand roque éclair.
> exd4 | Il prend le bon pion.
? Nf3 | Ne reprends pas : développe. | Le cavalier roi. | Le gambit Ourousov. S'il prend en e4, ta dame arrive en d4 avec un temps.
> Nxe4 | Accepté.
? Qxd4 | Attaque le cavalier et g7. | La dame. | Elle domine tout l'échiquier, et il n'a pas de cavalier en c6 pour la chasser.
> Nf6 | La bonne retraite.
? Bg5/Nc3 | Cloue-le. | Le fou c1. | Chaque coup développe une pièce. Il a un pion, tu as trois coups d'avance.
> Be7 | Il décloue.
? Nc3 | Développe. | Le dernier cavalier. | Le grand roque est prêt.
> c6 | Il prépare ...d5 : la défense la plus solide.
? O-O-O | Mets ta tour face à d5. | Du côté dame. | Puis Dh4, The1, Fd3 : toutes tes pièces regardent son roi.
q Que vaut ce gambit contre la meilleure défense ? | Avec ...Cf6, ...Fe7, ...c6 et ...d5, il tient : la position est à peu près égale. Mais il doit trouver tous ces coups.
+ Environ l'égalité, mais les noirs doivent être précis
- Il gagne de force
- Il perd tout de suite

# bishops-urusov-refuse | Ourousov : il ne prend pas comme prévu | ...Cxe4, ...Cc6, ...d6 et ...Fc5.
@ e4 e5 Bc4 Nf6 d4 Nxe4 | Il prend e4 au lieu de d4. Son cavalier est en l'air et f7 brûle.
? dxe5 | Reprends en fermant la retraite f6. | Le pion d. | Menaces : Dd5, qui vise e4 et f7, et Fxf7+.
> c6 | Il garde d5.
? Qe2 | Attaque le cavalier. | La dame, sur la colonne du roi. | S'il le soutient par ...d5, tu prends en passant et le cavalier est cloué.
> Nc5 | Il s'enfuit.
? Nf3/Nc3/Be3/a4 | Développe. | Un cavalier. | Ton pion e5 le gêne, tu vas roquer : très bonne position.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nc6 | Il se développe : tu rejoins le gambit écossais.
? e5/O-O | Chasse le cavalier. | Le pion e avance. | Suit ...d5, Fb5, Cxd4 : une position saine et vivante.
> d5 | La bonne contre-attaque.
? Bb5 | Cloue c6 au lieu de reculer. | Le fou change de diagonale. | Tu reprendras d4 au coup suivant.
> Ne4 | Au centre.
? Nxd4 | Reprends le pion. | Le cavalier f3. | c6 est attaqué deux fois. Plan : Fxc6, O-O, puis f3 pour chasser le cavalier.
@ e4 e5 Bc4 Nf6 d4 exd4 Nf3 d6 | Il veut rester solide.
? Nxd4/O-O/Qxd4 | Reprends tranquillement. | Le cavalier. | Plus d'espace, roi bientôt à l'abri : rien à prouver, tu es un peu mieux.

# bishops-autrement | S'il joue autre chose : ...d6, ...h6, ...c6 | Les coups tranquilles du deuxième coup.
@ e4 e5 Bc4 d6 | Le plus courant après les cavaliers. Son fou f8 se retrouve derrière.
? Nf3/Nc3/d4 | Attaque e5 et prépare d4. | Le cavalier roi. | Contre un coup passif : le centre.
> h6 | Il craint Cg5, et perd un temps.
? d4/Nc3/O-O | Punis au centre. | Le pion d avance de deux cases. | Tu as deux pièces dehors et lui aucune. Ouvre !
> exd4 | Il cède.
? Nxd4 | Reprends. | Le cavalier. | Plan : Cc3, Ff4, De2 et grand roque, ou O-O et f4. Il étouffe un peu.
@ e4 e5 Bc4 d6 Nf3 Bg4 | Il cloue. Souviens-toi que ce clouage a une faille : regarde le mat de Légal, plus loin.
? h3/d4/Nc3/c3 | Demande-lui de choisir. | Un petit pion. | S'il prend, ta dame arrive en f3 avec une menace en f7.
> Bh5 | Il garde le clouage.
? d4/Nc3/c3/g4 | Ouvre. | Le pion d. | g4 pourra toujours chasser le fou. Ton centre et ton avance de développement parlent d'eux-mêmes.
@ e4 e5 Bc4 c6 | Il annonce ...d5 sans avoir sorti une pièce.
? d4/Nc3/Nf3 | Frappe avant lui. | Le pion d. | La tension monte, et c'est toi qui es développé.
> d5 | Fidèle à son plan.
? exd5 | Prends. | Le pion e4. | On ouvre pendant que son roi est au centre.
> cxd5 | Il reprend en attaquant le fou.
? Bb5+/Bb3 | Sauve-le avec un échec. | Vers b5. | Il doit boucher. Ensuite dxe5 ou Cf3 : son centre devient une cible.

# bishops-autrement-2 | S'il sort la dame, ou s'il attaque trop tôt | ...Df6, ...Dg5, ...f5 et ...b5.
@ e4 e5 Bc4 Qf6 | Il rêve du mat du berger. Sa dame prend la case du cavalier.
? Nf3/Nc3 | Développe, f2 est gardé. | Le cavalier roi. | Il couvre tout. Au prochain coup, ton autre cavalier visera d5 et la dame.
> Bc5 | Il insiste.
? Nc3/O-O | Prépare Cd5. | L'autre cavalier. | Cd5 attaquerait la dame et c7 : il doit déjà se défendre.
@ e4 e5 Bc4 Qg5 | La dame vise g2. Faut-il défendre ce pion ? Regarde ce qu'il lui en coûterait.
? Nf3 | Attaque-la en développant. | Le cavalier roi. | Si elle prend g2, elle est au milieu des loups.
> Qxg2 | Elle prend.
? Rg1 | Chasse-la. | La tour. | La colonne g est à toi maintenant.
> Qh3 | Elle s'échappe. À ton tour de gagner.
? Bxf7+ | Fais sortir le roi. | Un sacrifice en f7. | Si le roi prend, Cg5+ attaque le roi et la dame. S'il va en d8, Tg3 la chasse.
* g:f3g5 happy
@ e4 e5 Bc4 f5 | Un gambit letton mal placé : ton fou empêche déjà son roque.
? d3/Nc3/d4/Nh3 | Défends et ouvre ton jeu. | Un petit pion. | Pas besoin de prendre. Dh5+ est dans l'air dès que f5 bouge.
> fxe4 | Il ouvre lui-même.
? Qh5+ | Profite de la diagonale. | La dame, au bord. | S'il bloque par ...g6, Dxe5+ gagne la tour h8.
@ e4 e5 Bc4 b5 | Un faux gambit Evans, à l'envers.
? Bxb5 | Prends. | Le fou. | Ici il n'a pas de centre à prendre avec un temps. Un pion de plus, sans douleur : Cf3 et O-O ensuite.

# bishops-traps | Pièges à poser et à éviter | Le mat de Légal, et la dame blanche sortie trop tôt.
@ e4 e5 Bc4 d6 Nf3 Bg4 Nc3 h6 | Le plus beau piège de l'ouverture. Le cavalier f3 est cloué à ta dame... mais il va bouger.
* g:c4f7 g:f3e5
? Nxe5 | Offre ta dame ! | Le cavalier cloué prend un pion. | S'il prend le cavalier, Dxg4 : un pion de plus. S'il prend la dame...
> Bxd1 | Il ne résiste pas.
? Bxf7+ | Premier échec. | Le fou frappe en f7. | Son roi n'a qu'une case.
> Ke7 | Forcé.
? Nd5# | Conclus. | L'autre cavalier saute au centre. | Mat de Légal : trois pièces légères contre une dame qui regarde.
q Ce piège marche-t-il si ...Cc6 est déjà joué et que le fou est en g4 ? | Avec un cavalier en c6, ...Cxe5 reprend et défend le fou g4 : tu perds une pièce. Vérifie toujours qui garde e5.
+ Non : ...Cxe5 prend et garde le fou g4
- Oui, toujours
- Oui, mais seulement après le roque
@ e4 e5 Bc4 Nf6 | Et ne tombe pas toi-même dans la précipitation.
? d3/d4/Nc3 | Joue l'ouverture. | Un pion central, ou un cavalier. | Df3 ou Dh5 pour mater en f7 : contre ...Cf6, cela ne marche plus et tu perds du temps.
! Qh5 | ...Cxh5 : ta dame est tout simplement prise.

`,
);

export const centerGame = opening(
  {
    id: "center-game",
    title: "La partie du centre",
    description: "1.e4 e5 2.d4 exd4 3.Dxd4. La dame sort au troisième coup, contre tous les conseils, pour un grand roque éclair.",
    level: "beginner",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 d4 exd4 Qxd4 Nc6 Qe3",
  },
  `
# center-idea | L'idée : dame en e3 et grand roque | Un plan simple, un prix honnête.
> e4 e5 | On t'a dit de ne pas sortir ta dame trop tôt ? C'est vrai. Voici l'exception qui a du caractère.
? d4 | Ouvre le centre au deuxième coup. | Le pion d avance de deux cases. | Lignes ouvertes tout de suite.
> exd4 | Presque tout le monde prend.
? Qxd4 | Reprends avec la dame. | Elle prend en d4. | La partie du centre. Tu vas perdre un temps, mais tu sais où tu vas.
> Nc6 | Il gagne ce temps.
? Qe3/Qa4/Qc4/Qd3 | Range la dame où elle travaille. | Une case devant le roi. | En e3, elle freine ...d5, prépare Dg3 et libère d1 pour ta tour.
> Nf6 | Il vise e4.
? Nc3 | Défends e4. | Le cavalier dame. | Suivent Fd2 et O-O-O : en trois coups, ton roi est rangé et ta tour regarde d7.
* g:c1d2 g:a1d1
q Que vaut cette ouverture ? | Contre un jeu précis, les noirs sont un peu mieux : tu as perdu un temps. Contre un adversaire surpris, ton plan se joue tout seul.
+ Une bonne surprise, un peu inférieure contre un jeu précis
- Une ouverture gagnante de force
- Une faute grave, à ne jamais jouer

# center-bb4 | La ligne principale : 4...Cf6 et 5...Fb4 | La meilleure défense. Roque, puis attaque avec Dg3.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 | Il cloue le gardien de e4 : c'est la réponse que choisissent les bons joueurs.
? Bd2/a3 | Décloue et prépare le roque. | Le fou c1, une case. | a3 pour échanger ce fou est aussi très bon.
> O-O | Il roque et prépare ...Te8 contre ta dame et ton pion e4.
? O-O-O | Ne traîne pas. | Grand roque. | Roques opposés : la course est lancée.
> Re8 | Sa tour regarde e4, et ta dame derrière.
* r:e8e3
? Bc4/Qg3/Qf4 | Sors le fou vers f7. | Le fou f1. | Si ...Cxe4, Cxe4 Txe4, ta dame va en g3 ou f3 et attaque : une compensation, pas une certitude.
> d6 | Il consolide.
? Nf3 | Développe. | Le cavalier roi. | Ton plan : Cg5, h4, The1. Le sien : ...Fe6 et ...a6-b5. Le premier au roi adverse gagne.
q Contre 5...Fb4, quel échange te simplifie la vie ? | Après a3 Fxc3 Dxc3, tu as la paire de fous et ta dame vise g7. Puis f3 tient e4. Calme et solide.
+ 6.a3 pour prendre la paire de fous
- 6.e5 qui gagne le cavalier
- 6.Dg3 et la dame prend g7 gratuitement

# center-d6 | Contre ...d6 et ...Fe7 : l'attaque roule | Le dispositif passif le plus courant.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 d6 | Un joueur sur quatre joue ce petit coup. Il ne te gêne pas : déroule ton plan.
? Nc3/Nf3/Bd2 | Défends e4, prépare le roque. | Le cavalier dame. | Le même ordre à chaque fois : Cc3, Fd2, O-O-O.
> Nf6 | Il se développe.
? Bd2 | Dégage la première rangée. | Le fou c1. | Une pièce modeste, mais elle ouvre la porte au roi.
> Be7 | Il va roquer.
? O-O-O | Range ton roi. | Grand roque. | Ta tour vise déjà d6.
> O-O | Il roque de l'autre côté : c'est ce que tu voulais.
? f4/Be1/Kb1 | Avance à l'aile roi. | Le pion f. | Cf3 puis e5 : tes pions du centre passent devant, sa tour e8 arrive trop tard.
> Re8 | Il vise ta dame à travers son fou.
? Nf3/Qg3 | Continue sans craindre la tour. | Le cavalier roi. | Dame en g3 ou f2, Fd3, h3 et g4 : tout avance vers son roi.
q Où ta dame est-elle la plus utile après le grand roque ? | De g3, elle vise g7 et soutient e5, hors de portée de la tour e8.
+ En g3
- En e3, pour toujours
- En a3

# center-be7 | Contre ...Fe7 et ...d5 : la rupture | S'il connaît la bonne idée, simplifie.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Be7 | Discret mais malin : il prépare ...d5, qui ouvrirait le jeu sur ton roi.
? Bd2/Bc4 | Continue ton plan. | Le fou c1. | Fc4 empêche ...d5, au prix d'un coup.
> d5 | Voilà.
? exd5 | Prends. | Le pion e4. | On ne laisse pas ...d4 arriver.
> Nxd5 | Il reprend en attaquant ta dame.
? Nxd5 | Échange le cavalier gênant. | Ton cavalier c3. | Moins de pièces, moins de danger.
> Qxd5 | Sa dame est belle, mais elle est au milieu.
? Ne2 | Vise f4 et c3. | Le cavalier roi, sans bloquer le fou longtemps. | Le cavalier gagnera un temps sur la dame. Puis O-O-O : égalité, et tu connais mieux que lui.
> Bg4 | Il développe avec une pointe.
? Nf4 | Attaque la dame. | Le cavalier saute. | Elle doit partir. Ensuite Fd3 ou O-O-O, avec un jeu clair pour les deux.

# center-autrement | S'il joue autre chose au quatrième coup | ...Fb4+, ...b6, ...De7 et ...Cb4.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 b6 | Un joueur sur cinq ! Il veut ...Fc5 pour chasser ta dame. C'est lent.
? Nc3/Bd2/Nf3 | Développe : Cd5 arrive. | Le cavalier dame. | Son fou b7 regardera e4, mais tu auras déjà roqué.
> Bb7 | Le fou, sur la grande diagonale.
? Bd2/Nf3 | Roque bientôt. | Le fou c1, une case. | O-O-O, f4, Cf3 : tu as plus d'espace partout.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bb4+ | Un échec trop tôt : ton cavalier n'est pas encore cloué.
? Bd2/c3 | Bloque et propose l'échange. | Le fou. | Fd2 garde ton grand roque. c3 gagne un temps, mais prend la case du cavalier.
> Nf6 | Il se développe.
? a3/Nc3 | Demande au fou. | Un petit pion. | Échange, et ta dame n'a plus rien à craindre sur e1-a5 : roque et joue.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nb4 | Il menace la fourchette en c2 ! La seule vraie menace du coup.
* r:b4c2 worried
? Qe2/Qb3/Qd2/Na3 | Garde c2 sans t'affoler. | La dame peut reculer d'une case. | La fourchette est parée. Il devra encore bouger ce cavalier après a3 ou c3.
> Nc6 | Il rentre : deux coups perdus.
? Nc3 | Développe avec un temps d'avance. | Le cavalier dame. | Reprends le plan : Fd2, O-O-O. Ta dame reviendra en e3.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Qe7 | Il vise e4, et enferme son propre fou.
? Nc3 | Défends e4 et prépare Cd5. | Le cavalier dame. | Cd5 frappera la dame et c7 : elle devra déjà repartir.

# center-autrement-2 | S'il ne chasse pas ta dame | ...Df6, ...c5, ...d6 et ...Cf6 au troisième coup.
@ e4 e5 d4 exd4 Qxd4 Qf6 | Il propose l'échange des dames. Rien ne t'y oblige.
? Qc4/Qe3/Nf3 | Garde la tienne, la sienne gêne son cavalier. | Vers l'aile dame. | c7 est attaqué, et Cc3-d5 viendra gagner un temps.
> Nc6 | Il se développe.
? Nc3/Nf3 | Prépare Cd5. | Le cavalier dame. | Sa dame en f6 est une cible, la tienne en c4 est une menace.
@ e4 e5 d4 exd4 Qxd4 c5 | Il chasse ta dame avec un pion : d5 et d6 seront faibles pour toujours.
? Qe5+/Qd3 | Donne un échec utile. | La dame, au centre. | Il doit bloquer et enfermer une pièce. Sans dames, d6 restera un trou.
> Qe7 | Il propose l'échange.
? Qxe7+ | Accepte ici. | Prends. | La finale est pour toi : sa structure a un trou, la tienne aucun.
> Bxe7 | Il reprend.
? Nc3/Bf4 | Vise d5. | Le cavalier. | d5 est ta case. Cd5, Ff4, O-O-O : simple et fort.
@ e4 e5 d4 exd4 Qxd4 d6 | Rien ne menace ta dame : elle peut rester un moment.
? Nc3/Be3/Nf3 | Développe. | Le cavalier dame. | Quand ...Cc6 viendra, la dame ira en d3 ou d2, et tu auras déjà une pièce de plus dehors.
@ e4 e5 d4 exd4 Qxd4 Nf6 | Il attaque e4 avant de chasser la dame.
? Nc3/Nf3/Bg5 | Défends e4 en développant. | Le cavalier dame. | Pas e5 tout de suite : ...Cc6 ! attaquerait la dame et ce pion.

# center-autrement-3 | S'il ne prend pas en d4 | ...Cc6, ...d6, ...f6 et ...Cf6 au deuxième coup.
@ e4 e5 d4 Nc6 | Une idée de Nimzowitsch : il laisse e5 sous pression.
? d5/dxe5/Nf3 | Gagne de l'espace avec un temps. | Le pion d avance sur le cavalier. | Il recule, et toi tu as un beau centre. Plan : Cf3, c4, Cc3.
> Nce7 | Il s'enroule.
? Nf3/c4/Be3/Nc3 | Développe en attaquant e5. | Le cavalier roi. | Ses deux cavaliers et son fou se marchent dessus. Prends ton temps.
@ e4 e5 d4 d6 | Il défend. Tu peux entrer dans une finale agréable.
? dxe5/Nf3/Nc3/Ne2 | Échange. | Le pion d. | Le but : lui retirer le droit de roquer.
> dxe5 | Il reprend.
? Qxd8+/Nf3 | Échange les dames. | Prends en d8. | Le roi doit reprendre et ne roquera plus.
> Kxd8 | Voilà.
? Nc3/Nf3/Bc4/Be3 | Développe vers d5. | Le cavalier dame. | Fd2 ou Fe3, O-O-O+ avec échec ! Un petit avantage sans aucun risque.
@ e4 e5 d4 f6 | Il défend du mauvais pion : la diagonale vers son roi s'ouvre.
? Bc4/dxe5/Nf3 | Occupe cette diagonale. | Le fou f1. | Il ne pourra plus roquer facilement. Suite : Cf3, O-O, et sus au roi.
@ e4 e5 d4 Nf6 | Il attaque e4 en oubliant e5.
? dxe5 | Prends. | Le pion d. | Le cavalier est chassé à son tour.
> Nxe4 | Il se croit bien installé.
? Qe2 | Attaque-le. | La dame, colonne du roi. | S'il recule, tu gardes un pion e5 fort qui gêne tout son développement.

# center-traps | Pièges à poser et à éviter | Le fou offert en c5, et la colonne e.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bc5 | Il attaque ta dame. Réflexe naturel, bourde complète. Pourquoi ?
* surprised
? Qxc5 | Regarde ce qui défend ce fou. | Rien ne le garde. | Une pièce entière. La dame en e3 voyait déjà jusqu'en c5.
> d6 | Il chasse ta dame, un peu tard.
? Qa3/Qg5/Qc4 | Mets-la en lieu sûr. | Loin des cavaliers. | Une pièce de plus : développe, échange, et le tour est joué.
@ e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 | À toi maintenant de ne pas courir. e5 a l'air de gagner un temps sur ce cavalier...
? Nc3 | Développe d'abord. | Le cavalier dame. | Bien : la dame garde e4, le centre reste sain.
! e5 | ...Cg4 ! attaque ta dame, et e5 tombe après ...d6. C'est toi qui perds du temps.
> Bb4 | Encore un danger : la colonne e.
* r:e8e3
q Que risques-tu si ton roi reste en e1 avec la dame en e3 ? | Après ...O-O et ...Te8, tout ce qui bouge en e4 découvre une attaque sur ta dame et ton roi. Roque vite, côté dame.
+ Une attaque sur la colonne e : il faut roquer vite
- Rien, la dame protège tout
- Un mat en h2
? Bd2/a3 | Prépare le roque. | Le fou c1. | Le bon réflexe. Dans cette ouverture, chaque temps compte double.
`,
);

export const friedLiver = opening(
  {
    id: "fried-liver",
    title: "4.Cg5 : le foie frit et tout le reste",
    description: "Contre les deux cavaliers : le foie frit, la Lolli, la folle contre-attaque Traxler, et quoi faire si l'adversaire connaît 5...Ca5.",
    level: "intermediate",
    side: "white",
    group: "white-e4",
    moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5",
  },
  `
# fried-idea | L'idée : deux pièces sur f7 | Un coup primitif, et pourtant parfaitement sain.
> e4 e5 Nf3 Nc6 Bc4 Nf6 | Les deux cavaliers. Il attaque e4, mais il a laissé f7 à la seule garde de son roi.
? Ng5 | Attaque f7 une deuxième fois. | Le cavalier f3 saute. | « Un coup de bousilleur », disait-on autrefois. Les ordinateurs l'aiment bien, eux.
* r:g5f7 r:c4f7
> d5 | La seule réponse vraiment bonne : couper la diagonale.
? exd5 | Prends avec le pion. | Le pion e4. | Il est à la croisée des chemins : quatre coups possibles, dont un très mauvais.
! Bxd5 | ...Cxd5, puis exd5 Dxg5 : ton cavalier g5 tombe. Prends toujours du pion.
q Après 5.exd5, quel coup noir est le plus joué... et le plus risqué ? | 5...Cxd5 est joué presque une fois sur deux, et permet le foie frit. Les connaisseurs choisissent 5...Ca5.
+ 5...Cxd5, qui permet le foie frit
- 5...Ca5
- 5...Cd4

# fried-main | Le foie frit : 6.Cxf7 | Le sacrifice et la meilleure défense, ...Cb4.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 | Il reprend, et le cavalier d5 devient le seul rempart contre ton fou.
? Nxf7 | Sacrifie pour sortir le roi. | Le cavalier frappe f7. | Dame et tour attaquées : le roi doit prendre.
> Kxf7 | Forcé, ou presque.
? Qf3+ | Échec, et le cavalier d5 est attaqué. | La dame, sur la colonne f. | Deux attaquants sur d5. Seul le roi peut le garder.
> Ke6 | Il s'accroche à sa pièce.
? Nc3 | Un troisième attaquant. | Le cavalier dame. | d5 est cloué au roi. Tout le monde le vise.
> Ncb4 | La meilleure défense : il soutient d5 et menace ...Cxc2+.
? O-O/Bb3 | Ne défends pas c2 : roque ! | Petit roque. | S'il prend en c2, ton d4 ouvre les lignes et le roi ne survivra pas longtemps.
> c6 | Il soude d5.
? d4 | Ouvre le centre sur son roi. | Le pion d, deux cases. | La tour arrive en e1. Plan : Te1, dxe5, Ce4. Reprends d5 quand cela ouvre encore une ligne.
q Faut-il se presser de récupérer la pièce ? | Tant que le roi est en e6, chaque pièce que tu amènes vaut plus que ce cavalier cloué, qui ne partira pas.
+ Non : on ajoute d'abord des attaquants
- Oui, au premier échec possible
- Oui, sinon la partie est nulle

# fried-king | Le foie frit : il se défend mal | ...Ce7, ...Cd4, ...Re8, ...Rg8 : les vraies parties.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 | Un joueur sur trois rentre à la maison. Il rend la pièce sans abri.
? Bxd5 | Reprends, avec une menace de mat en f7. | Le fou. | Un pion de plus et son roi ne roquera jamais.
> Qf6 | Il pare en proposant l'échange.
? Bxc6+ | Casse d'abord ses pions. | Le fou prend, échec. | Puis De3 ou De2 : tu gardes les dames, et il reste avec un roi nu et des pions cassés.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 | Il croit se cacher derrière h7.
* happy
? Bxd5+/Qxd5+ | Prends avec échec. | La diagonale est ouverte. | Il ne peut plus que boucher en vain.
> Qxd5 | Désespoir.
? Qxd5+ | Continue. | La dame reprend. | Il ne lui reste que ...Fe6, et Dxe6 est mat.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 | Il défend d5 avec l'autre cavalier : c'est solide, mais son fou f8 est enfermé.
? d4 | Ouvre le centre. | Le pion d. | Fg5 et O-O-O arrivent. Chaque ligne ouverte mène à ce roi.
> c6 | Il soude.
? Bg5/dxe5/O-O | Attaque le défenseur e7. | Le fou c1. | Prochaine étape : O-O-O, dxe5 et la tour en d1. Trois pièces sur d5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 | Il attaque ta dame au lieu de défendre d5.
? Bxd5+ | Prends avec échec. | Le fou. | Ta dame n'a pas le temps d'être prise.
> Kd6 | Le roi continue sa promenade.
? Qd1/Qf7/Qd3 | Mets ta dame à l'abri. | Elle peut même rentrer chez elle. | Matériel récupéré, un pion de plus, un roi en d6. Suite : d3, Ce4+, c3.

# fried-lolli | L'attaque Lolli : 6.d4 | Ouvrir d'abord, sacrifier ensuite.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 | Même position que le foie frit. Il existe une version plus patiente.
? d4/Nxf7 | Ouvre le centre avant de frapper f7. | Le pion d, deux cases. | L'attaque Lolli. S'il se trompe, Cxf7 frappera encore plus fort qu'avant.
> exd4 | La prise naturelle, et l'erreur.
? O-O | Roque : la colonne e est ouverte pour ta tour. | Petit roque. | La menace, maintenant, c'est Cxf7 suivi de Df3+ et Te1+.
> Be7 | Il attaque ton cavalier et se croit prêt.
? Nxf7 | Maintenant ! | Le cavalier frappe. | Le même sacrifice, mais avec ta tour déjà en jeu.
> Kxf7 | Il prend.
? Qf3+ | Échec et double attaque. | Tu connais ce coup. | Fxd5+ suit, et Te1 cloue tout ce qui reste sur la colonne e.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4 Nxd4 | La meilleure défense. Attention, cette fois le sacrifice immédiat est moins clair.
? c3 | Attaque ce cavalier. | Un petit pion. | S'il recule en e6, tu échanges sur e6 et d5 tombe.
> Ne6 | Il recule en attaquant g5...
? Qxd5 | ... et oublie d5. | Prends avec la dame, pas avec le fou. | S'il échange les dames et prend g5, ton fou c1 reprend : une pièce nette. Seul ...b5 ! compliquait la partie.
! Bxd5 | ...Cxg5 ! et ton fou c1 ne peut pas reprendre : la dame noire garde g5.
q Foie frit ou Lolli ? | Contre la meilleure défense, 6.Cxf7 vaut plus que 6.d4. Mais la Lolli gagne presque seule contre ...exd4, et ...Cxd4 suivi de ...b5 est dur à trouver.
+ Le foie frit est le plus fort, la Lolli le meilleur piège
- La Lolli gagne de force
- Aucun des deux ne vaut un pion

# fried-na5 | S'il connaît : 5...Ca5 et 8.Fd3 | Garder le pion et attendre l'orage.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 | Quatre joueurs sur dix. Pas de foie au menu : il attaque ton fou et vise l'initiative.
? Bb5+ | Donne échec avant de reculer. | Le fou, vers b5. | L'échec sert à abîmer ses pions.
> c6 | Le meilleur : il offre un pion pour gagner du temps.
? dxc6 | Prends. | Le pion d5. | Tu auras un pion de plus, lui des pièces actives.
> bxc6 | Il attaque encore ton fou.
? Bd3/Be2/Qf3 | Une retraite étrange, mais très bonne. | Le fou, sur la diagonale de h7. | Il bloque ton pion d, mais il garde e4 : ton cavalier aura une case de repli.
> h6 | Le plus joué. Ce n'est pas le plus précis.
? Ne4 | Voilà pourquoi le fou est en d3. | Le cavalier recule au centre. | Dans la ligne 8.Fe2, il devait rentrer en f3 et ...e4 le chassait encore.
> Nd5 | Il évite l'échange, car il est mené d'un pion.
? O-O/Nbc3/b3 | Range ton roi. | Petit roque. | Plan : Cbc3, Te1, b3 et Fb2. Ton pion d avancera plus tard. Aucune hâte, tu as un pion de plus.
> Nf4 | Il court après ton fou.
? Be2/Re1 | Garde-le si tu peux. | Une case en arrière. | d3 ou d4 ouvrira ton fou c1 contre ce cavalier. Lui doit prouver que son activité vaut un pion.
q Quel est ton plan général dans cette ligne ? | Le temps joue pour le pion de plus. Développe, échange des pièces, et vise c6 et a7, pions isolés.
+ Finir le développement, puis échanger des pièces
- Attaquer le roi à tout prix
- Rendre le pion immédiatement

# fried-na5-2 | 5...Ca5 6.Fb5+ Fd7 et la ligne 8.Fe2 | Le bouche-trou en d7, et la suite classique.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ Bd7 | Il refuse de donner un pion... et n'en récupère pas pour autant.
? Qe2 | Attaque e5 au lieu d'échanger. | La dame, une case. | Si tu prends d7, sa dame reprend et vise d5. Ici, e5 est en danger.
! Bxd7+ | ...Dxd7 aide les noirs : ils roquent long et reprennent d5 avec de l'activité.
> Be7 | Il se développe.
? Nf3/O-O/Nc3/Bxd7+ | Reviens attaquer e5. | Le cavalier g5. | e5 est attaqué deux fois. Son cavalier a5 est loin de l'action.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 | L'autre grande ligne, celle des anciens. Ton cavalier s'est installé en e5.
> Bd6 | Il l'attaque.
? d4/f4 | Soutiens-le. | Le pion d, deux cases. | S'il ne prend pas en passant, ton cavalier est inexpugnable.
> exd3 | Il prend au passage.
? Nxd3 | Reprends. | Le cavalier. | Il est mieux là : il garde f4 et b4, et ferme la colonne d.
> O-O O-O Qc7 | Il vise h2.
? h3/g3 | Pare calmement. | Un pion devant ton roi. | Puis Cc3, Fe3 ou Ff4. Il a les deux fous et du jeu, tu as un pion : partie équilibrée.

# fried-fritz | 5...Cd4 et 5...b5 : les variantes pièges | Fritz et Ulvestad : deux idées cousines, une même parade.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 | La variante Fritz. Le cavalier avance au lieu de reculer.
? c3/d6 | Chasse-le. | Un petit pion. | Sans ce coup, il s'installe et menace ...b5.
> b5 | L'idée : il attaque ton fou, car ton pion attaque son cavalier.
? Bf1 | Le recul incroyable. | Il rentre chez lui ! | Le meilleur coup. En f1, il garde g2 : ...Dxg5 ne menacera plus rien, et b5 reste en prise.
! Bd3 | ...Ff5 et ...Dxd5 : les noirs ont tout le jeu.
> Nxd5 | Il laisse deux pièces en l'air.
? cxd4/Nxf7/Ne4/Nh3 | Prends le cavalier. | Le pion c3. | Il va prendre g5, et tu auras un échec.
> Qxg5 | Voilà.
? Bxb5+ | Échec, et un pion. | Le fou f1 repart au combat. | Son roi doit aller en d8. Puis O-O : pion de plus et roi noir au centre.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 | La variante Ulvestad : ...b5 tout de suite.
? Bf1 | Encore le même recul ! | Une case pour la vie. | b5 pend, c6 aussi, et g2 est gardé. Retiens-le : contre ...b5, Ff1.

> Nxd5 | Le meilleur.
? Bxb5 | Prends maintenant. | Le fou. | Le cavalier c6 est cloué et tu as un pion de plus. Suite : O-O et d4, pour ouvrir sur son roi.

# fried-traxler | La contre-attaque Traxler : 4...Fc5 !? | Il ignore f7 et vise f2. Garde la tête froide.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 | Un joueur sur dix ose. Il te laisse prendre f7... pour frapper en f2.
* r:c5f2 r:f6e4 surprised
q Quelle prise en f7 est la plus simple à jouer ? | 5.Fxf7+ gagne un pion et le droit de roquer, sans ouvrir ton roi. 5.Cxf7 est plus fort sur le papier, mais il faut tout savoir par cœur.
+ 5.Fxf7+, avec un pion sain
- Aucune, il faut roquer
- 5.Dh5
? Bxf7+/Nxf7 | Prends avec le fou. | Un échec. | Son roi doit bouger : il ne roquera plus.
> Ke7 | Il attaque ton fou.
? Bc4/Bb3/Bd5 | Ramène-le. | Hors de portée du roi. | Tu as un pion de plus et tu menaces de revenir en f7. Il a du jeu sur la colonne f, pas davantage.
> Rf8 | Il vise f2 par la colonne.
? O-O/Nc3 | Roque. | Petit roque. | f2 est solide.
> d6 | Il se développe.
? c3/Nc3 | Prépare d4 contre son fou. | Un petit pion. | Puis d4 avec gain de temps. Échange des pièces : son roi en e7 n'aime ni l'ouverture, ni la finale avec un pion de moins.

# fried-traxler-2 | La Traxler acceptée : 5.Cxf7 Fxf2+ | La mêlée la plus folle des ouvertures ouvertes.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 | Si tu veux le grand frisson. Tu attaques dame et tour, il va tout sacrifier.
> Bxf2+ | Le coup de Traxler.
? Kf1 | Ne prends pas ce fou. | Le roi se glisse à côté. | Prendre permet ...Cxe4+ et ...Dh4, une forte attaque. En f1, tu restes en vie avec du matériel.
! Kxf2 | ...Cxe4+ puis ...Dh4 : jouable, mais ton roi va vivre un enfer. Rf1 est plus sûr.
> Qe7 | Il garde le fou et sauve sa dame.
? Nxh8 | Prends la tour. | Le cavalier. | Il est perdu dans le coin, mais tu as une tour entière d'avance.
> d5 | Il ouvre toutes les lignes.
? exd5 | Prends. | Le pion e4. | Ferme aussi la route de ton fou, tant pis.
> Nd4 | Il menace ...Dc5 et ...Fg4.
? d6 | Un coup d'ordinateur, à retenir. | Le pion d5 avance ! | Il dévie la dame et rouvre la diagonale du fou vers g8 : Ff7+ redevient possible.
> Qxd6 | Il reprend.
? c3 | Chasse le cavalier qui mène l'attaque. | Un petit pion. | Tu as beaucoup de matériel. Rends-en une partie pour calmer le jeu : c'est toujours la bonne défense.
q Et si tu n'aimes pas ce genre de tempête ? | 5.Fxf7+ est solide, et 4.d3 au coup précédent évite tout. Il n'y a aucune honte à choisir le vin calme.
+ Jouer 5.Fxf7+, ou 4.d3 à la place de 4.Cg5
- Abandonner l'italienne
- Jouer 5.d3 et laisser f7

# fried-autrement | S'il joue autre chose : ...De7, ...Cxe4, ...h6 | Quand il ne trouve pas ...d5.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 | Il défend f7 avec la dame. Cela ne suffit pas.
? Bxf7+ | Prends avec échec. | Le fou, cette fois. | La dame ne peut pas reprendre sans tomber : Cxf7.
> Kd8 | Le roi se cache.
? Bb3/Bc4 | Ramène le fou. | Sur sa diagonale. | Un pion de plus, un roi noir coincé : développe avec d3, Cc3, O-O, puis f4.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 | Il prend e4 et attaque ton cavalier. Là encore, un seul bon remède.
? Bxf7+ | L'échec d'abord. | Le fou. | Cxf7 paraît plus fort, mais ...Dh4 ! menace mat et retourne la partie.
! Nxf7 | ...Dh4 ! menace mat en f2 : c'est toi qui dois te défendre.
! Nxe4 | ...d5 : la fourchette du centre récupère la pièce.
> Ke7 | Forcé.
? d4 | Ouvre le centre, laisse tes pièces en prise. | Le pion d, deux cases. | La diagonale du fou c1 s'ouvre vers son roi. Il ne pourra pas tout prendre.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 | Il attaque ton cavalier sans avoir vu la menace.
* happy
? Nxf7 | Fourchette ! | Le cavalier. | Dame et tour. Et le roi ne peut pas prendre : ton fou garde f7.
> Qe7 | La dame fuit.
? Nxh8 | Encaisse. | La tour. | Une tour de plus. Ressors ton cavalier dès que tu peux, puis échange tout.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Ne7 | Il recule et bouche son fou f8.
? d4/Nc3 | Ouvre pendant qu'il est en désordre. | Le pion d, deux cases. | Ton pion d5 tient, e5 craque, et f7 est toujours visé.

# fried-prevent | S'il t'empêche de jouer Cg5 | 3...h6 et 3...Fe7 : la peur du foie frit.
@ e4 e5 Nf3 Nc6 Bc4 h6 | Beaucoup de joueurs ont été échaudés. Ils jouent ...h6 par principe : c'est un temps pour toi.
? d4/O-O/c3 | Ouvre le centre. | Le pion d, deux cases. | Il a un coup de retard au moment où les lignes s'ouvrent.
> exd4 | Il prend.
? Nxd4/O-O/c3 | Reprends, ou continue à te développer. | Le cavalier. | Une écossaise avec un coup de plus. Suite : O-O, Cc3, f4.
@ e4 e5 Nf3 Nc6 Bc4 Be7 | La défense hongroise. Elle empêche Cg5, mais elle est passive.
? d4/O-O/d3 | Même remède. | Le pion d. | Contre une défense passive, on prend le centre.
> d6 | Il tient e5.
? d5/dxe5/h3/O-O/c3 | Gagne de l'espace sur le cavalier. | Le pion d avance. | Le cavalier recule et ses pièces s'étouffent. Plan : c4, Cc3, puis l'aile dame.
q Un adversaire joue 3...h6. Que faut-il en retenir ? | Un coup de pion au bord ne développe rien. L'avance de développement se transforme en ouvrant le centre, pas en attendant.
+ Ouvrir le centre : tu as un temps d'avance
- Sacrifier quand même en f7
- Attaquer le pion h6 tout de suite
`,
);
