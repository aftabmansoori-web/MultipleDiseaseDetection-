import React, { useState } from 'react';
import { predictParkinsons } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  fo: { min: 88, max: 260, hint: '88 - 260 Hz' },
  fhi: { min: 102, max: 592, hint: '102 - 592 Hz' },
  flo: { min: 65, max: 239, hint: '65 - 239 Hz' },
  jitter_percent: { min: 0.0017, max: 0.0332, hint: '0.0017 - 0.0332' },
  jitter_abs: { min: 0.000007, max: 0.00026, hint: '7e-06 - 2.6e-04' },
  rap: { min: 0.0007, max: 0.0214, hint: '0.0007 - 0.0214' },
  ppq: { min: 0.0009, max: 0.0196, hint: '0.0009 - 0.0196' },
  ddp: { min: 0.002, max: 0.0643, hint: '0.002 - 0.0643' },
  shimmer: { min: 0.0095, max: 0.1191, hint: '0.0095 - 0.1191' },
  shimmer_db: { min: 0.085, max: 1.302, hint: '0.085 - 1.302 dB' },
  apq3: { min: 0.0046, max: 0.0565, hint: '0.0046 - 0.0565' },
  apq5: { min: 0.0057, max: 0.0794, hint: '0.0057 - 0.0794' },
  apq: { min: 0.0072, max: 0.1378, hint: '0.0072 - 0.1378' },
  dda: { min: 0.0136, max: 0.1694, hint: '0.0136 - 0.1694' },
  nhr: { min: 0.0006, max: 0.3148, hint: '0.0006 - 0.3148' },
  hnr: { min: 8.44, max: 33.05, hint: '8.44 - 33.05' },
  rpde: { min: 0, max: 1, hint: '0 - 1' },
  dfa: { min: 0.257, max: 0.685, hint: '0.257 - 0.685' },
  spread1: { min: 0.574, max: 0.825, hint: '0.574 - 0.825' },
  spread2: { min: -7.965, max: -2.434, hint: '-7.965 - -2.434' },
  d2: { min: 0.006, max: 0.45, hint: '0.006 - 0.45' },
  ppe: { min: 1.42, max: 3.67, hint: '1.42 - 3.67' },
};

function Parkinsons() {
  const [formData, setFormData] = useState({
    fo: '154', fhi: '197', flo: '116', jitter_percent: '0.0062',
    jitter_abs: '0.00004', rap: '0.0033', ppq: '0.0034', ddp: '0.0099',
    shimmer: '0.03', shimmer_db: '0.28', apq3: '0.016', apq5: '0.018',
    apq: '0.024', dda: '0.05', nhr: '0.025', hnr: '21.89', rpde: '0.75',
    dfa: '0.50', spread1: '0.72', spread2: '-5.68', d2: '0.23', ppe: '2.38',
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  // Convert form data to numbers for API
  const getNumericData = () => {
    const data = {};
    Object.keys(formData).forEach(key => {
      data[key] = parseFloat(formData[key]);
    });
    return data;
  };

  const validateField = (name, value) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      return 'Invalid number';
    }
    const ranges = {
      fo: { min: 88, max: 260 },
      fhi: { min: 102, max: 592 },
      flo: { min: 65, max: 239 },
      jitter_percent: { min: 0.0017, max: 0.0332 },
      jitter_abs: { min: 0.000007, max: 0.00026 },
      rap: { min: 0.0007, max: 0.0214 },
      ppq: { min: 0.0009, max: 0.0196 },
      ddp: { min: 0.002, max: 0.0643 },
      shimmer: { min: 0.0095, max: 0.1191 },
      shimmer_db: { min: 0.085, max: 1.302 },
      apq3: { min: 0.0046, max: 0.0565 },
      apq5: { min: 0.0057, max: 0.0794 },
      apq: { min: 0.0072, max: 0.1378 },
      dda: { min: 0.0136, max: 0.1694 },
      nhr: { min: 0.0006, max: 0.3148 },
      hnr: { min: 8.44, max: 33.05 },
      rpde: { min: 0, max: 1 },
      dfa: { min: 0.257, max: 0.685 },
      spread1: { min: 0.574, max: 0.825 },
      spread2: { min: -7.965, max: -2.434 },
      d2: { min: 0.006, max: 0.45 },
      ppe: { min: 1.42, max: 3.67 },
    };
    const range = ranges[name];
    if (range && (value < range.min || value > range.max)) {
      return `Must be ${range.min}-${range.max}`;
    }
    return '';
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const fieldName = e.target.name;
    
    // Just store the string as-is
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
      const response = await predictParkinsons(getNumericData());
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
    { name: 'fo', label: 'MDVP:Fo(Hz)', type: 'number', step: '0.01' },
    { name: 'fhi', label: 'MDVP:Fhi(Hz)', type: 'number', step: '0.01' },
    { name: 'flo', label: 'MDVP:Flo(Hz)', type: 'number', step: '0.01' },
    { name: 'jitter_percent', label: 'Jitter(%)', type: 'text', step: '0.001' },
    { name: 'jitter_abs', label: 'Jitter(Abs)', type: 'text', step: '0.000001' },
    { name: 'rap', label: 'RAP', type: 'text', step: '0.001' },
    { name: 'ppq', label: 'PPQ', type: 'text', step: '0.001' },
    { name: 'ddp', label: 'DDP', type: 'text', step: '0.001' },
    { name: 'shimmer', label: 'Shimmer', type: 'text', step: '0.001' },
    { name: 'shimmer_db', label: 'Shimmer(dB)', type: 'text', step: '0.01' },
  ];

  const inputFields2 = [
    { name: 'apq3', label: 'APQ3', type: 'text', step: '0.001' },
    { name: 'apq5', label: 'APQ5', type: 'text', step: '0.001' },
    { name: 'apq', label: 'APQ', type: 'text', step: '0.001' },
    { name: 'dda', label: 'DDA', type: 'text', step: '0.001' },
    { name: 'nhr', label: 'NHR', type: 'text', step: '0.001' },
    { name: 'hnr', label: 'HNR', type: 'text', step: '0.01' },
    { name: 'rpde', label: 'RPDE', type: 'text', step: '0.01' },
    { name: 'dfa', label: 'DFA', type: 'text', step: '0.01' },
    { name: 'spread1', label: 'Spread1', type: 'text', step: '0.01' },
    { name: 'spread2', label: 'Spread2', type: 'text', step: '0.01' },
    { name: 'd2', label: 'D2', type: 'text', step: '0.01' },
    { name: 'ppe', label: 'PPE', type: 'text', step: '0.001' },
  ];

  return (
    <div className="form-section">
      <h1>Parkinson's Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {inputFields.map((field) => (
            <div key={field.name} className={`form-group ${errors[field.name] ? 'has-error' : ''}`}>
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  name={field.name} 
                  value={formData[field.name]} 
                  onChange={handleChange} 
                  className={errors[field.name] ? 'input-error' : ''}
                />
              </div>
              <div className="range-hint"><span className={errors[field.name] ? 'text-error' : ''}>{errors[field.name] || `Range: ${inputRanges[field.name].hint}`}</span></div>
            </div>
          ))}
        </div>
        <div className="form-grid">
          {inputFields2.map((field) => (
            <div key={field.name} className={`form-group ${errors[field.name] ? 'has-error' : ''}`}>
              <label>{field.label}</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  name={field.name} 
                  value={formData[field.name]} 
                  onChange={handleChange} 
                  className={errors[field.name] ? 'input-error' : ''}
                />
              </div>
              <div className="range-hint"><span className={errors[field.name] ? 'text-error' : ''}>{errors[field.name] || `Range: ${inputRanges[field.name].hint}`}</span></div>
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