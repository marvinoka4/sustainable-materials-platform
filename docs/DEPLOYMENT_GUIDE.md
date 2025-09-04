# 🚀 Google Cloud Run Deployment Guide

Deploy your Sustainable Materials Platform to Google Cloud Run with renewable energy hosting.

## Prerequisites

- Google Cloud account with billing enabled
- Google Cloud CLI installed
- Docker installed (optional, Cloud Build handles this)
- Domain name (optional, for custom domains)

## Quick Deployment (10 minutes)

### 1. Setup Google Cloud Project

```bash
# Install Google Cloud CLI if not already installed
# https://cloud.google.com/sdk/docs/install

# Login and create/select project
gcloud auth login
gcloud projects create sustainable-materials-platform
gcloud config set project sustainable-materials-platform

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com
gcloud services enable secretmanager.googleapis.com
```

### 2. Setup Database (MongoDB Atlas)

```bash
# 1. Go to https://cloud.mongodb.com
# 2. Create free account and cluster
# 3. Create database user
# 4. Configure network access (allow all IPs: 0.0.0.0/0)
# 5. Get connection string
```

### 3. Store Database Credentials

```bash
# Store MongoDB URI as secret
echo "mongodb+srv://username:password@cluster.mongodb.net/sustainable_materials" | \
gcloud secrets create mongo-uri --data-file=-

# Verify secret was created
gcloud secrets list
```

### 4. Deploy Backend

```bash
# Deploy backend to Cloud Run
gcloud run deploy sustainable-materials-backend \
  --source backend/ \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "MONGO_URI=projects/$(gcloud config get-value project)/secrets/mongo-uri/versions/latest" \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 10 \
  --port 5001

# Get backend URL
BACKEND_URL=$(gcloud run services describe sustainable-materials-backend \
  --region us-central1 \
  --format 'value(status.url)')

echo "Backend deployed at: $BACKEND_URL"
```

### 5. Deploy Frontend

```bash
# Update frontend environment
echo "REACT_APP_API_URL=$BACKEND_URL" > frontend/.env

# Deploy frontend to Cloud Run
gcloud run deploy sustainable-materials-frontend \
  --source frontend/ \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 5 \
  --port 80

# Get frontend URL
FRONTEND_URL=$(gcloud run services describe sustainable-materials-frontend \
  --region us-central1 \
  --format 'value(status.url)')

echo "Frontend deployed at: $FRONTEND_URL"
```

### 6. Seed Production Database

```bash
# Create production seed script
cat > seed_production.py << 'EOF'
import os
import sys
sys.path.append('backend')
os.environ['MONGO_URI'] = 'your-mongodb-atlas-uri-here'
from demo_server import SAMPLE_MATERIALS, MongoClient

client = MongoClient(os.environ['MONGO_URI'])
db = client.sustainable_materials

# Clear and seed
db.materials.delete_many({})
result = db.materials.insert_many(SAMPLE_MATERIALS)
print(f"Seeded {len(result.inserted_ids)} materials")
EOF

# Run seeding (replace with your actual MongoDB URI)
python seed_production.py
```

## Advanced Configuration

### Custom Domain Setup

```bash
# Map custom domain to frontend
gcloud run domain-mappings create \
  --service sustainable-materials-frontend \
  --domain your-domain.com \
  --region us-central1

# Update DNS records as instructed by Google Cloud
```

### Environment Variables

```bash
# Backend environment variables
gcloud run services update sustainable-materials-backend \
  --region us-central1 \
  --set-env-vars "FLASK_ENV=production,CORS_ORIGINS=https://your-domain.com"

# Frontend environment variables
gcloud run services update sustainable-materials-frontend \
  --region us-central1 \
  --set-env-vars "REACT_APP_GA_TRACKING_ID=your-ga-id"
```

### Scaling Configuration

```bash
# Configure auto-scaling
gcloud run services update sustainable-materials-backend \
  --region us-central1 \
  --min-instances 1 \
  --max-instances 20 \
  --concurrency 100

gcloud run services update sustainable-materials-frontend \
  --region us-central1 \
  --min-instances 0 \
  --max-instances 10 \
  --concurrency 80
```

## Monitoring & Maintenance

### View Logs

```bash
# Backend logs
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=sustainable-materials-backend" --limit 50

# Frontend logs
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=sustainable-materials-frontend" --limit 50
```

### Health Monitoring

```bash
# Check service status
gcloud run services list --region us-central1

# Test health endpoints
curl $BACKEND_URL/health
curl $FRONTEND_URL
```

### Updates & Rollbacks

```bash
# Deploy new version
gcloud run deploy sustainable-materials-backend --source backend/ --region us-central1

# Rollback if needed
gcloud run services replace-traffic sustainable-materials-backend --to-revisions=REVISION-NAME=100 --region us-central1
```

## Cost Optimization

### Estimated Monthly Costs (Light Usage)

- **Cloud Run Backend**: $5-15/month
- **Cloud Run Frontend**: $2-8/month
- **MongoDB Atlas (Free Tier)**: $0
- **Cloud Build**: $0 (first 120 builds/day free)
- **Total**: ~$7-23/month

### Cost Reduction Tips

```bash
# Set minimum instances to 0 for development
gcloud run services update sustainable-materials-backend \
  --region us-central1 \
  --min-instances 0

# Use smaller memory allocation if sufficient
gcloud run services update sustainable-materials-backend \
  --region us-central1 \
  --memory 512Mi
```

## Security Best Practices

### 1. Enable IAM Authentication (Optional)

```bash
# Remove public access
gcloud run services remove-iam-policy-binding sustainable-materials-backend \
  --region us-central1 \
  --member="allUsers" \
  --role="roles/run.invoker"

# Add specific users
gcloud run services add-iam-policy-binding sustainable-materials-backend \
  --region us-central1 \
  --member="user:your-email@domain.com" \
  --role="roles/run.invoker"
```

### 2. Configure CORS Properly

```bash
# Update backend CORS settings
gcloud run services update sustainable-materials-backend \
  --region us-central1 \
  --set-env-vars "CORS_ORIGINS=https://your-frontend-domain.com"
```

### 3. Enable HTTPS (Automatic)

Cloud Run automatically provides HTTPS certificates for all deployments.

## Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Check build logs
   gcloud builds list --limit 5
   gcloud builds log BUILD-ID
   ```

2. **Service Not Responding**
   ```bash
   # Check service status
   gcloud run services describe SERVICE-NAME --region us-central1
   ```

3. **Database Connection Issues**
   ```bash
   # Verify secret exists
   gcloud secrets versions access latest --secret="mongo-uri"
   ```

### Support Resources

- [Google Cloud Run Documentation](https://cloud.google.com/run/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Cloud Build Documentation](https://cloud.google.com/build/docs)

## Renewable Energy Hosting ♻️

Google Cloud Run uses 100% renewable energy, making your sustainable materials platform truly carbon-neutral!

- **Carbon Neutral**: Google Cloud is carbon neutral
- **Renewable Energy**: 100% renewable energy for compute
- **Efficient Scaling**: Pay only for actual usage
- **Green Infrastructure**: Optimized data centers

Your platform promotes sustainability while being hosted sustainably! 🌱