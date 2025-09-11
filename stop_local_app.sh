#!/bin/bash

echo "🛑 Stopping Sustainable Materials Platform"
echo "=========================================="

# Kill backend processes
echo "Stopping backend servers..."
pkill -f demo_server 2>/dev/null || true
pkill -f enhanced_server 2>/dev/null || true

# Kill frontend processes  
echo "Stopping frontend..."
pkill -f "react-scripts start" 2>/dev/null || true
pkill -f "npm start" 2>/dev/null || true

# Wait a moment
sleep 2

echo "✅ All processes stopped"
echo "🗄️  MongoDB still running (use 'brew services stop mongodb/brew/mongodb-community' to stop)"