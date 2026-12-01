#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT="${PORT:-5173}"

cd "$ROOT"

if [[ ! -d node_modules ]]; then
  echo "Installing dependencies (first run)..."
  npm install
fi

echo "Local dev server:"
echo "  앱 소개       http://localhost:${PORT}/nback/intro/"
echo "  개인정보 처리 http://localhost:${PORT}/nback/"
echo ""
echo "종료: Ctrl+C"
exec npm run dev -- --host --port "$PORT"