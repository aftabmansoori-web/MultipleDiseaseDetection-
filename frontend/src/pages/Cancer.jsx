import React, { useState } from 'react';
import { predictCancer } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  concave: { min: 0.001, max: 0.5, hint: '0.001 - 0.5' },
  area: { min: 50, max: 2500, hint: '50 - 2500' },
  radius: { min: 1, max: 50, hint: '1 - 50' },
  perimeter: { min: 10, max: 400, hint: '10 - 400' },
  concavity: { min: 0.001, max: 0.5, hint: '0.001 - 0.5' },
};

function Cancer() {
  const [formData, setFormData] = useState({
    concave: 0.012,
    area: 500.0,
    radius: 10.0,
    perimeter: 60.0,
    concavity: 0.02047,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    setShowExplanation(false);
    
    let retries = 3;
    let lastError = 'Prediction failed';
    
    while (retries > 0) {
      try {
        const response = await predictCancer(formData);
        setResult(response.data);
        setLoading(false);
        return;
      } catch (err) {
        retries--;
        if (retries > 0) await new Promise(r => setTimeout(r, 500));
        lastError = err.response?.data?.detail || 'Connection error';
      }
    }
    setError(lastError);
    setLoading(false);
  };

  const inputFields = [
    { name: 'concave', label: 'Concave Points', step: '0.001' },
    { name: 'area', label: 'Area', step: '0.1' },
    { name: 'radius', label: 'Radius', step: '0.01' },
    { name: 'perimeter', label: 'Perimeter', step: '0.1' },
    { name: 'concavity', label: 'Concavity', step: '0.001' },
  ];

  return (
    <div className="form-section">
      <h1>Breast Cancer Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {inputFields.map((field) => (
            <div key={field.name} className="form-group">
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input 
                  type="number" 
                  step={field.step} 
                  name={field.name} 
                  value={formData[field.name]} 
                  onChange={handleChange}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
              <div className="range-hint">
                <span>Range: {inputRanges[field.name]?.hint}</span>
              </div>
            </div>
          ))}
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get Result'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {result && (
        <>
          <div className={`result ${result.prediction === 1 ? 'positive' : 'negative'}`}>
            <div className="result-icon">
              {result.prediction === 1 ? '⚠️' : '✅'}
            </div>
            <h3>{result.result}</h3>
            <p className="result-message">
              {result.prediction === 1 
                ? 'Please consult a healthcare professional for further evaluation.'
                : 'Continue maintaining a healthy lifestyle and regular check-ups.'}
            </p>
            <button className="btn btn-info" onClick={() => setShowExplanation(true)}>
              Get Health Information
            </button>
          </div>
        </>
      )}
      {showExplanation && result && (
        <ExplanationPanel 
          disease="cancer" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Cancer;