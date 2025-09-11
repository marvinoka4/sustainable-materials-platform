#!/bin/bash

echo "🧭 MongoDB Compass Connection Guide"
echo "=================================="

# Check if MongoDB is running
if pgrep -x "mongod" > /dev/null; then
    echo "✅ MongoDB is running"
else
    echo "❌ MongoDB not running - starting it..."
    brew services start mongodb/brew/mongodb-community
    sleep 3
fi

# Check database
echo ""
echo "📊 Database Status:"
mongosh sustainable_materials_dev --quiet --eval "
console.log('Database: sustainable_materials_dev');
console.log('Materials count:', db.materials.countDocuments({}));
console.log('Users count:', db.users.countDocuments({}));
console.log('');
console.log('Sample materials:');
db.materials.find({}, {name: 1, type: 1}).limit(3).forEach(doc => {
    console.log('  •', doc.name, '(' + doc.type + ')');
});
"

echo ""
echo "🧭 MongoDB Compass Connection:"
echo "   Connection String: mongodb://localhost:27017"
echo "   Database Name: sustainable_materials_dev"
echo ""
echo "📁 Expected Collections:"
echo "   • materials (26 documents)"
echo "   • users (3 documents)"  
echo "   • user_specs (empty)"
echo ""
echo "🔧 If Compass doesn't show database:"
echo "   1. Click 'Refresh' in Compass"
echo "   2. Try connection: mongodb://127.0.0.1:27017"
echo "   3. Restart Compass application"