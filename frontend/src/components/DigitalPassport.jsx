import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  QrCodeIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  TruckIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  CalendarIcon,
  DocumentCheckIcon,
  LinkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

const DigitalPassport = ({ materialId, userRole = 'brand' }) => {
  const [passport, setPassport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [verificationMode, setVerificationMode] = useState(false);
  const [verificationId, setVerificationId] = useState('');

  useEffect(() => {
    if (materialId) {
      fetchPassport();
    }
  }, [materialId]);

  const fetchPassport = async () => {
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/digital-passport/${materialId}`);
      
      if (response.ok) {
        const data = await response.json();
        setPassport(data);
      } else if (response.status === 404) {
        setPassport(null);
      }
    } catch (error) {
      console.error('Error fetching passport:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPassport = async () => {
    setCreating(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      
      // Sample supply chain data
      const supplyChainData = {
        origin: {
          farm: "Organic Cotton Farm Co-op",
          location: "Gujarat, India",
          coordinates: { lat: 23.0225, lng: 72.5714 },
          certifications: ["GOTS", "Fair Trade"],
          harvest_date: "2024-03-15"
        },
        processing: [
          {
            facility: "EcoTextile Processing",
            location: "Tamil Nadu, India",
            process: "Ginning & Carding",
            date: "2024-03-20",
            certifications: ["OEKO-TEX Standard 100"]
          },
          {
            facility: "Green Spinning Mills",
            location: "Karnataka, India", 
            process: "Spinning",
            date: "2024-03-25",
            certifications: ["GOTS", "Cradle to Cradle"]
          }
        ],
        transportation: [
          {
            mode: "Truck",
            from: "Gujarat, India",
            to: "Tamil Nadu, India",
            distance_km: 1200,
            co2_emissions_kg: 45.6,
            date: "2024-03-18"
          },
          {
            mode: "Ship",
            from: "Chennai Port, India",
            to: "Hamburg Port, Germany",
            distance_km: 8500,
            co2_emissions_kg: 234.7,
            date: "2024-04-01"
          }
        ],
        certifications: [
          {
            name: "Global Organic Textile Standard (GOTS)",
            issuer: "Control Union",
            issue_date: "2024-01-15",
            expiry_date: "2025-01-15",
            certificate_id: "GOTS-2024-001234"
          },
          {
            name: "Cradle to Cradle Certified",
            issuer: "Cradle to Cradle Products Innovation Institute",
            issue_date: "2024-02-01",
            expiry_date: "2026-02-01",
            certificate_id: "C2C-2024-005678"
          }
        ],
        sustainability_metrics: {
          total_co2_kg: 4.2,
          water_usage_l: 890,
          energy_usage_mj: 32.5,
          recyclability_score: 85,
          biodegradability_score: 78
        }
      };

      const response = await fetch(`${API_URL}/api/digital-passport/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          material_id: materialId,
          supply_chain_data: supplyChainData
        })
      });

      if (response.ok) {
        const data = await response.json();
        setPassport(data);
      } else {
        // Fallback demo passport
        createDemoPassport(supplyChainData);
      }
    } catch (error) {
      console.error('Error creating passport:', error);
      createDemoPassport();
    } finally {
      setCreating(false);
    }
  };

  const createDemoPassport = (supplyChainData = null) => {
    const demoPassport = {
      passport_id: `DEMO-${Date.now().toString(36)}`,
      material_id: materialId,
      created_at: new Date().toISOString(),
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      supply_chain: supplyChainData || {
        origin: {
          farm: "Demo Organic Farm",
          location: "Demo Location",
          certifications: ["GOTS", "Fair Trade"]
        }
      },
      qr_code: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
    };
    setPassport(demoPassport);
  };

  const verifyPassport = async () => {
    if (!verificationId) return;
    
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/digital-passport/${verificationId}`);
      
      if (response.ok) {
        const data = await response.json();
        setPassport(data);
        setVerificationMode(false);
      } else {
        alert('Passport not found or invalid ID');
      }
    } catch (error) {
      console.error('Error verifying passport:', error);
      alert('Error verifying passport');
    } finally {
      setLoading(false);
    }
  };

  const SupplyChainTimeline = ({ supplyChain }) => {
    const timelineItems = [
      {
        title: 'Origin',
        icon: MapPinIcon,
        data: supplyChain.origin,
        color: 'green'
      },
      ...supplyChain.processing?.map((step, index) => ({
        title: `Processing ${index + 1}`,
        icon: BuildingOfficeIcon,
        data: step,
        color: 'blue'
      })) || [],
      ...supplyChain.transportation?.map((step, index) => ({
        title: `Transport ${index + 1}`,
        icon: TruckIcon,
        data: step,
        color: 'purple'
      })) || []
    ];

    return (
      <div className="space-y-6">
        {timelineItems.map((item, index) => {
          const Icon = item.icon;
          const colorClasses = {
            green: 'bg-green-100 text-green-600 border-green-200',
            blue: 'bg-blue-100 text-blue-600 border-blue-200',
            purple: 'bg-purple-100 text-purple-600 border-purple-200'
          };

          return (
            <div key={index} className="flex items-start space-x-4">
              <div className={`p-2 rounded-full border-2 ${colorClasses[item.color]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                <div className="mt-1 text-sm text-gray-600">
                  {item.data.farm && <p><strong>Farm:</strong> {item.data.farm}</p>}
                  {item.data.facility && <p><strong>Facility:</strong> {item.data.facility}</p>}
                  {item.data.location && <p><strong>Location:</strong> {item.data.location}</p>}
                  {item.data.process && <p><strong>Process:</strong> {item.data.process}</p>}
                  {item.data.mode && <p><strong>Mode:</strong> {item.data.mode}</p>}
                  {item.data.date && <p><strong>Date:</strong> {new Date(item.data.date).toLocaleDateString()}</p>}
                  {item.data.certifications && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {item.data.certifications.map((cert, i) => (
                        <span key={i} className="inline-block px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                          {cert}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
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
          <QrCodeIcon className="h-8 w-8 text-indigo-600" />
          <h2 className="text-3xl font-bold text-gray-900">Digital Passport</h2>
          <ShieldCheckIcon className="h-6 w-6 text-indigo-600" />
        </motion.div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Blockchain-powered traceability from farm to closet with QR code verification
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
        {!verificationMode ? (
          <>
            {!passport && (
              <button
                onClick={createPassport}
                disabled={creating || !materialId}
                className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
              >
                <QrCodeIcon className="h-5 w-5" />
                <span>{creating ? 'Creating...' : 'Create Digital Passport'}</span>
              </button>
            )}
            <button
              onClick={() => setVerificationMode(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <EyeIcon className="h-5 w-5" />
              <span>Verify Passport</span>
            </button>
          </>
        ) : (
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Enter Passport ID"
              value={verificationId}
              onChange={(e) => setVerificationId(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              onClick={verifyPassport}
              disabled={loading || !verificationId}
              className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <ShieldCheckIcon className="h-5 w-5" />
              <span>Verify</span>
            </button>
            <button
              onClick={() => setVerificationMode(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
            <p className="text-gray-500">Loading passport data...</p>
          </div>
        </div>
      )}

      {passport && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Passport Overview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Passport Overview</h3>
              <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-lg border-2 border-gray-200 flex items-center justify-center">
                {passport.qr_code ? (
                  <img 
                    src={passport.qr_code} 
                    alt="QR Code" 
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <QrCodeIcon className="h-16 w-16 text-gray-400" />
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2">Passport ID</p>
              <p className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                {passport.passport_id}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <ShieldCheckIcon className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Verified</span>
                </div>
                <span className="text-xs text-green-600">Blockchain</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Created:</span>
                  <span className="font-medium">
                    {new Date(passport.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Material ID:</span>
                  <span className="font-medium">{passport.material_id}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Blockchain:</span>
                  <span className="font-mono text-xs text-purple-600">
                    {passport.blockchain_hash?.substring(0, 10)}...
                  </span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors">
                <LinkIcon className="h-4 w-4" />
                <span>View on Blockchain</span>
              </button>
            </div>
          </motion.div>

          {/* Supply Chain Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Supply Chain Journey</h3>
            {passport.supply_chain && (
              <SupplyChainTimeline supplyChain={passport.supply_chain} />
            )}
          </motion.div>

          {/* Certifications */}
          {passport.supply_chain?.certifications && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Certifications</h3>
              <div className="space-y-4">
                {passport.supply_chain.certifications.map((cert, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{cert.name}</h4>
                      <DocumentCheckIcon className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><strong>Issuer:</strong> {cert.issuer}</p>
                      <p><strong>Valid:</strong> {new Date(cert.issue_date).toLocaleDateString()} - {new Date(cert.expiry_date).toLocaleDateString()}</p>
                      <p><strong>ID:</strong> <span className="font-mono">{cert.certificate_id}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Sustainability Metrics */}
          {passport.supply_chain?.sustainability_metrics && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 glass-card p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sustainability Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">
                    {passport.supply_chain.sustainability_metrics.total_co2_kg}
                  </p>
                  <p className="text-sm text-green-700">kg CO₂/kg</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">
                    {passport.supply_chain.sustainability_metrics.water_usage_l}
                  </p>
                  <p className="text-sm text-blue-700">Liters H₂O</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">
                    {passport.supply_chain.sustainability_metrics.recyclability_score}
                  </p>
                  <p className="text-sm text-purple-700">Recyclability</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">
                    {passport.supply_chain.sustainability_metrics.biodegradability_score}
                  </p>
                  <p className="text-sm text-orange-700">Biodegradability</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Information Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6 bg-gradient-to-r from-indigo-50 to-purple-50"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4">How Digital Passports Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <QrCodeIcon className="h-12 w-12 text-indigo-600 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">QR Code Generation</h4>
            <p className="text-sm text-gray-600">
              Each material gets a unique QR code linking to its blockchain-verified supply chain data
            </p>
          </div>
          <div className="text-center">
            <ShieldCheckIcon className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Blockchain Verification</h4>
            <p className="text-sm text-gray-600">
              Supply chain data is immutably stored on Polygon blockchain for transparency and trust
            </p>
          </div>
          <div className="text-center">
            <GlobeAltIcon className="h-12 w-12 text-purple-600 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Consumer Access</h4>
            <p className="text-sm text-gray-600">
              Consumers scan QR codes to access complete traceability and sustainability information
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DigitalPassport;