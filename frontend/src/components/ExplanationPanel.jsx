import React, { useState } from 'react';

const diseaseInfo = {
  diabetes: {
    name: "Diabetes",
    description: "Diabetes is a chronic condition that affects how your body processes blood sugar (glucose). Type 2 diabetes is the most common form.",
    facts: [
      "Over 420 million people worldwide have diabetes",
      "Type 2 diabetes accounts for about 90% of all diabetes cases",
      "Diabetes can lead to heart, kidney, and eye damage if untreated",
      "Early detection through regular check-ups can prevent complications",
      "Lifestyle changes can prevent or delay Type 2 diabetes"
    ],
    diet: [
      "Focus on fiber-rich foods: vegetables, whole grains, legumes",
      "Choose lean proteins: fish, chicken, tofu",
      "Avoid refined carbs: white bread, sugary drinks",
      "Eat healthy fats: nuts, avocados, olive oil",
      "Control portion sizes",
      "Limit processed foods and added sugars"
    ],
    exercise: [
      "Aim for 150 minutes of moderate aerobic activity per week",
      "Include strength training 2-3 times per week",
      "Walking after meals helps lower blood sugar",
      "Start slowly and gradually increase intensity",
      "Stay consistent - daily activity is key"
    ]
  },
  cancer: {
    name: "Breast Cancer",
    description: "Breast cancer occurs when cells in the breast grow uncontrollably.",
    facts: [
      "Breast cancer is the most common cancer in women worldwide",
      "1 in 8 women will be diagnosed in their lifetime",
      "Early detection through mammograms significantly improves survival",
      "Family history increases risk but most cases occur without family history",
      "Maintain healthy lifestyle can reduce risk"
    ],
    diet: [
      "Eat plenty of fruits and vegetables",
      "Choose whole grains over refined carbs",
      "Include lean proteins and plant-based foods",
      "Limit red meat and processed meats",
      "Reduce alcohol consumption",
      "Stay hydrated with water"
    ],
    exercise: [
      "Aim for 150 minutes of moderate exercise per week",
      "Include strength training twice weekly",
      "Maintain healthy body weight",
      "Even light activity like walking helps",
      "Stay active during and after treatment"
    ]
  },
  heart: {
    name: "Heart Disease",
    description: "Heart disease refers to various conditions affecting the heart. The most common is coronary artery disease.",
    facts: [
      "Heart disease is the world's leading cause of death",
      "Every 33 seconds someone dies from heart disease in the US",
      "90% of heart disease is preventable through lifestyle changes",
      "High blood pressure is a major risk factor",
      "Smoking doubles your risk of heart disease"
    ],
    diet: [
      "Eat omega-3 rich foods: salmon, walnuts, flaxseed",
      "Increase fiber intake: oats, beans, fruits",
      "Reduce sodium intake to less than 2300mg/day",
      "Limit saturated fats and trans fats",
      "Eat colorful fruits and vegetables",
      "Choose lean meats and plant proteins"
    ],
    exercise: [
      "Start with 30 minutes of moderate activity daily",
      "Walking is excellent for heart health",
      "Aim for 150 minutes of aerobic exercise per week",
      "Include flexibility and strength training",
      "Consult doctor before starting intense exercise",
      "Consistency matters more than intensity"
    ]
  },
  kidney: {
    name: "Kidney Disease",
    description: "Chronic Kidney Disease (CKD) means your kidneys are damaged and can't filter blood properly.",
    facts: [
      "1 in 3 adults in US is at risk for kidney disease",
      "Kidney disease often has no symptoms until advanced stage",
      "Diabetes is the #1 cause of kidney failure",
      "High blood pressure is the #2 cause",
      "Early detection can slow or prevent kidney failure"
    ],
    diet: [
      "Follow a kidney-friendly diet: moderate protein",
      "Limit sodium to less than 2300mg/day",
      "Choose fresh over processed foods",
      "Monitor potassium intake if advised",
      "Stay hydrated but don't overdo fluids",
      "Limit phosphorus-rich foods if advised"
    ],
    exercise: [
      "Regular exercise helps control blood pressure",
      "Aim for 30 minutes most days of the week",
      "Walking, swimming, cycling are good choices",
      "Consult doctor about appropriate exercise",
      "Stay consistent with physical activity",
      "Include strength training twice weekly"
    ]
  },
  liver: {
    name: "Liver Disease",
    description: "Liver disease includes conditions like fatty liver, hepatitis, and cirrhosis. The liver performs over 500 functions.",
    facts: [
      "The liver can regenerate itself even after significant damage",
      "Fatty liver disease affects about 25% of population",
      "Alcohol-related liver disease is preventable",
      "Hepatitis B and C can cause liver cancer",
      "Early stages of liver disease are often reversible"
    ],
    diet: [
      "Avoid all alcohol completely",
      "Eat plenty of fruits and vegetables",
      "Choose whole grains over refined carbs",
      "Include lean proteins: fish, chicken, legumes",
      "Limit fatty foods and fried items",
      "Stay hydrated with plenty of water"
    ],
    exercise: [
      "Regular exercise reduces liver fat",
      "Aim for 30-60 minutes of exercise daily",
      "Both aerobic and resistance training help",
      "Even losing 5% body weight benefits liver",
      "Consult doctor before intense exercise",
      "Maintain healthy weight is crucial"
    ]
  },
  parkinsons: {
    name: "Parkinson's Disease",
    description: "Parkinson's is a progressive neurodegenerative disorder affecting movement. It occurs when nerve cells produce less dopamine.",
    facts: [
      "Parkinson's affects about 10 million people worldwide",
      "Average age of onset is 60 years",
      "Men are 1.5 times more likely than women",
      "Early symptoms may be subtle: loss of smell, small handwriting",
      "Exercise is crucial for managing symptoms"
    ],
    diet: [
      "Eat high-fiber foods to prevent constipation",
      "Stay hydrated throughout the day",
      "Include omega-3 fatty acids: fish, walnuts",
      "Space meals to maintain energy levels",
      "Consider Mediterranean diet",
      "Consult nutritionist for personalized plan"
    ],
    exercise: [
      "Exercise is medicine for Parkinson's",
      "Aim for 150 minutes of exercise weekly",
      "Include balance and coordination exercises",
      "LSVT BIG therapy is effective",
      "Swimming, dancing, boxing training help",
      "Work with physical therapist for tailored program"
    ]
  }
};

function ExplanationPanel({ disease, prediction, onClose }) {
  const [activeSection, setActiveSection] = useState('facts');
  const info = diseaseInfo[disease] || { name: disease, description: "Consult your healthcare provider." };

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <div className="explanation-panel">
      <div className="explanation-header">
        <h3>💚 Health Information</h3>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      
      <div className="explanation-content">
        {prediction === 1 ? (
          <>
            <div className="info-section">
              <h4>About {info.name}</h4>
              <p>{info.description}</p>
            </div>

            <div className="accordion-sections">
              <div className={`accordion-item ${activeSection === 'facts' ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection('facts')}>
                  <span>🔬 Key Facts</span>
                  <span className="accordion-icon">{activeSection === 'facts' ? '−' : '+'}</span>
                </button>
                {activeSection === 'facts' && (
                  <div className="accordion-content">
                    <ul className="info-list">
                      {info.facts.map((fact, i) => (
                        <li key={i}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className={`accordion-item ${activeSection === 'diet' ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection('diet')}>
                  <span>🥗 Diet Plan</span>
                  <span className="accordion-icon">{activeSection === 'diet' ? '−' : '+'}</span>
                </button>
                {activeSection === 'diet' && (
                  <div className="accordion-content">
                    <ul className="info-list">
                      {info.diet.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className={`accordion-item ${activeSection === 'exercise' ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection('exercise')}>
                  <span>🏃 Exercise</span>
                  <span className="accordion-icon">{activeSection === 'exercise' ? '−' : '+'}</span>
                </button>
                {activeSection === 'exercise' && (
                  <div className="accordion-content">
                    <ul className="info-list">
                      {info.exercise.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="info-section">
            <h4>✅ Great News!</h4>
            <p>Your results are negative. Keep up the healthy lifestyle!</p>
            
            <div className="accordion-sections">
              <div className={`accordion-item ${activeSection === 'tips' ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection('tips')}>
                  <span>💪 Stay Healthy</span>
                  <span className="accordion-icon">{activeSection === 'tips' ? '−' : '+'}</span>
                </button>
                {activeSection === 'tips' && (
                  <div className="accordion-content">
                    <ul className="info-list">
                      {info.diet.slice(0, 4).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div className="disclaimer">
          <strong>⚠️ Disclaimer:</strong> This is not medical advice. Please consult a healthcare professional for proper diagnosis and treatment.
        </div>
      </div>
    </div>
  );
}

export default ExplanationPanel;