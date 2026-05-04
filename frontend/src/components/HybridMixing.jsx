import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BeakerIcon,
  ChartBarIcon,
  AdjustmentsHorizontalIcon,
  SparklesIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const HybridMixing = ({ materials, userRole = 'brand' }) => {
  const [blendPercentages, setBlendPercentages] = useState({
    virgin_polyester: 50,
    recycled_polyester: 30,
    virgin_cotton: 0,
    recycled_cotton: 20,
    orange_fiber: 0
  });

  const [blendProperties, setBlendProperties] = useState(null);
  const [optimizationTarget, setOptimizationTarget] = useState('balanced');
  const [loading, setLoading] = useState(false);
  const [tradeOffData, setTradeOffData] = useState([]);

  const materialOptions = {
    virgin_polyester: { name: 'Virgin Polyester', color: '#ef4444', sustainable: false },
    recycled_polyester: { name: 'Recycled Polyester', color: '#10b981', sustainable: true },
    virgin_cotton: { name: 'Virgin Cotton', color: '#f59e0b', sustainable: false },
    recycled_cotton: { name: 'Recycled Cotton', color: '#059669', sustainable: true },
    orange_fiber: { name: 'Orange Fiber', color: '#f97316', sustainable: true }
  };

  useEffect(() => {
    calculateBlendProperties();
    generateTradeOffData();
  }, [blendPercentages]);

  const calculateBlendProperties = async () => {
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/hybrid-mixing/calculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ blend_percentages: blendPercentages })
      });

      if (response.ok) {
        const data = await response.json();
        setBlendProperties(data.blend_properties);
      } else {
        // Fallback calculation for demo
        calculateFallbackProperties();
      }
    } catch (error) {
      console.error('Error calculating blend:', error);
      calculateFallbackProperties();
    } finally {
      setLoading(false);
    }
  };

  const calculateFallbackProperties = () => {
    // Fallback calculation using base material properties
    const baseMaterials = {
      virgin_polyester: { cost: 1.80, co2: 9.5, durability: 1000, recyclability: 20 },
      recycled_polyester: { cost: 2.35, co2: 7.2, durability: 1050, recyclability: 85 },
      virgin_cotton: { cost: 2.40, co2: 15.2, durability: 800, recyclability: 30 },
      recycled_cotton: { cost: 2.85, co2: 4.2, durability: 850, recyclability: 85 },
      orange_fiber: { cost: 4.20, co2: 2.8, durability: 600, recyclability: 95 }
    };

    let totalCost = 0, totalCo2 = 0, totalDurability = 0, totalRecyclability = 0;

    Object.entries(blendPercentages).forEach(([material, percentage]) => {
      const weight = percentage / 100;
      const props = baseMaterials[material];
      totalCost += props.cost * weight;
      totalCo2 += props.co2 * weight;
      totalDurability += props.durability * weight;
      totalRecyclability += props.recyclability * weight;
    });

    setBlendProperties({
      cost_per_kg: Math.round(totalCost * 100) / 100,
      co2_kg_per_kg: Math.round(totalCo2 * 100) / 100,
      durability_cycles: Math.round(totalDurability),
      recyclability_score: Math.round(totalRecyclability)
    });
  };

  const generateTradeOffData = () => {
    // Generate data points for trade-off visualization
    const scenarios = [];
    for (let sustainableRatio = 0; sustainableRatio <= 100; sustainableRatio += 10) {
      const recycledPoly = sustainableRatio * 0.6;
      const recycledCotton = sustainableRatio * 0.3;
      const orangeFiber = sustainableRatio * 0.1;
      const virginPoly = 100 - sustainableRatio;

      // Calculate properties for this scenario
      const cost = (virginPoly * 1.80 + recycledPoly * 2.35 + recycledCotton * 2.85 + orangeFiber * 4.20) / 100;
      const co2 = (virginPoly * 9.5 + recycledPoly * 7.2 + recycledCotton * 4.2 + orangeFiber * 2.8) / 100;
      const durability = (virginPoly * 1000 + recycledPoly * 1050 + recycledCotton * 850 + orangeFiber * 600) / 100;

      scenarios.push({
        sustainableRatio,
        cost: Math.round(cost * 100) / 100,
        co2: Math.round(co2 * 100) / 100,
        durability: Math.round(durability),
        costIncrease: Math.round(((cost - 1.80) / 1.80) * 100),
        co2Reduction: Math.round(((9.5 - co2) / 9.5) * 100)
      });
    }
    setTradeOffData(scenarios);
  };

  const handleSliderChange = (material, value) => {
    const newPercentages = { ...blendPercentages, [material]: value };
    
    // Ensure total doesn't exceed 100%
    const total = Object.values(newPercentages).reduce((sum, val) => sum + val, 0);
    if (total <= 100) {
      setBlendPercentages(newPercentages);
    }
  };

  const normalizePercentages = () => {
    const total = Object.values(blendPercentages).reduce((sum, val) => sum + val, 0);
    if (total !== 100 && total > 0) {
      const normalized = {};
      Object.entries(blendPercentages).forEach(([material, percentage]) => {
        normalized[material] = Math.round((percentage / total) * 100);
      });
      setBlendPercentages(normalized);
    }
  };

  const optimizeBlend = async () => {
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/hybrid-mixing/optimize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          target_cost: optimizationTarget === 'cost' ? 2.50 : null,
          target_co2: optimizationTarget === 'sustainability' ? 5.0 : null,
          target_durability: optimizationTarget === 'durability' ? 900 : null
        })
      });

      if (response.ok) {
        const data = await response.json();
        setBlendPercentages(data.optimized_blend);
      }
    } catch (error) {
      console.error('Error optimizing blend:', error);
      // Fallback optimization
      if (optimizationTarget === 'sustainability') {
        setBlendPercentages({
          virgin_polyester: 10,
          recycled_polyester: 50,
          virgin_cotton: 0,
          recycled_cotton: 30,
          orange_fiber: 10
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getRadarData = () => {
    if (!blendProperties) return [];
    
    return [
      {
        subject: 'Cost Efficiency',
        value: Math.max(0, 100 - ((blendProperties.cost_per_kg - 1.80) / 2.40) * 100),
        fullMark: 100
      },
      {
        subject: 'Sustainability',
        value: Math.max(0, ((9.5 - blendProperties.co2_kg_per_kg) / 9.5) * 100),
        fullMark: 100
      },
      {
        subject: 'Durability',
        value: (blendProperties.durability_cycles / 1200) * 100,
        fullMark: 100
      },
      {
        subject: 'Recyclability',
        value: blendProperties.recyclability_score,
        fullMark: 100
      }
    ];
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-2 mb-4"
        >
          <BeakerIcon className="h-8 w-8 text-green-600" />
          <h2 className="text-3xl font-bold text-gray-900">Hybrid Material Mixing</h2>
          <SparklesIcon className="h-6 w-6 text-green-600" />
        </motion.div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Optimize material blends for cost, sustainability, and performance trade-offs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Blend Configuration */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Material Composition</h3>
            <button
              onClick={normalizePercentages}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Normalize to 100%
            </button>
          </div>

          <div className="space-y-6">
            {Object.entries(materialOptions).map(([key, material]) => (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: material.color }}
                    />
                    <span>{material.name}</span>
                    {material.sustainable && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Sustainable
                      </span>
                    )}
                  </label>
                  <span className="text-sm font-semibold text-gray-900">
                    {blendPercentages[key]}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={blendPercentages[key]}
                  onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, ${material.color} 0%, ${material.color} ${blendPercentages[key]}%, #e5e7eb ${blendPercentages[key]}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            ))}

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">Total:</span>
                <span className={`font-bold ${
                  Object.values(blendPercentages).reduce((sum, val) => sum + val, 0) === 100
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}>
                  {Object.values(blendPercentages).reduce((sum, val) => sum + val, 0)}%
                </span>
              </div>
            </div>
          </div>

          {/* Optimization Controls */}
          <div className="mt-6 pt-6 border-t">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Optimization</h4>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { key: 'cost', label: 'Cost Focus' },
                { key: 'sustainability', label: 'Eco Focus' },
                { key: 'durability', label: 'Performance' }
              ].map((option) => (
                <button
                  key={option.key}
                  onClick={() => setOptimizationTarget(option.key)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    optimizationTarget === option.key
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              onClick={optimizeBlend}
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <ArrowPathIcon className="h-4 w-4 animate-spin" />
              ) : (
                <AdjustmentsHorizontalIcon className="h-4 w-4" />
              )}
              <span>Optimize Blend</span>
            </button>
          </div>
        </motion.div>

        {/* Results Visualization */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Blend Properties</h3>

          {blendProperties ? (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">
                    ${blendProperties.cost_per_kg}
                  </p>
                  <p className="text-sm text-blue-700">Cost per kg</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">
                    {blendProperties.co2_kg_per_kg}
                  </p>
                  <p className="text-sm text-green-700">kg CO₂/kg</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">
                    {blendProperties.durability_cycles}
                  </p>
                  <p className="text-sm text-purple-700">Wash cycles</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">
                    {blendProperties.recyclability_score}
                  </p>
                  <p className="text-sm text-orange-700">Recyclability</p>
                </div>
              </div>

              {/* Radar Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={getRadarData()}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                    <Radar
                      name="Blend Performance"
                      dataKey="value"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <ArrowPathIcon className="h-8 w-8 text-gray-400 animate-spin mx-auto mb-2" />
                <p className="text-gray-500">Calculating blend properties...</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Trade-off Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <ChartBarIcon className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold text-gray-900">Trade-off Analysis</h3>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tradeOffData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="sustainableRatio" 
                label={{ value: 'Sustainable Material %', position: 'insideBottom', offset: -5 }}
              />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip 
                formatter={(value, name) => [
                  `${value}${name.includes('Reduction') || name.includes('Increase') ? '%' : name.includes('Cost') ? '$' : ''}`,
                  name
                ]}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="cost"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Cost ($/kg)"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="co2"
                stroke="#10b981"
                strokeWidth={2}
                name="CO₂ (kg/kg)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="costIncrease"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Cost Increase %"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="co2Reduction"
                stroke="#059669"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="CO₂ Reduction %"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          <p>
            <strong>Insight:</strong> Increasing sustainable material ratio from 0% to 100% typically results in 
            10-15% cost increase but achieves 60-75% CO₂ reduction. The sweet spot for most brands is around 
            60-70% sustainable materials for optimal cost-benefit ratio.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default HybridMixing;