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
        const response = await predictLiver(formData);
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
      <h1>Liver Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Age</label>
            <div className="input-wrapper">
              <input type="number" name="age" value={formData.age} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.age.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Total Bilirubin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="total_bilirubin" value={formData.total_bilirubin} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.total_bilirubin.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Direct Bilirubin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="direct_bilirubin" value={formData.direct_bilirubin} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.direct_bilirubin.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Total Proteins</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="protein" value={formData.protein} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.protein.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Albumin</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="albumin" value={formData.albumin} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.albumin.hint}</span></div>
          </div>
          <div className="form-group">
            <label>A/G Ratio</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="agratio" value={formData.agratio} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.agratio.hint}</span></div>
          </div>
          <div className="form-group">
            <label>SGPT (ALT)</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sgpt" value={formData.sgpt} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.sgpt.hint}</span></div>
          </div>
          <div className="form-group">
            <label>SGOT (AST)</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="sgot" value={formData.sgot} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.sgot.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Alkaline Phosphatase</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="alkphos" value={formData.alkphos} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.alkphos.hint}</span></div>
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