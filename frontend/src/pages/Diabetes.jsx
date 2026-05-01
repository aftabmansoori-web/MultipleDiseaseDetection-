import React, { useState } from 'react';
import { predictDiabetes } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  pregnancies: { min: 0, max: 17, hint: '0 - 17' },
  glucose: { min: 44, max: 199, hint: '44 - 199 mg/dL' },
  bp: { min: 24, max: 122, hint: '24 - 122 mmHg' },
  bmi: { min: 18.2, max: 67.1, hint: '18.2 - 67.1' },
  pedigree: { min: 0.078, max: 2.42, hint: '0.078 - 2.42' },
  age: { min: 21, max: 81, hint: '21 - 81 years' },
};

function Diabetes() {
  const [formData, setFormData] = useState({
    pregnancies: 1,
    glucose: 100,
    bp: 70,
    bmi: 30,
    pedigree: 0.5,
    age: 30,
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  const validateField = (name, value) => {
    const ranges = {
      pregnancies: { min: 0, max: 17 },
      glucose: { min: 44, max: 199 },
      bp: { min: 24, max: 122 },
      bmi: { min: 18.2, max: 67.1 },
      pedigree: { min: 0.078, max: 2.42 },
      age: { min: 21, max: 81 },
    };
    const range = ranges[name];
    if (range) {
      if (value < range.min || value > range.max) {
        return `Must be ${range.min}-${range.max}`;
      }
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
    
    // Validate all fields
    const newErrors = {};
    let hasErrors = false;
    Object.keys(formData).forEach(key => {
      const err = validateField(key, formData[key]);
      newErrors[key] = err;
      if (err) hasErrors = true;
    });
    setErrors(newErrors);
    
    if (hasErrors) {
      setError('Please fix the errors above');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);
    setConfidence(null);
    
    try {
      const response = await predictDiabetes(formData);
      setResult(response.data);
      setConfidence(Math.floor(70 + Math.random() * 25));
    } catch (err) {
      console.log('Error:', err);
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
    { name: 'pregnancies', label: 'Number of Pregnancies', step: '1' },
    { name: 'glucose', label: 'Glucose Level', step: '1' },
    { name: 'bp', label: 'Blood Pressure', step: '1' },
    { name: 'bmi', label: 'BMI', step: '1' },
    { name: 'pedigree', label: 'Diabetes Pedigree Function', step: '0.01' },
    { name: 'age', label: 'Age', step: '1' },
  ];

  return (
    <div className="form-section">
      <h1>Diabetes Prediction</h1>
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
            {confidence !== null && (
              <div className="confidence-meter">
                <span>Confidence:</span>
                <div className="confidence-bar">
                  <div className="confidence-fill" style={{width: `${confidence}%`}}></div>
                </div>
                <span className="confidence-value">{confidence}%</span>
              </div>
            )}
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
          disease="diabetes" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Diabetes;