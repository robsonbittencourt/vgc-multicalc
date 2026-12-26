#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/../.."

data_files=(src/domain/data/moveset-data.ts src/domain/data/pokemon-moveset.ts src/domain/data/embedded-meta.ts)
backup="$(mktemp -d)"

restore() {
  for file in "${data_files[@]}"; do
    cp -p "$backup/$(basename "$file")" "$file"
  done
}

build() {
  npm run build && npm run meta-game-data
}

cp -p "${data_files[@]}" "$backup/"
trap 'restore; rm -rf "$backup"' EXIT

if npm run meta-embed && build; then
  exit 0
fi

echo "::warning::The published usage data could not be embedded. Building with the data of the repository."
restore
build
