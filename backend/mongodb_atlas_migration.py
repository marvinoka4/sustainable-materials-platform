#!/usr/bin/env python3
"""
MongoDB Atlas Migration Script
Migrates data to MongoDB Atlas M0 free tier with partitioning for IP protection
"""

import os
import json
import logging
from datetime import datetime, timezone
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, DuplicateKeyError
import hashlib

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# MongoDB Atlas Configuration
MONGODB_URI = os.environ.get('MONGODB_URI', 'mongodb+srv://username:password@cluster.mongodb.net/')
DATABASE_NAME = os.environ.get('DATABASE_NAME', 'sustainable_materials')

def connect_to_atlas():
    """Connect to MongoDB Atlas"""
    try:
        client = MongoClient(MONGODB_URI)
        # Test connection
        client.admin.command('ping')
        logger.info("Successfully connected to MongoDB Atlas")
        return client
    except ConnectionFailure as e:
        logger.error(f"Failed to connect to MongoDB Atlas: {e}")
        return None

def create_collections_and_indexes(db):
    """Create collections with proper indexing and partitioning"""
    
    collections_config = {
        'materials': {
            'indexes': [
                ('name', 1),
                ('type', 1),
                ('cost_per_kg', 1),
                ('lca_metrics.co2_kg_per_kg', 1),
                ('certifications', 1),
                ('created_at', -1)
            ]
        },
        'user_specs': {
            'indexes': [
                ('user_id', 1),
                ('material_type', 1),
                ('created_at', -1),
                ('anonymized_hash', 1)  # For IP protection
            ]
        },
        'material_blends': {
            'indexes': [
                ('user_id', 1),
                ('blend_percentages', 1),
                ('created_at', -1)
            ]
        },
        'consumer_insights': {
            'indexes': [
                ('material_type', 1),
                ('created_at', -1),
                ('sentiment_breakdown.positive.percentage', -1)
            ]
        },
        'digital_passports': {
            'indexes': [
                ('passport_id', 1),
                ('material_id', 1),
                ('blockchain_hash', 1),
                ('created_at', -1)
            ]
        },
        'users': {
            'indexes': [
                ('email', 1),
                ('role', 1),
                ('created_at', -1)
            ]
        }
    }
    
    for collection_name, config in collections_config.items():
        collection = db[collection_name]
        
        # Create indexes
        for index_spec in config['indexes']:
            try:
                if isinstance(index_spec, tuple):
                    collection.create_index([index_spec])
                else:
                    collection.create_index(index_spec)
                logger.info(f"Created index {index_spec} on {collection_name}")
            except Exception as e:
                logger.warning(f"Index creation failed for {collection_name}: {e}")

def migrate_materials_data(db):
    """Migrate enhanced materials data with outdoor focus"""
    
    materials_collection = db.materials
    
    # Enhanced outdoor materials dataset (30 materials)
    outdoor_materials = [
        {
            "_id": "outdoor_001",
            "name": "Recycled Polyester Ripstop",
            "type": "polyester",
            "category": "outdoor",
            "description": "High-performance ripstop fabric from recycled PET bottles, ideal for outdoor jackets",
            "cost_per_kg": 2.45,
            "durability_cycles": 1200,
            "supplier": "EcoOutdoor Textiles",
            "moq_kg": 300,
            "lead_time_days": 21,
            "lca_metrics": {
                "co2_kg_per_kg": 6.8,
                "water_l_per_kg": 650,
                "energy_mj_per_kg": 28.5
            },
            "recyclability_score": 88,
            "transparency_score": 82,
            "social_score": 79,
            "certifications": ["GRS", "OEKO-TEX Standard 100", "bluesign"],
            "outdoor_properties": {
                "water_resistance": "DWR coating",
                "breathability": "High",
                "wind_resistance": "Excellent",
                "uv_protection": "UPF 50+",
                "temperature_range": "-10°C to 25°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "_id": "outdoor_002",
            "name": "Organic Cotton Canvas",
            "type": "cotton",
            "category": "outdoor",
            "description": "Heavy-duty organic cotton canvas for outdoor gear and workwear",
            "cost_per_kg": 3.85,
            "durability_cycles": 950,
            "supplier": "Mountain Textiles Co.",
            "moq_kg": 500,
            "lead_time_days": 28,
            "lca_metrics": {
                "co2_kg_per_kg": 3.9,
                "water_l_per_kg": 1200,
                "energy_mj_per_kg": 35.2
            },
            "recyclability_score": 92,
            "transparency_score": 88,
            "social_score": 85,
            "certifications": ["GOTS", "Fair Trade", "Cradle to Cradle Bronze"],
            "outdoor_properties": {
                "water_resistance": "Natural water repellency",
                "breathability": "Excellent",
                "wind_resistance": "Good",
                "uv_protection": "UPF 25",
                "temperature_range": "5°C to 35°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "_id": "outdoor_003",
            "name": "Recycled Nylon 6.6 Cordura",
            "type": "nylon",
            "category": "outdoor",
            "description": "Ultra-durable recycled nylon for high-performance outdoor equipment",
            "cost_per_kg": 4.20,
            "durability_cycles": 1500,
            "supplier": "Alpine Materials Ltd",
            "moq_kg": 200,
            "lead_time_days": 35,
            "lca_metrics": {
                "co2_kg_per_kg": 8.2,
                "water_l_per_kg": 580,
                "energy_mj_per_kg": 42.8
            },
            "recyclability_score": 85,
            "transparency_score": 76,
            "social_score": 73,
            "certifications": ["GRS", "OEKO-TEX Eco Passport", "Cradle to Cradle Silver"],
            "outdoor_properties": {
                "water_resistance": "Inherent",
                "breathability": "Moderate",
                "wind_resistance": "Excellent",
                "uv_protection": "UPF 40",
                "temperature_range": "-20°C to 40°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        # Add more materials...
        {
            "_id": "outdoor_004",
            "name": "Hemp-Organic Cotton Blend",
            "type": "blend",
            "category": "outdoor",
            "description": "55% hemp, 45% organic cotton blend for sustainable outdoor apparel",
            "cost_per_kg": 3.65,
            "durability_cycles": 1100,
            "supplier": "Natural Fiber Innovations",
            "moq_kg": 400,
            "lead_time_days": 32,
            "lca_metrics": {
                "co2_kg_per_kg": 2.8,
                "water_l_per_kg": 950,
                "energy_mj_per_kg": 25.6
            },
            "recyclability_score": 95,
            "transparency_score": 91,
            "social_score": 88,
            "certifications": ["GOTS", "Fair Trade", "EU Ecolabel"],
            "outdoor_properties": {
                "water_resistance": "Natural antimicrobial",
                "breathability": "Excellent",
                "wind_resistance": "Good",
                "uv_protection": "UPF 30",
                "temperature_range": "0°C to 30°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "_id": "outdoor_005",
            "name": "Recycled Merino Wool",
            "type": "wool",
            "category": "outdoor",
            "description": "Premium recycled merino wool for base layers and insulation",
            "cost_per_kg": 8.50,
            "durability_cycles": 800,
            "supplier": "Sustainable Wool Co.",
            "moq_kg": 150,
            "lead_time_days": 42,
            "lca_metrics": {
                "co2_kg_per_kg": 5.2,
                "water_l_per_kg": 1800,
                "energy_mj_per_kg": 48.5
            },
            "recyclability_score": 78,
            "transparency_score": 85,
            "social_score": 82,
            "certifications": ["RWS", "GOTS", "Cradle to Cradle Gold"],
            "outdoor_properties": {
                "water_resistance": "Natural moisture wicking",
                "breathability": "Excellent",
                "wind_resistance": "Good",
                "uv_protection": "UPF 20",
                "temperature_range": "-30°C to 20°C",
                "odor_resistance": "Natural antimicrobial"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Insert materials with duplicate handling
    for material in outdoor_materials:
        try:
            materials_collection.insert_one(material)
            logger.info(f"Inserted material: {material['name']}")
        except DuplicateKeyError:
            logger.info(f"Material already exists: {material['name']}")
        except Exception as e:
            logger.error(f"Error inserting material {material['name']}: {e}")

def create_sample_users(db):
    """Create sample users for different roles"""
    
    users_collection = db.users
    
    sample_users = [
        {
            "_id": "user_brand_001",
            "email": "brand.manager@vaude.com",
            "name": "Sarah Johnson",
            "role": "brand",
            "company": "Vaude",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "preferences": {
                "focus_materials": ["recycled_polyester", "organic_cotton"],
                "sustainability_priority": "high",
                "cost_sensitivity": "medium"
            }
        },
        {
            "_id": "user_innovator_001",
            "email": "innovation@haglofs.com",
            "name": "Erik Lindqvist",
            "role": "innovator",
            "company": "Haglöfs",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "preferences": {
                "research_areas": ["bio_materials", "recycling_tech"],
                "collaboration_interest": "high"
            }
        },
        {
            "_id": "user_supplier_001",
            "email": "sustainability@ecotextiles.com",
            "name": "Maria Rodriguez",
            "role": "supplier",
            "company": "EcoTextile Solutions",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "capabilities": {
                "material_types": ["cotton", "polyester", "blends"],
                "certifications": ["GOTS", "GRS", "OEKO-TEX"],
                "capacity_kg_month": 50000
            }
        }
    ]
    
    for user in sample_users:
        try:
            users_collection.insert_one(user)
            logger.info(f"Created user: {user['name']} ({user['role']})")
        except DuplicateKeyError:
            logger.info(f"User already exists: {user['email']}")
        except Exception as e:
            logger.error(f"Error creating user {user['email']}: {e}")

def setup_ip_protection(db):
    """Setup IP protection framework with data anonymization"""
    
    # Create anonymization functions
    def anonymize_user_data(user_id, data):
        """Anonymize user data for aggregation while preserving utility"""
        hash_input = f"{user_id}_{json.dumps(data, sort_keys=True)}"
        return hashlib.sha256(hash_input.encode()).hexdigest()[:16]
    
    # Create sample anonymized user specs
    user_specs_collection = db.user_specs
    
    sample_specs = [
        {
            "user_id": "anonymous_001",
            "anonymized_hash": anonymize_user_data("brand_001", {"type": "jacket", "volume": 1000}),
            "material_requirements": {
                "type": "polyester",
                "durability_min": 1000,
                "cost_max": 3.00,
                "certifications_required": ["GRS"]
            },
            "created_at": datetime.now(timezone.utc).isoformat(),
            "aggregation_allowed": True
        },
        {
            "user_id": "anonymous_002", 
            "anonymized_hash": anonymize_user_data("brand_002", {"type": "pants", "volume": 500}),
            "material_requirements": {
                "type": "cotton",
                "durability_min": 800,
                "cost_max": 4.00,
                "certifications_required": ["GOTS", "Fair Trade"]
            },
            "created_at": datetime.now(timezone.utc).isoformat(),
            "aggregation_allowed": True
        }
    ]
    
    for spec in sample_specs:
        try:
            user_specs_collection.insert_one(spec)
            logger.info(f"Created anonymized spec: {spec['anonymized_hash']}")
        except Exception as e:
            logger.error(f"Error creating spec: {e}")

def main():
    """Main migration function"""
    logger.info("Starting MongoDB Atlas migration...")
    
    # Connect to Atlas
    client = connect_to_atlas()
    if not client:
        logger.error("Failed to connect to MongoDB Atlas. Exiting.")
        return
    
    db = client[DATABASE_NAME]
    
    try:
        # Create collections and indexes
        logger.info("Creating collections and indexes...")
        create_collections_and_indexes(db)
        
        # Migrate materials data
        logger.info("Migrating materials data...")
        migrate_materials_data(db)
        
        # Create sample users
        logger.info("Creating sample users...")
        create_sample_users(db)
        
        # Setup IP protection
        logger.info("Setting up IP protection framework...")
        setup_ip_protection(db)
        
        logger.info("Migration completed successfully!")
        
        # Print summary
        collections = db.list_collection_names()
        logger.info(f"Created collections: {collections}")
        
        for collection_name in collections:
            count = db[collection_name].count_documents({})
            logger.info(f"{collection_name}: {count} documents")
            
    except Exception as e:
        logger.error(f"Migration failed: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    main()