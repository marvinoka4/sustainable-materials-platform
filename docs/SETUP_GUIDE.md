# Sustainable Materials Platform - Setup Guide

This guide will help you set up the AI-driven sustainable material adoption platform in a few hours.

## Prerequisites

- Python 3.9+
- Node.js 16+
- MongoDB (local installation or MongoDB Atlas)
- Google Cloud CLI (for deployment)
- Git

## Quick Start (Local Development)

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd sustainable-materials-platform

# Create virtual environment for backend
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Setup environment variables
cp .env.example .env
# Edit .env with your MongoDB URI
```

### 2. Database Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB locally
brew install mongodb/brew/mongodb-community  # macOS
# or follow MongoDB installation guide for your OS

# Start MongoDB
brew services start mongodb/brew/mongodb-community

# Seed the database
python seed_data.py
```

#### Option B: MongoDB Atlas (Recommended)
```bash
# 1. Create free MongoDB Atlas account at https://cloud.mongodb.com
# 2. Create a new cluster
# 3. Get connection string and update MONGO_URI in .env
# 4. Seed the database
python seed_data.py
```

### 3. Start Backend

```bash
# From backend directory
python app.py
# Backend will run on http://localhost:5000
```

### 4. Start Frontend

```bash
# Open new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env if needed (default settings should work for local development)

# Start development server
npm start
# Frontend will run on http://localhost:3000
```

### 5. Verify Setup

Visit http://localhost:3000 and you should see:
- Material Database with 10 sample materials
- Working search and filtering
- Cost forecasting functionality
- Specification upload feature

## Google Cloud Deployment

### 1. Setup Google Cloud Project

```bash
# Install Google Cloud CLI
# https://cloud.google.com/sdk/docs/install

# Login and set project
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### 2. Setup MongoDB Atlas (Production)

```bash
# 1. Create production MongoDB Atlas cluster
# 2. Configure network access (allow Google Cloud IPs)
# 3. Create database user
# 4. Get connection string
```

### 3. Configure Secrets

```bash
# Store MongoDB URI as secret
echo "mongodb+srv://user:password@cluster.mongodb.net/sustainable_materials" | \
gcloud secrets create mongo-uri --data-file=-
```

### 4. Deploy Backend

```bash
# From project root
gcloud run deploy sustainable-materials-backend \
  --source backend/ \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars MONGO_URI=projects/YOUR_PROJECT_ID/secrets/mongo-uri/versions/latest \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 10
```

### 5. Deploy Frontend

```bash
# Update frontend/.env with backend URL
echo "REACT_APP_API_URL=https://sustainable-materials-backend-HASH-uc.a.run.app" > frontend/.env

# Deploy frontend
gcloud run deploy sustainable-materials-frontend \
  --source frontend/ \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 5
```

### 6. Seed Production Database

```bash
# Update backend/.env with production MongoDB URI
# Run seed script
cd backend
python seed_data.py
```

## Automated Deployment with Cloud Build

### 1. Setup Cloud Build

```bash
# Enable Cloud Build API
gcloud services enable cloudbuild.googleapis.com

# Grant Cloud Build permissions
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:YOUR_PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role="roles/run.developer"
```

### 2. Deploy with Cloud Build

```bash
# From project root
gcloud builds submit --config deployment/cloudbuild.yaml
```

## Environment Configuration

### Backend Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/` |
| `PORT` | Server port | `5000` |
| `FLASK_ENV` | Flask environment | `development` |

### Frontend Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `http://localhost:5000` |
| `REACT_APP_ENV` | Environment | `development` |

## Features Overview

### 1. Material Database
- **Search & Filter**: Find materials by name, type, cost, durability
- **LCA Metrics**: CO₂, water usage, energy consumption per kg
- **Sustainability Scoring**: Composite scores based on environmental impact
- **Certifications**: GOTS, GRS, OEKO-TEX, etc.
- **Comparison Tool**: Side-by-side material comparison

### 2. Cost Forecasting
- **1-10 Year Predictions**: Using exponential smoothing
- **EU 2027 Regulation Impact**: 15% cost increase modeling
- **Supply Volatility**: ±5% market volatility simulation
- **Confidence Intervals**: Upper and lower bound predictions
- **Interactive Charts**: Recharts-powered visualizations

### 3. Specification Upload
- **Requirements Definition**: Durability, cost, environmental constraints
- **AI Matching**: Rule-based material recommendation
- **Certification Filtering**: Filter by required certifications
- **Quantity & Timeline**: MOQ and lead time considerations

## Sample Data

The platform includes 10 sample materials:
- 4 Recycled cotton variants
- 3 Recycled polyester options
- 2 Baseline virgin materials (for comparison)
- 1 Organic cotton blend

Each material includes:
- Cost per kg ($1.80 - $4.50)
- Durability cycles (720 - 1200)
- LCA metrics (CO₂, water, energy)
- Sustainability scores (35-92)
- Certifications and supplier info

## White-Label Customization

### 1. Branding
```bash
# Update frontend/public/index.html
# Modify frontend/src/index.css for colors/fonts
# Replace logo in frontend/public/
```

### 2. Configuration
```bash
# Backend: Modify material categories in backend/app.py
# Frontend: Update component labels in frontend/src/components/
# Database: Add custom fields to MongoDB schema
```

### 3. API Customization
```bash
# Add custom endpoints in backend/app.py
# Modify LCA calculation logic in LCACalculator class
# Customize forecasting parameters in CostForecaster class
```

## Monitoring & Maintenance

### 1. Health Checks
- Backend: `GET /health`
- Frontend: Nginx health check
- Database: Connection monitoring

### 2. Logging
```bash
# View Cloud Run logs
gcloud logging read "resource.type=cloud_run_revision"

# Local development logs
# Backend: Flask debug output
# Frontend: Browser console
```

### 3. Scaling
```bash
# Update Cloud Run instances
gcloud run services update sustainable-materials-backend \
  --max-instances 20 \
  --min-instances 1
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check MONGO_URI format
   - Verify network access in Atlas
   - Ensure database user permissions

2. **CORS Errors**
   - Update CORS_ORIGINS in backend/.env
   - Check frontend API URL configuration

3. **Build Failures**
   - Verify Node.js/Python versions
   - Check dependency versions in package.json/requirements.txt

4. **Cloud Run Deployment Issues**
   - Check service account permissions
   - Verify secret manager access
   - Review Cloud Build logs

### Performance Optimization

1. **Database Indexing**
   ```javascript
   // Add indexes for common queries
   db.materials.createIndex({ "type": 1, "cost_per_kg": 1 })
   ```

2. **Caching**
   ```python
   # Implement Redis caching for forecasts
   # Add CDN for static assets
   ```

3. **API Optimization**
   ```python
   # Implement pagination for large datasets
   # Add request rate limiting
   ```

## Security Considerations

1. **Environment Variables**: Never commit .env files
2. **API Security**: Implement authentication for production
3. **Database Security**: Use MongoDB Atlas security features
4. **HTTPS**: Enable SSL/TLS for production deployments
5. **CORS**: Configure appropriate origins

## Support & Documentation

- **API Documentation**: Available at `/api/docs` (when implemented)
- **Database Schema**: See `database/schema.md`
- **Component Documentation**: Inline comments in React components
- **Deployment Configs**: See `deployment/` directory

## Next Steps

1. **Add Authentication**: Implement user management
2. **Enhanced AI**: Integrate machine learning models
3. **Real-time Data**: Connect to live material pricing APIs
4. **Mobile App**: React Native implementation
5. **Analytics**: Add usage tracking and insights

## Renewable Energy Hosting

This platform is designed to run on Google Cloud's renewable energy infrastructure:
- Google Cloud Run uses 100% renewable energy
- Carbon-neutral hosting by default
- Automatic scaling reduces energy waste
- Efficient container-based architecture

The platform itself promotes sustainability through:
- Encouraging recycled material adoption
- Reducing material waste through better planning
- Supporting circular economy principles
- Providing transparency in supply chains