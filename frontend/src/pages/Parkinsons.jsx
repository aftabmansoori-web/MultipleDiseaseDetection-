import React, { useState } from 'react';
import { predictParkinsons } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  fo: { min: 88, max: 260, hint: '88 - 260 Hz' },
  fhi: { min: 102, max: 592, hint: '102 - 592 Hz' },
  flo: { min: 65, max: 239, hint: '65 - 239 Hz' },
  jitter_percent: { min: 0, max: 0.03, hint: '0 - 0.03' },
  jitter_abs: { min: 0, max: 0.0001, hint: '0 - 0.0001' },
  rap: { min: 0, max: 0.02, hint: '0 - 0.02' },
  ppq: { min: 0, max: 0.02, hint: '0 - 0.02' },
  ddp: { min: 0, max: 0.06, hint: '0 - 0.06' },
  shimmer: { min: 0.01, max: 0.12, hint: '0.01 - 0.12' },
  shimmer_db: { min: 0.09, max: 1.3, hint: '0.09 - 1.3 dB' },
  apq3: { min: 0, max: 0.06, hint: '0 - 0.06' },
  apq5: { min: 0.01, max: 0.08, hint: '0.01 - 0.08' },
  apq: { min: 0.01, max: 0.14, hint: '0.01 - 0.14' },
  dda: { min: 0.01, max: 0.17, hint: '0.01 - 0.17' },
  nhr: { min: 0, max: 0.31, hint: '0 - 0.31' },
  hnr: { min: 8, max: 33, hint: '8 - 33' },
  rpde: { min: 0, max: 1, hint: '0 - 1' },
  dfa: { min: 0.26, max: 0.69, hint: '0.26 - 0.69' },
  spread1: { min: 0.57, max: 0.83, hint: '0.57 - 0.83' },
  spread2: { min: -7.96, max: -2.43, hint: '-7.96 - -2.43' },
  d2: { min: 0.01, max: 0.45, hint: '0.01 - 0.45' },
  ppe: { min: 1.42, max: 3.67, hint: '1.42 - 3.67' },
};

function Parkinsons() {
  const [formData, setFormData] = useState({
    fo: 154.23, fhi: 197.10, flo: 116.32, jitter_percent: 0.0062,
    jitter_abs: 0.00003, rap: 0.0033, ppq: 0.0034, ddp: 0.0099,
    shimmer: 0.0297, shimmer_db: 0.28, apq3: 0.0157, apq5: 0.0179,
    apq: 0.0241, dda: 0.047, nhr: 0.0248, hnr: 21.89, rpde: 0.75,
    dfa: 0.50, spread1: 0.72, spread2: -5.68, d2: 0.23, ppe: 2.38,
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
        const response = await predictParkinsons(formData);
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
    { name: 'fo', label: 'MDVP:Fo(Hz)', step: '0.01' },
    { name: 'fhi', label: 'MDVP:Fhi(Hz)', step: '0.01' },
    { name: 'flo', label: 'MDVP:Flo(Hz)', step: '0.01' },
    { name: 'jitter_percent', label: 'Jitter(%)', step: '0.001' },
    { name: 'jitter_abs', label: 'Jitter(Abs)', step: '0.00001' },
    { name: 'rap', label: 'RAP', step: '0.001' },
    { name: 'ppq', label: 'PPQ', step: '0.001' },
    { name: 'ddp', label: 'DDP', step: '0.001' },
    { name: 'shimmer', label: 'Shimmer', step: '0.001' },
    { name: 'shimmer_db', label: 'Shimmer(dB)', step: '0.01' },
  ];

  const inputFields2 = [
    { name: 'apq3', label: 'APQ3', step: '0.001' },
    { name: 'apq5', label: 'APQ5', step: '0.001' },
    { name: 'apq', label: 'APQ', step: '0.001' },
    { name: 'dda', label: 'DDA', step: '0.001' },
    { name: 'nhr', label: 'NHR', step: '0.001' },
    { name: 'hnr', label: 'HNR', step: '0.01' },
    { name: 'rpde', label: 'RPDE', step: '0.01' },
    { name: 'dfa', label: 'DFA', step: '0.01' },
    { name: 'spread1', label: 'Spread1', step: '0.01' },
    { name: 'spread2', label: 'Spread2', step: '0.01' },
    { name: 'd2', label: 'D2', step: '0.01' },
    { name: 'ppe', label: 'PPE', step: '0.001' },
  ];

  return (
    <div className="form-section">
      <h1>Parkinson's Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {inputFields.map((field) => (
            <div key={field.name} className="form-group">
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input type="number" step={field.step} name={field.name} value={formData[field.name]} onChange={handleChange} />
              </div>
              <div className="range-hint"><span>Range: {inputRanges[field.name].hint}</span></div>
            </div>
          ))}
        </div>
        <div className="form-grid">
          {inputFields2.map((field) => (
            <div key={field.name} className="form-group">
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input type="number" step={field.step} name={field.name} value={formData[field.name]} onChange={handleChange} />
              </div>
              <div className="range-hint"><span>Range: {inputRanges[field.name].hint}</span></div>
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
          disease="parkinsons" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Parkinsons;