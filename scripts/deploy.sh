#!/usr/bin/env sh
# Despliegue a GitHub Pages (rama gh-pages) sin error HTTP 400
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

REMOTE="${DEPLOY_REMOTE:-$(git remote get-url origin)}"
BRANCH="gh-pages"

echo "→ Compilando..."
npm run build

echo "→ Publicando en rama ${BRANCH}..."
cd "$ROOT/build"

# Repo temporal solo con el build (evita problemas de gh-pages + buffer)
rm -rf .git
git init -q
git checkout -b "$BRANCH"
git add -A
git -c user.name="Yaco Deploy" -c user.email="deploy@yaco-adventure.local" \
  commit -q -m "deploy: GitHub Pages $(date -u +%Y-%m-%dT%H:%M:%SZ)"

# Buffer grande + HTTP/1.1 (mismo fix que git push a main)
git -c http.postBuffer=524288000 \
  -c http.version=HTTP/1.1 \
  push -f "$REMOTE" "${BRANCH}:${BRANCH}"

echo ""
echo "✓ Sitio publicado: https://alejandro-llanganate.github.io/yaco-adventure/"
echo "  (Activa Pages en GitHub: Settings → Pages → Branch: gh-pages)"
