#!/bin/bash

# Backend Setup Script
# Sets up Python virtual environment and installs dependencies

set -e

echo "🐍 Setting up Python backend..."

cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install demo requirements
echo "Installing demo requirements..."
pip install -r requirements-demo.txt

echo "✅ Backend setup complete!"
echo ""
echo "To activate the environment manually:"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python demo_server.py"