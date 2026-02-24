#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:3000}"
MAX_CHECK="${2:-80}"

echo "[seo-guard] BASE_URL=$BASE_URL MAX_CHECK=$MAX_CHECK"

INDEX_URL="$BASE_URL/sitemap-index.xml"
echo "[seo-guard] Fetching $INDEX_URL"
INDEX_XML="$(curl -fsSL "$INDEX_URL")"

SITEMAPS=($(echo "$INDEX_XML" | grep -oE '<loc>[^<]+' | sed 's/<loc>//g'))

if [ "${#SITEMAPS[@]}" -eq 0 ]; then
  echo "[seo-guard] ERROR: No sitemaps found in sitemap-index.xml"
  exit 1
fi

echo "[seo-guard] Found ${#SITEMAPS[@]} sitemaps in index"

URLS=()
for S in "${SITEMAPS[@]}"; do
  echo "[seo-guard] Fetching sitemap: $S"
  XML="$(curl -fsSL "$S")"
  while read -r L; do URLS+=("$L"); done < <(echo "$XML" | grep -oE '<loc>[^<]+' | sed 's/<loc>//g')
done

UNIQ_URLS=($(printf "%s\n" "${URLS[@]}" | awk '!seen[$0]++'))

echo "[seo-guard] Total URLs in sitemaps: ${#UNIQ_URLS[@]}"

COUNT=0
FAIL=0

for U in "${UNIQ_URLS[@]}"; do
  [ "$COUNT" -ge "$MAX_CHECK" ] && break

  CODE="$(curl -s -o /dev/null -I -w "%{http_code}" "$U" || echo "000")"

  if [ "$CODE" -ge 400 ] || [ "$CODE" = "000" ]; then
    echo "[seo-guard] FAIL $CODE -> $U"
    FAIL=1
  else
    echo "[seo-guard] OK   $CODE -> $U"
  fi

  COUNT=$((COUNT+1))
done

[ "$FAIL" -eq 1 ] && { echo "[seo-guard] ERROR"; exit 1; }

echo "[seo-guard] PASS"
