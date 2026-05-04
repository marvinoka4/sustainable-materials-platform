import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import existing components
import MaterialDatabase from './components/MaterialDatabase';
import CostForecasting from './components/CostForecasting';
import SpecUpload from './components/SpecUpload';
import LeafIcon from './components/LeafIcon';

// Import new enhanced components
import SimpleBrandDashboard from './components/dashboards/SimpleBrandDashboard';
import InnovatorDashboard from './components/dashboards/InnovatorDashboard';
import SupplierDashboard from './components/dashboards/SupplierDashboard';
import HybridMixing from './components/HybridMixing';
import ConsumerInsights from './components/ConsumerInsights';
import DigitalPassport from './components/DigitalPassport';
import Login from './components/auth/Login';
import AppHeader from './components/common/AppHeader';

import { 
  BeakerIcon, 
  ChartBarIcon, 
  CloudArrowUpIcon,
  SparklesIcon,
  GlobeAltIcon,
  UserGroupIcon,
  QrCodeIcon,
  CogIcon
} from '@heroicons/react/24/outline';

function AppEnhanced() {
  const [user, setUser] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/materials`);
      const data = await response.json();
      setMaterials(data);
    } catch (error) {
      console.error('Error fetching materials:', error);
      // Fallback demo data
      setMaterials([
        {
          id: "1",
          name: "Recycled Cotton Blend",
          type: "cotton",
          cost_per_kg: 3.20,
          durability_cycles: 850,
          lca_metrics: { co2_kg_per_kg: 4.2, water_l_per_kg: 890 },
          certifications: ["GOTS", "Cradle to Cradle"],
          recyclability_score: 85
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setActiveTab('dashboard');
  };

  // Role-based navigation tabs
  const getNavigationTabs = (userRole) => {
    const baseTabs = [
      {
        id: 'dashboard',
        name: 'Dashboard',
        icon: ChartBarIcon,
        description: 'Overview and key metrics'
      }
    ];

    const roleTabs = {
      brand: [
        {
          id: 'materials',
          name: 'Materials',
          icon: BeakerIcon,
          description: 'Browse sustainable materials'
        },
        {
          id: 'mixing',
          name: 'Hybrid Mixing',
          icon: SparklesIcon,
          description: 'Optimize material blends'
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
          icon: ChartBarIcon,
          description: 'Future cost predictions'
        },
        {
          id: 'passport',
          name: 'Digital Passports',
          icon: QrCodeIcon,
          description: 'Blockchain traceability'
        }
      ],
      innovator: [
        {
          id: 'materials',
          name: 'Materials',
          icon: BeakerIcon,
          description: 'Research materials database'
        },
        {
          id: 'insights',
          name: 'Market Insights',
          icon: UserGroupIcon,
          description: 'Consumer trends & sentiment'
        },
        {
          id: 'mixing',
          name: 'R&D Mixing',
          icon: SparklesIcon,
          description: 'Experimental blends'
        },
        {
          id: 'upload',
          name: 'Upload Specs',
          icon: CloudArrowUpIcon,
          description: 'Share innovations'
        }
      ],
      supplier: [
        {
          id: 'materials',
          name: 'Materials',
          icon: BeakerIcon,
          description: 'Manage material catalog'
        },
        {
          id: 'passport',
          name: 'Digital Passports',
          icon: QrCodeIcon,
          description: 'Supply chain tracking'
        },
        {
          id: 'forecasting',
          name: 'Market Forecasting',
          icon: ChartBarIcon,
          description: 'Demand predictions'
        },
        {
          id: 'upload',
          name: 'Certifications',
          icon: CloudArrowUpIcon,
          description: 'Upload certificates'
        }
      ]
    };

    return [...baseTabs, ...(roleTabs[userRole] || roleTabs.brand)];
  };

  // Role-based dashboard component
  const getDashboardComponent = (userRole) => {
    switch (userRole) {
      case 'brand':
        return <SimpleBrandDashboard user={user} materials={materials} />;
      case 'innovator':
        return <InnovatorDashboard user={user} materials={materials} />;
      case 'supplier':
        return <SupplierDashboard user={user} materials={materials} />;
      default:
        return <SimpleBrandDashboard user={user} materials={materials} />;
    }
  };

  // If not logged in, show login
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  const navigationTabs = getNavigationTabs(user.role);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
        {/* App Header */}
        <AppHeader user={user} onLogout={handleLogout} />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Navigation Tabs */}
          <motion.nav 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-2 mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {navigationTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`nav-tab flex items-center space-x-2 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id 
                        ? 'bg-green-100 text-green-700 shadow-md' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium text-sm">{tab.name}</div>
                      <div className="text-xs opacity-75 hidden sm:block">{tab.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.nav>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-20"
              >
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 text-lg">Loading sustainable materials...</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="animate-fade-in"
              >
                {activeTab === 'dashboard' && getDashboardComponent(user.role)}
                {activeTab === 'materials' && (
                  <MaterialDatabase materials={materials} onRefresh={fetchMaterials} userRole={user.role} />
                )}
                {activeTab === 'mixing' && (
                  <HybridMixing materials={materials} userRole={user.role} />
                )}
                {activeTab === 'insights' && (
                  <ConsumerInsights userRole={user.role} />
                )}
                {activeTab === 'forecasting' && (
                  <CostForecasting materials={materials} enhanced={true} userRole={user.role} />
                )}
                {activeTab === 'passport' && (
                  <DigitalPassport materialId={materials[0]?.id} userRole={user.role} />
                )}
                {activeTab === 'upload' && (
                  <SpecUpload materials={materials} userRole={user.role} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="mt-20 py-12 border-t border-gray-200 bg-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <LeafIcon className="h-6 w-6 text-green-600" />
                <span className="text-gray-600">Powered by 100% renewable energy</span>
                <GlobeAltIcon className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-gray-500 text-sm mb-2">
                Supporting circular economy and sustainable material adoption
              </p>
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                <span>Version 2.0.0</span>
                <span>•</span>
                <span>MongoDB Atlas</span>
                <span>•</span>
                <span>Polygon Blockchain</span>
                <span>•</span>
                <span>Carbon Neutral Hosting</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default AppEnhanced;