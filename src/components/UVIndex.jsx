import React from 'react';
import './UVIndex.css';

const UVIndex = ({ uvData, sunData, loading }) => {
  if (loading || !uvData) {
    return (
      <div className="uv-index glass-card">
        <div className="uv-header">
          <h3>UV Index</h3>
          <div className="uv-badge loading">
            <div className="loading-placeholder"></div>
          </div>
        </div>
        <div className="uv-loading">
          <div className="loading-placeholder large"></div>
          <div className="loading-placeholder medium"></div>
        </div>
      </div>
    );
  }

  const getUVIcon = () => {
    return (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 21V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M1 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    );
  };

  const getProtectionAdvice = (level) => {
    const advice = {
      low: {
        icon: '🕶️',
        title: 'Minimal Protection',
        tips: ['No protection needed', 'Safe to be outside']
      },
      moderate: {
        icon: '🧴',
        title: 'Some Protection',
        tips: ['Wear sunscreen SPF 15+', 'Seek shade during midday']
      },
      high: {
        icon: '👕',
        title: 'Protection Essential',
        tips: ['Wear sunscreen SPF 30+', 'Wear protective clothing', 'Limit midday exposure']
      },
      veryHigh: {
        icon: '🏠',
        title: 'Extra Protection',
        tips: ['Wear sunscreen SPF 30+', 'Stay in shade 10am-4pm', 'Wear hat and sunglasses']
      },
      extreme: {
        icon: '⚠️',
        title: 'Avoid Sun Exposure',
        tips: ['Stay indoors if possible', 'Wear sunscreen SPF 50+', 'Full protective clothing']
      }
    };

    return advice[level] || advice.low;
  };

  const protectionAdvice = getProtectionAdvice(uvData.level);

  // Create UV scale visualization
  const uvScale = [
    { range: '0-2', level: 'Low', color: '#00E400' },
    { range: '3-5', level: 'Moderate', color: '#FFFF00' },
    { range: '6-7', level: 'High', color: '#FF7E00' },
    { range: '8-10', level: 'Very High', color: '#FF0000' },
    { range: '11+', level: 'Extreme', color: '#8F3F97' }
  ];

  return (
    <div className="uv-index glass-card">
      <div className="uv-header">
        <h3>UV Index</h3>
        <div 
          className="uv-badge"
          style={{ backgroundColor: uvData.color }}
        >
          <div className="uv-icon">
            {getUVIcon()}
          </div>
          <div className="uv-info">
            <span className="uv-value">{uvData.value}</span>
            <span className="uv-level">{uvData.level}</span>
          </div>
        </div>
      </div>

      <div className="uv-description">
        <p>{uvData.description}</p>
      </div>

      <div className="uv-scale">
        <h4>UV Scale</h4>
        <div className="scale-bars">
          {uvScale.map((item, index) => (
            <div 
              key={index} 
              className={`scale-bar ${uvData.level.toLowerCase().replace(' ', '') === item.level.toLowerCase().replace(' ', '') ? 'active' : ''}`}
              style={{ backgroundColor: item.color }}
            >
              <span className="scale-range">{item.range}</span>
              <span className="scale-level">{item.level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="protection-advice">
        <div className="advice-header">
          <span className="advice-icon">{protectionAdvice.icon}</span>
          <h4>{protectionAdvice.title}</h4>
        </div>
        <ul className="advice-list">
          {protectionAdvice.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      {sunData && (
        <div className="sun-times">
          <h4>Sun Times</h4>
          <div className="sun-times-grid">
            <div className="sun-time-item">
              <div className="sun-time-icon sunrise">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 18C17 18 19 16 19 13C19 10 17 8 17 8M7 8C7 8 5 10 5 13C5 16 7 18 7 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 2V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M5 22H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="sun-time-info">
                <span className="sun-time-label">Sunrise</span>
                <span className="sun-time-value">
                  {sunData.sunrise.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>

            <div className="sun-time-item">
              <div className="sun-time-icon sunset">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 18C17 18 19 16 19 13C19 10 17 8 17 8M7 8C7 8 5 10 5 13C5 16 7 18 7 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 16V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="14" r="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M5 2H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="sun-time-info">
                <span className="sun-time-label">Sunset</span>
                <span className="sun-time-value">
                  {sunData.sunset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="uv-footer">
        <div className="last-updated">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>Updated: {uvData.timestamp.toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default UVIndex;
