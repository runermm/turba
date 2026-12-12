#!/usr/bin/env bash
#
# TURBA: turn on real e-mail for the demo server, through Resend's HTTP API.
#
#   sudo bash scripts/demo-email.sh
#
# Before running: verify turba.no as a sending domain at resend.com (add the
# DNS records Resend shows at Domeneshop) and create an API key with
# "Sending access". The key is asked for without echo, so it never lands in
# shell history, and is written only to backend/.env (mode 600).
# setup-demo.sh keeps these settings on later runs.
set -euo pipefail

ENV_FILE=/home/turba/turba/backend/.env
[ "$(id -u)" = "0" ] || { echo "Run as root: sudo bash scripts/demo-email.sh" >&2; exit 1; }
[ -f "$ENV_FILE" ] || { echo "$ENV_FILE not found: run setup-demo.sh first" >&2; exit 1; }

read -rsp "Resend API key (re_...): " KEY; echo
case "$KEY" in re_*) ;; *) echo "That does not look like a Resend key (re_...)." >&2; exit 1;; esac

setkey() { # setkey NAME VALUE: replace or append in .env
  local name="$1" value="$2"
  if grep -q "^$name=" "$ENV_FILE"; then
    python3 - "$ENV_FILE" "$name" "$value" <<'PY'
import sys
path, name, value = sys.argv[1:]
lines = open(path).read().splitlines()
out = [f"{name}={value}" if l.startswith(name + "=") else l for l in lines]
open(path, "w").write("\n".join(out) + "\n")
PY
  else
    printf '%s=%s\n' "$name" "$value" >> "$ENV_FILE"
  fi
}

setkey THETA_EMAILS_ENABLED 1
setkey THETA_MAIL_TRANSPORT resend-api
setkey SMTP_PASSWORD "$KEY"
setkey THETA_EMAIL_FROM '"Turba <hei@turba.no>"'
setkey THETA_EMAIL_REPLY_TO hei@turba.no
chmod 600 "$ENV_FILE"; chown turba:turba "$ENV_FILE"

sudo -u turba XDG_RUNTIME_DIR="/run/user/$(id -u turba)" \
  systemctl --user restart theta-dev-backend.service theta-dev-worker.service
echo "E-mail is on. Check the worker log with:"
echo "  sudo -u turba XDG_RUNTIME_DIR=/run/user/\$(id -u turba) journalctl --user -u theta-dev-worker -n 50 | grep theta-mail"
