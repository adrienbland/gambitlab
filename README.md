# GambitLab

Studio d'échecs pour Windows et Linux : bots, analyse, multijoueur et coach IA. L'app joue, analyse et enregistre **sans serveur** ; le serveur sert au multijoueur, à Chess.com et au coach.

## Fonctionnalités

- **Bots** : 400 à 3000 Elo, 7 styles de jeu, indices et reprise de coup.
- **Bilan de partie** : précision, coups expliqués en français, flèche du meilleur coup.
- **Multijoueur** : salle par code ou lien, pendules, revanche à deux, profil de l'adversaire.
- **Chess.com** : compte lié par pseudo, parties enregistrées, diagnostic sur plusieurs parties.
- **Coach IA** : répond à partir de faits calculés et vérifiés, jamais de mémoire.
- **Mises à jour** signées, proposées au lancement.

## Organisation

| Dossier | Rôle |
| :--- | :--- |
| `apps/desktop` | App Tauri v2 (Rust + React), et aperçu web pour le développement |
| `apps/server` | Serveur Fastify : multijoueur, Chess.com, coach, mises à jour |
| `packages/chess-core` | Règles, PGN, moteur partagé, bilan, styles de bots, faits pour le coach |
| `packages/protocol` | Types et schémas partagés entre l'app et le serveur |
| `packages/ai-coach` | Prompts et connexions aux modèles (serveur, Ollama local, clé API) |
| `docker` | Conteneur du serveur |
| `scripts` | Publication d'une version |

## Développer

Il faut Node 20+, pnpm 9 et, pour l'app, Rust avec les [prérequis Tauri](https://v2.tauri.app/start/prerequisites/).

```bash
cp .env.example .env
pnpm install
pnpm build:packages
pnpm dev:server    # port 4100
pnpm dev:web       # port 4101
pnpm dev:desktop   # app de bureau
```

Stockfish doit se trouver dans `apps/desktop/src-tauri/binaries/` (téléchargé par la CI lors d'une release).

Vérifier avant de commiter :

```bash
pnpm typecheck && pnpm test && pnpm build
```

## Serveur

```bash
docker compose -f docker/docker-compose.yml up -d --build server
```

Les données (salles, mises à jour publiées) sont dans `apps/server/data`, hors du dépôt.

## Publier une version

1. Monter la version (`apps/desktop/src-tauri/tauri.conf.json` et les autres fichiers), ajouter sa section dans [CHANGELOG.md](CHANGELOG.md), commiter sur `dev`.
2. Dans l'admin du site, section **Versions** : Construire, Mettre en test, Passer en production (ou « Construire et mettre en test » pour enchaîner les deux premiers ; « Arrêter la construction » coupe une construction et sa compilation GitHub). Revenir en arrière remet le serveur et le site.

L'admin ne fait que déposer une demande. `scripts/release-runner.mjs`, hors du conteneur, exécute ces actions fixes et rien d'autre. Pour l'installer :

```bash
cp scripts/gambitlab-releases.service ~/.config/systemd/user/
systemctl --user enable --now gambitlab-releases
```

La clé de signature (`~/.tauri/gambitlab.key`) ne va jamais sur GitHub : **la perdre empêche toute mise à jour automatique**.

## Branches

`dev` pour le travail courant. `main` contient le code de la version en production : « Passer en production » la met à jour et marque sa release comme la dernière sur GitHub. Commits au format [Conventional Commits](https://www.conventionalcommits.org/fr/).

## Licence

Free code signing provided by [SignPath.io](https://signpath.io), certificate by [SignPath Foundation](https://signpath.org) (mise en place en cours). Politique : [gambitlab.fr/signature-du-code](https://gambitlab.fr/signature-du-code).

GambitLab est distribué sous [GPL-3.0-or-later](LICENSE). Chaque version publiée est accompagnée de son code source (`--with-source`).

### Composants tiers

- [Stockfish](https://github.com/official-stockfish/Stockfish) : GPL-3.0, livré comme programme séparé.
- [chessground](https://github.com/lichess-org/chessground) et [chessops](https://github.com/niklasf/chessops) : GPL-3.0-or-later, intégrés à l'app.
