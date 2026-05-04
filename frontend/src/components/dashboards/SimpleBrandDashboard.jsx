import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  BeakerIcon,
  TrendingUpIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import HybridMixing from '../HybridMixing';
import ConsumerInsights from '../ConsumerInsights';
import CostForecasting from '../CostForecasting';

const SimpleBrandDashboard = ({ user, materials }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [kpis, setKpis] = useState({
    costSavings: 0,
    co2Reduction: 0,
    complianceScore: 0,
    riskLevel: 'low'
  });

  useEffect(() => {
    // Calculate brand-specific KPIs
    calculateBrandKPIs();
  }, [materials]);

  const calculateBrandKPIs = () => {
    // Simulate brand-specific calculations
    setKpis({
      costSavings: 23.5, // Percentage cost savings vs conventional
      co2Reduction: 67.2, // Percentage CO2 reduction
      complianceScore: 89, // EU 2027 compliance readiness
      riskLevel: 'medium' // Supply chain risk assessment
    });
  };

  const sections = [
    {
      id: 'overview',
      name: 'Overview',
      icon: ChartBarIcon,
      description: 'Key metrics and alerts'
    },
    {
      id: 'mixing',
      name: 'Material Mixing',
      icon: BeakerIcon,
      description: 'Hybrid blend optimization'
    },
    {
      id: 'insights',
      name: 'Consumer Insights',
      icon: UserGroupIcon,
      description: 'Market sentiment analysis'
    },
    {
      id: 'forecasting',
      name: 'Cost Forecasting',
      icon: TrendingUpIcon,
      description: 'Future cost predictions'
    }
  ];

  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const OverviewSection = () => (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cost Savings</p>
              <p className="text-3xl font-bold text-green-600">{kpis.costSavings}%</p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-green-600" />
          </div>
          <p className="text-xs text-gray-500 mt-2">vs conventional materials</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">CO₂ Reduction</p>
              <p className="text-3xl font-bold text-green-600">{kpis.co2Reduction}%</p>
            </div>
            <GlobeAltIcon className="h-8 w-8 text-green-600" />
          </div>
          <p className="text-xs text-gray-500 mt-2">carbon footprint decrease</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">EU Compliance</p>
              <p className="text-3xl font-bold text-blue-600">{kpis.complianceScore}%</p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-xs text-gray-500 mt-2">2027 readiness score</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Supply Risk</p>
              <p className={`text-sm font-bold px-2 py-1 rounded-full ${getRiskColor(kpis.riskLevel)}`}>
                {kpis.riskLevel.toUpperCase()}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
          </div>
          <p className="text-xs text-gray-500 mt-2">supply chain assessment</p>
        </motion.div>
      </div>

      {/* Alerts & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800">EU PFAS Ban Impact</p>
                <p className="text-xs text-yellow-700">3 materials in your portfolio affected by 2027 regulations</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <CheckCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-800">New Certification Available</p>
                <p className="text-xs text-blue-700">Cradle to Cradle Gold certification now available for 2 suppliers</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Smart Recommendations</h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
              <p className="text-sm font-medium text-green-800">Optimize Material Mix</p>
              <p className="text-xs text-green-700">Switch to 60% recycled polyester blend for 15% cost reduction</p>
              <button className="text-xs text-green-600 hover:text-green-800 mt-1 font-medium">
                View Details →
              </button>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-400">
              <p className="text-sm font-medium text-purple-800">Consumer Sentiment Alert</p>
              <p className="text-xs text-purple-700">85% positive sentiment for recycled cotton - consider increasing usage</p>
              <button className="text-xs text-purple-600 hover:text-purple-800 mt-1 font-medium">
                View Insights →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Brand Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {user?.name || 'Brand Manager'}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Sustainability Score</p>
                <p className="text-2xl font-bold text-green-600">8.7/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{section.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeSection === 'overview' && <OverviewSection />}
          {activeSection === 'mixing' && <HybridMixing materials={materials} userRole="brand" />}
          {activeSection === 'insights' && <ConsumerInsights userRole="brand" />}
          {activeSection === 'forecasting' && <CostForecasting materials={materials} enhanced={true} />}
        </motion.div>
      </div>
    </div>
  );
};

export default SimpleBrandDashboard;