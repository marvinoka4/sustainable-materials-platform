#!/bin/bash
echo "🚀 Starting Enhanced Sustainable Materials Platform Backend..."

cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "❌ Backend .env file not found. Please run the MongoDB connection test first."
    exit 1
fi

# Install basic requirements first (without numpy issues)
echo "Installing basic requirements..."
pip install Flask==2.3.3 Flask-Cors==4.0.1 pymongo==4.8.0 python-dotenv==1.0.1 gunicorn==23.0.0

# Try to install other requirements, but don't fail if they don't work
echo "Installing additional requirements (optional)..."
pip install pandas || echo "⚠️ pandas installation failed - some features may be limited"
pip install sympy || echo "⚠️ sympy installation failed - HMM optimization may be limited"
pip install requests beautifulsoup4 || echo "⚠️ web scraping libraries failed - consumer insights may be limited"
pip install textblob || echo "⚠️ textblob installation failed - sentiment analysis may be limited"
pip install qrcode[pil] || echo "⚠️ qrcode installation failed - digital passports may be limited"

echo "Starting simplified enhanced Flask server on port 5001..."
python simple_enhanced_server.py