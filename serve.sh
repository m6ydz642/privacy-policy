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
echo "  앱 소개 (KO)  http://localhost:${PORT}/nback/intro/"
echo "  앱 소개 (EN)  http://localhost:${PORT}/nback/intro/en/"
echo "  개인정보 (KO) http://localhost:${PORT}/nback/"
echo "  개인정보 (EN) http://localhost:${PORT}/nback/en/"
echo ""
echo "종료: Ctrl+C"
exec npm run dev -- --host --port "$PORT"