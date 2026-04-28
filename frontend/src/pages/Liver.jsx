import React, { useState } from 'react';
import { predictLiver } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  total_bilirubin: { min: 0.1, max: 20, hint: '0.1 - 20 mg/dL' },
  direct_bilirubin: { min: 0.0, max: 10, hint: '0.0 - 10 mg/dL' },
  alkeline: { min: 20, max: 300, hint: '20 - 300 IU/L' },
  alamine: { min: 5, max: 200, hint: '5 - 200 IU/L' },
  protein: { min: 4, max: 10, hint: '4 - 10 g/dL' },
  albumin: { min: 2, max: 6, hint: '2 - 6 g/dL' },
  agratio: { min: 0.5, max: 3.0, hint: '0.5 - 3.0' },
};

function Liver() {
  const [formData, setFormData] = useState({
    total_bilirubin: 1.0,
    direct_bilirubin: 0.3,
    alkeline: 80,
    alamine: 25,
    protein: 6.5,
    albumin: 4.0,
    agratio: 1.2,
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
            <label>Alkaline Phosphatase</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="alkeline" value={formData.alkeline} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.alkeline.hint}</span></div>
          </div>
          <div className="form-group">
            <label>Alamine Aminotransferase</label>
            <div className="input-wrapper">
              <input type="number" step="1" name="alamine" value={formData.alamine} onChange={handleChange} />
            </div>
            <div className="range-hint"><span>Range: {inputRanges.alamine.hint}</span></div>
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