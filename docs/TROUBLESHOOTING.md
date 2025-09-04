# Troubleshooting Guide

## Quick Fix for Your Current Issues

### Issue 1: Python 3.13 Compatibility with pandas 2.1.1
**Problem**: Pandas 2.1.1 doesn't compile with Python 3.13 due to API changes.

**Solution**: Use the demo server instead of the full MongoDB version:

```bash
# Use the demo server (no MongoDB required)
cd backend
python demo_server.py
```

### Issue 2: MongoDB Connection Refused
**Problem**: MongoDB isn't installed or running locally.

**Solutions**:

#### Option A: Use Demo Server (Recommended for quick testing)
```bash
# Start the demo server with in-memory database
./start_demo.sh
```

#### Option B: Install MongoDB locally
```bash
# macOS with Homebrew
brew install mongodb/brew/mongodb-community
brew services start mongodb/brew/mongodb-community

# Then run the original setup
cd backend
python seed_data.py
python app.py
```

#### Option C: Use MongoDB Atlas (Cloud)
1. Go to https://cloud.mongodb.com
2. Create free account and cluster
3. Get connection string
4. Update `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/sustainable_materials
   ```

## Quick Start Options

### 1. Fastest Demo (5 minutes)
```bash
# No MongoDB, no complex dependencies
./start_demo.sh
```

### 2. Full Setup with MongoDB Atlas (15 minutes)
```bash
# Setup MongoDB Atlas first, then:
cd backend
cp .env.example .env
# Edit .env with your MongoDB Atlas URI
pip install -r requirements.txt
python seed_data.py
python app.py

# In another terminal:
cd frontend
npm install
npm start
```

### 3. Local MongoDB Setup (30 minutes)
```bash
# Install MongoDB locally first, then:
brew install mongodb/brew/mongodb-community
brew services start mongodb/brew/mongodb-community

# Then follow full setup
cd backend
pip install -r requirements.txt
python seed_data.py
python app.py
```

## Common Error Solutions

### Error: "cannot import name '_fblas'"
This is a scipy/statsmodels compatibility issue with Python 3.13.

**Fix**: Use the demo server:
```bash
cd backend
python demo_server.py
```

### Error: "ModuleNotFoundError: No module named 'flask_cors'"
Flask-CORS is not installed in the virtual environment.

**Fix**: Setup the backend properly:
```bash
# Option 1: Use setup script
./setup_backend.sh

# Option 2: Manual setup
cd backend
python -m venv venv
source venv/bin/activate
pip install Flask Flask-Cors
python demo_server.py
```

### Error: "Port 5000 is in use"
macOS AirPlay uses port 5000.

**Fix**: The demo server uses port 5001:
```bash
cd backend
python demo_server.py  # Uses port 5001
```

### Error: "Connection refused" (MongoDB)
MongoDB isn't running.

**Fix**: Use demo server or install MongoDB:
```bash
# Quick fix - use demo
python demo_server.py

# Or install MongoDB
brew install mongodb/brew/mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Error: Frontend can't connect to backend
API URL mismatch.

**Fix**: Update frontend/.env:
```bash
# For demo server
echo "REACT_APP_API_URL=http://localhost:5001" > frontend/.env

# For regular server
echo "REACT_APP_API_URL=http://localhost:5000" > frontend/.env
```

### Error: "LeafIcon" or "WaterDropIcon" not found
Some icons don't exist in Heroicons.

**Fix**: The code now uses custom icon components:
- `LeafIcon` and `WaterIcon` are custom SVG components
- These are automatically included in the updated code

## Demo Server Features

The demo server (`backend/demo_server.py`) includes:
- ✅ All 10 sample materials
- ✅ Material search and filtering
- ✅ LCA calculations and sustainability scoring
- ✅ Cost forecasting (simplified algorithm)
- ✅ Material comparison
- ✅ Specification upload and matching
- ✅ No external dependencies (just Flask)
- ✅ No MongoDB required

## Verification Steps

1. **Backend Health Check**:
   ```bash
   curl http://localhost:5001/health
   # Should return: {"status": "healthy", ...}
   ```

2. **Materials API**:
   ```bash
   curl http://localhost:5001/api/materials
   # Should return array of 10 materials
   ```

3. **Frontend**:
   - Open http://localhost:3000
   - Should see material cards
   - Search should work
   - Comparison should work

## Next Steps After Demo

Once the demo is working:

1. **Add MongoDB** for persistence:
   ```bash
   # Install MongoDB
   brew install mongodb/brew/mongodb-community
   brew services start mongodb/brew/mongodb-community
   
   # Switch to full app
   cd backend
   python app.py  # Uses MongoDB
   ```

2. **Deploy to Cloud**:
   ```bash
   # Use the deployment script
   ./deploy.sh
   ```

3. **Customize**:
   - Add your own materials to `SAMPLE_MATERIALS`
   - Modify LCA calculations
   - Update frontend styling

## Support

If you're still having issues:

1. **Check Python version**: `python --version` (should be 3.9+)
2. **Check Node version**: `node --version` (should be 16+)
3. **Try the demo server first**: `python backend/demo_server.py`
4. **Check logs** for specific error messages

The demo server should work on any system with Python 3.9+ and doesn't require any external services.