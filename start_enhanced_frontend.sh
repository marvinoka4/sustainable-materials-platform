#!/bin/bash
echo "🎨 Starting Enhanced Sustainable Materials Platform Frontend..."

cd frontend

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cat > .env << EOF
# API Configuration
REACT_APP_API_URL=http://localhost:5001

# Feature Flags
REACT_APP_ENABLE_HMM=true
REACT_APP_ENABLE_CONSUMER_INSIGHTS=true
REACT_APP_ENABLE_DIGITAL_PASSPORTS=true

# Environment
REACT_APP_ENV=development
EOF
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing Node.js dependencies..."
    npm install
fi

# Start React development server
echo "Starting React development server on port 3000..."
npm start