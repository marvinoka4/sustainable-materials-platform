#!/bin/bash

echo "🚀 Starting Enhanced Sustainable Materials Platform Backend"
echo "=========================================================="

# Kill any existing processes on port 5003
echo "🧹 Cleaning up existing processes..."
lsof -ti:5003 | xargs kill -9 2>/dev/null || true

# Start MongoDB if not running
echo "🗄️  Checking MongoDB status..."
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    brew services start mongodb/brew/mongodb-community
    sleep 2
fi

# Navigate to backend directory and start server
cd backend

echo "🔧 Activating virtual environment..."
source venv/bin/activate

echo "🧪 Running setup tests..."
python test_setup.py

if [ $? -eq 0 ]; then
    echo ""
    echo "🌱 Starting Enhanced Backend Server..."
    echo "=========================================================="
    echo "📍 Server URL: http://localhost:5003"
    echo "🔍 Health Check: http://localhost:5003/health"
    echo "🔐 Login Endpoint: http://localhost:5003/api/auth/login"
    echo ""
    echo "📋 Test Credentials:"
    echo "   Brand: brand@vaude.com"
    echo "   Innovator: innovator@fashionforgood.com" 
    echo "   Supplier: supplier@ecofiber.cl"
    echo "   Password: demo (for all)"
    echo "=========================================================="
    echo ""
    
    python enhanced_server.py
else
    echo "❌ Setup tests failed. Please check configuration."
    exit 1
fi