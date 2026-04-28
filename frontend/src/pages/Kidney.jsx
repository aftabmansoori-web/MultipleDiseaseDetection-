import React, { useState } from 'react';
import { predictKidney } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  bp: { min: 50, max: 200, hint: '50 - 200 mmHg' },
  gravity: { min: 1.0, max: 1.03, hint: '1.000 - 1.030' },
  albumin: { min: 0, max: 5, hint: '0 - 5 (g/dL)' },
  sugar: { min: 0, max: 5, hint: '0 - 5' },
  rbc: { min: 0, max: 1, hint: '0 = Normal, 1 = Abnormal' },
  pbc: { min: 0, max: 1, hint: '0 = Normal, 1 = Abnormal' },
  pcclumps: { min: 0, max: 1, hint: '0 = Not Present, 1 = Present' },
};

function Kidney() {
  const [formData, setFormData] = useState({
    bp: 80,
    gravity: 1.015,
    albumin: 0,
    sugar: 0,
    rbc: 0,
    pbc: 0,
    pcclumps: 0,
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
        const response = await predictKidney(formData);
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

  return (
    <div className="form-section">
      <h1>Kidney Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Blood Pressure</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="bp" value={formData.bp} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.bp.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Specific Gravity</label>
            <div className="input-wrapper">
              <input type="number" step="0.001" name="gravity" value={formData.gravity} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.gravity.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Albumin</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="albumin" value={formData.albumin} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.albumin.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Sugar</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sugar" value={formData.sugar} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.sugar.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Red Blood Cells</label>
            <select name="rbc" value={formData.rbc} onChange={handleChange}>
              <option value={0}>Normal</option>
              <option value={1}>Abnormal</option>
            </select>
          </div>
          <div className="form-group">
            <label>Pus Cells</label>
            <select name="pbc" value={formData.pbc} onChange={handleChange}>
              <option value={0}>Normal</option>
              <option value={1}>Abnormal</option>
            </select>
          </div>
          <div className="form-group">
            <label>Pus Cell Clumps</label>
            <select name="pcclumps" value={formData.pcclumps} onChange={handleChange}>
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