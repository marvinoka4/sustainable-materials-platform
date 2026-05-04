#!/bin/bash

# Enhanced Sustainable Materials Platform Setup Script
# Sets up MongoDB Atlas, enhanced backend, and frontend with new features

set -e

echo "🌱 Setting up Enhanced Sustainable Materials Platform..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_step "Checking requirements..."
    
    # Check Python
    if ! command -v python3 &> /dev/null; then
        print_error "Python 3 is required but not installed."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is required but not installed."
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is required but not installed."
        exit 1
    fi
    
    print_status "All requirements satisfied ✓"
}

# Setup backend environment
setup_backend() {
    print_step "Setting up enhanced backend..."
    
    cd backend
    
    # Create virtual environment if it doesn't exist
    if [ ! -d "venv" ]; then
        print_status "Creating Python virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    source venv/bin/activate
    
    # Install enhanced requirements
    print_status "Installing enhanced Python dependencies..."
    pip install -r requirements_enhanced.txt
    
    # Setup environment variables
    if [ ! -f ".env" ]; then
        print_status "Creating backend .env file..."
        cat > .env << EOF
# MongoDB Atlas Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=sustainable_materials

# Flask Configuration
FLASK_ENV=development
SECRET_KEY=$(python3 -c 'import secrets; print(secrets.token_hex(32))')

# Polygon Blockchain Configuration
POLYGON_RPC_URL=https://polygon-rpc.com/
POLYGON_PRIVATE_KEY=

# API Keys (Optional)
TWITTER_API_KEY=
LINKEDIN_API_KEY=
ECOINVENT_API_KEY=

# Security
JWT_SECRET_KEY=$(python3 -c 'import secrets; print(secrets.token_hex(32))')
EOF
        print_warning "Please update .env file with your MongoDB Atlas connection string"
    fi
    
    cd ..
    print_status "Backend setup complete ✓"
}

# Setup frontend environment
setup_frontend() {
    print_step "Setting up enhanced frontend..."
    
    cd frontend
    
    # Install enhanced dependencies
    print_status "Installing enhanced Node.js dependencies..."
    
    # Backup existing package.json
    if [ -f "package.json" ]; then
        cp package.json package.json.backup
    fi
    
    # Use enhanced package.json
    cp ../package_enhanced.json package.json
    
    # Install dependencies
    npm install
    
    # Setup environment variables
    if [ ! -f ".env" ]; then
        print_status "Creating frontend .env file..."
        cat > .env << EOF
# API Configuration
REACT_APP_API_URL=http://localhost:5001

# Feature Flags
REACT_APP_ENABLE_HMM=true
REACT_APP_ENABLE_CONSUMER_INSIGHTS=true
REACT_APP_ENABLE_DIGITAL_PASSPORTS=true

# Analytics (Optional)
REACT_APP_GOOGLE_ANALYTICS_ID=
REACT_APP_MIXPANEL_TOKEN=

# Environment
REACT_APP_ENV=development
EOF
    fi
    
    cd ..
    print_status "Frontend setup complete ✓"
}

# Setup MongoDB Atlas migration
setup_database() {
    print_step "Setting up MongoDB Atlas migration..."
    
    cd backend
    source venv/bin/activate
    
    print_warning "MongoDB Atlas setup required:"
    echo "1. Create a free M0 cluster at https://cloud.mongodb.com"
    echo "2. Create a database user with read/write permissions"
    echo "3. Whitelist your IP address (or use 0.0.0.0/0 for development)"
    echo "4. Update MONGODB_URI in backend/.env with your connection string"
    echo ""
    echo "Example connection string:"
    echo "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sustainable_materials"
    echo ""
    
    read -p "Have you set up MongoDB Atlas and updated the .env file? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_status "Running database migration..."
        python mongodb_atlas_migration.py
        print_status "Database migration complete ✓"
    else
        print_warning "Skipping database migration. Run 'python backend/mongodb_atlas_migration.py' after setting up MongoDB Atlas."
    fi
    
    cd ..
}

# Create startup scripts
create_startup_scripts() {
    print_step "Creating startup scripts..."
    
    # Enhanced backend startup script
    cat > start_enhanced_backend.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting Enhanced Sustainable Materials Platform Backend..."

cd backend
source venv/bin/activate

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "❌ Backend .env file not found. Please run setup_enhanced_platform.sh first."
    exit 1
fi

# Start enhanced server
echo "Starting enhanced Flask server on port 5001..."
python enhanced_server.py

EOF

    # Enhanced frontend startup script
    cat > start_enhanced_frontend.sh << 'EOF'
#!/bin/bash
echo "🎨 Starting Enhanced Sustainable Materials Platform Frontend..."

cd frontend

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "❌ Frontend .env file not found. Please run setup_enhanced_platform.sh first."
    exit 1
fi

# Start React development server
echo "Starting React development server on port 3000..."
npm start

EOF

    # Combined startup script
    cat > start_enhanced_platform.sh << 'EOF'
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
sleep 5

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

EOF

    # Make scripts executable
    chmod +x start_enhanced_backend.sh
    chmod +x start_enhanced_frontend.sh
    chmod +x start_enhanced_platform.sh
    
    print_status "Startup scripts created ✓"
}

# Create documentation
create_documentation() {
    print_step "Creating enhanced documentation..."
    
    cat > ENHANCED_SETUP_GUIDE.md << 'EOF'
# Enhanced Sustainable Materials Platform Setup Guide

## Overview
This guide covers the setup of the enhanced platform with:
- Hybrid Material Mixing (HMM)
- Consumer Insights with sentiment analysis
- Digital Passports with blockchain integration
- MongoDB Atlas M0 free tier
- Role-based authentication

## Prerequisites
- Python 3.9+
- Node.js 16+
- MongoDB Atlas account (free)
- Git

## Quick Start

### 1. Run Setup Script
```bash
./setup_enhanced_platform.sh
```

### 2. Configure MongoDB Atlas
1. Create free M0 cluster at https://cloud.mongodb.com
2. Create database user with read/write permissions
3. Whitelist IP address (0.0.0.0/0 for development)
4. Update `backend/.env` with connection string

### 3. Start Platform
```bash
./start_enhanced_platform.sh
```

## Features

### Hybrid Material Mixing (HMM)
- Interactive blend optimization
- Cost vs sustainability trade-offs
- Real-time property calculations
- Sympy-based optimization algorithms

### Consumer Insights
- Social media sentiment analysis
- Platform-specific insights (Twitter, LinkedIn, Instagram)
- Trending topics and themes
- Demographic breakdowns

### Digital Passports
- QR code generation
- Blockchain verification (Polygon)
- Supply chain traceability
- Certification tracking

### Role-Based Access
- **Brand Managers**: Material discovery, cost forecasting, consumer insights
- **Innovation Managers**: R&D tools, market research, collaboration
- **Suppliers**: Supply chain management, digital passports, certifications

## API Endpoints

### Enhanced Endpoints
- `POST /api/hybrid-mixing/calculate` - Calculate blend properties
- `POST /api/hybrid-mixing/optimize` - Optimize material blend
- `GET /api/consumer-insights/<material_type>` - Get sentiment analysis
- `POST /api/digital-passport/create` - Create blockchain passport
- `GET /api/digital-passport/<passport_id>` - Verify passport
- `POST /api/forecasting/enhanced` - Enhanced cost forecasting

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=sustainable_materials
FLASK_ENV=development
SECRET_KEY=your-secret-key
POLYGON_RPC_URL=https://polygon-rpc.com/
JWT_SECRET_KEY=your-jwt-secret
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5001
REACT_APP_ENABLE_HMM=true
REACT_APP_ENABLE_CONSUMER_INSIGHTS=true
REACT_APP_ENABLE_DIGITAL_PASSPORTS=true
```

## Deployment

### Google Cloud Run (Green Regions)
1. Build Docker images
2. Deploy to carbon-neutral regions
3. Configure environment variables
4. Set up MongoDB Atlas connection

### White-Label Configuration
- Customize UI themes in `tailwind.config.js`
- Update branding in components
- Configure role-based features
- Set up custom domains

## IP Protection
- Data anonymization for user specs
- MongoDB Atlas partitioning
- Aggregated insights only
- Patent documentation included

## Troubleshooting

### Common Issues
1. **MongoDB Connection**: Check connection string and IP whitelist
2. **Missing Dependencies**: Run setup script again
3. **Port Conflicts**: Change ports in environment files
4. **API Errors**: Check backend logs and .env configuration

### Support
- Check logs in `backend/logs/`
- Review MongoDB Atlas connection
- Verify environment variables
- Test API endpoints individually

## Next Steps
1. Configure social media API keys for real insights
2. Set up Polygon blockchain integration
3. Add custom materials to database
4. Configure white-label branding
5. Deploy to production environment
EOF

    print_status "Documentation created ✓"
}

# Main setup function
main() {
    echo "🌱 Enhanced Sustainable Materials Platform Setup"
    echo "=============================================="
    echo ""
    
    check_requirements
    setup_backend
    setup_frontend
    setup_database
    create_startup_scripts
    create_documentation
    
    echo ""
    echo "🎉 Enhanced Platform Setup Complete!"
    echo ""
    echo "Next steps:"
    echo "1. Configure MongoDB Atlas connection in backend/.env"
    echo "2. Run database migration: python backend/mongodb_atlas_migration.py"
    echo "3. Start the platform: ./start_enhanced_platform.sh"
    echo ""
    echo "Features enabled:"
    echo "✓ Hybrid Material Mixing (HMM)"
    echo "✓ Consumer Insights & Sentiment Analysis"
    echo "✓ Digital Passports with Blockchain"
    echo "✓ Role-based Authentication"
    echo "✓ MongoDB Atlas Integration"
    echo "✓ Enhanced Cost Forecasting"
    echo ""
    echo "Access the platform at: http://localhost:3000"
    echo "API documentation at: http://localhost:5001/health"
}

# Run main function
main "$@"