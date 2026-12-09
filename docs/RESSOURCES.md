# Ressources externes de GambitLab

Tout ce qui vient d'ailleurs que notre code : d'où ça vient, sous quelle licence, où c'est rangé, et à quoi ça sert.
À tenir à jour à chaque téléchargement. Les crédits visibles par les joueurs sont sur la page Licences du site (`apps/server/src/site.ts`).

Les fichiers bruts lourds ne vont **jamais** dans le dépôt : ils sont rangés dans `/home/snow/dev/gambitlab-resources/` (hors git) ; seule la sélection utile est intégrée.

## Déjà intégrées

| Ressource | Source | Licence | Où | Usage |
|---|---|---|---|---|
| Noms et lignes d'ouvertures (3 865 lignes) | github.com/lichess-org/chess-openings | CC0 | `packages/chess-core/src/openings-lichess.ts` (généré) | Nom de l'ouverture, coups « théoriques » (icône livre) |
| Pièces « cburnett » (Classique) | Colin M.L. Burnett, via chessground | GPL-2.0-or-later | paquet `chessground` | Style de pièces par défaut de chessground |
| Pièces Merida | Armando Hernandez Marroquin, via lichess-org/lila `public/piece` | GPL-2.0-or-later | `apps/desktop/public/pieces/merida/` | Style de pièces |
| Pièces Chessnut | Alexis Luengas, via Lichess | Apache-2.0 | `apps/desktop/public/pieces/chessnut/` | Style de pièces |
| Pièces Celtic, Fantasy, Spatial | Maurizio Monge, via Lichess | MIT | `apps/desktop/public/pieces/{celtic,fantasy,spatial}/` | Styles de pièces |
| Pièces Papercut | Nikolay Anzarov, via Lichess | CC BY 4.0 | `apps/desktop/public/pieces/papercut/` | Style de pièces |
| Pièces mpchess (Minimal) | Maxime Chupin, via Lichess | GPL-3.0-or-later | `apps/desktop/public/pieces/mpchess/` | Style de pièces |
| Polices Archivo et Inter (sous-ensemble latin, woff2) | Google Fonts (fonts.gstatic.com), téléchargées le 2026-12-04 ; brut dans `/home/snow/dev/gambitlab-resources/fonts/` | SIL Open Font License 1.1 | `apps/desktop/src/assets/archivo.woff2`, `inter.woff2` | Titres (Archivo) et texte (Inter) de la charte |
| Moteur Stockfish | stockfishchess.org | GPL-3.0 | `apps/desktop/src-tauri/binaries/` (hors git) | Analyse, bots, bilan |
| Poids Maia 1 (`maia-1100.pb.gz` à `maia-1900.pb.gz`, ~1,3 Mo chacun) | GitHub CSSLab/maia-chess, release v1.0, téléchargés le 2026-12-08 | GPL-3.0 | `apps/server/engines/maia/` (hors git, recopiés par le runner) | Bots humains (Maia) |
| Moteur lc0 v0.32.1 (CPU, Eigen) | Source GitHub LeelaChessZero/lc0 (tag v0.32.1), compilé le 2026-12-08 dans `debian:bookworm-slim` (script `~/dev/lc0-build/build.sh`), ~2 Mo | GPL-3.0 | `apps/server/engines/lc0` (hors git) | Fait jouer les poids Maia |
| Android command-line tools 17093898 (~172 Mo) | dl.google.com/android/repository, téléchargés le 2026-12-08 | Licence du SDK Android (à accepter par Adrien) | `~/Android/Sdk/cmdline-tools/latest` (zip dans `~/Android/dl/`) | App Android (Tauri) |
| Cibles Rust Android (aarch64, armv7, i686, x86_64) | rustup (static.rust-lang.org), 2026-12-08 | MIT / Apache-2.0 | `~/.rustup` | App Android (Tauri) |
| Three.js 0.187.0 (`three-0.187.0.tgz`, 4,8 Mo, empreinte vérifiée contre npm) | registry.npmjs.org, 2026-12-09, dépendance de dev du serveur ; brut aussi dans `~/dev/gambitlab-resources/three/` | MIT | Assemblé (seulement le nécessaire) dans `apps/server/site/v2-scene.js` par `scripts/build-site.mjs` | 3D du nouveau site (/v2) |

## Téléchargées, pas encore intégrées

| Ressource | Source | Licence | Où (brut) | Taille | Date | Prévu pour |
|---|---|---|---|---|---|---|
| Base des problèmes Lichess | https://database.lichess.org/lichess_db_puzzle.csv.zst | CC0 | `/home/snow/dev/gambitlab-resources/lichess/lichess_db_puzzle.csv.zst` | 311 Mo (compressé), 6 217 718 problèmes | 2026-12-04, version du 2026-12-01, sha256 `5ca83388981ff2f480ebc2e18f532bef820ec89312ec0583cd5c19a9d52ef12a` | Entraînement › Problèmes : du jour, classés, séries, thèmes ; niveaux de l'histoire |

Format du CSV : `PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags,DailyDate` (`DailyDate` : rempli pour les problèmes qui ont été « problème du jour » sur Lichess). Lecture : `zstd -dc lichess_db_puzzle.csv.zst | head`.
La FEN est la position **avant** le coup de l'adversaire ; le premier coup de `Moves` est joué par l'adversaire, le joueur cherche la suite.
**Intégrée (2026-12-04)** : `scripts/select-puzzles.py` en tire **70 000 problèmes** (2 800 par tranche de 100 points, de 400 à 2 900 ; populaires, joués souvent, niveau établi, critères assouplis aux deux extrémités) dans `apps/server/content/puzzles-v1.tsv.gz` (3,5 Mo, dans le dépôt), chargés par le serveur dans sa base au démarrage.

## À utiliser sans téléchargement

| Ressource | Accès | Licence | Prévu pour |
|---|---|---|---|
| Tables de finales Syzygy (7 pièces et moins) | API publique `https://tablebase.lichess.ovh`, via notre serveur (`apps/server/src/lichess.ts`, cache mémoire) | données libres | **Branché (0.7.22)** : verdict exact et meilleurs coups dans l'analyse |
| Explorateur des parties de maîtres | API publique `https://explorer.lichess.ovh/masters`, via notre serveur | données libres | **Branché (0.7.22)** : coups joués par les maîtres dans l'analyse |

## À ne pas reprendre

| Ressource | Pourquoi |
|---|---|
| Leçons et exercices d'entraînement de Lichess (`lila`, Learn / Practice) | Licence AGPL : les reprendre ferait passer GambitLab sous AGPL. On écrit nos propres cours. |
| Traductions de Lichess (noms des thèmes de problèmes, etc.) | Même dépôt AGPL : on traduit nous-mêmes les ~60 noms de thèmes. |
| Avatars et illustrations de Chess.com | Propriété de Chess.com : pas de copie, nos personnages sont à nous. |
