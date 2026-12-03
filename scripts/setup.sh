#!/usr/bin/env bash

set -euo pipefail

# Work in Project-Main directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "Nexus AI Setup"

# Check conditions
for command in node npm docker; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "Error: $command is not installed."
        exit 1
    fi
done

if ! docker compose version >/dev/null 2>&1; then
    echo "Error: Docker Compose ist not available."
    exit 1
fi

echo "Conditions fulfilled."

# show Node-Version
echo "Node.js: $(node --version)"
echo "npm: $(npm --version)"

# prepare environment file
if [ ! -f .env ]; then
    if [ ! -f .env.example ]; then
        echo "Error: .env.example was not found."
        exit 1
    fi

    cp .env.example .env
    echo ".env was created from .env.example."
    echo "Please insert your local access data into .env."
    exit 1
fi

# start database and keycloak
echo "Start PostgreSQL and Keycloak..."
docker compose up -d --wait database keycloak

# execute database migrations
echo "Execute database migrations..."
docker compose run --rm flyway

# install frontend
echo "Install frontend-dependencies..."
npm --prefix frontend ci

# install backend
echo "Install backend-dependencies..."
./backend/gradlew -p backend build -x test

echo "Setup complete!"
echo "To start: ./scripts/start.sh"
