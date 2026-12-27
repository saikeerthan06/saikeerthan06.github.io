#!/bin/sh
set -eu

cd "$(dirname "$0")"

case "$*" in
  up)
    if [ ! -x node_modules/.bin/astro ]; then
      pnpm install --frozen-lockfile
    fi
    exec pnpm dev --background
    ;;
  down)
    exec pnpm exec astro dev stop
    ;;
  *)
    echo "Usage: $0 up|down" >&2
    exit 2
    ;;
esac
