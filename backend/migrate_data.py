#!/usr/bin/env python3
"""
Data migration script to move from in-memory to MongoDB
"""

import os
import sys
from datetime import datetime, timezone
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import existing sample data
from demo_server import SAMPLE_MATERIALS
from database import db_manager

def migrate_materials():
    """Migrate sample materials to MongoDB"""
    try:
        materials_collection = db_manager.get_collection('materials')
        
        # Clear existing data
        materials_collection.delete_many({})
        
        # Prepare materials for MongoDB
        enhanced_materials = []
        for material in SAMPLE_MATERIALS:
            # Add MongoDB-specific fields
            enhanced_material = {
                **material,
                "material_id": material["_id"],  # Use _id as material_id
                "created_at": datetime.now(timezone.utc),
                "updated_at": datetime.now(timezone.utc),
                "version": 1,
                "status": "active"
            }
            enhanced_materials.append(enhanced_material)
        
        # Insert materials
        result = materials_collection.insert_many(enhanced_materials)
        print(f"✅ Migrated {len(result.inserted_ids)} materials to MongoDB")
        
        # Verify migration
        count = materials_collection.count_documents({})
        print(f"✅ Total materials in database: {count}")
        
        return True
        
    except Exception as e:
        print(f"❌ Migration failed: {e}")
        return False

def create_sample_users():
    """Create sample users for testing"""
    try:
        users_collection = db_manager.get_collection('users')
        
        # Clear existing users
        users_collection.delete_many({})
        
        sample_users = [
            {
                "user_id": "brand_user_001",
                "email": "brand@vaude.com",
                "role": "brand",
                "company": "Vaude",
                "created_at": datetime.now(timezone.utc),
                "status": "active"
            },
            {
                "user_id": "innovator_user_001", 
                "email": "innovator@fashionforgood.com",
                "role": "innovator",
                "company": "Fashion for Good",
                "created_at": datetime.now(timezone.utc),
                "status": "active"
            },
            {
                "user_id": "supplier_user_001",
                "email": "supplier@ecofiber.cl",
                "role": "supplier", 
                "company": "EcoFiber Chile",
                "created_at": datetime.now(timezone.utc),
                "status": "active"
            }
        ]
        
        result = users_collection.insert_many(sample_users)
        print(f"✅ Created {len(result.inserted_ids)} sample users")
        
        return True
        
    except Exception as e:
        print(f"❌ User creation failed: {e}")
        return False

def verify_migration():
    """Verify migration was successful"""
    try:
        materials_collection = db_manager.get_collection('materials')
        users_collection = db_manager.get_collection('users')
        
        # Check materials
        materials_count = materials_collection.count_documents({})
        print(f"📊 Materials in database: {materials_count}")
        
        # Check users
        users_count = users_collection.count_documents({})
        print(f"📊 Users in database: {users_count}")
        
        # Sample material query
        sample_material = materials_collection.find_one({"type": "cotton"})
        if sample_material:
            print(f"📋 Sample material: {sample_material['name']}")
        
        # Sample user query
        sample_user = users_collection.find_one({"role": "brand"})
        if sample_user:
            print(f"👤 Sample user: {sample_user['email']} ({sample_user['role']})")
        
        return True
        
    except Exception as e:
        print(f"❌ Verification failed: {e}")
        return False

if __name__ == "__main__":
    print("🚀 Starting data migration to MongoDB...")
    print("=" * 50)
    
    # Run migration steps
    if migrate_materials():
        if create_sample_users():
            if verify_migration():
                print("=" * 50)
                print("✅ Migration completed successfully!")
                print("🎉 Ready to start enhanced backend development")
            else:
                print("❌ Migration verification failed")
                sys.exit(1)
        else:
            print("❌ User creation failed")
            sys.exit(1)
    else:
        print("❌ Material migration failed")
        sys.exit(1)