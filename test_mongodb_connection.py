#!/usr/bin/env python3
"""
MongoDB Atlas Connection Test Script
Run this before the main setup to verify your MongoDB Atlas connection works
"""

import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from datetime import datetime, timezone

def test_mongodb_connection():
    """Test MongoDB Atlas connection with comprehensive checks"""
    
    print("🧪 Testing MongoDB Atlas Connection...")
    print("=" * 50)
    
    # Get connection string from user
    print("\n📋 Please enter your MongoDB Atlas connection string:")
    print("Format: mongodb+srv://username:password@cluster.mongodb.net/")
    print("(You can get this from Atlas → Database → Connect → Connect your application)")
    
    MONGODB_URI = input("\nConnection String: ").strip()
    
    if not MONGODB_URI:
        print("❌ No connection string provided")
        return False
    
    DATABASE_NAME = "sustainable_materials"
    
    try:
        print(f"\n🔌 Connecting to MongoDB Atlas...")
        client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=5000)
        
        # Test basic connection
        print("⏳ Testing basic connection...")
        client.admin.command('ping')
        print("✅ Basic connection successful!")
        
        # Test database access
        print(f"⏳ Testing database access for '{DATABASE_NAME}'...")
        db = client[DATABASE_NAME]
        
        # List existing collections
        collections = db.list_collection_names()
        print(f"✅ Database '{DATABASE_NAME}' accessible")
        print(f"📋 Existing collections: {collections if collections else 'None (new database)'}")
        
        # Test write operation
        print("⏳ Testing write permissions...")
        test_collection = db.connection_test
        test_doc = {
            "test": "connection_verification",
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "success"
        }
        result = test_collection.insert_one(test_doc)
        print(f"✅ Write test successful! Document ID: {result.inserted_id}")
        
        # Test read operation
        print("⏳ Testing read permissions...")
        retrieved_doc = test_collection.find_one({"_id": result.inserted_id})
        if retrieved_doc:
            print("✅ Read test successful!")
        else:
            print("❌ Read test failed!")
            return False
        
        # Clean up test document
        print("⏳ Cleaning up test data...")
        delete_result = test_collection.delete_one({"_id": result.inserted_id})
        if delete_result.deleted_count == 1:
            print("✅ Cleanup successful!")
        else:
            print("⚠️ Cleanup warning: Test document may still exist")
        
        # Test indexing capability
        print("⏳ Testing index creation...")
        test_collection.create_index("test_field")
        indexes = list(test_collection.list_indexes())
        print(f"✅ Index creation successful! Total indexes: {len(indexes)}")
        
        # Drop test collection
        test_collection.drop()
        print("✅ Test collection cleaned up")
        
        print("\n🎉 All MongoDB Atlas tests passed!")
        print("=" * 50)
        print("✅ Connection string is valid")
        print("✅ Database access confirmed")
        print("✅ Read/write permissions verified")
        print("✅ Index creation capability confirmed")
        print("✅ Ready for platform setup!")
        
        # Save connection string for setup script
        print(f"\n💾 Saving connection string to backend/.env...")
        
        # Ensure backend directory exists
        os.makedirs("backend", exist_ok=True)
        
        # Create or update .env file
        env_content = f"""# MongoDB Atlas Configuration
MONGODB_URI={MONGODB_URI}
DATABASE_NAME={DATABASE_NAME}

# Flask Configuration
FLASK_ENV=development
SECRET_KEY=dev-secret-key-change-in-production

# Polygon Blockchain Configuration (Optional)
POLYGON_RPC_URL=https://polygon-rpc.com/
POLYGON_PRIVATE_KEY=

# JWT Configuration
JWT_SECRET_KEY=dev-jwt-secret-change-in-production

# API Keys (Optional - for real social media data)
TWITTER_API_KEY=
LINKEDIN_API_KEY=
ECOINVENT_API_KEY=
"""
        
        with open("backend/.env", "w") as f:
            f.write(env_content)
        
        print("✅ Environment file created at backend/.env")
        print("\n🚀 Next steps:")
        print("1. Run: ./setup_enhanced_platform.sh")
        print("2. The setup script will use your verified connection")
        print("3. Start platform: ./start_enhanced_platform.sh")
        
        return True
        
    except ConnectionFailure as e:
        print(f"❌ Connection failed: {e}")
        print("\n🔧 Troubleshooting steps:")
        print("1. Check your connection string format")
        print("2. Verify username and password are correct")
        print("3. Ensure your IP address is whitelisted in Atlas")
        print("4. Check if your cluster is fully deployed (not building)")
        return False
        
    except ServerSelectionTimeoutError as e:
        print(f"❌ Server selection timeout: {e}")
        print("\n🔧 Troubleshooting steps:")
        print("1. Check your internet connection")
        print("2. Verify the cluster hostname in your connection string")
        print("3. Ensure your IP is whitelisted (try 0.0.0.0/0 for testing)")
        print("4. Check if there are any firewall restrictions")
        return False
        
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        print(f"Error type: {type(e).__name__}")
        print("\n🔧 Troubleshooting steps:")
        print("1. Double-check your connection string")
        print("2. Verify your MongoDB Atlas cluster is running")
        print("3. Check database user permissions")
        print("4. Try creating a new database user if issues persist")
        return False
    
    finally:
        try:
            client.close()
        except:
            pass

def show_atlas_setup_reminder():
    """Show MongoDB Atlas setup instructions"""
    print("🗄️ MongoDB Atlas Setup Reminder")
    print("=" * 50)
    print("\nIf you haven't set up MongoDB Atlas yet:")
    print("\n1. 🌐 Go to https://cloud.mongodb.com")
    print("2. 📝 Create account or sign in")
    print("3. 🏗️ Create new project: 'sustainable-materials-platform'")
    print("4. 🗄️ Create M0 Sandbox cluster (FREE)")
    print("   - Provider: AWS")
    print("   - Region: us-east-1, eu-west-1, or ap-southeast-2 (green regions)")
    print("   - Name: sustainable-materials-cluster")
    print("\n5. 👤 Create database user:")
    print("   - Username: platform_user")
    print("   - Password: [generate secure password]")
    print("   - Privileges: Read and write to any database")
    print("\n6. 🌐 Configure network access:")
    print("   - Add IP: 0.0.0.0/0 (allow from anywhere - for development)")
    print("\n7. 🗄️ Create database:")
    print("   - Database name: sustainable_materials")
    print("   - Collection name: materials")
    print("\n8. 🔗 Get connection string:")
    print("   - Database → Connect → Connect your application")
    print("   - Driver: Python 3.6+")
    print("   - Copy connection string and replace <password>")
    print("\nThen run this test script again!")

if __name__ == "__main__":
    print("🌱 Sustainable Materials Platform - MongoDB Atlas Connection Test")
    print("=" * 70)
    
    # Check if user wants setup instructions
    print("\nDo you need MongoDB Atlas setup instructions?")
    show_instructions = input("Enter 'y' for instructions, or press Enter to test connection: ").strip().lower()
    
    if show_instructions == 'y':
        show_atlas_setup_reminder()
        print("\nAfter setting up Atlas, run this script again to test your connection.")
    else:
        success = test_mongodb_connection()
        
        if success:
            print("\n🎯 Ready to proceed with platform setup!")
        else:
            print("\n❌ Please fix the connection issues and try again.")
            print("💡 Run this script with 'y' to see setup instructions.")