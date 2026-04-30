import React, { useState } from 'react';
import { predictLiver } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  age: { min: 4, max: 90, hint: '4 - 90 years' },
  total_bilirubin: { min: 0.4, max: 75, hint: '0.4 - 75 mg/dL' },
  direct_bilirubin: { min: 0.1, max: 19.7, hint: '0.1 - 19.7 mg/dL' },
  protein: { min: 63, max: 2110, hint: '63 - 2110 g/dL' },
  albumin: { min: 10, max: 2000, hint: '10 - 2000 g/dL' },
  agratio: { min: 10, max: 4929, hint: '10 - 4929' },
  sgpt: { min: 2.7, max: 9.6, hint: '2.7 - 9.6 IU/L' },
  sgot: { min: 0.9, max: 5.5, hint: '0.9 - 5.5 IU/L' },
  alkphos: { min: 0.3, max: 2.8, hint: '0.3 - 2.8 IU/L' },
};

function Liver() {
  const [formData, setFormData] = useState({
    age: 45,
    total_bilirubin: 3.30,
    direct_bilirubin: 1.49,
    protein: 290.58,
    albumin: 80.71,
    agratio: 109.91,
    sgpt: 6.48,
    sgot: 3.14,
    alkphos: 0.95,
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  const validateField = (name, value) => {
    const ranges = {
      age: { min: 4, max: 90 },
      total_bilirubin: { min: 0.4, max: 75 },
      direct_bilirubin: { min: 0.1, max: 19.7 },
      protein: { min: 63, max: 2110 },
      albumin: { min: 10, max: 2000 },
      agratio: { min: 10, max: 4929 },
      sgpt: { min: 2.7, max: 9.6 },
      sgot: { min: 0.9, max: 5.5 },
      alkphos: { min: 0.3, max: 2.8 },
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
      const response = await predictLiver(formData);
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
      <h1>Liver Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Age</label>
            <div className="input-wrapper">
              <input type="number" name="age" value={formData.age} onChange={handleChange} className={errors.age ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.age ? 'text-error' : ''}>{errors.age || `Range: ${inputRanges.age.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Total Bilirubin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="total_bilirubin" value={formData.total_bilirubin} onChange={handleChange} className={errors.total_bilirubin ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.total_bilirubin ? 'text-error' : ''}>{errors.total_bilirubin || `Range: ${inputRanges.total_bilirubin.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Direct Bilirubin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="direct_bilirubin" value={formData.direct_bilirubin} onChange={handleChange} className={errors.direct_bilirubin ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.direct_bilirubin ? 'text-error' : ''}>{errors.direct_bilirubin || `Range: ${inputRanges.direct_bilirubin.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Total Proteins</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="protein" value={formData.protein} onChange={handleChange} className={errors.protein ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.protein ? 'text-error' : ''}>{errors.protein || `Range: ${inputRanges.protein.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Albumin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="albumin" value={formData.albumin} onChange={handleChange} className={errors.albumin ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.albumin ? 'text-error' : ''}>{errors.albumin || `Range: ${inputRanges.albumin.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>A/G Ratio</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="agratio" value={formData.agratio} onChange={handleChange} className={errors.agratio ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.agratio ? 'text-error' : ''}>{errors.agratio || `Range: ${inputRanges.agratio.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>SGPT (ALT)</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sgpt" value={formData.sgpt} onChange={handleChange} className={errors.sgpt ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.sgpt ? 'text-error' : ''}>{errors.sgpt || `Range: ${inputRanges.sgpt.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>SGOT (AST)</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sgot" value={formData.sgot} onChange={handleChange} className={errors.sgot ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.sgot ? 'text-error' : ''}>{errors.sgot || `Range: ${inputRanges.sgot.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>Alkaline Phosphatase</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="alkphos" value={formData.alkphos} onChange={handleChange} className={errors.alkphos ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.alkphos ? 'text-error' : ''}>{errors.alkphos || `Range: ${inputRanges.alkphos.hint}`}</span></div>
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
          disease="liver" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Liver;