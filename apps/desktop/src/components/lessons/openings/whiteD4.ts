/** Openings for White after 1.d4, 1.c4 and 1.Nf3. Format: see build.ts. */
import { opening } from "./build";

const london = opening(
  {
    id: "london",
    title: "Le système de Londres",
    description: "1.d4 et 2.Ff4. Le même dispositif contre presque tout : la pyramide, l'attaque sur h7, et les réponses à ...Db6.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 Bf4 Nf6 e3",
  },
  `
# london-setup | La pyramide | d4, Ff4, e3, c3, Cd2, Cf3, Fd3.
> d4 d5 | Un système : presque les mêmes coups contre tout. Idéal pour commencer.
? Bf4 | Sors le fou avant de l'enfermer. | Le fou c1, sur une longue diagonale. | Le cœur du Londres : le fou dehors, puis e3.
> Nf6 | Il se développe.
? e3 | Construis la pyramide. | Un petit pion. | d4 est soutenu et ton autre fou est libre.
> c5 | Il attaque d4.
? c3 | Complète la pyramide. | Un petit pion. | b2, c3, d4, e3, f2 : du granit.
> Nc6 | Il ajoute une pièce.
? Nd2/Nf3 | Développe un cavalier. | Le cavalier dame, vers d2. | Il protégera f3 et e4.
> e6 Ngf3 Bd6 | Il s'oppose à ton fou.
? Bg3 | Garde ton bon fou. | Recule d'une case. | S'il échange, hxg3 ouvre ta colonne h vers son roi.
> O-O | Il roque.
? Bd3 | Vise h7. | Le fou f1. | La batterie se prépare. Ensuite : Ce5 et f4.
> Qe7 | Il soutient ...e5, le coup qui le libérerait.
? Ne5 | Empêche-le. | Un cavalier s'installe devant. | Tout le Londres tient là-dedans : ...e5 interdit, ton cavalier au milieu de la salle.
q Une fois la pyramide en place, que fait-on ? | Deux plans : Ce5 et f4 pour attaquer le roi, ou e4 pour ouvrir le centre quand tes pièces sont mieux placées.
+ Ce5 et l'aile roi, ou la poussée e4 au centre
- On attend, le système joue tout seul | Un système te donne le début, pas la suite.
- On pousse a4-a5 par principe | Rien à attaquer là-bas pour l'instant.

# london-attack | L'attaque : Ce5, f4 et h7 | Transformer un système calme en attaque.
@ d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 | Il se développe tranquillement. À toi l'aile roi.
? Ne5 | Plante un cavalier. | La case la plus avancée du centre. | Un cavalier en e5 est la base de l'attaque.
> Bb7 | Il finit son développement.
? f4 | Soutiens ton cavalier. | Le pion f avance de deux cases. | Le mur Stonewall : ce cavalier ne partira plus.
> a6 | Il prépare ...b5 et regarde de l'autre côté.
? Qf3/Bh4/Bf2 | Amène ta dame. | Vers l'aile roi. | Puis Dh3, et h7 tremble.
* g:d3h7
> b5 | Chacun son aile. La tienne est celle de son roi.
? Bh4/O-O/Bf2 | Cloue le gardien de h7. | Le fou g3 passe de l'autre côté. | Le cavalier f6 est le seul à défendre h7. Cloué, il ne défend plus grand-chose.
> Be7 | Il se décloue.
? O-O/Bxf6 | Mets la tour f derrière le pion f. | Le petit roque. | f5 est la rupture suivante : elle ouvre la colonne f et la diagonale du fou d3.
q Quelle case attaque-t-on dans cette structure ? | Le fou d3, la dame, le cavalier e5, parfois la tour f3-h3 : tout converge vers h7.
+ h7
- c5
- a7

# london-qb6 | Contre ...c5 et ...Db6 | L'attaque sur b2.
@ d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nf3 Qb6 | Le fou est parti : b2 n'est plus gardé. C'est le grand test du Londres.
* r:b6b2
? Qb3/Qc2/Qc1 | Défends b2 activement. | Ta dame se place en face. | Db3 ! Il ne gagnera rien à échanger : la colonne a s'ouvrirait pour toi.
> c4 | Il chasse ta dame.
? Qc2/Qxb6 | Range-la bien. | Elle garde e4 en vue. | Et maintenant son centre est figé : tu prépares e4.
> Bf5 | Astucieux : il attaque ta dame.
? Qc1 | Ne prends surtout pas ce fou. | Retour prudent : ta dame doit garder b2. | Si Dxf5, alors ...Dxb2 et ta tour a1 tombe. Dc1 est sage.
! Qxf5 | ...Dxb2 ! attaque a1 et c3. Tu perds une tour.
q Pourquoi Dxf5 est-il dangereux ici ? | ...Dxb2 attaque la tour a1 et le pion c3. Tu perdrais plus que tu ne gagnes.
+ ...Dxb2 attaque a1 et c3
- La dame serait enfermée en f5
- C'est mat en un
@ d4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Qb6 | L'autre version : son fou c8 est encore enfermé derrière e6.
? Qb3/Rb1/Qc2 | Même recette. | La dame en face de la sienne. | S'il échange, axb3 t'ouvre la colonne a. S'il avance, il ferme le centre.
> c4 | Il gagne de la place, mais lâche la pression sur d4.
? Qc2 | Regarde e4. | La dame recule d'une case. | Plus personne n'attaque d4. La poussée e4 devient ton grand projet.
> Be7 | Il va roquer.
? h3/Be2/h4 | Garde ton fou en vie avant d'agir. | Un petit pion. | Contre ...Ch5, il ira en h2. Ensuite Fe2, O-O, Ce5 ou e4.
q Son centre c4-d5 est fermé. Comment l'attaquer ? | e4 frappe la base d5, b3 frappe la pointe c4. On attaque une chaîne par les deux bouts, au bon moment.
+ Par e4 au centre, ou b3 à l'aile dame
- Par g4 et h4 seulement | L'aile roi peut venir, mais le centre d'abord.
- On ne peut pas, il est trop solide | Une chaîne a toujours une base.

# london-bf5 | Contre ...Ff5 | Le miroir : c4 et Db3.
@ d4 d5 Bf4 Bf5 | Il te copie. Mais c'est toi qui joues le premier.
? e3/c4 | Construis. | Un petit pion. | Et prépare c4.
> e6 | Il ferme.
? c4 | Attaque le centre et b7. | Le pion c avance de deux cases. | Son fou a quitté b7. Db3 arrive.
> Nf6 | Il se développe.
? Nc3/Qb3 | Augmente la pression. | Le cavalier dame, derrière ton pion c. | d5 et b7 sont surveillés.
> c6 | Il soutient.
? Qb3 | Attaque b7. | La dame sort. | La même idée que dans la Slave : b7 est le point faible.
> Qb6 c5 Qxb3 axb3 | Ta colonne a est ouverte et b4-b5 arrive : un plan clair pour toute la partie.
> Nbd7 | Les dames sont parties, le plan reste.
? b4/f3/h3 | Démarre l'aile dame. | Le pion b avance de deux cases. | Trois pions contre trois, mais tes pions sont avancés et ta tour a1 est déjà sur une colonne ouverte.
> a6 | Il freine.
? b5/h3 | Pas d'hésitation ! | Le pion b encore. | Son pion a6 est cloué devant la tour a8. Et si c6 cède, d5 perd son soutien.
q Pourquoi axb3 n'était-il pas une faiblesse ? | Les pions doublés gênent quand ils sont immobiles. Ici, ils avancent et ouvrent une colonne à ta tour.
+ La colonne a est ouverte et le pion b peut avancer
- Les pions doublés sont toujours bons | Non, souvent ils pèsent.
- Parce que les dames sont échangées | Cela aide, mais ce n'est pas la raison.

# london-kid | Contre ...g6 | La formation est-indienne.
@ d4 Nf6 Bf4 g6 | Son fou va en g7. Ta pyramide bloque sa diagonale.
? e3/Nc3/Nf3 | Construis. | Un petit pion, ou un cavalier. | Cc3 suivi de Dd2 et Fh6 est la version agressive.
> Bg7 Nf3 O-O | Il roque.
? Be2/h3/c4 | Développe sans hâte. | Un fou modeste. | Ici Fe2 vaut mieux que Fd3 : ...e5 ferait une fourchette de pions en e4.
> d6 | Il veut ...e5 ou ...Ch5.
? h3 | Donne une cachette à ton fou. | Un petit pion au bord. | Contre ...Ch5, il ira en h2.
> Nbd7 O-O | Il pousse ...e5 : ton fou part en h2, et tu joues c4 et l'aile dame.
> Qe8 | Il prépare ...e5 pour de bon.
? c4/Nbd2/Nc3/c3 | Prends de la place à gauche. | Le pion c avance de deux cases. | Son jeu est à l'aile roi, le tien à l'aile dame. Le premier arrivé boit.
> e5 | Le voilà.
? dxe5 | Échange, puis range ton fou. | Prends en e5. | Son fou g7 se retrouve derrière son propre pion.
> dxe5 | Ton fou est attaqué.
? Bh2 | Sa cachette t'attend. | Une case tout au bout de la diagonale. | Voilà à quoi servait h3 : le fou continue de regarder e5.
> Qe7 | Il se regroupe.
? Nc3/Qc2 | Vise d5. | Le cavalier dame. | Plan : b4, c5, une tour en d1 et un cavalier en d5. Contre une est-indienne, l'aile dame est à toi.

# london-c7 | Le tir en c7 | Quand il prend trop vite en d4 et b2.
@ d4 Nf6 Bf4 c5 e3 Qb6 | Il court vers b2.
? Nc3 | Laisse-lui ! | Développe en préparant Cb5. | c7 est faible, et ton fou f4 le vise déjà.
* g:f4c7
> cxd4 exd4 Qxb2 | Trop gourmand.
? Nb5 | Vise c7. | Ton cavalier saute. | Menace : Cc7+, échec au roi et tour a8.
* g:b5c7
> Nd5 | Il défend c7 et attaque ton fou.
? Rb1 | Punis la dame. | Ta tour l'attaque. | Sa dame est loin de chez elle. Tu as une énorme avance.
q Quel est le vrai prix du pion b2 ? | La dame mange, mais pendant ce temps la case c7, le roi en e8 et la tour a8 restent sans gardien.
+ La dame s'éloigne et c7 n'est plus défendu
- Il n'y a pas de prix, un pion est un pion | Demande à la tour a8 ce qu'elle en pense.
- Ta structure de pions est meilleure | Vrai, mais ce n'est pas ce qui gagne ici.

# london-bd6 | Contre ...Fd6 : la colonne h | S'il échange les fous en g3, ta tour h1 se réveille.
@ d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 | La réponse la plus sage : il veut échanger ton meilleur fou.
? Bg3/Bd3/Bxd6 | Laisse-le décider. | Le fou recule d'une case. | S'il prend, tu reprends du pion h. S'il attend, ton fou garde la diagonale.
> O-O | Il a déjà choisi où loger son roi.
? Bd3/c4/Nbd2 | Vise h7. | Le fou f1. | Une première pièce sur le roque.
> Bxg3 | Il échange. Avec quel pion reprends-tu ?
? hxg3 | Vers le centre, et avec un cadeau. | Le pion h. | La tour h1 regarde h7 sans avoir bougé. Le roque attendra !
! fxg3 | Tu laisserais un pion e3 faible et ta tour h1 dormirait. L'autre pion est bien meilleur.
* g:h1h7 g:d3h7
> Nbd7 | Un coup normal.
? Ne5/Nbd2 | Installe la troisième pièce. | Le cavalier au centre. | Tour, fou, cavalier : trois pièces regardent son roi, et ta dame peut venir en h5.
> Nxe5 dxe5 Nd7 | Le cavalier s'écarte de h7. C'est le moment.
? Bxh7+ | Tout de suite ! | Le fou prend. | La tour h1 protège ton fou : le roi ne peut pas reprendre.
* happy r:h7
> Kh8 | Obligé. Et maintenant ?
? Bd3+/Bg6+ | Ouvre la colonne avec échec. | Le fou recule, la tour parle. | Un échec à la découverte. La suite est forcée.
> Qh4 | Il donne sa dame pour ne pas être mat.
? Rxh4+ | Prends, avec échec. | La tour capture. | Et ta dame arrive en h5. Une cave ouverte des deux côtés, ça ne se défend pas.

# london-h7 | La même attaque, deux erreurs de plus | Il recule le cavalier f6, ou il joue ...Cc6 trop vite.
@ d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 Bxg3 hxg3 c5 | Il attaque ton centre, comme on le lui a appris.
? Ne5/c3/dxc5/Nbd2 | Cavalier au centre. | La case avancée. | c5 peut attendre. Compte plutôt les gardiens de h7 : un cavalier et le roi.
> Nc6 | Naturel... et perdant ! Il fallait ...h6.
? Bxh7+ | Le tir. | Le fou prend le pion. | Le cavalier f6 pourrait reprendre, mais la tour h1 reprendrait à son tour.
> Kh8 | Le roi s'écarte.
? Bg6+ | Recule en ouvrant la colonne. | Le fou attaque aussi f7. | Échec de la tour ! Puis Fxf7+ : tout s'écroule.
> Kg8 | Il revient.
? Bxf7+ | Encore une couche. | Le fou prend un deuxième pion. | Sur ...Txf7, Th8+ ! attire le roi, et Cxf7+ gagne la dame par une fourchette.
* happy r:f7
@ d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 Bxg3 hxg3 h6 | Voilà la bonne défense. h7 est couvert, mais le pion h6 devient un crochet.
? Nbd2/Ne5/c4/Nc3 | Développe, puis prépare g4-g5. | Un cavalier entre en jeu. | Quand g5 arrive, la colonne h ou la colonne g s'ouvre. Il devra se défendre longtemps.
q Pourquoi ne pas roquer tout de suite dans cette structure ? | La tour h1 est ta meilleure attaquante. Le roi peut rester en e1, ou partir en c1.
+ Parce que la tour h1 travaille déjà sur la colonne h
- Parce que le roque est interdit | Il est permis, il est juste moins bon.
- Parce que ton roi est en danger à droite | Il y serait bien : c'est la tour qui y perdrait.

# london-be7 | Contre ...Fe7 : la salle d'attente | Il évite l'échange. Ce5, Df3, Dh3.
@ d4 d5 Bf4 Nf6 e3 e6 Nf3 Be7 | Un fou modeste, une position solide.
? Bd3/Nbd2/h3/c4 | Développe comme prévu. | Le fou f1. | Rien ne te presse : il n'a aucune menace.
> O-O | Il roque.
? Nbd2/h3/c3/O-O | Fais venir l'autre cavalier. | Vers d2. | Il soutient Ce5 et prépare e4.
> b6 | Il veut sortir son fou enfermé.
? Ne5/Qe2/c3 | Profite de l'instant. | Le cavalier avance. | c6 et d7 sont affaiblis, et la case f3 se libère pour ta dame.
> Bb7 | Il finit sa mise en place.
? Qf3/O-O/c3/h4 | Amène la dame. | Elle passe derrière le cavalier. | Prochaine étape h3. h7 aura deux ennemis de plus.
> Nbd7 | Il conteste e5.
? Qh3 | Continue. | La dame à côté. | Menace : Cxd7, puis Fg5 et h7 tombe. Il va devoir affaiblir quelque chose.
* g:h3h7 g:d3h7
> g6 | Le pion avance, les cases noires s'ouvrent.
? Bh6 | Entre par la porte. | Le fou f4 va s'asseoir devant son roi. | La tour f8 est attaquée. Ensuite f4 : ton cavalier ne bougera plus.
q Il a joué ...g6. Quelles cases sont devenues faibles ? | Quand le pion g avance d'une case, f6 et h6 perdent leur gardien.
+ f6 et h6
- f5 et h5 | Celles-là, il les surveille mieux qu'avant.
- a6 et c6 | Tu regardes la mauvaise aile.

# london-echange | S'il échange en d4 : la structure | ...cxd4 exd4 : colonne e pour toi, colonne c pour lui.
@ d4 d5 Bf4 Nf6 e3 c5 c3 cxd4 | Il échange les pions très tôt.
? exd4 | Ouvre ta colonne e. | Le pion e reprend. | Ta tour ira en e1 et ton cavalier en e5. C'est un bon échange pour toi.
! cxd4 | Jouable, mais plate : la colonne c s'ouvre pour lui aussi. Avec exd4, tu gardes un plan.
> Nc6 | Il se développe.
? Nf3/Bd3/Nd2 | Un cavalier. | Vers le centre. | Puis Cbd2, Fd3, O-O, Te1 : tu connais la maison.
> Bg4 | Il cloue le cavalier.
? Nbd2/Qb3/h3 | Soutiens et prépare Db3. | Le cavalier dame vient aider. | Son fou a quitté l'aile dame : b7 est tout seul.
> e6 | Un coup de développement.
? Qb3/h3/Be2/Bd3 | Attaque b7. | La dame sort. | Chaque fois que le fou c8 part, pense à b7. Le réflexe Db3 !
> Qd7 | Il défend b7 avec la dame. Elle est mal placée, regarde bien.
? Ne5 | Fourchette de demandes. | Le cavalier saute. | La dame d7 et le fou g4 sont attaqués. Il perd du matériel.
* happy r:d7 r:g4
q Quel plan de fond dans la structure exd4 contre d5-e6 ? | Tu as la colonne e et la case e5. Lui a la colonne c et l'attaque de minorité ...b5-b4.
+ Ce5, Te1 et l'aile roi
- Pousser c4 immédiatement | Tu te retrouves avec un pion isolé.
- Échanger toutes les pièces mineures | Tu perdrais l'atout du cavalier en e5.

# london-autrement | S'il joue autre chose : 2...Cc6 | Un joueur sur quatre bloque son propre pion c.
@ d4 d5 Bf4 Nc6 | Le cavalier sort, mais ...c5 ne viendra plus.
? e3/Nf3 | Continue la maison. | Un petit pion. | Pas de pression sur d4 : tu pourras te permettre c4 au lieu de c3 !
> Nf6 | Développement normal.
? Nf3/c4 | Développe. | Le cavalier roi. | e5 est surveillé, ton fou f4 en est ravi.
> Bg4 | Il cloue. Un sur trois fait cela ici.
? Nbd2/h3/Bb5/c4 | Dénoue tranquillement. | Le cavalier dame. | Sur h3 et ...Fxf3, tu reprendras avec la dame ou avec ce cavalier.
> e6 | Son fou f8 sort à son tour.
? h3/Bb5/c3/Be2 | Demande au fou de choisir. | Un petit pion. | S'il prend, tu as la paire de fous. S'il recule, g4 pourra suivre.
@ d4 d5 Bf4 Nc6 e3 Bf5 | L'autre sortie du fou.
? c4 | Frappe là où il ne peut plus soutenir. | Le pion c avance de deux cases. | Le cavalier c6 bouche le pion c7 : d5 n'aura jamais l'aide de ...c6.
> e6 | Il tient d5 avec un seul pion.
? Nc3/cxd5/Nf3/a3 | Ajoute de la pression. | Le cavalier dame. | d5, b7, la colonne c : tout se passe sur sa gauche. Tc1 viendra.
@ d4 d5 Bf4 Nc6 e3 e5 | Un pion lancé pour attaquer ton fou.
? dxe5 | Prends. | Le pion d capture. | Il espérait que tu aies peur. Regarde s'il peut reprendre.
> Nxe5 | Il reprend... et ne voit pas la suite.
? Bxe5 | Rien ne défendait ce cavalier. | Le fou prend. | Une pièce nette. Sa dame est en d8, son fou en f8 : personne ne regardait e5.
* happy
q Contre ...Cc6, quel coup remplace c3 dans ton système ? | Sans ...c5 possible, d4 n'a pas besoin de c3. Le pion c peut attaquer d5 directement.
+ c4, car il ne peut plus soutenir d5 par ...c6
- g4, pour attaquer tout de suite | Trop tôt : ton centre d'abord.
- a4, pour gagner de l'espace | Ce n'est pas là que ça se passe.

# london-autrement-2 | S'il joue autre chose avec ...d5 | ...c6, ...Ff5, ...Fg4, ...g6 et le petit ...f6.
@ d4 d5 Bf4 Nf6 e3 c6 | Un mur en d5 et c6. Solide, un peu lent.
? c4/Nf3/Bd3/Nd2 | Puisqu'il n'attaque pas d4, prends de l'espace. | Le pion c avance de deux cases. | Tu entres dans une Slave où ton fou est déjà sorti. Très agréable.
> Bf5 | Son fou suit le tien.
? Nc3/Qb3 | Développe et vise b5. | Le cavalier dame. | Db3 est dans l'air : le fou a quitté b7.
> e6 | La Slave classique.
? Qb3/Nf3 | Voilà le moment. | La dame regarde b7. | Il répond ...Db6 ou ...Dc8. Dans les deux cas, c5 ou Cf3 te laisse plus à l'aise.
@ d4 d5 Bf4 Nf6 e3 Bf5 | Le miroir, avec le cavalier déjà en f6.
? c4/Nf3/Bd3 | Deux idées : la bagarre ou la simplicité. | Le pion c, ou le cavalier. | c4 puis Db3 vise b7. Fd3 échange les fous et te laisse une partie calme.
> e6 | Il ferme.
? Nf3/Nc3/Qb3 | Développe. | Un cavalier. | Méfie-toi de ...Fxb1 suivi de ...Fb4+ : garde une pièce capable de couvrir.
@ d4 d5 Bf4 Bg4 | Il cloue... du vide.
? h3/f3/c4/Nd2 | Chasse-le, c'est gratuit. | Un petit pion. | Et tu gagnes au passage une case de fuite pour ton fou en h2.
> Bh5 | Il s'éloigne.
? c4/Nd2/c3 | Joue à gauche, il n'y est plus. | Le pion c. | Même loi que toujours : fou parti, b7 et d5 fragiles. Db3 arrive.
@ d4 d5 Bf4 Nf6 e3 g6 | Un fianchetto avec le pion en d5 : le fou g7 mord sur du granit.
? Nf3/c4/h3 | Développe. | Le cavalier roi. | Ton pion d4 bouche sa diagonale. Il cherchera ...c5.
> Bg7 | Comme prévu.
? h3/Be2/c3 | Sauve ton fou de ...Ch5. | Un petit pion. | Fe2, O-O, c3 : contre ...c5, tu tiens la barre. Puis Ce5.
@ d4 d5 Bf4 f6 | Il prépare ...e5, au prix d'un roi affaibli.
? e3/c4/Nc3 | Reste calme. | Un petit pion. | La diagonale h5-e8 s'est ouverte : note-le.
> g5 | Il chasse ton fou. Regarde son roi !
? Qh5+ | La diagonale. | La dame sort avec échec. | Il ne peut pas interposer un pion : le roi doit marcher.
* happy r:e8

# london-autrement-3 | S'il joue autre chose après 1...Cf6 | ...d6, ...e6 et ...b6, ...Cc6, ...Ch5.
@ d4 Nf6 Bf4 d6 | Il prépare ...e5 ou ...Cbd7. Et ...d5 ne vient pas !
? Nf3/Nc3/e3 | Empêche ...e5. | Le cavalier roi surveille la case. | S'il ne met pas de pion en d5, tu pourras un jour jouer e4 en un seul coup.
> Nbd7 | Il insiste.
? Nc3/h3/e3 | Alors prends tout le centre. | Le cavalier dame prépare e4. | Tu quittes le Londres pour une Pirc où ton fou est actif. Un système, ce n'est pas une prison.
> c6 | Il attend.
? e4/h3/Qd2 | Grand centre ! | Le pion e avance de deux cases. | Dd2, O-O-O, et Fh6 si son fou va en g7.
@ d4 Nf6 Bf4 d6 Nf3 Nh5 | Il court après ton fou.
? Bd2/Bg5/Bc1 | Refuse l'échange. | Recule d'où il ne peut plus te chasser. | Son cavalier au bord devra revenir. Personne n'a perdu de temps.
> Nf6 | Il revient en effet.
? Nc3/c4/Bf4/g3 | Développe, tu as gagné ta tranquillité. | Un cavalier, ou le pion c. | Tu as sorti un fou pour rien, lui un cavalier. Match nul, et c'est à toi de jouer.
q Quand vaut-il mieux avoir déjà joué h3 ? | Le coup h3 donne la case h2 au fou. S'il peut jouer ...Ch5 quand ton cavalier est en f3, h3 devient utile.
+ Dès que ...Ch5 menace vraiment d'échanger ton fou
- Toujours au deuxième coup | Tu perdrais un temps si le cavalier n'y va jamais.
- Jamais, c'est un coup faible | C'est un petit coup très utile.
@ d4 Nf6 Bf4 e6 e3 b6 | Son fou va en b7 pour surveiller e4.
? Nf3/Bd3/c4/h3 | Développe. | Le cavalier roi. | Et prépare-toi à rendre ce fou b7 aveugle.
> Bb7 | Le voilà.
? Bd3/h3/Nbd2/Be2 | Oppose-toi à la case e4. | Le fou f1. | Cbd2, O-O, De2, puis e4 : ton centre fermera sa diagonale.
> Be7 Nbd2 O-O | Il est prêt. Toi aussi.
? h3/h4/e4/c3/Qe2 | Garde ton fou, puis joue e4. | Un petit pion, ou un grand au centre. | Il n'a pas de pion en d5 : e4 est ta poussée naturelle ici, meilleure que Ce5.
@ d4 Nf6 Bf4 Nc6 | Un cavalier devant le pion c, encore.
? Nf3/e3/Nc3 | Développe. | Le cavalier garde e5. | Sans ...c5, ton centre est tranquille.
> d5 | On retrouve la leçon sur 2...Cc6.
? e3/Nbd2/a3/h3 | Reviens à la maison. | Un petit pion. | c4 suivra : le pion c7 est bouché, et d5 manque d'aide.

# london-autrement-4 | S'il joue autre chose au premier coup | 1...f5, 1...c5, 1...e6, 1...d6 et 1...b6.
@ d4 f5 | La Hollandaise. Ton fou est justement très bien en f4.
? Bf4/Nc3/g3/c4/Bg5 | Même système. | Le fou c1. | e5 est affaibli par ...f5 : c'est la case que ton fou regarde.
> Nf6 e3 e6 | Il choisit la version classique.
? Nf3/Be2/c4/Bd3 | Développe. | Le cavalier vise e5. | Tu peux jouer Fe2, O-O, c4. Et Ce5 s'il met un pion en d5.
> d5 | Le mur de pierre, avec un trou en e5.
? c4/Bd3/Be2 | Attaque sa base. | Le pion c avance de deux cases. | Il a donné la case e5 pour toujours. Cc3, Tc1, Ce5 : trois coups qui se jouent tout seuls.
@ d4 f5 Bf4 Nf6 e3 g6 | L'autre Hollandaise : le roi ira derrière un seul pion.
? h4/Nf3/c4 | Attaque ce pion. | Le pion h avance de deux cases. | La tour h1 pousse derrière. Avec ...f5 et ...g6, h5 est toujours une menace.
> Bg7 | Il laisse faire.
? h5 | Va jusqu'au bout. | Encore une case. | S'il prend, sa structure est en morceaux. S'il laisse, hxg6 ouvre ta tour.
@ d4 c5 | Il attaque d4 avant que tu aies joué Ff4.
? d5 | Pas de Londres ici : prends l'espace. | Le pion d avance. | e3 resterait jouable et garde ton système. Mais d5 est plus fort : un coin dans son camp.
> d6 | La Benoni.
? e4/Nc3/c4 | Agrandis. | Le pion e avance de deux cases. | Cc3, Cf3, a4 pour freiner ...b5 : tu as plus de place partout.
@ d4 e6 | Le caméléon : il peut aller vers tout.
? Bf4/e4/c4/Nf3 | Reste fidèle au système. | Le fou c1. | 2.e4 mènerait à la française, si tu l'aimes.
> c5 | Tout de suite.
? e3/d5/c3 | Soutiens. | Un petit pion. | Et c3 ou Cf3 ensuite : tu retrouves la pyramide.
> cxd4 | Il échange.
? exd4 | Même réflexe qu'ailleurs. | Le pion e reprend. | Colonne e ouverte, case e5 libre. Cf3, c3, Fd3.
@ d4 d6 | Une invitation à ...e5.
? Bf4/Nf3/e4/c4 | Dis non à ...e5. | Le fou regarde la case. | e4 est également excellent : ce serait une Pirc.
> e5 | Il le joue quand même !
? dxe5 | Prends et regarde la diagonale. | Le pion d. | Sur ...dxe5, tu échanges les dames, puis e5 tombe.
> dxe5 | Voilà.
? Qxd8+ | Échange d'abord. | La dame prend. | Un échec : il n'a pas le temps de sauver e5.
> Kxd8 | Le roi doit reprendre.
? Bxe5 | Et le pion. | Le fou se sert. | Un pion net et un roi noir déplacé. Range ton fou s'il est attaqué, sors tes cavaliers, et la finale est gagnante.
@ d4 b6 | Une est-indienne de l'aile dame, sans cavalier.
? e4/c4 | Rien ne surveille e4. | Le pion e avance de deux cases. | Deux pions au centre : quand on te les offre, tu les prends. Puis Fd3 et Cf3.
`,
);

const queensGambit = opening(
  {
    id: "queens-gambit",
    title: "Le gambit dame",
    description: "1.d4 d5 2.c4. La grande ouverture classique : refusé, accepté, slave, semi-slave, Tarrasch et contre-gambit Albin.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 c4",
  },
  `
# qg-idea | Un gambit qui n'en est pas un | Pourquoi les noirs ne peuvent pas garder c4.
> d4 d5 | Le début le plus classique de l'aile dame.
? c4 | Attaque d5. | Le pion c avance de deux cases. | Le gambit dame. Le pion c4 est offert... pour de faux.
> dxc4 | Il prend.
? e3/Nf3/e4 | Prépare Fxc4. | Un petit pion ouvre ton fou f1. | Tu vas reprendre c4 tranquillement.
> b5 | Il s'accroche : une erreur.
? a4 | Attaque la chaîne. | Le pion a avance de deux cases. | Sa chaîne va casser.
> c6 axb5 cxb5 | Il insiste. Regarde la diagonale h1-a8.
? Qf3 | Attaque la tour a8 ! | Ta dame, à la diagonale. | La tour a8 est enfermée. Il perd au moins une pièce.
* g:f3a8 happy
> Nc6 | Il se couvre avec le cavalier : c'est ce qu'il peut faire de moins cher.
? Qxc6+ | Encaisse. | La dame prend avec échec. | Une pièce entière contre un pion. Voilà pourquoi c4 n'est pas un vrai sacrifice.
> Bd7 Qa6 | Range la dame et développe : la suite est une question de patience.
q Que veux-tu vraiment en jouant c4 ? | Un pion de l'aile contre un pion du centre : s'il l'échange, tu te retrouves avec plus de poids au milieu.
+ Échanger ton pion c contre son pion central d
- Gagner un pion par surprise | Non, c'est toi qui en proposes un.
- Sortir la dame très vite | Seulement si l'adversaire s'accroche à c4.

# qg-exchange | Contre le refusé : l'échange | L'attaque de minorité.
@ d4 d5 c4 e6 Nc3 Nf6 | Le gambit dame refusé : solide, mais son fou c8 est enfermé.
? cxd5 | Fixe la structure. | Prends. | La structure de Carlsbad : un plan clair pour vingt coups.
> exd5 | Il reprend.
? Bg5 | Cloue le cavalier. | Le fou c1. | d5 est sous pression.
> Be7 | Il brise le clouage.
? e3 | Ouvre ton autre fou. | Un petit pion. | Fd3 suivra.
> O-O Bd3 Nbd7 | Tout le monde se met en place.
? Nge2/Nf3/Qc2 | Développe ton dernier cavalier. | Vers e2 ou f3. | Ce2 prépare f3 et e4. Cf3 prépare l'attaque de minorité.
q Qu'est-ce que l'attaque de minorité ? | Deux pions blancs attaquent trois pions noirs. Après b5 et bxc6, il reste une faiblesse en c6.
+ Avancer b4-b5 pour affaiblir c6
- Attaquer le roi avec moins de pièces
- Sacrifier la qualité
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Nf3 Re8 O-O c6 Qc2 Nf8 | L'attaque de minorité, coup par coup. Tout le monde est assis.
? Rab1/a3/h3/Rae1 | Mets la tour derrière le pion b. | La tour a1, d'une case. | Le pion b4 arrive. Et ce n'est pas la colonne qui compte, c'est c6.
> a5 | Il freine b4.
? a3 | Insiste. | Un petit pion. | Après b4 axb4 axb4, la colonne a s'ouvre, mais tu gardes ton plan.
> Ne4 Bxe7 Qxe7 | Il cherche du jeu au centre et sur ton roi.
? b4 | Avance quand même. | Le pion b fait deux pas. | Prochaine étape : b5, puis bxc6. Il restera un pion faible en c6 et un autre en d5.
q Après b5 et bxc6 bxc6, où vont tes pièces ? | Le pion c6 ne peut plus être soutenu par un pion. Les tours sur la colonne c et un cavalier en a4 ou e5 l'assiègent.
+ Les tours sur les colonnes b et c, le cavalier vers c5 ou e5
- Toutes à l'aile roi | Tu viens de créer ta cible de l'autre côté.
- En défense de d4 | d4 est solide, soutenu par e3.

# qg-accepted | Contre l'accepté | Reprendre c4 et jouer au centre.
@ d4 d5 c4 dxc4 | Il prend. Il rendra le pion, mais espère se développer vite.
? e3/e4/Nf3 | Récupère le pion. | Le petit pion ouvre le fou. | Simple et bon. e4 est plus ambitieux.
> Nf6 | Il se développe.
? Bxc4 | Reprends. | Le fou f1. | Ton fou est superbe en c4.
> e6 | Il ferme la diagonale.
? Nf3 | Développe. | Le cavalier roi. | Roque ensuite.
> c5 | Il attaque ton centre.
? O-O | Pas de panique : roque. | Petit roque. | S'il prend en d4, tu auras un pion isolé et de l'activité.
> a6 | Il prépare ...b5.
? Bb3/a4/dxc5/Qe2 | Réponds à ...b5. | Le fou recule d'avance, ou le pion a freine. | Bien : ...b5 ne gagnera plus de temps.
> cxd4 | Il échange avant de pousser ...b5.
? exd4 | Accepte le pion isolé. | Le pion e reprend. | Le fou c1 s'ouvre, la colonne e aussi. Tu as de l'activité contre une faiblesse.
> Nc6 | Il se prépare à bloquer d5.
? Nc3 | Regarde d5. | Le cavalier dame. | Tout ton jeu tient à cette case : si tu peux pousser d5, tu es bien.
> Be7 | Il va roquer.
? Re1/Bf4/a3 | Occupe la colonne ouverte. | La tour f1. | Fg5 ou Ff4, Dd3, Tad1 : chaque pièce soutient d5 ou vise h7.
q Avec un pion isolé en d4, que faut-il éviter ? | Moins il reste de pièces, plus le pion isolé pèse. Garde-les, attaque, et pousse d5 au bon moment.
+ Échanger beaucoup de pièces mineures
- Pousser d5 | C'est au contraire ton rêve.
- Placer un cavalier en e5 | Très bonne case, soutenue par d4.

# qg-slav | Contre la Slave | 2...c6 : d5 est bien gardé, le fou c8 est libre.
@ d4 d5 c4 c6 | Solide comme la Caro-Kann.
? Nf3/Nc3 | Développe. | Un cavalier. | Pas de hâte.
> Nf6 | Il fait de même.
? Nc3 | Presse d5. | L'autre cavalier. | Position de base.
> dxc4 | Il prend, avec l'idée ...b5.
? a4 | Empêche ...b5. | Le pion a avance de deux cases. | Tu reprendras c4 calmement.
> Bf5 | Son fou sort et surveille e4.
? e3/Ne5 | Prépare Fxc4. | Un petit pion. | Voilà.
> e6 | Il ferme derrière lui.
? Bxc4 | Reprends ton pion. | Le fou f1. | Ensuite roque, De2 et e4 : le plan est tout tracé.
> Bb4 O-O O-O | Tout le monde est à l'abri.
? Qe2 | Prépare la grande poussée. | La dame, derrière le pion e. | e4 est la clé : il chasse le fou f5 et te donne le centre.
> Nbd7 | Il se prépare.
? e4 | Vas-y. | Le pion e avance de deux cases. | Le fou f5 doit reculer. S'il prend en c3 puis en e4, Fa3 te donne les deux fous et du jeu actif pour un pion.
> Bg6 | Il recule.
? Bd3/e5 | Soutiens e4. | Le fou c4 recule d'un pas. | Ensuite e5 chasse f6. Le plan : centre, espace, puis l'aile roi.
q Qu'as-tu payé pour ce beau centre ? | Le pion a4 a laissé b4 sans gardien. Son fou ou son cavalier y vivent bien. C'est le marché de la Slave.
+ La case b4, affaiblie par a4
- Un pion | Non, tu l'as repris.
- Le droit de roquer | Tu as roqué, tout va bien.

# qg-semislav | Contre la Semi-Slave | ...c6 et ...e6 : la Méran.
@ d4 d5 c4 c6 Nc3 Nf6 Nf3 e6 | Une forteresse, avec un fou c8 enfermé.
? e3/Bg5 | Construis. | Un petit pion. | e3 est solide. Fg5 mène à la jungle de Botvinnik.
> Nbd7 | Il prépare ...dxc4 et ...b5.
? Bd3/Qc2 | Développe. | Le fou f1. | On sait qu'il va gagner un temps dessus.
> dxc4 | Voilà.
? Bxc4 | Reprends. | Le fou. | Bien.
> b5 | La Méran.
? Bd3/Be2/Bb3 | Range ton fou. | La diagonale de h7. | Ton plan : e4 et e5. Le sien : ...c5.
> Bb7 | Il vise e4 et prépare ...c5.
? O-O/e4 | Mets ton roi à l'abri. | Le petit roque. | Puis e4. Une course claire : ton centre contre son aile dame.
> a6 | Il soutient b5.
? e4 | Lance ton plan. | Le pion e avance de deux cases. | Si tu attends, il joue ...c5 le premier et son fou b7 se réveille.
> c5 | La réponse prévue.
? d5 | Ferme la diagonale. | Le pion d avance. | Tu bouches le fou b7. Après ...exd5 exd5, ton pion passé d gêne tout son camp.
q Pourquoi la Semi-Slave est-elle si disputée ? | Chacun a son arme : tu veux e4-e5, il veut ...b5 et ...c5. Celui qui perd un temps perd le centre.
+ e4 pour toi contre ...c5 pour lui : c'est une course
- Les deux rois restent au centre | Non, chacun roque.
- Le fou c8 noir est très actif | Au début c'est même son souci principal.

# qg-tarrasch | Contre la défense Tarrasch | Jouer contre le pion isolé.
@ d4 d5 c4 e6 Nc3 c5 | Il accepte un pion isolé pour avoir des pièces libres.
? cxd5 | Crée la cible. | Prends en d5. | d5 sera isolé.
> exd5 | Il reprend.
? Nf3 | Développe. | Le cavalier roi. | Pression sur d4 et c5.
> Nc6 | Lui aussi.
? g3 | Vise d5 avec ton fou. | Prépare la case g2. | Le meilleur plan contre un pion isolé en d5.
> Nf6 Bg2 Be7 O-O O-O | Position classique.
? Bg5/dxc5 | Attaque le défenseur de d5. | Le fou c1. | Puis dxc5 et une pièce en d4, devant le pion isolé.
> cxd4 | Il échange avant toi.
? Nxd4 | Bloque. | Le cavalier devant le pion. | Un pion isolé ne vaut que s'il avance. Ici, il ne passera plus.
> h6 | Il demande à ton fou de choisir.
? Be3/Bf4 | Garde-le près de d4. | Le fou recule vers le centre. | Le fou soutient le cavalier bloqueur. Reste à amener les tours en c1 et d1.
> Re8 | Il s'appuie sur la colonne e.
? Rc1/Qb3/a3 | Attaque d5 encore une fois. | Une tour en c1, ou la dame en b3. | Bloquer, assiéger, prendre : dans cet ordre.
q Comment joue-t-on contre un pion isolé ? | La case devant lui est la meilleure place du monde pour un cavalier. On bloque, puis on attaque avec les pièces lourdes.
+ Le bloquer avec une pièce, puis l'attaquer
- Le laisser avancer pour mieux le prendre | S'il avance, ses pièces se réveillent.
- L'échanger tout de suite | Tu supprimes la seule faiblesse.

# qg-albin | Contre le gambit Albin | 2...e5 et le piège de Lasker.
@ d4 d5 c4 e5 | Un contre-gambit piégeux.
? dxe5 | Prends. | Le pion d4 capture. | Bien.
> d4 | Son pion avancé gêne tout le monde.
* r:d4
? Nf3 | Développe et attaque d4. | Le cavalier roi. | Voilà la bonne méthode.
! e3 | Piège de Lasker ! ...Fb4+ Fd2 dxe3, et si Fxb4 exf2+ Re2 fxg1=C+ : une promotion en cavalier !
> Nc6 | Il défend.
? g3/a3/Nbd2 | Prépare ton fou. | Un petit pion à l'aile roi. | Fg2, roque : son pion d4 finira par tomber.
> Be6 Nbd2 | Ton pion c4 est gardé. Tu as un pion de plus et une position saine.
> Qd7 | Il prépare le grand roque.
? Bg2 | Installe ton fou. | Sur la longue diagonale. | Il regardera tout droit vers b7, là où son roi veut aller.
> O-O-O | Comme prévu. Rois opposés.
? O-O/a3/Qa4 | Le tien à droite, vite. | Le petit roque. | Ensuite a3 et b4 : tes pions courent vers un roi qui n'a plus de couvert.
@ d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Bg4 | Un sur trois sort plutôt son fou en g4.
? Bg2/Nbd2/h3/a3 | Développe comme si de rien n'était. | Le fou en g2. | Le cavalier f3 est défendu, et le pion e2 couvre ta dame : ce fou n'attaque pas grand-chose.
> Qd7 | Il veut échanger ton fou en h3.
? O-O/h3/Nbd2 | Roque ou chasse. | Petit roque, ou h3. | Plan inchangé : a3, b4, Da4. Le pion de plus, lui, reste.

# qg-exchange-2 | Contre le refusé : le grand centre | Cge2, f3 et e4 au lieu de l'attaque de minorité.
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 | Même structure. Il existe un deuxième plan, plus musclé.
? Nge2 | Libère le pion f. | Le cavalier passe devant le roi. | En f3, il bloquerait le pion f. En e2, il laisse f3 et e4 arriver.
> Re8 | Il surveille e4.
? O-O/Qc2 | Mets ton roi à l'abri. | Le petit roque. | Rien ne presse, il ne peut pas empêcher ton plan longtemps.
> c6 | Il consolide.
? Qc2/f3/h3 | Appuie sur e4 et h7. | La dame, une case. | Fou et dame sur la même diagonale : h7 devra être gardé en permanence.
> Nf8 | Voilà le garde.
? f3 | Prépare la poussée. | Un petit pion. | e4 arrive, soutenu deux fois. S'il prend, tu as deux pions centraux côte à côte.
> Be6 | Il se développe.
? Rad1/Kh1/h3/Rae1 | Une tour derrière les pions du centre. | La tour a1. | On ne pousse e4 qu'une fois tout prêt : sinon d4 devient faible.
q Quand choisir ce plan plutôt que b4-b5 ? | Cavalier en e2 : le centre. Cavalier en f3 : l'aile dame. C'est lui qui te dit où jouer.
+ Quand ton cavalier est en e2 et que f3-e4 est possible
- Quand tu as joué Cf3 | Alors le pion f est bloqué : c'est la minorité.
- Quand il reste peu de pièces | Un grand centre a besoin de soutien.

# qg-autrement | S'il joue autre chose : 2...Cf6 et 2...Cc6 | Deux coups de développement qui lâchent le centre.
@ d4 d5 c4 Nf6 | Un joueur sur huit développe et laisse d5 sans pion.
? cxd5 | Profites-en. | Prends en d5. | Aucun pion ne peut reprendre. C'est tout le problème de ce coup.
> Nxd5 | Le cavalier au milieu, mais tout seul.
? Nf3/e4 | Prépare e4. | Le cavalier roi. | e4 tout de suite est bien aussi. Cf3 d'abord évite la réplique ...e5.
> e6 | Il se développe.
? e4 | Maintenant. | Le pion e avance de deux cases. | Un temps gagné et un centre parfait : deux pions côte à côte.
> Nf6 | Il recule.
? Nc3/Bd3 | Protège et développe. | Le cavalier dame. | Suite : Fd3, O-O, puis e5 ou d5. Tu joues avec un cru que lui n'a pas.
@ d4 d5 c4 Nf6 cxd5 Qxd5 | Un sur cinq reprend avec la dame.
? Nc3 | Refrain connu. | Le cavalier attaque la dame. | Comme dans la scandinave : un temps gratuit.
> Qa5 | Elle s'écarte.
? Bd2/Nf3 | Menace des découvertes. | Le fou derrière le cavalier. | Quand le cavalier c3 bougera, la dame a5 sera attaquée. Puis e4.
@ d4 d5 c4 Nc6 | La défense Tchigorine : des pièces avant les pions.
? Nc3/Nf3/e3 | Augmente la pression. | Un cavalier. | Il n'a plus de ...c6 pour tenir d5.
> dxc4 | Il lâche le centre pour du jeu de pièces.
? Nf3/d5 | Développe : c4 ne s'envole pas. | Le cavalier roi. | d5 tout de suite est bien aussi. Tu menaces e4 et Fxc4.
> Bg4 | Il attaque le cavalier qui défend d4.
? d5 | Chasse le cavalier. | Le pion d avance. | Il n'a pas de bonne case. Et regarde ce fou en g4, il n'est plus gardé.
> Nb8 | Retour à la maison.
? Ne5 | Attaque ce fou. | Le cavalier f3 avance : il n'est pas cloué. | Le pion e2 protège ta dame, donc le cavalier est libre. Le fou g4 doit fuir, et tu gagnes encore un temps.
q Que retenir contre ces développements rapides ? | Un pion central échangé contre rien, c'est ta victoire. Occupe le centre et ses pièces reculeront.
+ Prendre le centre : ses pièces y perdront des temps
- Garder le pion c4 à tout prix | Il revient presque toujours tout seul.
- Copier son développement | Tu as mieux : deux pions au centre.

# qg-autrement-2 | S'il joue autre chose : 2...c5 et 2...Ff5 | La symétrie et le fou trop pressé.
@ d4 d5 c4 c5 | Il copie. Mais tu as le trait.
? cxd5/Nf3 | Ouvre pendant que tu es en avance. | Prends en d5. | La symétrie profite à celui qui joue le premier.
> Qxd5 | Il reprend de la dame.
? Nf3 | Ne prends pas en c5 : développe. | Le cavalier garde d4. | Ton autre cavalier va attaquer la dame. Chaque chose en son temps.
> cxd4 | Il échange encore.
? Nc3 | Le voilà. | Le cavalier dame attaque. | Tu reprendras d4 après. La dame doit partir d'abord.
> Qa5 | Elle s'installe sur le côté.
? Nxd4 | Récupère ton pion. | Le cavalier au centre. | Compte : deux cavaliers dehors contre une dame. Suite : e4 ou g3, Fg2, et vite les tours.
@ d4 d5 c4 Bf5 | La défense Baltique. Le fou sort, mais d5 n'est pas tenu.
? cxd5/Qb3 | Demande la preuve. | Prends en d5. | S'il reprend de la dame, Cc3 gagne un temps, puis e4 en gagne un autre !
> Qxd5 | La reprise la plus jouée.
? Nc3 | Un temps. | Le cavalier dame. | Regarde la suite : e4 attaquera le fou.
> Qd8 | Elle rentre.
? e4 | Deux temps. | Le pion e avance de deux cases. | Le fou doit repartir. Tu as tout le centre.
* happy r:f5
> Bg6 | Il reste sur la diagonale.
? Nf3/Qb3/h4 | Développe avec une idée. | Un cavalier, ou la dame vers b7. | Db3 vise b7, h4 vise le fou. Il n'a rien de sorti pour répondre.
@ d4 d5 c4 Bf5 cxd5 Bxb1 | La bonne méthode : il se débarrasse de son fou d'abord.
? Rxb1/Qa4+ | Reprends. | La tour a1. | Tu as la paire de fous. Contre un cavalier, sur la durée, c'est un bel avantage.
> Qxd5 | Il attaque a2.
? e3/Nf3 | Laisse a2 si nécessaire. | Un petit pion. | S'il prend a2, sa dame s'égare pendant que tu sors tout. Sinon Cf3, Fd3, O-O.

# qg-autrement-3 | Refusé : s'il joue autre chose au 3e coup | ...Fb4, ...c6, ...dxc4 et la demi-Tarrasch.
@ d4 d5 c4 e6 Nc3 Bb4 | Il cloue sans avoir sorti son cavalier.
? Qb3/e3/Nf3/cxd5/a3/Bd2 | Ne t'affole pas : fais-le parler. | La dame attaque le fou, ou un pion développe. | Toutes les façons raisonnables sont bonnes. L'important : il a donné la case g5 à ton fou.
> Bxc3+ | Un sur deux échange.
? bxc3/Qxc3 | Vers le centre. | Le pion b reprend. | Un pion c de plus soutient d4, et tu as la paire de fous. Fa3 sera gênant.
@ d4 d5 c4 e6 Nc3 c6 | Le Triangle : trois pions en escalier.
? e4/e3/Nf3 | Le choix du caractère : actif ou calme. | Le pion e, une ou deux cases. | e4 ouvre tout de suite. e3 et Cf3 ramènent à la Semi-Slave.
> dxe4 | Il échange.
? Nxe4 | Reprends. | Le cavalier au centre. | Tu as plus de place. d6 est une case faible chez lui.
> Nf6 | Il conteste.
? Nxf6+/Nc3 | Échange, puis développe. | Le cavalier prend avec échec. | Il reprend de la dame. Cf3, Fd3, O-O : son fou c8 cherche encore la sortie.
@ d4 d5 c4 e6 Nc3 dxc4 | L'accepté, avec un temps de retard.
? e4/e3 | Tout le centre ! | Le pion e avance de deux cases. | Il a déjà joué ...e6 : son fou c8 ne gêne pas ton pion e4.
> Bb4 | Il attaque e4 par le clouage.
? Bxc4/Nf3 | Reprends d'abord. | Le fou f1. | Puis Cge2 pour éviter les pions doublés. Tu as le centre idéal.
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 | Un sur trois reprend du cavalier : c'est la demi-Tarrasch.
? e4 | Prends la place libre. | Le pion e avance de deux cases. | Le cavalier doit échanger ou fuir.
> Nxc3 bxc3 c5 | Il attaque ce grand centre.
? Nf3/a3 | Soutiens d4. | Le cavalier roi. | Garde la case c4 pour ton fou.
> cxd4 cxd4 Bb4+ | Un échec qu'il faut connaître.
? Bd2 | Échange les fous. | Le fou c1 s'interpose. | Il soulage sa position, mais ton centre reste.
> Bxd2+ Qxd2 O-O | Position célèbre : centre contre pions de l'aile dame.
? Bc4/Rc1/Bd3 | Vise e6. | Le fou f1. | O-O, Tad1, Tfe1, et la rupture d5 : c'est elle qui fait gagner ces positions.
q Dans cette structure e4-d4 contre e6, quel est ton coup de force ? | d5 ouvre le jeu sur son roi quand tes tours sont en d1 et e1. Sans elle, il avance ses pions a et b.
+ La poussée d5, tours derrière
- L'échange des dames | La finale plaît surtout à ses deux pions de l'aile dame.
- Le grand roque | Trop tard, et trop ouvert.

# qg-autrement-4 | Accepté : s'il joue autre chose | 3...e5, 3...Fe6, 3...Ff5 et les clouages.
@ d4 d5 c4 dxc4 e3 e5 | Il rend le pion pour frapper le centre. Bonne idée.
? Bxc4 | Ne prends pas en e5 : les dames partiraient. | Le fou se sert. | Ton fou vise f7. C'est lui qui compte.
> exd4 | Il échange.
? exd4 | Ouvre pour ton fou c1. | Le pion e reprend. | Un pion isolé, mais quatre pièces prêtes à sortir. Active-toi.
> Nf6 | Il se développe.
? Nf3/Qb3/Nc3 | Développe avec une menace. | Un cavalier, ou la dame vers f7. | Db3 attaque f7 et force ...De7+. Cf3 et O-O est plus simple.
> Be7 O-O O-O | Position de pion isolé, sans aucun souci pour toi.
? Nc3/h3/Re1 | Continue. | Le cavalier dame vise d5. | h3 contre ...Fg4, Te1, Db3 ou Dd3. Le plan : pousser d5 ou attaquer f7.
@ d4 d5 c4 dxc4 e3 Be6 | Il défend c4 avec son fou, et bloque son pion e.
? e4/Nc3/Nf3 | Prends le centre. | Le pion e encore. | La menace d5 est réelle : le fou e6 est mal assis.
> Nf6 | Il attaque e4.
? Nc3 | Soutiens. | Le cavalier dame. | Tu reprendras c4 quand tu voudras. Lui ne peut plus développer son fou f8.
@ d4 d5 c4 dxc4 e3 Bf5 | Il développe le fou et rend le pion.
? Bxc4/Nf3/Nc3 | Reprends. | Le fou f1. | Comme toujours, le fou parti laisse b7 et f7 à ta dame.
> Nf6 | Et maintenant ?
? Qb3/Nc3/Nf3 | Deux cibles d'un coup. | La dame sort. | f7 et b7. Il doit jouer ...e6 et abandonner b7, ou se tordre.
@ d4 d5 c4 dxc4 e3 Nf6 Bxc4 Bg4 | Il attaque ta dame.
? Qb3/Ne2 | Fuis en attaquant. | La même case que d'habitude. | f7 est menacé avec échec, et b7 aussi.
> e6 | Il couvre f7.
? Qxb7 | Sers-toi. | La dame prend b7. | Ce pion n'est pas empoisonné : aucune pièce noire ne peut enfermer ta dame. Vérifie toujours, puis mange.
q Le fou c8 sort tôt. Quel réflexe ? | b7 n'a plus d'autre défenseur que lui. Et avec le fou en c4, f7 s'ajoute à la fête.
+ Db3, qui vise b7 et souvent f7
- Da4+ à chaque fois | L'échec développe surtout son cavalier.
- h3 et g4 | Parfois, mais le vrai problème est à l'aile dame.

# qg-autrement-5 | Slave : s'il joue autre chose | ...Ff5 et ...Fg4 trop tôt, ...g6, et ...dxc4 gourmand.
@ d4 d5 c4 c6 Nf3 Bf5 | Le fou sort tout de suite. Trop tôt.
? cxd5 | Échange d'abord. | Prends en d5. | Il doit reprendre du pion c. Et b7 perd son petit toit.
> cxd5 | Maintenant regarde b7.
? Qb3 | Tu connais le chemin. | La dame. | b7 et d5 dans le même regard. Il n'a pas de bonne défense.
> Qc7 | Il garde b7.
? Nc3 | Ajoute d5 au menu. | Le cavalier dame. | Deux cibles, un seul défenseur : un pion va tomber.
@ d4 d5 c4 c6 Nf3 Bg4 | L'autre sortie du fou.
? Ne5 | Attaque-le. | Le cavalier avance. | Il ne peut pas rester, et chaque retraite coûte quelque chose.
> Bh5 | Il s'éloigne. Un coup naturel, et mauvais.
? cxd5/Qb3 | Ouvre avant qu'il ne se réorganise. | Prends en d5, ou vise b7. | Si le pion c reprend, Db3 frappe b7 et Da4+ est dans l'air. Il est loin, ce fou.
@ d4 d5 c4 c6 Nf3 Nf6 Nc3 g6 | La Slave avec fianchetto (dite Schlechter).
? cxd5/e3/Bf4 | Une solution simple : l'échange. | Prends en d5. | Son fou g7 fera face à d4, bien soutenu : il s'ennuiera.
> cxd5 | Structure symétrique.
? Bf4 | Sors ton fou avant de jouer e3. | Le fou c1. | Il vise c7 et b8. Suite : e3, Tc1, Db3, Fd3.
> Bg7 | Il finit son dispositif.
? e3/h3/Rc1 | Ferme derrière lui. | Un petit pion. | Dans une position symétrique, la première tour en c1 a le dernier mot.
@ d4 d5 c4 c6 Nf3 dxc4 | Il prend et veut garder le pion par ...b5.
? e3/Nc3/e4 | Vise c4. | Un petit pion. | Cette fois il a déjà ...c6 : ce sera plus long, mais aussi sûr.
> b5 | Il s'accroche.
? a4 | Le même coup de pioche. | Le pion a avance de deux cases. | On attaque la base de la chaîne.
> e6 | Il soutient.
? axb5/b3 | Ouvre la colonne a. | Prends d'abord. | L'ordre est important : l'échange, puis b3.
> cxb5 | Et maintenant ?
? b3 | L'autre bout de la chaîne. | Un petit pion. | S'il prend, Fxb5+ regagne le pion avec échec. S'il défend, bxc4 et tu as le centre.

# qg-pieges | Pièges à poser et à éviter | Le clouage qui n'en est pas un, et l'échec en b4.
@ d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 | Le pion d5 a l'air gratuit : le cavalier f6 est cloué sur la dame, non ?
? e3/Nf3/Qc2 | Non, résiste ! | Un petit pion, tranquillement. | Tu gardes ta pression sans te brûler.
! Nxd5 | Le piège de l'Éléphant ! ...Cxd5 quand même, Fxd8 Fb4+ : tu dois rendre la dame et il a une pièce de plus.
* worried r:d5
q Pourquoi Cxd5 échoue-t-il ? | Après ...Cxd5 et Fxd8, l'échec ...Fb4+ ne laisse que Dd2. Il reprend la dame, puis le fou en d8.
+ ...Fb4+ force Dd2 : il regagne la dame avec une pièce de plus
- ...Dxd5 est possible | C'est bien le cavalier qui reprend.
- Le pion d5 est défendu par la dame seule | Justement, c'est le cavalier « cloué » qui le défend vraiment.
@ d4 d5 c4 dxc4 e3 b5 a4 a6 | Il croit défendre b5.
? axb5 | Prends. | Le pion a. | S'il reprend du pion a, sa tour a8 n'est plus défendue par personne.
> axb5 | Il reprend.
? Rxa8 | Sers-toi. | La tour prend. | Le pion a6 était cloué devant la tour. Une tour entière.
* happy r:a8
@ d4 d5 c4 dxc4 e3 b5 a4 Bd7 | Un sur cinq défend ainsi.
? axb5 | Prends encore. | Le pion a. | Le fou va reprendre, et devenir une cible.
> Bxb5 | Il a rétabli l'égalité... en apparence.
? Nc3 | Attaque le fou. | Le cavalier dame. | S'il recule, Fxc4 et tu es largement mieux. S'il défend par ...c6, b3 ouvre tout.
> c6 | Il tient bon.
? b3 | Casse la pointe. | Un petit pion. | Sur ...cxb3, joue Cxb5 cxb5, Fxb5+ puis Dxb3 : un pion de plus et son roi reste au milieu.
`,
);

const catalan = opening(
  {
    id: "catalan",
    title: "La Catalane",
    description: "d4, c4 et Fg2. Une pression invisible sur la grande diagonale : ouverte, fermée, et contre ...Fb4+.",
    level: "advanced",
    side: "white",
    group: "white-d4",
    moves: "d4 Nf6 c4 e6 g3 d5 Bg2",
  },
  `
# catalan-idea | Le fou de la grande diagonale | Une pression discrète et durable.
@ d4 Nf6 c4 e6 | Le vin préféré des grands maîtres patients.
? g3/Nf3/Nc3 | Prépare ton fou. | Un petit pion devant g2. | La Catalane.
> d5 | Il prend le centre.
? Bg2/Nf3 | Installe-le. | Le fou f1. | Il regarde d5, b7 et a8. Longtemps.
* g:g2b7
> Be7 | Il se développe.
? Nf3 | Développe. | Le cavalier roi. | Le roque suit.
> O-O | Il roque.
? O-O | Toi aussi. | Petit roque. | La position de base.
q Pourquoi le fou g2 est-il si fort ? | Quand la diagonale s'ouvre, b7 et a8 sont attaqués. Le fou c8 a du mal à sortir sans lâcher b7.
+ Il presse l'aile dame à distance
- Il menace mat en h7
- Il protège e4 seulement
> dxc4 | Il prend : la grande question de la Catalane. Faut-il courir après ce pion ?
? Qc2/Ne5/Na3 | Pas de panique, prépare la reprise. | La dame sur la colonne c. | Il ne peut pas garder c4 sans jouer ...b5, et ...b5 ouvre la porte à ton fou g2.
q Que gagnes-tu si tu mets trois coups à reprendre c4 ? | Pendant ce temps, son fou c8 reste coincé : chaque fois qu'il veut bouger, b7 tombe. La pression vaut plus que le pion.
+ Son aile dame reste sous pression : il doit encore sortir le fou c8
- Rien, il faut reprendre tout de suite | Vouloir reprendre trop vite, c'est retirer la dame du jeu.
- Une attaque de mat sur h7 | Le fou g2 ne regarde pas de ce côté.

# catalan-open | La Catalane ouverte | ...dxc4 : récupérer le pion avec la dame.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 | Il prend et ouvre ta diagonale.
? Qc2/Ne5 | Vise c4. | La dame sur la colonne c. | Pas d'urgence : il ne pourra pas tenir ce pion sans s'affaiblir.
> a6 | Il prépare ...b5.
? Qxc4/a4 | Reprends, ou freine. | La dame prend. | a4 empêche ...b5 pour de bon. Dxc4 est la grande ligne.
> b5 | Il gagne un temps.
? Qc2 | Recule. | D'où elle vient. | Elle garde la colonne c et la case e4.
> Bb7 | Il oppose son fou au tien.
? Bd2/Bf4/Bg5 | Prépare Fa5 ou Tc1. | Le fou c1, d'une seule case. | Fd2, puis Fa5 : le pion c7 est en retard, il sera ta cible.
> Nbd7 | Il prépare ...c5 pour se libérer. C'est tout son problème.
? Ba5 | Bloque la libération. | Le fou d2 va loin. | Il vise c7. Tant que ...c5 ne vient pas, son pion c7 est ta cible sur la colonne.
> Rc8 | Il soutient ...c5.
? Nbd2/Rc1 | Développe avec le même but. | L'autre cavalier. | Plan : Cb3 pour garder c5, Tc1 pour peser sur c7. Une partie lente où lui seul peut se tromper.
q Quelle est la lutte dans cette position ? | S'il joue ...c5, il est à égalité. Sinon, c7 reste faible toute la partie. Tout tourne autour de ce coup.
+ Il veut jouer ...c5, tu veux l'en empêcher
- Tu veux mater sur la colonne h | Pas d'attaque ici : c'est une pression, pas un assaut.
- Il veut échanger les dames à tout prix | Cela ne résoudrait pas son pion c7.

# catalan-closed | La Catalane fermée | ...c6 et ...Cbd7 : préparer e4.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 | Il construit un mur.
? Qc2/b3/Nbd2/Nc3 | Protège c4 et prépare e4. | La dame. | Le mur a une porte : e4.
> Nbd7 | Il développe.
? Nbd2/b3/Bf4/Rd1 | Soutiens e4. | L'autre cavalier. | Tout est prêt.
> b6 | Il veut sortir son fou.
? e4 | Ouvre le jeu. | Le pion e avance de deux cases. | La diagonale va s'ouvrir au moment où son aile dame est affaiblie.
> dxe4 Nxe4 | Tes pièces respirent, son fou c8 cherche encore sa place.
> Bb7 | Son fou regarde enfin quelque chose, mais son propre pion c6 lui bouche la vue.
? Nxf6+/Rd1/Nc3/Bf4 | Garde l'espace. | Une tour en face de sa dame. | Td1, Ff4, puis c5 ou d5 selon son erreur. Lui ne rêve que de ...c5.
q Pourquoi préparer e4 avec autant de soin ? | e4 ouvre le centre. Si tes pièces sont derrière, la diagonale de g2 s'ouvre au bon moment.
+ Parce que e4 ouvre la diagonale quand tes pièces sont prêtes
- Parce que e4 perd toujours un pion | Avec Dc2 et Cbd2, il est soutenu trois fois.
- Pour donner mat plus vite | La Catalane ne se presse pas.

# catalan-bb4 | Contre l'échec en b4 | 4...Fb4+ 5.Fd2.
@ d4 Nf6 c4 e6 g3 Bb4+ | Un échec pour déranger ton développement.
? Bd2/Nd2 | Pare. | Le fou s'interpose. | Il doit décider : échanger, ou reculer.
> Be7 | Il recule : ton fou d2 est un peu mal placé, c'était son but.
? Bg2/Nf3 | Continue. | Ton fou prévu. | Ton plan ne change pas.
> d5 Nf3 O-O O-O | On retrouve la Catalane.
> c6 | Le mur.
? Qc2/Bf4/Qb3/b3 | Reviens au plan. | Protège c4, ou replace ton fou. | Ff4 retrouve une bonne diagonale. e4 suivra.
@ d4 Nf6 c4 e6 g3 Bb4+ Bd2 Bxd2+ | L'autre choix : il échange les fous.
? Qxd2 | Reprends avec la dame. | Elle sort déjà. | Ton cavalier b1 garde sa belle case c3. Cxd2 est possible, mais moins actif.
> O-O Bg2 d5 | Il ferme.
? Nf3/Qc2 | Développe. | Le cavalier roi. | Il a échangé son meilleur défenseur des cases noires : c5, d6 et e5 sont plus faciles pour toi.
> c6 O-O Nbd7 | Un mur, sans le fou f8 pour l'aérer.
? Qc2/b3/Rc1/Rd1/Nc3 | Protège c4 et prépare e4. | La dame en c2, ou un petit pion en b3. | Le même plan que dans la Catalane fermée, avec moins de pièces pour le gêner.

# catalan-b5 | S'il s'accroche à c4 par ...b5 | a4 et Ce5 : la diagonale explose.
@ d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 | Il prend très tôt.
? Nf3/Qa4+ | Développe, ou reprends avec échec. | Le cavalier roi. | Da4+ puis Dxc4 regagne le pion tout de suite. Cf3 garde plus de venin.
> b5 | Il veut garder son butin.
? a4/Ne5 | Attaque la chaîne à la base. | Le pion a avance de deux cases. | Le même coup que dans le gambit dame. Et ici, ton fou g2 regarde a8 en plus.
> c6 | Il soutient b5.
? axb5/Ne5/O-O | Ouvre la colonne, puis la diagonale. | Prends en b5. | Quand le pion c quitte c6, plus rien ne sépare ton fou de sa tour.
> cxb5 | Il reprend. Vois-tu ta diagonale ?
? Ne5 | Dégage le fou ! | Le cavalier saute. | a8 est attaquée par la découverte. Il doit bloquer en d5 et ne pourra pas roquer tranquille.
* g:g2a8
> Nd5 | La seule bonne parade.
? O-O/Nc3 | Ne te presse pas. | Le petit roque. | Puis e4 chasse le bloqueur. Ton pion de moins ne se voit pas : c'est lui qui souffre.
q Pourquoi a4 avant tout le reste ? | Chaque pion noir de l'aile dame se tient par la base. En touchant b5, tu forces c6 à bouger, et la diagonale s'ouvre.
+ Parce que cela force le pion c6 à s'expliquer, et ouvre ton fou
- Pour préparer le grand roque | Surtout pas, tu ouvres cette aile.
- Pour créer un pion passé en a4 | Ce n'est pas l'idée : il va s'échanger.

# catalan-autrement | S'il joue autre chose après 3.g3 | 3...c5, 3...b6 et 4...b6.
@ d4 Nf6 c4 e6 g3 c5 | Un joueur sur quatre attaque d4 tout de suite.
? d5/Nf3 | Prends l'espace. | Le pion d avance. | Tu passes dans une Benoni avec fianchetto : ton fou g2 soutiendra d5.
> exd5 | Il échange.
? cxd5 | Reprends. | Du pion c. | Un pion d5 qui gêne tout son développement, une majorité au centre pour toi.
> d6 Nc3 g6 | La structure Benoni.
? Bg2/Nf3/e4 | Continue comme prévu. | Le fou g2. | Cf3, O-O, puis a4 pour freiner ...b5 et Cd2-c4 pour viser d6.
> Bg7 Nf3 O-O O-O | Position type.
q Quels sont les deux plans de cette Benoni ? | Lui a la majorité à l'aile dame et veut ...b5. Toi, tu as celle du centre : e4-e5, avec un cavalier en c4.
+ a4 contre ...b5, et Cd2-c4 avec e4-e5
- Échanger d5 contre d6 | On n'échange pas ces pions-là, ils se bloquent.
- Pousser h4-h5 immédiatement | Ton fou en g2 et ton roque te demandent autre chose.
@ d4 Nf6 c4 e6 g3 b6 | Il veut opposer son fou au tien.
? Bg2 | Installe le tien d'abord. | Le fou en g2. | Celui qui arrive le premier sur la diagonale commande.
> Bb7 | Face-à-face ? Regarde qui défend ce fou. Personne !
? Bxb7 | Sers-toi. | Le fou g2 traverse la diagonale. | Une pièce entière, et la tour a8 est attaquée ensuite. Il fallait jouer ...d5 d'abord.
@ d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O | Avec un cavalier déjà en f3, l'ordre est correct : c'est l'Ouest-Indienne.
? Nc3/Re1 | Contrôle e4 et d5. | Le cavalier dame. | Sur ...Ce4, réponds Dc2 ou Fd2. Ton rêve est e4 : tout le jeu tourne autour de cette case.
> d5 | Il prend sa part du centre.
? cxd5/Ne5 | Échange pour bloquer sa diagonale. | Prends en d5. | Un pion noir en d5 rend son fou b7 aveugle. Le tien garde une cible.
@ d4 Nf6 c4 e6 g3 d5 Bg2 b6 | Le mauvais ordre : la diagonale est déjà à toi.
? cxd5 | Profite de l'instant. | Prends en d5. | S'il reprend du cavalier, e4 gagne un temps. S'il reprend du pion, son fou est enfermé.
> Nxd5 | Il évite de se boucher.
? e4 | Prends tout. | Le pion e avance de deux cases. | Deux pions au centre, une diagonale. Ce ...b6 lui a coûté cher.

# catalan-autrement-2 | S'il joue autre chose après 4.Fg2 | ...c5, ...Fd6, ...Cc6 et ...Cbd7 passif.
@ d4 Nf6 c4 e6 g3 d5 Bg2 c5 | Le coup le plus énergique.
? Nf3/cxd5 | Développe, garde la tension. | Le cavalier roi. | Ne te précipite pas : c'est lui qui pourrait se retrouver avec un pion isolé.
> Nc6 | Il développe aussi.
? O-O | Roque d'abord. | Le petit roque. | Ensuite cxd5 : s'il reprend du pion, il a un pion isolé juste en face de ton fou.
> Be7 | Il va roquer.
? cxd5/dxc5 | Crée la cible. | Prends en d5. | Tu retrouves la défense Tarrasch, avec le bon dispositif : fou en g2 et pion isolé en d5.
> exd5 | Le pion est isolé, ou va l'être.
? Nc3/dxc5 | Attaque-le. | Le cavalier dame. | Fg5, dxc5, puis un cavalier en d4 devant lui : bloquer, assiéger.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Bd6 | Un fou un peu trop ambitieux.
? Nf3/Nc3 | Développe. | Le cavalier roi. | Rien ne le punit tout de suite. Mais en d6 il peut subir e4-e5 ou c4-c5.
> O-O O-O c6 | Son mur, avec un fou devant.
? Nc3/Qc2/Nbd2/b3/Re1 | Prépare e4. | Un cavalier ou la dame. | e4 puis e5 fera une fourchette de pions sur f6 et d6. Garde cette carte.
> Nbd7 | Tout est prêt des deux côtés.
? Nd2/Qd3/Re1/Qc2/b3 | Soutiens la poussée. | Le cavalier f3 libère la diagonale et vise e4. | Quand e4 arrive, il doit choisir entre s'étouffer et ouvrir le jeu pour ton fou.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Nc6 | Le cavalier devant le pion c.
? Nf3 | Développe et surveille e5. | Le cavalier roi. | S'il prend en c4, Da4 regagne le pion : le cavalier c6 se retrouve cloué.
> dxc4 | Il prend.
? Qa4/O-O/Nc3 | Cloue et récupère. | La dame à l'aile dame. | Le cavalier ne bouge plus, c4 reviendra. Et il ne peut plus soutenir par ...c6.
q Pourquoi le cavalier en c6 est-il un problème dans la Catalane ? | Le pion c7 est l'âme de la défense noire : ...c6 pour tenir ou ...c5 pour se libérer. Bouché, il ne fait rien.
+ Il bloque le pion c7, qui doit jouer ...c5 ou ...c6
- Il attaque ton pion d4 trop fort | Cf3 le garde très bien.
- Il laisse b7 sans défense | b7 est défendu par le fou c8.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 | Le développement passif.
? Qc2/Nc3/b3 | Reviens à ton plan. | La dame protège c4. | Td1, Cbd2, e4 : le menu habituel.
> dxc4 | Il prend un peu tard.
? Qxc4 | Reprends sans perdre de temps. | La dame. | Son fou c8 est derrière un cavalier et un pion. Tu as l'espace et la diagonale.

# catalan-autrement-3 | S'il ne joue pas 2...e6 | ...g6 : le fianchetto. ...c5, ...e5, ...d5 et ...d6.
@ d4 Nf6 c4 g6 | Presque un joueur sur trois. La Catalane pure n'existe plus, mais ton fou garde son métier.
? g3/Nc3/Nf3 | Même dispositif. | Un petit pion devant g2. | Contre une est-indienne, le fianchetto est la réponse la plus solide.
> Bg7 | Il s'installe.
? Bg2/Nf3 | Face à face. | Le fou en g2. | Ton roi aura le meilleur gardien possible. Son attaque habituelle sur ton roque perd son mordant.
> O-O Nf3 d6 | L'est-indienne.
? O-O/Nc3 | Roque. | Le petit roque. | Ensuite Cc3, et tu réponds à ...e5 par e4.
> Nbd7 | Il prépare ...e5.
? Nc3/Qc2 | Développe. | Le cavalier dame. | c4, d4, Cc3 : tu contrôles d5 et e4.
> e5 | Sa frappe.
? e4/h3/b3/Qc2 | Prends l'espace. | Le pion e avance de deux cases. | Il devra choisir : ouvrir par ...exd4, et ton fou g2 respire, ou attendre.
> exd4 Nxd4 | Le centre s'ouvre un peu.
q Où joues-tu dans cette structure ? | d6 est sa faiblesse durable. Te1, h3, Fe3 ou b3-Fb2, puis pression sur la colonne d.
+ Au centre, contre d6, avec les tours en e1 et d1
- Sur la colonne h | Ton roi habite à côté.
- Avec a4-a5 seulement | Utile parfois, mais d6 est la vraie cible.
@ d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 | La Grünfeld contre ton fianchetto.
? cxd5 | Échange. | Prends en d5. | Son cavalier au centre sera chassé ou regardé de travers par ton fou.
> Nxd5 | Il reprend.
? Nf3/Nc3 | Développe. | Un cavalier. | e4 tout de suite est tentant, mais garde d'abord d4.
> O-O O-O Nb6 | Il vise d4 et c4.
? Nc3 | Laisse-le venir. | Le cavalier dame. | Sur ...Cc6, d5 gagne un temps. Tu as plus d'espace et ton fou regarde b7.
@ d4 Nf6 c4 c5 | La Benoni, ou le gambit Benko.
? d5/Nf3 | Ferme et prends l'espace. | Le pion d avance. | C'est la réponse de principe. e4 suivra.
> b5 | Le Benko : un pion pour deux colonnes. Un sur deux le joue ici !
? cxb5/Nf3 | Tu peux prendre. | Le pion c. | On le rend parfois plus tard : ce qu'il veut, c'est la pression sur les colonnes a et b.
> a6 | Il insiste.
? bxa6/e3 | Accepte, ou soutiens b5. | Prends encore, ou un petit pion. | Avec bxa6, développe ensuite vite : Cc3, Cf3, g3, Fg2. Ton roi doit être tranquille.
@ d4 Nf6 c4 e5 | Le gambit de Budapest : un pion offert au troisième coup.
? dxe5 | Prends. | Le pion d. | Il va courir après son pion. Laisse-le courir et développe-toi.
> Ng4 | Il l'attaque.
? Nf3/e4/Bf4/a3 | Soutiens et développe. | Le cavalier roi. | Ne t'accroche pas : rends le pion et garde l'espace. e4 est une autre bonne recette.
> Bc5 | Il vise f2.
? e3 | Ferme sa diagonale. | Un petit pion. | Son fou mord sur du bois. Fe2, O-O, puis b3 ou a3 et b4 le chassent.

# catalan-pieges | Pièges à poser et à éviter | La diagonale qui s'ouvre d'un coup, et l'échec en b4.
@ d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 b5 a4 Bb7 | Il croit avoir bouché ta diagonale avec un fou.
? axb5 | Prends quand même. | Le pion a. | S'il reprend par ...Fxf3, tu reprends et ta tour, ton fou visent a7 et a8.
> a6 | Il cherche à regagner le pion.
? bxa6/Nc3 | Prends encore, ou développe. | Le pion b. | S'il reprend du cavalier, son aile dame est ouverte et tes pièces sont mieux placées.
@ d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 b5 | Il défend c4, cette fois avec tes pièces déjà en place.
? a4 | Toujours la base. | Le pion a. | Regarde ce qui se passe s'il défend naturellement.
> c6 | Le coup « solide »...
? axb5 | Et la diagonale s'ouvre. | Prends en b5. | S'il reprend, un simple coup de cavalier attaque deux choses : la tour a8, et le mat en h7 !
> cxb5 | Il reprend.
? Ng5 | La fourchette invisible. | Le cavalier f3 saute à droite. | Ta dame menace h7 et ton fou menace a8. Il ne peut pas parer les deux.
* happy r:h7 r:a8
@ d4 Nf6 c4 e6 g3 Bb4+ | Et de ton côté, que faut-il éviter ?
? Bd2/Nd2 | Bouche avec une pièce qui ne crée pas de faiblesse. | Le fou. | Il devra dépenser un coup pour ranger ou échanger le sien.
! Nc3 | Jouable, mais ce n'est plus une Catalane : ...Fxc3+ doublera tes pions. Fd2 garde tout propre.
q Quel motif revient dans tous ces pièges ? | Le fou g2 regarde a8 à travers toute la partie. Chaque fois que b5 ou c6 bougent, demande-toi si le cavalier f3 peut partir avec un gain de temps.
+ Le cavalier f3 s'écarte avec une menace et le fou g2 attaque a8
- La dame sacrifiée en h7 | Elle menace h7, mais personne ne se sacrifie.
- Le pion passé en a | Pas dans ces lignes.
`,
);

const english = opening(
  {
    id: "english",
    title: "L'anglaise",
    description: "1.c4. Une sicilienne avec un coup de plus : dragon inversé, symétrique, et le mur de Botvinnik.",
    level: "advanced",
    side: "white",
    group: "white-d4",
    moves: "c4 e5 Nc3 Nf6 g3",
  },
  `
# english-idea | L'idée de l'anglaise | Contrôler d5 depuis l'aile.
? c4 | Commence par l'aile dame. | Le pion c avance de deux cases. | L'anglaise : on vise d5 sans montrer ses cartes.
> e5 | Il prend le centre : c'est une sicilienne avec les couleurs inversées.
? Nc3/g3 | Contrôle d5. | Le cavalier dame. | Deux pièces regardent d5.
> Nf6 | Lui aussi veut ...d5.
? Nf3/g3 | Attaque e5, ou prépare ton fou. | L'autre cavalier. | Développement naturel.
> Nc6 | Il défend.
? g3/e3/d4 | Prépare Fg2. | Un petit pion à l'aile roi. | Encore un fou sur la grande diagonale. Il visera d5, lui aussi.
* g:g2d5
q Quelle case l'anglaise veut-elle dominer ? | c4, Cc3, Fg2 : tout converge vers d5. Cinq pièces, une case.
+ d5
- h7
- f2

# english-reversed-dragon | Le Dragon inversé | ...d5 : une sicilienne avec un temps de plus.
@ c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 | Il ouvre le jeu.
? cxd5 | Prends. | Le pion c. | La colonne c est à toi.
> Nxd5 | Il reprend.
? Bg2 | Attaque le cavalier. | Le fou f1. | Un Dragon, avec un coup d'avance.
> Nb6 | Il se retire.
? O-O | Roque. | Petit roque. | Bien.
> Be7 | Il se développe.
? a3/d3 | Prépare l'aile dame. | Un petit pion au bord. | Ton plan : b4, Fb2 ou Tb1, puis la colonne c et la case c5.
> O-O | Il a roqué. Place à l'aile dame.
? b4/d3 | Lance l'aile dame. | Le pion b avance de deux cases. | Le pion monte : b5 chassera le cavalier c6, le gardien de e5.
> Be6 | Il regarde ta case c4.
? Rb1/d3/b5/Bb2 | Soutiens le pion b. | La tour a1 fait un pas de côté. | b5 arrive pour de bon. Suite : d3, puis Ce4 et Cc5.
q Où est la meilleure case de ton cavalier c3 ? | De e4, il va en c5 : attaque b7, attaque e6, et aucun pion noir ne peut le chasser facilement.
+ En c5, en passant par e4
- En h5, près de son roi | Trop loin, et ton jeu est à gauche.
- En b1, pour recommencer | On recule parfois, mais pas ici.

# english-symmetrical | La symétrique | 1...c5 : rompre la symétrie par d4.
@ c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 | Un miroir. Celui qui joue le premier choisit quand le casser.
? Nf3/e3/a3/d3/e4 | Développe. | Le cavalier roi. | Il prépare d4.
> Nf6 | Pareil.
? O-O | Roque. | Petit roque. | Pareil.
> O-O | Encore le miroir.
? d4/d3/a3 | Casse la symétrie. | Le pion d avance de deux cases. | Voilà l'avantage du trait : tu ouvres le jeu d'abord.
> cxd4 Nxd4 | Tu as plus d'espace. c4 et ton fou g2 gênent ...d5.
> Nxd4 Qxd4 d6 | Il échange pour respirer, et ta dame est sur la diagonale de son fou.
? Qd3/Qe3/Bd2/Qd2 | Quitte cette diagonale. | La dame recule vers ton camp. | Une découverte du cavalier f6 l'aurait gênée. En d3, elle soutient c4 et regarde l'aile dame.
> a6 | Il veut ...b5.
? Rd1/Bg5/a4/Be3/Bd2 | Freine, ou prends le centre. | Une tour en d1, ou le pion a. | c4 et e4 serrent la case d5. Tant qu'il ne joue ni ...b5 ni ...d5, il étouffe.
q Comment s'appelle cette pince c4 et e4 ? | Deux pions qui gardent d5 : c'est la pince de Maroczy. Tout le jeu noir consiste à la briser.
+ La pince de Maroczy
- Le mur de Berlin | Autre histoire, autre ouverture.
- Le centre de pions pendants | Eux sont en c4 et d4.

# english-botvinnik | Le mur de Botvinnik | c4, d3, e4 : fermer puis avancer f4.
@ c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 | Un plan facile à apprendre.
? e4/d3/Rb1/e3 | Construis le mur. | Le pion e avance de deux cases. | Il laisse un trou en d4, mais serre d5 très fort.
> d6 | Il se développe.
? Nge2/d3 | Développe sans bloquer f4. | Le cavalier roi passe par e2. | Le pion f doit rester libre.
> Nge7 d3 O-O O-O | Chacun son camp.
> Be6 | Il vise d5.
? Nd5/Be3 | Occupe ta case forte. | Le cavalier c3 saute au centre. | Un cavalier en d5, et f4-f5 pour plus tard.
> Qd7 | Il pense à ...Fh3 pour échanger ton meilleur fou.
? Be3/Bg5/b3/Rb1/Kh1 | Finis ton développement. | Le fou c1. | Il soutient d4 et vise l'aile dame. Et sur ...Fh3, tu échanges : ton cavalier d5 vaut mieux que son fou g7.
> f5 | Sa rupture, symétrique de la tienne.
? b4/Qd2/Rb1/f4/Rc1 | Choisis ton aile. | Le pion b avance, ou la dame soutient f4. | b4-b5 chasse le cavalier c6 et ouvre des lignes : c'est le plan le plus sûr. f4 est l'autre.
q Quel trou laisses-tu dans ce dispositif ? | c4 et e4 ont dépassé d4 : cette case ne sera plus gardée par un pion. Garde un cavalier en e2 et un fou en e3 pour la surveiller.
+ La case d4
- La case b3 | Le pion a peut toujours la garder.
- La case h3 | Le fou g2 est là.

# english-fermee | La fermée : ...Cf6, ...Fc5 et le plan e3-d4 | Cge2 au lieu de Cf3 : le centre arrive par surprise.
@ c4 e5 Nc3 Nc6 g3 | Une sicilienne fermée, avec les blancs. Un sur deux répond ...Cf6 ici.
> Nf6 | Développement naturel.
? Bg2 | Le fou d'abord. | La grande diagonale. | Il regarde d5 et le cavalier c6.
> Bc5 | Un fou qui vise f2 et d4.
? e3/Nf3/a3 | Coupe sa diagonale. | Un petit pion. | Son fou mord sur e3. Et la poussée d4 aura un soutien de plus.
> O-O | Il roque.
? Nge2 | Développe sans boucher ton fou. | Le cavalier roi par e2. | Il soutient d4 et laisse la diagonale du fou g2 ouverte.
> d6 | Il consolide e5.
? O-O/d4/a3 | Mets-toi à l'abri. | Le petit roque. | La poussée d4 est prête. Rien ne presse : il ne peut pas l'empêcher.
> a6 | Il prépare une cachette pour son fou.
? d4/h3/a3/b3 | C'est l'heure. | Le pion d avance de deux cases. | Un temps gagné sur le fou, et un centre complet. L'anglaise finit souvent comme un gambit dame réussi.
q Pourquoi attendre avant de jouer d4 ? | Le pion d avance quand il attaque quelque chose et qu'il peut être repris par une pièce ou un pion utile.
+ Pour le jouer en gagnant un temps, une fois tout soutenu
- Parce que d4 est interdit dans l'anglaise | Au contraire, c'est le but de beaucoup de lignes.
- Pour garder la dame cachée | Elle n'a rien à craindre.

# english-bb4 | Quand il sort le fou : ...Fb4 et ...Fc5 | Cd5, ou laisser prendre en c3.
@ c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 | Il menace d'échanger et de jouer ...e4.
? Bg2/Nd5 | Choisis : éviter l'échange ou l'accepter. | Le fou en g2, ou le cavalier au centre. | Cd5 laisse son fou dans le vide. Fg2 accepte les pions doublés contre la paire de fous.
> O-O | Il roque.
? O-O/Nd5 | Toi aussi. | Le petit roque. | Ton roi est à l'abri avant que le centre ne s'ouvre.
> e4 | Il gagne de l'espace et chasse ton cavalier.
? Ng5/Ne1 | Vers l'avant ! | Le cavalier attaque e4. | Il a l'air perdu là-bas, mais ce pion e4 est déjà attaqué trois fois.
> Bxc3 bxc3 Re8 | Il échange et défend e4.
? d3/f3/Qc2 | Attaque le pion avancé. | Un petit pion. | Quand e4 disparaît, ton fou g2 devient le roi de l'échiquier. La paire de fous vaut les pions doublés.
@ c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 | Un sur trois sort le fou de l'autre côté.
? Bg2/Nxe5 | Reste simple. | Le fou en g2. | Cxe5 suivi de d4 regagne la pièce par la fourchette. C'est jouable, mais ...Fxf2+ complique.
> O-O O-O d6 | Tout le monde est développé.
? e3/d3/b3/a3 | Prépare d4 ou b4. | Un petit pion devant le fou c5. | Deux plans : e3 et d4 au centre, ou a3 et b4 pour gagner des temps sur le fou.

# english-autrement | S'il joue autre chose après 1...e5 2.Cc3 | ...Fc5, ...Fb4, ...d6, ...c6 et ...f5.
@ c4 e5 Nc3 Bc5 | Le fou sort tout de suite vers f2.
? Nf3/e3/g3 | Attaque e5. | Le cavalier roi. | Tu attaques un pion, et une autre menace se cache derrière.
> d6 | Il défend.
? e3/d4/g3 | Prépare d4. | Un petit pion. | Le fou c5 sera chassé avec gain de temps.
> Nf6 | Il se développe.
? d4 | Vas-y. | Le pion d avance de deux cases. | Le fou et le pion e5 sont attaqués ensemble. Le centre est à toi.
@ c4 e5 Nc3 Bb4 | Il veut échanger ton cavalier.
? Nd5 | Laisse-le devant le vide. | Le cavalier saute au centre. | Le fou doit bouger encore, et ton cavalier est sur la case de tes rêves.
> Bc5 | Il change de diagonale.
? e3/Nf3 | Ferme-lui f2, ouvre-toi d4. | Un petit pion. | Et b4 ou d4 arrivent tous les deux avec un temps. Il a joué trois fois son fou.
@ c4 e5 Nc3 d6 | Une sicilienne inversée tranquille.
? Nf3/g3/d4 | Prépare d4. | Le cavalier roi. | Il a verrouillé e5 mais enfermé son fou f8.
> Nf6 | Il se développe.
? d4 | Ouvre pendant que tu es en avance. | Le pion d avance de deux cases. | Tu as l'espace. S'il échange, ton cavalier en d4 est superbe.
> e4 | Un sur deux avance.
? Nd2/Ng5 | Attaque ce pion trop loin. | Le cavalier recule d'une case. | Deux cavaliers sur e4, Dc2 ou Db3 ensuite : il aura du mal à le garder.
@ c4 e5 Nc3 c6 | Il veut bâtir un centre par ...d5.
? Nf3 | Attaque e5 avant. | Le cavalier roi. | Il n'a pas de bon défenseur : son cavalier n'a plus c6.
> d6 | Il défend, mais ...d5 coûtera un coup de plus.
? d4/Qc2 | Prends le centre en premier. | Le pion d avance de deux cases. | Il voulait ...d5, c'est toi qui joues d4. L'ordre des coups a tout changé.
@ c4 e5 Nc3 f5 | Un Grand Prix inversé : il pense à ton roi.
? d4/Nf3/g3/e3 | Ouvre le centre. | Le pion d avance de deux cases. | Un pion f avancé, c'est un roi qui a froid. On ouvre les lignes.
> exd4 | Il échange.
? Qxd4 | Reprends sans craindre ...Cc6. | La dame au milieu. | Sur ...Cc6, De3+ ou Dd3 : tu as un développement facile et lui des trous en e6 et e5.
q Face à un pion avancé trop tôt en e4 ou f5, quel réflexe ? | Le centre ouvert punit les pions avancés et les rois mal couverts.
+ Frapper au centre par d4 ou d3
- Avancer les pions de l'aile roi | C'est lui qui a affaibli la sienne, pas besoin de l'imiter.
- Attendre sans rien changer | Il consoliderait son espace.

# english-autrement-2 | S'il ne joue ni ...e5 ni ...c5 | 1...Cf6, 1...d5, 1...c6, 1...e6, 1...f5 et 1...b6.
@ c4 Nf6 | Le coup d'attente le plus courant.
? Nc3/d4/g3/Nf3 | Reste dans l'anglaise. | Le cavalier dame. | Tu peux aussi jouer d4 et passer dans les ouvertures du pion dame.
> e6 | Il prépare ...d5.
? e4/d4/Nf3 | Une idée à part : le grand centre. | Le pion e avance de deux cases. | L'attaque Mikenas ! e5 va chasser le cavalier. Cf3 ou d4 sont plus calmes.
> d5 | Il répond au centre.
? e5/cxd5 | Pousse. | Le pion e avance encore. | Le cavalier est attaqué. S'il répond ...d4, prends en f6 : les deux se servent.
> Nfd7 | Il recule : la réponse la plus jouée, et la moins bonne.
? cxd5 | Ouvre pendant qu'il est emmêlé. | Prends en d5. | S'il prend e5, d4 chasse le cavalier. Ton centre va rouler.
@ c4 Nf6 Nc3 g6 | Il prépare une est-indienne.
? e4/g3/d4/Nf3 | Prends tout, ou joue ton fianchetto. | Le pion e avance de deux cases. | Avec e4 puis d4, tu as le grand centre. Avec g3, tu restes dans le mur de Botvinnik.
> d6 | Il laisse faire.
? d4/g3 | Complète. | Le pion d avance de deux cases. | Trois pions en ligne : c'est l'est-indienne classique, avec Fe2, Cf3, O-O.
@ c4 d5 | Un joueur sur douze ouvre le centre tout de suite.
? cxd5 | Prends. | Le pion c. | Un pion d'aile contre un pion central : merci.
> Qxd5 | La dame sort.
? Nc3 | Chasse-la. | Le cavalier dame. | Comme dans la scandinave, avec une colonne c ouverte en plus.
> Qd8 | Elle rentre.
? d4/Nf3/e4 | Occupe le centre. | Le pion d avance de deux cases. | Suivi de e4 si on te laisse. Tu as un cavalier d'avance et tout l'espace.
@ c4 c6 | Il veut ...d5 avec un soutien, à la slave.
? e4/Nf3/d4 | Une surprise solide. | Le pion e avance de deux cases. | On rejoint une Caro-Kann, version Panov : souvent hors de ses livres.
> d5 | Naturel.
? exd5/cxd5 | Échange. | Prends en d5. | Tu ouvres deux colonnes.
> cxd5 | Il reprend.
? cxd5/d4 | Prends encore, ou joue d4. | L'autre pion. | Il devra reprendre avec la dame ou courir après son pion avec le cavalier.
> Qxd5 | La dame sort.
? Nc3 | Un temps, encore. | Le cavalier dame. | Suite : d4, Cf3, Fc4. Un pion isolé peut-être, mais un gros développement.
@ c4 e6 | Il veut ...d5.
? Nf3/Nc3/d4/g3 | Développe. | Le cavalier roi. | Tu gardes le choix entre d4 et un Réti avec g3 et b3.
> d5 | Voilà.
? g3/d4/b3 | Pression à distance. | Un petit pion devant g2. | Le fou en g2, puis b3 et Fb2 : deux fous sur deux longues diagonales, le centre pris en tenaille.
> Nf6 Bg2 Be7 O-O O-O | Il est solide, toi aussi.
? b3/d4/Qc2 | Installe le deuxième fou. | Un petit pion. | Fb2, e3, De2, d3 : on attend, puis on ouvre par cxd5 ou d4 au bon moment.
@ c4 f5 | La Hollandaise.
? Nc3/g3/Nf3/d4 | Développe. | Le cavalier dame. | Contre ...f5, le fou g2 est idéal : il vise la grande diagonale affaiblie.
> Nf6 | Il suit son schéma.
? g3/d4/Nf3 | Choisis ton dispositif. | Un petit pion devant g2. | Fg2, Cf3, d4, puis la poussée e4 : la rupture qui fait mal au pion f5.
@ c4 b6 | Une Owen en réponse à l'anglaise.
? Nc3/d4/Nf3/e4/g3 | Prends de la place. | Un cavalier d'abord. | Prépare e4 : son fou b7 mordra sur un pion bien soutenu.
> Bb7 | Comme prévu.
? e4/Nf3/d4 | Bouche sa vue. | Le pion e avance de deux cases. | Puis Cf3 ou Cge2, d4. Trois pions au centre contre un fou curieux.

# english-autrement-3 | Symétrique : s'il casse le miroir | ...Cf6 et ...d5, ...e6, ...e5 et ...d6.
@ c4 c5 Nc3 Nf6 | Il pense à ...d5.
? Nf3/g3/e4 | Développe et garde d4. | Le cavalier roi. | S'il pousse ...d5, tu échanges et tu ouvres.
> d5 | La voilà.
? cxd5 | Prends. | Le pion c. | Le cavalier va reprendre et devenir une cible.
> Nxd5 | Il reprend.
? d4/e4/g3/e3 | Frappe le centre. | Le pion d avance de deux cases. | Tu ouvres le jeu avec un cavalier de plus en action. S'il échange en c3, ton centre grossit.
@ c4 c5 Nc3 Nc6 g3 Nf6 Bg2 e6 | Il prépare ...d5 avec soutien.
? Nf3/e3 | Développe. | Le cavalier roi. | Ensuite O-O, et d4 au bon moment.
> d5 | Il rompt la symétrie le premier.
? cxd5 | Échange d'abord. | Prends en d5. | S'il reprend du pion, tu auras une cible isolée après d4.
> exd5 | Il reprend du pion.
? d4 | Fixe la faiblesse. | Le pion d avance de deux cases. | Le pion d5 sera isolé, face à ton fou g2. C'est la défense Tarrasch, et tu en connais la recette : bloquer.
@ c4 c5 Nc3 Nc6 g3 e5 | Il ferme : ...c5 et ...e5 à la fois.
? Bg2 | Regarde le trou. | Le fou en g2. | d5 est abandonnée pour toujours. Aucun pion noir ne pourra la garder.
> d6 | Il consolide.
? a3/d3/e3/Nf3 | Prépare b4. | Un petit pion au bord. | b4 attaque c5 et ouvre la colonne b. À l'aile dame, tu joues avec un pion de plus dans la bataille.
> g6 | Son fou ira en g7.
? b4/d3/Rb1/e3 | Le gambit de l'aile. | Le pion b avance de deux cases. | S'il prend deux fois, son cavalier en b4 subit Fa3 et tes tours arrivent. Sinon la colonne b s'ouvre.
* g:g2c6 g:c3d5
@ c4 c5 Nc3 Nc6 g3 d6 | Il attend, sans choisir.
? Bg2/Nf3 | Continue. | Le fou en g2. | Aucune raison de changer un plan qui marche.
> Bd7 | Il prépare ...Tb8 ou ...Dc8.
? e3/Nf3/a3/b3/d3 | Prépare d4. | Un petit pion. | Avec Cge2 et d4, tu ouvres le centre avant qu'il soit prêt.
q Dans une position symétrique, qui profite de l'ouverture du jeu ? | Un coup d'avance ne se voit pas quand tout est fermé. Il se voit quand les lignes s'ouvrent.
+ Celui qui a le trait et un coup de développement d'avance
- Toujours les noirs | Seulement si tu perds du temps.
- Personne, c'est nul | La symétrie se casse, et celui qui casse au bon moment prend l'avantage.

# english-pieges | Pièges à poser et à éviter | Le pion e5 sans gardien, et la fourchette d4.
@ c4 e5 Nc3 Nf6 Nf3 Bc5 | Il développe en oubliant quelque chose.
? Nxe5 | Prends-le ! | Le cavalier se sert. | e5 n'était défendu par personne. Et rien ne punit ta gourmandise.
* happy r:e5
> O-O | Il espère récupérer par ...Te8.
? d4/Nd3/e3/g3/Nf3 | Soutiens et chasse son fou. | Le pion d avance de deux cases. | Un pion de plus et un temps gagné. Range ensuite ton cavalier et développe-toi.
@ c4 e5 Nc3 Bc5 Nf3 Nc6 | Il défend e5, cette fois. Vraiment ?
? Nxe5/e3 | La fausse prise. | Le cavalier prend quand même. | S'il reprend, la fourchette d4 attaque le fou et le cavalier : tu récupères la pièce.
> Nxe5 | Il reprend.
? d4 | La fourchette. | Le pion d avance de deux cases. | Deux pièces attaquées par un pion. Tu regagnes tout avec un beau centre.
* happy r:c5 r:e5
@ c4 e5 Nc3 Nf6 Nf3 e4 | Il chasse ton cavalier. Où va-t-il ?
? Ng5/Nd4 | En avant : e4 est une cible. | Le cavalier attaque ce pion. | Seul ...c6 ou ...b5 lui donne du jeu. Les coups naturels perdent le pion.
> d5 | Naturel : il défend avec un pion.
? cxd5 | Enlève le soutien. | Prends en d5. | Il reprend, et e4 reste seul.
> Nxd5 | Il reprend.
? Ngxe4 | Cueille le pion. | Le cavalier g5. | Un pion net. Il n'a que son développement en échange, et le tien n'est pas en retard.
@ c4 Nf6 Nc3 e6 e4 Bb4 | Contre l'attaque Mikenas, il cloue au lieu de jouer ...d5.
? e5 | Chasse le cavalier. | Le pion e avance. | Il n'a aucune bonne case : la seule est celle d'où il vient.
> Ng8 | Tout le monde à la maison.
? Qg4/d4 | Attaque g7. | La dame sort loin. | Son fou est en b4 : personne ne garde g7. Il devra jouer un coup laid.
* r:g7
q Quel contrôle faire avant de défendre un pion par un coup de développement ? | Dans ces pièges, il a développé une pièce... mais pas celle qui gardait e5 ou g7.
+ Vérifier que la pièce sortie défend vraiment ce qui est attaqué
- Vérifier que la dame peut sortir | Rarement le problème.
- Compter les pions | Utile, mais trop tard une fois la fourchette tombée.
`,
);

const reti = opening(
  {
    id: "reti-kia",
    title: "Réti et attaque est-indienne",
    description: "1.Cf3 et g3 : attaquer le centre de loin, ou monter la grande attaque e5-h4 de Fischer.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "Nf3 d5 g3 Nf6 Bg2",
  },
  `
# kia-setup | Le dispositif est-indien | Cf3, g3, Fg2, O-O, d3, Cbd2, e4.
? Nf3 | Commence par un cavalier. | Le cavalier roi. | Il ne révèle rien.
> d5 | Il prend le centre.
? g3/c4/d4 | Prépare ton fou. | Un petit pion. | Le même dispositif contre tout : pratique !
> Nf6 | Il se développe.
? Bg2 | Installe-le. | La case g2. | Le roque suit.
> e6 | Il construit.
? O-O | Roque. | Petit roque. | Ton roi est couché avant les autres.
> Be7 | Il se développe.
? d3/d4/c4/b3 | Prépare e4. | Un petit pion. | Puis Cbd2 et e4 : le centre se jouera quand tu voudras.
> O-O | Il a roqué lui aussi. Le vrai travail commence.
? Nbd2/c4/Re1/e4 | Amène le renfort de e4. | L'autre cavalier, juste devant la dame. | Il ne va pas en c3 : ...d4 le chasserait. De d2, il soutient e4 et ne gêne personne.
> c5 | Il gagne de l'espace à l'aile dame.
? e4/c4/Re1/b3 | Le coup que tout préparait. | Le pion e avance de deux cases. | Le centre s'anime au dixième verre, pas au premier. S'il prend, tu reprends du pion d.
> Nc6 | Il se développe et garde la tension.
? Re1/exd5/c3/e5/Qe2 | Mets du poids derrière e4. | La tour f1 fait un pas. | La suite tient en trois mots : e5, h4, attaque. Le centre fermé, ton roi ne craint rien.
q Il pousse ...d4 pour fermer. Quelle case vient-il d'offrir à ton cavalier d2 ? | De c4, le cavalier regarde e5 et d6. Joue a4 pour que ...b5 ne le dérange pas.
+ c4
- b3 | Il y serait dehors, face au pion c5 bien gardé.
- b1 | Son point de départ ! On avance, on ne range pas.

# kia-french | L'attaque contre la française | e5, h4, Cf1-h2-g4.
@ e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O | Fischer adorait ce plan. Il se joue presque tout seul.
? Re1/e5 | Soutiens e5. | La tour sur la colonne e. | On prépare l'avance.
> b5 | Il court à l'aile dame.
? e5 | Prends l'espace. | Le pion e avance. | Son cavalier quitte la défense de son roi.
> Nd7 | Il recule.
? Nf1/h4 | Amène ce cavalier vers le roi. | Par f1, puis h2 et g4. | Le voyage classique.
> a5 | Il arrive aussi.
? h4 | Lance le pion h. | Deux cases. | h4-h5-h6, Ff4, Ch2-g4 : tout son roque est assiégé.
* g:h4h5 g:h5h6
> b4 | La course est lancée. Il vise ton aile dame, tu vises son roi : qui a le plus à perdre ?
? N1h2/Bf4/h5 | Continue le voyage. | De f1 à la case voisine du roi, au bord. | Le cavalier part vers g4. De là, il menace Cf6+ ou Ch6+.
> a4 | Encore un pas.
? Ng4/h5/Bf4 | Pose-le devant son roi. | Le cavalier h2 saute. | Il lorgne f6 et h6. Avec Ff4 et Dd2, tu montes une vraie cave de siège.
* g:g4f6 g:g4h6
> a3 | Il veut ouvrir ta grande diagonale.
? bxa3 | Règle ce pion. | Prends-le ! | Tes pions a sont laids, mais son aile dame n'avance plus et ta tour a1 garde tout.
! b3 | Jouable, mais la case b2 devient une épine, et ...Cxe5 joue sur la diagonale a1-h8.
q Quel échange dois-tu fuir dans cette attaque ? | Le fou c1 garde les cases noires f6, g5 et h6. C'est là que ton attaque passe.
+ Ton fou de cases noires contre le sien
- Une paire de pions à l'aile dame | Elle ne change presque rien : ton jeu est de l'autre côté.
- Son fou c8 contre un cavalier | Tant mieux pour lui, mais ton attaque continue.

# reti-c4 | Le Réti pur | 1.Cf3 d5 2.c4 : attaquer d5 par l'aile.
@ Nf3 d5 | Une idée moderne, il y a cent ans : le centre se contrôle aussi de loin.
? c4 | Attaque d5. | Le pion c avance de deux cases. | Le Réti.
> d4 | Il avance : son pion devient une cible.
? g3/b4/e3 | Prépare l'assaut contre d4. | Ton fou en g2, ou un petit pion qui attaque. | b4 est ambitieux, e3 direct, g3 patient.
> c5 | Il soutient.
? Bg2/e3 | Installe ton fou. | La case g2. | Il balaie toute la diagonale.
> Nc6 | Il se développe.
? d3/e3/O-O | Fixe son pion. | Un petit pion. | On dirait une Benoni avec un temps de plus. Puis e3 ou b4.
> e5 | Un grand centre. Il croit avoir gagné le débat.
? O-O/e3/Na3 | Mets ton roi à l'abri. | Petit roque. | Ton roi est en sûreté avant qu'on ouvre quoi que ce soit.
> Nf6 | Il se développe.
? e3/Bg5/Na3/Nbd2 | Attaque d4. | Le petit pion e. | Le moment idéal : ton roque est fait, pas le sien.
> Be7 | Il se dépêche.
? exd4 | Ouvre. | Le pion e capture. | Une colonne pour ta tour f1.
> cxd4 | Il reprend du pion c.
? Bg5/b4/Re1/a3/Na3 | Développe en gênant le gardien de e4 et de d5. | Le fou c1 traverse. | La suite : Te1, Cbd2, a3, b4. Tes pions a, b, c marchent à trois contre deux.
q De quel côté se trouve ta majorité de pions ? | Il n'a plus de pion c. a3, b4 puis c5 : voilà ton passé qui mûrit.
+ À l'aile dame
- À l'aile roi | Là, c'est lui qui a un pion de plus, avec e5.

# reti-accepted | Le Réti accepté | ...dxc4 : reprendre sans effort.
@ Nf3 d5 c4 dxc4 | Il prend.
? e3/Na3/Qa4+ | Récupère le pion. | Un petit pion ouvre ton fou. | Tranquille.
> Nf6 | Il se développe.
? Bxc4 | Reprends. | Le fou. | Développement gratuit.
> e6 | Il ferme.
? O-O | Roque. | Petit roque. | Tu es en avance.
> c5 | Il prend de l'espace.
? d4/b3/Qe2 | Choisis ta structure. | Le pion d, ou un second fou en b2. | d4 rejoint le gambit dame accepté. b3 garde le mystère.
@ Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6 O-O c5 b3 | L'autre chemin, le plus Réti : on garde le pion d en réserve.
> Nc6 | Il se développe.
? Bb2 | Occupe la diagonale. | La case b2. | Ton fou regarde f6 et g7. Tu as deux fous actifs, le sien dort en c8.
> Be7 | Il prépare le roque.
? Nc3/d3/a3/a4/d4 | L'autre cavalier. | Devant ton fou, mais pas pour longtemps. | De là il ira en e4 ou soutiendra d4.
> O-O | Il a roqué.
? d4/Qe2/a3/Rc1/d3 | Le moment du centre. | Le pion d avance de deux cases. | Toutes tes pièces sont prêtes : c'est maintenant qu'on ouvre. Puis De2, Tfd1, Tac1.

# kia-centre | S'il prend en e4, ou s'il pousse ...d4 | Deux façons de régler le centre, deux plans différents.
@ Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 dxe4 | Il échange tout de suite. Beaucoup de joueurs n'aiment pas la tension.
? dxe4 | Reprends. | Le pion d3. | Garde un pion en e4 : reprendre du cavalier laisserait ton centre vide.
> Nc6 | La colonne d est ouverte.
? e5/Qe2/c3/Re1 | Prends l'espace. | Le pion e avance encore. | Son cavalier perd f6, et la case e4 se libère pour le tien.
* g:d2e4
> Nd5 | Il se pose au centre.
? Re1/Nc4/Qe2/a3/Ne4/c4 | Garde bien e5, le pion qui l'étouffe. | La tour derrière le pion. | Suite : Ce4 ou Cc4, De2, h4. La case d6 t'attend.
q Pourquoi ton pion e5 vaut-il de l'or ici ? | Sans cavalier en f6, h7 perd son gardien, et tes pièces passent par e4 et g4 pour rejoindre l'attaque.
+ Il interdit f6 à son cavalier
- Il ira forcément à dame | Il est bien bloqué par e6. Sa force est ailleurs.
- Il protège ton roi | Ton roi va très bien sans lui.
@ Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 d4 | Autre choix : il ferme. Les plans changent.
? Nc4/a4/e5/Ne1/Nh4 | Occupe la belle case. | Le cavalier d2, vers le trou laissé par le pion d5. | Il regarde e5 et d6, et ton fou c1 respire enfin.
> Nc6 | Il se développe.
? a4/e5/Bf4/Re1/h3 | Ancre le cavalier. | Le pion a avance de deux cases. | Plus de ...b5. Puis Ce1 et f4 : centre fermé, tu attaques côté roi avec les pions.

# kia-french-autrement | S'il joue autre chose contre 2.d3 | Française : ...dxe4, ...d4 et le fou en d6.
@ e4 e6 d3 d5 Nd2 dxe4 | Un joueur sur six échange aussitôt.
? dxe4 | Reprends. | Le pion d3. | La structure est symétrique, mais son fou c8 dort encore derrière e6.
> e5 | Il réveille son fou... en rejouant le même pion.
? Ngf3 | Attaque e5. | Le cavalier roi. | Son pion a mis deux coups pour aller en e5. Le temps gagné est pour toi.
> Nc6 | Il le garde.
? Bb5/c3/Bc4 | Mets la pression sur le gardien. | Le fou f1, comme dans l'espagnole. | Suite : roque, De2, Cc4. Pas besoin de g3 ici : ton fou a mieux à faire.
@ e4 e6 d3 d5 Nd2 d4 | Ou il ferme le centre de lui-même.
? Ngf3/g3/f4/Be2 | Développe. | Le cavalier roi. | Le pion d4 a l'air fort. En vérité, il t'a donné la case c4.
> c5 | Il le soutient.
? g3/Be2/a4/e5 | Retrouve ton dispositif. | Le pion g. | Fg2, O-O, a4, Cc4, puis Ce1 et f4. Une est-indienne avec un coup de plus.
@ e4 e6 d3 d5 Nd2 c5 Ngf3 Nc6 g3 Bd6 | Le plus sérieux : le fou en d6 contrôle e5, ton coup préféré.
? Bg2 | Reste calme. | Le fou va à sa place. | Le plan e5 est freiné. On en prendra un autre.
> Nge7 | Le cavalier laisse la voie libre à ...f5.
? O-O | Roque. | Petit roque. | Ton roi d'abord.
> O-O | Lui aussi.
? Re1/c3/Nh4/exd5 | Mets la tour face à e6. | Un pas de côté pour la tour f1. | Tu attends de voir : s'il joue ...e5, tu ouvriras le centre.
> e5 | Il prend tout le centre. Trop vite.
? exd5 | Ouvre la colonne de ta tour. | Le pion e capture. | Son pion e5 perd son compagnon.
> Nxd5 | Il reprend.
? Nc4 | Attaque e5 encore une fois. | Le cavalier d2 bondit. | Cavalier f3, cavalier c4, tour e1 : trois pièces sur un seul pion.
* g:c4e5 g:f3e5 g:e1e5
q Son fou est en d6 et son cavalier en e7. Faut-il encore jouer e5 à tout prix ? | Contre ...Fd6, l'ouverture par exd5 et la pression sur e5 remplacent l'attaque h4-h5.
+ Non : le plan change, on presse son centre
- Oui, c'est toujours le même plan | Le pion e5 tomberait : fou et cavalier l'attendent.

# reti-autrement | S'il joue autre chose : 2...c6, 2...e6, 2...Cf6 | Le Réti quand il garde d5, et 3.e3 contre 2...d4.
@ Nf3 d5 c4 c6 | Le mur slave.
? e3/g3/b3/d4/cxd5 | Ouvre ton fou, tranquillement. | Le petit pion e. | d5 reste sous pression. Tu gardes d4 et b3 en réserve.
> Nf6 | Il se développe.
? Nc3/b3/Qc2/d4 | Un attaquant de plus sur d5. | Le cavalier dame. | Le même combat : d5 est la clé.
> Bf5 | Son fou quitte la maison. Qui garde b7 ?
? cxd5 | D'abord l'échange. | Le pion c capture. | On enlève le bouclier c6 avant de sortir la dame.
> cxd5 | Il reprend.
? Qb3 | Frappe b7... et d5. | La dame. | Deux cibles pour un seul coup. C'est la punition classique du fou parti trop tôt.
* g:b3b7 g:b3d5
@ Nf3 d5 c4 e6 | Le mur du gambit dame refusé.
? g3/e3/d4/b3 | Prépare la grande diagonale. | Le pion g. | Ton fou en g2 visera d5 à travers tout.
> Nf6 | Il se développe.
? Bg2/b3/d4 | Installe-le. | La case g2. | Le cœur du Réti.
> Be7 | Il va roquer.
? O-O/d4/b3 | Fais comme lui. | Petit roque. | Rien ne presse : le centre peut attendre.
> O-O | Les rois sont couchés.
? b3/d4/Qc2/cxd5 | Prépare un second fou. | Un petit pas à l'aile dame. | Deux fous sur deux grandes diagonales : d5 et e5 vus de loin.
> c5 | Il prend de l'espace.
? Bb2/cxd5/e3/d4 | Pose-le. | La case b2. | Ensuite e3, Cc3, De2, Tfd1, et d4 ou cxd5 quand ses pièces sont mal placées.
q Dans ce Réti, où sont tes pions du centre ? | Tu laisses ses pions avancer, tu les attaques, et d4 arrive au bon moment.
+ En retrait, prêts à frapper plus tard
- Tous en quatrième rangée dès le départ | Ça, c'est un grand centre. Très bien aussi, mais c'est une autre ouverture.
@ Nf3 d5 c4 Nf6 | Il garde d5 par le cavalier : c'est une petite erreur.
? cxd5 | Prends. | Le pion c. | Un pion d'aile contre un pion du centre, bonne affaire.
> Nxd5 | Son cavalier est au centre, sans pion pour le tenir.
? d4/e4/Nc3 | Construis. | Le pion d avance de deux cases. | e4 suivra et chassera ce cavalier. Tu auras le centre et un temps d'avance.
@ Nf3 d5 c4 d4 e3 | Une autre façon de répondre à 2...d4 : l'attaquer tout de suite.
> dxe3 | Presque deux joueurs sur cinq prennent.
? fxe3 | Reprends vers le centre. | Le pion f. | La colonne f s'ouvre et d4 arrive : un vrai centre, un vrai plus.
! dxe3 | Jouable, mais les dames partent et ton avantage avec elles. Le pion f donne un centre.
@ Nf3 d5 c4 d4 e3 d3 | Ou il s'enfonce, tout fier.
? Qb3 | Va cueillir ce pion. | La dame sort sur la case b3. | Son pion d3 est seul, loin des siens. Il tombera : tu le ramasses au passage.

# reti-accepted-2 | Accepté : s'il joue autre chose | ...b5 pour s'accrocher, ...Fe6, ...Fg4 et ...Cc6.
@ Nf3 d5 c4 dxc4 e3 b5 | Un joueur sur trois veut garder le pion.
? a4 | Attaque la chaîne à sa base. | Le pion a avance de deux cases. | Une chaîne se casse par la base, toujours.
> c6 | Il soutient.
? axb5 | Ouvre. | Le pion a capture. | Ta tour a1 entre en jeu sans bouger.
> cxb5 | Il reprend.
? Nc3 | Attaque b5. | Le cavalier dame. | Le pion a7 ne peut pas aider : sa tour a8 serait sans défense sur ta colonne.
* g:c3b5
> Qb6 | La dame doit faire le vigile.
? b3 | Casse le reste. | Le pion b fait un pas. | cxb3 Dxb3 : tes pièces sont toutes dehors, les siennes sont à la maison.
@ Nf3 d5 c4 dxc4 e3 b5 a4 b4 | S'il passe à côté, tout est simple.
? Bxc4 | Reprends ton pion. | Le fou. | Sa structure a des trous en c5 et a5. Roque, d4, Cbd2-b3 ensuite.
@ Nf3 d5 c4 dxc4 e3 Be6 | Le fou garde c4, et bloque son pion e.
? Na3/Ng5/Qc2/Qa4+ | Attaque c4. | Le cavalier dame, par le bord. | D'habitude on évite le bord. Ici il reprend le pion avec gain de temps.
@ Nf3 d5 c4 dxc4 e3 Bg4 Bxc4 e6 | Il se développe, et oublie b7.
? Qb3/h3/O-O/Qa4+ | Attaque le pion abandonné. | La dame. | b7 n'a plus de gardien. Le fou c8 était sa sentinelle.
> Bxf3 | Il casse ton aile roi d'abord.
? gxf3 | Reprends. | Le pion g. | b7 est toujours attaqué, et tu as la paire de fous. d4 et Cc3 suivent.
! Qxb7 | Son fou f3 garde b7 depuis qu'il a pris : il cueillerait ta dame. Reprends d'abord.
* g:b3b7
@ Nf3 d5 c4 dxc4 e3 Nc6 Bxc4 e5 | Il se jette au centre.
? d4/Qb3/O-O/d3 | Réponds au centre. | Le pion d avance de deux cases. | Il est en retard de développement, donc ouvrir est bon pour toi.
q Il a pris c4 : quel est ton réflexe ? | Un pion c4 se reprend toujours. Le seul moyen de le garder, ...b5, s'effondre sur a4.
+ e3 et Fxc4 ; et s'il joue ...b5, a4
- b3 tout de suite, pour ouvrir le jeu | Il échange et tu n'as qu'un pion de moins, sans grand-chose.
- Oublier ce pion et attaquer son roi | Rien n'est prêt pour attaquer. Reprends d'abord.

# kia-autrement | S'il joue autre chose contre g3 et Fg2 | ...Cc6, ...c5, ...Ff5, ...Fg4 et ...g6.
@ Nf3 d5 g3 Nc6 | La réponse la plus fréquente ! Il prépare ...e5.
? d4/d3/Bg2/c4 | Empêche ...e5. | Le pion d avance de deux cases. | Son cavalier bouche maintenant son pion c. Le dispositif n'est pas une prison : on s'adapte.
> Nf6 | Il se développe.
? Bg2/c4/Bf4 | Reviens à ton plan. | Le fou va en g2. | Roque et c4 suivent : il ne pourra plus répondre ...c5 ni ...c6.
@ Nf3 d5 g3 Nf6 Bg2 c5 | Il prend le centre en grand.
? O-O/d4/c4/d3 | Le roi d'abord. | Petit roque. | Tu l'invites à avancer encore.
> Nc6 | Il veut ...e5.
? d4/d3/c4 | Casse son centre avant qu'il soit fini. | Le pion d avance de deux cases. | Tu joues une Grünfeld avec les blancs, et un coup de plus.
> cxd4 | Il échange.
? Nxd4 | Reprends. | Le cavalier. | Ton fou g2 vient de s'ouvrir : d5 est dans le viseur.
* g:g2d5
> e5 | Il chasse ton cavalier.
? Nxc6 | Abîme ses pions en partant. | Prends le cavalier. | Le pion b reprend, et sa structure aura deux pions à garder.
> bxc6 | Un grand centre, mais à nourrir.
? c4 | Attaque-le aussitôt. | Le pion c avance de deux cases. | c4, Cc3, Fg5, Da4 : toutes tes pièces tirent sur d5 et c6.
@ Nf3 d5 g3 Nf6 Bg2 Bf5 | Le fou sort avant le pion e : sain.
? c4/O-O/d3/d4 | Vise d5... et b7. | Le pion c avance de deux cases. | Dès que ce fou sort, l'aile dame est moins gardée.
> e6 | Il soutient.
? Qb3/O-O/cxd5 | Pique b7. | La dame. | b7 et d5 ensemble. Il devra jouer un coup de défense.
@ Nf3 d5 g3 Nf6 Bg2 Bg4 | Il veut échanger son fou contre ton cavalier.
? Ne5/O-O/c4/d4/d3 | Attaque ce fou. | Le cavalier f3 bondit au centre. | Le cavalier attaque g4 et occupe e5. Sinon, laisse-le prendre en f3 : tu gagnes la paire de fous.
> Bf5 | Il recule.
? c4/d4/O-O | Attaque d5. | Le pion c avance de deux cases. | Il a joué deux fois le même fou. Toi, tu frappes au centre.
@ Nf3 d5 g3 Nf6 Bg2 g6 | Les deux fous se font face.
? O-O/d4/c4/d3 | Roque. | Petit roque. | Rien ne presse.
> Bg7 | Il fait pareil.
? d3/d4/c4 | Prépare e4. | Un petit pas du pion d. | d4 et c4 existent aussi. Avec d3, tu gardes ton plan habituel.
> O-O | Il a roqué.
? Nbd2/c4/c3 | Soutiens e4. | Le cavalier dame. | Contre ...g6, le plan h4-h5 est moins fort : tu joueras surtout au centre.
> Nc6 | Il se développe.
? e4/c3/a4 | Voilà. | Le pion e avance de deux cases. | Puis c3 et Te1 : le pion c3 ferme la route à son fou g7.
q Contre 2.g3, quel coup noir t'oblige à penser à d4 plutôt qu'au plan automatique ? | Un cavalier c6 annonce ...e5. d4 l'arrête, et ce cavalier se retrouve devant son pion c.
+ ...Cc6
- ...e6 | Là, tu peux jouer d3 et e4 les yeux fermés.
- ...c6 | Solide, mais il ne menace pas de te prendre le centre.

# kia-autrement-2 | S'il ne joue pas 1...d5 | ...Cf6 et ...g6, ...c5, ...Cc6, ...d6 et ...f5.
@ Nf3 Nf6 | Il ne montre rien non plus. Deux joueurs de cartes.
? g3/c4/d4 | Ton dispositif. | Le pion g. | c4 mène à l'anglaise, d4 au pion dame. g3 garde tout ouvert.
> g6 | Un miroir.
? Bg2/c4/d4 | Installe le fou. | La case g2. | On continue.
> Bg7 | Pareil.
? O-O/c4/d4 | Roque. | Petit roque. | La base est posée en quatre coups.
> O-O | Pareil encore.
? d3/d4/c4 | Prépare e4. | Un petit pas du pion d. | Tu as le trait : la première rupture sera la tienne.
> d6 | Il attend.
? e4/c4/Nc3/c3 | Prends le centre. | Le pion e avance de deux cases. | Il a joué ...d6, donc ...d5 lui coûterait un temps.
> e5 | Il répond au centre.
? a4/c4/Nbd2/Nc3/Re1/c3/h3 | Gagne de l'espace loin du bruit. | Le pion a avance de deux cases. | Puis Ca3-c4 ou Cbd2-c4, Te1, c3 et enfin d4. Un vin qui se garde longtemps.
@ Nf3 c5 | Il pense à une sicilienne.
? g3/e4/c4 | Reste chez toi. | Le pion g. | Si tu joues 1.e4 d'habitude, 2.e4 mène à une vraie sicilienne. c4 donne une anglaise symétrique.
> Nc6 | Il se développe.
? Bg2/c4/d4/e4 | Le fou d'abord. | La case g2. | Toujours utile.
> g6 | Il fait pareil.
? O-O/c4/d4/e4 | Roque. | Petit roque. | Bien.
> Bg7 | Son fou tient d4.
? c3/e4/c4/Nc3/d3 | Prépare d4, là où il croit être le maître. | Un petit pas du pion c. | c3 puis d4 : tu ouvres le centre avec ton roi déjà à l'abri.
@ Nf3 Nc6 | Un joueur sur dix.
? d4/g3/e4 | Prends la place. | Le pion d avance de deux cases. | Il voulait ...e5 : tu l'arrêtes.
> d5 | Il bloque.
? c4/g3/Bf4 | Attaque d5. | Le pion c avance de deux cases. | Son pion c est coincé par son propre cavalier : d5 manque de soutien.
@ Nf3 d6 | Il est prudent.
? d4/e4/g3 | Sers-toi. | Le pion d avance de deux cases. | Il ne te dispute pas le centre : prends-le.
> Bg4 | Il attaque le gardien de d4.
? e4/Nbd2/c4 | Prends tout. | Le pion e avance de deux cases. | S'il échange en f3, tu reprends de la dame, avec la paire de fous et un grand centre.
@ Nf3 f5 | Une Hollandaise.
? d3/g3/d4/c4/e4 | Prépare e4 sans rien donner. | Un petit pas du pion d. | e4 tout de suite est le gambit Lisitsyn : jouable, mais il faut le connaître.
> Nf6 | Il surveille e4.
? e4 | Ouvre le centre quand même. | Le pion e avance de deux cases. | S'il prend, tu reprends et ta tour, ta dame, ton fou visent un roi affaibli par ...f5.
q Il n'a rien mis au centre après trois coups. Que fais-tu ? | Un système aide quand il se défend bien. Quand il laisse la place, on la prend.
+ Je prends le centre avec d4 ou e4
- Je joue mes sept coups habituels | Tu serais bien placé, mais tu aurais laissé passer un cadeau.
`,
);

const trompowsky = opening(
  {
    id: "trompowsky-jobava",
    title: "Trompowsky, Jobava et Veresov",
    description: "Des sorties de fou agressives après 1.d4 : peu de théorie, beaucoup de surprises pour l'adversaire.",
    level: "intermediate",
    side: "white",
    group: "white-d4",
    moves: "d4 d5 Nc3 Nf6 Bf4",
  },
  `
# jobava | Le Londres de Jobava | Cc3 et Ff4 : la menace Cb5.
> d4 d5 | Un Londres qui mord.
? Nc3/Bf4 | Sors le cavalier dame. | Devant le pion c, oui ! | Il va sauter en b5.
> Nf6 | Il se développe.
? Bf4 | Vise c7. | Le fou c1. | Cb5 menace déjà : c7 est attaqué deux fois.
* g:f4c7 g:c3b5
> e6 | Il ouvre son fou.
? e3/Nb5/Nf3 | Construis, ou saute. | Le petit pion. | e3 puis Cf3, ou g4 pour les affamés.
> Bd6 | Il s'oppose.
? Bg3/Bxd6/Nf3/Nb5/Bg5 | Garde la tension. | Le fou recule d'une case, ou échange. | Position facile à jouer. Le grand roque reste possible.
q Quelle est la menace typique du Jobava ? | Cb5 attaque c7 avec l'aide du fou f4. Beaucoup de parties en ligne finissent là.
+ Cb5 suivi de Cxc7+
- Dh5 et mat en f7
- Fxh7+
> O-O | Il roque sans avoir encore joué ...c5.
? Bd3/Nf3 | Vise h7. | Le fou f1. | Ton fou regarde h7, l'autre surveille c7 et e5. Son roi est entouré.
> b6 | Il prépare ...Fb7 ou ...Fa6.
? Nf3/Nb5 | Finis ton développement. | Le cavalier roi. | Ce5, puis f4 ou h4 : tes pièces sont toutes tournées vers son roi.
q Où roque ton roi dans le Jobava, et pourquoi ? | Le cavalier c3 et la dame libèrent vite l'aile dame. S'il attaque là-bas le premier, choisis le petit roque.
+ Souvent à l'aile dame, pour lancer h4 et g4
- Jamais, il reste au centre | Au centre, ...c5 finira par ouvrir une colonne sur lui.

# jobava-c5 | Jobava contre ...c5 | Les noirs frappent d4.
@ d4 d5 Nc3 Nf6 Bf4 c5 | La réaction la plus critique.
? e3/e4 | Tiens d4. | Un petit pion. | Solide. e4 !? est une folie amusante.
> cxd4 | Il échange.
? exd4 | Reprends. | Le pion e3. | Ta colonne e s'ouvre.
> Nc6 | Il se développe.
? Nb5 | Saute ! c7 est attaqué deux fois. | Le cavalier c3. | La menace Cc7+ gagne une tour.
> e5 | La seule parade : il rend un pion pour fermer la diagonale.
? dxe5 | Prends du pion. | Le pion d capture. | Un pion de plus, et son cavalier f6 est attaqué.
> Ne4 | Il le sauve, et te laisse d5.
? Qxd5 | Prends encore. | La dame, au centre. | Elle semble perdue ? Regarde ton cavalier b5.
> Qxd5 | Il l'échange, plein d'espoir.
? Nc7+ | La fourchette. | Le cavalier donne échec. | Roi, dame et tour ensemble. La dame revient à la maison.
* g:c7e8 g:c7d5 g:c7a8
> Kd8 | Le roi bouge.
? Nxd5 | Reprends la dame. | Le cavalier revient au centre. | Deux pions de plus et ton cavalier au milieu. Développe, puis O-O-O : son roi est resté en d8.

# tromp | L'attaque Trompowsky | 1.d4 Cf6 2.Fg5.
@ d4 Nf6 | Avant même qu'il choisisse son ouverture...
? Bg5 | Attaque le cavalier. | Le fou c1 va loin. | La Trompowsky. Tu peux abîmer ses pions tout de suite.
> Ne4 | Il contre-attaque ton fou.
? Bf4/Bh4 | Recule bien. | Sur la même diagonale que le Londres. | Son cavalier est mal soutenu.
> d5 | Il le soutient.
? e3/f3 | Développe, ou chasse. | Un petit pion. | f3 suivra : le cavalier devra repartir.
> c5 | Il attaque d4.
? Bd3 | Attaque le cavalier. | Le fou f1. | S'il prend en d4, tu échanges en e4 : jeu vivant.
> cxd4 | Il échange.
? Bxe4/exd4 | Prends le cavalier. | Le fou capture. | Il avait posé sa meilleure pièce là. Il va devoir reprendre du pion.
> dxe4 | Un pion avancé, loin des siens.
? exd4 | Reprends. | Le pion e. | Tu as un pion d4 au centre, et une cible en e4.
> Nc6 | Il attaque d4.
? Ne2/c3/d5/Nc3 | Soutiens d4 sans gêner personne. | Le cavalier roi, devant ton roi. | Cbc3 suivra : e4 sera attaqué deux fois. Puis O-O et Dd2.
q Tu as donné ton fou f1. Quel est ton jeu en échange ? | Son pion e4 est faible et tes cavaliers y vont tout droit. Lui a la paire de fous : ne traîne pas.
+ Presser e4 et finir avant lui le développement
- Attaquer h7 | Sans le fou de cases blanches, h7 ne craint plus grand-chose.

# tromp-e6 | Trompowsky contre 2...e6 | Prendre tout le centre.
@ d4 Nf6 Bg5 e6 | Il évite les pions doublés.
? e4/Nd2/e3 | Prends le centre ! | Le pion e avance de deux cases. | Ton pion e4 est tabou : le cavalier est cloué à la dame.
> h6 | Il demande.
? Bxf6 | Échange. | Prends le cavalier. | Tu donnes un fou contre un centre géant.
> Qxf6 | Il reprend.
? Nf3/c3/Nc3 | Développe. | Un cavalier. | Deux pions au centre, du temps d'avance. Il a la paire de fous.
> d6 | Il prépare ...e5.
? Nc3/Qd2/Bd3 | Continue. | L'autre cavalier. | Dd2 et O-O-O : une attaque se dessine.
> g6 | Il prépare un fou en g7.
? Qd2/Bd3/Qe2/Be2/h4 | Prépare le grand roque. | La dame monte d'une case. | La dame quitte la première rangée : la voie est libre pour ton roi.
> Bg7 | Il est solide, mais tassé.
? O-O-O | Roque côté dame. | Grand roque. | Tour en d1 derrière d4, roi à l'abri. L'aile roi est libre pour tes pions.
> a6 | Il pense à ...b5.
? h4/Kb1/e5/Bd3/Bc4 | Lance l'attaque. | Le pion h avance de deux cases. | h5 va gratter g6. Son roi ne sait plus où aller.
q Il a deux fous, toi deux cavaliers. Comment dois-tu jouer ? | Les fous aiment les positions ouvertes et le temps long. Ton avance de développement ne se garde pas en cave.
+ Vite, en gardant un centre solide
- En échangeant les dames | Dans une finale ouverte, ses deux fous seraient ravis.

# tromp-d5 | Trompowsky contre 2...d5 | Des pions doublés tout de suite.
@ d4 Nf6 Bg5 d5 | Il ignore la menace.
? Bxf6/e3/Nd2 | Abîme sa structure. | Prends le cavalier. | Il devra doubler ses pions.
> exf6 | Il reprend vers le développement.
? e3 | Construis. | Un petit pion. | Cavaliers contre fous, avec une structure saine.
> Bd6 | Il vise h2.
? c4/g3/Bd3/Ne2 | Attaque d5, ou freine son fou. | Un pion à l'aile. | c4 joue sur d5 : c'est son point faible.
> dxc4 Bxc4 O-O | Tu as une majorité au centre. Cc3, Cge2-f4 : ton jeu est agréable.
? Nc3/Nf3/Ne2/Bd3 | Développe vers d5. | Le cavalier dame. | La case d5 est à toi pour toujours : plus de pion e, plus de pion d pour la garder.
> Nd7 | Il vise b6, pour chasser ton fou.
? Nf3/Nge2/Qf3/Qh5/Bd3/Bb3 | L'autre cavalier. | La case f3. | O-O, Tc1, puis Fb3 et e4 au bon moment. Ton pion d peut devenir un pion passé.
@ d4 Nf6 Bg5 d5 Bxf6 gxf6 | L'autre reprise : vers le centre, mais son roque est ouvert.
? c4/e3/Nf3/Nc3 | Attaque d5 aussitôt. | Le pion c avance de deux cases. | Il a la paire de fous et un centre. Toi, un roi noir qui n'aura pas de bon roque.
q Tu as donné un fou contre un cavalier. Quelle position veux-tu ? | Sans lignes ouvertes, ses fous regardent des pions. Tes cavaliers sautent en d5 et f4.
+ Une position plutôt fermée, avec des cases fortes
- Une position ouverte sur les deux ailes | C'est ce que veulent ses deux fous.

# jobava-pieges | S'il oublie Cb5 | Les parties qui se gagnent en huit coups, et comment il s'en sort.
@ d4 d5 Nc3 Nf6 Bf4 Nc6 | Un joueur sur cinq joue ce coup naturel.
? Nb5/e3/Nf3 | Saute sur l'occasion. | Le cavalier c3 vise c7. | Son cavalier c6 bloque ...c6 : la case b5 est à toi. Il menace Cxc7+ et la tour.
* g:b5c7 g:f4c7
> Nh5 | Il attaque ton fou et ne voit pas le danger.
? Nxc7+ | Encaisse. | Le cavalier donne échec. | Roi et tour, la fourchette la plus vieille du monde.
* g:c7e8 g:c7a8
> Kd7 | Son roi sort, un peu perdu.
? Nxa8 | Prends la tour. | Dans le coin. | Il prendra ton fou f4. Même si le cavalier a8 ne ressort jamais, tu as gagné largement.
@ d4 d5 Nc3 Nf6 Bf4 Nc6 Nb5 e5 | La bonne défense : il coupe la diagonale en donnant un pion.
? dxe5/Bxe5 | Accepte. | Le pion d capture. | Ton pion attaque aussi le cavalier f6.
> a6 | Il chasse ton cavalier au lieu de sauver le sien.
? Nc3 | Recule, tranquillement. | Retour à la case de départ. | Son cavalier f6 est toujours attaqué, et d5 aussi. Tu gardes un pion de plus.
@ d4 d5 Nc3 Nf6 Bf4 c5 e3 Nc6 | Même faute, avec ...c5 en plus.
? Nb5 | Encore lui. | Le cavalier c3. | c7 est attaqué deux fois et la case a6 ne l'aide plus.
> cxd4 | Il croit gagner du temps en prenant.
? Nxc7+ | Échec. | Le cavalier. | Toujours la même case.
> Kd7 | Le roi monte.
? Nf3 | La tour ne s'enfuira pas. Un coup utile d'abord ! | L'autre cavalier : il arrête ...e5 et regarde d4. | Son roi en d7 gêne tout le monde, la tour a8 reste attaquée, et Ce5+ arrive.
! Nxa8 | Trop pressé : ...e5 attaque ton fou, et ton cavalier ne ressortira jamais du coin.
> e6 | Il se dépêche d'ouvrir une porte.
? Nxd4 | Reprends ton pion. | Le cavalier f3. | Tout est attaqué chez lui, rien chez toi. La différence avec la première partie : ici, son centre pouvait encore avancer.
@ d4 d5 Nc3 Nf6 Bf4 c5 e3 Qb6 | La dame garde c7 et vise b2. Mieux, mais elle va courir.
? dxc5/Nb5 | Dévie-la. | Le pion d capture. | Elle doit reprendre, et perdre du temps.
> Qxc5 | Elle reprend.
? Nb5 | Saute. | Le cavalier. | Tu menaces Fc7 et Cc7+. La dame noire n'a pas une minute de repos.
> Na6 | Il couvre c7.
? a4 | Soutiens ton cavalier. | Le pion a avance de deux cases. | Plus de ...a6 qui chasse : si le pion prenait, ta tour prendrait. Puis Fe5, Cf3, c3.
q Quels coups noirs suffisent contre Cb5 ? | ...Ca6 garde c7, ...a6 empêche le saut. Attends-toi à les voir chez les joueurs avertis.
+ ...Ca6 après le saut, ou ...a6 avant
- ...Cc6 | C'est lui qui rend Cb5 si fort : le pion c ne peut plus aider.
- ...Ch5 pour attaquer le fou | Trop lent : Cxc7+ arrive avec échec.

# jobava-autrement | S'il joue autre chose contre 3.Ff4 | ...a6, ...Ff5, ...c6, ...g6 et ...Fb4.
@ d4 d5 Nc3 Nf6 Bf4 a6 | Il a lu la même page que toi : plus de Cb5.
? e3/Nf3/Qd3/Qd2/h3 | Continue simplement. | Un petit pion. | Son coup ...a6 n'aide pas ses pièces. Développe-toi, c'est ta réponse.
> e6 | Il s'enferme un peu.
? Nf3/g4/Bd3/Nge2/h4 | Développe, ou attaque. | Le cavalier roi. | Fd3, Ce5, O-O. Les joueurs pressés aiment g4 : avec un centre fermé, l'idée se défend.
@ d4 d5 Nc3 Nf6 Bf4 Bf5 | Il t'imite.
? f3/e3/Nf3 | Prépare g4 et e4. | Un petit pas du pion f. | Son fou f5 devient une cible pour tes pions.
> e6 | Il ouvre l'autre fou.
? g4/e3/Qd2 | Chasse-le. | Le pion g avance de deux cases. | Du terrain et des temps. Le prix : ton aile roi est ouverte, ton roi ira à l'aile dame.
> Bg6 | Il recule.
? h4 | Menace d'enfermer ce fou. | Le pion h avance de deux cases. | h5 est une vraie menace.
> h5 | Il arrête le pion.
? g5 | Passe à côté. | Le pion g continue. | Son cavalier doit partir et e4 arrive. Partie tranchante, à peu près égale : le plus actif gagne.
@ d4 d5 Nc3 Nf6 Bf4 c6 | Solide : ...c6 prend b5 à ton cavalier.
? e3/f3/Nf3/h3 | Développe. | Un petit pion. | Le cavalier c3 ne saute plus : il soutiendra e4.
> Bf5 | Il sort son fou.
? f3/Bd3/Nf3 | La même chasse. | Un petit pas du pion f. | g4, h4 et Fd3 : tu connais la recette. Fd3 et Cf3 si tu préfères le calme.
@ d4 d5 Nc3 Nf6 Bf4 g6 | Il met son fou en g7.
? e3/Nf3/Qd2/h4/Nb5 | Construis. | Un petit pion. | Cb5 ne donne rien ici : il répond ...Ca6 et tu devras revenir.
> Bg7 | Comme prévu.
? h4/Nf3/Be2/h3/Qd2 | Vise son futur roque. | Le pion h avance de deux cases. | h5 ouvrira ta colonne. S'il répond ...h5, la case g5 est pour ton cavalier.
@ d4 d5 Nc3 Nf6 Bf4 e6 e3 Bb4 | Il cloue ton cavalier c3.
? Nge2/Bd3/Nf3/a3 | Garde c3 sans abîmer tes pions. | Le cavalier roi, à la case devant ton roi. | S'il prend en c3, tu reprends du cavalier. Puis a3, Fd3 et O-O.
q Il a paré Cb5. Ton ouverture a-t-elle échoué ? | La menace n'est qu'un bonus. Ton fou f4 et tes pièces dehors restent.
+ Non : il a dépensé un coup, je développe
- Oui, il faut vite attaquer autrement | Une attaque sans raison se retourne contre toi.

# jobava-autrement-2 | S'il joue autre chose après 2.Cc3 | ...e6, ...c6, ...Cc6, ...Ff5 : la réponse est e4 !
@ d4 d5 Nc3 e6 | Sans ...Cf6, personne n'empêche e4.
? e4/Nf3 | Prends tout le centre. | Le pion e avance de deux cases. | Une vraie Française. Tes leçons contre elle servent ici, avec Cc3 déjà en place.
> dxe4 | L'échange le plus simple.
? Nxe4 | Reprends. | Le cavalier. | Il a cédé le centre. Cf3, Fd3, O-O : tu as plus d'espace, sans risque.
@ d4 d5 Nc3 e6 e4 Bb4 | Ou il cloue.
? e5/exd5 | Gagne de l'espace. | Le pion e avance. | Son cavalier perd f6. Après ...c5, joue a3 : il devra échanger son bon fou.
@ d4 d5 Nc3 c6 | Le mur slave.
? e4/Nf3/Bf4 | Frappe avant ...Cf6. | Le pion e avance de deux cases. | Te voilà dans une Caro-Kann, sans avoir prévenu personne.
> dxe4 | Il prend.
? Nxe4 | Reprends. | Le cavalier. | Un cavalier au centre, des lignes ouvertes.
> Bf5 | Trois sur cinq jouent ce coup.
? Ng3/Nc5 | Attaque ce fou. | Le cavalier recule d'une rangée. | Il recule, tu joues Cf3 et h4 : le fou g6 devra trouver une porte de sortie.
@ d4 d5 Nc3 Nc6 | Deux cavaliers face à face.
? e4/Bf4/Nf3/e3 | Ouvre. | Le pion e avance de deux cases. | Il ne peut pas soutenir d5 avec ...c6.
> dxe4 | Il prend.
? d5 | Pousse sur le cavalier. | Le pion d. | Un temps gagné, et le pion e4 tombera ensuite.
> Nb4 | Sept sur dix vont là. Mauvais choix.
? a3 | Mets-le à la porte. | Un petit pas du pion a. | La seule case qui reste est au bord.
! Nxe4 | Pas encore : ...Dxd5 mange ton pion d5. Chasse d'abord le cavalier.
> Na6 | Au bord, il ne sert à rien.
? Nxe4/Bxa6 | Reprends ton pion. | Le cavalier. | Tu as l'espace, le temps, le centre. Cf3, Fc4, O-O pour finir.
@ d4 d5 Nc3 Bf5 | Il empêche e4... pour un coup.
? f3/Bf4/Nf3 | Prépare e4 malgré tout. | Un petit pas du pion f. | Tu gagneras un temps sur le fou en arrivant en e4.
> e6 | Il ouvre l'autre fou.
? e4 | Vas-y. | Le pion e avance de deux cases. | Le fou est attaqué.
> dxe4 | Il échange.
? fxe4 | Reprends. | Le pion f. | Deux pions côte à côte, d4 et e4. Le fou f5 doit bouger encore.
q Pourquoi 2.Cc3 menace-t-il d'abord e4 ? | Avant ...Cf6, un seul gardien surveille e4 : son pion d5. Si le cavalier noir tarde, avance.
+ Parce que c'est le vrai centre, et que rien ne l'arrête sans ...Cf6
- Parce que mon fou f1 a besoin d'air | C'est vrai aussi, mais e3 suffirait.

# tromp-ne4 | S'il joue autre chose après 2...Ce4 3.Ff4 | ...g5, ...d6, ...c5 : f3 et e4 presque toujours.
@ d4 Nf6 Bg5 Ne4 Bf4 g5 | Un joueur sur trois se jette sur ton fou !
? Bc1/Be3/Be5 | Recule. Il a affaibli son roi pour toujours. | Retour à la maison, tout simplement. | Reculer n'est pas une honte : son pion g5 est une cible, et son cavalier e4 va devoir partir.
> h6 | Il soutient g5.
? f3/e3/h4 | Chasse le cavalier. | Un petit pas du pion f. | Le pion f prépare e4.
> Nf6 | Il revient.
? h4/e4/Nc3 | Attaque g5. | Le pion h avance de deux cases. | Son aile roi se fissure. e4 vient ensuite avec un grand centre.
@ d4 Nf6 Bg5 Ne4 Bf4 g5 Bc1 d5 | S'il oublie son pion g5...
? f3/Nd2 | Chasse d'abord. | Un petit pas du pion f. | Le cavalier e4 doit partir, et la diagonale c1-g5 est ouverte.
> Nd6 | Il se retire.
? Bxg5/Nc3 | Cueille. | Le fou c1. | Un pion entier, et un roi noir sans abri. Voilà pourquoi on reculait en souriant.
@ d4 Nf6 Bg5 Ne4 Bf4 d6 | Il laisse son cavalier sans soutien.
? f3/Nd2 | Chasse-le. | Un petit pas du pion f. | Tu gagnes un temps, et e4 avec.
> Nf6 | Il revient à la case d'où il venait.
? e4 | Prends tout. | Le pion e avance de deux cases. | Il a joué trois coups de cavalier pour rien. Fe3, Dd2, Cc3, O-O-O, puis g4 et h4.
@ d4 Nf6 Bg5 Ne4 Bf4 c5 | Le coup le plus vif : la dame veut a5.
? f3/d5 | Chasse. | Un petit pas du pion f. | Ne crains pas l'échec, il est prévu.
> Qa5+ | Il te force à fermer c3.
? c3 | Couvre. | Un petit pas du pion c. | Le seul défaut : ton cavalier b1 n'a plus c3. Il ira en d2.
> Nf6 | Le cavalier rentre.
? d5/dxc5/Nd2 | Prends de l'espace. | Le pion d avance. | Tu fermes, puis e4. Sa dame a5 est bien loin de son roi.
> e6 | Il attaque ton centre.
? e4 | Soutiens. | Le pion e avance de deux cases. | d5 et e4 tiennent. Dd2, Cd2, Fd3 : tu gardes un bel avantage d'espace.
q Contre 2...Ce4, quelle est ta question à chaque coup ? | Un cavalier en e4 sans pion d5 pour le tenir se fait chasser. S'il est tenu, e3 et Fd3.
+ « Puis-je le chasser par f3 et jouer e4 ? »
- « Puis-je prendre en e7 ? » | Aucune de tes pièces ne regarde e7 après Ff4.

# tromp-e6-autrement | S'il joue autre chose après 2...e6 3.e4 | ...Fe7, ...d5, ...c5 et l'échec en b4.
@ d4 Nf6 Bg5 e6 e4 Be7 | Deux joueurs sur trois. Il se décloue...
? e5 | ... et tu en profites. | Le pion e avance. | Le cavalier doit bouger, et les fous de cases noires s'échangent.
> Nd5 | La case centrale, pour l'instant.
? Bxe7 | Échange. | Prends le fou. | Ton fou n'avait plus de rôle. Le sien gardait ses cases noires.
> Qxe7 | Il reprend.
? c4/Nf3/Nd2 | Chasse le cavalier. | Le pion c avance de deux cases. | Un temps de plus, un pion de plus au centre.
> Nb6 | Il recule.
? Nf3/Bd3/Nc3/Nd2 | Développe. | Le cavalier roi. | S'il joue ...d6, tu échanges ou tu soutiens e5. Fd3, O-O, Cc3 : l'espace est à toi.
@ d4 Nf6 Bg5 e6 e4 d5 | Une Française, avec ton fou déjà en g5.
? e5/Nc3 | Avance sur le cavalier cloué. | Le pion e. | Il est cloué à la dame : il devra passer par ...h6.
> h6 | Il attaque le cloueur.
? Be3/Bf4/Bc1 | Range ton fou, le cavalier reste attaqué. | Sur la case e3, derrière d4. | Le fou ne gêne plus et soutiendra d4 quand ...c5 viendra. f4 et Cf3 suivent.
@ d4 Nf6 Bg5 e6 e4 c5 | Il attaque ton centre par le côté.
? d5/e5/Nc3 | Avance. | Le pion d. | Tu gardes le centre et tu gênes son développement. Cc3 et Fb5+ viennent.
@ d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nf3 Bb4+ | Il cherche un échange.
? c3/Nbd2 | Couvre en gagnant du temps. | Un petit pas du pion c. | Son fou doit repartir.
> Ba5 | Il recule.
? Bd3/Qa4/b4/Be2/a4/Na3/Nbd2 | Développe. | Le fou f1. | Roque, puis e5 qui chasse la dame f6. Son fou a5 est hors du jeu.
q Après 3.e4, pourquoi ne peut-il pas prendre e4 du cavalier ? | Le cavalier parti, Fxd8 prend la dame. C'est le vrai clouage.
+ Ton fou g5 prendrait la dame
- Le pion e4 est gardé par ton cavalier | Il n'est pas encore sorti ! C'est le clouage qui garde e4.

# tromp-autrement | S'il joue autre chose au 2e coup | ...g6, ...h6, ...c5, ...d6.
@ d4 Nf6 Bg5 g6 | Il laisse abîmer ses pions.
? Bxf6/Nd2/Nf3/Nc3/e3 | Prends-le au mot. | Le fou capture. | La structure change, et c'est lui qui devra vivre avec.
> exf6 | Il reprend.
? e3/c4/Nf3/g3 | Construis sans te presser. | Un petit pion. | Ses pions f doublés ne font pas de pion passé. En finale, tu auras un pion de plus au centre.
> Bg7 | Son fou regarde un pion f6 qui le bouche.
? c4/Nf3/Nc3/h4/g3 | Prends de l'espace à gauche. | Le pion c avance de deux cases. | Cc3, g3, Fg2, Cge2 : tu tiens d5, et tu avanceras b4-b5.
@ d4 Nf6 Bg5 h6 | Il demande tout de suite.
? Bxf6/Bh4 | Réponds par l'échange. | Le fou capture. | Il a joué ...h6 pour rien, et ses pions sont doublés.
> exf6 | Il reprend.
? e3/c4/g3/Nf3/Nc3 | Construis. | Un petit pion. | c4 vient après, contre ...d5.
> d5 | Il bloque.
? c4/Ne2/Nd2/Nc3/g3/Bd3 | Attaque d5. | Le pion c avance de deux cases. | Le pion e noir ne garde plus d5 : toute la partie tourne autour de cette case.
@ d4 Nf6 Bg5 c5 | La réponse la plus vive : il vise b2 avec ...Db6.
? d5/Bxf6/Nc3 | Pousse. | Le pion d avance. | L'espace d'abord. Il va attaquer b2.
> Qb6 | La dame sort pour un pion.
? Nc3 | Laisse-le ! | Le cavalier dame. | b2 est l'appât. Compte les temps qu'elle va perdre.
> Qxb2 | Elle croque.
? Bd2 | Ferme derrière elle. | Le fou revient d'une diagonale. | Ton cavalier c3 est gardé, et Tb1 menace de l'enfermer.
> Qb6 | Elle s'enfuit.
? e4/f4/Rb1 | Prends le centre. | Le pion e avance de deux cases. | Un pion contre trois coups de développement, un centre et une colonne b. À toi d'attaquer.
@ d4 Nf6 Bg5 d6 | Passif.
? Nc3/Nd2/Bxf6/Nf3/e3 | Prépare e4. | Le cavalier dame. | e4, f4 ou Dd2 et O-O-O : tu joues contre une Pirc, le fou déjà dehors.
q Quand prends-tu le cavalier f6 ? | Le fou vaut un peu plus qu'un cavalier : on le donne contre quelque chose de durable.
+ Quand il doit doubler ses pions
- Dès que je peux, toujours | S'il reprend de la dame sans dommage, tu lui offres la paire de fous. Il te faut une compensation.
`,
);

const nimzoLarsen = opening(
  {
    id: "offbeat-white",
    title: "Ouvertures originales : Bird, b3, Colle, Stonewall",
    description: "Sortir l'adversaire de ses livres dès le premier coup, avec des plans simples à retenir.",
    level: "beginner",
    side: "white",
    group: "white-d4",
    moves: "b3 e5 Bb2",
  },
  `
# larsen | L'attaque Nimzo-Larsen | 1.b3 : un fou contre le centre.
? b3 | Prépare ton fou. | Un petit pion à l'aile dame. | L'ouverture de Bent Larsen. Peu de gens savent y répondre.
> e5 | Il occupe le centre : une cible.
? Bb2 | Attaque e5. | La case b2. | Sur toute la diagonale.
* g:b2e5
> Nc6 | Il défend.
? e3 | Ouvre l'autre fou. | Un petit pion. | Fb5 va presser le défenseur de e5.
> Nf6 | Il se développe.
? Bb5 | Presse le défenseur. | Le fou f1. | L'espagnole version Larsen. e5 est sous pression.
> Bd6 | Laid, mais e5 tient.
? Na3/Ne2/Nf3 | Continue, vers c4 ou d5. | Un cavalier. | Ca3-c4 attaquera ce fou d6 mal placé.
> e4 | Il avance, et ouvre ta grande diagonale : le pion e5 n'est plus là.
? Nc4/Ne2/d3 | Saute vers ce fou. | Le cavalier du bord revient au centre. | Il attaque d6. Ton cavalier va du bord à la meilleure place.
> Be7 | Le fou recule.
? Bxc6 | Ton fou b5 n'a plus de sortie. Que fais-tu de lui ? | Échange-le contre le cavalier. | Ses pions c sont doublés. Ce2, O-O, puis d3 ou f3 contre e4 : ton fou b2 règne sur la grande diagonale.
! Ne2 | ...Cb8 ! Puis ...a6 et ...b5 : fou et cavalier attaqués par le même pion. Une pièce s'envole.
> bxc6 | Il reprend.
? Ne2/Ne5/a4/f3 | Finis de te développer. | L'autre cavalier, devant ton roi. | Il ira en g3 ou f4, contre e4. Et le trou en c5 et a5 est pour tes pièces.
q Qui est la vedette de l'ouverture Larsen ? | Toute la partie, demande-toi si la diagonale a1-h8 est ouverte ou bouchée. Si elle est bouchée, ouvre-la.
+ Le fou b2
- La dame | Elle entre plus tard, quand le fou a travaillé.
- La tour a1 | Elle attendra que l'aile dame s'ouvre.

# bird | L'ouverture Bird | 1.f4 : une Hollandaise avec un temps de plus.
? f4 | Avance le pion f. | Deux cases. | On contrôle e5 dès le premier coup.
> d5 | Il prend le centre.
? Nf3 | Contrôle e5. | Le cavalier roi. | Solide.
> Nf6 | Il se développe.
? e3/g3 | Construis. | Un petit pion. | Le mur Stonewall est possible : d4 viendra.
> g6 | Son fou visera ta diagonale.
? Be2/b3/d4/g3 | Prépare le roque. | Le fou f1. | Roque, d3, puis De1-h4 : une attaque simple.
@ f4 e5 | Attention au gambit From !
* worried
? fxe5 | Prends, en connaissant la suite. | Le pion f capture. | Après ...d6 et ...Fxd6, il menace ...Dh4+ : réponds Cf3 sans attendre.
@ f4 d5 Nf3 Nf6 e3 g6 Be2 Bg7 O-O O-O | Reprenons la partie contre ...g6, sans gambit cette fois.
? d3/d4/a4/Ne5 | Prépare e4. | Un petit pas du pion d. | La Hollandaise Leningrad ou classique, avec un coup de plus. La rupture s'appelle e4.
> c5 | Il s'étend.
? Qe1/a4/Nc3/c3/Nbd2 | La manœuvre typique. | La dame passe par la première rangée. | Elle soutient e4 et regarde h4. Le but : Dh4, f5, Cg5.
* g:e1h4
> Nc6 | Il vise d4 et e5.
? a4/Nc3/c3/Nbd2/Na3/Qh4/h3 | Freine l'aile dame avant d'attaquer. | Le pion a avance de deux cases. | Puis Ca3 et c3, ou Cbd2 et e4. Sois honnête : il est un peu mieux, mais c'est toi qui attaques.
q Quel est le prix de 1.f4 ? | Tu gagnes la case e5 et la colonne f. Mais roque vite : un échec en h4 fait mal.
+ La diagonale e1-h4 s'ouvre vers ton roi
- Le pion f est perdu d'avance | Pas du tout, il est facile à garder.

# colle | Le système Colle | d4, Cf3, e3, Fd3, c3, puis e4.
@ d4 d5 Nf3 Nf6 | Un système facile, avec une seule idée : e4.
? e3/Bf4/c4 | Construis. | Un petit pion. | Le fou c1 attendra un peu.
> e6 | Il se développe.
? Bd3 | Vise h7. | Le fou f1. | La batterie se prépare.
> c5 | Il attaque d4.
? c3/b3 | Soutiens d4. | Un petit pion. | La pyramide.
> Nc6 | Il se développe.
? Nbd2/O-O | Prépare e4. | L'autre cavalier. | Patience.
> Bd6 O-O O-O | Tout est prêt.
? dxc5/e4/Re1 | Libère ton jeu. | Prends, ou pousse. | dxc5 puis e4 : ton centre avance et ton fou d3 se réveille.
> Bxc5 | Il reprend.
? e4 | Le coup que tout préparait. | Le pion e avance de deux cases. | Il a déplacé deux fois son fou. Toi, tu ouvres ton fou c1 et tu menaces e5.
> Qc7 | Il surveille e5.
? Qe2/exd5/h3/Bc2 | Soutiens l'avance. | La dame monte d'une case. | e5 chassera le cavalier f6, le gardien de h7. Fais attention à ...Cg4.
q Tu as joué e5 et son cavalier f6 est parti. Que regardes-tu en premier ? | Fxh7+, Cg5+, Dh5 : le sacrifice grec. Compte bien, mais regarde-le toujours.
+ La case h7 : mon fou d3, mon cavalier f3 et ma dame y vont ensemble
- Le pion b7 | Il ne se sauvera pas, mais il y a mieux à faire.

# stonewall-attack | L'attaque Stonewall | d4, e3, f4, c3 : le mur.
@ d4 d5 e3 Nf6 | Un mur de pions, et une attaque derrière.
? Bd3 | Vise h7. | Le fou f1. | Toujours lui.
> c5 | Il attaque.
? c3 | Consolide. | Un petit pion. | Le mur monte.
> Nc6 | Il se développe.
? f4 | Termine le mur. | Le pion f avance de deux cases. | e5 est à toi. L'ordinateur trouve ça un peu raide, à cause de ...Fg4 et ...Ff5.
> e6 Nf3 Bd6 O-O O-O | Le décor est posé.
? Ne5/Nbd2/Qe2 | Plante ton cavalier. | La case e5. | Puis Tf3-h3 et Dh5 : l'attaque du siège.
q Quel est le défaut du Stonewall ? | Les pions c3, d4, e3, f4 sont sur cases noires, comme ce fou : il manque d'air.
+ Le fou c1 est enfermé
- Le roi ne peut pas roquer
- La colonne h est ouverte
> Qc7 | Il attaque e5 une fois de plus.
? Nd2/Rf3/b3 | Soutiens la forteresse. | Le cavalier dame. | Il garde e4 et peut renforcer e5 par Cdf3.
> b6 | Il cherche à échanger son mauvais fou par a6.
? Rf3/Qf3/g4/Ndf3/Qe2 | Amène la tour à l'attaque. | La tour f1 monte de deux cases. | Elle ira en h3. Une tour devant ses pions : c'est la signature du Stonewall.
* g:f3h3 g:d3h7
> Bb7 | Il continue son plan.
? Rh3/Qe2 | Vise h7. | La tour glisse au bout. | Fou et tour sur h7. g4-g5 chassera le cavalier f6, et la dame viendra en h5.
q Son cavalier échange le tien en e5. Avec quel pion reprends-tu, le plus souvent ? | fxe5 ouvre la colonne f à ta tour et chasse le cavalier f6. dxe5 est bon s'il y a un pion à gagner.
+ Le pion f
- Aucun : je laisse ce cavalier | Il partirait avec un cavalier de plus !

# larsen-d5 | Larsen contre ...e5, ...Cc6 et ...d5 | La réponse la plus jouée : Fb5, puis f4 !
@ b3 e5 Bb2 Nc6 e3 d5 | Un joueur sur deux prend tout le centre.
? Bb5 | Cloue le gardien de e5. | Le fou f1. | e5 n'a qu'un défenseur, et il ne peut plus bouger.
* g:b5c6 g:b2e5
> Bd6 | Il ajoute un gardien.
? f4 | Attaque e5 une fois encore. | Le pion f avance de deux cases. | Voilà l'idée à retenir. S'il prend en f4, il découvre g7.
> Qe7 | La dame aide.
? Nf3 | Un attaquant de plus. | Le cavalier roi. | Fou, pion et cavalier contre e5. Il doit jouer ...f6, un coup qui affaiblit son roi.
> f6 | Forcé, ou presque.
? Nc3/O-O | Vise d5. | Le cavalier dame. | Son cavalier est cloué, sa dame bouche son propre roque. O-O suit, et d5 est sous pression.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 f4 exf4 | S'il prend, il te donne la diagonale.
? Bxg7 | Sers-toi. | Le fou b2 traverse tout l'échiquier. | La tour h8 n'a pas de sortie.
* g:b2g7 g:g7h8
> Qh4+ | Il cherche l'échec avant de perdre sa tour.
? Kf1 | Pas de panique. | Le roi fait un pas de côté. | Ton roi est un peu à l'air, mais h8 tombe. g3 fermerait mal : ses pions entreraient.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 f4 Qh4+ | L'échec d'abord : la meilleure réponse.
? g3 | Couvre avec gain de temps. | Un petit pion. | La dame doit repartir.
> Qe7 | Elle revient garder e5.
? Nf3 | La même pression. | Le cavalier roi. | La partie est à peu près égale, et c'est toi qui connais le plan : O-O, Cc3, fxe5.
@ b3 e5 Bb2 Nc6 e3 d5 Bb5 f6 | Il garde e5 par le pion.
? d4/Nc3/Ne2/f4 | Attaque la chaîne. | Le pion d avance de deux cases. | S'il pousse ...e4, joue c4 contre d5. Dh5+ est dans l'air depuis ...f6.
q Pourquoi f4 et pas d4 contre ...Fd6 ? | Contre ...f6, le fou b2 regarde un mur : là, d4 attaque la chaîne.
+ f4 attaque e5 et, s'il prend, ouvre la route vers g7
- f4 protège mieux mon roi | Au contraire, il l'affaiblit un peu. C'est le prix.

# larsen-autrement | S'il joue autre chose après 1.b3 e5 | ...d6, ...f6, ...e4, ...Fc5, et le pion oublié.
@ b3 e5 Bb2 d6 | Il garde e5 du pion. Un joueur sur quatre.
? e3/c4/g3/Nc3 | Ouvre ton fou. | Un petit pion. | Le fou b2 vise un mur : il faudra d4 ou f4 plus tard.
> Nf6 | Il se développe.
? c4/Nf3/d3/d4/Nc3 | Prends la case d5. | Le pion c avance de deux cases. | Cc3, d3, Cf3, Fe2 : une anglaise avec ton bon fou déjà dehors. Puis d4 quand tu es prêt.
@ b3 e5 Bb2 f6 | Il ferme ta diagonale, mais ouvre celle de son roi.
? e4/e3/d4 | Change de plan : prends le centre. | Le pion e avance de deux cases. | Le fou b2 est bouché, alors l'autre prend le relais, vers c4.
> d5 | Il réagit.
? exd5 | Ouvre. | Le pion e capture. | Sa dame va reprendre au centre, trop tôt.
> Qxd5 | La voilà.
? Nc3 | Chasse-la. | Le cavalier dame. | Un temps gagné. Cf3, Fc4 : la case g8 de son roi est déjà sous le feu.
@ b3 e5 Bb2 e4 | Il passe devant ton fou.
? e3/Nc3/d3/c4 | Bloque ce pion. | Un petit pion. | Il est loin de ses amis. Ton fou, lui, voit jusqu'à g7.
> d5 | Il le soutient.
? d3/c4/Ne2 | Attaque-le. | Un petit pas du pion d. | Le pion e4 doit choisir : être échangé, ou rester une cible.
> Nf6 | Il le garde.
? Nc3/Nd2/Ne2/dxe4 | Encore un attaquant. | Le cavalier dame. | e4 et d5 sont visés. Dd2, O-O-O est même possible.
@ b3 e5 Bb2 Nc6 e3 Bc5 | Un joli fou, au mauvais endroit.
? Nf3/Bb5/d4 | Attaque e5. | Le cavalier roi. | d4 arrive et chassera ce fou.
> d6 | Il défend.
? d4 | Gagne un temps. | Le pion d avance de deux cases. | Le pion e3 le soutient. Le fou devra reculer.
> exd4 | Il échange.
? exd4 | Reprends du pion. | Le pion e. | Le fou c5 est attaqué, la colonne e est ouverte. Fb5 et O-O suivent.
@ b3 e5 Bb2 Nf6 | Il oublie que ton fou voit loin.
? Bxe5 | Prends le pion. | Le fou b2. | Il était en prise depuis le deuxième coup. Un pion net.
q Ton fou b2 est bouché par ...d6 ou ...f6. Que fais-tu ? | Un plan qui ne marche plus se remplace. Le centre d'abord, puis une rupture rouvrira la diagonale.
+ Je joue au centre avec c4, e4 ou d4
- Je le ramène en c1 | Deux temps de perdus. Il s'éveillera tout seul après une rupture.

# larsen-autrement-2 | Larsen : s'il ne joue pas 1...e5 | ...d5, ...Cf6, ...c5 et ...e6 : un seul montage.
@ b3 d5 | Un joueur sur quatre.
? Bb2/Nf3/e3 | Le fou d'abord. | La case b2. | Il garde e5 : ce sera la case de ton cavalier.
> Nf6 | Il se développe.
? e3/Nf3 | Ouvre l'autre fou. | Un petit pion. | Rien à calculer, tout à construire.
> c5 | Il prend de la place.
? Nf3/Bb5+/f4 | Contrôle e5. | Le cavalier roi. | Le fou et le cavalier regardent la même case.
> Nc6 | Il lutte pour e5.
? Bb5 | Cloue ce lutteur. | Le fou f1. | Une Nimzo-indienne à l'envers : tu échanges le gardien de e5.
> Bd7 | Il se décloue.
? O-O/Bxc6/a4 | Roque. | Petit roque. | Puis Fxc6, Ce5, f4 : ton cavalier en e5 sera le roi de la cave.
> e6 | Il finit son mur.
? d3/Bxc6/c4/Re1/a4/Qe2 | Tiens e4 et prépare la suite. | Un petit pas du pion d. | Cbd2, Fxc6 et seulement ensuite Ce5, f4, puis Tf3-h3 : l'attaque se monte pièce par pièce.
@ b3 Nf6 | Il attend.
? Bb2/Nf3 | Toujours lui. | La case b2. | Et regarde s'il fait ...g6.
> g6 | Le pion g ne garde plus f6. Il ne reste que le pion e7.
? Bxf6/Nf3/e3/g3/c4 | Tu peux doubler ses pions. | Le fou capture f6. | Un choix de goût : tu donnes ton bon fou contre une structure abîmée. Cf3 garde tout en main.
> exf6 | Il reprend.
? c4/e3/g3/Nf3/Nc3 | Prends d5. | Le pion c avance de deux cases. | La case d5 est à toi : Cc3, g3, Fg2, et e3 pour l'autre cavalier.
@ b3 c5 | Une sicilienne contre rien.
? Bb2/e3/c4/Nf3/e4 | Ton fou. | La case b2. | Son pion c5 ne gêne pas cette diagonale.
> Nc6 | Il surveille d4 et e5.
? e3/c4/Nf3/e4 | Ouvre Fb5. | Un petit pion. | Contre ...d5 ou ...e5, tu échanges ce cavalier par Fb5.
@ b3 e6 | Il reste solide.
? Bb2/Nf3/e3/c4 | Même montage. | La case b2. | Pas de cible en e5 ? Alors on se développe.
> d5 | Une Française sans e4.
? e3/Nf3/c4 | Un petit pion. | Le pion e d'une case. | Cf3, c4, Fe2, O-O, puis d4 ou Ce5 et f4.
q Quel est le plan commun contre ...d5 ? | Les pions noirs d5 et c5 ne gardent plus e5. Tu y plantes un cavalier et tu le soutiens par f4.
+ Occuper e5 avec un cavalier
- Avancer a4-a5 pour ouvrir l'aile dame | Parfois utile, jamais l'essentiel : tes pièces regardent le roi.

# offbeat-bird-from | Contre le gambit From : 1...e5 | Prendre, rendre s'il le faut, et surtout ne pas se faire mater.
@ f4 e5 | Un pion contre l'attaque sur la diagonale e1-h4.
? fxe5 | Prends. | Le pion f capture. | Si tu aimes le gambit du roi, 2.e4 t'y ramène. Sinon, prends et défends-toi bien.
> d6 | Il ouvre son fou.
? exd6/Nf3 | Prends encore. | Le pion e capture. | Un pion de plus. À toi de le garder sans dormir.
> Bxd6 | Regarde h2, g3, et ton roi : l'orage est là.
? Nf3 | Une seule priorité : la case h4. | Le cavalier roi. | Il garde h4 et h2. C'est LE coup à retenir de toute cette leçon.
! Nc3 | ...Dh4+, g3 Dxg3+ !, hxg3 Fxg3 mat. Le cavalier roi doit sortir d'abord.
> g5 | Il veut chasser ton gardien.
? d4/g3/d3 | Réponds au centre. | Le pion d avance de deux cases. | Tu donnes une case à ton cavalier : e5.
> g4 | Il le chasse.
? Ne5 | Saute au centre. | Le cavalier. | Il bouche la colonne e et barre la diagonale du fou.
> Bxe5 | Il l'échange.
? dxe5 | Reprends. | Le pion d. | Les dames vont s'échanger, et son attaque avec.
> Qxd1+ | Plus de dames.
? Kxd1 | Reprends. | Le roi. | Ton roi ne craint plus rien. Un pion de plus et la paire de fous contre des pions g et h avancés.
@ f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nf6 | Il se développe d'abord : le plus sérieux.
? g3/Nc3/d4/e3/d3 | Ferme la diagonale. | Un petit pion. | Fg2 et O-O suivent. Rends le pion si besoin : ton roi à l'abri vaut plus.
@ f4 e5 fxe5 Nc6 | Il attaque e5 du cavalier.
? Nf3 | Garde-le, et garde h4. | Le cavalier roi. | Un coup, deux missions.
> d6 | Il ouvre quand même.
? exd6 | Prends. | Le pion e. | Fxd6, puis d4, g3, Fg2 : tu as un pion de plus et un centre.
@ f4 e5 fxe5 d6 Nf3 dxe5 | S'il reprend tout de suite...
? Nxe5 | Cueille le second pion. | Le cavalier. | Il n'a plus rien pour son pion. Après ...Dh4+, réponds g3, et Cf3 si la dame vient en e4.
q Dans le From, quel coup noir surveilles-tu à chaque tour ? | Tant que ton roi est en e1 et ton pion f parti, cette case est la plus dangereuse de l'échiquier.
+ ...Dh4+
- ...Fb4 | Ce fou est bien plus méchant en d6.
- ...Dd5 | Elle ne menace rien de grave.

# offbeat-bird-autrement | S'il joue autre chose contre 1.f4 | ...c5, ...Cc6, ...Fg4, ...Ff5, et les coups sans ...d5.
@ f4 d5 Nf3 c5 | Il prend l'aile dame.
? e3/g3/d3 | Construis. | Un petit pion. | Fb5 devient possible dès que son cavalier sort.
> Nc6 | Et le voilà.
? Bb5 | Cloue, ou presque. | Le fou f1. | Un cavalier de moins pour garder e5 : c'est le même thème que dans l'ouverture Larsen.
> Bd7 | Il se prépare à reprendre.
? O-O/b3/Bxc6 | Roque. | Petit roque. | Puis b3, Fb2 et Ce5 : la case e5 est tenue par quatre pièces.
@ f4 d5 Nf3 Nc6 | Il pense à ...e5... qui n'est plus possible.
? e3/d4/g3 | Garde e5. | Un petit pion. | Fb5 et Ce5 sont dans l'air.
> Bg4 | Il attaque un de tes gardiens de e5.
? Bb5/Be2/d4 | Attaque le sien. | Le fou f1. | Fxc6 abîmerait ses pions. Fe2 est la version calme.
@ f4 d5 Nf3 Bg4 | Le fou sort aussitôt.
? e3/Ne5/g3 | Ouvre ton jeu. | Un petit pion. | Le cavalier n'est pas cloué tant que ton fou va en e2.
> Bxf3 | Il échange, un joueur sur quatre.
? Qxf3 | Reprends en te développant. | La dame. | La paire de fous, une dame active. Fe2, O-O, d3 et e4 : tout va bien.
@ f4 d5 Nf3 Nf6 e3 Bf5 | Le fou empêche e4 et Fd3.
? Be2/d3/g3/b3/d4 | Développe-toi autrement. | Le fou d'une seule case. | O-O, Ce5, d3 et g4 : son fou f5 peut servir de cible.
> e6 | Il se construit.
? O-O/Nh4/b3/d3/Ne5 | Roque. | Petit roque. | b3, Fb2, Ce5 : tu occupes e5, comme toujours.
@ f4 d6 | Sans ...d5, la case e4 est libre.
? e4/Nf3/d4 | Prends le grand centre. | Le pion e avance de deux cases. | Une Pirc ou une sicilienne où f4 est déjà joué. Rien ne t'oblige à rester dans la Bird.
> Nf6 | Il attaque e4.
? Nc3 | Protège. | Le cavalier dame. | Cf3, d4 : l'attaque des trois pions est en place.
@ f4 c5 | Encore sans ...d5.
? Nf3/e4/e3/g3 | Développe, e4 viendra. | Le cavalier roi. | S'il laisse passer e4, te voilà dans une sicilienne avec le plan f4.
> Nc6 | Il laisse passer.
? e4/e3/g3 | Alors ? | Le pion e avance de deux cases. | Fb5, O-O, d3, De1-h4 : l'attaque Grand Prix.
q Il joue 1...d6 ou 1...c5. À quoi penses-tu tout de suite ? | ...d5 est le seul coup qui empêche vraiment e4. S'il manque, le centre est libre.
+ À jouer e4
- À fermer par d4 et le Stonewall | Solide, mais tu te contentes de l'eau quand le vin est servi.

# offbeat-colle-autrement | S'il sort son fou : ...Fg4 et ...Ff5 | Le Colle ne marche pas toujours. c4 !
@ d4 d5 Nf3 Nf6 e3 Bg4 | Un joueur sur quatre. Fd3 et e4 ne feront plus peur : ton cavalier est cloué.
? c4/Be2/h3/Nbd2/Bd3 | Change de système. | Le pion c avance de deux cases. | Quand le fou c8 est sorti, l'aile dame est sans gardien. On y joue.
* g:d1b3 g:b3b7
> Bxf3 | Il échange.
? Qxf3 | Reprends. | La dame. | La paire de fous, et d5 attaqué deux fois.
> e6 | Il soutient d5.
? Nc3/cxd5 | Mets encore de la pression. | Le cavalier dame. | Fd3, O-O, et Td1 : tu as les deux fous et lui n'a pas de jeu actif.
@ d4 d5 Nf3 Nf6 e3 Bf5 | Il t'enlève la diagonale d3-h7.
? c4/Bd3 | Même réponse. | Le pion c avance de deux cases. | Db3 va viser b7. Si tu veux rester simple, Fd3 échange ce bon fou.
> e6 | Il est solide.
? Qb3/Nc3/cxd5 | Pique b7. | La dame. | b7 et d5 à la fois. Le même remède que contre toutes les sorties précoces de ce fou.
@ d4 d5 Nf3 Nf6 e3 Bf5 Bd3 Bxd3 | La version calme. Il échange.
? cxd3/Qxd3 | Reprends du pion, pour changer. | Le pion c. | Surprise : tu gardes e4, et la colonne c est ouverte. Db3, Cc3, Fd2, Tac1.
q Ton plan c3 et e4 attaque quoi, au fond ? | Si son fou c8 surveille cette diagonale, la batterie est morte avant d'être née. Passe à c4.
+ La case h7, par la diagonale du fou d3
- Le pion a7 | Aucune de tes pièces ne le regarde.

# offbeat-colle-autrement-2 | Colle : s'il joue autre chose | ...Cc6, ...g6, ...Fe7, ...c4 et 1...Cf6 sans ...d5.
@ d4 d5 Nf3 Nc6 | Un joueur sur cinq. Le pion c noir est bouché.
? c4/Bf4/e3/g3 | Profites-en. | Le pion c avance de deux cases. | Il ne peut soutenir d5 qu'avec ...e6. Le Colle attendra.
> dxc4 | Il prend, faute de mieux.
? d5/e3/e4/Nc3 | Avance sur le cavalier. | Le pion d continue. | Un temps, puis e4 et Fxc4 : tu as tout le centre.
@ d4 d5 Nf3 Nf6 e3 g6 | Son fou g7 et le pion g6 bouchent ta diagonale vers h7.
? c4/Bd3/b3/Be2/Nbd2 | Joue sur d5. | Le pion c avance de deux cases. | Le plan e4 est moins fort ici. Cc3, Db3, cxd5 : on travaille à l'aile dame.
> Bg7 | Il va roquer.
? Nc3/cxd5/Be2 | Presse d5. | Le cavalier dame. | Fe2, O-O, b4 ou Db3 : une Grünfeld calme, facile à jouer.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 Be7 | Sans ...c5, il ne te gêne pas.
? O-O/Nbd2/c4/b3 | Roque. | Petit roque. | Tu n'as même pas besoin de c3.
> O-O | Lui aussi.
? Nbd2/c4/b3/Ne5/Qe2 | Prépare e4. | Le cavalier dame. | Un seul coup de préparation : l'avantage de sa lenteur.
> b6 | Il prépare ...Fb7.
? e4/b3/Ne5/Qe2/c4 | Joue-le. | Le pion e avance de deux cases. | S'il attend encore, e5 chasse le cavalier de f6.
> dxe4 | Il prend.
? Nxe4 | Reprends. | Le cavalier. | Plus d'espace, un fou d3 grand ouvert, De2 et c3 à suivre. Le Colle comme dans un rêve.
@ d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 c4 | Il ferme et chasse ton fou.
? Bc2 | Reste sur la diagonale. | Une case en arrière. | h7 reste dans ton viseur. Et son centre ne bouge plus : c'est le moment de e4.
> b5 | Il court à l'aile dame.
? Nbd2/Qe2/O-O/e4/a4/b3 | Prépare e4. | Le cavalier dame. | Le pion c4 ne presse plus d4. e4 arrive sans gêne, puis e5 et l'attaque sur son roi.
@ d4 Nf6 | Il n'a pas encore joué ...d5.
? Nf3/c4 | Reste souple. | Le cavalier roi. | Tu verras bien s'il joue ...d5.
> g6 | Une est-indienne : le Colle n'a pas de cible ici.
? c4/Bf4/g3/Nc3/Bg5/Nbd2 | Prends un autre chemin. | Le pion c avance de deux cases. | Ou Ff4, comme dans le système de Londres. Le mur c3-e3 contre ...g6 ne menace rien.
q Quelle est la meilleure situation pour jouer le Colle ? | Avec ...e6 joué, son fou dort et ne garde pas la diagonale. C'est là que e4 frappe.
+ Quand il a joué ...d5 et ...e6, le fou c8 enfermé
- Quand il a joué ...g6 | Le pion g6 ferme justement la route vers h7.
- Contre n'importe quoi, les yeux fermés | Un système aide à bien commencer. Il ne remplace pas le regard.

# stonewall-autrement | Stonewall : s'il joue autre chose | ...Cc6 et ...e5, ...Ff5, ...Fg4, ...g6, ...c4.
@ d4 d5 e3 Nf6 Bd3 Nc6 | Il prépare ...e5, le seul coup qui casse ton mur.
? f4/Nf3 | Arrête ...e5. | Le pion f avance de deux cases. | Le mur se monte dans l'ordre que l'adversaire impose.
! c3 | ...e5 arrive aussitôt, et ton mur n'a plus de sens. D'abord f4 !
> Nb4 | Il veut ton bon fou.
? Nf3/Be2/Nc3/a3 | Laisse-le faire. | Le cavalier roi. | S'il prend en d3, reprends du pion c : tu gardes e4 et tu as une colonne ouverte.
@ d4 d5 e3 Bf5 | Il se place sur ta diagonale avant toi.
? c4/Bd3/Nf3 | Oublie le mur. | Le pion c avance de deux cases. | Le Stonewall sans la diagonale d3-h7, c'est une bouteille vide. c4 et Db3 visent b7.
> e6 | Il garde d5.
? Qb3/Nc3/cxd5/Nf3 | Pique b7. | La dame. | b7 et d5. Il doit jouer ...b6 ou ...Cc6, sans confort.
@ d4 d5 e3 Bf5 Bd3 Bxd3 | Ou l'échange : une petite surprise t'attend.
? Qxd3 | Reprends. | La dame. | Elle regarde b5 et f5.
> e6 | Naturel... et fautif.
? Qb5+ | Échec ! | La dame, dans le vide laissé par le fou c8. | Échec et attaque sur b7 : les deux ne se parent pas ensemble.
* g:b5e8 g:b5b7
> Nd7 | Il pare l'échec.
? Qxb7 | Cueille. | Le pion b7. | Un pion net. Ramène ta dame en a6 ou b3 avant qu'il ne l'enferme.
@ d4 d5 e3 Nf6 Bd3 Bg4 | Il attaque ta dame.
? f3/Ne2/Nf3 | Demande-lui où il va. | Un petit pas du pion f. | Ce n'est plus un Stonewall : f3 prépare e4, un vrai centre.
> Bh5 | Il garde la diagonale.
? c4/Ne2/Nh3/c3 | Frappe d5. | Le pion c avance de deux cases. | Encore une fois, le fou est loin de b7 et de d5. Cc3 et Db3 suivent.
@ d4 d5 e3 Nf6 Bd3 g6 | Le pion g6 ferme la route de h7.
? Nf3/f4/c4/b3 | Garde le choix. | Le cavalier roi. | Contre ...g6, l'attaque Tf3-h3 tape dans un mur. c4 te donne une partie plus saine.
> Bg7 | Il roque bientôt.
? c4/O-O/b3/Nbd2 | Joue au centre. | Le pion c avance de deux cases. | Cc3, O-O, Db3 : un gambit dame tranquille.
@ d4 d5 e3 Nf6 Bd3 c5 c3 c4 | Il chasse ton fou et ferme.
? Bc2 | Reste sur la diagonale. | Un pas en arrière. | Il ne presse plus d4. Ton centre est libre d'avancer.
> Nc6 | Il se développe.
? f4/Nf3/Nd2/Ne2 | Termine le mur. | Le pion f avance de deux cases. | Ou Cd2 et e4 : avec le centre fermé par ...c4, cette rupture est souvent encore meilleure.
q Quand le Stonewall est-il une mauvaise idée ? | La structure laisse un trou en e4. On ne l'accepte que si l'attaque sur h7 existe vraiment.
+ Quand son fou c8 est déjà dehors, ou qu'il a joué ...g6
- Quand il a joué ...e6 | Au contraire ! C'est là qu'il marche le mieux.
`,
);

export const WHITE_D4 = { london, queensGambit, catalan, english, reti, trompowsky, nimzoLarsen };
