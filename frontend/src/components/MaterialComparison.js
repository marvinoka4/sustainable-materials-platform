import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon,
  ScaleIcon,
  CurrencyDollarIcon,
  CloudIcon,
  SparklesIcon,
  TrophyIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import WaterIcon from './WaterIcon';

const MaterialComparison = ({ materials, onClose }) => {
  const [comparisonData, setComparisonData] = useState(null);
  const [quantity, setQuantity] = useState(1000);
  const [loading, setLoading] = useState(true);

  const fetchComparison = async () => {
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/materials/compare`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          material_ids: materials.map(m => m._id),
          quantity: quantity
        })
      });
      const data = await response.json();
      setComparisonData(data);
    } catch (error) {
      console.error('Error fetching comparison:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComparison();
  }, [materials, quantity]);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    if (score >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getBestValue = (data, key, isLower = false) => {
    if (!data || data.length === 0) return null;
    return data.reduce((best, item) => {
      const value = key.includes('.') 
        ? key.split('.').reduce((obj, k) => obj[k], item)
        : item[key];
      const bestValue = key.includes('.') 
        ? key.split('.').reduce((obj, k) => obj[k], best)
        : best[key];
      
      return isLower ? (value < bestValue ? item : best) : (value > bestValue ? item : best);
    });
  };

  const formatNumber = (num) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num.toLocaleString();
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <div className="card max-w-md w-full p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading comparison...</p>
        </div>
      </motion.div>
    );
  }

  const bestCost = getBestValue(comparisonData, 'total_cost', true);
  const bestSustainability = getBestValue(comparisonData, 'lca_impact.sustainability_score');
  const bestCO2 = getBestValue(comparisonData, 'lca_impact.co2_kg', true);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="card max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <ScaleIcon className="h-6 w-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900">Material Comparison</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Quantity (kg):</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="input-field w-24 py-2"
                min="1"
                step="100"
              />
            </div>
            <button onClick={onClose} className="btn-ghost p-2">
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="card p-4 bg-gradient-to-r from-green-50 to-green-100 border-green-200">
              <div className="flex items-center space-x-3">
                <TrophyIcon className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-sm font-medium text-green-800">Best Cost</div>
                  <div className="text-lg font-bold text-green-900">
                    {bestCost?.material.name}
                  </div>
                  <div className="text-sm text-green-700">
                    ${bestCost?.total_cost.toFixed(2)} total
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-center space-x-3">
                <SparklesIcon className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-sm font-medium text-blue-800">Most Sustainable</div>
                  <div className="text-lg font-bold text-blue-900">
                    {bestSustainability?.material.name}
                  </div>
                  <div className="text-sm text-blue-700">
                    {bestSustainability?.lca_impact.sustainability_score}/100 score
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-4 bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
              <div className="flex items-center space-x-3">
                <CloudIcon className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-sm font-medium text-purple-800">Lowest CO₂</div>
                  <div className="text-lg font-bold text-purple-900">
                    {bestCO2?.material.name}
                  </div>
                  <div className="text-sm text-purple-700">
                    {bestCO2?.lca_impact.co2_kg} kg CO₂
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Material
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      <div className="flex items-center justify-center space-x-1">
                        <CurrencyDollarIcon className="h-4 w-4" />
                        <span>Cost/kg</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      <div className="flex items-center justify-center space-x-1">
                        <ChartBarIcon className="h-4 w-4" />
                        <span>Total Cost</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      <div className="flex items-center justify-center space-x-1">
                        <CloudIcon className="h-4 w-4" />
                        <span>CO₂ Impact</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      <div className="flex items-center justify-center space-x-1">
                        <WaterIcon className="h-4 w-4 text-blue-500" />
                        <span>Water Impact</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      <div className="flex items-center justify-center space-x-1">
                        <SparklesIcon className="h-4 w-4" />
                        <span>Sustainability</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonData?.map((item, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.material.type === 'cotton' ? 'bg-green-500' :
                            item.material.type === 'polyester' ? 'bg-blue-500' : 'bg-purple-500'
                          }`}></div>
                          <div>
                            <div className="font-semibold text-gray-900">{item.material.name}</div>
                            <div className="text-sm text-gray-500 capitalize">{item.material.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="font-medium text-gray-900">
                          ${item.material.cost_per_kg}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className={`font-bold ${
                          item === bestCost ? 'text-green-600' : 'text-gray-900'
                        }`}>
                          ${item.total_cost.toFixed(2)}
                        </div>
                        {item === bestCost && (
                          <div className="text-xs text-green-600 font-medium">Best Value</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className={`font-medium ${
                          item === bestCO2 ? 'text-green-600' : 'text-gray-900'
                        }`}>
                          {formatNumber(item.lca_impact.co2_kg)} kg
                        </div>
                        {item === bestCO2 && (
                          <div className="text-xs text-green-600 font-medium">Lowest</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="font-medium text-gray-900">
                          {formatNumber(item.lca_impact.water_l)} L
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          getScoreColor(item.lca_impact.sustainability_score)
                        }`}>
                          {item.lca_impact.sustainability_score}
                          {item === bestSustainability && (
                            <TrophyIcon className="h-3 w-3 ml-1" />
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Insights */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Cost Analysis</h4>
              <p className="text-sm text-gray-600">
                The cost difference between the most and least expensive options is{' '}
                <span className="font-medium">
                  ${Math.max(...comparisonData.map(item => item.total_cost)) - 
                    Math.min(...comparisonData.map(item => item.total_cost))}
                </span>{' '}
                for {quantity}kg.
              </p>
            </div>
            
            <div className="card p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Environmental Impact</h4>
              <p className="text-sm text-gray-600">
                Choosing the most sustainable option could save{' '}
                <span className="font-medium">
                  {(Math.max(...comparisonData.map(item => item.lca_impact.co2_kg)) - 
                    Math.min(...comparisonData.map(item => item.lca_impact.co2_kg))).toFixed(1)} kg CO₂
                </span>{' '}
                compared to the least sustainable.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MaterialComparison;