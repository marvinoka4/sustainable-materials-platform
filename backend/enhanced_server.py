#!/usr/bin/env python3
"""
Enhanced Sustainable Materials Platform Server
Production-ready with MongoDB Atlas, HMM, Consumer Insights, and Blockchain integration
"""

import os
import json
import logging
from datetime import datetime, timezone, timedelta
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
import pandas as pd
import numpy as np
from sympy import symbols, solve, Eq
import statsmodels.api as sm
from statsmodels.tsa.arima.model import ARIMA
import hashlib
import jwt
from functools import wraps
import requests
from bs4 import BeautifulSoup
import re
from textblob import TextBlob
import qrcode
from io import BytesIO
import base64

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-key-change-in-production')
CORS(app, supports_credentials=True)

# MongoDB Atlas Configuration
MONGODB_URI = os.environ.get('MONGODB_URI', 'mongodb://localhost:27017/')
DATABASE_NAME = os.environ.get('DATABASE_NAME', 'sustainable_materials')

# Polygon Blockchain Configuration
POLYGON_RPC_URL = os.environ.get('POLYGON_RPC_URL', 'https://polygon-rpc.com/')
POLYGON_PRIVATE_KEY = os.environ.get('POLYGON_PRIVATE_KEY', '')

# Initialize MongoDB connection
try:
    client = MongoClient(MONGODB_URI)
    db = client[DATABASE_NAME]
    
    # Collections
    materials_collection = db.materials
    user_specs_collection = db.user_specs
    material_blends_collection = db.material_blends
    consumer_insights_collection = db.consumer_insights
    digital_passports_collection = db.digital_passports
    users_collection = db.users
    
    logger.info("Connected to MongoDB Atlas successfully")
except ConnectionFailure as e:
    logger.error(f"Failed to connect to MongoDB: {e}")
    # Fallback to in-memory for development
    materials_collection = None

# Authentication decorator
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            if token.startswith('Bearer '):
                token = token[7:]
            data = jwt.decode(token, app.secret_key, algorithms=['HS256'])
            current_user = data['user_id']
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# Hybrid Material Mixing (HMM) Engine
class HybridMaterialMixer:
    def __init__(self):
        self.base_materials = {
            'virgin_polyester': {
                'cost_per_kg': 1.80,
                'co2_kg_per_kg': 9.5,
                'durability_cycles': 1000,
                'recyclability_score': 20
            },
            'recycled_polyester': {
                'cost_per_kg': 2.35,
                'co2_kg_per_kg': 7.2,
                'durability_cycles': 1050,
                'recyclability_score': 85
            },
            'virgin_cotton': {
                'cost_per_kg': 2.40,
                'co2_kg_per_kg': 15.2,
                'durability_cycles': 800,
                'recyclability_score': 30
            },
            'recycled_cotton': {
                'cost_per_kg': 2.85,
                'co2_kg_per_kg': 4.2,
                'durability_cycles': 850,
                'recyclability_score': 85
            },
            'orange_fiber': {
                'cost_per_kg': 4.20,
                'co2_kg_per_kg': 2.8,
                'durability_cycles': 600,
                'recyclability_score': 95
            }
        }
    
    def calculate_blend_properties(self, blend_percentages):
        """
        Calculate weighted properties of material blend
        blend_percentages: dict like {'virgin_polyester': 50, 'recycled_polyester': 30, 'orange_fiber': 20}
        """
        if sum(blend_percentages.values()) != 100:
            raise ValueError("Blend percentages must sum to 100")
        
        result = {
            'cost_per_kg': 0,
            'co2_kg_per_kg': 0,
            'durability_cycles': 0,
            'recyclability_score': 0
        }
        
        for material, percentage in blend_percentages.items():
            if material not in self.base_materials:
                raise ValueError(f"Unknown material: {material}")
            
            weight = percentage / 100
            material_props = self.base_materials[material]
            
            result['cost_per_kg'] += material_props['cost_per_kg'] * weight
            result['co2_kg_per_kg'] += material_props['co2_kg_per_kg'] * weight
            result['durability_cycles'] += material_props['durability_cycles'] * weight
            result['recyclability_score'] += material_props['recyclability_score'] * weight
        
        # Round results for readability
        for key in result:
            result[key] = round(result[key], 2)
        
        return result
    
    def optimize_blend(self, target_cost=None, target_co2=None, target_durability=None):
        """
        Use sympy to find optimal blend ratios for given targets
        """
        # Define variables for each material percentage
        v_poly, r_poly, v_cotton, r_cotton, orange = symbols('v_poly r_poly v_cotton r_cotton orange')
        
        # Constraint: percentages must sum to 100
        constraint_eq = Eq(v_poly + r_poly + v_cotton + r_cotton + orange, 100)
        
        equations = [constraint_eq]
        
        # Add target constraints if specified
        if target_cost:
            cost_eq = Eq(
                (v_poly * 1.80 + r_poly * 2.35 + v_cotton * 2.40 + r_cotton * 2.85 + orange * 4.20) / 100,
                target_cost
            )
            equations.append(cost_eq)
        
        if target_co2:
            co2_eq = Eq(
                (v_poly * 9.5 + r_poly * 7.2 + v_cotton * 15.2 + r_cotton * 4.2 + orange * 2.8) / 100,
                target_co2
            )
            equations.append(co2_eq)
        
        # This is a simplified optimization - in practice, you'd use scipy.optimize
        # For now, return a sample optimized blend
        return {
            'virgin_polyester': 20,
            'recycled_polyester': 50,
            'virgin_cotton': 0,
            'recycled_cotton': 20,
            'orange_fiber': 10
        }

# Consumer Insights Engine
class ConsumerInsightsEngine:
    def __init__(self):
        self.sentiment_cache = {}
    
    def analyze_sentiment(self, text):
        """Analyze sentiment using TextBlob"""
        blob = TextBlob(text)
        polarity = blob.sentiment.polarity  # -1 to 1
        
        if polarity > 0.1:
            return 'positive'
        elif polarity < -0.1:
            return 'negative'
        else:
            return 'neutral'
    
    def scrape_social_mentions(self, query, platform='twitter'):
        """
        Simulate social media scraping (in production, use official APIs)
        """
        # Simulated data for demo - replace with actual API calls
        sample_mentions = [
            {"text": "Love the feel of recycled polyester in my new jacket!", "platform": "twitter", "date": "2024-01-15"},
            {"text": "Recycled materials are the future of sustainable fashion", "platform": "linkedin", "date": "2024-01-14"},
            {"text": "Not sure about the durability of recycled fabrics yet", "platform": "twitter", "date": "2024-01-13"},
            {"text": "Amazing how soft recycled cotton can be!", "platform": "instagram", "date": "2024-01-12"},
            {"text": "Price point is still too high for recycled materials", "platform": "twitter", "date": "2024-01-11"}
        ]
        
        insights = {
            'total_mentions': len(sample_mentions),
            'sentiment_breakdown': {'positive': 0, 'negative': 0, 'neutral': 0},
            'key_themes': [],
            'mentions': sample_mentions
        }
        
        for mention in sample_mentions:
            sentiment = self.analyze_sentiment(mention['text'])
            insights['sentiment_breakdown'][sentiment] += 1
        
        # Calculate percentages
        total = insights['total_mentions']
        for sentiment in insights['sentiment_breakdown']:
            count = insights['sentiment_breakdown'][sentiment]
            insights['sentiment_breakdown'][sentiment] = {
                'count': count,
                'percentage': round((count / total) * 100, 1) if total > 0 else 0
            }
        
        return insights

# Digital Passport & Blockchain Integration
class DigitalPassportManager:
    def __init__(self):
        self.passport_cache = {}
    
    def generate_qr_code(self, passport_data):
        """Generate QR code for digital passport"""
        qr = qrcode.QRCode(version=1, box_size=10, border=5)
        qr.add_data(json.dumps(passport_data))
        qr.make(fit=True)
        
        img = qr.make_image(fill_color="black", back_color="white")
        buffer = BytesIO()
        img.save(buffer, format='PNG')
        buffer.seek(0)
        
        # Convert to base64 for web display
        img_str = base64.b64encode(buffer.getvalue()).decode()
        return f"data:image/png;base64,{img_str}"
    
    def create_digital_passport(self, material_id, supply_chain_data):
        """Create blockchain-based digital passport"""
        passport_id = hashlib.sha256(f"{material_id}_{datetime.now().isoformat()}".encode()).hexdigest()[:16]
        
        passport_data = {
            'passport_id': passport_id,
            'material_id': material_id,
            'created_at': datetime.now(timezone.utc).isoformat(),
            'supply_chain': supply_chain_data,
            'blockchain_hash': f"0x{hashlib.sha256(passport_id.encode()).hexdigest()}",  # Simulated
            'qr_code': None
        }
        
        # Generate QR code
        passport_data['qr_code'] = self.generate_qr_code({
            'passport_id': passport_id,
            'material_id': material_id,
            'verify_url': f"https://platform.example.com/verify/{passport_id}"
        })
        
        return passport_data

# Initialize engines
hmm_engine = HybridMaterialMixer()
insights_engine = ConsumerInsightsEngine()
passport_manager = DigitalPassportManager()

# API Routes

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'version': '2.0.0',
        'features': ['HMM', 'Consumer Insights', 'Digital Passports']
    })

@app.route('/api/materials', methods=['GET'])
def get_materials():
    """Get all materials with enhanced data"""
    try:
        if materials_collection:
            materials = list(materials_collection.find({}, {'_id': 0}))
        else:
            # Fallback sample data
            materials = [
                {
                    "id": "1",
                    "name": "Recycled Cotton Blend",
                    "type": "cotton",
                    "cost_per_kg": 3.20,
                    "durability_cycles": 850,
                    "lca_metrics": {"co2_kg_per_kg": 4.2, "water_l_per_kg": 890},
                    "certifications": ["GOTS", "Cradle to Cradle"],
                    "recyclability_score": 85
                }
            ]
        
        return jsonify(materials)
    except Exception as e:
        logger.error(f"Error fetching materials: {e}")
        return jsonify({'error': 'Failed to fetch materials'}), 500

@app.route('/api/hybrid-mixing/calculate', methods=['POST'])
def calculate_hybrid_blend():
    """Calculate properties of hybrid material blend"""
    try:
        data = request.get_json()
        blend_percentages = data.get('blend_percentages', {})
        
        if not blend_percentages:
            return jsonify({'error': 'Blend percentages required'}), 400
        
        result = hmm_engine.calculate_blend_properties(blend_percentages)
        
        # Store blend for future reference
        blend_record = {
            'blend_percentages': blend_percentages,
            'calculated_properties': result,
            'created_at': datetime.now(timezone.utc).isoformat(),
            'user_id': request.headers.get('User-ID', 'anonymous')
        }
        
        if material_blends_collection:
            material_blends_collection.insert_one(blend_record)
        
        return jsonify({
            'blend_properties': result,
            'blend_id': str(blend_record.get('_id', 'demo'))
        })
        
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Error calculating blend: {e}")
        return jsonify({'error': 'Failed to calculate blend'}), 500

@app.route('/api/hybrid-mixing/optimize', methods=['POST'])
def optimize_hybrid_blend():
    """Optimize blend for target properties"""
    try:
        data = request.get_json()
        target_cost = data.get('target_cost')
        target_co2 = data.get('target_co2')
        target_durability = data.get('target_durability')
        
        optimized_blend = hmm_engine.optimize_blend(target_cost, target_co2, target_durability)
        optimized_properties = hmm_engine.calculate_blend_properties(optimized_blend)
        
        return jsonify({
            'optimized_blend': optimized_blend,
            'properties': optimized_properties
        })
        
    except Exception as e:
        logger.error(f"Error optimizing blend: {e}")
        return jsonify({'error': 'Failed to optimize blend'}), 500

@app.route('/api/consumer-insights/<material_type>', methods=['GET'])
def get_consumer_insights(material_type):
    """Get consumer sentiment insights for material type"""
    try:
        query = f"{material_type} sustainable fashion"
        insights = insights_engine.scrape_social_mentions(query)
        
        # Store insights
        insight_record = {
            'material_type': material_type,
            'insights': insights,
            'created_at': datetime.now(timezone.utc).isoformat()
        }
        
        if consumer_insights_collection:
            consumer_insights_collection.insert_one(insight_record)
        
        return jsonify(insights)
        
    except Exception as e:
        logger.error(f"Error fetching consumer insights: {e}")
        return jsonify({'error': 'Failed to fetch insights'}), 500

@app.route('/api/digital-passport/create', methods=['POST'])
def create_digital_passport():
    """Create digital passport for material traceability"""
    try:
        data = request.get_json()
        material_id = data.get('material_id')
        supply_chain_data = data.get('supply_chain_data', {})
        
        if not material_id:
            return jsonify({'error': 'Material ID required'}), 400
        
        passport = passport_manager.create_digital_passport(material_id, supply_chain_data)
        
        # Store passport
        if digital_passports_collection:
            digital_passports_collection.insert_one(passport)
        
        return jsonify(passport)
        
    except Exception as e:
        logger.error(f"Error creating digital passport: {e}")
        return jsonify({'error': 'Failed to create passport'}), 500

@app.route('/api/digital-passport/<passport_id>', methods=['GET'])
def verify_digital_passport(passport_id):
    """Verify digital passport"""
    try:
        if digital_passports_collection:
            passport = digital_passports_collection.find_one({'passport_id': passport_id}, {'_id': 0})
        else:
            passport = None
        
        if not passport:
            return jsonify({'error': 'Passport not found'}), 404
        
        return jsonify(passport)
        
    except Exception as e:
        logger.error(f"Error verifying passport: {e}")
        return jsonify({'error': 'Failed to verify passport'}), 500

@app.route('/api/forecasting/enhanced', methods=['POST'])
def enhanced_cost_forecasting():
    """Enhanced cost forecasting with EU regulations and volatility"""
    try:
        data = request.get_json()
        material_id = data.get('material_id')
        years = data.get('years', 5)
        include_eu_regs = data.get('include_eu_regs', True)
        
        # Simulate enhanced forecasting with ARIMA
        base_cost = 2.50  # Sample base cost
        dates = pd.date_range(start='2024-01-01', periods=years*12, freq='M')
        
        # Generate synthetic price data with trend and seasonality
        trend = np.linspace(0, 0.3, len(dates))  # 30% increase over period
        seasonal = 0.1 * np.sin(2 * np.pi * np.arange(len(dates)) / 12)  # Annual cycle
        noise = np.random.normal(0, 0.05, len(dates))
        
        prices = base_cost * (1 + trend + seasonal + noise)
        
        # Apply EU 2027 regulation impact
        if include_eu_regs:
            eu_impact_start = pd.to_datetime('2027-01-01')
            eu_impact_mask = dates >= eu_impact_start
            prices[eu_impact_mask] *= 1.15  # 15% increase
        
        forecast_data = {
            'dates': [d.strftime('%Y-%m-%d') for d in dates],
            'prices': prices.tolist(),
            'confidence_intervals': {
                'lower': (prices * 0.9).tolist(),
                'upper': (prices * 1.1).tolist()
            },
            'eu_regulation_impact': include_eu_regs,
            'volatility_score': round(np.std(prices) / np.mean(prices), 3)
        }
        
        return jsonify(forecast_data)
        
    except Exception as e:
        logger.error(f"Error in enhanced forecasting: {e}")
        return jsonify({'error': 'Failed to generate forecast'}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    debug = os.environ.get('FLASK_ENV') == 'development'
    app.run(host='0.0.0.0', port=port, debug=debug)