import React, { useState } from 'react';

const SpecUpload = ({ materials }) => {
  const [specifications, setSpecifications] = useState({
    material_type: '',
    min_durability: '',
    max_cost_per_kg: '',
    max_co2_impact: '',
    max_water_usage: '',
    required_certifications: [],
    quantity_needed: '',
    timeline: ''
  });
  const [matchingMaterials, setMatchingMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleInputChange = (field, value) => {
    setSpecifications(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCertificationChange = (certification, checked) => {
    setSpecifications(prev => ({
      ...prev,
      required_certifications: checked
        ? [...prev.required_certifications, certification]
        : prev.required_certifications.filter(cert => cert !== certification)
    }));
  };

  const uploadSpecifications = async () => {
    setLoading(true);
    setUploadStatus('');

    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/upload-specs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: 'demo_user',
          specifications: specifications
        })
      });

      const data = await response.json();
      setMatchingMaterials(data.matching_materials);
      setUploadStatus('success');
    } catch (error) {
      console.error('Error uploading specifications:', error);
      setUploadStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const availableCertifications = ['GOTS', 'GRS', 'OCS', 'Cradle to Cradle', 'OEKO-TEX', 'Fair Trade', 'SCS', 'Biobased'];

  return (
    <div className="tab-content">
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>Upload Material Specifications</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Define your material requirements and get AI-powered recommendations.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3>Basic Requirements</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Material Type:
              </label>
              <select
                value={specifications.material_type}
                onChange={(e) => handleInputChange('material_type', e.target.value)}
                className="filter-select"
                style={{ width: '100%' }}
              >
                <option value="">Any type</option>
                <option value="cotton">Cotton</option>
                <option value="polyester">Polyester</option>
                <option value="blend">Blend</option>
              </select>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Minimum Durability (cycles):
              </label>
              <input
                type="number"
                value={specifications.min_durability}
                onChange={(e) => handleInputChange('min_durability', Number(e.target.value))}
                className="search-input"
                placeholder="e.g., 800"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Maximum Cost ($/kg):
              </label>
              <input
                type="number"
                step="0.01"
                value={specifications.max_cost_per_kg}
                onChange={(e) => handleInputChange('max_cost_per_kg', Number(e.target.value))}
                className="search-input"
                placeholder="e.g., 3.50"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Quantity Needed (kg):
              </label>
              <input
                type="number"
                value={specifications.quantity_needed}
                onChange={(e) => handleInputChange('quantity_needed', Number(e.target.value))}
                className="search-input"
                placeholder="e.g., 5000"
              />
            </div>
          </div>

          <div>
            <h3>Environmental Constraints</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Max CO₂ Impact (kg/kg):
              </label>
              <input
                type="number"
                step="0.1"
                value={specifications.max_co2_impact}
                onChange={(e) => handleInputChange('max_co2_impact', Number(e.target.value))}
                className="search-input"
                placeholder="e.g., 5.0"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Max Water Usage (L/kg):
              </label>
              <input
                type="number"
                value={specifications.max_water_usage}
                onChange={(e) => handleInputChange('max_water_usage', Number(e.target.value))}
                className="search-input"
                placeholder="e.g., 1000"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Timeline:
              </label>
              <select
                value={specifications.timeline}
                onChange={(e) => handleInputChange('timeline', e.target.value)}
                className="filter-select"
                style={{ width: '100%' }}
              >
                <option value="">Select timeline</option>
                <option value="immediate">Immediate (1-2 weeks)</option>
                <option value="short">Short term (1-3 months)</option>
                <option value="medium">Medium term (3-6 months)</option>
                <option value="long">Long term (6+ months)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Required Certifications:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                {availableCertifications.map(cert => (
                  <label key={cert} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input
                      type="checkbox"
                      checked={specifications.required_certifications.includes(cert)}
                      onChange={(e) => handleCertificationChange(cert, e.target.checked)}
                    />
                    <span style={{ fontSize: '0.9rem' }}>{cert}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button
            onClick={uploadSpecifications}
            disabled={loading}
            className="btn btn-primary"
            style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}
          >
            {loading ? 'Finding Matches...' : 'Find Matching Materials'}
          </button>
        </div>

        {uploadStatus === 'success' && (
          <div className="success">
            Specifications uploaded successfully! Found {matchingMaterials.length} matching materials.
          </div>
        )}

        {uploadStatus === 'error' && (
          <div className="error">
            Error uploading specifications. Please try again.
          </div>
        )}
      </div>

      {matchingMaterials.length > 0 && (
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Matching Materials ({matchingMaterials.length} found)</h3>
          
          <div className="materials-grid">
            {matchingMaterials.map(material => (
              <div key={material._id} className="material-card">
                <div className="material-header">
                  <div>
                    <h4 className="material-name">{material.name}</h4>
                    <span className="material-type">{material.type}</span>
                  </div>
                </div>

                <p className="material-description">{material.description}</p>

                <div className="material-metrics">
                  <div className="metric">
                    <div className="metric-value">${material.cost_per_kg}</div>
                    <div className="metric-label">Cost/kg</div>
                  </div>
                  <div className="metric">
                    <div className="metric-value">{material.durability_cycles}</div>
                    <div className="metric-label">Durability</div>
                  </div>
                  <div className="metric">
                    <div className="metric-value">{material.lca_metrics.co2_kg_per_kg}</div>
                    <div className="metric-label">CO₂ kg/kg</div>
                  </div>
                  <div className="metric">
                    <div className="metric-value">{material.moq_kg}</div>
                    <div className="metric-label">MOQ (kg)</div>
                  </div>
                </div>

                <div className="certifications">
                  {material.certifications.map(cert => (
                    <span key={cert} className="certification-badge">{cert}</span>
                  ))}
                </div>

                <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#e8f5e8', borderRadius: '4px' }}>
                  <div style={{ fontSize: '0.9rem', color: '#155724' }}>
                    ✓ Matches your specifications
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecUpload;