#!/bin/bash
# Start Connect Autonomous Operations Engine locally
# Requires: Node 22+, SNOWFLAKE_PASSWORD env var for live data (optional)

export PATH="$HOME/.nvm/versions/node/v22.22.2/bin:$PATH"

cd "$(dirname "$0")"

echo ""
echo "  ╔══════════════════════════════════════════════╗"
echo "  ║   Connect · Autonomous Operations Engine    ║"
echo "  ╚══════════════════════════════════════════════╝"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Set default env
export SNOWFLAKE_ACCOUNT="${SNOWFLAKE_ACCOUNT:-SFSENORTHAMERICA-POLARIS1}"
export SNOWFLAKE_USER="${SNOWFLAKE_USER:-nthomas}"
export SNOWFLAKE_WAREHOUSE="${SNOWFLAKE_WAREHOUSE:-compute_wh}"
export SNOWFLAKE_ROLE="${SNOWFLAKE_ROLE:-accountadmin}"

echo "  Mode: ${SNOWFLAKE_PASSWORD:+LIVE (Snowflake connected)}${SNOWFLAKE_PASSWORD:-DEMO (mock data)}"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3001"
echo "  WebSocket: ws://localhost:3001/ws"
echo ""

# Run both frontend and backend
npx concurrently \
  --names "VITE,SERVER" \
  --prefix-colors "cyan,magenta" \
  "npx vite --port 5173" \
  "npx tsx --watch server/index.ts"
