import React from 'react';
import { Link } from 'react-router-dom';

const diseases = [
  { path: '/cancer', title: 'Breast Cancer', description: 'Detect breast cancer using cell characteristics', color: '#ec4899', icon: '🎗️' },
  { path: '/diabetes', title: 'Diabetes', description: 'Predict diabetes risk based on health indicators', color: '#8b5cf6', icon: '🩸' },
  { path: '/heart', title: 'Heart Disease', description: 'Detect heart disease using ECG and heart metrics', color: '#ef4444', icon: '❤️' },
  { path: '/kidney', title: 'Kidney Disease', description: 'Predict kidney disease using blood and urine tests', color: '#f59e0b', icon: '🫘' },
  { path: '/liver', title: 'Liver Disease', description: 'Detect liver disease using bilirubin levels', color: '#10b981', icon: '🫁' },
  { path: '/parkinsons', title: 'Parkinson\'s', description: 'Detect Parkinson\'s using voice analysis', color: '#06b6d4', icon: '🧠' },
];

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Multiple Disease Detection</h1>
        <p>AI-powered disease prediction using Machine Learning. Get instant health insights and precautionary measures.</p>
      </section>
      <section className="cards">
        {diseases.map((disease) => (
          <Link key={disease.path} to={disease.path} className="card">
            <div className="card-icon" style={{ background: `${disease.color}20`, color: disease.color }}>
              {disease.icon}
            </div>
            <h3 style={{ color: disease.color }}>{disease.title}</h3>
            <p>{disease.description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Home;