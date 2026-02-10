#!/usr/bin/env bash
set -e

echo "🚀 Starting Microgrow app..."

cd /d/Microgreens/microgrow

docker compose up --build
