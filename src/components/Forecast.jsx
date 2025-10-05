import React, { useState } from 'react'
import './Forecast.css'

const Forecast = ({ forecastData = [], loading }) => {
  const [activeTab, setActiveTab] = useState('7Days')

  // Show loading state
  if (loading || !forecastData || forecastData.length === 0) {
    return (
      <div className="forecast glass-card">
        <div className="forecast-header">
          <h3>Forecast</h3>
          <div className="forecast-tabs">
            <button className="tab-btn active">7 Days</button>
            <button className="tab-btn">10 Days</button>
          </div>
        </div>
        
        <div className="forecast-list">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="forecast-item loading">
              <div className="loading-placeholder date-placeholder"></div>
              <div className="forecast-weather">
                <div className="loading-placeholder icon-placeholder"></div>
                <div className="loading-placeholder temp-placeholder"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const formatDate = (date) => {
    const options = { 
      month: 'short', 
      day: 'numeric', 
      weekday: 'short' 
    }
    return date.toLocaleDateString('en-US', options)
  }

  const getWeatherIcon = (condition) => {
    const conditionLower = condition.toLowerCase()
    
    if (conditionLower.includes('rain')) {
      return (
        <div className="forecast-icon rain">
          <div className="rain-cloud"></div>
          <div className="rain-lines">
            <div className="rain-line"></div>
            <div className="rain-line"></div>
            <div className="rain-line"></div>
          </div>
        </div>
      )
    } else if (conditionLower.includes('cloud')) {
      return (
        <div className="forecast-icon partly-cloudy">
          <div className="sun-icon"></div>
          <div className="cloud-icon"></div>
        </div>
      )
    } else if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return (
        <div className="forecast-icon partly-cloudy">
          <div className="sun-icon"></div>
        </div>
      )
    } else {
      return (
        <div className="forecast-icon cloudy">
          <div className="cloud-main"></div>
          <div className="cloud-back"></div>
        </div>
      )
    }
  }

  return (
    <div className="forecast glass-card">
      <div className="forecast-header">
        <h3>Forecast</h3>
        <div className="forecast-tabs">
          <button 
            className={`tab-btn ${activeTab === '7Days' ? 'active' : ''}`}
            onClick={() => setActiveTab('7Days')}
          >
            7 Days
          </button>
          <button 
            className={`tab-btn ${activeTab === '10Days' ? 'active' : ''}`}
            onClick={() => setActiveTab('10Days')}
          >
            10 Days
          </button>
        </div>
      </div>
      
      <div className="forecast-list">
        {forecastData.slice(0, activeTab === '7Days' ? 5 : 7).map((day, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-date">
              {formatDate(day.date)}
            </div>
            <div className="forecast-weather">
              {getWeatherIcon(day.condition.main)}
              <div className="forecast-temps">
                <span className="high-temp">{day.maxTemp}°</span>
                <span className="temp-separator">/</span>
                <span className="low-temp">{day.minTemp}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast