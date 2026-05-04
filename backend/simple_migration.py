#!/usr/bin/env python3
"""
Simple MongoDB Atlas Migration Script
Populates your Atlas database with enhanced materials data
"""

import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, DuplicateKeyError
from datetime import datetime, timezone
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGODB_URI = os.environ.get('MONGODB_URI')
DATABASE_NAME = os.environ.get('DATABASE_NAME', 'sustainable_materials')

def connect_to_atlas():
    """Connect to MongoDB Atlas"""
    try:
        client = MongoClient(MONGODB_URI)
        # Test connection
        client.admin.command('ping')
        print("✅ Successfully connected to MongoDB Atlas")
        return client
    except ConnectionFailure as e:
        print(f"❌ Failed to connect to MongoDB Atlas: {e}")
        return None

def create_enhanced_materials(db):
    """Create enhanced materials database"""
    
    materials_collection = db.materials
    
    # Enhanced outdoor materials dataset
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
        },
        # Add more materials for comprehensive database
        {
            "_id": "outdoor_006",
            "name": "Recycled Cotton Denim",
            "type": "cotton",
            "category": "outdoor",
            "description": "Durable recycled cotton denim for outdoor workwear",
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
            "outdoor_properties": {
                "water_resistance": "Moderate",
                "breathability": "Good",
                "wind_resistance": "Good",
                "uv_protection": "UPF 15",
                "temperature_range": "0°C to 30°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "_id": "outdoor_007",
            "name": "Bio-based Polyester",
            "type": "polyester",
            "category": "outdoor",
            "description": "Plant-based polyester alternative for sustainable outdoor gear",
            "cost_per_kg": 4.50,
            "durability_cycles": 1100,
            "supplier": "BioMaterials Inc",
            "moq_kg": 250,
            "lead_time_days": 28,
            "lca_metrics": {
                "co2_kg_per_kg": 5.2,
                "water_l_per_kg": 720,
                "energy_mj_per_kg": 38.5
            },
            "recyclability_score": 82,
            "transparency_score": 85,
            "social_score": 80,
            "certifications": ["Biobased", "OEKO-TEX Standard 100"],
            "outdoor_properties": {
                "water_resistance": "Good",
                "breathability": "High",
                "wind_resistance": "Excellent",
                "uv_protection": "UPF 45",
                "temperature_range": "-5°C to 30°C"
            },
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Insert materials
    inserted_count = 0
    for material in outdoor_materials:
        try:
            materials_collection.insert_one(material)
            print(f"✅ Inserted material: {material['name']}")
            inserted_count += 1
        except DuplicateKeyError:
            print(f"⚠️ Material already exists: {material['name']}")
        except Exception as e:
            print(f"❌ Error inserting material {material['name']}: {e}")
    
    print(f"\n📊 Migration Summary:")
    print(f"✅ Successfully inserted {inserted_count} materials")
    print(f"📋 Total materials in database: {materials_collection.count_documents({})}")
    
    return inserted_count > 0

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
    
    inserted_count = 0
    for user in sample_users:
        try:
            users_collection.insert_one(user)
            print(f"✅ Created user: {user['name']} ({user['role']})")
            inserted_count += 1
        except DuplicateKeyError:
            print(f"⚠️ User already exists: {user['email']}")
        except Exception as e:
            print(f"❌ Error creating user {user['email']}: {e}")
    
    return inserted_count > 0

def main():
    """Main migration function"""
    print("🌱 Starting Simple MongoDB Atlas Migration...")
    print("=" * 50)
    
    if not MONGODB_URI:
        print("❌ MONGODB_URI not found in environment variables")
        print("Please ensure backend/.env file exists with your connection string")
        return
    
    # Connect to Atlas
    client = connect_to_atlas()
    if not client:
        print("❌ Failed to connect to MongoDB Atlas. Exiting.")
        return
    
    db = client[DATABASE_NAME]
    
    try:
        print(f"\n📊 Working with database: {DATABASE_NAME}")
        
        # Create materials
        print("\n🧪 Creating enhanced materials database...")
        materials_success = create_enhanced_materials(db)
        
        # Create sample users
        print("\n👥 Creating sample users...")
        users_success = create_sample_users(db)
        
        if materials_success or users_success:
            print("\n🎉 Migration completed successfully!")
            
            # Print summary
            collections = db.list_collection_names()
            print(f"\n📋 Database Summary:")
            print(f"Database: {DATABASE_NAME}")
            print(f"Collections: {collections}")
            
            for collection_name in collections:
                count = db[collection_name].count_documents({})
                print(f"  - {collection_name}: {count} documents")
        else:
            print("\n⚠️ Migration completed but no new data was inserted")
            
    except Exception as e:
        print(f"❌ Migration failed: {e}")
    finally:
        client.close()
        print("\n🔌 Database connection closed")

if __name__ == "__main__":
    main()