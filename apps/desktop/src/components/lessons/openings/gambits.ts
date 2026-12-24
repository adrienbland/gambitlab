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
? c3 | Offre un pion. | Le pion c avance d'une case. | Le gambit danois. S'il prend, tes fous se réveillent ensemble.
> dxc3 | Accepté.
? Bc4/Nxc3 | Offre même le deuxième, ou reprends. | Le fou f1 vise f7. | Fc4 ! Deux pions contre deux fous merveilleux.
> cxb2 | Il prend tout.
? Bxb2 | Reprends avec le fou. | Il attend déjà en c1. | Tes fous balaient toute la planche, vers f7 et vers g7.
* g:c4f7 g:b2g7
> Bb4+ | L'échec le plus fréquent : il veut souffler.
? Nc3 | Bloque en développant. | Le cavalier b1. | Le clouage ne te gêne pas : ton fou b2 soutient c3, et la dame sort en b3.
> Nf6 | Il se développe.
? Qb3/Nge2/Nf3 | Attaque deux choses. | La dame. | f7 et le fou b4 sont visés. Il doit défendre les deux d'un seul coup.
! Bxf7+ | Tentant, mais Rxf7 Db3+ d5 ! Dxb4 : tu as repris ta pièce, pas ton attaque.
q Quelle est la meilleure défense noire ? | ...d5 ! rend un pion pour fermer la diagonale du fou c4 et sortir les pièces. Le jeu devient égal.
+ Rendre un pion avec ...d5
- Prendre un troisième pion | Il n'y a plus rien à prendre sans se faire mater.
- Sortir la dame en h4 | Ta dame et tes cavaliers la chasseraient avec gain de temps.

# danish-schlechter | Il se défend bien : 5...d5 ! | La réponse de Schlechter, et ce qu'il te reste.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 | Il rend un pion pour respirer. C'est la bonne défense : connais-la mieux que lui.
? Bxd5 | Prends avec le fou. | La diagonale reste ouverte. | f7 reste visé. Avec le pion, tu fermerais la route de ton propre fou.
> Nf6 | Il attaque ton fou et ouvre la route de sa dame.
? Bxf7+/Nc3 | Joue la combinaison. | Le fou, avec échec. | Le roi doit prendre, et la dame d8 perd son gardien.
> Kxf7 | Forcé.
? Qxd8 | Prends la dame. | La tienne traverse la colonne. | Une dame pour un fou... mais attends, il a une réponse.
> Bb4+ | La voilà : échec à la découverte, sa tour attaque ta dame.
? Qd2 | Rends la dame proprement. | Reviens t'interposer. | Tu rends la dame, il rend le fou. Il reste une finale à matériel égal.
> Bxd2+ | Il la prend.
? Nxd2 | Reprends en te développant. | Le cavalier b1. | Égalité parfaite : pions partout, et ta majorité e et f contre la sienne à l'aile dame.
q Que joues-tu dans cette finale ? | Tu as quatre pions contre deux à l'aile roi. Ce, O-O ou f3, puis f4 et e5 : ta majorité avance, avec le fou b2 derrière.
+ Je soutiens e4, puis j'avance f4 et e5
- Je cherche le mat | Les dames sont parties : place à la technique.
- Je pousse mon pion a au plus vite

# danish-vorace | S'il garde ses deux pions | 5...d6, 5...Cf6, 5...Cc6, 5...De7, 5...Dg5.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nf6 | Il se développe en attaquant e4. Un sur cinq.
? Nc3/e5 | Défends en développant. | Le cavalier dame. | e4 tient. La poussée e5 reste en réserve, dès que son roi sera mal placé.
> Bb4 | Il cloue.
? Qb3 | La fourchette habituelle. | La dame. | Fou b4 et pion f7. Puis grand roque : tes deux tours tombent sur les colonnes d et e.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d6 | Solide : il garde e5.
? Qb3/Nf3 | Vise f7 et b7. | La dame. | La dame derrière le fou, sur la même diagonale : f7 doit être gardé par une pièce lourde.
! Qf3 | ...Cf6 défend tout en se développant. Ta dame n'attaque plus qu'un mur.
> Qe7 | Il garde f7, mais bouche son fou f8.
? Nf3 | Développe. | Le cavalier roi. | Roque, Cc3-d5, Te1. Sa dame en e7 sera sur la route de ta tour.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nc6 | Il se développe sans rien rendre.
? Nf3/Nc3 | Développe. | Le cavalier roi. | Ne joue pas Db3 tout de suite : ...Ca5 prendrait ton beau fou.
! Qb3 | ...De7 puis ...Ca5 : fourchette sur la dame et le fou. Le fou c4 vaut un pion à lui seul.
> Nf6 | Il attaque e4.
? e5 | Chasse. | Le pion e. | S'il répond ...d5, prends en f6 : les lignes s'ouvrent sur un roi resté au centre.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qe7 | Il attaque e4 avec la dame.
? Nc3 | Défends et vise d5. | Le cavalier dame. | Cd5 viendra attaquer la dame et c7 : elle a choisi la mauvaise case.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qg5 | La dame seule, vers g2.
? Nf3 | Laisse-lui g2. | Le cavalier roi l'attaque. | Tg1 la poursuivrait, et tes fous sont déjà braqués sur son roi.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Bc5 | Un coup actif... qui oublie la grande diagonale.
? Bxg7 | Sers-toi. | Le fou b2. | La tour h8 est perdue. Ce fou attendait cela depuis le cinquième coup.

# danish-un-pion | S'il ne prend pas le deuxième | 4...Cf6, 4...d6, 4...Fb4, 4...Cc6, 4...d5.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 d6 | Il s'arrête à un pion. Prudent.
? Nxc3/Qb3/Nf3 | Reprends. | Le cavalier dame. | Un pion de moins, deux pièces dehors, la colonne d'ouverte : le gambit est servi.
> Be6 | Il oppose son fou.
? Bxe6 | Échange. | Le fou c4. | Le pion f7 devra reprendre : son roi perd une planche de sa clôture.
> fxe6 | Forcé.
? Qb3/Nf3 | Double attaque. | La dame. | e6 et b7. Il doit garder les deux avec la dame, en c8 : tout son camp se tasse.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 Nf6 | Il contre-attaque e4.
? Nxc3 | Reprends en défendant e4. | Le cavalier dame. | Simple et bon. Tout le reste perd du terrain.
! e5 | ...d5 ! Il contre-attaque ton fou, et tes pions c et e tombent.
> Bb4 | Il cloue pour prendre e4. Un joueur sur deux.
? e5 | Maintenant, oui ! | Le pion e. | Le fou est en b4 au lieu de garder e7 : f6 et g7 vont craquer.
> d5 | Il contre-attaque.
? exf6 | Prends la pièce. | Le pion e5. | Il prend ton fou, les dames partent, et fxg7 arrive : la tour h8 est en danger.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 Bb4 | Il s'attaque à c3 d'avance.
? Nxc3/bxc3 | Reprends. | Le cavalier dame. | Le clouage n'est pas grave : bxc3 ouvrirait la colonne b et la diagonale a3-f8.
! Bxf7+ | Rxf7 Db3+ d5 Dxb4 cxb2 : il te reste une dame dehors et rien derrière.
> Bxc3+ | Il échange.
? bxc3 | Reprends. | Le pion b2. | Sans son fou, ses cases noires sont à toi : Fa3 l'empêchera de roquer.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 Nc6 | Le développement.
? Nxc3 | Reprends. | Le cavalier dame. | On arrive au gambit Göring dès que tu joues Cf3. Voir la leçon.
@ e4 e5 d4 exd4 c3 dxc3 Bc4 d5 | Il connaît un morceau de l'idée.
? Bxd5 | Prends. | Le fou. | Si ...c6, Fxf7+ gagne la dame, et cette fois il n'a pas d'échec en b4 pour la reprendre.

# danish-d5 | Le danois refusé par ...d5 | La réponse des joueurs prudents.
@ e4 e5 d4 exd4 c3 d5 | Ils connaissent : ils ne prennent pas. C'est le meilleur refus.
? exd5 | Prends. | Le pion e4 capture. | Le centre s'ouvre.
! e5 | ...dxc3 Cxc3 d4 : il a le centre et le pion. Ne ferme pas ce que tu voulais ouvrir.
> Qxd5 | La dame au centre.
? cxd4 | Reprends ton pion. | Le pion c3 capture. | Un pion isolé en d4, mais des pièces libres.
> Nc6 Nf3 Bg4 | Ils appuient sur d4.
? Be2/Nc3 | Développe et brise le clouage. | Le fou f1 se place derrière le cavalier. | Matériel égal, jeu ouvert. Cc3 viendra chasser la dame.
> O-O-O | Il vise d4 avec la tour.
? Nc3 | Chasse la dame. | Le cavalier dame. | Elle perd un temps, et d4 se défend tout seul par la tactique.
> Qd7 | Elle recule sur la colonne.
? O-O/d5/Be3 | Mets ton roi à l'abri. | Petit roque. | Les roques sont opposés : ton plan est a4, b4 et la colonne c. Son roi est du côté ouvert.
q Comment jouer avec le pion isolé d4 ? | Il te donne l'espace, les cases e5 et c5, et la poussée d5 quand elle ouvre les lignes. S'il est bloqué, il devient une cible.
+ Pièces actives, et d5 au bon moment
- L'échanger contre tout et n'importe quoi | Chaque échange de pièces affaiblit ton pion isolé.
- Le défendre et attendre | Un pion isolé passif finit dans l'assiette de l'autre.

# danish-autrement | S'il joue autre chose : le refus | 3...d3, 3...Cf6, 3...d6, 3...Cc6, 3...De7, 3...c5.
@ e4 e5 d4 exd4 c3 d3 | Il rend le pion pour garder la position fermée.
? Bxd3/Nf3 | Prends. | Le fou f1. | Un développement de rêve sans rien donner : Cf3, O-O, et c4 pour serrer d5.
@ e4 e5 d4 exd4 c3 Nf6 | Il attaque e4 au lieu de prendre.
? e5 | Chasse. | Le pion e. | Le cavalier part, et tu reprends d4 avec un joli centre.
! cxd4 | ...Cxe4 : ton pion e4 part et ton centre avec.
> Nd5 | Il va au centre.
? Qxd4/Nf3 | Reprends. | La dame. | Elle attaque le cavalier, et aucun cavalier noir n'est en c6 pour la chasser.
> Nb6 | Il recule.
? Nf3/Bf4/Qe4 | Développe. | Le cavalier roi. | Tu as de l'espace, il a deux coups de cavalier pour finir au bord. Pas un pion de moins !
@ e4 e5 d4 exd4 c3 d6 | Il laisse le centre.
? cxd4 | Prends-le. | Le pion c3. | Deux pions côte à côte, rien de sacrifié : c'est ce que tout débutant rêve d'avoir.
> Nf6 | Il attaque e4.
? Nc3/Bd3 | Soutiens. | Le cavalier dame. | Puis Fd3, Cge2 ou Cf3, O-O. e5 viendra le jour où son cavalier sera mal placé.
@ e4 e5 d4 exd4 c3 Nc6 | Il soutient d4.
? cxd4/Nf3 | Reprends. | Le pion c3. | Ou Cf3, et on entre dans le gambit Göring.
! Bc4 | ...Cf6 attaque e4 et prépare ...d5. Ton fou est venu trop vite.
> Bb4+ | Un échec pour voir.
? Nc3 | Développe. | Le cavalier dame. | S'il répond ...d5, joue e5 : chaîne de pions et espace, sans sacrifice.
@ e4 e5 d4 exd4 c3 Qe7 | La dame attaque e4. Peu joué, et gênant si tu l'ignores.
? cxd4 | Laisse-lui le pion. | Reprends au centre. | Il prend e4 avec échec, et ta contre-attaque Fe3, Cc3, Cf3 lui coûte des temps.
> Qxe4+ | Il prend.
? Be3/Ne2 | Couvre-toi. | Le fou. | Cc3 vient attaquer la dame. Un pion contre trois temps : c'est ton pain quotidien.
@ e4 e5 d4 exd4 c3 c5 | Il s'accroche à d4 avec un deuxième pion.
? Nf3/cxd4/Bc4 | Développe. | Le cavalier roi. | Son pion d7 est arriéré, la case d5 est un trou : tu joueras dessus toute la partie.

# danish-avant | S'il joue autre chose : pas de 2...exd4 | 2...d6, 2...Cc6, 2...Cf6, 2...d5, 2...f6, 2...Fb4+.
@ e4 e5 d4 d6 | Un joueur sur dix. Il soutient e5.
? Nf3/Nc3/dxe5 | Développe, garde la tension. | Le cavalier roi. | C'est une Philidor. S'il prend, tu reprends en d4 avec un espace agréable.
> exd4 | Il cède.
? Nxd4/Qxd4 | Reprends. | Le cavalier. | Puis Cc3, Ff4, Dd2 et le grand roque : un plan simple et fort.
@ e4 e5 d4 Nc6 | Il se développe et défend e5.
? d5/dxe5 | Gagne un temps. | Le pion d avance. | Le cavalier doit bouger une deuxième fois. L'espace est à toi.
> Nce7 | Il recule.
? Nf3/Nc3/a4 | Attaque e5. | Le cavalier roi. | Quand il ira en g6, h4 ! le chassera encore.
@ e4 e5 d4 Nf6 | Il contre-attaque e4.
? dxe5 | Prends. | Le pion d4. | Ton pion e4 est attaqué, mais sa position aussi.
> Nxe4 | Il prend le sien.
? Qe2 | Attaque le cavalier. | La dame, une case. | Il doit fuir : il n'a pas ...d5 en paix, car exd6 découvre ta dame sur son roi.
! Bd3 | ...Cc5 et il attaque ton fou. Le bon chasseur, c'est la dame.
@ e4 e5 d4 d5 | Tout attaque tout !
? dxe5 | Prends du côté de l'espace. | Le pion d4. | S'il prend en e4, échange les dames : son roi perd le roque, et e4 est faible.
> dxe4 | Il prend.
? Qxd8+ | Échange. | La dame. | Kxd8, puis Cc3 et Ff4 : son roi se promène, son pion e4 tombera.
@ e4 e5 d4 f6 | Il défend e5 avec le mauvais pion.
? dxe5/Bc4/Nf3 | Prends. | Le pion d4. | Il ouvre lui-même la diagonale de son roi.
> fxe5 | Il reprend.
? Qh5+ | Punis. | La dame, au bord. | Si ...g6, Dxe5+ attaque la tour h8. Le pion f est le verrou de la cave : on n'y touche pas.
@ e4 e5 d4 Bb4+ | Un échec sans suite.
? c3 | Chasse. | Le pion c. | Le fou perd un temps et ton centre se renforce tout seul.

# goring | Le gambit Göring | L'écossaise version gambit.
@ e4 e5 Nf3 Nc6 d4 exd4 | Nous sommes dans l'écossaise.
? c3 | Offre un pion. | Le pion c2 avance d'une case. | Le gambit Göring, cousin du danois.
> dxc3 | Accepté.
? Nxc3/Bc4 | Reprends en développant. | Le cavalier b1. | Centre, colonnes, développement : le trio des gambits.
> Bb4 | Ils clouent ton cavalier.
? Bc4 | Vise f7. | Le fou f1 sort. | Puis roque ou Db3, avec une pression réelle pour ton pion.
> Bxc3+ | L'échange le plus fréquent.
? bxc3 | Reprends. | Le pion b2. | Le fou c1 aura a3, la tour b1. Ses cases noires n'ont plus de gardien.
> d6 | La bonne défense : solide, sans rien rendre.
? Qb3/O-O | Attaque f7 et b7. | La dame. | Il doit jouer ...Dd7 ou ...De7, et son fou c8 perd sa liberté.
> Qd7 | Il tient les deux.
? O-O | Roque. | Petit roque. | Ton plan : Fa3 ou Fg5, Tfe1, et e5 pour ouvrir pendant que son roi est au centre.
q Il s'est bien défendu. Où est ta compensation ? | Paire de fous, colonnes b et e, avance de développement. Ouvre par e5 : contre deux fous, une position ouverte est pénible.
+ La paire de fous et la poussée e5
- Son pion d6 est perdu | Il est solide pour l'instant.
- Mes pions c doublés | Un seul pion c, et il soutient d4 !

# goring-autrement | S'il joue autre chose contre le Göring | ...d5, ...d3, ...Cf6, ...Fc5, ...d6, ...Cge7.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 d5 | Le refus le plus sérieux, comme dans le danois.
? exd5 | Prends. | Le pion e4. | Ne pousse surtout pas : tu veux des lignes ouvertes.
! e5 | ...dxc3 Cxc3 d4 : ton cavalier est chassé, son pion d4 est protégé, et tu as un pion de moins.
> Qxd5 | Il reprend.
? cxd4 | Reprends. | Le pion c3. | La même position que le danois refusé : tu n'as qu'un plan à retenir pour deux débuts.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 d3 | Il rend le pion.
? Bxd3 | Prends. | Le fou. | Développement libre, centre solide. Roque, h3, Te1.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6 | Il attaque e4.
? e5 | Chasse. | Le pion e. | Le cavalier va en d5 ou e4, et tu reprends d4.
! Nxd4 | ...Cxe4 : tu perds ton pion central sans rien obtenir.
> Nd5 | Au centre.
? cxd4/Qb3 | Reprends. | Le pion c3. | On rejoint l'Alapin de la sicilienne : espace, Fc4, Cc3, sans pion de moins.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 Bc5 | Il garde d4 avec le fou.
? cxd4 | Prends avec gain de temps. | Le pion c3. | Le fou doit repartir : centre complet, un temps gagné, rien de sacrifié.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bc5 | Il vise f2.
? Bc4 | Vise f7, tu es plus rapide. | Le fou. | Db3 arrive avec une double menace.
> d6 | Il se renforce.
? O-O/Qb3 | Roque, ou frappe. | Petit roque. | Puis Ca4 échange son bon fou, ou Cd5 s'installe.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 | Il attaque e4.
? e5/O-O | Pousse. | Le pion e. | Son fou b4 ne garde plus e7 ni f8 : l'ouverture est pour toi.
> d5 | Il contre-attaque.
? exf6 | Prends. | Le pion e5. | Après ...dxc4, échange les dames et prends g7 : la tour h8 doit bouger, et tu reprends ton pion.
@ e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Bxc3+ bxc3 Nge7 | Le développement naturel... et une faute.
? Ng5 | Saute. | Le cavalier roi. | f7 n'est gardé que par le roi : il doit jouer ...d5 et ouvrir la colonne e.

# halloween | Le gambit Halloween | Un cavalier contre le centre : pour s'amuser.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 | Les quatre cavaliers, position tranquille... sauf si tu décides autrement.
? Nxe5 | Sacrifie un cavalier ! | Prends le pion e5. | Le gambit Halloween. Objectivement mauvais, mais effrayant en blitz.
> Nxe5 | Ils prennent.
? d4 | Chasse le cavalier. | Le pion d avance de deux cases. | Tes pions vont pourchasser leurs cavaliers.
> Nc6 | La fuite la plus fréquente. L'autre est ...Cg6.
? d5 | Chasse encore. | Le pion d. | Il retourne en e5, il n'a pas mieux.
! e5 | Trop tôt : ...Cg8 et tes deux pions n'ont plus rien à chasser.
> Ne5 | Il revient.
? f4 | Chasse toujours. | Le pion f. | Trois pions en ligne au centre : c'est tout ce que tu as, avance-les ensemble.
> Ng6 | Il recule.
? e5 | Et l'autre. | Le pion e. | Le cavalier f6 doit rentrer. Tu as l'espace, il a une pièce de plus.
@ e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 e5 Ng8 | S'il choisit ...Cg6, tout rentre au garage.
? Bc4/Qf3 | Vise f7. | Le fou. | Puis Df3 et O-O. Mais s'il joue ...d5 calmement, il rend un pion et il est gagnant.
q Faut-il jouer ce gambit en partie sérieuse ? | Une pièce contre un pion et du temps, c'est trop cher si l'adversaire reste calme. Garde-le pour rire.
+ Non, seulement en partie rapide
- Oui, il gagne par force
- Oui, contre les plus forts | Ce sont justement eux qui resteront calmes.

# englund-white | Réfuter le gambit Englund | 1.d4 e5 : l'arme des pièges en ligne.
> d4 e5 | Tu le croiseras souvent en ligne. Prends, et connais le piège.
? dxe5 | Prends le pion. | Le pion d4 capture. | Un pion de plus. Maintenant, prudence.
> Nc6 Nf3 Qe7 | La dame vise e5... et prépare ...Db4+.
? Nc3/Bf4 | Développe sans tomber dans le piège. | Le cavalier dame est le plus simple. | Cc3 menace déjà Cd5.
! Qd5 | ...f6 ! et il ouvre des lignes pendant que ta dame se fait chasser.
> Nxe5 | Ils récupèrent le pion, mais ils sont en retard.
? Nd5 | Attaque la dame et c7. | Ton cavalier saute au centre. | La dame doit bouger en gardant c7 : les noirs souffrent.
* g:d5e7 g:d5c7
> Nxf3+ | Il échange avant de se défendre.
? gxf3 | Reprends vers le centre. | Le pion g. | Ta colonne g s'ouvre, et la dame doit rentrer en d8 pour garder c7.
> Qd8 | Retour au garage.
? e4/Qd4/Nc3 | Prends tout le centre. | Le pion e. | Fe3, Dd2, grand roque et Tg1 : une attaque toute faite, à matériel égal.

# englund-autrement | S'il joue autre chose dans l'Englund | Le piège ...Db4+, puis ...d6, ...f6, ...Fc5, ...d5.
@ d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ | Tu as joué Ff4, le coup naturel : voici le fameux piège.
? Bd2 | Une seule bonne réponse. | Le fou se rabat. | Fou et pion b2 sont attaqués : il fallait parer l'échec avec ce fou.
! Nc3 | ...Dxf4 et ton fou est tombé. Le clouage n'y change rien.
! Qd2 | ...Dxb2, et la tour a1 est perdue.
> Qxb2 | Il prend.
? Nc3 | Développe, toujours. | Le cavalier dame. | Tb1 va chasser la dame. Un pion rendu, trois temps gagnés.
! Bc3 | LE piège : ...Fb4 ! cloue ton fou, et la dame prend a1 ou mate en c1.
@ d4 e5 dxe5 d6 | Il offre un vrai gambit : il veut sortir ses pièces.
? Nf3/Bf4/exd6 | Développe d'abord. | Le cavalier roi. | S'il reprend en e5, échange les dames : son roi perd le roque.
> Nc6 | Il insiste.
? Bg5/exd6/Bf4 | Gagne un temps. | Le fou c1 attaque la dame. | Il doit bouger sa dame ou affaiblir f6. Puis tu prends en d6.
@ d4 e5 dxe5 f6 | Il ouvre la porte de sa propre cave.
? e4/Nf3/Bf4 | Prends le centre. | Le pion e. | S'il reprend en e5, Dh5+ gagne : ...g6, Dxe5+ et la tour h8 tombe.
> fxe5 | Neuf joueurs sur dix.
? Qh5+ | Encaisse. | La dame. | Le pion f7 n'est plus là pour garder la diagonale. Fin de l'histoire.
@ d4 e5 dxe5 Bc5 | Il vise f2.
? Nc3/Nf3/Bf4 | Développe vers e4. | Le cavalier dame. | Ce4 chassera le fou avec un temps, et ton pion e5 gêne tout son camp.
@ d4 e5 dxe5 d5 | Il espère que tu prendras en passant.
? Nf3/e4/Bf4 | Garde ton pion. | Le cavalier roi. | Le pion e5 reste planté : il manque un pion et f6 à son cavalier.
q La règle contre les gambits de blitz ? | Prends, développe, rends le pion si on te le demande poliment. Les pièges ne marchent que contre les pièces qui dorment.
+ Prendre, développer, ne pas s'accrocher
- Garder le pion coûte que coûte
- Refuser toujours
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
? b4 | Offre le pion. | Le pion b avance de deux cases. | Un pion contre deux temps : c3 et d4 vont arriver en frappant.
> Bxb4 c3 Ba5 | Son fou évite d4 et garde un œil sur c3.
? d4 | Prends le centre. | Deux cases. | L'essentiel. S'il laisse faire, tes pions e4 et d4 décident de tout.
> d6 | La bonne défense : il soutient e5 au lieu de tout prendre.
? Qb3 | Vise f7. | La dame sort. | Deux attaquants sur f7, et b7 en prime si le fou c8 bouge.
* g:c4f7 g:b3f7 g:b3b7
> Qd7 | La seule bonne case : il défend f7 sans bloquer son cavalier.
? dxe5/O-O/Nbd2 | Ouvre le jeu. | Prends en e5. | Fa3 arrivera sur la diagonale ouverte. Son roi n'a pas encore roqué.
> Bb6 | Il ne reprend pas tout de suite : il garde son fou actif.
? Nbd2/a4/O-O | Amène une pièce de plus. | Le cavalier b1. | Il ira en c4 ou soutiendra e4. Le pion est revenu : c'est le temps qui compte.
q Quel est ton plan ici ? | Son roi est encore en e8, sa dame gêne le fou c8. Tu roques, puis Fa3 empêche le petit roque : c'est l'idée centrale de l'Evans.
+ Roquer, puis Fa3 pour garder son roi au centre
- Échanger les dames pour souffler | Sans les dames, ton pion et ton initiative ne pèsent plus lourd.
- Pousser les pions du roque | Ton avantage est au centre et sur les diagonales.

# evans-exd4 | 5...Fa5 6.d4 exd4 : il ouvre tout | Le coup que tu verras neuf fois sur dix.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 | Neuf joueurs sur dix prennent ici. Le centre s'ouvre, son roi est en e8.
? O-O | Ne reprends pas : mets ton roi à l'abri. | Petit roque. | Maintenant e5, Db3 et Te1 sont prêts. Ton développement vaut plus que d4.
! Nxd4 | ...Df6 ou ...Cge7 : tu échanges une attaquante, et c'est lui qui se développe.
> dxc3 | Trois pions ! On appelle cela la défense compromise, et ce n'est pas pour rien.
? Qb3 | Vise f7. | La dame. | f7 est attaqué deux fois. Il n'a que deux façons de le tenir.
> Qf6 | La meilleure : la dame garde f7 et regarde c3.
? e5 | Chasse-la. | Le pion e avance. | S'il prend du pion ou du cavalier, Te1 cloue tout sur le roi.
> Qg6 | Elle garde f7 et sort du chemin.
? Nxc3 | Reprends en développant. | Le cavalier b1 sort. | Deux pions de moins, mais toutes tes pièces jouent. Fa3 vient ensuite.
> Nge7 | Il veut roquer.
? Ba3 | Interdis-lui le roque confortable. | L'autre fou, sur la grande diagonale. | S'il roque, Fxe7 et la case f7 redevient fragile. Tes tours viendront en d1 et e1.
* g:a3e7 g:c4f7
q Pourquoi ne pas courir après tes deux pions ? | Chaque coup passé à reprendre un pion lui rend un temps. Tant que son roi est au centre, les temps valent plus.
+ Parce que ton avance de développement vaut davantage
- Parce que les pions c et d ne servent à rien | Ils servent. Mais pas autant que des pièces actives, pour l'instant.
- Parce que la nulle te suffit

# evans-exd4-2 | Il rend un pion et se défend | 7...Cge7, 7...Cf6, 7...d6 ou 7...Fb6.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 | Il se développe et prépare ...d5. Celui-là a étudié.
? Ng5/cxd4 | Frappe f7 avant qu'il roque. | Le cavalier roi avance. | f7 est attaqué deux fois : il doit jouer ...d5 et ouvrir la colonne e.
> d5 exd5 Ne5 | Il rend un pion et attaque ton fou.
? Qxd4/Bb3 | Reprends en attaquant e5. | La dame. | Te1 suivra. Le jeu est égal et vif : tu as tes pions et des pièces actives.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nf6 | Il sort son cavalier et attaque e4.
? Ba3/e5/cxd4 | Empêche-le de roquer. | Le fou c1, sur la grande diagonale. | Voilà le fou de l'Evans : tant qu'il regarde f8, le roi noir reste en vitrine.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 | Il ferme la porte à e5.
? Qb3/cxd4 | Vise f7 et b7. | La dame sort. | Encore elle ! Il faut défendre f7 avec une pièce qui n'aime pas ça.
> Be6 | Il oppose son fou.
? cxd4/Bxe6 | Reprends ton centre. | Le pion c3. | Un seul pion de moins, deux pions au centre, et b7 qui pend.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Bb6 | Il recule sans attendre.
? cxd4 | Reprends. | Le pion c3. | On rejoint la position normale de l'Evans : la leçon « Contre 5...Fc5 » t'y attend.
q Il se défend bien. Comment juger ta position ? | L'Evans correctement joué donne un jeu égal. Un pion contre l'initiative : à toi de poser des problèmes à chaque coup.
+ C'est équilibré : un pion contre l'initiative
- Je suis perdu, il a un pion de plus | Non : ton centre et ses pièces en retard valent bien ce pion.
- Je gagne par force | Aucun gambit ne gagne par force contre une bonne défense.

# evans-toujours-jeune | La Toujours jeune | Anderssen contre Dufresne, Berlin 1852.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 | Dufresne avance le pion pour gêner ton fou. Anderssen s'en moque.
? Qb3/Re1 | Vise f7. | La dame. | Le pion d3 ne va nulle part. f7, lui, ne peut pas fuir.
> Qf6 e5 Qg6 | Comme dans la leçon précédente : la dame tient f7.
? Re1/Nbd2/Ba3 | Prépare la colonne e. | La tour f1. | Tout converge vers le roi resté en e8.
> Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 | Il rend un pion pour sortir ses pièces, mais il n'a toujours pas roqué.
? Nbd2 | Amène la dernière pièce. | Le cavalier b1. | On n'attaque pas à trois quand on peut attaquer à sept.
> Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 | Il prend un cavalier et menace mat en g2. Une seule erreur, et Anderssen la voit.
* r:f3g2 g:e1e7 surprised
? Rxe7+ | Trouve le premier coup de tonnerre. | La tour e1 traverse la colonne. | Une tour pour ouvrir la route de d7. Et elle fait échec : le mat en g2 attendra.
> Nxe7 | Il prend avec le cavalier.
? Qxd7+ | Et le second ! | La dame se jette sur le pion d7. | La dame ! Le roi est forcé de prendre, et il entre dans un double échec.
> Kxd7 | Il n'a pas le choix.
? Bf5+ | Double échec. | Le fou d3 découvre la tour. | Le fou et la tour donnent échec ensemble : seul le roi peut bouger.
> Ke8 | Il rentre.
? Bd7+ | Pousse-le. | Le fou, encore. | Et 24.Fxe7 mat. Steinitz l'appela la « Toujours jeune » : une branche verte à la couronne d'Anderssen.

# evans-be7 | Contre 5...Fe7 | La ligne de Kasparov contre Anand.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 | La retraite prudente : le fou protégera le roque.
? d4 | Prends le centre. | Deux cases. | Comme toujours : d4 d'abord, le reste ensuite.
> Na5 | Il attaque ton fou et veut rendre le pion.
? Be2/Nxe5/Bd3 | Garde ton fou. | Une petite case. | L'idée de Kasparov : modeste et profonde. Le cavalier a5 est maintenant au bord.
> exd4 | Il prend.
? Qxd4 | Reprends avec la dame ! | Elle vise g7. | g7 et a5 tremblent. Aucun cavalier noir n'est là pour la chasser.
> Nf6 | Il se développe.
? e5 | Chasse. | Le pion e avance. | Le centre et l'initiative valent bien un pion. Kasparov gagna ainsi en 25 coups.
> Nc6 | Il attaque ta dame à son tour.
? Qh4/Qf4 | Garde-la près de son roi. | Vers l'aile roi. | Le cavalier f6 est attaqué, et ta dame regarde déjà h7.
> Nd5 | Il saute au centre.
? Qg3 | Vise g7. | Un pas de côté. | Il ne peut pas roquer tranquillement : Fh6 viendrait. Voilà ce que tu as acheté avec ton pion.
q Que faire après ? | Roque, c4 pour chasser le cavalier d5, Cc3 et Td1. Ta dame en g3 retient tout le côté roi noir.
+ Roque, c4 pour chasser le cavalier, Cc3
- Dxg7 à tout prix | Souvent bon, mais regarde d'abord : ta dame ne doit pas se faire enfermer.
- Échanger les dames

# evans-be7-2 | 5...Fe7 : les défenses naturelles | 6...d6 et 6...exd4, avec le coup Da4+.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 d6 | Il soutient e5, tout simplement. C'est le coup le plus naturel.
? Qb3/dxe5 | Attaque f7 sans attendre. | La dame sort. | Aucune pièce ne garde f7 : ni dame, ni tour, seulement le roi.
! O-O | ...Cf6, il roque, et il garde son pion sans souci. L'Evans déteste les coups d'attente.
> Na5 | La fourchette ! Il attaque dame et fou. C'est ce que tout le monde joue.
? Bxf7+ | Prends quand même. | Le fou, avec échec. | Son cavalier a5 n'est défendu par personne. Regarde la suite.
> Kf8 | Il attaque toujours ta dame.
? Qa4 | Attaque le cavalier. | La dame, le long de la bande. | Le cavalier a5 et le fou f7 sont tous deux en prise : on s'échange.
> Kxf7 | Il prend le fou.
? Qxa5 | Prends le cavalier. | La dame. | Matériel égal, mais son roi a perdu le roque. Roque vite, puis e5 ouvre la colonne.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 exd4 | Il prend d'abord.
? cxd4/Qb3 | Reprends. | Le pion c3. | Deux pions au centre contre un de moins : le marché de l'Evans.
> d6 | Et la même idée revient.
? Qb3/O-O/Qa4 | Encore f7. | La dame. | Sur ...Ca5, encore Fxf7+ et Da4+ : retiens cette combinaison, elle sert dix fois par an.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Nf6 | Il oublie e5.
? dxe5/Nxe5 | Prends. | Le pion d4. | Le pion est rendu avec les intérêts.
> Ng4 | Il attaque e5 et f2.
? Qd5 | Menace mat en f7. | La dame, au centre. | f7 et le cavalier g4 : il doit roquer, et tu joues h3 tranquillement.

# evans-bc5 | Contre 5...Fc5 | Le centre idéal.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 | Un joueur sur deux recule ici : le fou va se faire bousculer.
? d4 | Frappe avec gain de temps. | Deux cases. | Le pion attaque e5 et le fou : c'est tout le but de b4.
> exd4 | Il prend.
? cxd4/O-O | Reprends. | Le pion c3. | Un centre parfait, et encore un temps sur son fou.
> Bb6 | Il recule.
? O-O | Roque. | Petit roque. | Le roi d'abord. La colonne e s'ouvrira un jour, autant que ce soit pour toi.
! Qb3 | Trop tôt : ...Ca5 attaque la dame et le fou, et il échange ton meilleur attaquant.
> d6 | La « position normale » de l'Evans, analysée depuis 1850.
? Nc3/d5/Bb2 | Développe, ou avance. | Le cavalier dame. | Un pion de moins, tout le reste en plus.
> Na5 | Le bon plan : il veut échanger ton fou et pousser ...c5.
? Bd3/Be2 | Garde ton fou. | Une case qui regarde h7. | En d3 il change de cible : h7 au lieu de f7. Son cavalier a5, lui, est au bord.
> Ne7 | Il se prépare à roquer.
? h3/Rb1/Nd5 | Prends une précaution utile. | Un petit pion. | Plus de ...Fg4. Puis Fb2 et d5, et ta grande diagonale vise g7.
q Quel est ton plan de milieu de jeu ? | Fb2 et d5 ouvrent la diagonale vers g7, puis Ce2-g3-h5 ou e5. Ta majorité au centre porte l'attaque.
+ Fb2, d5, et les pièces vers son roi
- Échanger les pièces | C'est lui qui veut échanger : il a un pion de plus.
- Attaquer sur l'aile dame

# evans-bc5-2 | 5...Fc5 : punir les coups naturels | 7...Fb4+, 8...Cf6, 9...Cf6, 9...Fg4 et 6...Fb6.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb4+ | Deux joueurs sur trois donnent cet échec. Il perd encore un temps.
? Nbd2/Bd2 | Bloque en gardant tes pièces. | Le cavalier b1. | Tu ne veux pas échanger : moins il reste de pièces, plus son pion compte.
> d6 | Il souffle enfin.
? Qb3/Qa4/Bb2 | Attaque deux choses. | La dame. | f7 et le fou b4. La fourchette du vigneron : on cueille des deux mains.
* g:b3f7 g:b3b4
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb6 O-O Nf6 | Il sort son cavalier sans avoir joué ...d6. C'est une faute.
? e5 | Punis. | Le pion e. | Le cavalier n'a plus de bonne case : il erre, et tes pièces arrivent.
> Ng4 | Il s'accroche.
? Nc3/Bg5 | Développe sans te presser. | Le cavalier dame. | Rien ne presse : son cavalier g4 est perdu dans tes lignes. h3 viendra, et Fxh6 abîmera son roque.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb6 O-O d6 Nc3 Nf6 | Le coup le plus naturel du monde... et une erreur.
? e5 | Ouvre le centre. | Le pion e. | Son roi est en e8, tes pièces sont dehors : on ouvre, toujours.
> dxe5 | Il prend.
? Ba3 | Coupe-lui le roque. | Le fou c1, sur la longue diagonale. | Il ne peut plus roquer, et Db3 ou Te1 arrivent. Deux pions ne le consolent pas.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb6 O-O d6 Nc3 Bg4 | Il cloue ton cavalier pour attaquer d4.
? Bb5 | Cloue à ton tour. | Le fou change de diagonale. | d5 menace de gagner le cavalier c6. Il doit reculer son fou en d7.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 Bb6 | Et s'il ne prend pas en d4 ?
? Nxe5 | Reprends ton pion. | Le cavalier. | Matériel égal, et le centre est toujours à toi.
> Nxe5 dxe5 Ne7 | Il se développe.
? Ba3/Qh5 | Toujours la même diagonale. | Le fou c1. | f8 est surveillé, et le trou en d6 est pour toi.

# evans-declined | Le gambit refusé | 4...Fb6 : gagner de l'espace.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 | Il refuse poliment. Un joueur sur six fait ainsi.
? a4 | Menace a5. | Le pion a avance de deux cases. | a5 enfermerait le fou : ses pions a7 et c7 lui bouchent la route.
! b5 | ...Ca5 et ton pion b5 ne chasse plus rien. Garde cette poussée pour plus tard.
> a6 | Il lui donne une cachette en a7.
? Nc3/c3/O-O | Développe. | Un cavalier. | Tu vises d5, une case que ses pions ne gardent plus.
> Nf6 | Il se développe.
? Nd5 | Saute au centre. | La case forte. | Il attaque le fou b6, et si on l'échange, un pion prend sa place.
> Nxd5 | Il échange.
? exd5 | Gagne un temps. | Le pion e4. | Son autre cavalier doit partir. Tu as l'espace sans avoir donné de pion !
> Nd4 | Il saute au centre à son tour.
? a5/Bb2/d6 | Repousse son fou. | Le pion a. | Le fou s'enterre en a7. Puis Fb2 pour contester d4.
q Pourquoi l'Evans refusé est-il agréable pour toi ? | Tu n'as rien donné, et tes pions a et b ont gagné de l'espace. Il n'a plus de cible, et son fou b6 joue peu.
+ Tu as de l'espace à l'aile dame, sans pion de moins
- Son fou b6 est perdu | Il a a7 : gêné, mais vivant.
- Il ne peut plus roquer

# evans-declined-2 | S'il joue autre chose : le refus maladroit | a5, Cd4, Cf6 et Cxb4 après 5.a4.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nf6 | Il se développe et oublie la menace. Beaucoup le font.
? a5 | Exécute. | Le pion a. | Le fou n'a plus de case ! Il ne peut que se vendre en f2.
> Bxf2+ | Il se vend.
? Kxf2 | Prends-le. | Le roi. | Une pièce pour deux pions. Rentre ton roi en g1, et tu as gagné la moitié du chemin.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nxb4 | Il prend le pion avec retard.
? a5 | La même idée. | Le pion a. | Le fou est attaqué, et la tour a1 regarde a7 à travers le pion.
> d5 | Il contre-attaque ton fou : le meilleur essai.
? axb6 | Prends le sien. | Le pion a5. | Pièce contre pièce, mais ta colonne a s'ouvre toute seule.
> dxc4 | Il prend le tien.
? Rxa7/bxc7/Nxe5 | Exploite la colonne a. | La tour a1. | Sa tour est attaquée : après l'échange, ton pion b6 devient un monstre en a7.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nd4 | Il saute au centre, très fier.
? a5 | Ne te laisse pas distraire. | Toujours le même pion. | Le fou b6 est enfermé derrière ses propres pions. Tout simplement.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a5 | Il bloque ton pion a.
? b5 | Avance l'autre. | Le pion b. | Le cavalier c6 perd sa place, et ton pion b5 le gênera longtemps.
> Nd4 | Il va au centre.
? Nxd4/O-O/d3 | Échange-le. | Le cavalier. | Après ...Fxd4, c3 gagne un temps et d4 te donne le centre.

# evans-autrement | S'il joue autre chose : au 4e et au 5e coup | 4...Cxb4, 4...Fe7, 4...Fd4, 4...d5, 5...Fd6, 5...Ff8.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Nxb4 | Il prend avec le cavalier plutôt qu'avec le fou.
? c3/O-O | Chasse-le. | Le pion c. | Le cavalier rentre en c6, et d4 frappe le fou : on retrouve la leçon « Contre 5...Fc5 ».
! Nxe5 | ...Dg5 ou ...d5 : tu rends l'initiative pour un pion. C'est lui qui s'amuserait.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Be7 | Le plus prudent des refus.
? a3/O-O/a4 | Garde ton pion b4. | Un petit pas. | Fb2, d3 et le roque : un jeu calme, avec un peu plus d'espace que lui.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bd4 | Il veut échanger au centre.
? c3/Nxd4 | Gagne un temps. | Le pion c. | Le fou repart, et ton centre avance gratuitement.
> Bb6 | Il s'en va.
? a4/d4 | La menace que tu connais. | Le pion a. | a5 menace d'enfermer le fou. Cette fois, tu as c3 en plus.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 d5 | Un contre-gambit ! Il veut tout ouvrir le premier.
? exd5 | Prends. | Le pion e4. | Le cavalier c6 et le fou c5 sont tous deux attaqués.
> Nxb4 | Il s'en sort.
? O-O | Roque. | Petit roque. | e5 est sans défense, et ton roi est le seul à l'abri.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bd6 | Un coup laid, mais jouable : il protège e5.
? d4/O-O | Prends le centre. | Deux cases. | Son fou bouche son pion d7, donc son fou c8. Tu joueras O-O, Te1, Cbd2.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bf8 | Il remballe tout ! Quatre coups de fou pour rien.
? d4 | Prends le centre. | Deux cases. | Roque ensuite. Tu as quatre temps d'avance pour un pion.
q Il a pris en b4 et recule dans un coin inconnu. Que fais-tu ? | Quel que soit le recul, d4 gagne le centre. L'Evans, c'est b4, c3, d4 et roque : quatre coups à savoir par cœur.
+ d4, puis le petit roque
- Reprendre le pion au plus vite
- Attaquer f7 avec un cavalier seul

# evans-sans-fc5 | S'il joue autre chose : pas de 3...Fc5 | 3...Cf6, 3...h6, 3...d6, 3...Fe7, 3...Cd4.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 | Les deux cavaliers. Pas de fou en c5, pas d'Evans : un tiers des joueurs.
? d3/Ng5/d4 | Joue calmement, ou va chercher f7. | Le pion d, une case. | Italienne tranquille : c3, O-O, Te1. Cg5 est l'autre choix, bien plus violent.
@ e4 e5 Nf3 Nc6 Bc4 h6 | Il a peur de Cg5. Un joueur sur cinq. C'est un coup de développement en moins.
? d4/O-O/Nc3 | Ouvre le centre. | Deux cases. | Quand il perd un temps, on ouvre : le centre appartient au plus développé.
> exd4 | Il prend.
? O-O/Nxd4 | Garde l'esprit gambit. | Petit roque. | Le pion d4 reviendra. En attendant, Te1 et e5 arrivent.
> Bc5 | Il défend son pion.
? c3 | Ouvre encore. | Un petit pion. | S'il prend, tu prendras f7 avec échec, puis Dd5+ ramasse le fou c5.
> dxc3 | Il prend, justement.
? Bxf7+ | À toi. | Le fou, avec échec. | Kxf7 Dd5+ et Dxc5 : la pièce revient, et son roi se promène.
@ e4 e5 Nf3 Nc6 Bc4 d6 | Solide, un peu serré.
? c3/d4/O-O | Prépare le centre. | Un petit pion. | d4 viendra avec le soutien du pion c3.
> Bg4 | Il cloue.
? Qb3/h3/d4 | Punis le fou absent. | La dame. | f7 et b7 : le fou parti ne garde plus son aile dame.
@ e4 e5 Nf3 Nc6 Bc4 Nd4 | Un piège de partie rapide : il t'offre e5.
? Nxd4/O-O/Nc3 | Refuse le cadeau. | Échange le cavalier. | Il a joué deux fois la même pièce. Roque ensuite, tu es bien mieux.
! Nxe5 | ...Dg5 attaque e5 et g2. C'est le piège qui remplit les vidéos.
@ e4 e5 Nf3 Nc6 Bc4 Be7 | Il se met à l'abri tout de suite.
? d4/Nc3/O-O | Prends le centre. | Deux cases. | Il a une position saine mais étroite. Sers-toi de l'espace.

# evans-declined-2 | S'il joue autre chose : le refus maladroit | a5, Cd4, Cf6 et Cxb4 après 5.a4.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nf6 | Il se développe et oublie la menace. Beaucoup le font.
? a5 | Exécute. | Le pion a. | Le fou n'a plus de case ! Il ne peut que se vendre en f2.
> Bxf2+ | Il se vend.
? Kxf2 | Prends-le. | Le roi. | Une pièce pour deux pions. Rentre ton roi en g1, et tu as gagné la moitié du chemin.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nxb4 | Il prend le pion avec retard.
? a5 | La même idée. | Le pion a. | Le fou est attaqué, et la tour a1 regarde a7 à travers le pion.
> d5 | Il contre-attaque ton fou : le meilleur essai.
? axb6 | Prends le sien. | Le pion a5. | Pièce contre pièce, mais ta colonne a s'ouvre toute seule.
> dxc4 | Il prend le tien.
? Rxa7/bxc7/Nxe5 | Exploite la colonne a. | La tour a1. | Sa tour est attaquée : après l'échange, ton pion b6 devient un monstre en a7.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 Nd4 | Il saute au centre, très fier.
? a5 | Ne te laisse pas distraire. | Toujours le même pion. | Le fou b6 est enfermé derrière ses propres pions. Tout simplement.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a5 | Il bloque ton pion a.
? b5 | Avance l'autre. | Le pion b. | Le cavalier c6 perd sa place, et ton pion b5 le gênera longtemps.
> Nd4 | Il va au centre.
? Nxd4/O-O/d3 | Échange-le. | Le cavalier. | Après ...Fxd4, c3 gagne un temps et d4 te donne le centre.

# evans-autrement | S'il joue autre chose : au 4e et au 5e coup | 4...Cxb4, 4...Fe7, 4...Fd4, 4...d5, 5...Fd6, 5...Ff8.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Nxb4 | Il prend avec le cavalier plutôt qu'avec le fou.
? c3/O-O | Chasse-le. | Le pion c. | Le cavalier rentre en c6, et d4 frappe le fou : on retrouve la leçon « Contre 5...Fc5 ».
! Nxe5 | ...Dg5 ou ...d5 : tu rends l'initiative pour un pion. C'est lui qui s'amuserait.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Be7 | Le plus prudent des refus.
? a3/O-O/a4 | Garde ton pion b4. | Un petit pas. | Fb2, d3 et le roque : un jeu calme, avec un peu plus d'espace que lui.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bd4 | Il veut échanger au centre.
? c3/Nxd4 | Gagne un temps. | Le pion c. | Le fou repart, et ton centre avance gratuitement.
> Bb6 | Il s'en va.
? a4/d4 | La menace que tu connais. | Le pion a. | a5 menace d'enfermer le fou. Cette fois, tu as c3 en plus.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 d5 | Un contre-gambit ! Il veut tout ouvrir le premier.
? exd5 | Prends. | Le pion e4. | Le cavalier c6 et le fou c5 sont tous deux attaqués.
> Nxb4 | Il s'en sort.
? O-O | Roque. | Petit roque. | e5 est sans défense, et ton roi est le seul à l'abri.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bd6 | Un coup laid, mais jouable : il protège e5.
? d4/O-O | Prends le centre. | Deux cases. | Son fou bouche son pion d7, donc son fou c8. Tu joueras O-O, Te1, Cbd2.
@ e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bf8 | Il remballe tout ! Quatre coups de fou pour rien.
? d4 | Prends le centre. | Deux cases. | Roque ensuite. Tu as quatre temps d'avance pour un pion.
q Il a pris en b4 et recule dans un coin inconnu. Que fais-tu ? | Quel que soit le recul, d4 gagne le centre. L'Evans, c'est b4, c3, d4 et roque : quatre coups à savoir par cœur.
+ d4, puis le petit roque
- Reprendre le pion au plus vite
- Attaquer f7 avec un cavalier seul

# evans-sans-fc5 | S'il joue autre chose : pas de 3...Fc5 | 3...Cf6, 3...h6, 3...d6, 3...Fe7, 3...Cd4.
@ e4 e5 Nf3 Nc6 Bc4 Nf6 | Les deux cavaliers. Pas de fou en c5, pas d'Evans : un tiers des joueurs.
? d3/Ng5/d4 | Joue calmement, ou va chercher f7. | Le pion d, une case. | Italienne tranquille : c3, O-O, Te1. Cg5 est l'autre choix, bien plus violent.
@ e4 e5 Nf3 Nc6 Bc4 h6 | Il a peur de Cg5. Un joueur sur cinq. C'est un coup de développement en moins.
? d4/O-O/Nc3 | Ouvre le centre. | Deux cases. | Quand il perd un temps, on ouvre : le centre appartient au plus développé.
> exd4 | Il prend.
? O-O/Nxd4 | Garde l'esprit gambit. | Petit roque. | Le pion d4 reviendra. En attendant, Te1 et e5 arrivent.
> Bc5 | Il défend son pion.
? c3 | Ouvre encore. | Un petit pion. | S'il prend, tu prendras f7 avec échec, puis Dd5+ ramasse le fou c5.
> dxc3 | Il prend, justement.
? Bxf7+ | À toi. | Le fou, avec échec. | Kxf7 Dd5+ et Dxc5 : la pièce revient, et son roi se promène.
@ e4 e5 Nf3 Nc6 Bc4 d6 | Solide, un peu serré.
? c3/d4/O-O | Prépare le centre. | Un petit pion. | d4 viendra avec le soutien du pion c3.
> Bg4 | Il cloue.
? Qb3/h3/d4 | Punis le fou absent. | La dame. | f7 et b7 : le fou parti ne garde plus son aile dame.
@ e4 e5 Nf3 Nc6 Bc4 Nd4 | Un piège de partie rapide : il t'offre e5.
? Nxd4/O-O/Nc3 | Refuse le cadeau. | Échange le cavalier. | Il a joué deux fois la même pièce. Roque ensuite, tu es bien mieux.
! Nxe5 | ...Dg5 attaque e5 et g2. C'est le piège qui remplit les vidéos.
@ e4 e5 Nf3 Nc6 Bc4 Be7 | Il se met à l'abri tout de suite.
? d4/Nc3/O-O | Prends le centre. | Deux cases. | Il a une position saine mais étroite. Sers-toi de l'espace.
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
? c3 | Offre. | Un petit pion. | Le gambit : un pion contre deux colonnes ouvertes et deux temps d'avance.
> dxc3 Nxc3 Nc6 | Il se développe.
? Nf3 | Développe. | Le cavalier roi. | Vite.
> d6 | Il garde e5.
? Bc4 | Vise f7. | Le fou f1. | La case idéale. Elle empêche aussi ...Cf6 de suite, à cause de e5.
> e6 | Il ferme la diagonale.
? O-O | Roque. | Petit roque. | Tout est rapide.
> Nf6 | Il se développe.
? Qe2 | Libère la case d1. | Un pas devant. | La tour f1 ira en d1, face à sa dame.
> Be7 | Il va roquer.
? Rd1 | Mets la tour en face de sa dame. | La tour f1. | e5 est maintenant une vraie menace : le pion d6 est cloué devant la dame.
* g:d1d8 g:e4e5
> e5 | Il bloque, mais donne la case d5 et la diagonale du fou c4.
? Bb5/Bg5/b4 | Appuie sur c6 et e5. | Le fou change de cible. | Les cases d5 et c6 tremblent. Fg5 échangera le gardien de d5, et ton cavalier s'y installera.
q Le schéma à retenir ? | Cf3, Cc3, Fc4, O-O, De2, Tfd1, Tac1, puis Ff4 ou Fg5. Toujours le même : tu joues vite, il réfléchit.
+ Cf3, Fc4, O-O, De2, Tfd1, Tac1
- Fd3, Cd2, f3
- Cf3, Fb5, d3 | d3 ? Ce pion n'existe plus, tu l'as bien vendu.

# sm-d6-pieges | 6...d6 : punir les coups naturels | 7...Cf6, 7...Fg4, 7...g6 et 6...e5.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 | Il se développe avant ...e6. Un joueur sur trois.
? e5 | Punis. | Le pion e. | Le point fort de Fc4 : si le pion prend, la dame d8 tombe ou f7 saute.
> dxe5 | Il prend.
? Qxd8+ | Échange les dames. | La colonne d est ouverte. | Curieux dans un gambit ? Attends la suite.
> Nxd8 | Il reprend.
? Nb5 | Saute vers c7. | Le cavalier c3. | Cc7+ gagnerait la tour. Il doit jouer ...Tb8, et Cxe5 vise encore f7.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 e5 Nxe5 | Et s'il prend avec le cavalier ?
? Nxe5 | Prends d'abord. | Le cavalier roi. | dxe5, puis Fxf7+ ! et la dame d8 n'a plus de gardien.
> dxe5 | Il reprend.
? Bxf7+ | Trouve le coup. | Le fou, avec échec. | Rxf7, Dxd8 : une dame pour un fou. Tout le Smith-Morra est dans cette ligne.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Bg4 | Il cloue... et laisse f7 seul.
? Bxf7+ | Prends. | Le fou. | Le cavalier va suivre, et le fou g4 est sans défense.
> Kxf7 | Il prend.
? Ng5+ | Découvre. | Le cavalier, avec échec. | Ta dame regarde g4. Un pion de repris, et son roi au grand air.
> Ke8 | Il rentre.
? Qxg4 | Ramasse. | La dame. | Ce6 arrive : la dame et la tour auront du mal à dormir.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 g6 | Il veut un Dragon.
? e5/Qb3 | Ne le laisse pas s'installer. | Le pion e. | dxe5 perd le roque ou f7. Il doit laisser vivre ton pion e5.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e5 | Il bloque le centre, et abandonne d5.
? Bc4 | Vise f7 et d5. | Le fou. | La case d5 ne sera plus jamais gardée par un pion. C'est ta meilleure récolte.
> h6 | Il craint Cg5.
? Qb3/O-O | Attaque f7 quand même. | La dame. | Un temps perdu, et f7 est déjà visé deux fois.

# sm-nd5 | Le sacrifice Cd5 | Quand son roi reste au centre.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Qc7 | Il a joué ...a6 et ...Dc7 : deux coups utiles, mais son roi est en e8.
? Nd5/Re1/Bb3 | Tends la main vers e6. | Le cavalier dame. | Cd5 ! Il attaque la dame, et si le pion prend, la colonne e s'ouvre sur le roi.
> exd5 | Il accepte.
? exd5 | Reprends en chassant. | Le pion e4. | Le cavalier c6 doit bouger, et Te1+ arrive avec tout le reste.
> Nce7 | Il se couvre.
? Bb3 | Garde ton fou, menace d6. | Un pas en arrière. | d6 ! viendra ouvrir la diagonale vers f7. Il a une pièce de plus et aucun coup agréable.
* g:d5d6 g:b3f7
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 | Il tarde à roquer. Tes pièces, elles, sont prêtes.
? Bg5/Re1/Qe2 | Cloue et provoque. | Le fou c1. | Il va affaiblir son camp.
> f6 | Il chasse.
? Be3 | Recule. | Vers b6. | Ses cases noires et e6 sont faibles maintenant.
> b5 | Il gagne de l'espace.
? Bb3 | Garde ta diagonale. | Un pas en arrière. | e6 est ta cible. Cd5 est dans l'air !
> Bb7 | Il finit son aile dame avant de roquer.
? a4 | Attaque ses pions. | Le pion a. | Si ...b4, alors Cd5 ! et la colonne e s'ouvre avec le roi noir au milieu.
q Quand le sacrifice en d5 est-il bon ? | Une pièce contre deux colonnes et son roi coincé. Compte tes attaquants avant de te lancer.
+ Son roi est au centre et mes tours arrivent en d1 et e1
- Quand les dames sont échangées
- Dès le cinquième coup

# sm-e6 | 6...e6 : les défenses courantes | ...Fb4, ...Fc5, ...Cf6, ...a6 et ...b5.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Nf6 | Il attaque e4 et laisse e5 libre.
? e5/Qe2/O-O | Chasse. | Le pion e. | Le cavalier va en g4, attaquer e5 : ta dame le protège en e2.
> Ng4 | Il attaque le pion.
? Qe2/Bf4 | Soutiens e5. | La dame. | Le pion e5 enlève f6 et d6 à toutes ses pièces : garde-le, il vaut le pion donné.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nf6 | La même idée, un coup plus tard.
? e5 | Frappe. | Le pion e. | Cette fois tu as roqué : ouvrir est encore meilleur.
> d5 | Il contre-attaque le fou.
? exf6 | Prends la pièce. | Le pion e5. | Il prend ton fou, tu échanges les dames, et Te1 suivi de Cd5 mord tout le monde.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Bb4 | Il cloue ton cavalier.
? O-O/Bf4 | Roque. | Petit roque. | Il a sorti son fou des cases noires : d6 est un trou, Cb5 le montrera.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Bc5 | Il vise f2.
? O-O/Bf4 | Roque. | Petit roque. | f2 est gardé. Ff4 occupera ensuite d6, la case que son fou vient de quitter.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O b5 | Il chasse ton fou.
? Bb3 | Garde la diagonale. | Un pas en arrière. | De b3 il regarde toujours e6 et d5.
> Bb7 | Il se développe.
? Re1/Bf4/Qe2 | Mets la tour en face du roi. | La tour f1. | a4 et Cd5 deviennent des menaces. Son roi n'a que ...Fe7 et ...Cf6 à jouer, et e5 l'attend.
q Il a tout développé et il a roqué. Ton plan ? | Tac1, Tfd1, Ff4 : tu presses d6, b7 et la colonne c. Un pion de moins, mais ses pièces se marchent sur les pieds.
+ Presser les colonnes c et d avec les tours
- Attaquer le roi avec les pions h et g sans pièces | Trop lent : e4 et tes tours sont tes vraies armes.
- Proposer la finale | En finale, son pion de plus parlera.

# sm-siberian | Le piège sibérien | Le seul vrai danger pour toi.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 | ...Dc7 et ...Cf6 ensemble : allume la lampe, le piège est prêt.
? Qe2 | Garde e5 et ton fou. | La dame. | Le coup normal. Mais la suite demande de l'attention.
> Ng4 | Sa dame regarde h2, et ...Cd4 est dans l'air.
* r:c7h2 r:g4h2 worried
q Pourquoi 9.h3 perd-il la partie ? | ...Cd4 ! attaque ta dame, et ...Dh2 mat menace. Si Cxd4, c'est mat en h2.
+ 9...Cd4 ! et la dame ou le roi tombe
- Le cavalier g4 est protégé par h5
- 9...Cxf2 gagne la tour
? Nb5/Rd1 | Trouve mieux. | Attaque sa dame. | Cb5 ! La dame doit bouger et le piège s'évapore.
! h3 | ...Cd4 ! Le piège sibérien : tu perds la dame.
> Qb8 | Elle reste sur la diagonale, mais elle enferme sa tour.
? h3 | Maintenant, oui. | Le pion h. | ...Cd4 ne marche plus : ton cavalier b5 garde d4. L'ordre des coups fait tout.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 d6 | Et s'il joue sans piège ?
? Rd1/Bf4/Bb3 | Reprends le schéma. | La tour en d1. | Tac1 suivra en face de sa dame. Elle a choisi la colonne la plus venteuse.

# sm-autrement | S'il joue autre chose après 4.Cxc3 | 4...e6, 4...d6, 4...g6, 4...a6, 4...Cf6, 4...e5.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 | Un joueur sur quatre. Ne change rien.
? Nf3/Bc4/Bf4 | Développe. | Le cavalier roi. | ...Cc6 te ramène au schéma. Contre ...a6 et ...b5 sans ...Cc6, préfère Fd3.
> Bb4 | Il cloue tôt.
? Qd4/Bd3 | Attaque le fou et g7. | La dame au centre. | Aucun cavalier en c6 pour la chasser : la dame règne. Il doit échanger en c3.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nf6 | Il attaque e4 trop tôt.
? e5 | Chasse. | Le pion e. | Le cavalier rentre en g8 : il a pris un pion et rendu trois temps.
> Ng8 | À la maison.
? Nf3/Bf4/Bc4 | Développe. | Le cavalier roi. | Ff4, Fc4, O-O : compte les pièces sorties, cinq contre zéro.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 g6 | Il veut mettre son fou en g7.
? Bc4/Nf3/h4 | Vise f7. | Le fou. | La diagonale vers f7 est plus rapide que la sienne vers b2.
> Bg7 | Il continue.
? Nf3/e5/Qb3 | Développe. | Le cavalier roi. | e5 lui enlèvera f6 : son cavalier ira en h6, au bord.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 e5 | Il bloque e5 et te donne d5 à vie.
? Bc4/Nf3/Qb3 | Occupe la diagonale. | Le fou. | f7 et d5 : deux faiblesses pour un pion.
> Nf6 | Il se développe.
? Nf3 | Attaque e5 et prépare Cg5. | Le cavalier roi. | S'il joue ...Cc6, Cg5 frappe f7 deux fois, comme dans l'italienne.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 a6 | Il prépare ...b5.
? Nf3/Be2/Be3 | Développe. | Le cavalier roi. | Contre ...e6 et ...b5, place le fou en e2 ou d3 : en c4 il se ferait chasser.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 b6 | Il veut ...Fb7 pour attaquer e4.
? Nf3/Bd3/Bf4 | Développe. | Le cavalier roi. | Fd3 garde e4, O-O, De2, et e5 au bon moment.
@ e4 c5 d4 cxd4 c3 dxc3 Nxc3 Qc7 | Sa dame sort la première.
? Nf3/Nd5/Bd3 | Développe. | Le cavalier roi. | Cd5 est dans l'air dès qu'il oublie de la surveiller.

# sm-declined | Refusé par 3...Cf6 ou 3...d3 | Une Alapin gratuite.
@ e4 c5 d4 cxd4 c3 Nf6 | Il attaque e4. C'est le refus le plus sérieux.
? e5 | Chasse. | Le pion e avance. | On rejoint l'Alapin.
> Nd5 | Au centre.
? Nf3/cxd4/Qxd4 | Développe. | Le cavalier roi. | d4 sera repris tranquillement.
> Nc6 | Il se développe.
? cxd4/Bc4 | Reprends. | Le pion c3. | Un beau centre, sans risque.
> d6 | Il attaque ton pion e5 : le bon plan.
? Bc4 | Attaque le cavalier. | Le fou. | Il doit reculer en b6, et tu gardes ton fou par Fb5, avec un clouage en prime.
> Nb6 | Il attaque ton fou.
? Bb5 | Cloue. | Le fou change de diagonale. | e5 tient, c6 est cloué. Roque, Cc3, et ton espace te donne le jeu facile.
@ e4 c5 d4 cxd4 c3 d3 | Et s'il rend le pion ?
? Bxd3/c4 | Prends. | Le fou. | Développement et espace, et tu n'as rien payé.
> Nc6 | Il se développe.
? c4/Nf3 | Installe l'étau. | Le pion c, encore. | c4 et e4 : l'étau de Maroczy. Il ne jouera jamais ...d5 ni ...b5 sans douleur.
> g6 | Il cherche de l'air sur la grande diagonale.
? Nc3/Nf3 | Garde d5. | Le cavalier dame. | Puis Cge2, Fe3, O-O, Tc1, Dd2. Joue lentement : c'est lui qui étouffe.
q Contre l'étau, que cherche-t-il ? | Les poussées ...b5 et ...d5, seules respirations. Garde c4 et e4 soutenus, échange peu, et prépare Cd5.
+ Jouer ...b5 ou ...d5 pour respirer
- Mater en h2
- Échanger les dames au plus vite

# sm-declined-2 | Refusé autrement | 3...d5, 3...e5, 3...d6, 3...e6, 3...g6, 3...Cc6.
@ e4 c5 d4 cxd4 c3 d5 | Il ouvre le centre lui-même.
? exd5 | Prends. | Le pion e4. | La colonne e s'ouvre et sa dame va sortir trop tôt.
> Qxd5 | Il reprend.
? cxd4 | Reprends. | Le pion c3. | Cc3 va attaquer la dame. Pion isolé, mais pièces libres et un temps d'avance.
@ e4 c5 d4 cxd4 c3 e5 | Il s'accroche au pion d4.
? Nf3/cxd4 | Attaque e5. | Le cavalier roi. | Il doit défendre, et la case d5 est à toi.
> Nc6 | Il défend.
? Bc4/cxd4 | Vise f7. | Le fou. | Si ...dxc3, Cxc3 : la version du gambit où il s'est troué d5 tout seul.
@ e4 c5 d4 cxd4 c3 d6 | Il te laisse le centre.
? cxd4 | Prends-le. | Le pion c3. | Deux pions côte à côte contre un pion c échangé : tu as la position de rêve.
> Nf6 | Il attaque e4.
? Nc3/Bd3 | Soutiens. | Le cavalier dame. | Puis Cf3, h3, Fd3, O-O. Rien de sacrifié, tout le centre.
@ e4 c5 d4 cxd4 c3 e6 | Il prépare ...d5.
? cxd4 | Reprends. | Le pion c3. | On entre dans une française d'échange ou d'avance.
> d5 | Il frappe.
? e5/exd5 | Ferme avec de l'espace. | Le pion e. | Une française d'avance sans la colonne c fermée : Cc3, Cf3, a3 et Fd3.
@ e4 c5 d4 cxd4 c3 g6 | Il veut ...Fg7.
? cxd4 | Reprends. | Le pion c3. | Son fou regardera un mur : d4 est soutenu, Cc3 et Fe3 suivent.
@ e4 c5 d4 cxd4 c3 Nc6 | Il soutient d4 et attend.
? cxd4/Nf3 | Reprends. | Le pion c3. | Centre complet. d5 chassera même ce cavalier s'il joue ...e6.
@ e4 c5 d4 cxd4 c3 Qa5 | Il cloue ton pion c3.
? Nf3/b4/Bd3 | Développe. | Le cavalier roi. | La dame en a5 ne menace rien : Cxd4, Fd2, et elle rentrera.

# sm-avant | S'il ne prend pas en d4 | 2...e6, 2...d6, 2...Cc6, 2...b6.
@ e4 c5 d4 e6 | Il refuse d'ouvrir. Un joueur sur quinze.
? d5/Nf3 | Prends l'espace. | Le pion d avance. | Tu entres dans une Benoni où tu n'as pas dépensé c4 : ton cavalier aura cette case.
> exd5 | Il échange.
? exd5 | Reprends avec le pion. | Le pion e4. | d5 serre tout son camp. Avec la dame, ...Cf6 et ...Cc6 la chasseraient.
! Qxd5 | ...Cf6 et ...Cc6 se développent contre ta dame.
> d6 | Il bloque.
? Nf3/c4/Bd3 | Développe. | Le cavalier roi. | Fd3, O-O, Te1 : la colonne e est à toi, son fou c8 cherche une case.
@ e4 c5 d4 d6 | Il soutient c5.
? dxc5/d5/c3 | Prends. | Le pion d4. | Il doit reprendre, et les dames s'échangent à ton avantage.
> dxc5 | Il reprend.
? Qxd8+ | Échange. | La dame. | Kxd8 : plus de roque. Cc3, Fe3 et O-O-O+ gagnent des temps sur ce roi.
@ e4 c5 d4 Nc6 | Il attaque d4.
? d5 | Chasse. | Le pion d. | Le cavalier va en e5, au milieu de tes pions.
! dxc5 | Tu ouvres la diagonale de son fou f8 : ...e6 et ...Fxc5, il se développe gratuitement.
> Ne5 | Il s'avance.
? f4 | Chasse encore. | Le pion f. | Encore un temps. e4, d5, f4 : trois pions, et aucune de ses pièces ne joue.
! Nf3 | Il échange le cavalier et respire. Chasse-le d'abord.
@ e4 c5 d4 b6 | Il recule la question.
? d5/dxc5 | Gagne l'espace. | Le pion d. | Son fou b7 regardera ton mur de pions.
> Bb7 | Le voilà.
? c4/Bd3/Nc3 | Soutiens le mur. | Le pion c. | Cc3, f4, Cf3 : le fou b7 restera à la cave tout l'hiver.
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
