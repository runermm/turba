#!/usr/bin/env bash
#
# TURBA: import your own LinkedIn posts onto your Turba profile wall.
#
#   sudo bash scripts/import-linkedin.sh <your e-mail on Turba> <LinkedIn export .zip or Shares.csv> [--run]
#
# Without --run it only shows what it would import. See
# backend/tools/import-linkedin/main.ts for the details.
set -euo pipefail

APP_DIR=/home/turba/turba
[ "$(id -u)" = "0" ] || { echo "Kjør som root: sudo bash scripts/import-linkedin.sh ..." >&2; exit 1; }
[ $# -ge 2 ] || { echo "Bruk: bash scripts/import-linkedin.sh <e-post på Turba> <LinkedIn-zip eller Shares.csv> [--run]" >&2; exit 1; }
EMAIL="$1"; INPUT="$2"; shift 2
[ -f "$INPUT" ] || { echo "Fant ikke filen $INPUT" >&2; exit 1; }

WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
case "$INPUT" in
  *.zip|*.ZIP)
    command -v unzip >/dev/null || apt-get install -y -qq unzip >/dev/null
    unzip -qo "$INPUT" -d "$WORK/zip"
    CSV="$(find "$WORK/zip" -iname 'Shares.csv' | head -1)"
    [ -n "$CSV" ] || { echo "Fant ingen Shares.csv i zip-filen. Bestill det store arkivet fra LinkedIn." >&2; exit 1; }
    ;;
  *) CSV="$INPUT" ;;
esac
cp "$CSV" "$WORK/Shares.csv"; chmod 755 "$WORK"; chmod 644 "$WORK/Shares.csv"

# The tool may be newer than the copy the services run from.
rsync -a "$(dirname "$0")/../backend/tools/import-linkedin/" "$APP_DIR/backend/tools/import-linkedin/"
chown -R turba:turba "$APP_DIR/backend/tools/import-linkedin"

cd "$APP_DIR/backend"
sudo -u turba node --env-file=.env --experimental-strip-types --no-warnings \
  tools/import-linkedin/main.ts --email "$EMAIL" --csv "$WORK/Shares.csv" "$@"
