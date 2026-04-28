import React, { useState } from 'react';
import { predictDiabetes } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  pregnancies: { min: 0, max: 17, hint: '0 - 17' },
  glucose: { min: 44, max: 199, hint: '44 - 199 mg/dL' },
  bp: { min: 24, max: 122, hint: '24 - 122 mmHg' },
  bmi: { min: 18, max: 67, hint: '18 - 67' },
  pedigree: { min: 0.08, max: 2.42, hint: '0.08 - 2.42' },
  age: { min: 21, max: 81, hint: '21 - 81 years' },
};

function Diabetes() {
  const [formData, setFormData] = useState({
    pregnancies: 1,
    glucose: 100,
    bp: 70,
    bmi: 30,
    pedigree: 0.5,
    age: 18,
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
    let lastError = 'Prediction failed. Please try again.';
    
    while (retries > 0) {
      try {
        const response = await predictDiabetes(formData);
        setResult(response.data);
        setLoading(false);
        return;
      } catch (err) {
        retries--;
        lastError = err.response?.data?.detail || 'Connection error. Retrying...';
        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
    }
    
    setError(lastError);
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
          disease="diabetes" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Diabetes;