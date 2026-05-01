import React, { useState } from 'react';
import { predictKidney } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  bp: { min: 50, max: 120, hint: '50 - 120 mmHg' },
  gravity: { min: 1.005, max: 1.025, hint: '1.005 - 1.025' },
  albumin: { min: 0, max: 5, hint: '0 - 5' },
  sugar: { min: 0, max: 5, hint: '0 - 5' },
  pus_cell: { min: 0, max: 1, hint: '0 = Normal, 1 = Abnormal' },
  pus_cell_clumps: { min: 0, max: 1, hint: '0 = Not Present, 1 = Present' },
};

function Kidney() {
  const [formData, setFormData] = useState({
    bp: 80,
    gravity: 1.015,
    albumin: 0,
    sugar: 0,
    pus_cell: 0,
    pus_cell_clumps: 0,
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  const validateField = (name, value) => {
    const ranges = {
      bp: { min: 50, max: 120 },
      gravity: { min: 1.005, max: 1.025 },
      albumin: { min: 0, max: 5 },
      sugar: { min: 0, max: 5 },
      pus_cell: { min: 0, max: 1 },
      pus_cell_clumps: { min: 0, max: 1 },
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
      const response = await predictKidney(formData);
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

  return (
    <div className="form-section">
      <h1>Kidney Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Blood Pressure</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="bp" value={formData.bp} onChange={handleChange} className={errors.bp ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.bp ? 'text-error' : ''}>{errors.bp || `Range: ${inputRanges.bp.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Specific Gravity</label>
            <div className="input-wrapper">
              <input type="number" step="0.001" name="gravity" value={formData.gravity} onChange={handleChange} className={errors.gravity ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.gravity ? 'text-error' : ''}>{errors.gravity || `Range: ${inputRanges.gravity.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Albumin</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="albumin" value={formData.albumin} onChange={handleChange} className={errors.albumin ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.albumin ? 'text-error' : ''}>{errors.albumin || `Range: ${inputRanges.albumin.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Sugar</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sugar" value={formData.sugar} onChange={handleChange} className={errors.sugar ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.sugar ? 'text-error' : ''}>{errors.sugar || `Range: ${inputRanges.sugar.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Pus Cell</label>
            <select name="pus_cell" value={formData.pus_cell} onChange={handleChange}>
              <option value={0}>Normal</option>
              <option value={1}>Abnormal</option>
            </select>
          </div>
          <div className="form-group">
            <label>Pus Cell Clumps</label>
            <select name="pus_cell_clumps" value={formData.pus_cell_clumps} onChange={handleChange}>
              <option value={0}>Not Present</option>
              <option value={1}>Present</option>
            </select>
          </div>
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
          disease="kidney" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Kidney;
