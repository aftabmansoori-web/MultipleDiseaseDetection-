import React, { useState } from 'react';
import { predictHeart } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  chest_pain: { min: 0, max: 3, hint: '0-3' },
  rest_bp: { min: 90, max: 200, hint: '90-200 mmHg' },
  cholesterol: { min: 100, max: 400, hint: '100-400 mg/dL' },
  max_heart_rate: { min: 60, max: 220, hint: '60-220 bpm' },
};

function Heart() {
  const [formData, setFormData] = useState({
    chest_pain: 0,
    rest_bp: 120,
    cholesterol: 200,
    blood_sugar: 0,
    ecg: 0,
    max_heart_rate: 150,
    exercise: 0,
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
        const response = await predictHeart(formData);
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
      <h1>Heart Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Chest Pain Type</label>
            <select name="chest_pain" value={formData.chest_pain} onChange={handleChange}>
              <option value={0}>Typical Angina</option>
              <option value={1}>Atypical Angina</option>
              <option value={2}>Non-Anginal Pain</option>
              <option value={3}>Asymptomatic</option>
            </select>
          </div>
          <div className="form-group">
            <label>Resting Blood Pressure</label>
            <div className="input-wrapper">
              <input type="number" name="rest_bp" value={formData.rest_bp} onChange={handleChange} />
            </div>
            <div className="range-hint">
              <span>Range: {inputRanges.rest_bp.hint}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Serum Cholesterol</label>
            <div className="input-wrapper">
              <input type="number" name="cholesterol" value={formData.cholesterol} onChange={handleChange} />
            </div>
            <div className="range-hint">
              <span>Range: {inputRanges.cholesterol.hint}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Fasting Blood Sugar {'<'} 120 mg/dl</label>
            <select name="blood_sugar" value={formData.blood_sugar} onChange={handleChange}>
              <option value={1}>Yes</option>
              <option value={0}>No</option>
            </select>
          </div>
          <div className="form-group">
            <label>ECG Result</label>
            <select name="ecg" value={formData.ecg} onChange={handleChange}>
              <option value={0}>Normal</option>
              <option value={1}>Abnormal</option>
            </select>
          </div>
          <div className="form-group">
            <label>Maximum Heart Rate</label>
            <div className="input-wrapper">
              <input type="number" name="max_heart_rate" value={formData.max_heart_rate} onChange={handleChange} />
            </div>
            <div className="range-hint">
              <span>Range: {inputRanges.max_heart_rate.hint}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Exercise Induced Angina</label>
            <select name="exercise" value={formData.exercise} onChange={handleChange}>
              <option value={0}>No</option>
              <option value={1}>Yes</option>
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
          disease="heart" 
          prediction={result.prediction} 
          onClose={() => setShowExplanation(false)} 
        />
      )}
    </div>
  );
}

export default Heart;