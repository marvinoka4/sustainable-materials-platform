# MongoDB Schema Documentation

## Collections

### materials
Primary collection storing material information and sustainability metrics.

```javascript
{
  _id: ObjectId,
  name: String,                    // Material name
  type: String,                    // "cotton", "polyester", "blend"
  description: String,             // Detailed description
  cost_per_kg: Number,            // Cost in USD per kilogram
  durability_cycles: Number,       // Number of wash/wear cycles
  supplier: String,               // Supplier name
  moq_kg: Number,                 // Minimum order quantity in kg
  lead_time_days: Number,         // Lead time in days
  lca_metrics: {
    co2_kg_per_kg: Number,        // CO2 emissions per kg of material
    water_l_per_kg: Number,       // Water usage in liters per kg
    energy_mj_per_kg: Number      // Energy usage in megajoules per kg
  },
  recyclability_score: Number,     // 0-100 recyclability score
  transparency_score: Number,      // 0-100 supply chain transparency
  social_score: Number,           // 0-100 social impact score
  certifications: [String],       // Array of certification names
  created_at: Date,
  updated_at: Date
}
```

### user_specs
Collection storing user-uploaded specifications and requirements.

```javascript
{
  _id: ObjectId,
  user_id: String,                // User identifier
  specifications: {
    material_type: String,        // Preferred material type
    min_durability: Number,       // Minimum durability requirement
    max_cost_per_kg: Number,      // Maximum acceptable cost
    max_co2_impact: Number,       // Maximum CO2 impact
    max_water_usage: Number,      // Maximum water usage
    required_certifications: [String], // Required certifications
    quantity_needed: Number,      // Quantity needed in kg
    timeline: String              // Timeline requirement
  },
  uploaded_at: Date,
  status: String,                 // "pending_analysis", "processed", "matched"
  matching_materials: [ObjectId] // References to matching materials
}
```

### cost_forecasts
Collection storing generated cost forecasts (optional caching).

```javascript
{
  _id: ObjectId,
  material_id: ObjectId,          // Reference to material
  forecast_years: Number,         // Number of years forecasted
  forecast_data: [{
    year: Number,
    predicted_cost: Number,
    confidence_interval: [Number, Number],
    factors: {
      regulation_impact: Number,
      volatility_factor: Number,
      market_trend: Number
    }
  }],
  generated_at: Date,
  expires_at: Date               // Cache expiration
}
```

## Indexes

### materials collection
```javascript
// Text search index
db.materials.createIndex({ "name": "text", "description": "text" })

// Filter indexes
db.materials.createIndex({ "type": 1 })
db.materials.createIndex({ "cost_per_kg": 1 })
db.materials.createIndex({ "durability_cycles": 1 })
db.materials.createIndex({ "lca_metrics.co2_kg_per_kg": 1 })
db.materials.createIndex({ "lca_metrics.water_l_per_kg": 1 })

// Compound indexes for common queries
db.materials.createIndex({ "type": 1, "cost_per_kg": 1 })
db.materials.createIndex({ "type": 1, "durability_cycles": 1 })
```

### user_specs collection
```javascript
db.user_specs.createIndex({ "user_id": 1 })
db.user_specs.createIndex({ "uploaded_at": 1 })
db.user_specs.createIndex({ "status": 1 })
```

### cost_forecasts collection
```javascript
db.cost_forecasts.createIndex({ "material_id": 1 })
db.cost_forecasts.createIndex({ "expires_at": 1 }, { expireAfterSeconds: 0 })
```

## Sample Queries

### Find materials by type and cost range
```javascript
db.materials.find({
  type: "cotton",
  cost_per_kg: { $lte: 3.50 }
}).sort({ cost_per_kg: 1 })
```

### Search materials by text
```javascript
db.materials.find({
  $text: { $search: "recycled cotton" }
}).sort({ score: { $meta: "textScore" } })
```

### Find sustainable materials
```javascript
db.materials.find({
  "lca_metrics.co2_kg_per_kg": { $lt: 5.0 },
  "lca_metrics.water_l_per_kg": { $lt: 1000 },
  recyclability_score: { $gte: 80 }
})
```

### Aggregate sustainability scores
```javascript
db.materials.aggregate([
  {
    $addFields: {
      avg_sustainability: {
        $avg: ["$recyclability_score", "$transparency_score", "$social_score"]
      }
    }
  },
  { $sort: { avg_sustainability: -1 } }
])
```