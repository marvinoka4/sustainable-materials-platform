import os
from pymongo import MongoClient
from datetime import datetime, timezone
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class DatabaseManager:
    def __init__(self):
        self.client = None
        self.db = None
        self.connect()
    
    def connect(self):
        """Connect to MongoDB"""
        try:
            mongodb_uri = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/sustainable_materials_dev')
            db_name = os.getenv('MONGODB_DB_NAME', 'sustainable_materials_dev')
            
            self.client = MongoClient(mongodb_uri)
            self.db = self.client[db_name]
            
            # Test connection
            self.client.admin.command('ping')
            logger.info(f"✅ Connected to MongoDB: {db_name}")
            
            # Initialize collections if they don't exist
            self.initialize_collections()
            
        except Exception as e:
            logger.error(f"❌ MongoDB connection failed: {e}")
            raise
    
    def initialize_collections(self):
        """Initialize collections with indexes"""
        try:
            # Materials collection
            self.db.materials.create_index([("material_id", 1)], unique=True)
            self.db.materials.create_index([("type", 1)])
            self.db.materials.create_index([("name", "text"), ("description", "text")])
            
            # Users collection
            self.db.users.create_index([("email", 1)], unique=True)
            self.db.users.create_index([("user_id", 1)], unique=True)
            
            # User specifications collection
            self.db.user_specs.create_index([("user_id", 1)])
            self.db.user_specs.create_index([("created_at", -1)])
            
            logger.info("✅ Database collections initialized")
            
        except Exception as e:
            logger.error(f"❌ Collection initialization failed: {e}")
    
    def get_collection(self, collection_name):
        """Get a specific collection"""
        return self.db[collection_name]
    
    def close_connection(self):
        """Close database connection"""
        if self.client:
            self.client.close()
            logger.info("✅ MongoDB connection closed")

# Global database instance
db_manager = DatabaseManager()