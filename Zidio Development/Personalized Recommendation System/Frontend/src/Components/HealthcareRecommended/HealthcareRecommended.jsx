import React, { useState } from 'react';
import './HealthcareRecommended.css';

const dummyResponse = {
  disease: "Fungal infection",
  description: "Fungal infection is a common skin condition caused by fungi.",
  precautions: [
    "Bath twice",
    "Use Dettol or neem in bathing water",
    "Keep infected area dry",
    "Use clean clothes"
  ],
  medications: [
    "Antifungal Cream",
    "Fluconazole",
    "Terbinafine",
    "Clotrimazole",
    "Ketoconazole"
  ],
  workout: [
    "Avoid sugary foods",
    "Consume probiotics",
    "Increase intake of garlic",
    "Include yogurt in diet",
    "Limit processed foods",
    "Stay hydrated",
    "Consume green tea",
    "Eat foods rich in zinc",
    "Include turmeric in diet",
    "Eat fruits and vegetables"
  ],
  diet: [
    "Antifungal Diet",
    "Probiotics",
    "Garlic",
    "Coconut oil",
    "Turmeric"
  ]
};

const HealthcareRecommended = () => {
  const [problem, setProblem] = useState('');
  const [recommendation, setRecommendation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: Replace with actual API call
    console.log("Symptom submitted:", problem);
    setRecommendation(dummyResponse);
  };

  return (
    <div className="healthcare-container">
      <h2>🩺 Healthcare Recommendation System</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your health problem (e.g., skin rash)"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          required
        />
        <button type="submit">Get Recommendation</button>
      </form>

      {recommendation && (
        <div className="recommendation-box">
          <section>
            <h3>🧠 Predicted Disease</h3>
            <p>{recommendation.disease}</p>
          </section>

          <section>
            <h3>📃 Description</h3>
            <p>{recommendation.description}</p>
          </section>

          <section>
            <h3>🛡️ Precautions</h3>
            <ul>
              {recommendation.precautions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>💊 Medications</h3>
            <ul>
              {recommendation.medications.map((med, idx) => (
                <li key={idx}>{med}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>🏃 Workout Tips</h3>
            <ul>
              {recommendation.workout.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>🥗 Recommended Diet</h3>
            <ul>
              {recommendation.diet.map((food, idx) => (
                <li key={idx}>{food}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};

export default HealthcareRecommended;
