#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "Start Nexus AI"

if [ ! -f .env ]; then
    echo "Error: .env is missing. Please execute ./scripts/setup.sh first."
    exit 1
fi

echo "Start PostgreSQL and Keycloak..."

docker compose up -d --wait database keycloak

echo "Execute datenbase migrationen ..."

docker compose run --rm flyway

echo "Infrastruktur bereit!"
echo
echo "Start backend:"
echo "  cd backend && ./gradlew bootrun"
echo
echo "Start frontend (second terminal):"
echo "  cd frontend && npm run dev"
