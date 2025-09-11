#!/usr/bin/env python3
"""
Demo server for the Sustainable Materials Platform
Ultra-simple version with no external ML dependencies
"""

import json
import os
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
import random
import math

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])  # Enable CORS for frontend

# In-memory database for quick setup
materials_db = []
user_specs_db = []

# Sample materials data
SAMPLE_MATERIALS = [
    {
        "_id": "1",
        "name": "Recycled Cotton Blend",
        "type": "cotton",
        "description": "High-quality recycled cotton blend with 15% virgin cotton for durability",
        "cost_per_kg": 3.20,
        "durability_cycles": 850,
        "supplier": "EcoTextile Solutions",
        "moq_kg": 500,
        "lead_time_days": 14,
        "lca_metrics": {
            "co2_kg_per_kg": 4.2,
            "water_l_per_kg": 890,
            "energy_mj_per_kg": 32.5
        },
        "recyclability_score": 85,
        "transparency_score": 78,
        "social_score": 82,
        "certifications": ["GOTS", "Cradle to Cradle"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "2",
        "name": "100% Recycled Cotton",
        "type": "cotton",
        "description": "Pure recycled cotton from post-consumer textile waste",
        "cost_per_kg": 2.85,
        "durability_cycles": 720,
        "supplier": "GreenFiber Co",
        "moq_kg": 1000,
        "lead_time_days": 21,
        "lca_metrics": {
            "co2_kg_per_kg": 3.8,
            "water_l_per_kg": 650,
            "energy_mj_per_kg": 28.1
        },
        "recyclability_score": 92,
        "transparency_score": 85,
        "social_score": 79,
        "certifications": ["GOTS", "OCS"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "3",
        "name": "Recycled Polyester rPET",
        "type": "polyester",
        "description": "Recycled polyester from plastic bottles with enhanced durability",
        "cost_per_kg": 2.10,
        "durability_cycles": 1200,
        "supplier": "PlasticRenew Ltd",
        "moq_kg": 750,
        "lead_time_days": 10,
        "lca_metrics": {
            "co2_kg_per_kg": 6.8,
            "water_l_per_kg": 45,
            "energy_mj_per_kg": 58.2
        },
        "recyclability_score": 88,
        "transparency_score": 72,
        "social_score": 75,
        "certifications": ["GRS", "SCS"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "4",
        "name": "Bio-based Polyester",
        "type": "polyester",
        "description": "Polyester made from renewable plant-based materials",
        "cost_per_kg": 4.50,
        "durability_cycles": 1100,
        "supplier": "BioMaterials Inc",
        "moq_kg": 300,
        "lead_time_days": 28,
        "lca_metrics": {
            "co2_kg_per_kg": 5.2,
            "water_l_per_kg": 120,
            "energy_mj_per_kg": 42.8
        },
        "recyclability_score": 76,
        "transparency_score": 88,
        "social_score": 91,
        "certifications": ["Biobased", "USDA Certified"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "5",
        "name": "Recycled Cotton-Poly Blend",
        "type": "blend",
        "description": "50/50 blend of recycled cotton and recycled polyester",
        "cost_per_kg": 2.95,
        "durability_cycles": 950,
        "supplier": "Sustainable Blends Co",
        "moq_kg": 600,
        "lead_time_days": 18,
        "lca_metrics": {
            "co2_kg_per_kg": 5.5,
            "water_l_per_kg": 467,
            "energy_mj_per_kg": 45.3
        },
        "recyclability_score": 81,
        "transparency_score": 76,
        "social_score": 78,
        "certifications": ["GRS", "OEKO-TEX"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "6",
        "name": "Virgin Cotton (Baseline)",
        "type": "cotton",
        "description": "Conventional virgin cotton for comparison",
        "cost_per_kg": 2.40,
        "durability_cycles": 800,
        "supplier": "Traditional Textiles",
        "moq_kg": 2000,
        "lead_time_days": 7,
        "lca_metrics": {
            "co2_kg_per_kg": 15.2,
            "water_l_per_kg": 2700,
            "energy_mj_per_kg": 125.0
        },
        "recyclability_score": 45,
        "transparency_score": 60,
        "social_score": 55,
        "certifications": [],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "7",
        "name": "Virgin Polyester (Baseline)",
        "type": "polyester",
        "description": "Conventional virgin polyester for comparison",
        "cost_per_kg": 1.80,
        "durability_cycles": 1000,
        "supplier": "Petro Textiles",
        "moq_kg": 1500,
        "lead_time_days": 5,
        "lca_metrics": {
            "co2_kg_per_kg": 9.5,
            "water_l_per_kg": 70,
            "energy_mj_per_kg": 85.4
        },
        "recyclability_score": 35,
        "transparency_score": 50,
        "social_score": 45,
        "certifications": [],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "8",
        "name": "Premium Recycled Cotton",
        "type": "cotton",
        "description": "High-grade recycled cotton with enhanced fiber strength",
        "cost_per_kg": 3.80,
        "durability_cycles": 920,
        "supplier": "Premium EcoFibers",
        "moq_kg": 400,
        "lead_time_days": 25,
        "lca_metrics": {
            "co2_kg_per_kg": 3.5,
            "water_l_per_kg": 580,
            "energy_mj_per_kg": 30.2
        },
        "recyclability_score": 89,
        "transparency_score": 92,
        "social_score": 88,
        "certifications": ["GOTS", "Cradle to Cradle Gold"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "9",
        "name": "Mechanical Recycled Polyester",
        "type": "polyester",
        "description": "Mechanically recycled polyester with reduced chemical processing",
        "cost_per_kg": 2.35,
        "durability_cycles": 1050,
        "supplier": "MechRecycle Systems",
        "moq_kg": 800,
        "lead_time_days": 16,
        "lca_metrics": {
            "co2_kg_per_kg": 7.2,
            "water_l_per_kg": 38,
            "energy_mj_per_kg": 52.1
        },
        "recyclability_score": 84,
        "transparency_score": 79,
        "social_score": 73,
        "certifications": ["GRS", "OEKO-TEX"],
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "_id": "10",
        "name": "Organic Cotton-Recycled Poly",
        "type": "blend",
        "description": "Blend of organic cotton and recycled polyester for optimal performance",
        "cost_per_kg": 3.65,
        "durability_cycles": 1080,
        "supplier": "Organic Blends Ltd",
        "moq_kg": 350,
        "lead_time_days": 22,
        "lca_metrics": {
            "co2_kg_per_kg": 6.8,
            "water_l_per_kg": 1200,
            "energy_mj_per_kg": 68.5
        },
        "recyclability_score": 78,
        "transparency_score": 86,
        "social_score": 92,
        "certifications": ["GOTS", "GRS", "Fair Trade"],
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

# Initialize database
def init_db():
    global materials_db
    materials_db = SAMPLE_MATERIALS.copy()
    print(f"✅ Initialized in-memory database with {len(materials_db)} materials")

# Simple LCA Calculator
def calculate_lca_impact(material_data, quantity_kg):
    """Calculate environmental impact using rule-based LCA"""
    co2_impact = material_data['lca_metrics']['co2_kg_per_kg'] * quantity_kg
    water_impact = material_data['lca_metrics']['water_l_per_kg'] * quantity_kg
    energy_impact = material_data['lca_metrics']['energy_mj_per_kg'] * quantity_kg
    
    # Calculate composite sustainability score (0-100, higher is better)
    virgin_baseline = {'co2': 15.2, 'water': 2700, 'energy': 125}  # Virgin cotton baseline
    
    co2_score = max(0, 100 - (co2_impact / quantity_kg / virgin_baseline['co2']) * 100)
    water_score = max(0, 100 - (water_impact / quantity_kg / virgin_baseline['water']) * 100)
    energy_score = max(0, 100 - (energy_impact / quantity_kg / virgin_baseline['energy']) * 100)
    
    composite_score = (co2_score + water_score + energy_score) / 3
    
    return {
        'co2_kg': round(co2_impact, 2),
        'water_l': round(water_impact, 2),
        'energy_mj': round(energy_impact, 2),
        'sustainability_score': round(composite_score, 1)
    }

# Simple Cost Forecaster
def generate_cost_forecast(base_price, years=10):
    """Generate simple cost forecasts with trend and volatility"""
    eu_regulation_factor = 1.15  # 15% cost increase due to EU 2027 regulations
    
    yearly_forecast = []
    current_year = datetime.now().year
    
    for year in range(years):
        # Simple linear trend with regulation impact
        year_offset = year + 1
        trend_factor = 1 + (0.03 * year_offset)  # 3% annual growth
        regulation_factor = 1 + (0.15 * min(year_offset / 3, 1))  # Gradual regulation impact
        volatility = 1 + random.uniform(-0.05, 0.05)  # ±5% volatility
        
        predicted_cost = base_price * trend_factor * regulation_factor * volatility
        
        yearly_forecast.append({
            'year': current_year + year_offset,
            'predicted_cost': round(predicted_cost, 2),
            'confidence_interval': [
                round(predicted_cost * 0.9, 2),
                round(predicted_cost * 1.1, 2)
            ]
        })
    
    return yearly_forecast

# Sample users for authentication
SAMPLE_USERS = [
    {
        "user_id": "brand_user_001",
        "email": "brand@vaude.com",
        "role": "brand",
        "company": "Vaude"
    },
    {
        "user_id": "innovator_user_001", 
        "email": "innovator@fashionforgood.com",
        "role": "innovator",
        "company": "Fashion for Good"
    },
    {
        "user_id": "supplier_user_001",
        "email": "supplier@ecofiber.cl",
        "role": "supplier", 
        "company": "EcoFiber Chile"
    }
]

# Authentication Routes
@app.route('/api/auth/login', methods=['POST', 'OPTIONS'])
def login():
    """Simple login endpoint"""
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        data = request.get_json()
        email = data.get('email')
        
        # Find user
        user = next((u for u in SAMPLE_USERS if u['email'] == email), None)
        
        if user:
            return jsonify({
                'access_token': 'demo_token_123',
                'user': user
            })
        else:
            return jsonify({'error': 'User not found'}), 401
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/dashboard/<role>', methods=['GET', 'OPTIONS'])
def get_dashboard_data(role):
    """Get dashboard data"""
    if request.method == 'OPTIONS':
        return '', 200
    
    if role == 'brand':
        return jsonify({
            'role': 'brand',
            'message': 'Brand dashboard data loaded successfully'
        })
    elif role == 'innovator':
        return jsonify({
            'role': 'innovator',
            'message': 'Innovator dashboard data loaded successfully'
        })
    elif role == 'supplier':
        return jsonify({
            'role': 'supplier',
            'message': 'Supplier dashboard data loaded successfully'
        })
    
    return jsonify({'error': 'Invalid role'}), 400

# API Routes
@app.route('/api/materials', methods=['GET', 'OPTIONS'])
def get_materials():
    """Get all materials with optional filtering"""
    if request.method == 'OPTIONS':
        return '', 200
        
    filtered_materials = materials_db.copy()
    
    # Filter by material type
    material_type = request.args.get('type')
    if material_type:
        filtered_materials = [m for m in filtered_materials if m['type'] == material_type]
    
    # Search by name or description
    search = request.args.get('search')
    if search:
        search_lower = search.lower()
        filtered_materials = [
            m for m in filtered_materials 
            if search_lower in m['name'].lower() or search_lower in m['description'].lower()
        ]
    
    return jsonify(filtered_materials)

@app.route('/api/materials/<material_id>', methods=['GET'])
def get_material(material_id):
    """Get specific material details"""
    material = next((m for m in materials_db if m['_id'] == material_id), None)
    if not material:
        return jsonify({'error': 'Material not found'}), 404
    return jsonify(material)

@app.route('/api/materials/compare', methods=['POST'])
def compare_materials():
    """Compare multiple materials"""
    data = request.json
    material_ids = data.get('material_ids', [])
    quantity = data.get('quantity', 1000)  # Default 1000kg
    
    comparisons = []
    for material_id in material_ids:
        material = next((m for m in materials_db if m['_id'] == material_id), None)
        if material:
            lca_impact = calculate_lca_impact(material, quantity)
            comparisons.append({
                'material': material,
                'lca_impact': lca_impact,
                'total_cost': material['cost_per_kg'] * quantity
            })
    
    return jsonify(comparisons)

@app.route('/api/forecast/<material_id>', methods=['GET'])
def forecast_material_cost(material_id):
    """Generate cost forecast for a material"""
    years = int(request.args.get('years', 10))
    
    material = next((m for m in materials_db if m['_id'] == material_id), None)
    if not material:
        return jsonify({'error': 'Material not found'}), 404
    
    forecast = generate_cost_forecast(material['cost_per_kg'], years)
    return jsonify({
        'material_id': material_id,
        'material_name': material['name'],
        'current_cost': material['cost_per_kg'],
        'forecast': forecast
    })

@app.route('/api/upload-specs', methods=['POST'])
def upload_specifications():
    """Handle user specification uploads"""
    data = request.json
    
    # Store user specifications
    spec_doc = {
        '_id': str(len(user_specs_db) + 1),
        'user_id': data.get('user_id', 'anonymous'),
        'specifications': data.get('specifications', {}),
        'uploaded_at': datetime.now(timezone.utc).isoformat(),
        'status': 'pending_analysis'
    }
    
    user_specs_db.append(spec_doc)
    
    # Find matching materials based on specs
    matches = find_matching_materials(data.get('specifications', {}))
    
    return jsonify({
        'spec_id': spec_doc['_id'],
        'matching_materials': matches
    })

def find_matching_materials(specifications):
    """Find materials matching user specifications"""
    matches = materials_db.copy()
    
    # Match by durability requirements
    if specifications.get('min_durability'):
        matches = [m for m in matches if m['durability_cycles'] >= specifications['min_durability']]
    
    # Match by cost constraints
    if specifications.get('max_cost_per_kg'):
        matches = [m for m in matches if m['cost_per_kg'] <= specifications['max_cost_per_kg']]
    
    # Match by material type
    if specifications.get('material_type'):
        matches = [m for m in matches if m['type'] == specifications['material_type']]
    
    # Match by CO2 constraints
    if specifications.get('max_co2_impact'):
        matches = [m for m in matches if m['lca_metrics']['co2_kg_per_kg'] <= specifications['max_co2_impact']]
    
    # Match by water constraints
    if specifications.get('max_water_usage'):
        matches = [m for m in matches if m['lca_metrics']['water_l_per_kg'] <= specifications['max_water_usage']]
    
    return matches[:10]  # Limit to 10 results

@app.route('/api/sustainability-score/<material_id>', methods=['GET'])
def get_sustainability_score(material_id):
    """Calculate comprehensive sustainability score"""
    quantity = float(request.args.get('quantity', 1000))
    
    material = next((m for m in materials_db if m['_id'] == material_id), None)
    if not material:
        return jsonify({'error': 'Material not found'}), 404
    
    lca_impact = calculate_lca_impact(material, quantity)
    
    # Add additional sustainability metrics
    score_breakdown = {
        'environmental_impact': lca_impact['sustainability_score'],
        'recyclability': material.get('recyclability_score', 0),
        'supply_chain_transparency': material.get('transparency_score', 0),
        'social_impact': material.get('social_score', 0)
    }
    
    overall_score = sum(score_breakdown.values()) / len(score_breakdown)
    
    return jsonify({
        'material_id': material_id,
        'overall_score': round(overall_score, 1),
        'score_breakdown': score_breakdown,
        'lca_details': lca_impact
    })

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy', 
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'materials_count': len(materials_db),
        'version': 'demo-1.0.0'
    })

@app.route('/', methods=['GET'])
def root():
    """Root endpoint"""
    return jsonify({
        'message': 'Sustainable Materials Platform API - Demo Version',
        'version': '1.0.0',
        'materials_count': len(materials_db),
        'endpoints': {
            'materials': '/api/materials',
            'health': '/health',
            'compare': '/api/materials/compare',
            'forecast': '/api/forecast/<material_id>',
            'upload_specs': '/api/upload-specs',
            'sustainability_score': '/api/sustainability-score/<material_id>'
        }
    })

if __name__ == '__main__':
    print("🌱 Sustainable Materials Platform - Demo Server")
    print("=" * 60)
    
    # Initialize database
    init_db()
    
    print(f"✅ Server starting on http://localhost:5002")
    print(f"✅ Health check: http://localhost:5002/health")
    print(f"✅ Materials API: http://localhost:5002/api/materials")
    print(f"✅ Login API: http://localhost:5002/api/auth/login")
    print(f"✅ Demo features: All core functionality working!")
    print("=" * 60)
    
    app.run(debug=True, host='0.0.0.0', port=5002)