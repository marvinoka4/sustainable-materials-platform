#!/bin/bash

echo "🚀 Starting Sustainable Materials Platform Locally"
echo "=================================================="

# Clean up any existing processes
echo "🧹 Cleaning up existing processes..."
pkill -f enhanced_server 2>/dev/null || true
pkill -f demo_server 2>/dev/null || true

# Wait a moment
sleep 2

# Check MongoDB
echo "🗄️  Checking MongoDB..."
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    brew services start mongodb/brew/mongodb-community
    sleep 3
fi

# Start backend server
echo "🔧 Starting backend server..."
cd backend

# Use the original demo server (more reliable)
source venv/bin/activate
echo "Backend starting on http://localhost:5002"
python demo_server.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend..."
cd ../frontend

# Set API URL for frontend
echo "REACT_APP_API_URL=http://localhost:5002" > .env

# Start frontend
echo "Frontend starting on http://localhost:3000"
npm start &
FRONTEND_PID=$!

echo ""
echo "=================================================="
echo "✅ Application Started Successfully!"
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:5002"
echo "🗄️  MongoDB: mongodb://localhost:27017"
echo ""
echo "📊 Database: sustainable_materials_dev"
echo "📋 Materials: 26 outdoor-focused materials"
echo ""
echo "🛑 To stop: Press Ctrl+C or run ./stop_local_app.sh"
echo "=================================================="

# Keep script running
wait