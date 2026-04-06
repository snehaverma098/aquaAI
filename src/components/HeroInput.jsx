import React, { useState } from 'react';
import './HeroInput.css';

export default function HeroInput({ onAnalyze }) {
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      onAnalyze(location);
    }
  };

  return (
    <div className="hero-input-container glass-panel">
      <h2>Analyze Water Safety</h2>
      <p>Enter a city or location to activate the AI agents.</p>
      <form onSubmit={handleSubmit} className="input-form">
        <input 
          type="text" 
          placeholder="e.g. Flint, Michigan or London, UK" 
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="location-input glass-panel"
        />
        <button type="submit" className="analyze-btn" disabled={!location.trim()}>
          Start Analysis
        </button>
      </form>
    </div>
  );
}
