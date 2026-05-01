import React, { useState } from 'react';

const faqData = {
  general: [
    {
      question: "Is this a medical diagnosis?",
      answer: "No, this is for informational purposes only. Please consult a healthcare professional."
    },
    {
      question: "How is my data processed?",
      answer: "All predictions are processed locally. No data is stored on any server."
    },
    {
      question: "Which diseases can be predicted?",
      answer: "We support Diabetes, Cancer, Heart, Kidney, Liver, and Parkinson's disease."
    }
  ]
};

function SidebarWidget({ type, disease }) {
  const [expanded, setExpanded] = useState(null);
  
  if (type === 'faq') {
    const faqs = faqData.general;
    
    return (
      <div className="sidebar-widget faq-widget">
        <h4>❓ Frequently Asked Questions</h4>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${expanded === i ? 'expanded' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{expanded === i ? '−' : '+'}</span>
              </button>
              {expanded === i && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  if (type === 'predictions') {
    const predictions = JSON.parse(localStorage.getItem('predictions') || '[]');
    
    return (
      <div className="sidebar-widget predictions-widget">
        <h4>📋 Recent Predictions</h4>
        {predictions.length > 0 ? (
          <div className="predictions-list">
            {predictions.slice(0, 5).map((p, i) => (
              <div key={i} className={`prediction-item ${p.result}`}>
                <span className="prediction-disease">{p.disease}</span>
                <span className="prediction-result">
                  {p.result === 'positive' ? '⚠️ At Risk' : '✅ Healthy'}
                </span>
                <span className="prediction-date">{p.date}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-predictions">No predictions yet</p>
        )}
        {predictions.length > 0 && (
          <button 
            className="clear-predictions"
            onClick={() => localStorage.removeItem('predictions')}
          >
            Clear History
          </button>
        )}
      </div>
    );
  }
  
  return null;
}

export function savePrediction(disease, result, date) {
  const predictions = JSON.parse(localStorage.getItem('predictions') || '[]');
  predictions.unshift({ disease, result, date });
  localStorage.setItem('predictions', JSON.stringify(predictions.slice(0, 10)));
}

export default SidebarWidget;