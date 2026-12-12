#!/usr/bin/env bash
#
# TURBA: set up the turba.no DEMO server on a fresh Ubuntu 24.04 VPS.
#
#   sudo bash scripts/setup-demo.sh turba.no
#
# Point the domain's A record (and www, if wanted) at this server FIRST:
# Caddy fetches a Let's Encrypt certificate and the setup checks the name.
#
# What it does: makes a `turba` user if run as root (the stack runs as systemd
# user units, never as root), copies this checkout to /home/turba/turba, runs
# Theta's own scripts/setup-dev-box.sh there (Postgres in Docker, backend,
# worker and Next.js, Caddy with HTTPS), and fills the database with the
# Norwegian demo data (backend/tools/seed-local). Demo logins:
# ingrid@turba.test (and kari@, lars@, ole@, sindre@, marit@) / turba-test-1234.
#
# It is a DEMO: made-up people, no e-mail until scripts/demo-email.sh, BankID not connected.
# Re-runnable. Add --reset-data to wipe and re-seed the demo data.
set -euo pipefail

DOMAIN="${1:?usage: setup-demo.sh DOMAIN [--reset-data]}"
RESET=0; [ "${2:-}" = "--reset-data" ] && RESET=1
SRC="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
APP_USER=turba
APP_HOME=/home/$APP_USER
APP_DIR=$APP_HOME/turba

if [ "$(id -u)" = "0" ]; then
  id "$APP_USER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$APP_USER"
  echo "$APP_USER ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/90-turba && chmod 440 /etc/sudoers.d/90-turba
  apt-get update -qq && apt-get install -y -qq git curl rsync dnsutils >/dev/null
  # Without lingering a user's units stop at logout; it also starts the user bus.
  loginctl enable-linger "$APP_USER"
  if [ "$SRC" != "$APP_DIR" ]; then
    mkdir -p "$APP_DIR"
    rsync -a --delete --exclude node_modules --exclude backend/.env --exclude backend/var "$SRC/" "$APP_DIR/"
    chown -R "$APP_USER:$APP_USER" "$APP_DIR"
  fi
  # A fresh login-like environment, so systemctl --user finds the user bus.
  exec sudo -iu "$APP_USER" env XDG_RUNTIME_DIR="/run/user/$(id -u "$APP_USER")" \
    bash "$APP_DIR/scripts/setup-demo.sh" "$@"
fi

cd "$SRC"
say() { printf '\n\033[1m==> %s\033[0m\n' "$*"; }

say "The Theta dev-box setup, for https://$DOMAIN"
bash scripts/setup-dev-box.sh "$DOMAIN"

# setup-dev-box.sh installs Node and pnpm through nvm in its own process; load them here too.
export NVM_DIR="$HOME/.nvm"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
NODE_BIN="$(dirname "$(command -v node)")"
export PATH="$NODE_BIN:$PATH"
command -v pnpm >/dev/null 2>&1 || corepack enable >/dev/null 2>&1 || true
command -v pnpm >/dev/null 2>&1 || { echo "pnpm not found after setup-dev-box.sh" >&2; exit 1; }

say "Demo settings"
cd backend
sed -i "s#^THETA_LOCAL_TIME_ZONE=.*#THETA_LOCAL_TIME_ZONE=Europe/Oslo#" .env
grep -q '^THETA_EMAIL_FROM=' .env && sed -i 's#^THETA_EMAIL_FROM=.*#THETA_EMAIL_FROM="Turba <hei@turba.no>"#' .env

say "Norwegian demo data"
set -a; . ./.env; set +a
if [ "$RESET" = "1" ]; then
  pnpm db:seed:reset
elif [ "$(psql "$DATABASE_ADMIN_URL" -At -c "select count(*) from users where email like '%@turba.test'" 2>/dev/null || echo 0)" = "0" ]; then
  pnpm db:seed
else
  echo "  demo data already there (use --reset-data to start over)"
fi
cd "$SRC"
if [ -f "$HOME/.config/systemd/user/theta-dev-nextjs.service.d/turba-prod.conf" ]; then
  say "Production mode is on (scripts/demo-prod.sh): rebuilding the web app"
  API_URL="$(sed -n 's/^Environment=NEXT_PUBLIC_API_URL=//p' "$HOME/.config/systemd/user/theta-dev-nextjs.service")"
  (cd next-app && NODE_ENV=production NEXT_PUBLIC_API_URL="$API_URL" NODE_OPTIONS=--max-old-space-size=3072 \
    node node_modules/next/dist/bin/next build)
fi
systemctl --user daemon-reload
systemctl --user restart theta-dev-backend.service theta-dev-worker.service theta-dev-nextjs.service

cat <<DONE

$(printf '\033[1m==> Turba demo is at https://%s\033[0m' "$DOMAIN")
  Log in as ingrid@turba.test with the password turba-test-1234.
  Update later (as root, in /root/turba):  git pull && bash scripts/setup-demo.sh $DOMAIN
  Restart the web app:  sudo -u turba XDG_RUNTIME_DIR=/run/user/\$(id -u turba) systemctl --user restart theta-dev-nextjs
DONE
