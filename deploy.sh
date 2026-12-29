#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/home/ubuntu/projets/ED_SDI/App"
DOMAIN="ed-sdi.epac-uac-optica-chapter.bj"
WEB_ROOT="/var/www/ed-sdi"

cd "$APP_DIR"

git fetch origin main
git reset --hard origin/main

npm ci --silent
npm run build

sudo rm -rf "$WEB_ROOT"
sudo mkdir -p "$WEB_ROOT"
sudo cp -r dist/. "$WEB_ROOT/"
sudo chown -R ubuntu:www-data "$WEB_ROOT"
chmod -R 755 "$WEB_ROOT"

printf 'Deploiement termine pour %s a %s\n' "$DOMAIN" "$(date)"
