#!/usr/bin/env bash
# Quick preview of the code as it is now (server + web app), without the GitHub build:
# http://<GAMBITLAB_TEST_BIND>:4103/app/ (Tailscale only), data kept apart from test and production.
#   scripts/preview.sh          rebuild and restart (about one minute)
#   scripts/preview.sh --stop   stop it
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${GAMBITLAB_PREVIEW_DIR:-$HOME/.local/share/gambitlab-preview}"
UNIT=gambitlab-preview.service

if [[ "${1:-}" == "--stop" ]]; then
  systemctl --user stop "$UNIT"
  exit 0
fi

cd "$ROOT"
pnpm build:packages >/dev/null
pnpm --filter @gambitlab/server build >/dev/null

# Same layout as the repository, so the server finds its files; data/ stays between rebuilds
mkdir -p "$DIR/apps/server/data" "$DIR/apps/desktop/src-tauri"
rm -rf "$DIR/apps/server/dist" "$DIR/apps/server/site" "$DIR/apps/server/content"
cp -r apps/server/dist apps/server/site apps/server/content apps/server/package.json "$DIR/apps/server/"
cp CHANGELOG.md package.json "$DIR/"
for link in node_modules packages apps/server/node_modules apps/server/engines apps/desktop/src-tauri/binaries; do
  ln -sfn "$ROOT/$link" "$DIR/$link"
done
(cd apps/desktop && VITE_BASE=/app/ npx vite build --outDir "$DIR/apps/server/webapp" --emptyOutDir >/dev/null 2>&1)

mkdir -p "$HOME/.config/systemd/user"
cp scripts/gambitlab-preview.service "$HOME/.config/systemd/user/$UNIT"
systemctl --user daemon-reload
systemctl --user enable "$UNIT" >/dev/null 2>&1
systemctl --user restart "$UNIT"
echo "Aperçu relancé : http://$(grep -oP '^GAMBITLAB_TEST_BIND=\K.*' .env):4103/app/"
