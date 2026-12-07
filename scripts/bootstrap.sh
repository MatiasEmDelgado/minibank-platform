#!/usr/bin/env bash
set -euo pipefail

PARENT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
GITHUB_USER="MatiasEmDelgado"

REPOS=(
  "minibank-core-service"
  "minibank-frontend"
)

echo "Clonando repositorios hermanos en: $PARENT_DIR"

for repo in "${REPOS[@]}"; do
  TARGET="$PARENT_DIR/$repo"
  if [ -d "$TARGET" ]; then
    echo "✔ $repo ya existe en $TARGET"
  else
    echo "⬇ Clonando $repo..."
    git clone "https://github.com/$GITHUB_USER/$repo.git" "$TARGET"
  fi
done

echo "✅ Repositorios listos. Recordá copiar .env.example a .env en minibank-platform antes de levantar Docker Compose."