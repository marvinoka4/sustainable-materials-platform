import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon,
  SparklesIcon,
  BeakerIcon,
  CubeIcon,
  FireIcon,
  CloudIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid';
import WaterIcon from './WaterIcon';

const MaterialCard = ({ material, isSelected, onSelect }) => {
  const [sustainabilityScore, setSustainabilityScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const getSustainabilityScore = async () => {
    if (sustainabilityScore) return;
    
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/sustainability-score/${material._id}?quantity=1000`);
      const data = await response.json();
      setSustainabilityScore(data);
    } catch (error) {
      console.error('Error fetching sustainability score:', error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'from-green-500 to-green-600';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    if (score >= 40) return 'from-orange-500 to-red-500';
    return 'from-red-500 to-red-600';
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'cotton': return 'badge-green';
      case 'polyester': return 'badge-blue';
      case 'blend': return 'badge-purple';
      default: return 'badge-gray';
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num.toString();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`card card-hover p-6 relative overflow-hidden ${
        isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''
      }`}
    >
      {/* Selection indicator */}
      <div className="absolute top-4 right-4">
        <button
          onClick={onSelect}
          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          {isSelected ? (
            <CheckCircleIconSolid className="h-6 w-6 text-primary-600" />
          ) : (
            <CheckCircleIcon className="h-6 w-6 text-gray-400 hover:text-primary-600" />
          )}
        </button>
      </div>

      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 pr-8 leading-tight">
            {material.name}
          </h3>
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          <span className={`badge ${getTypeColor(material.type)}`}>
            <CubeIcon className="h-3 w-3 mr-1" />
            {material.type}
          </span>
          {material.certifications.length > 0 && (
            <span className="badge badge-green">
              <CheckCircleIcon className="h-3 w-3 mr-1" />
              {material.certifications.length} certs
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
          {material.description}
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="metric-card">
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Cost</span>
          </div>
          <div className="text-xl font-bold text-gray-900">${material.cost_per_kg}</div>
          <div className="text-xs text-gray-500">per kg</div>
        </div>

        <div className="metric-card">
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Durability</span>
          </div>
          <div className="text-xl font-bold text-gray-900">{formatNumber(material.durability_cycles)}</div>
          <div className="text-xs text-gray-500">cycles</div>
        </div>

        <div className="metric-card">
          <div className="flex items-center space-x-2 mb-1">
            <CloudIcon className="h-3 w-3 text-gray-400" />
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">CO₂</span>
          </div>
          <div className="text-lg font-bold text-gray-900">{material.lca_metrics.co2_kg_per_kg}</div>
          <div className="text-xs text-gray-500">kg/kg</div>
        </div>

        <div className="metric-card">
          <div className="flex items-center space-x-2 mb-1">
            <WaterIcon className="h-3 w-3 text-blue-400" />
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Water</span>
          </div>
          <div className="text-lg font-bold text-gray-900">{formatNumber(material.lca_metrics.water_l_per_kg)}</div>
          <div className="text-xs text-gray-500">L/kg</div>
        </div>
      </div>

      {/* Sustainability Score */}
      {sustainabilityScore && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100"
        >
          <div className="flex items-center space-x-4">
            <div className={`sustainability-ring bg-gradient-to-r ${getScoreColor(sustainabilityScore.overall_score)}`}>
              {sustainabilityScore.overall_score}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900 mb-1">Sustainability Score</div>
              <div className="text-sm text-gray-600">
                Environmental Impact: {sustainabilityScore.score_breakdown.environmental_impact}/100
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Certifications */}
      {material.certifications.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {material.certifications.slice(0, 3).map(cert => (
              <span key={cert} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                {cert}
              </span>
            ))}
            {material.certifications.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
                +{material.certifications.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={getSustainabilityScore}
          disabled={loading}
          className={`flex-1 ${sustainabilityScore ? 'btn-secondary' : 'btn-primary'} text-sm py-2 px-4`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              <span>Loading...</span>
            </div>
          ) : sustainabilityScore ? (
            <div className="flex items-center justify-center space-x-2">
              <SparklesIcon className="h-4 w-4" />
              <span>Score Loaded</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <BeakerIcon className="h-4 w-4" />
              <span>Get Score</span>
            </div>
          )}
        </button>
        
        <div className="flex items-center px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
          <span className="text-xs font-medium text-gray-600">
            MOQ: {formatNumber(material.moq_kg)}kg
          </span>
        </div>
      </div>

      {/* Supplier info */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{material.supplier}</span>
          <span>{material.lead_time_days} days lead time</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MaterialCard;