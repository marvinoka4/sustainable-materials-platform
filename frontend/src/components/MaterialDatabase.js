import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MaterialCard from './MaterialCard';
import MaterialComparison from './MaterialComparison';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  ScaleIcon,
  XMarkIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const MaterialDatabase = ({ materials, onRefresh }) => {
  const [filteredMaterials, setFilteredMaterials] = useState(materials);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    filterMaterials();
  }, [materials, searchTerm, typeFilter, sortBy]);

  const filterMaterials = () => {
    let filtered = materials;

    if (searchTerm) {
      filtered = filtered.filter(material =>
        material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.supplier.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(material => material.type === typeFilter);
    }

    // Sort materials
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'cost-low':
          return a.cost_per_kg - b.cost_per_kg;
        case 'cost-high':
          return b.cost_per_kg - a.cost_per_kg;
        case 'durability':
          return b.durability_cycles - a.durability_cycles;
        case 'co2':
          return a.lca_metrics.co2_kg_per_kg - b.lca_metrics.co2_kg_per_kg;
        case 'sustainability':
          return b.recyclability_score - a.recyclability_score;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredMaterials(filtered);
  };

  const handleMaterialSelect = (material) => {
    setSelectedMaterials(prev => {
      const isSelected = prev.find(m => m._id === material._id);
      if (isSelected) {
        return prev.filter(m => m._id !== material._id);
      } else {
        return [...prev, material];
      }
    });
  };

  const handleCompare = () => {
    if (selectedMaterials.length >= 2) {
      setShowComparison(true);
    }
  };

  const clearSelection = () => {
    setSelectedMaterials([]);
  };

  const materialTypes = [...new Set(materials.map(m => m.type))];
  const stats = {
    total: materials.length,
    filtered: filteredMaterials.length,
    avgCost: (filteredMaterials.reduce((sum, m) => sum + m.cost_per_kg, 0) / filteredMaterials.length).toFixed(2),
    avgCO2: (filteredMaterials.reduce((sum, m) => sum + m.lca_metrics.co2_kg_per_kg, 0) / filteredMaterials.length).toFixed(1)
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">{stats.filtered}</div>
          <div className="text-sm text-gray-600">Materials Found</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-green-600">${stats.avgCost}</div>
          <div className="text-sm text-gray-600">Avg Cost/kg</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.avgCO2}</div>
          <div className="text-sm text-gray-600">Avg CO₂ kg/kg</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{selectedMaterials.length}</div>
          <div className="text-sm text-gray-600">Selected</div>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search materials, suppliers, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="select-field min-w-[120px]"
            >
              <option value="all">All Types</option>
              {materialTypes.map(type => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select-field min-w-[140px]"
            >
              <option value="name">Sort by Name</option>
              <option value="cost-low">Cost: Low to High</option>
              <option value="cost-high">Cost: High to Low</option>
              <option value="durability">Durability</option>
              <option value="co2">CO₂ Impact</option>
              <option value="sustainability">Sustainability</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-ghost flex items-center space-x-2"
            >
              <AdjustmentsHorizontalIcon className="h-4 w-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-gray-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Cost ($/kg)
                  </label>
                  <input type="range" min="0" max="5" step="0.1" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Durability (cycles)
                  </label>
                  <input type="range" min="500" max="1500" step="50" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max CO₂ Impact
                  </label>
                  <input type="range" min="0" max="20" step="0.5" className="w-full" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Selection Bar */}
      <AnimatePresence>
        {selectedMaterials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="card p-4 bg-primary-50 border-primary-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <ScaleIcon className="h-5 w-5 text-primary-600" />
                  <span className="font-medium text-primary-900">
                    {selectedMaterials.length} materials selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedMaterials.slice(0, 3).map(material => (
                    <span key={material._id} className="badge badge-blue text-xs">
                      {material.name.split(' ')[0]}
                    </span>
                  ))}
                  {selectedMaterials.length > 3 && (
                    <span className="badge badge-gray text-xs">
                      +{selectedMaterials.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {selectedMaterials.length >= 2 && (
                  <button onClick={handleCompare} className="btn-primary">
                    Compare Materials
                  </button>
                )}
                <button onClick={clearSelection} className="btn-ghost">
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Modal */}
      <AnimatePresence>
        {showComparison && (
          <MaterialComparison
            materials={selectedMaterials}
            onClose={() => setShowComparison(false)}
          />
        )}
      </AnimatePresence>

      {/* Materials Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredMaterials.map((material, index) => (
            <motion.div
              key={material._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <MaterialCard
                material={material}
                isSelected={selectedMaterials.find(m => m._id === material._id)}
                onSelect={() => handleMaterialSelect(material)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredMaterials.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <MagnifyingGlassIcon className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No materials found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search terms or filters to find more materials.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setTypeFilter('all');
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default MaterialDatabase;