#!/bin/bash

# Simple Demo Start Script
# No MongoDB required - uses in-memory database

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${GREEN}🌱 Starting Sustainable Materials Platform Demo${NC}"
echo "=================================================="

# Check if we're in the right directory
if [ ! -f "backend/demo_server.py" ]; then
    echo "Please run this script from the project root directory"
    exit 1
fi

# Start backend
echo -e "${YELLOW}Starting backend server on port 5002...${NC}"
cd backend

# Create and activate virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install minimal requirements if needed
if ! python -c "import flask" 2>/dev/null || ! python -c "import flask_cors" 2>/dev/null; then
    echo "Installing demo requirements..."
    pip install -r requirements-demo.txt
fi

# Start backend in background
python demo_server.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 2

# Check if backend is running
if curl -s http://localhost:5002/health > /dev/null; then
    echo -e "${GREEN}✅ Backend running at http://localhost:5002${NC}"
else
    echo "❌ Backend failed to start"
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi

# Start frontend
echo -e "${YELLOW}Starting frontend...${NC}"
cd ../frontend

# Create environment file for demo
echo "REACT_APP_API_URL=http://localhost:5002" > .env

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "Checking for new dependencies..."
    npm install --silent
fi

echo -e "${BLUE}Opening browser...${NC}"
echo ""
echo -e "${GREEN}🎉 Demo is ready!${NC}"
echo "Backend API: http://localhost:5002"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"

# Cleanup function
cleanup() {
    echo -e "\n${YELLOW}Stopping servers...${NC}"
    kill $BACKEND_PID 2>/dev/null || true
    exit 0
}

trap cleanup EXIT INT TERM

# Start frontend (this will block)
npm start