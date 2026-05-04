#!/bin/bash
echo "🌱 Starting Complete Enhanced Sustainable Materials Platform..."

# Function to cleanup background processes
cleanup() {
    echo "Shutting down platform..."
    kill $(jobs -p) 2>/dev/null
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Start backend in background
echo "Starting backend..."
./start_enhanced_backend.sh &
BACKEND_PID=$!

# Wait for backend to start
echo "Waiting for backend to initialize..."
sleep 10

# Start frontend in background
echo "Starting frontend..."
./start_enhanced_frontend.sh &
FRONTEND_PID=$!

echo ""
echo "🎉 Enhanced Platform is starting up!"
echo "📊 Backend API: http://localhost:5001"
echo "🎨 Frontend App: http://localhost:3000"
echo "📚 Features: HMM, Consumer Insights, Digital Passports"
echo ""
echo "Press Ctrl+C to stop the platform"

# Wait for background processes
wait