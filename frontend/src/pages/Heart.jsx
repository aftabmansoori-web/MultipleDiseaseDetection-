import React, { useState } from 'react';
import { predictHeart } from '../services/api';
import ExplanationPanel from '../components/ExplanationPanel.jsx';

const inputRanges = {
  age: { min: 29, max: 77, hint: '29 - 77 years' },
  sex: { min: 0, max: 1, hint: '0 = Female, 1 = Male' },
  chest_pain: { min: 1, max: 4, hint: '1-4' },
  rest_bp: { min: 94, max: 200, hint: '94-200 mmHg' },
  cholesterol: { min: 126, max: 564, hint: '126-564 mg/dL' },
  blood_sugar: { min: 0, max: 1, hint: '0 = No, 1 = Yes' },
  ecg: { min: 0, max: 2, hint: '0-2' },
  max_heart_rate: { min: 71, max: 202, hint: '71-202 bpm' },
  exercise: { min: 0, max: 1, hint: '0 = No, 1 = Yes' },
  oldpeak: { min: 0, max: 6.2, hint: '0 - 6.2 mm' },
  slope: { min: 1, max: 3, hint: '1-3' },
  ca: { min: 0, max: 3, hint: '0-3' },
  thal: { min: 3, max: 7, hint: '3-7' },
};

function Heart() {
  const [formData, setFormData] = useState({
    age: 55,
    sex: 1,
    chest_pain: 3,
    rest_bp: 132,
    cholesterol: 247,
    blood_sugar: 0,
    ecg: 1,
    max_heart_rate: 150,
    exercise: 0,
    oldpeak: 1.1,
    slope: 2,
    ca: 1,
    thal: 6,
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [confidence, setConfidence] = useState(null);

  const validateField = (name, value) => {
    const ranges = {
      age: { min: 29, max: 77 },
      sex: { min: 0, max: 1 },
      chest_pain: { min: 1, max: 4 },
      rest_bp: { min: 94, max: 200 },
      cholesterol: { min: 126, max: 564 },
      blood_sugar: { min: 0, max: 1 },
      ecg: { min: 0, max: 2 },
      max_heart_rate: { min: 71, max: 202 },
      exercise: { min: 0, max: 1 },
      oldpeak: { min: 0, max: 6.2 },
      slope: { min: 1, max: 3 },
      ca: { min: 0, max: 3 },
      thal: { min: 3, max: 7 },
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
      const response = await predictHeart(formData);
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
      <h1>Heart Disease Prediction</h1>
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
            <label>Sex</label>
            <select name="sex" value={formData.sex} onChange={handleChange}>
              <option value={0}>Female</option>
              <option value={1}>Male</option>
            </select>
          </div>
          <div className="form-group">
            <label>Chest Pain Type</label>
            <select name="chest_pain" value={formData.chest_pain} onChange={handleChange}>
              <option value={1}>Typical Angina</option>
              <option value={2}>Atypical Angina</option>
              <option value={3}>Non-Anginal Pain</option>
              <option value={4}>Asymptomatic</option>
            </select>
          </div>
          <div className="form-group">
            <label>Resting Blood Pressure</label>
            <div className="input-wrapper">
              <input type="number" name="rest_bp" value={formData.rest_bp} onChange={handleChange} className={errors.rest_bp ? 'input-error' : ''} />
            </div>
            <div className="range-hint">
              <span className={errors.rest_bp ? 'text-error' : ''}>{errors.rest_bp || `Range: ${inputRanges.rest_bp.hint}`}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Serum Cholesterol</label>
            <div className="input-wrapper">
              <input type="number" name="cholesterol" value={formData.cholesterol} onChange={handleChange} className={errors.cholesterol ? 'input-error' : ''} />
            </div>
            <div className="range-hint">
              <span className={errors.cholesterol ? 'text-error' : ''}>{errors.cholesterol || `Range: ${inputRanges.cholesterol.hint}`}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Fasting Blood Sugar</label>
            <select name="blood_sugar" value={formData.blood_sugar} onChange={handleChange}>
              <option value={0}>No</option>
              <option value={1}>Yes</option>
            </select>
          </div>
          <div className="form-group">
            <label>ECG Result</label>
            <select name="ecg" value={formData.ecg} onChange={handleChange}>
              <option value={0}>Normal</option>
              <option value={1}>ST-T Wave Abnormality</option>
              <option value={2}>Left Ventricular Hypertrophy</option>
            </select>
          </div>
          <div className="form-group">
            <label>Maximum Heart Rate</label>
            <div className="input-wrapper">
              <input type="number" name="max_heart_rate" value={formData.max_heart_rate} onChange={handleChange} className={errors.max_heart_rate ? 'input-error' : ''} />
            </div>
            <div className="range-hint">
              <span className={errors.max_heart_rate ? 'text-error' : ''}>{errors.max_heart_rate || `Range: ${inputRanges.max_heart_rate.hint}`}</span>
            </div>
          </div>
          <div className="form-group">
            <label>Exercise Induced Angina</label>
            <select name="exercise" value={formData.exercise} onChange={handleChange}>
              <option value={0}>No</option>
              <option value={1}>Yes</option>
            </select>
          </div>
          <div className="form-group">
            <label>ST Depression (Oldpeak)</label>
            <div className="input-wrapper">
              <input type="number" step="0.1" name="oldpeak" value={formData.oldpeak} onChange={handleChange} className={errors.oldpeak ? 'input-error' : ''} />
            </div>
            <div className="range-hint"><span className={errors.oldpeak ? 'text-error' : ''}>{errors.oldpeak || `Range: ${inputRanges.oldpeak.hint}`}</span></div>
          </div>
          <div className="form-group">
            <label>ST Segment Slope</label>
            <select name="slope" value={formData.slope} onChange={handleChange}>
              <option value={1}>Up-sloping</option>
              <option value={2}>Flat</option>
              <option value={3}>Down-sloping</option>
            </select>
          </div>
          <div className="form-group">
            <label>Major Vessels (Ca)</label>
            <select name="ca" value={formData.ca} onChange={handleChange}>
              <option value={0}>0</option>
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
            </select>
          </div>
          <div className="form-group">
            <label>Thalassemia</label>
            <select name="thal" value={formData.thal} onChange={handleChange}>
              <option value={3}>Normal</option>
              <option value={6}>Fixed Defect</option>
              <option value={7}>Reversible Defect</option>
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