import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CostForecasting = ({ materials }) => {
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [forecastData, setForecastData] = useState(null);
  const [forecastYears, setForecastYears] = useState(10);
  const [loading, setLoading] = useState(false);

  const generateForecast = async () => {
    if (!selectedMaterial) return;

    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/forecast/${selectedMaterial}?years=${forecastYears}`);
      const data = await response.json();
      setForecastData(data);
    } catch (error) {
      console.error('Error generating forecast:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = forecastData?.forecast.map(item => ({
    year: item.year,
    cost: item.predicted_cost,
    lower: item.confidence_interval[0],
    upper: item.confidence_interval[1]
  }));

  return (
    <div className="tab-content">
      <div className="forecast-controls" style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>Forward Cost Curve Forecasting</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Predict material costs over 1-10 years considering EU 2027 regulations, supply volatility, and MOQs.
        </p>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
              Select Material:
            </label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="filter-select"
              style={{ width: '100%' }}
            >
              <option value="">Choose a material...</option>
              {materials.map(material => (
                <option key={material._id} value={material._id}>
                  {material.name} (${material.cost_per_kg}/kg)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
              Forecast Years:
            </label>
            <select
              value={forecastYears}
              onChange={(e) => setForecastYears(Number(e.target.value))}
              className="filter-select"
            >
              <option value={5}>5 years</option>
              <option value={10}>10 years</option>
            </select>
          </div>

          <button
            onClick={generateForecast}
            disabled={!selectedMaterial || loading}
            className="btn btn-primary"
            style={{ padding: '0.75rem 2rem' }}
          >
            {loading ? 'Generating...' : 'Generate Forecast'}
          </button>
        </div>
      </div>

      {forecastData && (
        <div className="forecast-chart">
          <h3>{forecastData.material_name} - Cost Forecast</h3>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            Current cost: ${forecastData.current_cost}/kg | 
            Includes EU 2027 regulation impact (+15%) and supply volatility
          </p>

          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis 
                label={{ value: 'Cost ($/kg)', angle: -90, position: 'insideLeft' }}
                domain={['dataMin - 0.5', 'dataMax + 0.5']}
              />
              <Tooltip 
                formatter={(value, name) => [`$${value.toFixed(2)}`, name]}
                labelFormatter={(year) => `Year: ${year}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="cost" 
                stroke="#667eea" 
                strokeWidth={3}
                name="Predicted Cost"
                dot={{ fill: '#667eea', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="lower" 
                stroke="#28a745" 
                strokeDasharray="5 5"
                name="Lower Bound"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="upper" 
                stroke="#dc3545" 
                strokeDasharray="5 5"
                name="Upper Bound"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>

          <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '6px' }}>
              <h4>Key Factors</h4>
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                <li>EU 2027 regulations (+15% impact)</li>
                <li>Supply chain volatility (±5%)</li>
                <li>Market demand trends</li>
                <li>Raw material availability</li>
              </ul>
            </div>
            
            <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '6px' }}>
              <h4>Forecast Summary</h4>
              <p><strong>5-year outlook:</strong> ${chartData?.[4]?.cost.toFixed(2)}/kg</p>
              <p><strong>10-year outlook:</strong> ${chartData?.[9]?.cost.toFixed(2)}/kg</p>
              <p><strong>Average growth:</strong> {chartData && (((chartData[chartData.length-1].cost / forecastData.current_cost) ** (1/forecastYears) - 1) * 100).toFixed(1)}% annually</p>
            </div>
          </div>
        </div>
      )}

      {!forecastData && !loading && (
        <div style={{ 
          background: 'white', 
          padding: '3rem', 
          borderRadius: '8px', 
          textAlign: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Select a material to generate cost forecasts</h3>
          <p style={{ color: '#666' }}>
            Our AI-driven forecasting considers regulatory changes, supply volatility, and market dynamics.
          </p>
        </div>
      )}
    </div>
  );
};

export default CostForecasting;