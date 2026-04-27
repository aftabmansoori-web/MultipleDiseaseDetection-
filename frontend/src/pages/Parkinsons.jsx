import React, { useState } from 'react';
import { predictParkinsons } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

function Parkinsons() {
  const [formData, setFormData] = useState({
    fo: 199.105, fhi: 206.896, flo: 192.055, jitter_percent: 0.009,
    jitter_abs: 0.00006, rap: 0.004, ppq: 0.004, ddp: 0.012,
    shimmer: 0.025, shimmer_db: -32.0, apq3: 0.007, apq5: 0.009,
    apq: 0.010, dda: 0.018, nhr: 0.020, hnr: 21.0, rpde: 0.410,
    dfa: 0.670, spread1: -3.5, spread2: 0.15, d2: 2.4, ppe: 0.10,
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
    try {
      const response = await predictParkinsons(formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Prediction failed');
    }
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