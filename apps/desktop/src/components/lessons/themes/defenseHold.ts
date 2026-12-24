import { themeCourse } from "../openings/build";
import { real } from "./real";

/** Holding defences: fortresses and worse endgames. Every position here is checked with endgame tables. */

const fortress = themeCourse(
  {
    id: "defense-fortress",
    title: "Les forteresses",
    description: "Moins de matériel, mais un mur infranchissable : le mauvais fou, le bon coin, le barrage de cases, la tour contre la dame.",
    level: "expert",
    category: "defense",
    card: "8/2bk4/8/3PP3/4K3/3B4/8/8 b - - 0 1",
  },
  `
# fort-bishop | Le mauvais fou | Un fou, un pion h, et pourtant la nulle.
~ b 8/4k3/8/5K1P/8/3B4/8/8 b - - 0 1 | Il a un fou et un pion de plus. Mais son fou est de cases blanches, et la case h8 est noire.
* g:h8 y:d3h7
q Pourquoi la couleur du fou compte-t-elle tant ? | Pour te chasser du coin, il lui faut un fou qui touche ce coin. Sinon, il ne peut que te mettre pat.
+ Il ne contrôle pas la case où le pion se promeut
- Il ne peut pas protéger son pion | Si, sur les cases blanches.
- Il est trop loin
? Kf8/Kf7 | Cours vers le coin h8. Quel chemin ? | Vers la colonne g, par f8. | Chaque pas compte : arrive en g8, g7 ou h8 avant que son roi ne te coupe la route.
! Kd6 | Rg6 ! et tu n'atteindras plus jamais le coin.
! Ke8 | Rg6 ! ou Fg6+ : la route est coupée.
> Kg6 | Il veut te barrer g7.
? Kg8 | Entre. | Une case du coin. | Voilà la forteresse : g8, h8, et rien d'autre à faire.
> h6 | Le pion avance.
? Kh8 | Dans le coin. | Ne sors pas par f8. | Tu bouges de h8 à g8. S'il t'enlève g8, c'est pat.
! Kf8 | h7 ! et le pion passe.
> Bc4 | Il te prend g8 : tu n'as plus de coup. Pat. La forteresse a tenu.
q Et si c'était un pion b avec un fou ? | Seuls les pions a et h ont un coin de promotion sans sortie de l'autre côté.
+ La défense ne marcherait pas
- La défense marcherait pareil

# fort-corner | Tour contre fou | Le bon coin est celui que ton fou ne voit pas.
~ b k7/8/1K6/8/8/2b5/8/7R b - - 0 1 | Tour contre fou, sans pions. Ton roi est au coin a8, case blanche ; ton fou est de cases noires.
* g:a8 y:h1h8
q Pourquoi choisir le coin de l'autre couleur que ton fou ? | Le fou se met à côté du roi, en b8. Le roi est couvert, et si la tour attend, c'est pat.
+ Le fou peut boucher en b8, à côté du roi
- Le fou protège mieux le roi de loin
- Peu importe le coin | Dans l'autre coin, a1 ou h8, tu perds.
? Be5/Bg7/Bb2/Bd4+/Bf6/Kb8 | Garde la route de b8. | Sur la diagonale h2-b8, par exemple. | Th8+ se pare par ...Fb8. Le fou doit toujours pouvoir revenir.
! Bb4 | Th8+ Ff8, Txf8 mat. Ton fou n'était pas sur la bonne route.
! Ba5+ | Rxa5 : il n'y a plus de fou.
> Re1 | Il attaque ton fou.
? Bd6/Bg3/Bh2/Bf4/Bd4+ | Reste sur la diagonale. | Une case qu'il ne touche pas. | N'importe laquelle, pourvu que b8 reste joignable.
! Bf6 | Te8+ Fd8, Txd8 mat. Tu bouches trop loin de ton roi.
! Kb8 | Txe5, tout simplement.
> Re8+ | L'échec attendu.
? Bb8 | Bouche. | La case prévue. | Si la tour attend, ton fou est cloué et ton roi muré : pat. Il n'y a pas de victoire ici.

# fort-blockade | Fous de couleurs opposées | Deux pions de plus, et un mur de cases noires.
~ b 8/2bk4/8/3PP3/4K3/3B4/8/8 b - - 0 1 | Deux pions passés et liés contre toi. Son fou est blanc, le tien noir : les cases noires sont à toi.
* g:c7d6 g:c7e5
q Quel est ton plan ? | Si le pion e avance, d6 est à ton roi. Si le pion d avance, tu rends ton fou contre les deux pions.
+ Attaquer e5 et surveiller d6
- Courir après les pions avec le roi seul
- Échanger les fous | Impossible : ils ne se croisent jamais.
? Bb8/Ke7 | Attends sans quitter la diagonale. | Le fou recule d'une case. | Un défenseur de forteresse n'a pas besoin d'idée : il a besoin de bons coups d'attente.
! Ba5 | e6+ ! puis Re5 : les deux pions passent.
! Bxe5 | Rxe5 : il garde un pion, et il est bien placé.
> Bb5+ | Il essaie de te faire partir.
? Ke7 | Du bon côté. | Face au pion e. | Le roi reste devant e6 et d6.
! Kc7 | d6+ ! ou e6 : la barrière s'ouvre.
> Kd4 | Il protège, et prépare Rc5.
? Bc7/Ba7+ | Reviens. | La diagonale, toujours. | e5 est toujours sous surveillance.
> Kc5 | Son roi quitte e5.
? Bxe5 | C'est le moment. | Prends le pion. | Il ne reste que le pion d, et ton fou tient la case d6. La nulle est faite.

# fort-rook | Tour et pion contre la dame | Deux cases pour ta tour, et un pion qui les garde.
~ b 3k4/3p4/4r3/8/2Q2K2/8/8/8 b - - 0 1 | Une dame contre une tour et un pion. Ton pion d7 n'a pas bougé : c'est une chance.
* g:d7c6 g:d7e6
q Quelles cases sont sûres pour ta tour ? | Le pion d7 garde c6 et e6. La tour y coupe toute la sixième rangée : le roi blanc ne passe pas.
+ c6 et e6
- d6 et d5
- Toutes
? Rc6/Re7/Re8/Re1/Rb6/Rd6/Rf6+/Rg6/Rh6/Ke7/Ke8 | Passe de l'une à l'autre. | c6, protégée par le pion. | Elle attaque même sa dame. Le mur est debout.
! d5 | Le pion quitte sa case, et ta tour perd ses deux maisons.
! d6 | Le pion bouge : c6 et e6 ne sont plus gardées.
> Qb4 | Elle cherche une entrée.
? Re6/Rg6/Rf6+/Ra6/Kc7/Kc8/Ke8/Rc1/Rc2 | Retourne. | L'autre maison. | Sans zugzwang, il n'a pas de plan : tu as toujours un coup de tour ou de roi.
! d6 | Il ne faut jamais bouger ce pion.
> Kf5 | Son roi attaque ta tour.
? Rc6/Ra6/Kc7/Kc8/Ke8 | Et encore. | c6. | Il peut continuer cinquante coups. Toi aussi : c'est exactement ce qu'il te faut.
q Qu'est-ce qui fait une forteresse ? | On vérifie les deux : son roi ne peut pas entrer, et tu as toujours un coup inoffensif.
+ Pas d'entrée pour lui, et toujours un coup d'attente pour toi
- Beaucoup de pièces autour du roi
- Un matériel égal

# fort-queen | Une dame, une seule promotion | Quand le pion adverse est aussi loin que le tien.
~ w 8/5P1K/8/6k1/8/8/4q3/8 w - - 0 1 | Il a une dame, tu as un pion en f7. Tu dois jouer. Quel coup ?
? f8=Q | Ne réfléchis pas trop : égalise. | Une promotion simple. | Dame contre dame : personne ne gagne. Ici, la sous-promotion et l'attente perdent.
! Kg7 | Il donne échec et ramène sa dame devant ton pion.
> Qh5+ | Il essaie quand même.
? Kg7/Kg8 | Écarte-toi. | La colonne g, près de ta nouvelle dame. | Il aura des échecs, tu auras des cases. C'est nulle.
~ w 8/5PK1/8/3q4/8/8/8/2k5 b - - 0 1 | Cette fois ton pion ne passera pas : sa dame arrive à temps. Mais son roi est très loin.
> Qg5+ | Échec.
? Kh7/Kf8/Kh8 | Reste près du coin h8. | La colonne h. | Garde bien cette case en tête : h8.
> Qf6 | Elle bloque ton pion et l'attaque presque.
? Kg8 | Menace de promouvoir. | À côté du pion. | Elle doit donner échec, ou te laisser passer.
> Qg6+ | Il espère que tu te mettras devant ton pion, en f8.
? Kh8/Kf8 | Abandonne ton pion ! | Le coin. | En h8, si Dxf7, ton roi n'a plus de case : pat. Un pion f vaut une forteresse à lui tout seul.
`,
);

const worse = themeCourse(
  {
    id: "defense-worse-endgames",
    title: "Tenir une finale inférieure",
    description: "Un pion de moins et beaucoup de méthode : l'opposition, le petit côté, Vancura, le dernier pion échangé.",
    level: "expert",
    category: "defense",
    card: "R7/6k1/P7/8/5K2/8/8/r7 b - - 0 1",
    puzzles: [real("hold-real", "Sauver le demi-point", "De vraies finales, toutes nulles... si tu trouves le bon coup.")],
  },
  `
# hold-opposition | L'opposition jusqu'au bout | Un pion de moins, sept coups justes.
~ b 8/8/4k3/8/4PK2/8/8/8 b - - 0 1 | Roi et pion contre roi. Un seul coup de roi tient la partie. Regarde où est le roi blanc.
? Kf6 | Mets-toi en face de lui. | Une case entre les deux rois. | C'est l'opposition : c'est lui qui doit céder le passage.
! Kd6 | Rf5 ! et il passe par le côté.
! Ke7 | Re5 ! et c'est lui qui a l'opposition.
> e5+ | Il pousse.
? Ke6/Ke7/Kf7/Kg6/Kg7 | Devant le pion. | La case juste devant. | Tant que ton roi est devant, le pion ne vaut rien sans son roi.
> Ke4 | Il protège.
? Ke7/Kd7/Kf7 | Recule tout droit. | Garde la colonne e. | Reculer droit laisse le choix de l'opposition au coup suivant.
> Kd5 | Il avance d'un côté.
? Kd7 | Du même côté. | En face de lui. | Encore l'opposition. Il ne passe pas.
! Ke8 | Re6 ! et il est devant son pion : perdu.
> e6+ | Il pousse encore.
? Ke7/Ke8 | Devant. | Toujours la même case. | Le pion est en sixième : le moment délicat arrive.
> Ke5 | Il attend.
? Ke8 | Où reculer ? Tout droit ! | La colonne du pion, dernière rangée. | S'il va en d6, tu vas en d8 ; en f6, en f8. Toujours en face.
! Kd8 | Rd6 ! et c'est lui qui a l'opposition : tu dois lui laisser e7.
! Kf8 | Rf6 ! et il a l'opposition.
> Kd6 | Il choisit.
? Kd8 | En face. | Même colonne que lui. | e7+ Re8, Re6 : pat. Sept coups, tous simples, tous obligatoires.

# hold-short | Le petit côté | Ton roi d'un côté, ta tour de l'autre.
~ b 4k3/R7/4K3/4P3/8/8/8/1r6 b - - 0 1 | Tour et pion contre tour. Mat menace en a8. Trois colonnes à droite du pion, quatre à gauche.
* r:a7a8 worried
? Kf8/Rb6+ | Quel côté pour ton roi ? | Le plus court : celui du roi. | Le roi du petit côté laisse à ta tour le grand côté, et la distance pour donner échec.
! Kd8 | Ta8+ Rc7, Te8 : son roi trouve un abri, ta tour est trop près.
> Ra8+ | Il te chasse.
? Kg7 | Sors. | Loin du coin. | e8 reste sous surveillance, et ta tour b1 a de l'espace.
> Kd6 | Il veut pousser.
? Rb6+ | Les échecs de côté commencent. | Par la sixième rangée. | Trois colonnes d'écart : son roi ne peut pas venir chasser la tour sans lâcher le pion.
! Rh1 | e6 ! et le pion arrive. Le temps des coups tranquilles est passé.
> Kd7 | Il descend.
? Rb7+/Kf7 | Encore. | La septième. | Il s'éloigne ou il revient, et rien n'avance.
> Kc6 | Il attaque la tour.
? Re7/Rb1/Rb2/Rb3/Rb4 | Passe devant le pion. | La tour vise e5. | Son roi est loin de e5 : le pion est bloqué, bientôt perdu.
q Pourquoi le petit côté ? | La tour a besoin de trois colonnes d'écart pour ses échecs de côté. Ton roi ne doit pas prendre cette place.
+ Pour laisser le grand côté à la tour
- Pour être plus près du coin
- Parce que le mat est impossible au bord | Il y est plus facile, au contraire.

# hold-vancura | La position de Vancura | Contre le pion tour, attaque de côté.
~ b R7/6k1/P7/8/5K2/8/8/r7 b - - 0 1 | Son pion a6, sa tour devant. Son roi va marcher vers b7. Ta tour est derrière... et cela ne suffit pas.
* r:f4b7
? Rc1/Ra5 | Va te placer pour attaquer le pion de côté. | Une colonne qui mène à la sixième rangée. | Le but : la sixième rangée, à distance. Le pion attaqué cloue sa tour en a8.
! Kf6 | Tf8+ ! puis a7 : il gagne le temps qui te manque.
! Rb1 | Re5, et tu arrives trop tard en b6 : son roi s'approche avec gain de temps.
> Ke5 | Il se rapproche en gardant f6.
? Rc6 | La sixième rangée. | Attaque a6. | Sa tour doit rester en a8 pour garder le pion. Elle est prisonnière.
> Kd5 | Il attaque ta tour.
? Rf6/Rg6/Rh6/Rb6 | Glisse, sans quitter la rangée. | Loin de lui, à droite. | Voilà la position de Vancura. Ton roi reste en g7 : a7 sera suivi de ...Ta6.
! Rc1 | Tu lâches a6, et sa tour se libère.
> Kc5 | Il vient garder le pion avec le roi.
? Rf5+/Re6/Kh7 | Chasse-le. | Un échec de côté. | Dès qu'il quitte la garde de a6, ta tour y retourne.
! Rf1 | Ta tour n'attaque plus le pion : la sienne sort de a8, et a7 suit.
> Kb6 | Il s'abrite près du pion.
? Rf6+ | Encore. | La sixième. | Il n'a pas d'abri : a7 et b7 sont toujours à portée d'échec.
> Kb7 | Dernier essai.
? Rf7+ | Jusqu'au bout. | La septième. | Il doit revenir. Sa tour n'a pas bougé d'un pouce : la partie est nulle.
q Pourquoi ton roi reste-t-il en g7 ou h7 ? | En f7, a7 ! menace Th8, et après ...Txa7, Th7+ gagne ta tour.
+ Pour ne pas tomber sur Th8 puis Th7+
- Pour attaquer sa tour
- Pour être près du pion

# hold-last | Échanger le dernier pion | Sans pion, une pièce de plus ne gagne pas.
~ w 8/8/3p4/3P4/4Kp1k/5Bp1/b7/8 b - - 7 44 | Tu as les blancs, un pion de moins, et ses pions sont à deux pas.
> Bxd5+ | Il donne son fou pour courir. Prendre ?
? Kxd5 | Prends. | Avec le roi. | Oui : il faudra ensuite arriver à temps. Compte ses pions : g et f, d est bloqué.
> Kh3 | Il soutient g2.
? Ke4 | Reviens. | Vers f4, sans perdre un pas. | Le pion d6 ne compte pas : le danger est à droite.
! Kxd6 | Un pion de trop : ...g2 et il promeut.
> g2 | Il pousse.
? Bxg2+ | Donne ton fou. | Le pion le plus dangereux. | Une pièce contre le dernier pion utile : le meilleur échange du défenseur.
> Kxg2 | Il prend.
? Kxf4 | Et voilà l'autre. | Le roi. | Il reste d6 : ton roi arrive avant le sien. Partie nulle.
~ b 4b3/8/4Pk2/p1K5/P7/1B6/8/8 w - - 0 1 | Autre finale. Il a un pion de plus, et il veut a5.
> Kb6 | Il va le chercher.
? Bxa4 | Sacrifie pour les pions. | Ton fou prend. | Fxa4 Rxe6 : il lui reste un fou tout seul. On ne mate pas avec un fou.
! Ke7 | Rxa5, et le pion a, soutenu par son roi, ira au bout.
> Bxa4 | Il prend ton fou.
? Kxe6 | Le dernier. | Le roi. | Plus un seul pion blanc : nulle, quoi qu'il fasse.

# hold-cut | Le bon échange de pions | Une seule prise tient, les autres perdent.
~ w 8/5r2/8/7p/6PP/7K/8/1k6 b - - 0 1 | Une tour contre deux pions. Son roi est loin, très loin.
> Kc2 | Il revient. Tu as un temps.
? gxh5 | Rends tes pions passés. | Prends. | Deux pions h, doublés mais lointains : son roi n'arrive pas à temps pour aider sa tour.
! g5 | Tes pions sont bloqués par une seule pièce, et son roi a tout son temps.
! Kg3 | ...hxg4, et il ne te reste qu'un pion : sa tour s'en charge seule.
~ w 8/8/8/7P/8/4k1PK/8/5r2 b - - 0 1 | Encore une tour contre deux pions.
> Kf3 | Son roi veut mater le tien au bord. Mat en h1 menace.
* r:f1h1 worried
? Kh4 | Une seule case. | À côté de tes pions, vers l'avant. | Ton roi avance avec ses pions. S'il s'arrête, il est mat.
! Kh2 | Tf2+ et ton roi recule : tes pions restent seuls.
> Rg1 | Il attaque g3.
? h6/Kg5 | Laisse-le prendre. | Le pion h, ou le roi vers g5. | Le pion g l'occupe, le pion h court. Il devra donner sa tour.
q Quelle est la première question d'une finale inférieure ? | On imagine l'échiquier sans pions adverses. Souvent, une pièce de moins suffit alors à faire nulle.
+ Comment échanger ses derniers pions ?
- Comment garder toutes mes pièces ?
- Comment attaquer son roi ?
`,
);

export const DEFENSE_HOLD = [fortress, worse];
