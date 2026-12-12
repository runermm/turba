#!/usr/bin/env bash
#
# TURBA: run the turba.no demo as a PRODUCTION build instead of `next dev`.
#
#   sudo bash scripts/demo-prod.sh          # build and switch to production mode
#   sudo bash scripts/demo-prod.sh --dev    # switch back to development mode
#
# Run it after setup-demo.sh. It builds next-app once (`next build`, about a
# minute) and adds a systemd drop-in that starts `next start` for the web app.
# The backend and worker stay as they are: their production mode demands
# database TLS and a key vault for messages, which the demo box does not have.
# Same ports, same Caddy, same database. Once it is on, setup-demo.sh rebuilds
# the web app itself on every update.
set -euo pipefail

APP_USER=turba
APP_DIR=/home/$APP_USER/turba
UNITS=/home/$APP_USER/.config/systemd/user
MODE="${1:-prod}"

if [ "$(id -u)" = "0" ]; then
  [ -f "$APP_DIR/scripts/demo-prod.sh" ] || { echo "$APP_DIR is not up to date: run  bash scripts/setup-demo.sh turba.no  first" >&2; exit 1; }
  exec sudo -iu "$APP_USER" env XDG_RUNTIME_DIR="/run/user/$(id -u "$APP_USER")" \
    bash "$APP_DIR/scripts/demo-prod.sh" "$@"
fi
[ "$(id -un)" = "$APP_USER" ] || { echo "run as root or as $APP_USER" >&2; exit 1; }

say() { printf '\n\033[1m==> %s\033[0m\n' "$*"; }
export NVM_DIR="$HOME/.nvm"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
NODE_BIN="$(dirname "$(command -v node)")"

if [ "$MODE" = "--dev" ]; then
  say "Back to development mode"
  rm -f "$UNITS/theta-dev-nextjs.service.d/turba-prod.conf"
  systemctl --user daemon-reload
  systemctl --user restart theta-dev-backend.service theta-dev-worker.service theta-dev-nextjs.service
  echo "  next dev is back. Run demo-prod.sh again to return to production mode."
  exit 0
fi

API_URL="$(sed -n 's/^Environment=NEXT_PUBLIC_API_URL=//p' "$UNITS/theta-dev-nextjs.service")"
[ -n "$API_URL" ] || { echo "could not read NEXT_PUBLIC_API_URL from theta-dev-nextjs.service; run setup-demo.sh first" >&2; exit 1; }

say "Building the web app (about a minute)"
cd "$APP_DIR/next-app"
NODE_ENV=production NEXT_PUBLIC_API_URL="$API_URL" NODE_OPTIONS=--max-old-space-size=3072 \
  "$NODE_BIN/node" node_modules/next/dist/bin/next build

say "Production mode for the web app"
mkdir -p "$UNITS/theta-dev-nextjs.service.d"
cat > "$UNITS/theta-dev-nextjs.service.d/turba-prod.conf" <<UNIT
# Written by scripts/demo-prod.sh. Remove it (demo-prod.sh --dev) to go back to next dev.
[Service]
Environment=NODE_ENV=production
ExecStart=
ExecStart=$NODE_BIN/node node_modules/next/dist/bin/next start
UNIT
systemctl --user daemon-reload
systemctl --user restart theta-dev-backend.service theta-dev-worker.service theta-dev-nextjs.service
sleep 5
systemctl --user --no-pager --lines=0 status theta-dev-nextjs.service | head -3

cat <<DONE

$(printf '\033[1m==> Turba runs in production mode\033[0m')
  Updates as before (as root, in /root/turba): git pull && bash scripts/setup-demo.sh turba.no
  (setup-demo.sh now rebuilds the web app too.)
  Back to development mode: bash scripts/demo-prod.sh --dev
DONE
