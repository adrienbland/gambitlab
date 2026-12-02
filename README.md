# ♟️ GambitLab

**GambitLab** est un studio d'échecs desktop complet (**Windows** & **Linux**), conçu en **offline-first** avec **Tauri v2**, moteurs embarqués (**Stockfish 17** & **Maia 2**), **Coach IA multi-provider** et serveur **Multijoueur temps réel**.

---

## 🏗️ Architecture du Monorepo

| Chemin | Rôle |
| :--- | :--- |
| `apps/desktop` | Application native **Tauri v2** (Rust + React 19 + TypeScript + Vite) & **Mode Web Miroir (`:4101`)** |
| `apps/server` | Serveur **Fastify + WebSockets (`:4100`)** — Matchmaking, Glicko-2, Pendules autoritaires, Gateway IA |
| `packages/protocol` | Contrats partagés Client ↔ Serveur (Zod, profils `Elo × Playstyle`, événements WS) |
| `packages/chess-core` | Cœur logique échecs (`chessops`, Arbre de variantes `GameTree`, PGN/FEN, classification de coups) |
| `packages/ai-coach` | Adaptateur LLM unifié (Serveur ASUS Ollama/OmniRoute, Ollama local, BYOK chiffré) |
| `docker/` | Stack isolé `docker-compose.yml` (`server:4100` + PostgreSQL & Redis internes) |

## 🚀 Démarrage Rapide (Développement)

```bash
# 1. Copier la configuration d'environnement
cp .env.example .env

# 2. Installer les dépendances du monorepo
pnpm install

# 3. Compiler les packages partagés
pnpm -r --filter ./packages/* build

# 4. Lancer le Backend (:4100) et le Mode Web Miroir (:4101)
pnpm dev:server
pnpm dev:web
```

## 📜 Licences Moteurs Tiers
- **Stockfish** (embarqué uniquement en binaire sidecar séparé via protocole UCI `stdin/stdout`) : distribué sous licence **GNU GPLv3** ([official-stockfish/Stockfish](https://github.com/official-stockfish/Stockfish)).
- **Maia Chess / Maia 2** : distribué sous licence **MIT** ([CSSLab/maia2](https://github.com/CSSLab/maia2)).
