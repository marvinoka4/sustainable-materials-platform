# MongoDB Atlas Setup & Local Platform Configuration

## Step-by-Step MongoDB Atlas Setup

### 1. Atlas Cluster Configuration
✅ **Cluster Created**: M0 Sandbox (Free tier)
✅ **Region**: Green region (AWS us-east-1, eu-west-1, or ap-southeast-2)
✅ **Cluster Name**: sustainable-materials-cluster

### 2. Database Access Configuration
✅ **Database User**: platform_user
✅ **Password**: [Your secure password]
✅ **Privileges**: Read and write to any database

### 3. Network Access Configuration
✅ **IP Whitelist**: 0.0.0.0/0 (Allow access from anywhere - for development)

### 4. Database Creation
✅ **Database Name**: sustainable_materials
✅ **Initial Collection**: materials

## Local Environment Setup

### Step 1: Update Backend Environment
1. Navigate to your project directory
2. Update `backend/.env` with your MongoDB connection string

### Step 2: Test MongoDB Connection
Run this test script to verify your connection works:

```python
# test_mongodb_connection.py
from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = "your_connection_string_here"  # Replace with your actual connection string
DATABASE_NAME = "sustainable_materials"

try:
    client = MongoClient(MONGODB_URI)
    # Test connection
    client.admin.command('ping')
    print("✅ MongoDB Atlas connection successful!")
    
    # Test database access
    db = client[DATABASE_NAME]
    collections = db.list_collection_names()
    print(f"✅ Database '{DATABASE_NAME}' accessible")
    print(f"📋 Collections: {collections}")
    
    # Test write operation
    test_collection = db.test
    result = test_collection.insert_one({"test": "connection", "timestamp": "2024-01-01"})
    print(f"✅ Write test successful: {result.inserted_id}")
    
    # Clean up test
    test_collection.delete_one({"_id": result.inserted_id})
    print("✅ Cleanup successful")
    
except Exception as e:
    print(f"❌ Connection failed: {e}")
    print("\nTroubleshooting:")
    print("1. Check your connection string format")
    print("2. Verify username and password are correct")
    print("3. Ensure IP address is whitelisted")
    print("4. Check if cluster is fully deployed")
```

### Step 3: Run Enhanced Setup Script
Once MongoDB connection is verified:

```bash
# Make setup script executable
chmod +x setup_enhanced_platform.sh

# Run the enhanced setup
./setup_enhanced_platform.sh
```

### Step 4: Configure Environment Files

The setup script will create template .env files. Update them with your MongoDB details:

**backend/.env**:
```env
# MongoDB Atlas Configuration
MONGODB_URI=mongodb+srv://platform_user:YOUR_PASSWORD@sustainable-materials-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
DATABASE_NAME=sustainable_materials

# Flask Configuration
FLASK_ENV=development
SECRET_KEY=your-generated-secret-key

# Polygon Blockchain Configuration (Optional for now)
POLYGON_RPC_URL=https://polygon-rpc.com/
POLYGON_PRIVATE_KEY=

# JWT Configuration
JWT_SECRET_KEY=your-generated-jwt-secret
```

**frontend/.env**:
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5001

# Feature Flags
REACT_APP_ENABLE_HMM=true
REACT_APP_ENABLE_CONSUMER_INSIGHTS=true
REACT_APP_ENABLE_DIGITAL_PASSPORTS=true

# Environment
REACT_APP_ENV=development
```

### Step 5: Run Database Migration
After updating the .env file:

```bash
cd backend
source venv/bin/activate
python mongodb_atlas_migration.py
```

### Step 6: Start the Platform
```bash
# Start complete platform
./start_enhanced_platform.sh
```

## Verification Checklist

### MongoDB Atlas Verification
- [ ] Cluster is deployed and running
- [ ] Database user created with correct permissions
- [ ] Network access configured (IP whitelisted)
- [ ] Connection string copied and password replaced
- [ ] Database `sustainable_materials` created
- [ ] Test connection successful

### Local Environment Verification
- [ ] Backend .env file updated with MongoDB URI
- [ ] Frontend .env file configured
- [ ] Python virtual environment activated
- [ ] Enhanced dependencies installed
- [ ] Database migration completed successfully
- [ ] Backend server starts without errors (port 5001)
- [ ] Frontend server starts without errors (port 3000)
- [ ] Platform accessible at http://localhost:3000

## Troubleshooting Common Issues

### Connection Issues
**Error**: "Authentication failed"
- ✅ **Solution**: Check username/password in connection string
- ✅ **Verify**: Database user has correct permissions

**Error**: "Connection timeout"
- ✅ **Solution**: Check IP whitelist in Network Access
- ✅ **Verify**: Cluster is fully deployed (not still building)

**Error**: "Database not found"
- ✅ **Solution**: Create database manually in Atlas UI
- ✅ **Verify**: Database name matches .env configuration

### Local Setup Issues
**Error**: "Module not found"
- ✅ **Solution**: Activate virtual environment and reinstall requirements
- ✅ **Command**: `pip install -r requirements_enhanced.txt`

**Error**: "Port already in use"
- ✅ **Solution**: Kill existing processes or change ports
- ✅ **Commands**: `lsof -ti:5001 | xargs kill -9` (backend), `lsof -ti:3000 | xargs kill -9` (frontend)

**Error**: "Environment variables not found"
- ✅ **Solution**: Ensure .env files exist and are properly formatted
- ✅ **Verify**: No spaces around = signs in .env files

## Success Indicators

When everything is working correctly, you should see:

### Backend (http://localhost:5001/health)
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T12:00:00Z",
  "version": "2.0.0",
  "features": ["HMM", "Consumer Insights", "Digital Passports"],
  "database": "connected"
}
```

### Frontend (http://localhost:3000)
- ✅ Login screen with role selection
- ✅ Demo login buttons working
- ✅ Dashboard loads with sample data
- ✅ All new features accessible (HMM, Insights, Passports)
- ✅ No console errors in browser developer tools

### Database Verification
In MongoDB Atlas → Database → Browse Collections:
- ✅ `materials` collection with 30+ outdoor materials
- ✅ `users` collection with sample users
- ✅ `user_specs` collection with anonymized data
- ✅ Other collections created by migration script

## Next Steps After Successful Setup

1. **Test All Features**:
   - Login with different roles (Brand, Innovator, Supplier)
   - Test Hybrid Material Mixing calculations
   - Explore Consumer Insights dashboard
   - Create and verify Digital Passports

2. **Customize Configuration**:
   - Add your own materials to the database
   - Configure social media API keys for real insights
   - Set up Polygon blockchain integration
   - Customize UI branding and themes

3. **Prepare for Production**:
   - Configure production MongoDB cluster
   - Set up Google Cloud Run deployment
   - Configure custom domain and SSL
   - Enable monitoring and logging

4. **IP Protection**:
   - Document patent applications
   - Implement additional trade secret protections
   - Set up competitive monitoring
   - Prepare licensing agreements