import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserIcon,
  BuildingOfficeIcon,
  BeakerIcon,
  TruckIcon,
  EyeIcon,
  EyeSlashIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import LeafIcon from '../LeafIcon';

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('brand');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    company: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const roles = [
    {
      id: 'brand',
      name: 'Brand Manager',
      icon: BuildingOfficeIcon,
      description: 'Fashion brands seeking sustainable materials',
      color: 'green',
      features: ['Material Discovery', 'Cost Forecasting', 'Consumer Insights', 'Hybrid Mixing']
    },
    {
      id: 'innovator',
      name: 'Innovation Manager',
      icon: BeakerIcon,
      description: 'R&D teams developing new materials',
      color: 'blue',
      features: ['Market Research', 'Trend Analysis', 'Material Testing', 'Collaboration']
    },
    {
      id: 'supplier',
      name: 'Supplier',
      icon: TruckIcon,
      description: 'Material suppliers and manufacturers',
      color: 'purple',
      features: ['Supply Chain', 'Digital Passports', 'Certifications', 'Demand Forecasting']
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Demo login - in production, this would authenticate with backend
    const userData = {
      id: `${selectedRole}_${Date.now()}`,
      email: formData.email || `demo@${selectedRole}.com`,
      name: formData.name || `Demo ${roles.find(r => r.id === selectedRole)?.name}`,
      role: selectedRole,
      company: formData.company || `Demo ${selectedRole === 'brand' ? 'Brand' : selectedRole === 'innovator' ? 'Innovation Lab' : 'Supplier'} Co.`,
      created_at: new Date().toISOString()
    };

    onLogin(userData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getRoleColor = (roleId) => {
    const role = roles.find(r => r.id === roleId);
    const colors = {
      green: 'from-green-500 to-emerald-600',
      blue: 'from-blue-500 to-indigo-600',
      purple: 'from-purple-500 to-violet-600'
    };
    return colors[role?.color] || colors.green;
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <LeafIcon className="h-12 w-12 text-green-600" />
            <SparklesIcon className="h-8 w-8 text-green-500" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Sustainable Materials Platform
          </h2>
          <p className="text-lg text-gray-600">
            AI-driven material adoption for the circular economy
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Role Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900 text-center lg:text-left">
              Choose Your Role
            </h3>
            
            <div className="space-y-4">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <motion.button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                      selectedRole === role.id
                        ? 'border-green-500 bg-green-50 shadow-lg'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${getRoleColor(role.id)} text-white`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                          {role.name}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3">
                          {role.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {role.features.map((feature, index) => (
                            <span
                              key={index}
                              className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {isLogin ? 'Welcome Back' : 'Get Started'}
              </h3>
              <p className="text-gray-600">
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>

              {!isLogin && (
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your company name"
                  />
                </div>
              )}

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                    ) : (
                      <EyeIcon className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all bg-gradient-to-r ${getRoleColor(selectedRole)} hover:shadow-lg transform hover:scale-105`}
              >
                {isLogin ? 'Sign In' : 'Create Account'} as {roles.find(r => r.id === selectedRole)?.name}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-green-600 hover:text-green-800 font-medium"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>

            {/* Demo Access */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600 mb-4">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => {
                      setSelectedRole(role.id);
                      handleSubmit({ preventDefault: () => {} });
                    }}
                    className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Demo {role.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="p-4">
              <BeakerIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900">30+ Materials</h4>
              <p className="text-sm text-gray-600">Comprehensive database</p>
            </div>
            <div className="p-4">
              <SparklesIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900">AI Mixing</h4>
              <p className="text-sm text-gray-600">Hybrid material optimization</p>
            </div>
            <div className="p-4">
              <UserIcon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900">Consumer Insights</h4>
              <p className="text-sm text-gray-600">Real-time sentiment analysis</p>
            </div>
            <div className="p-4">
              <TruckIcon className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900">Blockchain Traceability</h4>
              <p className="text-sm text-gray-600">Farm-to-closet transparency</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;