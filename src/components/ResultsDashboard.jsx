import React from 'react';
import './ResultsDashboard.css';

export default function ResultsDashboard({ result }) {
  if (!result) return null;

  const { location, safetyLevel, metrics, recommendation } = result;

  const levelClass = `level-${safetyLevel.toLowerCase()}`;

  return (
    <div className="results-container glass-panel fade-in">
      <div className="results-header">
        <h2>Analysis Complete</h2>
        <p>Location: <span className="location-highlight">{location}</span></p>
      </div>

      <div className="safety-section">
        <div className={`safety-indicator ${levelClass}`}>
          <div className="indicator-ring">
            <span className="safety-text">{safetyLevel}</span>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((m, i) => (
          <div key={i} className="metric-card glass-panel" style={{ '--animation-order': i }}>
            <span className="metric-label">{m.label}</span>
            <span className="metric-value" style={{ color: m.color || 'var(--text-main)' }}>{m.value}</span>
          </div>
        ))}
      </div>

      <div className="recommendation-panel glass-panel">
        <h4 className="rec-title">Recommendation Agent:</h4>
        <p className="rec-text">{recommendation}</p>
      </div>
    </div>
  );
}
