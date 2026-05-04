#!/usr/bin/env python3
"""
Simplified Enhanced Server for the Sustainable Materials Platform
Works without problematic dependencies while providing core functionality
"""

import os
import json
import logging
from datetime import datetime, timezone, timedelta
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
import hashlib
from functools import wraps
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-key-change-in-production')
CORS(app, supports_credentials=True)

# MongoDB Atlas Configuration
MONGODB_URI = os.environ.get('MONGODB_URI')
DATABASE_NAME = os.environ.get('DATABASE_NAME', 'sustainable_materials')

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
except Exception as e:
    logger.error(f"Failed to connect to MongoDB: {e}")
    # Fallback to demo mode
    materials_collection = None

# Simplified Hybrid Material Mixing Engine
class SimpleHybridMaterialMixer:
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
        """Calculate weighted properties of material blend"""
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
        """Simple optimization for target properties"""
        # Simplified optimization - return sustainable blend
        if target_co2 and target_co2 < 6.0:
            return {
                'virgin_polyester': 10,
                'recycled_polyester': 50,
                'virgin_cotton': 0,
                'recycled_cotton': 30,
                'orange_fiber': 10
            }
        elif target_cost and target_cost < 3.0:
            return {
                'virgin_polyester': 40,
                'recycled_polyester': 40,
                'virgin_cotton': 10,
                'recycled_cotton': 10,
                'orange_fiber': 0
            }
        else:
            return {
                'virgin_polyester': 20,
                'recycled_polyester': 50,
                'virgin_cotton': 0,
                'recycled_cotton': 20,
                'orange_fiber': 10
            }

# Simple Consumer Insights Engine
class SimpleConsumerInsightsEngine:
    def __init__(self):
        self.sentiment_cache = {}
    
    def get_insights(self, material_type):
        """Generate demo consumer insights"""
        # Demo data based on material type
        insights_data = {
            'recycled_polyester': {
                'total_mentions': 1247,
                'sentiment_breakdown': {
                    'positive': {'count': 748, 'percentage': 60.0},
                    'neutral': {'count': 374, 'percentage': 30.0},
                    'negative': {'count': 125, 'percentage': 10.0}
                },
                'key_themes': [
                    {'theme': 'Performance', 'mentions': 423, 'sentiment': 'positive', 'trend': 'up'},
                    {'theme': 'Sustainability', 'mentions': 389, 'sentiment': 'positive', 'trend': 'up'},
                    {'theme': 'Price', 'mentions': 267, 'sentiment': 'neutral', 'trend': 'stable'},
                    {'theme': 'Durability', 'mentions': 198, 'sentiment': 'positive', 'trend': 'up'},
                    {'theme': 'Feel/Texture', 'mentions': 156, 'sentiment': 'mixed', 'trend': 'down'}
                ],
                'trending_topics': [
                    'Ocean plastic recycling',
                    'Athletic wear performance',
                    'Brand transparency',
                    'Certification standards'
                ],
                'platform_breakdown': {
                    'twitter': {'mentions': 456, 'sentiment': 62},
                    'instagram': {'mentions': 389, 'sentiment': 68},
                    'linkedin': {'mentions': 234, 'sentiment': 71},
                    'tiktok': {'mentions': 168, 'sentiment': 74}
                }
            },
            'recycled_cotton': {
                'total_mentions': 892,
                'sentiment_breakdown': {
                    'positive': {'count': 625, 'percentage': 70.0},
                    'neutral': {'count': 178, 'percentage': 20.0},
                    'negative': {'count': 89, 'percentage': 10.0}
                },
                'key_themes': [
                    {'theme': 'Softness', 'mentions': 312, 'sentiment': 'positive', 'trend': 'up'},
                    {'theme': 'Sustainability', 'mentions': 298, 'sentiment': 'positive', 'trend': 'up'},
                    {'theme': 'Comfort', 'mentions': 234, 'sentiment': 'positive', 'trend': 'stable'},
                    {'theme': 'Price', 'mentions': 156, 'sentiment': 'neutral', 'trend': 'up'},
                    {'theme': 'Availability', 'mentions': 123, 'sentiment': 'negative', 'trend': 'down'}
                ],
                'trending_topics': [
                    'Circular fashion',
                    'Textile recycling',
                    'Organic alternatives',
                    'Fair trade cotton'
                ],
                'platform_breakdown': {
                    'twitter': {'mentions': 298, 'sentiment': 72},
                    'instagram': {'mentions': 267, 'sentiment': 75},
                    'linkedin': {'mentions': 189, 'sentiment': 68},
                    'tiktok': {'mentions': 138, 'sentiment': 71}
                }
            }
        }
        
        return insights_data.get(material_type, insights_data['recycled_polyester'])

# Simple Digital Passport Manager
class SimpleDigitalPassportManager:
    def __init__(self):
        self.passport_cache = {}
    
    def create_digital_passport(self, material_id, supply_chain_data=None):
        """Create a simple digital passport"""
        passport_id = hashlib.sha256(f"{material_id}_{datetime.now().isoformat()}".encode()).hexdigest()[:16]
        
        if not supply_chain_data:
            supply_chain_data = {
                'origin': {
                    'farm': 'Demo Sustainable Farm',
                    'location': 'Gujarat, India',
                    'certifications': ['GOTS', 'Fair Trade'],
                    'harvest_date': '2024-03-15'
                },
                'processing': [
                    {
                        'facility': 'EcoTextile Processing',
                        'location': 'Tamil Nadu, India',
                        'process': 'Ginning & Carding',
                        'date': '2024-03-20',
                        'certifications': ['OEKO-TEX Standard 100']
                    }
                ],
                'sustainability_metrics': {
                    'total_co2_kg': 4.2,
                    'water_usage_l': 890,
                    'energy_usage_mj': 32.5,
                    'recyclability_score': 85
                }
            }
        
        passport_data = {
            'passport_id': passport_id,
            'material_id': material_id,
            'created_at': datetime.now(timezone.utc).isoformat(),
            'supply_chain': supply_chain_data,
            'blockchain_hash': f"0x{hashlib.sha256(passport_id.encode()).hexdigest()}",
            'qr_code': f"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IndoaXRlIi8+PHRleHQgeD0iNTAiIHk9IjUwIiBmb250LXNpemU9IjEwIiBmaWxsPSJibGFjayIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UVIgQ29kZTwvdGV4dD48L3N2Zz4="
        }
        
        return passport_data

# Initialize engines
hmm_engine = SimpleHybridMaterialMixer()
insights_engine = SimpleConsumerInsightsEngine()
passport_manager = SimpleDigitalPassportManager()

# API Routes
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'version': '2.0.0-simple',
        'features': ['HMM', 'Consumer Insights', 'Digital Passports'],
        'database': 'connected' if materials_collection is not None else 'demo_mode'
    })

@app.route('/api/materials', methods=['GET'])
def get_materials():
    """Get all materials from MongoDB Atlas"""
    try:
        if materials_collection is not None:
            materials = list(materials_collection.find({}, {'_id': 0}))
            logger.info(f"Retrieved {len(materials)} materials from database")
        else:
            # Fallback demo data
            materials = [
                {
                    "id": "demo_001",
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
        
        if material_blends_collection is not None:
            try:
                material_blends_collection.insert_one(blend_record)
            except Exception as e:
                logger.warning(f"Could not store blend record: {e}")
        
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
        insights = insights_engine.get_insights(material_type)
        
        # Store insights
        insight_record = {
            'material_type': material_type,
            'insights': insights,
            'created_at': datetime.now(timezone.utc).isoformat()
        }
        
        if consumer_insights_collection is not None:
            try:
                consumer_insights_collection.insert_one(insight_record)
            except Exception as e:
                logger.warning(f"Could not store insight record: {e}")
        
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
        supply_chain_data = data.get('supply_chain_data')
        
        if not material_id:
            return jsonify({'error': 'Material ID required'}), 400
        
        passport = passport_manager.create_digital_passport(material_id, supply_chain_data)
        
        # Store passport
        if digital_passports_collection is not None:
            try:
                digital_passports_collection.insert_one(passport)
            except Exception as e:
                logger.warning(f"Could not store passport: {e}")
        
        return jsonify(passport)
        
    except Exception as e:
        logger.error(f"Error creating digital passport: {e}")
        return jsonify({'error': 'Failed to create passport'}), 500

@app.route('/api/digital-passport/<passport_id>', methods=['GET'])
def verify_digital_passport(passport_id):
    """Verify digital passport"""
    try:
        if digital_passports_collection is not None:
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
    """Simple enhanced cost forecasting"""
    try:
        data = request.get_json()
        material_id = data.get('material_id')
        years = data.get('years', 5)
        include_eu_regs = data.get('include_eu_regs', True)
        
        # Simple forecasting simulation
        base_cost = 2.50
        months = years * 12
        
        # Generate simple forecast data
        dates = []
        prices = []
        
        for i in range(months):
            # Simple trend + seasonality + noise
            month_date = datetime.now() + timedelta(days=30*i)
            dates.append(month_date.strftime('%Y-%m-%d'))
            
            trend = i * 0.002  # 0.2% monthly increase
            seasonal = 0.05 * (1 if i % 12 < 6 else -1)  # Seasonal variation
            
            price = base_cost * (1 + trend + seasonal)
            
            # Apply EU regulation impact after 2027
            if include_eu_regs and month_date.year >= 2027:
                price *= 1.15  # 15% increase
            
            prices.append(round(price, 2))
        
        forecast_data = {
            'dates': dates,
            'prices': prices,
            'confidence_intervals': {
                'lower': [round(p * 0.9, 2) for p in prices],
                'upper': [round(p * 1.1, 2) for p in prices]
            },
            'eu_regulation_impact': include_eu_regs,
            'volatility_score': 0.15
        }
        
        return jsonify(forecast_data)
        
    except Exception as e:
        logger.error(f"Error in enhanced forecasting: {e}")
        return jsonify({'error': 'Failed to generate forecast'}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    debug = os.environ.get('FLASK_ENV') == 'development'
    
    print(f"🌱 Starting Simplified Enhanced Server on port {port}")
    print(f"📊 Database: {'Connected to MongoDB Atlas' if materials_collection is not None else 'Demo mode'}")
    print(f"🚀 Features: HMM, Consumer Insights, Digital Passports")
    
    app.run(host='0.0.0.0', port=port, debug=debug)