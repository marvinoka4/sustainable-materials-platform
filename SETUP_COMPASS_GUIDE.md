# 🧭 MongoDB Compass Connection Guide

## **Connect to Local MongoDB**

### **Step 1: Open MongoDB Compass**
1. Open MongoDB Compass application on your desktop
2. You should see a connection screen

### **Step 2: Connection String**
Use this connection string:
```
mongodb://localhost:27017
```

### **Step 3: Connect**
1. Paste the connection string in the "New Connection" field
2. Click "Connect"
3. You should see your databases listed

### **Step 4: Navigate to Database**
1. Look for database named: `sustainable_materials_dev`
2. Click on it to expand
3. You should see collections:
   - `materials` (10 documents)
   - `users` (3 documents)
   - `user_specs` (empty)

### **If Database Doesn't Appear**
The database might not be visible if MongoDB isn't running or data wasn't migrated properly.

**Quick Fix:**
1. Ensure MongoDB is running
2. Re-run the migration script
3. Refresh Compass