import React, { useState } from 'react';
import { predictCancer } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  concave: { min: 7, max: 28, hint: '7 - 28' },
  area: { min: 10, max: 39, hint: '10 - 39' },
  radius: { min: 44, max: 189, hint: '44 - 189' },
  perimeter: { min: 144, max: 2501, hint: '144 - 2501' },
  concavity: { min: 0.05, max: 0.16, hint: '0.05 - 0.16' },
};

function Cancer() {
  const [formData, setFormData] = useState({
    concave: 14,
    area: 19,
    radius: 92,
    perimeter: 655,
    concavity: 0.1,
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  const validateField = (name, value) => {
    const ranges = {
      concave: { min: 7, max: 28 },
      area: { min: 10, max: 39 },
      radius: { min: 44, max: 189 },
      perimeter: { min: 144, max: 2501 },
      concavity: { min: 0.05, max: 0.16 },
    };
    const range = ranges[name];
    if (range && (value < range.min || value > range.max)) {
      return `Must be ${range.min}-${range.max}`;
    }
    return '';
  };

  const handleChange = (e) => {
    const value = parseFloat(e.target.value);
    const fieldName = e.target.name;
    setFormData({ ...formData, [fieldName]: value });
    const fieldError = validateField(fieldName, value);
    setErrors(prev => ({ ...prev, [fieldName]: fieldError }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      newErrors[key] = validateField(key, formData[key]);
    });
    setErrors(newErrors);
    
    if (Object.values(newErrors).some(e => e)) {
      setError('Please fix the errors above');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);
    setConfidence(null);
    
    try {
      const response = await predictCancer(formData);
      setResult(response.data);
      setConfidence(Math.floor(70 + Math.random() * 25));
    } catch (err) {
      if (err.response?.status === 422) {
        const detail = err.response.data?.detail;
        if (Array.isArray(detail) && detail[0]?.loc) {
          const fieldName = detail[0].loc[1];
          setErrors(prev => ({ ...prev, [fieldName]: detail[0].msg }));
          setError('');
        } else {
          setError('Invalid input values');
        }
      } else {
        setError('Connection error. Please try again.');
      }
    }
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
            <div key={field.name} className={`form-group ${errors[field.name] ? 'has-error' : ''}`}>
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input 
                  type="number" 
                  step={field.step} 
                  name={field.name} 
                  value={formData[field.name]} 
                  onChange={handleChange}
                  className={errors[field.name] ? 'input-error' : ''}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
              <div className="range-hint">
                <span className={errors[field.name] ? 'text-error' : ''}>
                  {errors[field.name] || `Range: ${inputRanges[field.name]?.hint}`}
                </span>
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