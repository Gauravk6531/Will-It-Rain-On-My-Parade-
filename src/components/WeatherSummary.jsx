import React, { useState } from 'react'
import './WeatherSummary.css'

const WeatherSummary = ({ weatherData, forecastData = [], hourlyData = [] }) => {
  const [activeTab, setActiveTab] = useState('Summary')
  
  // Format hourly data for display
  const formatHourlyData = (data) => {
    if (!data || data.length === 0) {
      // Return placeholder data if no hourly data available
      return [
        { time: 'Now', temp: weatherData?.temperature || 25, rain: 0, icon: 'sunny' },
        { time: '7 PM', temp: 20, rain: 10, icon: 'rain' },
        { time: '9 PM', temp: 22, rain: 15, icon: 'rain' },
        { time: '11 PM', temp: 19, rain: 5, icon: 'cloudy' },
        { time: '1 AM', temp: 21, rain: 0, icon: 'cloudy' },
        { time: '3 AM', temp: 21, rain: 0, icon: 'cloudy' },
        { time: '5 AM', temp: 21, rain: 0, icon: 'sunny' },
        { time: '7 AM', temp: 23, rain: 0, icon: 'sunny' },
        { time: '9 AM', temp: 25, rain: 0, icon: 'sunny' },
        { time: '11 AM', temp: 27, rain: 0, icon: 'sunny' }
      ]
    }
    
    return data.slice(0, 10).map((hour, index) => ({
      time: index === 0 ? 'Now' : hour.time.toLocaleTimeString([], { hour: 'numeric' }),
      temp: hour.temperature,
      rain: hour.pop || 0, // Probability of precipitation
      icon: getHourlyIcon(hour.condition)
    }))
  }
  
  const getHourlyIcon = (condition) => {
    const conditionLower = condition?.toLowerCase() || ''
    if (conditionLower.includes('rain')) return 'rain'
    if (conditionLower.includes('cloud')) return 'cloudy'
    if (conditionLower.includes('clear')) return 'sunny'
    return 'partly-cloudy'
  }
  
  const displayHourlyData = formatHourlyData(hourlyData)

  const getIconEmoji = (iconType) => {
    switch (iconType) {
      case 'rain': return '🌧️'
      case 'cloudy': return '☁️'
      case 'sunny': return '☀️'
      case 'partly-cloudy': return '⛅'
      default: return '☀️'
    }
  }

  return (
    <div className="weather-summary glass-card">
      <div className="summary-header">
        <h3>Summary</h3>
        <div className="summary-tabs">
          <button 
            className={`tab-btn ${activeTab === 'Summary' ? 'active' : ''}`}
            onClick={() => setActiveTab('Summary')}
          >
            Summary
          </button>
          <button 
            className={`tab-btn ${activeTab === 'Hourly' ? 'active' : ''}`}
            onClick={() => setActiveTab('Hourly')}
          >
            Hourly
          </button>
          <button 
            className={`tab-btn ${activeTab === 'More Details' ? 'active' : ''}`}
            onClick={() => setActiveTab('More Details')}
          >
            More Details
          </button>
        </div>
      </div>

      <div className="summary-content">
        <div className="summary-chart">
          <div className="chart-header">
            <div className="date-range">
              <span className="today">Today</span>
              <span className="date">
                {new Date().toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          </div>

          <div className="temperature-chart">
            <div className="chart-area">
              <svg className="chart-svg" viewBox="0 0 400 120">
                <defs>
                  <linearGradient id="temperatureGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4A90E2" stopOpacity="0.8"/>
                    <stop offset="50%" stopColor="#357ABD" stopOpacity="0.6"/>
                    <stop offset="100%" stopColor="#2E5B8A" stopOpacity="0.4"/>
                  </linearGradient>
                </defs>
                
                <path
                  d="M 40 80 Q 80 60, 120 70 T 200 65 T 280 75 T 360 70"
                  stroke="url(#temperatureGradient)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                
                {displayHourlyData.slice(0, 6).map((point, index) => (
                  <circle
                    key={index}
                    cx={40 + index * 64}
                    cy={80 - (point.temp - 15) * 2}
                    r="4"
                    fill="#4A90E2"
                    stroke="white"
                    strokeWidth="2"
                  />
                ))}
              </svg>
              
              <div className="chart-points">
                {displayHourlyData.slice(0, 6).map((point, index) => (
                  <div key={index} className="chart-point">
                    <div className="point-temp">{point.temp}°</div>
                    <div className="point-rain">{point.rain}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="chart-timeline">
            {displayHourlyData.slice(0, 10).map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-time">{item.time}</div>
                <div className={`hourly-icon ${item.icon}-icon`}>
                  {getIconEmoji(item.icon)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherSummary