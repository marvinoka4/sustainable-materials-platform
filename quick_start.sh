#!/bin/bash

# Quick Start Script for Sustainable Materials Platform
# This version works without MongoDB for immediate testing

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}🌱 Sustainable Materials Platform - Quick Start${NC}"
echo "=================================================="
echo -e "${YELLOW}This version uses in-memory database for immediate testing${NC}"
echo ""

# Check Python
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python 3 not found. Please install Python 3.9+${NC}"
    exit 1
fi

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Prerequisites check passed${NC}"
echo ""

# Setup backend
echo -e "${YELLOW}Setting up backend...${NC}"
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install only essential packages for quick start
echo "Installing essential Python packages..."
pip install --quiet Flask==2.3.3 Flask-Cors==4.0.1 pandas numpy statsmodels sympy

echo -e "${GREEN}✅ Backend setup complete${NC}"

# Start backend in background
echo -e "${YELLOW}Starting backend server...${NC}"
python simple_setup.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Check if backend is running
if curl -s http://localhost:5000/health > /dev/null; then
    echo -e "${GREEN}✅ Backend running at http://localhost:5000${NC}"
else
    echo -e "${RED}❌ Backend failed to start${NC}"
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi

# Setup frontend
echo -e "${YELLOW}Setting up frontend...${NC}"
cd ../frontend

# Install frontend dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing Node.js dependencies..."
    npm install --silent
fi

# Create environment file
echo "REACT_APP_API_URL=http://localhost:5000" > .env

echo -e "${GREEN}✅ Frontend setup complete${NC}"

# Start frontend
echo -e "${YELLOW}Starting frontend server...${NC}"
echo -e "${BLUE}This will open your browser automatically...${NC}"
echo ""

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}Shutting down servers...${NC}"
    kill $BACKEND_PID 2>/dev/null || true
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup EXIT INT TERM

# Start frontend (this will block)
npm start

# This line will only be reached if npm start exits
echo -e "${GREEN}✅ Quick start completed${NC}"