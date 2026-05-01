import React from 'react';

const sampleData = {
  diabetes: {
    pregnancies: '5', glucose: '145', bp: '80', bmi: '32', pedigree: '1.2', age: '45',
  },
  cancer: {
    concave: '14', area: '20', radius: '95', perimeter: '660', concavity: '0.12',
  },
  heart: {
    age: '55', sex: '1', chest_pain: '3', rest_bp: '140', cholesterol: '260', blood_sugar: '0', ecg: '1', max_heart_rate: '150', exercise: '0', oldpeak: '1.5', slope: '2', ca: '1', thal: '5',
  },
  kidney: {
    bp: '90', gravity: '1.015', albumin: '1', sugar: '0', rbc: '0', pbc: '0', pcclumps: '0',
  },
  liver: {
    age: '50', total_bilirubin: '1.5', direct_bilirubin: '0.5', protein: '280', albumin: '35', agratio: '145', sgpt: '45', sgot: '38', alkphos: '1.2',
  },
  parkinsons: {
    fo: '180', fhi: '250', flo: '140', jitter_percent: '0.01', jitter_abs: '0.00008', rap: '0.006', ppq: '0.006', ddp: '0.018', shimmer: '0.04', shimmer_db: '0.4', apq3: '0.02', apq5: '0.025', apq: '0.035', dda: '0.08', nhr: '0.015', hnr: '22', rpde: '0.6', dfa: '0.6', spread1: '0.7', spread2: '-5', d2: '0.2', ppe: '2.5',
  }
};

function SampleDataButton({ disease, onFill }) {
  return (
    <button
      type="button"
      className="btn-sample"
      onClick={() => onFill(sampleData[disease])}
    >
      Demo Data
    </button>
  );
}

export default SampleDataButton;