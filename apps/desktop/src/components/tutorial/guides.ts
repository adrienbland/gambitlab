/**
 * Written guides of the Tuto tab: one per feature, grouped by category. Pictures are real
 * screenshots of the app (public/tuto/*.webp); retake them when a screen changes a lot.
 */
export type GuideBlock =
  | { p: string }
  | { img: string; caption: string }
  | { steps: string[] }
  | { list: string[] }
  | { tip: string };

export interface Guide {
  id: string;
  title: string;
  /** One line under the title, also shown in the list */
  summary: string;
  blocks: GuideBlock[];
}

export interface GuideCategory {
  id: string;
  label: string;
  guides: Guide[];
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: "start",
    label: "Bien démarrer",
    guides: [
      {
        id: "overview",
        title: "GambitLab en bref",
        summary: "Ce que tu trouves sur l'accueil et dans la barre du haut.",
        blocks: [
          { img: "accueil", caption: "L'accueil : tes statistiques, tes modes, et les deux façons de jouer." },
          { p: "L'accueil rassemble tout ce qu'il faut pour lancer une partie :" },
          {
            list: [
              "En haut, ton bilan : victoires, nombre de parties et réussite (parties Chess.com comprises si ton compte est lié).",
              "« Mes modes » : les règles que tu as enregistrées, prêtes à jouer en un clic.",
              "« Contre un bot » et « Avec un ami » : les deux cartes pour lancer une partie.",
              "« Idées de modes » : des variantes connues (Chess960, Révolte paysanne...) à essayer.",
              "« Dernières parties » : un clic ouvre le résumé de la partie.",
            ],
          },
          { p: "La barre du haut mène aux autres écrans :" },
          {
            list: [
              "Jouer : l'accueil, avec la partie rapide.",
              "Entraînement : ce qu'il y a à revoir aujourd'hui, l'histoire, les cours, les problèmes et tes points faibles.",
              "Analyser : revoir une partie avec Stockfish ou explorer une position.",
              "Mes parties : tout ton historique, avec des filtres.",
              "À droite : tes amis, les nouveautés de chaque version, et ton avatar, qui ouvre ton menu (ta page, ton profil, les paramètres, l'aide et le son).",
            ],
          },
          { tip: "Le bouton « Retour » en haut à gauche ramène toujours à l'écran précédent." },
          { tip: "Envie de voir tout ça en vrai ? « Lancer la visite », en haut de cet onglet, fait le tour de l'app pas à pas sur les vrais écrans." },
        ],
      },
      {
        id: "account",
        title: "Ton compte GambitLab",
        summary: "Pourquoi un compte, comment se connecter, et ce que tu peux en faire.",
        blocks: [
          { img: "compte", caption: "La carte Compte, dans ton profil." },
          { p: "Le compte est gratuit et sans mot de passe : tu te connectes avec un compte que tu as déjà (GitHub aujourd'hui, Discord et Google bientôt)." },
          {
            list: [
              "Il faut un compte pour le coach IA, l'entraînement (problèmes), créer une salle et avoir des amis. Les bots et l'analyse marchent sans compte.",
              "Sans compte, tu peux toujours rejoindre la salle d'un ami avec son code et analyser tes parties.",
            ],
          },
          { steps: ["Ouvre ton menu (ton avatar en haut à droite), puis « Ma page » et « Modifier ma page ».", "Dans « Compte GambitLab », choisis comment te connecter.", "Accepte sur la page qui s'ouvre : tu reviens connecté dans le jeu."] },
          { p: "Une fois connecté, tu peux lier un deuxième service : si tu perds l'accès à l'un, tu te connectes avec l'autre. Tu peux aussi te déconnecter de tous tes appareils d'un coup, télécharger tes données ou supprimer ton compte." },
          { p: "Ton compte garde aussi ta sauvegarde : tes parties et leurs analyses, ton profil (pseudo, avatar, présentation, compte Chess.com) et tes réglages. Connecte-toi sur un autre appareil, ou après une réinstallation : tout revient tout seul, et chaque changement est envoyé quelques secondes après." },
          { tip: "GambitLab ne garde ni mot de passe ni adresse e-mail : seulement ton pseudo et l'identifiant du service choisi." },
        ],
      },
      {
        id: "profile",
        title: "Ton profil",
        summary: "Pseudo, avatar, présentation et statistiques.",
        blocks: [
          { img: "profil", caption: "Ton profil : ce que voient tes adversaires en multijoueur." },
          {
            list: [
              "Pseudo et avatar : une icône et sa couleur, ou ta propre photo si tu as un compte (« Ma photo »). Ils apparaissent sur l'échiquier, dans le résumé des parties et chez tes amis.",
              "Présentation et ouverture préférée : visibles quand un adversaire clique sur ton avatar.",
              "Tes statistiques GambitLab : parties, victoires, nulles, défaites.",
              "Compte Chess.com : entre ton pseudo pour récupérer tes dernières parties et tes classements, sans mot de passe.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "play",
    label: "Jouer",
    guides: [
      {
        id: "bot",
        title: "Jouer contre un bot",
        summary: "Choisir sa force, son style, la cadence et les aides.",
        blocks: [
          { img: "jouer-bot", caption: "La carte « Contre un bot », réglages ouverts." },
          {
            steps: [
              "Choisis la force du bot (en Elo) avec la barre.",
              "Choisis son style de jeu : Équilibré (joue comme un humain de ce niveau), Agressif, Défensif, Gambit, Piégeur, Positionnel, Technicien de finales, Chaotique...",
              "Choisis la cadence (« Sans » pour jouer sans pendule) et ta couleur.",
              "Clique sur « Jouer ».",
            ],
          },
          { p: "« Plus de réglages » ouvre le reste : une position de départ à toi (Chess960, une position créée sur l'échiquier, ou un FEN collé), les indices, la reprise de coup, le coach, la barre d'évaluation et la vitesse de réponse du bot." },
          { img: "partie-bot", caption: "Pendant la partie : indices, reprise, coach et la liste des coups." },
          {
            list: [
              "« Un indice » : une première fois, la pièce à jouer est entourée ; une deuxième fois, la flèche du coup apparaît.",
              "« Reprendre » : annule ton dernier coup (si la reprise est autorisée).",
              "« Abandonner » : termine la partie.",
              "« Demander au coach » : pose une question sur la position, ou choisis une suggestion.",
              "Au-dessus de l'échiquier, le bot te dit ce qu'il voit : « Attention, je menace ta dame », une fourchette, une pièce non défendue...",
            ],
          },
          { tip: "Une partie contre le bot non terminée t'attend sur l'accueil et dans Mes parties : tu la reprends là où tu l'as laissée, pendules comprises. La croix sur l'accueil abandonne la partie : elle compte comme perdue." },
        ],
      },
      {
        id: "friend",
        title: "Jouer avec un ami",
        summary: "Créer une salle, partager le code, rejoindre.",
        blocks: [
          { img: "salle", caption: "Une salle créée : le code à donner à ton ami." },
          {
            steps: [
              "Sur la carte « Avec un ami », choisis la cadence et ta couleur.",
              "Clique sur « Créer une salle » : un code à 4 chiffres apparaît.",
              "Envoie le code ou le lien (« Copier le code », « Copier le lien »).",
              "Ton ami entre le code dans « Rejoindre » : la partie commence.",
            ],
          },
          { p: "Rejoindre une salle ne demande pas de compte : n'importe qui peut jouer avec toi à partir du code. Si la salle a des règles spéciales, elles s'affichent avant d'entrer." },
          { p: "En fin de partie, chacun peut proposer une revanche. Clique sur l'avatar d'un joueur pour voir son profil." },
          { tip: "Si vous êtes amis sur GambitLab, tu peux aussi l'inviter directement depuis ta liste d'amis : il reçoit une fenêtre « Rejoindre »." },
        ],
      },
      {
        id: "gestures",
        title: "Gestes utiles sur l'échiquier",
        summary: "Coups en avance, flèches, cercles, promotion.",
        blocks: [
          {
            list: [
              "Glisse une pièce, ou clique-la puis clique la case d'arrivée.",
              "Coups en avance : joue pendant le tour de l'adversaire, ton coup part dès qu'il a joué. Tu peux en enchaîner plusieurs. Un clic droit, ou le bouton « Annuler » sous l'échiquier, les efface.",
              "Clic droit et glisser : dessine une flèche. Clic droit sur une case : la colore. Refais le même geste pour l'enlever. Ctrl, Maj et Alt changent la couleur.",
              "Chaque position garde ses flèches : elles se cachent au coup suivant et reviennent si tu recules. Un clic gauche sur l'échiquier les efface toutes.",
              "Promotion : choisis la pièce, ou active « Promotion automatique en dame » dans les paramètres.",
            ],
          },
          { img: "partie-bot", caption: "Une flèche dessinée au clic droit pour préparer son plan." },
          { tip: "Les coups en avance se désactivent dans Paramètres, onglet Partie." },
        ],
      },
      {
        id: "modes",
        title: "Mes modes et idées de modes",
        summary: "Enregistrer ses règles, les rejouer, essayer des variantes.",
        blocks: [
          { img: "modes", caption: "Un mode enregistré, épinglé." },
          { p: "Sous les cartes de jeu, « Enregistrer ces règles comme mode » garde tes réglages actuels sous un nom. Ils apparaissent dans « Mes modes »." },
          {
            list: [
              "Un clic sur le mode lance la partie avec ses règles.",
              "« Contre le bot » ou « Avec un ami » : le même mode contre l'autre adversaire.",
              "Épingler, renommer, dupliquer, supprimer : les petites icônes de la carte.",
            ],
          },
          { img: "idees-modes", caption: "Les idées de modes : des variantes prêtes à jouer." },
          { p: "« Idées de modes » propose des variantes connues : Chess960 (pièces mélangées au hasard), Révolte paysanne, Guerre des pions, Charge de cavalerie, parties à avantage... Chacune se joue contre le bot ou avec un ami, et peut être ajoutée à tes modes." },
          { tip: "« Créer sur l'échiquier » (dans « Plus de réglages ») ouvre un éditeur : ajoute, enlève et déplace les pièces pour inventer ta propre position de départ." },
        ],
      },
    ],
  },
  {
    id: "learn",
    label: "Apprendre",
    guides: [
      {
        id: "courses",
        title: "Les cours",
        summary: "Trouver un cours, le suivre, comprendre les réponses de Maître Aurèle.",
        blocks: [
          { p: "Entraînement › Cours réunit les ouvertures, les gambits, l'attaque, la défense, la tactique et les finales. Pas besoin de compte." },
          { img: "cours", caption: "Le catalogue : ton prochain cours, ton répertoire, la recherche et les filtres." },
          {
            steps: [
              "Cherche un cours par son nom (« caro ») ou par ses coups (« e4 c5 »), ou trie par niveau, camp ou avancement.",
              "Ouvre-le : l'idée de l'ouverture, ses leçons dans l'ordre, et de quoi t'entraîner.",
              "Dans une leçon, joue les coups demandés sur l'échiquier. Une erreur ne bloque jamais : Aurèle explique pourquoi, puis tu recommences.",
              "« Un indice » montre d'abord la pièce, puis la flèche.",
            ],
          },
          { img: "cours-lecon", caption: "Une leçon : la ligne jouée s'écrit au fur et à mesure, clique un coup pour y revenir." },
          {
            list: [
              "Les leçons « S'il joue autre chose » montrent quoi faire quand l'adversaire ne joue pas ce qui était prévu, à partir des coups des vrais joueurs.",
              "Un sceau rouge : la leçon est faite sans faute.",
              "Dans le résumé d'une partie, « Ton ouverture face au cours » dit à quel coup vous en êtes sortis, et quelle leçon relire.",
            ],
          },
        ],
      },
      {
        id: "repertoire",
        title: "Mon répertoire et la révision du jour",
        summary: "Garder tes ouvertures en mémoire, cinq minutes par jour.",
        blocks: [
          { img: "cours-page", caption: "La page d'un cours : l'étoile le met dans ton répertoire." },
          {
            steps: [
              "Ouvre un cours d'ouverture et mets-lui une étoile. Deux ou trois ouvertures suffisent : une avec les blancs, une contre 1.e4, une contre 1.d4.",
              "Fais ses leçons : leurs lignes entrent dans la révision dès le lendemain.",
              "Quand Aurèle a des lignes à te faire revoir, le bouton « Réviser » apparaît dans les cours et dans Entraînement.",
            ],
          },
          { p: "Une ligne réussie revient après 1, 3, 7, 16 puis 35 jours. Une ligne ratée recommence au début : elle revient le lendemain." },
          { tip: "12 lignes au plus par séance : mieux vaut un peu chaque jour." },
        ],
      },
      {
        id: "surprise",
        title: "La partie surprise",
        summary: "Jouer ton ouverture contre les coups des vrais joueurs.",
        blocks: [
          { img: "surprise", caption: "Une partie surprise : l'adversaire joue ce qui se joue vraiment, même les erreurs." },
          {
            steps: [
              "Ouvre un cours d'ouverture, puis « Partie surprise ».",
              "Joue 12 coups. Aurèle te prévient quand l'adversaire sort du cours, et donne la part des joueurs qui jouent ce coup.",
              "Si ton coup coûte cher, il t'arrête : reprends-le, ou continue.",
              "Le bilan dit qui a quitté le cours, tes erreurs, et la leçon à relire.",
            ],
          },
          { tip: "Pour une partie complète depuis la même position, choisis « Partie contre un bot » au même endroit." },
        ],
      },
    ],
  },
  {
    id: "analyse",
    label: "Analyser et progresser",
    guides: [
      {
        id: "summary",
        title: "Le résumé d'une partie",
        summary: "Niveau joué, ce qu'il faut retenir, moments forts et erreurs.",
        blocks: [
          { img: "resume", caption: "Le résumé : ton niveau joué, les chiffres clés et les conseils." },
          { p: "Clique une partie (sur l'accueil ou dans Mes parties) : Stockfish analyse chaque coup, puis le résumé s'affiche. Il est gardé sur ton appareil : la deuxième fois, il s'ouvre tout de suite." },
          {
            list: [
              "Niveau joué (estimé) : le niveau de jeu de tes coups dans cette partie, comparé à ton Elo Chess.com s'il est lié. C'est une estimation : regarde surtout la tendance.",
              "Meilleurs coups, erreurs et grosses erreurs : les chiffres clés, comparés à ceux de l'adversaire.",
              "Ce qu'il faut en retenir : quelques conseils tirés de la partie.",
              "Le fil de la partie : la courbe de tes chances de gain. Clique un moment pour le revoir.",
              "Par phase de jeu : ouverture, milieu de partie et finale, colorés selon ta précision.",
            ],
          },
          { img: "meilleurs-moments", caption: "Tes meilleurs moments, et pourquoi ils comptent." },
          { p: "« Tes meilleurs moments » montre tes plus beaux coups (coup brillant, erreur adverse punie, mat...) avec la raison. « Retravaille tes erreurs » liste les positions où tu t'es trompé, à rejouer comme des exercices." },
        ],
      },
      {
        id: "drills",
        title: "Rejouer tes erreurs",
        summary: "Retrouver le bon coup, avec des indices et la suite de Stockfish.",
        blocks: [
          { img: "erreurs", caption: "Une erreur à retravailler : la réponse reste cachée." },
          {
            steps: [
              "Clique sur « Rejouer » (ou « Tout rejouer ») : l'échiquier se place juste avant ton erreur.",
              "Cherche le meilleur coup et joue-le. Stockfish le vérifie et t'explique.",
              "Bloqué ? « Un indice » entoure la pièce à jouer, un deuxième indice en dit plus. « Voir la solution » montre la réponse.",
              "Une fois trouvé, la suite prévue par Stockfish se parcourt coup par coup avec les flèches.",
            ],
          },
          { img: "exercice", caption: "L'exercice : ton coup de la partie en rouge pâle, à toi de trouver mieux." },
          { img: "exercice-indice", caption: "Avec un indice : la pièce à jouer est entourée." },
          {
            list: [
              "Flèche verte : le meilleur coup.",
              "Rouge : ton essai. Rouge pâle : ton coup dans la partie.",
              "Bleue : la réponse de l'adversaire.",
            ],
          },
          { tip: "Le coach répond aussi pendant les exercices, sans dévoiler la solution tant que tu ne l'as pas trouvée." },
        ],
      },
      {
        id: "review",
        title: "L'analyse coup par coup",
        summary: "Marques des coups, flèches, erreur suivante, onglets.",
        blocks: [
          { img: "analyse", caption: "Un coup marqué « Erreur » : la marque est sur la pièce, la flèche est rouge." },
          { p: "Depuis un résumé, « Revoir coup par coup » ouvre la partie sur l'échiquier. Avance avec les boutons ou les flèches du clavier." },
          {
            list: [
              "Chaque coup reçoit une marque, comme sur Chess.com : brillant, excellent, meilleur coup, bon coup, imprécision, erreur, grosse erreur.",
              "La flèche du coup joué prend la couleur de son verdict (désactivable dans les paramètres).",
              "« Erreur suivante » saute directement au prochain coup à revoir.",
              "« Montrer le meilleur coup » affiche ce qu'il fallait jouer.",
              "La courbe sous le texte : clique dessus pour aller à un moment.",
            ],
          },
          { p: "En dessous, quatre onglets : Bilan (niveau joué et compte des coups de chaque camp), Coups (la liste et tes variantes), Coach, Moteur." },
        ],
      },
      {
        id: "variants",
        title: "Essayer tes propres coups",
        summary: "Jouer les deux camps pour tester une idée.",
        blocks: [
          { img: "variante", caption: "Une variante : jugée en direct, avec un bouton pour revenir." },
          { p: "En analyse, tu peux bouger les pièces des deux camps. Si tu joues un autre coup que celui de la partie, tu crées une variante :" },
          {
            list: [
              "Un bandeau « Variante » apparaît, avec le verdict de ton coup en direct.",
              "La marque et la couleur de la flèche suivent ce verdict.",
              "« Revenir à la partie » te ramène là où la variante a commencé.",
              "Tes variantes restent dans l'onglet Coups, sous le coup de la partie.",
            ],
          },
        ],
      },
      {
        id: "engine",
        title: "Le moteur (Stockfish)",
        summary: "Les meilleurs coups des deux camps et leur suite.",
        blocks: [
          { img: "moteur", caption: "La suite d'un coup en flèches numérotées." },
          {
            list: [
              "En haut : les 3 meilleurs coups du camp qui joue, avec ses chances de gagner.",
              "En dessous : les 3 menaces de l'autre camp, ce qu'il ferait s'il pouvait jouer maintenant.",
              "Survole un coup pour voir sa flèche sur l'échiquier.",
              "« Voir la suite en flèches » : la suite prévue, numérotée sur l'échiquier et écrite en toutes lettres.",
              "« Jouer ce coup » ou « Jouer la suite » : la joue sur l'échiquier pour continuer à explorer.",
            ],
          },
          { tip: "Le pourcentage, c'est la chance de gagner du camp indiqué si la suite est bien jouée des deux côtés." },
        ],
      },
      {
        id: "coach",
        title: "Le coach",
        summary: "Poser des questions sur une position.",
        blocks: [
          { img: "coach", caption: "L'onglet Coach : des suggestions, ou ta propre question." },
          { p: "Le coach explique la position en français. Ses réponses s'appuient sur Stockfish : il cite les coups réellement calculés, et le meilleur coup est rappelé à la fin." },
          {
            list: [
              "Choisis une suggestion (« Pourquoi ce verdict ? », « Quel est le plan ? »...) ou écris ta question.",
              "Quand il parle d'un coup ou d'une case, des flèches apparaissent sur l'échiquier.",
              "Il est disponible en partie contre le bot (si le coach est autorisé), en analyse et en exercice.",
            ],
          },
          { tip: "Dans Paramètres, onglet Coach IA, tu choisis qui répond : le serveur GambitLab, une IA installée sur ton PC, ou ta propre clé API." },
        ],
      },
      {
        id: "analyser-tab",
        title: "L'onglet Analyser",
        summary: "Choisir une partie, un PGN ou un plateau libre.",
        blocks: [
          { img: "analyser", caption: "L'accueil de l'onglet Analyser." },
          {
            list: [
              "Reprendre : la partie ou l'analyse en cours, là où tu l'avais laissée.",
              "Plateau libre : un échiquier vide de partie, pour jouer les deux camps et tester des idées.",
              "Coller une partie (PGN) jouée ailleurs, ou une position (FEN) à explorer. « Ouvrir un .pgn » fait de même avec un fichier.",
              "Une de tes parties : tes dernières parties, à analyser en un clic.",
            ],
          },
          { tip: "Pendant une analyse, « Changer de partie » (onglet Coups) ou « Retour » ramène à ce choix." },
        ],
      },
      {
        id: "games",
        title: "Mes parties",
        summary: "Ton historique, avec filtres et niveau joué.",
        blocks: [
          { img: "mes-parties", caption: "Mes parties, les plus récentes d'abord." },
          {
            list: [
              "Filtre par origine (Bot, Multi, Chess.com, Importée), ou cherche un adversaire ou une ouverture. Un clic sur « victoires », « nulles » ou « défaites » ne garde que celles-là.",
              "Le trait sous l'échiquier : vert pour une victoire, rouge pour une défaite, gris pour une nulle.",
              "En face du résultat : ton niveau joué, une fois la partie analysée.",
              "Une partie contre le bot en cours se reprend d'un clic.",
              "« Ouvertures » : tes résultats par ouverture, avec les blancs et avec les noirs, et le cours de chacune.",
            ],
          },
        ],
      },
      {
        id: "diagnostic",
        title: "Le diagnostic Chess.com",
        summary: "Tes points forts et faibles sur tes dernières parties.",
        blocks: [
          { img: "diagnostic", caption: "Entre un pseudo Chess.com pour lancer le diagnostic." },
          {
            steps: [
              "Entre ton pseudo Chess.com, ou celui de ton prochain adversaire pour préparer la partie. Si ton compte est lié dans ton profil, il est déjà rempli.",
              "Choisis le nombre de parties : Stockfish les analyse toutes.",
              "Lis les résultats : tes statistiques, tes ouvertures, tes phases de jeu, et les priorités chiffrées à travailler.",
              "« Rejoue tes erreurs » : les positions où tes parties ont basculé, en exercices.",
            ],
          },
          { tip: "Les variantes de Chess.com (Chess960, etc.) ne sont pas comptées : seules les parties classiques sont analysées." },
        ],
      },
    ],
  },
  {
    id: "friends",
    label: "Amis",
    guides: [
      {
        id: "add-friends",
        title: "Ajouter des amis",
        summary: "Ton code ami, les demandes, qui est en ligne.",
        blocks: [
          { img: "amis", caption: "Le panneau Amis : ton code et ta liste d'amis." },
          {
            steps: [
              "Ouvre le panneau Amis (l'icône des deux personnes, en haut à droite).",
              "Donne ton code ami à ton ami, ou entre le sien dans « Code de ton ami ».",
              "Il accepte la demande : vous voilà amis.",
            ],
          },
          { p: "Personne ne peut te trouver sans ton code. Sous chaque ami, tu vois s'il est en ligne, en partie ou hors ligne." },
        ],
      },
      {
        id: "messages",
        title: "Messages et invitations",
        summary: "Discuter, inviter à jouer, être prévenu.",
        blocks: [
          { img: "amis-message", caption: "Une conversation avec un ami." },
          {
            list: [
              "Bulle : écrire à un ami. Le chiffre orange compte les messages non lus.",
              "Épées : l'inviter à une partie. Il reçoit une fenêtre « Rejoindre » ou « Refuser ».",
              "Un nouveau message s'affiche dans une petite fenêtre en haut à droite : clique dessus pour répondre.",
              "Quand l'app est en arrière-plan, tu reçois une notification, et le nombre de non-lus apparaît sur la fenêtre et la barre des tâches.",
              "Tu peux signaler un message, bloquer quelqu'un ou le retirer de tes amis.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "settings",
    label: "Réglages et appareils",
    guides: [
      {
        id: "board-settings",
        title: "Personnaliser l'échiquier",
        summary: "Couleurs, pièces, aides visuelles, notation.",
        blocks: [
          { img: "parametres", caption: "Paramètres, onglet Échiquier." },
          {
            list: [
              "Échiquier : couleurs du plateau, 9 jeux de pièces (Net, Classique, Merida, Chessnut, Celtique, Fantaisie, Spatial, Papier, Minimal), coordonnées, coups possibles, dernier coup surligné, vitesse d'animation.",
              "Notation des coups : française (C, F, T, D, R) ou anglaise.",
              "Flèches : flèche du coup joué en analyse, flèches du coach, meilleur coup pendant l'analyse libre.",
              "Partie : style du bot par défaut, vitesse du bot, barre d'évaluation (et sa version calme contre les bots), commentaires du bot et leur bandeau, promotion automatique, coups en avance, confirmation avant d'abandonner.",
              "Son : activer ou couper les sons.",
            ],
          },
        ],
      },
      {
        id: "coach-settings",
        title: "Qui répond au coach",
        summary: "Serveur, IA sur ton PC, ou ta clé API.",
        blocks: [
          { img: "param-coach", caption: "Paramètres, onglet Coach IA." },
          {
            list: [
              "Le serveur GambitLab (recommandé) : rien à installer.",
              "Ollama installé sur ce PC : une IA qui tourne chez toi, sans rien envoyer sur Internet.",
              "Ma clé API (OpenAI, Groq, OpenRouter...) : ta clé n'est jamais enregistrée, il faut la ressaisir à chaque ouverture.",
              "Personne : uniquement Stockfish, sans texte de coach.",
            ],
          },
        ],
      },
      {
        id: "devices",
        title: "Tes appareils et sauvegardes",
        summary: "Retrouver tes parties sur un autre appareil.",
        blocks: [
          { img: "synchro", caption: "Ton profil : Mes appareils et le compte Chess.com." },
          { p: "Le plus simple : connecte-toi avec ton compte sur chaque appareil, tes parties, ton profil et tes réglages suivent tout seuls." },
          { p: "Sans compte, « Mes appareils » (dans ton profil) relie ton PC, ton téléphone ou la version web : tes parties et réglages sont copiés de l'un à l'autre, chiffrés." },
          {
            steps: [
              "Sur le premier appareil, active la synchronisation : une clé de secours et un QR code s'affichent. Garde la clé.",
              "Sur l'autre appareil, « Relier un appareil » : scanne le QR code ou colle la clé.",
            ],
          },
          { p: "Dans Paramètres, onglet Données : sauvegarder maintenant, télécharger une sauvegarde ou en restaurer une, remettre les réglages par défaut, effacer tes parties." },
          { tip: "La synchronisation demande l'app installée ou une connexion sécurisée (https)." },
        ],
      },
      {
        id: "updates",
        title: "Mises à jour et nouveautés",
        summary: "Comment l'app se met à jour.",
        blocks: [
          {
            list: [
              "L'app vérifie seule les mises à jour au lancement et te propose de les installer.",
              "Quand une version est obligatoire (le jeu en ligne a changé), l'app te le dit et se met à jour avant de continuer.",
              "L'icône étoile en haut à droite ouvre « Quoi de neuf » : ce qui a changé à chaque version.",
            ],
          },
        ],
      },
    ],
  },
];

export const ALL_GUIDES = GUIDE_CATEGORIES.flatMap((c) => c.guides.map((g) => ({ ...g, category: c.id })));
