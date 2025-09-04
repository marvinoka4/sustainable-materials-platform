#!/bin/bash

# Sustainable Materials Platform - Quick Deploy Script
# This script helps deploy the platform to Google Cloud Run

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🌱 Sustainable Materials Platform Deployment${NC}"
echo "=================================================="

# Check if required tools are installed
check_requirements() {
    echo -e "${YELLOW}Checking requirements...${NC}"
    
    if ! command -v gcloud &> /dev/null; then
        echo -e "${RED}❌ Google Cloud CLI not found. Please install it first.${NC}"
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}❌ Docker not found. Please install it first.${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Requirements check passed${NC}"
}

# Get project configuration
get_config() {
    echo -e "${YELLOW}Getting project configuration...${NC}"
    
    PROJECT_ID=$(gcloud config get-value project 2>/dev/null)
    if [ -z "$PROJECT_ID" ]; then
        echo -e "${RED}❌ No Google Cloud project set. Run: gcloud config set project YOUR_PROJECT_ID${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Using project: $PROJECT_ID${NC}"
    
    # Get MongoDB URI
    if [ -z "$MONGO_URI" ]; then
        echo -e "${YELLOW}Enter your MongoDB URI (e.g., mongodb+srv://user:pass@cluster.mongodb.net/db):${NC}"
        read -r MONGO_URI
    fi
}

# Enable required APIs
enable_apis() {
    echo -e "${YELLOW}Enabling required Google Cloud APIs...${NC}"
    
    gcloud services enable run.googleapis.com
    gcloud services enable cloudbuild.googleapis.com
    gcloud services enable containerregistry.googleapis.com
    gcloud services enable secretmanager.googleapis.com
    
    echo -e "${GREEN}✅ APIs enabled${NC}"
}

# Setup secrets
setup_secrets() {
    echo -e "${YELLOW}Setting up secrets...${NC}"
    
    # Check if secret already exists
    if gcloud secrets describe mongo-uri &>/dev/null; then
        echo -e "${YELLOW}Secret 'mongo-uri' already exists. Updating...${NC}"
        echo "$MONGO_URI" | gcloud secrets versions add mongo-uri --data-file=-
    else
        echo -e "${YELLOW}Creating secret 'mongo-uri'...${NC}"
        echo "$MONGO_URI" | gcloud secrets create mongo-uri --data-file=-
    fi
    
    echo -e "${GREEN}✅ Secrets configured${NC}"
}

# Deploy backend
deploy_backend() {
    echo -e "${YELLOW}Deploying backend to Cloud Run...${NC}"
    
    gcloud run deploy sustainable-materials-backend \
        --source backend/ \
        --region us-central1 \
        --allow-unauthenticated \
        --set-env-vars "MONGO_URI=projects/$PROJECT_ID/secrets/mongo-uri/versions/latest" \
        --memory 1Gi \
        --cpu 1 \
        --max-instances 10 \
        --port 5000 \
        --quiet
    
    # Get backend URL
    BACKEND_URL=$(gcloud run services describe sustainable-materials-backend \
        --region us-central1 \
        --format 'value(status.url)')
    
    echo -e "${GREEN}✅ Backend deployed: $BACKEND_URL${NC}"
}

# Deploy frontend
deploy_frontend() {
    echo -e "${YELLOW}Deploying frontend to Cloud Run...${NC}"
    
    # Create temporary .env file for frontend
    echo "REACT_APP_API_URL=$BACKEND_URL" > frontend/.env
    
    gcloud run deploy sustainable-materials-frontend \
        --source frontend/ \
        --region us-central1 \
        --allow-unauthenticated \
        --memory 512Mi \
        --cpu 1 \
        --max-instances 5 \
        --port 80 \
        --quiet
    
    # Get frontend URL
    FRONTEND_URL=$(gcloud run services describe sustainable-materials-frontend \
        --region us-central1 \
        --format 'value(status.url)')
    
    # Clean up temporary .env file
    rm frontend/.env
    
    echo -e "${GREEN}✅ Frontend deployed: $FRONTEND_URL${NC}"
}

# Seed database
seed_database() {
    echo -e "${YELLOW}Seeding database with sample data...${NC}"
    
    # Create temporary script to seed database
    cat > temp_seed.py << EOF
import os
import sys
sys.path.append('backend')
os.environ['MONGO_URI'] = '$MONGO_URI'
from seed_data import seed_materials
seed_materials()
EOF
    
    cd backend
    python ../temp_seed.py
    cd ..
    rm temp_seed.py
    
    echo -e "${GREEN}✅ Database seeded with sample materials${NC}"
}

# Main deployment function
main() {
    echo -e "${YELLOW}Starting deployment process...${NC}"
    
    check_requirements
    get_config
    enable_apis
    setup_secrets
    deploy_backend
    deploy_frontend
    seed_database
    
    echo ""
    echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
    echo "=================================================="
    echo -e "${GREEN}Frontend URL: $FRONTEND_URL${NC}"
    echo -e "${GREEN}Backend URL:  $BACKEND_URL${NC}"
    echo ""
    echo -e "${YELLOW}Next steps:${NC}"
    echo "1. Visit the frontend URL to test the application"
    echo "2. Check Cloud Run logs if you encounter issues"
    echo "3. Configure custom domain if needed"
    echo "4. Set up monitoring and alerts"
    echo ""
    echo -e "${GREEN}The platform is now running on Google Cloud's renewable energy infrastructure! 🌱${NC}"
}

# Run main function
main "$@"