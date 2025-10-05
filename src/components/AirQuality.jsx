import React from 'react';
import './AirQuality.css';

const AirQuality = ({ airQualityData, loading }) => {
  if (loading || !airQualityData) {
    return (
      <div className="air-quality glass-card">
        <div className="air-quality-header">
          <h3>Air Quality</h3>
          <div className="aqi-badge loading">
            <div className="loading-placeholder"></div>
          </div>
        </div>
        <div className="air-quality-loading">
          <div className="loading-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="loading-item">
                <div className="loading-placeholder small"></div>
                <div className="loading-placeholder smaller"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const getAQIIcon = (level) => {
    switch (level.toLowerCase()) {
      case 'good':
        return (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
          </svg>
        );
      case 'fair':
        return (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 1V3" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 21V23" stroke="currentColor" strokeWidth="2"/>
            <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2"/>
            <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2"/>
            <path d="M1 12H3" stroke="currentColor" strokeWidth="2"/>
            <path d="M21 12H23" stroke="currentColor" strokeWidth="2"/>
            <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2"/>
            <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 19H9C7 19 5 17 5 15C5 13 7 11 9 11C9 7 13 5 16 7C17 3 21 5 21 9C21 11 20 12 19 13" stroke="currentColor" strokeWidth="2"/>
          </svg>
        );
    }
  };

  const pollutants = [
    { key: 'pm2_5', name: 'PM2.5', unit: 'μg/m³', description: 'Fine particles' },
    { key: 'pm10', name: 'PM10', unit: 'μg/m³', description: 'Coarse particles' },
    { key: 'o3', name: 'O₃', unit: 'μg/m³', description: 'Ozone' },
    { key: 'no2', name: 'NO₂', unit: 'μg/m³', description: 'Nitrogen dioxide' },
    { key: 'so2', name: 'SO₂', unit: 'μg/m³', description: 'Sulfur dioxide' },
    { key: 'co', name: 'CO', unit: 'μg/m³', description: 'Carbon monoxide' }
  ];

  return (
    <div className="air-quality glass-card">
      <div className="air-quality-header">
        <h3>Air Quality Index</h3>
        <div 
          className="aqi-badge"
          style={{ backgroundColor: airQualityData.color }}
        >
          <div className="aqi-icon">
            {getAQIIcon(airQualityData.level)}
          </div>
          <div className="aqi-info">
            <span className="aqi-value">{airQualityData.aqi}</span>
            <span className="aqi-level">{airQualityData.level}</span>
          </div>
        </div>
      </div>

      <div className="air-quality-description">
        <p>{airQualityData.description}</p>
      </div>

      <div className="pollutants-grid">
        {pollutants.map(pollutant => (
          <div key={pollutant.key} className="pollutant-item">
            <div className="pollutant-header">
              <span className="pollutant-name">{pollutant.name}</span>
              <span className="pollutant-value">
                {airQualityData.components[pollutant.key]} {pollutant.unit}
              </span>
            </div>
            <div className="pollutant-description">
              {pollutant.description}
            </div>
            <div className="pollutant-bar">
              <div 
                className="pollutant-fill"
                style={{
                  width: `${Math.min(100, (airQualityData.components[pollutant.key] / 100) * 100)}%`,
                  backgroundColor: airQualityData.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="air-quality-footer">
        <div className="last-updated">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>Updated: {airQualityData.timestamp.toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default AirQuality;
