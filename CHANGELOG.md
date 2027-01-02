# Nouveautés de GambitLab

Chaque version a sa section ici : elle devient la note affichée dans l'app au moment de la mise à jour.

## [0.9.1] - 2027-01-02

### Corrigé
- **Cours sur téléphone** : une réponse ne paraît plus déjà choisie quand la question s'affiche. Le doigt laissait sa marque à l'endroit du dernier appui, partout dans l'app.
- **Leçon sur le roque** : une mauvaise réponse parlait du grand roque alors que la question portait sur le petit. Remplacée.
- **Explication après une réponse** : elle ne passe plus derrière le bouton Continuer sur iPhone.

## [0.9.0] - 2026-12-27

### Ajouté
- **Mes bots** : élève ton propre adversaire. Il naît au niveau 1 sans rien savoir, et grandit en jouant contre toi, jusqu'au niveau 100. Jusqu'à 12 bots, avec un nom, des répliques et une tête à composer : 78 personnages, 22 couleurs, 26 chapeaux et 25 accessoires.
- **Il te ressemble** : après chaque partie, il prend un peu de tes habitudes et de tes ouvertures, et ne refait plus les erreurs que tu as punies. Son empreinte, une fleur de pétales, montre ce qu'il est devenu, et son journal raconte chaque partie.
- **Duels et tournois** : envoie ton bot défier celui d'un ami, ou réunis jusqu'à huit bots. Parties en direct, classement, et chaque partie à revoir ou à analyser.
- **Envoyer son bot à un ami** : ton ami reçoit le défi et l'affronte quand il veut, pendant 7 jours. Le résultat arrive dans le journal de ton bot.
- **Ça compte ou pour le fun** : avant chaque partie avec un bot élevé, choisis si elle change quelque chose. Pour le fun, ni points, ni résultats, ni apprentissage. Le choix vaut contre toi, entre bots et chez tes amis.
- **Lumières du clavier** : si ton clavier est relié à GambitLab, il devient l'échiquier. Le dernier coup, l'échec, ton temps et la fin de partie s'allument sur les touches.

### Retiré
- **Parties classées en ligne** : il fallait beaucoup de joueurs en même temps pour trouver un adversaire. Les parties entre amis et les problèmes classés restent.

### Corrigé
- **Notes de version** : le gras s'affiche au lieu des étoiles.

## [0.8.2] - 2026-12-26

### Corrigé
- **Problèmes sur téléphone** : l'échiquier prend toute la largeur, et l'énoncé, Nyx, l'indice et la solution tiennent dessous sans faire défiler.
- **Revoir les coups sur téléphone** : les flèches coup précédent et coup suivant sont toujours visibles sous l'échiquier, en partie comme en analyse.
- **Leçons sur téléphone** : la barre du bas s'efface pour laisser la place au texte.

## [0.8.1] - 2026-12-26

### Corrigé
- **iPhone** : la barre du bas n'est plus trop haute quand GambitLab est ajouté à l'écran d'accueil. Si tu avais déjà l'icône, supprime-la puis ajoute-la de nouveau.

## [0.8.0] - 2026-12-24

### Ajouté
- **156 cours, 1 511 leçons** : 114 cours d'ouvertures avec les blancs et avec les noirs (Caro-Kann, sicilienne, française, est-indienne, Londres…), dont les gambits : Blackmar-Diemer, Evans, Smith-Morra, Stafford, Budapest, Englund, letton, éléphant, Cochrane, Halloween, Danois, Volga et bien d'autres.
- **S'il joue autre chose** : chaque ouverture montre quoi faire quand l'adversaire ne joue pas ce qui était prévu, à partir des coups que jouent vraiment les joueurs, avec les plans du milieu de partie, les pièges et des problèmes tirés de vraies parties.
- **16 cours d'attaque et 15 cours de défense** : voir la menace, les cinq réponses, le roi roqué, contre-attaquer, échec perpétuel, pat, forteresses, tenir une position perdue…
- **Partie surprise** : depuis un cours, joue contre les coups des vrais joueurs, bons ou mauvais. Maître Aurèle t'arrête sur une erreur nette et fait le bilan.
- **Mon répertoire** : mets une étoile sur tes ouvertures. Leurs lignes reviennent en révision après 1, 3, 7, 16 et 35 jours.
- **Ton ouverture face au cours** : le résumé d'une partie dit à quel coup vous êtes sortis du cours, et quelle leçon relire.
- **Mes parties › Ouvertures** : tes résultats par ouverture et par couleur.
- **Entraînement** : le programme du jour et tes sept derniers jours.
- **Analyser** : colle une position (FEN) ou une partie (PGN).
- **Trois titres** pour ceux qui finissent 120, 300 et 700 leçons.

### Changé
- **Cours** : catalogue avec recherche par nom ou par coups, filtres, page pour chaque cours, et un nouveau lecteur de leçons (ligne jouée, clavier, sceau des leçons sans faute).
- **Accueil, parties, analyse, profil et paramètres** plus clairs. Les paramètres ont un échiquier d'essai.
- **Noms des ouvertures** mieux traduits (« gambit du fou », « variante des quatre cavaliers »).
- **Tuto** : rubrique « Apprendre » et toutes les images refaites.

## [0.7.48] - 2026-12-23

### Corrigé
- **Coups en avance** : tous les coups que la pièce peut faire sont acceptés, pas seulement ceux déjà possibles. Tu peux prévoir une **reprise sur ta propre pièce**, une prise de pion en diagonale, ou un coup à travers une pièce qui va bouger. Les cases qui dépendent du coup adverse sont affichées plus discrètement.
- **Coups en avance en échec** : à ton tour, seuls les vrais coups possibles sont affichés.
- **Flèches comme sur Chess.com** : elles ne s'effacent plus toutes seules au bout de quelques secondes. Chaque position garde les siennes : elles se cachent quand un coup est joué et reviennent si tu recules. Un clic gauche sur l'échiquier les efface toutes. Clic droit et glisser : une flèche orange, en L pour le cavalier. Clic droit : une case rouge. Le même geste l'enlève. Ctrl, Maj et Alt changent la couleur. Avec des coups en avance, le clic droit les annule.

## [0.7.45] - 2026-12-10

### Sécurité
- **Site** : les navigateurs gardent en mémoire qu'il faut toujours passer en HTTPS (HSTS).
- **App installée** : une politique de sécurité du contenu (CSP) empêche tout script qui ne vient pas de l'app elle-même, comme la version web.
- **Serveur** : sauvegarde complète et vérifiée des données chaque nuit, sur un autre disque, avec alerte Discord si elle échoue.

## [0.7.44] - 2026-12-10

### Corrigé
- **Admin, Alertes** : les robots qui scannent le site (recherche de .env, WordPress, etc.) ne déclenchent plus d'alerte « vague d'erreurs » : seules comptent les erreurs vues par l'app et les vraies pannes du serveur.

### Ajouté
- **Site** : robots.txt et sitemap.xml, pour le référencement du nouvel accueil.

## [0.7.43] - 2026-12-09

### Changé
- **Site** : nouvel accueil sur gambitlab.fr, avec le fou du logo en 3D, la partie de Morphy commentée, les bots, l'histoire et les téléchargements. Bouton de compte, lien Aide, et tous les liens utiles en bas de page. L'ancien accueil reste quelque temps sur /ancien.

## [0.7.42] - 2026-12-09

### Changé
- **Admin, Alertes** : seulement Discord et Telegram (ntfy est retiré).

## [0.7.41] - 2026-12-09

### Ajouté
- **Admin, Alertes** : en plus de ntfy, les alertes peuvent partir sur **Discord** (lien de webhook d'un salon) et sur **Telegram** (un bot à toi), dont les notifications iPhone sont fiables. Chaque canal est facultatif, le lien et le jeton restent secrets (jamais renvoyés à la page), et le test passe par tous les canaux réglés.

## [0.7.40] - 2026-12-09

### Corrigé
- **Mises à jour** : une nouvelle version ne coupe plus personne en plein problème, en pleine partie, en plein cours ou dans un niveau de l'histoire. Elle est proposée sur l'accueil (bandeau, ou « Recharger » dans la version web), et ne devient obligatoire que lorsqu'une version change vraiment la façon dont l'app parle au serveur. Même dans ce cas, l'écran de mise à jour attend que tu aies fini. Les apps déjà installées en profitent dès maintenant.
- **Admin, Alertes** : impossible d'activer les alertes sans sujet (rien ne pouvait partir) ; étapes exactes pour l'iPhone, adresse publique du serveur ntfy, et un bouton pour passer par ntfy.sh si besoin.

## [0.7.39] - 2026-12-09

### Ajouté
- **Admin, Versions** : production, test, construction en cours avec son journal en direct, boutons construire / mettre en production / revenir en arrière / arrêter, notes de version, et les sauvegardes de la base, faites automatiquement avant chaque mise en production et chaque retour en arrière (plus un bouton « Sauvegarder maintenant »).
- **Admin, Modération** : messages signalés (classer, supprimer, voir l'auteur), messages de contact, blocages, photos, et un compteur « à traiter » dans le menu.
- **Admin, Erreurs** : regroupées par type, avec le nombre, les appareils, les versions concernées et la courbe par jour.
- **Admin, Visiteurs du site**, sans cookie ni traqueur : pages vues, visiteurs par jour, sites d'origine, téléchargements par système.
- **Admin, Alertes** sur téléphone avec ntfy (inscription, signalement, message de contact, vague d'erreurs, moteur en panne, connexions admin ratées), coupées tant qu'un sujet n'est pas choisi.
- **Admin, Contenu** : la base des 70 000 problèmes (recherche, aperçu de la solution, retirer un problème de partout), les problèmes du jour des semaines passées et à venir (en choisir un à la main), et la progression des joueurs dans les cours et l'histoire.

### Corrigé
- **Admin** : les étoiles de l'histoire étaient comptées à zéro sur la fiche des joueurs et dans l'historique.

## [0.7.37] - 2026-12-09

### Ajouté
- **Admin** : bouton Retour en haut de chaque page ; page **Appareils** avec toutes les installations vues depuis 30 jours, avec ou sans compte (nom choisi dans l'app, version, activité, parties en ligne, erreurs, adresses, blocage), et le détail de chacune ; Ctrl K cherche aussi les appareils (nom, identifiant, adresse).

### Corrigé
- **Admin** : l'effet des titres autour des avatars n'est plus coupé (affiché en grand sur la fiche, retiré des listes qui défilent).

## [0.7.36] - 2026-12-09

### Changé
- **Revue pas à pas** : les commentaires expliquent enfin pourquoi un coup est mauvais, à partir de la réponse de l'adversaire (« le cavalier arrive en g5, une case où il se fait prendre : Dxg5 », « ce coup laisse un mat immédiat », « en partant, le fou laisse la tour sans défense ») et de ce que le meilleur coup permettait (mat, fourchette, pièce gratuite, promotion). Les bons coups disent ce qu'ils font (prise, échec, menace, développement, roque), et les formulations changent d'un coup à l'autre. Les parties déjà analysées en profitent aussi.

## [0.7.35] - 2026-12-09

### Corrigé
- **Pré-coups** : les cases proposées pendant le tour de l'adversaire sont maintenant des anneaux gris, plus des points verts comme les vrais coups. Un pion ne propose plus ses diagonales vides ni la case devant lui quand elle est occupée, et plus aucun cadre n'apparaît sur tes propres pièces.

### Ajouté
- **Admin, le hub** : tableau de bord avec courbes (actifs, inscriptions, parties, synchros, modes, versions, plateformes, meilleurs classements), liste des comptes triable et filtrable, fiche complète de chaque joueur (parties rejouables, classements, histoire, cours, appareils, titres, amis, activité, historique de la sauvegarde avec restauration, note de l'admin, renommer, numéro, bloquer, exporter, supprimer), toutes les parties du serveur, journal de chaque action de l'admin, recherche Ctrl K. La politique de confidentialité le mentionne.

## [0.7.34] - 2026-12-09

### Ajouté
- **Cours plus longs** : 36 leçons gagnent 2 à 3 exercices de plus sur leur thème (de vrais problèmes Lichess, du plus facile au plus dur).
- **Trois nouveaux cours, 17 leçons** : « Tactiques en plus » (enfilade, échec à la découverte, double échec, pièce piégée, éliminer le défenseur, interférence), « Les mats célèbres » (Anastasia, l'Arabe, Boden, l'épaulette, le crochet, la queue d'aronde, l'Opéra) et « Finales en plus » (fous, cavaliers, dames, sous-promotion).

### Corrigé
- **Mode histoire** : en Difficile et en Maître, on pouvait tomber sur le même problème qu'en Normal, surtout avec un bon niveau. Chaque difficulté a maintenant son propre problème, nettement plus dur (environ +200 Elo d'une difficulté à l'autre), et les réserves de problèmes vont jusqu'à 2 900.

## [0.7.33] - 2026-12-09

### Changé
- **Site, ébauche /v2** : nouvelle transition. Au lieu de plonger dans le fou (trop flou de près), il s'ouvre en deux le long de sa couture, comme le logo, et révèle un cœur de marbre rouge qui s'éclaire. Les moitiés s'écartent, les touches s'envolent, les chaînes remontent, puis tout se fond dans l'encre.

## [0.7.32] - 2026-12-09

### Changé
- **Site, ébauche /v2** : le fou du logo est en marbre poli (blanc veiné d'un côté, noir veiné de l'autre) au lieu d'un aspect plastique. L'entaille rouge est en émail, la bague et le pied en argent vieilli comme les chaînes.

## [0.7.31] - 2026-12-09

### Corrigé
- **Site, ébauche /v2** : le fou du logo est maintenant lisse, même quand on plonge dessus (tête arrondie, bague et pied plus fins), et l'entaille rouge suit la courbe de la tête.

## [0.7.30] - 2026-12-09

### Changé
- **Site, ébauche /v2** : en faisant défiler, on plonge dans le fou du logo jusqu'à l'encre, au lieu de tout faire disparaître. Les chaînes pendent et se balancent, l'une porte la goutte rouge du logo. Les touches montrent toutes les pièces. La partie de l'Opéra se suit sur un échiquier plat, coup par coup, avec le coach. Logos des systèmes sur les téléchargements, et le nom en blanc et rouge comme dans l'app.

## [0.7.29] - 2026-12-09

### Changé
- **Site, ébauche /v2** : refaite en sombre et en vraie 3D, nette à toutes les tailles. Le fou du logo (moitié ivoire, moitié encre) au centre d'une orbite de touches laquées, des chaînes chromées, puis un échiquier en relief où de vraies pièces 3D jouent la partie de l'Opéra, expliquée coup par coup.

## [0.7.28] - 2026-12-09

### Nouveau
- **Site** : première ébauche du nouveau site, sur une page à part pour la tester (gambitlab.fr/v2, pas encore liée). Un anneau de cases en 3D qui devient un échiquier quand on fait défiler, la partie de l'Opéra de Morphy expliquée coup par coup, les sept adversaires, l'histoire et le téléchargement adapté à ton système.

## [0.7.27] - 2026-12-09

### Changé
- **Titres mythiques, encore plus beaux** : sur la page du joueur, la carte s'incline légèrement vers la souris et prend la lumière comme une carte holographique, la photo lévite au-dessus d'une ombre lumineuse, et le pseudo brille comme du métal poli, avec un reflet qui passe.

### Corrigé
- L'aura des titres n'est plus coupée par les cadres : sur la page du joueur, dans la liste d'amis et sur les petites photos (barre du haut, listes), où l'effet reste maintenant près de la photo.

## [0.7.26] - 2026-12-09

### Nouveau
- **Pseudo#numéro** : chaque joueur a un numéro après son pseudo (Garix#4821). Pour ajouter un ami, tape son pseudo et son numéro dans le panneau Amis : plus besoin de code. L'ancien code ami marche encore. Le tien s'affiche en haut du panneau Amis, avec un bouton pour le copier.
- **Règles des pseudos** : 3 à 20 caractères, lettres, chiffres, espace et _ - . ' seulement, sans mot réservé ni insulte. On peut changer de pseudo une fois tous les 30 jours (quitter « Joueur » est gratuit), et on garde son numéro quand c'est possible.
- **Comptes déjà créés** : chacun reçoit un numéro. Si ton pseudo ne respecte pas les règles, l'app te demande d'en choisir un nouveau (changement gratuit).
- **Nouveau titre !** : quand tu gagnes un titre, une fenêtre te l'annonce, avec son effet, et te propose de le porter tout de suite.

### Changé
- Le pseudo se change avec le bouton « Changer » de ton profil (vérifié pendant que tu tapes), et non plus en direct.

## [0.7.25] - 2026-12-09

### Corrigé
- **Parties en variante** : elles s'ouvrent dans l'analyse avec leurs vraies règles (Roi de la colline, Trois échecs, Horde) pour les rejouer coup par coup. Pas de bilan ni de moteur pour elles : Stockfish ne connaît pas ces règles.

## [0.7.24] - 2026-12-09

### Nouveau
- **Bots humains (Maia)** : coche « Bot humain » en choisissant ton bot (de 1 100 à 1 900 Elo). Il joue comme un vrai joueur de ce niveau, avec ses réflexes et ses erreurs : un réseau de neurones entraîné sur des millions de parties humaines (Maia, université de Toronto). Il tourne sur le serveur.
- **App Android** : première version de l'application pour téléphone Android (en test).

## [0.7.23] - 2026-12-09

### Nouveau
- **Parties classées en ligne** : dans Jouer, choisis une cadence (de 1+0 à 15+10) et GambitLab te trouve un adversaire de ton niveau. Un classement par catégorie (Bullet, Blitz, Rapide) monte ou descend après chaque partie, avec le système Glicko-2. Le **classement** des joueurs s'ouvre d'un clic (5 parties classées pour y entrer).
- **Variantes entre amis** : Roi de la colline (amène ton roi au centre), Trois échecs (trois échecs donnés et c'est gagné) et Horde (36 pions contre une armée). À choisir dans « Avec un ami ».
- **Exercices ciblés** : GambitLab regarde tes erreurs (parties analysées et diagnostic Chess.com) et te dit d'où elles viennent : mats ratés, fourchettes ratées, pièces laissées en prise... Un clic lance les problèmes du bon thème. Dans le résumé d'une partie et dans Problèmes › Mes erreurs.
- **Mini-parties dans les cours** : à la fin de « Mater avec la dame », « Mater avec la tour » et « Le roi devant le pion », tu joues pour de vrai contre le bot avec un objectif (mater ou faire une dame en un nombre de coups).
- **Histoire, étoile bonus à la précision** : sur six parties du chapitre (dont Lucien et la Comtesse), la 3e étoile demande une précision mesurée par Stockfish à la fin de la partie (70 à 80 %). La fenêtre de fin de partie affiche ta précision.

### Changé
- **Titres mythiques** : bien plus d'effet. Rayons de lumière qui tournent derrière la photo, une étincelle qui fait le tour du cadre, des ondes de choc, des scintillements, un reflet qui balaie la carte du profil, et un tampon « Mythique » à l'arrivée sur la page.
- L'aura de ton titre entoure aussi ta photo en haut de l'app.

## [0.7.22] - 2026-12-09

### Nouveau
- **Bots avec un visage** : les sept pensionnaires du domaine (Margaux la sommelière, Brutus le molosse, Dame Pétronille, Fripon le chat noir, Cyprien le bibliothécaire, Mère Agathe, Zéphyr le petit fantôme). Leur tenue change avec l'Elo (apprenti, confirmé, maître), leur visage suit la partie, et ils parlent chacun à leur façon.
- **Bots conseillés** : un plus faible, un à ton niveau, un plus fort et le bot du jour, à choisir en un clic.
- **Problèmes « Mes erreurs »** : chaque erreur et chaque gaffe de tes parties analysées devient un problème à refaire.
- **Analyse** : les tables de finales donnent le verdict exact avec 7 pièces ou moins, et les coups joués par les maîtres s'affichent dans l'ouverture (bases de Lichess).
- **Clic droit** (ou appui long sur téléphone) : sur une partie (résumé, reprendre, copier le PGN, supprimer), un ami (écrire, inviter, profil, retirer, bloquer) et un coup (y aller, copier la position, jouer d'ici contre le bot).
- **Histoire, mode Maître** : le cavalier empoisonné d'Odilon (le prendre coûte la 3e étoile), Lucien gagne 10 s par coup, la Comtesse commence avec une minute de plus.
- En histoire, ton adversaire a son portrait dans la barre de jeu.

### Corrigé
- **Site** : sur l'échiquier animé, au grand roque, la tour saute par-dessus le roi au lieu de glisser à travers lui (on aurait dit que le roi la prenait). Les cavaliers sautent aussi.

## [0.7.21] - 2026-12-09

### Nouveau
- **Titres** : 49 titres à gagner, du commun au mythique (battre un boss, finir l'histoire en Maître, tenir une série de problèmes du jour, atteindre un classement, battre un gros bot...). Clique sur la flèche à côté de ton titre, sur ta page, pour voir toute la collection par rareté et comment obtenir chaque titre. Les titres légendaires et mythiques brillent, et entourent ta photo de profil d'une aura, aussi en partie et dans la liste d'amis.
- **Effets de titre** : chaque titre légendaire et mythique a son propre effet. Brasier et foudre, tempête d'éclairs, couronne d'or et confettis, aurore boréale, améthyste, pluie de pétales, flamme bleue... Autour de la photo partout, et une vraie entrée quand on ouvre la page d'un joueur mythique (éclairs, onde de choc, braises).
- **Titres d'échecs** : Grand Maître (GM), Maître International (IM) et Maître National (NM), donnés après vérification.
- **Profils** : ta page et celles de tes amis montrent l'histoire (étoiles, niveaux, boss battus), les leçons terminées et la série de problèmes du jour.
- **Cours** : les 8 cours annoncés sont là. Bien commencer une partie, Finales de base, L'italienne et la française, Trouver un plan, Combinaisons, Structures de pions, Finales de tours, La prophylaxie : 47 leçons en tout.
- **Grimault** a une nouvelle règle, « La cave dans le noir » : pas de points de déplacement, pas de dernier coup, pas de barre d'évaluation. En Maître, même l'échec n'est plus signalé.

### Changé
- **Cours** : les sections se replient avec une flèche, et les leçons d'un cours aussi.
- **Quiz** : les réponses sont mélangées, et la bonne n'est plus la plus longue.
- **Compte** : la progression de l'histoire et des cours est gardée avec ton compte et suit tes appareils.

## [0.7.19] - 2026-12-09

### Corrigé
- **Bots** : ils jouent enfin à leur niveau. Avant, un bot à 1 100 jouait presque toujours le meilleur coup (jusqu'à 96 % de précision). Maintenant il fait les petites imprécisions et, de temps en temps, les vraies erreurs d'un joueur de son Elo. C'est mesuré avec Stockfish de 800 à 2 000.
- **Histoire** : en Difficile et en Maître, les problèmes sont toujours plus durs qu'en Normal (ils pouvaient être les mêmes).
- **Niveau joué** : l'estimation est moins tirée vers 1 200 quand la partie a assez de coups.

### Nouveau
- **Histoire** : la question de départ propose aussi « Je joue en compétition » (2 000).

## [0.7.18] - 2026-12-09

### Changé
- **Histoire** : la difficulté monte vraiment au fil du chapitre. Chaque monde démarre un peu plus haut, ses niveaux restent sous son boss, et le boss final est le plus fort. En Normal, le premier niveau est 300 points sous ton niveau, et le boss final 200 au-dessus.
- **Histoire** : pendant une partie contre un personnage, le haut de l'écran affiche le mode (Normal, Difficile, Maître) au lieu de l'Elo.
- **Problèmes classés** : ton classement bouge beaucoup plus sur tes premiers problèmes, pour arriver vite à ton vrai niveau (avant, tout le monde partait à 1 000 et montait lentement).

## [0.7.17] - 2026-12-09

### Nouveau
- **Histoire** : le chapitre 1, « Le domaine des Vespera ». Cinq mondes illustrés, 40 niveaux (problèmes, séries, parties, variantes) et six boss, chacun avec sa règle spéciale et son animation d'entrée. On joue en Normal, Difficile ou Maître, et les étoiles passent de l'ivoire au bleu puis au rose. Les adversaires s'adaptent à ton niveau.
- **Cours** : les leçons de Maître Aurèle. « Apprendre à jouer » compte 13 leçons et « Premières tactiques » 5, avec des exercices sur l'échiquier, des quiz et ta progression en pourcentage.
- **Problèmes** : on arrive directement sur un problème. Le mode, le thème, ton classement et ta flamme sont à côté du plateau.
- **Entraînement** : un nouvel accueil, avec l'histoire en vedette et ta progression partout.

## [0.7.15] - 2026-12-08

### Nouveau
- Le logo GambitLab remplace le cavalier des avatars par défaut.
- Problèmes : plateau beaucoup plus grand, flamme de série mise en valeur, 3 essais par problème du jour.
- Analyse : l'échiquier reste visible quand on fait défiler le panneau ; boutons pour afficher ou cacher les flèches.

### Corrigé
- Plus de points bleus ni de contours gris : les coups en avance ont les mêmes points que les coups normaux.
- Le niveau joué n'est plus gonflé quand la partie s'est décidée tôt (un bot 800 affichait 2450).
- Le coach sait qui a joué le dernier coup et parle de la position actuelle quand c'est l'adversaire qui a joué.

## [0.7.14] - 2026-12-04

### Nouveau
- Le site gambitlab.fr prend les couleurs et les polices de l'app : encre, ivoire et rouge.

## [0.7.13] - 2026-12-04

### Nouveau
- Nouvelle allure : encre, ivoire et rouge, titres en capitales, et un nouveau logo (le fou dans une goutte rouge) pour l'app, ses icônes et le site.
- Nouvelle barre du haut : Jouer, Entraînement, Analyser, Mes parties. Ton avatar ouvre ton menu : ta page, ton profil et ton compte, les paramètres, l'aide, la visite guidée et le son.
- Accueil réorganisé : une « Partie rapide » relance ta dernière partie contre le bot en un clic, ta partie en cours est juste à côté, et tes amis en ligne apparaissent dans « Avec un ami » avec un bouton « Défier ».
- Nouvel espace Entraînement : « Mes points faibles » (le diagnostic) y est rangé, en attendant les problèmes, les cours et l'histoire.
- En partie, les options (barre d'évaluation, barre calme, messages du bot, son) se replient sous « Options de la partie ».
- Les erreurs passent en jaune et orange, le rouge étant la couleur de l'app ; nouvel échiquier « Encre et ivoire » par défaut.
- Le Tuto a de nouvelles captures.
- **Problèmes** (Entraînement, avec un compte) : 70 000 problèmes tirés de vraies parties, avec Nyx la chauve-souris pour t'accompagner.
  - **Du jour** : 5 problèmes, les mêmes pour tout le monde, du plus facile au plus dur ; ta série de jours, et le classement du jour entre amis.
  - **Classés** : des problèmes à ton niveau qui font monter ou descendre ton classement problèmes.
  - **Contre la montre** (3 minutes, une erreur coûte 10 secondes) et **Survie** (3 vies), avec tes records.
  - **Par thème** : 47 thèmes en français (fourchette, clouage, mat en 2, finales de tours...).
  - Indice et solution à tout moment, et tes chiffres de problèmes sur ta page joueur et celle de tes amis.
- **Jouer contre les bots sans compte** : plus besoin de te connecter pour affronter un bot. Le compte reste nécessaire pour le coach IA, les problèmes, les salles et les amis.
- **Ma page** réunit tout : ce que voient tes amis, et le bouton « Modifier ma page » pour ton pseudo, ton avatar, ta photo, ton compte, Chess.com et la synchronisation.
- **Aide** : une page à part (menu de ton avatar), avec les guides illustrés et la visite guidée.
- **Le panneau Amis** s'ouvre à droite et décale la page au lieu de la recouvrir ; le bouton Amis ou la flèche le replient.
- **Retour** ramène à l'écran d'où tu viens ; les onglets du haut sont des points de départ.
- Connexion avec **Google** prête (le bouton apparaît dès que GambitLab est enregistré chez Google).

### Corrigé
- Les défaites s'affichent en vrai rouge, les avatars par défaut ne ressemblent plus à l'ancien logo, la fenêtre « Nouveautés » n'est plus transparente, et le menu de ton avatar ne s'ouvre plus avec une ligne déjà surlignée.
- Les petits échiquiers (dernières parties, modes, Mes parties) ont des cases nettes : leurs bords étaient crénelés et les pièces légèrement décalées.

## [0.7.12] - 2026-12-04

### Nouveau
- Profils : une vraie page par joueur. Pour un ami : sa présentation, son classement Chess.com, ses statistiques (points, précision moyenne, séries), ses résultats par type de partie, ses ouvertures les plus jouées et ses 30 dernières parties. Clique une partie pour voir son résumé et l'analyse, puis « Retour » pour revenir à sa page.
- « Voir ma page » dans Profil, pour voir la tienne comme tes amis la voient.
- Nouveau réglage dans Profil : « Montrer mes dernières parties à mes amis » (activé par défaut).

### Corrigé
- Les statistiques du profil ne comptent plus les parties en cours.
- La visite guidée s'affiche de nouveau : sa première bulle restait invisible et seul le fond assombri apparaissait.

## [0.7.10] - 2026-12-04

### Nouveau
- Mes parties, onglet Chess.com : trie tes parties classées et tes parties amicales (contre tes amis par exemple), et par cadence (bullet, blitz, rapide, correspondance). Les parties amicales portent une étiquette « Amicale ».

### Corrigé
- La croix de « Reprendre ta partie » sur l'accueil abandonne maintenant la partie : elle compte comme perdue au lieu de rester « En cours » dans Mes parties. Les parties déjà fermées ainsi sont terminées de la même façon.

## [0.7.9] - 2026-12-04

### Nouveau
- Coups théoriques (icône livre) : les coups connus de l'ouverture ne sont plus jugés, et le livre connaît environ 3 900 lignes (noms d'ouvertures plus précis, en français pour les plus courantes).
- Partie en ligne : revois les coups pendant la partie (boutons, flèches du clavier, clic sur un coup), avec un bandeau pour revenir à la position actuelle. Pareil contre le bot.
- Discussion pendant les parties en ligne, gardée d'une revanche à l'autre.
- Invitations : elles s'affichent dans la conversation (historique, encore valable ou non), et tu peux répondre « Jouer » ou refuser directement depuis ta liste d'amis.
- Les flèches des coups de cavalier sont tracées en L.
- « Sans les bots » dans Mes parties et l'onglet Analyser.
- Un aperçu des pièces à côté de chaque jeu, dans les paramètres.
- Une croix pour ne plus voir la proposition de reprendre une partie (elle reste dans Mes parties).
- Photo de profil : mets ta propre photo (si tu as un compte). Elle est recadrée, allégée et débarrassée de ses informations cachées (lieu, appareil).
- 7 nouveaux jeux de pièces : Merida, Chessnut, Celtique, Fantaisie, Spatial, Papier et Minimal.
- La visite guidée te fait jouer une petite partie d'essai contre le bot (sans compte, rien n'est enregistré) : ton premier coup, la réponse du bot, un indice.
- Les vraies photos Chess.com de tes adversaires dans Mes parties et le résumé.
- Défier un ami : tu choisis maintenant la cadence, ta couleur et la position (ou un de tes modes) avant d'envoyer le défi.
- Salle d'attente : invite tes amis directement depuis la salle que tu viens de créer.
- Profil de tes amis : clique sur leur avatar ou leur pseudo pour voir leur présentation, leur ouverture préférée et leurs statistiques.
- Le bot parle vraiment de la partie : « Attention, je menace ta dame », « Fourchette ! », « Ton fou n'est pas défendu »... dans un bandeau au-dessus de l'échiquier (réglable dans Paramètres, Partie).

### Corrigé
- Analyse : « Meilleur coup » seulement pour le coup de Stockfish (ou aussi bon) ; une fois la partie décidée, les coups ne sont plus tous « meilleurs ».
- Niveau joué beaucoup plus réaliste : seuls les coups joués avant que la partie soit décidée comptent, et l'échelle suit mieux les joueurs amateurs.
- Coups en avance : les cases proposées s'arrêtent à la première pièce rencontrée au lieu de traverser tout l'échiquier.
- Partie en ligne : le panneau de la salle se réduit une fois la partie lancée, avec des réglages rapides.
- Une salle introuvable (invitation expirée) affiche un message clair au lieu d'une page bloquée.
- Visite guidée : la bulle apparaît directement au bon endroit, le message du bot reste affiché jusqu'à « Suivant », le bouton d'indice est bien encadré, plus d'étape « joue un coup » en double.
- Barre d'évaluation contre les bots plus calme : calcul plus poussé, échelle plus douce, et les grands sauts sont vérifiés avant d'être affichés (réglable).
- Les évaluations provisoires de Stockfish (pendant qu'il affine sa recherche) ne sont plus prises pour de vraies évaluations.
- Linux : le son marche dans l'AppImage.
- Plus d'avertissement de sécurité dans la console de la version web.
- Ombre des pièces « Classique » plus nette.

## [0.7.8] - 2026-12-03

### Nouveau
- Ton compte garde maintenant tout : tes parties et leurs analyses, ton profil (pseudo, avatar, présentation, compte Chess.com) et tes réglages. Connecte-toi sur un autre appareil ou après une réinstallation, tout revient.

### Corrigé
- Admin : plus de déconnexion à chaque passage en production.

## [0.7.7] - 2026-12-03

### Nouveau
- Visite guidée à la première ouverture : l'app te montre pas à pas ses endroits importants, directement sur les vrais écrans, et te fait jouer ton premier coup d'analyse. Relançable depuis le Tuto.
- Tuto : un nouvel onglet dans les paramètres (ou le bouton « ? » en haut) avec un guide illustré pour chaque fonctionnalité, rangé par catégorie. « Suivant » te fait faire le tour complet de l'app.
- Moteur : les 3 meilleurs coups pour chaque camp (ceux du camp qui joue, et les menaces de l'autre). « Voir la suite en flèches » dessine la suite numérotée sur l'échiquier, et tu peux la jouer d'un clic.
- Messages d'amis : une petite fenêtre dans l'app, et le nombre de messages non lus sur la fenêtre et la barre des tâches.
- Modes perso : chaque mode se joue contre le bot ou avec un ami, quel que soit l'endroit où il a été créé.
- Ton avatar et celui de ton adversaire sur l'échiquier d'analyse et dans le résumé.
- Niveau joué aussi dans le bilan de l'analyse. Les cartes d'erreur parlent en phrases et en chances de gagner.
- « Retour » depuis une analyse ramène à l'onglet Analyser, qui propose de reprendre la partie en cours.
- Résumé de partie : « Niveau joué » estimé (comparé à ton Elo Chess.com s'il est lié) à la place du gros pourcentage de précision, et « Tes meilleurs moments » : tes meilleurs coups et pourquoi.
- Les cartes d'erreur ne montrent plus la réponse d'office : « Voir la réponse » quand tu veux. Les phases de jeu sont colorées selon ta précision.
- Analyse : la flèche du coup joué prend la couleur de son verdict. Tu peux jouer les coups des deux camps : un bandeau « Variante » te juge en direct et « Revenir à la partie » te ramène.
- Panneau Moteur expliqué : meilleur coup et choix suivants, chances de gagner, suite probable. Survole un coup pour voir sa flèche, clique pour le jouer.
- Onglet Analyser : une page d'accueil pour choisir une partie, un PGN ou le plateau libre, et un bouton « Changer de partie ».
- Le coach dessine des flèches pendant les exercices aussi.
- Mes parties et accueil : avatar de l'adversaire, contour vert/rouge selon le résultat, niveau joué des parties analysées, parties Chess.com comptées dans la bannière.
- Jouer contre les bots et créer une salle demandent maintenant un compte (gratuit, sans mot de passe). Sans compte, tu peux toujours rejoindre la salle d'un ami avec son code et analyser tes parties. Si tu essaies sans être connecté, une fenêtre te propose de te connecter, puis ta partie démarre.
- Idées de modes, sous les cartes de jeu : 14 variantes prêtes à jouer contre le bot ou avec un ami (Chess960, Révolte paysanne, Guerre des pions, Charge de cavalerie, Armée de fous, Duel de dames, parties à avantage, Bullet, Sans filet...), à garder dans Mes modes en un clic.
- Chess960 : une nouvelle position tirée au hasard à chaque partie.
- Compte GambitLab facultatif : connexion avec GitHub, sans mot de passe, depuis ton profil. Une fenêtre le propose à l'arrivée (« Plus tard » ou « Ne plus me le proposer »). Sur le site, la connexion ramène directement dans le jeu. Déconnexion de tous tes appareils, export et suppression du compte en un clic. Les amis, la présence en ligne et les invitations arrivent ensuite.
- Amis : ajoute un ami avec son code ami, vois qui est en ligne ou en partie, discute avec lui et invite-le à une partie en un clic (bouton Amis en haut). Blocage et signalement des messages.
- Compte : lie Discord ou Google à ton compte en plus de GitHub, pour ne jamais perdre l'accès.
- Éditeur de position : place, déplace et enlève les pièces sur un échiquier au lieu d'écrire un FEN.
- En tapant le code d'une salle, ses règles s'affichent avant de la rejoindre : mode, cadence, position, joueurs, place libre.
- Site : page « Signature du code » (installeur Windows signé avec SignPath Foundation, mise en place en cours).
- Historique Chess.com : les 50 dernières parties sont toujours récupérées, même si tu joues peu (jusqu'à 2 ans en arrière).

### Amélioré
- Diagnostic refait de A à Z : résultats et précision partie par partie, par phase, avec les Blancs et les Noirs, par cadence, tes ouvertures (score et évaluation après 10 coups), parties gagnantes non gagnées, pendule, et 3 priorités tirées de ces chiffres. Plus profond, sans texte inventé. Ton compte Chess.com lié est analysé sans retaper ton pseudo, et le dernier diagnostic reste affiché.
- Bilan de partie : le commentaire de chaque coup prend la couleur et la marque de son verdict.
- « Rejoue tes erreurs » devient un vrai exercice : Stockfish vérifie ton coup et l'explique (évaluation, réponse de l'adversaire, flèches), deux niveaux d'indice, la solution avec la suite prévue, réessayer et passer à l'exercice suivant.
- Clic molette sur l'échiquier : efface les flèches et cercles dessinés à la main.
- Résumé de partie : un clic sur une ancienne partie (accueil ou Mes parties) ouvre son résumé, avec ta précision face à ton adversaire, ce qu'il faut en retenir, le fil de la partie et ses moments clés, tes phases de jeu, et tes erreurs à rejouer.
- Exercices : ton coup de la partie s'affiche dès le départ (flèche et marque sur l'échiquier), et chaque coup (le tien, ton essai, le meilleur, la réponse adverse) a sa ligne colorée avec sa marque et son évaluation chiffrée. La suite prévue par Stockfish se rejoue sur l'échiquier, coup par coup. Le coach est à côté pour poser tes questions sur la position.
- Résumé de partie en clair (« le pion g2 avance en g3 », « au 6e coup ») et erreurs à retravailler en images : mini-échiquier avec ton coup en rouge et le bon en vert, ce qui s'est passé (prise manquée, pièce laissée en prise, mat manqué...) et tes chances avant et après.
- Une partie déjà analysée se rouvre instantanément, même après avoir redémarré l'ordinateur.
- Site : bouton compte en haut à droite et page « Mon compte » pour se connecter ou créer son compte depuis le site, sans passer par le jeu. Une fois connecté, ton initiale s'affiche, et tu es aussi connecté dans la version web du jeu.
- Mes parties refait : bilan en un coup d'œil, filtres par mode et résultat, parties rangées par période, cartes avec la position finale.
- L'accueil, Mes parties et le Diagnostic gardent leur position quand tu reviens en arrière.
- Notifications du système pour les messages, invitations et demandes d'amis quand l'app est en arrière-plan.
- Bilan de partie : chaque coup porte sa marque sur l'échiquier, comme sur Chess.com (★ meilleur coup, ✓ bon coup, ?! imprécision, ? erreur, ?? grosse erreur, !! coup brillant).

### Corrigé
- Les pièces prises affichées à côté des joueurs tiennent compte de la position de départ (variantes, parties à avantage).
- Site : le grand roque de la partie de Morphy envoyait le roi tout à gauche.
- Version web : le logo en haut à gauche ramène au site gambitlab.fr.
- Une partie Chess.com supprimée ne revient plus à la synchro suivante.
- Sur téléphone, la liste des parties ne coupe plus les noms des joueurs.
- Diagnostic : choisir 10 parties en analysait 20.
- Revenir en arrière sur un résumé de partie le laissait charger à l'infini.
- Diagnostic : une partie de variante Chess.com (par exemple 7 cavaliers au départ) bloquait Stockfish et faisait échouer tout le diagnostic avec « Timeout UCI ». Les variantes sont écartées, et une position que Stockfish ne sait pas lire est refusée tout de suite avec un message clair.

## [0.7.6] - 2026-12-03

### Nouveau
- « Quoi de neuf ? » : après chaque mise à jour, les nouveautés de toutes les versions installées depuis la dernière fois. Le bouton étincelle en haut à droite montre l'historique complet.
- Mes modes : enregistre tes règles (cadence, couleur, position, force du bot, coach, indices...) sous un nom et relance-les en un clic. Ton adversaire voit le nom du mode.
- Nulle automatique par triple répétition et par la règle des 50 coups.
- Codes de salle à 4 chiffres. Les anciens liens « GL-1234 » marchent toujours.
- Coups en avance, plusieurs à la suite : joue pendant le tour de l'adversaire, chaque coup part dès qu'il a répondu, tant qu'il reste légal. Clic droit ou « Annuler » pour tout effacer (désactivable dans les réglages).
- Bouton pour afficher ou masquer la barre d'évaluation pendant une partie contre un bot.

### Amélioré
- Une partie contre un bot reprise plus tard garde ses pendules.
- Le diagnostic de tes parties Chess.com est environ cinq fois plus rapide.
- « Rejoue tes erreurs » refait : chaque position s'affiche sur un échiquier, la solution reste cachée.
- Dans le bilan d'une partie, les boutons pour passer d'un coup à l'autre ne bougent plus.
- Le premier coup d'une partie ne fige plus l'écran.
- La fenêtre s'ouvre à la taille de ton écran, sans dépasser.
- Les mises à jour se trouvent aussi depuis un réseau qui bloque gambitlab.fr, et un message s'affiche si elles sont introuvables.

### Corrigé
- « Copier le lien » d'une salle donne un lien qui s'ouvre chez ton ami.
- Le bloc « Bonjour » n'a plus de liseré clair sur son bord gauche.
- « Le moteur ne répond pas » en pleine partie : un calcul bloqué ne bloque plus tout le serveur, et le coup du bot est redemandé automatiquement.
- Le diagnostic ne s'arrête plus sur « Timeout UCI ».
- La précision d'une partie reflète enfin les gaffes : calcul de Lichess (coups des positions tendues plus importants, chaque gaffe pèse lourd) et analyse plus profonde.
- Sur téléphone, la barre d'évaluation suit le côté de l'échiquier quand tu joues les Noirs.

### Sécurité
- Une version trop ancienne de l'app doit être mise à jour avant de jouer en ligne.
- Les limites anti-abus du serveur comptent par installation et non plus pour tout le monde à la fois.
- Les essais de codes de salle au hasard sont limités.

## [0.7.5] - 2026-12-03

### Amélioré
- Échiquier plus grand : il prend toute la place libre de la fenêtre.
- Pièces « Net » plus fines et moins massives.
- Lettres et chiffres des cases lisibles, dans le coin de chaque case.
- La bulle du bot s'affiche dans sa barre, sans prendre de hauteur.

## [0.7.4] - 2026-12-03

### Corrigé
- Un changement de pseudo est pris en compte tout de suite par le serveur, sans attendre une partie en ligne.

## [0.7.3] - 2026-12-03

### Amélioré
- Nouvelle adresse : GambitLab passe sur gambitlab.fr. L'ancienne adresse reste active pendant la transition, rien à faire de ton côté.

## [0.7.1] - 2026-12-03

### Amélioré
- En quittant le canal de test, l'app propose de revenir à la version des autres joueurs, sans perdre tes parties.
- Le site de test montre les versions en cours d'essai.

## [0.7.0] - 2026-12-03

### Nouveau
- Fenêtre de fin de partie sur l'échiquier : analyser, revanche, nouvelle partie.
- Nouvelles pièces « Net », plus grasses et lisibles, au choix avec les classiques.
- Canal de test, pour essayer les versions à venir.

### Amélioré
- Jeu sur téléphone : échiquier bord à bord, boutons sous le pouce, pièce agrandie sous le doigt.

## [0.6.0] - 2026-12-02

### Nouveau
- Synchronisation chiffrée entre tes appareils, avec un QR code et une clé de secours.
- Version web pour iPhone, iPad et Android.
- Réglages détaillés contre les bots et entre amis : cadence libre, couleur, position de départ, aides.
- Le coach montre ses conseils sur l'échiquier avec des flèches.
- Bouton « Retour » partout, qui suit aussi le bouton retour de la souris ou du téléphone.

### Amélioré
- Accueil plus vivant, avec un aperçu de tes dernières parties.
- Défilement net : chaque écran s'ouvre en haut et s'arrête vraiment en bas.

## [0.5.1] - 2026-12-02

### Nouveau
- Site de téléchargement avec notes de version, aide et pages légales.
- Formulaire de contact, code source publié sous licence GPL.
- Le serveur identifie chaque installation par un numéro aléatoire, pour repérer les abus.

## [0.5.0] - 2026-12-02

### Nouveau
- L'app joue, analyse et enregistre sans serveur : Stockfish est inclus.
- Mises à jour automatiques proposées au lancement.
- Profil, paramètres, et profil des adversaires visible en multijoueur.
- Compte Chess.com lié : tes dernières parties sont enregistrées.
- Coach IA pendant les parties contre un bot.
- Toutes les parties sont enregistrées, et une partie contre un bot peut être reprise.

### Amélioré
- Bilan de partie simplifié : coups en toutes lettres et flèches.
- Barre d'évaluation plus stable, plateau plus précis, revanche à deux.
- Reconnexion automatique en multijoueur.

### Corrigé
- Cases inversées sur certains plateaux, pendules, historique, lecture des fichiers PGN.

## [0.2.0] - 2026-12-02

- Première version jouable : bots, Stockfish, multijoueur par lien.
