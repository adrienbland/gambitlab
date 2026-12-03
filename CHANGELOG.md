# Nouveautés de GambitLab

Chaque version a sa section ici : elle devient la note affichée dans l'app au moment de la mise à jour.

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
