import React from 'react';

const diseaseInfo = {
  diabetes: {
    name: "Diabetes",
    description: "Diabetes is a chronic condition that affects how your body processes blood sugar (glucose). Type 2 diabetes is the most common form, where the body becomes resistant to insulin or doesn't produce enough.",
    normalRanges: {
      glucose: "70-100 mg/dL (fasting)",
      bp: "Less than 120/80 mmHg",
      bmi: "18.5-24.9",
      pregnancies: "Varies by individual",
      pedigree: "Less than 0.8 is low risk",
      age: "Risk increases after 45"
    },
    facts: [
      "Over 420 million people worldwide have diabetes",
      "Type 2 diabetes accounts for about 90% of all diabetes cases",
      "Diabetes can Lead to heart, kidney, and eye damage if untreated",
      "Early detection through regular check-ups can prevent complications",
      "Lifestyle changes can prevent or delay Type 2 diabetes"
    ],
    positiveDiet: [
      "Focus on fiber-rich foods: vegetables, whole grains, legumes",
      "Choose lean proteins: fish, chicken, tofu",
      "Avoid refined carbs: white bread, sugary drinks",
      "Eat healthy fats: nuts, avocados, olive oil",
      "Control portion sizes",
      "Limit processed foods and added sugars"
    ],
    positiveExercise: [
      "Aim for 150 minutes of moderate aerobic activity per week",
      "Include strength training 2-3 times per week",
      "Walking after meals helps lower blood sugar",
      "Start slowly and gradually increase intensity",
      "Stay consistent - daily activity is key"
    ]
  },
  cancer: {
    name: "Breast Cancer",
    description: "Breast cancer occurs when cells in the breast grow uncontrollably. It can affect both men and women, though it's far more common in women. Early detection through regular screenings improves survival rates.",
    normalRanges: {
      concave: "Less than 0.05 (low)",
      area: "Less than 500 (normal)",
      radius: "Less than 15 (normal)",
      perimeter: "Less than 100 (normal)",
      concavity: "Less than 0.05 (low)"
    },
    facts: [
      "Breast cancer is the most common cancer in women worldwide",
      "1 in 8 women will be diagnosed with breast cancer in their lifetime",
      "Early detection through mammograms significantly improves survival",
      "Family history increases risk but most cases occur in women without family history",
      "Maintain healthy lifestyle can reduce risk"
    ],
    positiveDiet: [
      "Eat plenty of fruits and vegetables",
      "Choose whole grains over refined carbs",
      "Include lean proteins and plant-based foods",
      "Limit red meat and processed meats",
      "Reduce alcohol consumption",
      "Stay hydrated with water"
    ],
    positiveExercise: [
      "Aim for 150 minutes of moderate exercise per week",
      "Include strength training twice weekly",
      "Maintain healthy body weight",
      "Even light activity like walking helps",
      "Stay active during and after treatment"
    ]
  },
  heart: {
    name: "Heart Disease",
    description: "Heart disease refers to various conditions affecting the heart. The most common type is coronary artery disease, which affects blood flow to the heart. It's the leading cause of death globally.",
    normalRanges: {
      chest_pain: "0 (no pain) - typical anginaRanges 1-3",
      rest_bp: "Less than 120/80 mmHg",
      cholesterol: "Less than 200 mg/dL",
      blood_sugar: "Less than 100 mg/dL (fasting)",
      ecg: "0 (normal)",
      max_heart_rate: "220 minus your age",
      exercise: "0 (no exercise-induced pain)"
    },
    facts: [
      "Heart disease is the world's leading cause of death",
      "Every 33 seconds someone dies from heart disease in the US",
      "90% of heart disease is preventable through lifestyle changes",
      "High blood pressure is a major risk factor",
      "Smoking doubles your risk of heart disease"
    ],
    positiveDiet: [
      "Eat omega-3 rich foods: salmon, walnuts, flaxseed",
      "Increase fiber intake: oats, beans, fruits",
      "Reduce sodium intake to less than 2300mg/day",
      "Limit saturated fats and trans fats",
      "Eat colorful fruits and vegetables",
      "Choose lean meats and plant proteins"
    ],
    positiveExercise: [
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
    description: "Chronic Kidney Disease (CKD) means your kidneys are damaged and can't filter blood properly. Diabetes and high blood pressure are the leading causes. Early stages may have no symptoms.",
    normalRanges: {
      bp: "Less than 130/80 mmHg",
      gravity: "1.010-1.025 (specific gravity)",
      albumin: "0 (no albumin in urine is normal)",
      sugar: "0 (no sugar in urine is normal)",
      rbc: "0 (normal)",
      pbc: "0 (normal)",
      pcclumps: "0 (normal)"
    },
    facts: [
      "1 in 3 adults in US is at risk for kidney disease",
      "Kidney disease often has no symptoms until advanced stage",
      "Diabetes is the #1 cause of kidney failure",
      "High blood pressure is the #2 cause",
      "Early detection can slow or prevent kidney failure"
    ],
    positiveDiet: [
      "Follow a kidney-friendly diet: moderate protein",
      "Limit sodium to less than 2300mg/day",
      "Choose fresh over processed foods",
      "Monitor potassium intake if advised",
      "Stay hydrated but don't overdo fluids",
      "Limit phosphorus-rich foods if advised"
    ],
    positiveExercise: [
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
    description: "Liver disease includes conditions like fatty liver, hepatitis, and cirrhosis. The liver performs over 500 functions including filtering blood, producing bile, and storing nutrients. Many forms are reversible with lifestyle changes.",
    normalRanges: {
      total_bilirubin: "0.1-1.2 mg/dL",
      direct_bilirubin: "0.0-0.3 mg/dL",
      alkeline: "44-147 IU/L",
      alamine: "7-56 IU/L",
      protein: "6.0-8.3 g/dL",
      albumin: "3.5-5.5 g/dL",
      agratio: "1.1-2.0"
    },
    facts: [
      "The liver can regenerate itself even after significant damage",
      "Fatty liver disease affects about 25% of population",
      "Alcohol-related liver disease is preventable",
      "Hepatitis B and C can cause liver cancer",
      "Early stages of liver disease are often reversible"
    ],
    positiveDiet: [
      "Avoid all alcohol completely",
      "Eat plenty of fruits and vegetables",
      "Choose whole grains over refined carbs",
      "Include lean proteins: fish, chicken, legumes",
      "Limit fatty foods and fried items",
      "Stay hydrated with plenty of water"
    ],
    positiveExercise: [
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
    description: "Parkinson's is a progressive neurodegenerative disorder affecting movement. It occurs when nerve cells in the brain produce less dopamine. Symptoms include tremor, slow movement, and balance problems.",
    normalRanges: {
      fo: "150-250 Hz (fundamental frequency)",
      fhi: "200-450 Hz",
      flo: "75-200 Hz",
      shimmer: "Less than 0.05",
      nhr: "Less than 0.35",
      hnr: "More than 20",
      dfa: "Less than 0.75",
      rpde: "Less than 0.5"
    },
    facts: [
      "Parkinson's affects about 10 million people worldwide",
      "Average age of onset is 60 years",
      "Men are 1.5 times more likely than women",
      "Early symptoms may be subtle: loss of smell, small handwriting",
      "Exercise is crucial for managing symptoms"
    ],
    positiveDiet: [
      "Eat high-fiber foods to prevent constipation",
      "Stay hydrated throughout the day",
      "Include omega-3 fatty acids: fish, walnuts",
      "Space meals to maintain energy levels",
      "Consider Mediterranean diet",
      "Consult nutritionist for personalized plan"
    ],
    positiveExercise: [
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
  const info = diseaseInfo[disease] || { name: disease, description: "Consult your healthcare provider." };

  return (
    <div className="explanation-panel">
      <div className="explanation-header">
        <h3>Health Information</h3>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      
      <div className="explanation-content">
        {prediction === 1 ? (
          <>
            <div className="info-section">
              <h4>About {info.name}</h4>
              <p>{info.description}</p>
            </div>

            <div className="info-section">
              <h4>📋 Normal Reference Ranges</h4>
              <div className="ranges-grid">
                {Object.entries(info.normalRanges || {}).map(([key, value]) => (
                  <div key={key} className="range-item">
                    <span className="range-label">{key.replace(/_/g, ' ')}:</span>
                    <span className="range-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section facts">
              <h4>🔬 Key Facts About {info.name}</h4>
              <ul>
                {info.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </div>

            <div className="info-section diet">
              <h4>🥗 Recommended Diet Plan</h4>
              <ul>
                {info.positiveDiet.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="info-section exercise">
              <h4>🏃 Exercise Recommendations</h4>
              <ul>
                {info.positiveExercise.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="info-section">
            <h4>Great News! 🎉</h4>
            <p>Your results are negative. Keep up the healthy lifestyle!</p>
            <div className="info-section">
              <h4>📋 Normal Reference Ranges</h4>
              <div className="ranges-grid">
                {Object.entries(info.normalRanges || {}).map(([key, value]) => (
                  <div key={key} className="range-item">
                    <span className="range-label">{key.replace(/_/g, ' ')}:</span>
                    <span className="range-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="info-section diet">
              <h4>💪 Stay Healthy</h4>
              <ul>
                {info.positiveDiet.slice(0, 4).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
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