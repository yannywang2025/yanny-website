#!/usr/bin/env bash
# Run from the project root after you can push to yannywang2025/yanny-website
# (e.g. `gh auth login` as yannywang2025, or add your machine’s account as collaborator)
set -euo pipefail
cd "$(dirname "$0")"

echo "==> Pushing main to origin…"
git push -u origin main

echo "==> Checking GitHub Pages…"
if gh api "repos/yannywang2025/yanny-website/pages" --jq .html_url 2>/dev/null | grep -q github.io; then
  echo "    Pages already configured."
else
  echo "    Enabling Pages (branch main, /)…"
  gh api "repos/yannywang2025/yanny-website/pages" -X POST \
    -f "source[branch]=main" -f "source[path]=/" -f "build_type=legacy"
fi

echo ""
echo "Done. Live URL (may take 1–2 min after first push):"
echo "    https://yannywang2025.github.io/yanny-website/"
