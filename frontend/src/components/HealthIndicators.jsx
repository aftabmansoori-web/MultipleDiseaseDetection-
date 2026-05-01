import React from 'react';

const ranges = {
  diabetes: {
    pregnancies: { min: 0, max: 6, high: 7, label: 'Pregnancies', normal: '0-6', elevated: '7-17' },
    glucose: { min: 70, max: 99, high: 100, label: 'Glucose (mg/dL)', normal: '70-99', elevated: '100-199' },
    bp: { min: 60, max: 80, high: 90, label: 'Blood Pressure', normal: '60-80', elevated: '90-122' },
    bmi: { min: 18.5, max: 24.9, high: 25, label: 'BMI', normal: '18.5-24.9', elevated: '25-67' },
    pedigree: { min: 0.08, max: 0.5, high: 1.0, label: 'Pedigree Function', normal: '0.08-0.5', elevated: '1.0-2.42' },
    age: { min: 21, max: 40, high: 50, label: 'Age', normal: '21-40', elevated: '50-81' },
  },
  cancer: {
    concave: { min: 7, max: 16, high: 17, label: 'Concave Points', normal: '7-16', elevated: '17-28' },
    area: { min: 10, max: 25, high: 26, label: 'Area', normal: '10-25', elevated: '26-39' },
    radius: { min: 44, max: 100, high: 101, label: 'Radius', normal: '44-100', elevated: '101-189' },
    perimeter: { min: 144, max: 600, high: 601, label: 'Perimeter', normal: '144-600', elevated: '601-2501' },
    concavity: { min: 0.05, max: 0.08, high: 0.09, label: 'Concavity', normal: '0.05-0.08', elevated: '0.09-0.16' },
  },
  heart: {
    age: { min: 29, max: 55, high: 56, label: 'Age', normal: '29-55', elevated: '56-77' },
    sex: { min: 0, max: 0, high: 1, label: 'Sex', normal: '0 (Female)', elevated: '1 (Male)' },
    chest_pain: { min: 0, max: 2, high: 3, label: 'Chest Pain Type', normal: '0-2', elevated: '3-4' },
    rest_bp: { min: 94, max: 140, high: 141, label: 'Resting BP (mmHg)', normal: '94-140', elevated: '141-200' },
    cholesterol: { min: 126, max: 240, high: 241, label: 'Cholesterol (mg/dL)', normal: '126-240', elevated: '241-564' },
    blood_sugar: { min: 0, max: 0, high: 1, label: 'Fasting Blood Sugar', normal: '0 (≤120)', elevated: '1 (>120)' },
    ecg: { min: 0, max: 0, high: 1, label: 'ECG', normal: '0 (Normal)', elevated: '1-2 (Abnormal)' },
    max_heart_rate: { min: 71, max: 140, high: 141, label: 'Max Heart Rate', normal: '71-140', elevated: '141-202' },
    exercise: { min: 0, max: 0, high: 1, label: 'Exercise Angina', normal: '0 (No)', elevated: '1 (Yes)' },
    oldpeak: { min: 0, max: 2, high: 2.1, label: 'ST Depression', normal: '0-2', elevated: '2.1-6.2' },
    slope: { min: 1, max: 2, high: 3, label: 'ST Slope', normal: '1-2', elevated: '3 (Down-sloping)' },
    ca: { min: 0, max: 0, high: 1, label: 'Major Vessels', normal: '0', elevated: '1-3' },
    thal: { min: 3, max: 3, high: 6, label: 'Thalassemia', normal: '3 (Normal)', elevated: '6-7 (Defects)' },
  },
  kidney: {
    bp: { min: 50, max: 120, high: 140, label: 'Blood Pressure', normal: '50-120', elevated: '140-200' },
    gravity: { min: 1.0, max: 1.015, high: 1.02, label: 'Specific Gravity', normal: '1.0-1.015', elevated: '1.02-1.03' },
    albumin: { min: 0, max: 1, high: 2, label: 'Albumin', normal: '0-1', elevated: '2-5' },
    sugar: { min: 0, max: 1, high: 2, label: 'Sugar', normal: '0-1', elevated: '2-5' },
    rbc: { min: 0, max: 0, high: 1, label: 'RBC', normal: '0 (Normal)', elevated: '1 (Abnormal)' },
    pbc: { min: 0, max: 0, high: 1, label: 'PBC', normal: '0 (Normal)', elevated: '1 (Abnormal)' },
    pcclumps: { min: 0, max: 0, high: 1, label: 'PC Clumps', normal: '0 (Absent)', elevated: '1 (Present)' },
  },
  liver: {
    age: { min: 4, max: 50, high: 51, label: 'Age', normal: '4-50', elevated: '51-90' },
    total_bilirubin: { min: 0.4, max: 1.2, high: 1.3, label: 'Total Bilirubin', normal: '0.4-1.2', elevated: '1.3-75' },
    direct_bilirubin: { min: 0.1, max: 0.3, high: 0.4, label: 'Direct Bilirubin', normal: '0.1-0.3', elevated: '0.4-19.7' },
    protein: { min: 63, max: 250, high: 251, label: 'Total Protein', normal: '63-250', elevated: '251-2110' },
    albumin: { min: 10, max: 55, high: 56, label: 'Albumin', normal: '10-55', elevated: '56-2000' },
    agratio: { min: 10, max: 50, high: 51, label: 'A/G Ratio', normal: '10-50', elevated: '51-4929' },
    sgpt: { min: 2.7, max: 45, high: 46, label: 'SGPT', normal: '2.7-45', elevated: '46-9.6' },
    sgot: { min: 0.9, max: 35, high: 36, label: 'SGOT', normal: '0.9-35', elevated: '36-5.5' },
  },
  parkinsons: {
    fo: { min: 88, max: 150, high: 151, label: 'MDVP:Fo(Hz)', normal: '88-150', elevated: '151-260' },
    fhi: { min: 102, max: 300, high: 301, label: 'MDVP:Fhi(Hz)', normal: '102-300', elevated: '301-592' },
    flo: { min: 65, max: 150, high: 151, label: 'MDVP:Flo(Hz)', normal: '65-150', elevated: '151-239' },
    jitter_percent: { min: 0.0017, max: 0.01, high: 0.011, label: 'Jitter(%)', normal: '0.0017-0.01', elevated: '0.011-0.033' },
    shimmer: { min: 0.0095, max: 0.04, high: 0.041, label: 'Shimmer', normal: '0.0095-0.04', elevated: '0.041-0.119' },
    hnr: { min: 8.44, max: 20, high: 21, label: 'HNR', normal: '8.44-20', elevated: '21-33.05' },
    dfa: { min: 0.257, max: 0.5, high: 0.51, label: 'DFA', normal: '0.257-0.5', elevated: '0.51-0.685' },
  }
};

function HealthIndicators({ disease, data, prediction }) {
  const diseaseRanges = ranges[disease];
  if (!diseaseRanges) return null;

  return (
    <div className="health-indicators">
      <h4>
        {prediction === 1 ? '⚠️ Risk Factors Detected' : '✅ Normal Ranges'}
      </h4>
      {Object.entries(data).map(([key, value]) => {
        const range = diseaseRanges[key];
        if (!range) return null;

        const numValue = parseFloat(value);
        let status = 'normal';
        let label = 'Normal';
        
        if (isNaN(numValue) || value === '' || value === null) {
          status = 'normal';
          label = 'Normal';
        } else if (numValue >= range.high) {
          status = 'high';
          label = 'High Risk';
        } else if (numValue > range.max) {
          status = 'caution';
          label = 'Elevated';
        } else if (numValue < range.min) {
          status = 'low';
          label = 'Low';
        }

        return (
          <div key={key} className={`indicator ${status}`}>
            <span className="indicator-label">{range.label}:</span>
            <span className="indicator-value">{value}</span>
            <span className="indicator-status">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default HealthIndicators;