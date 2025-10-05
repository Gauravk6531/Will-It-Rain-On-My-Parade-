import React from 'react'
import './CurrentWeather.css'
import weatherAPI from '../services/weatherApi'

const CurrentWeather = ({ weatherData, loading }) => {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })

  // Show loading state or placeholder if no data
  if (loading || !weatherData) {
    return (
      <div className="current-weather glass-card">
        <div className="weather-header">
          <h3>Current Weather</h3>
          <p className="time">{currentTime}</p>
        </div>
        <div className="weather-loading">
          <div className="loading-placeholder">
            <div className="placeholder-icon"></div>
            <div className="placeholder-temp"></div>
            <div className="placeholder-condition"></div>
          </div>
        </div>
      </div>
    )
  }

  const iconType = weatherAPI.mapConditionToIcon(weatherData.condition);

  return (
    <div className="current-weather glass-card">
      <div className="weather-header">
        <h3>Current Weather - {weatherData.city}</h3>
        <p className="time">{currentTime}</p>
      </div>
      
      <div className="weather-main">
        <div className="weather-icon-container">
          <div className="weather-icon-animated">
            <div className="cloud-rain">
              <div className="cloud-main"></div>
              <div className="cloud-back"></div>
              <div className="rain-drops">
                <div className="drop drop1"></div>
                <div className="drop drop2"></div>
                <div className="drop drop3"></div>
                <div className="drop drop4"></div>
                <div className="drop drop5"></div>
              </div>
            </div>
          </div>
          <div className="temperature">
            {weatherData.temperature}<span className="degree">°C</span>
          </div>
        </div>
        
        <div className="weather-condition">
          {weatherData.description}
        </div>
      </div>
      
      <div className="weather-stats">
        <div className="stat">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{weatherData.humidity}%</div>
            <div className="stat-label">Humidity</div>
          </div>
        </div>
        
        <div className="stat">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 21V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{Math.round(weatherData.feelsLike)}°</div>
            <div className="stat-label">Feels Like</div>
          </div>
        </div>
        
        <div className="stat">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 19H9C7 19 5 17 5 15C5 13 7 11 9 11C9 7 13 5 16 7C17 3 21 5 21 9C21 11 20 12 19 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{weatherData.windSpeed} km/h</div>
            <div className="stat-label">Wind</div>
          </div>
        </div>
        
        <div className="stat">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{weatherData.pressure} hPa</div>
            <div className="stat-label">Pressure</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather
