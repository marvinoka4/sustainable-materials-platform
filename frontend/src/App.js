import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MaterialDatabase from './components/MaterialDatabase';
import CostForecasting from './components/CostForecasting';
import SpecUpload from './components/SpecUpload';
import HybridMixing from './components/HybridMixing';
import ConsumerInsights from './components/ConsumerInsights';
import DigitalPassport from './components/DigitalPassport';
import LeafIcon from './components/LeafIcon';
import { 
  BeakerIcon, 
  ChartBarIcon, 
  CloudArrowUpIcon,
  SparklesIcon,
  GlobeAltIcon,
  UserGroupIcon,
  QrCodeIcon
} from '@heroicons/react/24/outline';

function App() {
  const [activeTab, setActiveTab] = useState('database');
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    {
      id: 'database',
      name: 'Material Database',
      icon: BeakerIcon,
      description: 'Browse & compare sustainable materials'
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
      description: 'Predict future material costs'
    },
    {
      id: 'passport',
      name: 'Digital Passports',
      icon: QrCodeIcon,
      description: 'Blockchain traceability'
    },
    {
      id: 'upload',
      name: 'Upload Specs',
      icon: CloudArrowUpIcon,
      description: 'Get AI-powered recommendations'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-700 to-green-600"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-2">
                <LeafIcon className="h-12 w-12 text-white" />
                <SparklesIcon className="h-8 w-8 text-white/80" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Sustainable Materials
              <span className="block text-4xl md:text-5xl font-light text-white/90 mt-2">
                Platform
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              AI-driven material adoption with LCA benchmarking, cost forecasting, and sustainability insights
            </p>
            
            <div className="flex items-center justify-center mt-8 space-x-8 text-white/80">
              <div className="flex items-center space-x-2">
                <GlobeAltIcon className="h-5 w-5" />
                <span className="text-sm">Carbon Neutral Hosting</span>
              </div>
              <div className="flex items-center space-x-2">
                <BeakerIcon className="h-5 w-5" />
                <span className="text-sm">AI-Powered Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <ChartBarIcon className="h-5 w-5" />
                <span className="text-sm">10-Year Forecasting</span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        {/* Navigation Tabs */}
        <motion.nav 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl p-2 mb-8"
        >
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-tab flex-1 flex items-center justify-center space-x-3 p-4 ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-medium">{tab.name}</div>
                    <div className="text-xs text-gray-500 hidden sm:block">{tab.description}</div>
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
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
              {activeTab === 'database' && (
                <MaterialDatabase materials={materials} onRefresh={fetchMaterials} />
              )}
              {activeTab === 'mixing' && (
                <HybridMixing materials={materials} userRole="brand" />
              )}
              {activeTab === 'insights' && (
                <ConsumerInsights userRole="brand" />
              )}
              {activeTab === 'forecasting' && (
                <CostForecasting materials={materials} enhanced={true} />
              )}
              {activeTab === 'passport' && (
                <DigitalPassport materialId={materials[0]?.id || materials[0]?._id} userRole="brand" />
              )}
              {activeTab === 'upload' && (
                <SpecUpload materials={materials} />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-20 py-12 border-t border-gray-200">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <LeafIcon className="h-6 w-6 text-green-600" />
              <span className="text-gray-600">Powered by renewable energy</span>
            </div>
            <p className="text-gray-500 text-sm">
              Supporting circular economy and sustainable material adoption
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;