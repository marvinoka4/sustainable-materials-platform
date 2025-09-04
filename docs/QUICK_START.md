# 🌱 Sustainable Materials Platform - Quick Start

**Get the modern demo running in 5 minutes without MongoDB!**

## What You Get

- ✅ **Material Database**: 10 sample recycled cotton/polyester materials
- ✅ **AI Benchmarking**: LCA calculations, sustainability scoring
- ✅ **Cost Forecasting**: 1-10 year predictions with EU regulation impact
- ✅ **Material Comparison**: Side-by-side analysis with modern modal
- ✅ **Spec Upload**: Upload requirements, get AI recommendations
- ✅ **Modern UI**: Tailwind CSS with animations, glass morphism, and responsive design
- ✅ **Interactive Charts**: Beautiful data visualizations with Recharts

## Super Quick Demo (5 minutes)

```bash
# 1. Clone and navigate
git clone <your-repo>
cd sustainable-materials-platform

# 2. Install modern UI dependencies (first time only)
./install_ui_deps.sh

# 3. Start demo (no MongoDB needed!)
./start_demo.sh
```

That's it! The script will:

- Start backend server on port 5001
- Install/update frontend dependencies
- Launch modern Tailwind CSS interface
- Open browser to <http://localhost:3000>

## Manual Setup (if script doesn't work)

### Backend (2 minutes)

```bash
cd backend

# Install minimal dependencies
pip install Flask Flask-Cors

# Start demo server
python demo_server.py
# ✅ Backend running on http://localhost:5001
```

### Frontend (3 minutes)

```bash
cd frontend

# Install dependencies (including Tailwind CSS)
npm install

# Set API URL
echo "REACT_APP_API_URL=http://localhost:5001" > .env

# Start frontend
npm start
# ✅ Modern UI opens at http://localhost:3000
```

## What to Test

1. **Modern Material Database**:
   - Browse 10 sample materials with beautiful cards
   - Use advanced search with real-time filtering
   - Sort by cost, sustainability, durability
   - Experience smooth animations and hover effects

2. **Enhanced Sustainability Scoring**:
   - Click "Get Score" on any material card
   - See animated sustainability rings
   - View detailed LCA breakdowns
   - Compare environmental impact visually

3. **Interactive Cost Forecasting**:
   - Navigate with modern tab interface
   - Select materials with improved dropdowns
   - Generate beautiful forecast charts
   - See EU regulation impact modeling

4. **Advanced Material Comparison**:
   - Select materials with modern checkboxes
   - Launch full-screen comparison modal
   - View side-by-side analysis with highlights
   - See "best value" indicators

5. **Streamlined Spec Upload**:
   - Use modern form interface
   - Set requirements with intuitive controls
   - Get instant AI recommendations
   - See matching materials with visual indicators

## Sample Data Included

- **Recycled Cotton Blend** ($3.20/kg, 850 cycles)
- **100% Recycled Cotton** ($2.85/kg, 720 cycles)
- **Recycled Polyester rPET** ($2.10/kg, 1200 cycles)
- **Bio-based Polyester** ($4.50/kg, 1100 cycles)
- **Virgin Cotton/Polyester** (baselines for comparison)
- **Premium & Mechanical variants**

Each material includes:

- Cost per kg
- Durability cycles
- LCA metrics (CO₂, water, energy)
- Sustainability scores
- Certifications (GOTS, GRS, etc.)
- Supplier info and MOQs

## Troubleshooting

### Port 5000 in use?

The demo uses port 5001 to avoid macOS AirPlay conflicts.

### Python errors?

The demo server has minimal dependencies - just Flask.

### Frontend won't connect?

Check that `frontend/.env` has:

```
REACT_APP_API_URL=http://localhost:5001
```

### Still having issues?

See `TROUBLESHOOTING.md` for detailed solutions.

## Next Steps

Once the demo is working:

1. **Add MongoDB** for data persistence
2. **Deploy to Google Cloud** using `./deploy.sh`
3. **Customize materials** in `backend/demo_server.py`
4. **White-label** the frontend styling
5. **Add real data** from your suppliers

## Architecture

```
Frontend (React)     Backend (Flask)      Database
http://localhost:3000 → http://localhost:5001 → In-Memory
                                              (or MongoDB)
```

The demo uses an in-memory database for simplicity. For production, switch to MongoDB using the full `app.py`.

## Modern UI Features

- **Tailwind CSS Design System** with custom color palette
- **Glass Morphism Effects** for modern card designs
- **Framer Motion Animations** for smooth interactions
- **Heroicons Integration** for consistent iconography
- **Responsive Grid Layouts** that work on all devices
- **Interactive Data Visualizations** with Recharts
- **Advanced Filtering & Search** with real-time updates
- **Modal Overlays** for detailed comparisons
- **Gradient Backgrounds** and modern typography
- **Accessibility Features** built-in

## Technical Highlights

- **Rule-based LCA calculations** (no ML complexity)
- **EU 2027 regulation modeling** in forecasts
- **Higg-like sustainability metrics**
- **Material matching algorithms**
- **Interactive cost forecasting charts**
- **Carbon-neutral hosting** indicators

Perfect for showcasing sustainable material adoption to stakeholders with a professional, modern interface!
