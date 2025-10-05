import React, { useState, useEffect } from 'react'
import './PopularCities.css'
import weatherAPI from '../services/weatherApi'

const PopularCities = ({ onCitySelect, selectedCity }) => {
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)

  const defaultCities = ['Delhi', 'Mumbai', 'Hyderabad', 'Bangalore', 'Kolkata']

  useEffect(() => {
    const fetchCitiesWeather = async () => {
      setLoading(true)
      try {
        const citiesData = await weatherAPI.getMultipleCitiesWeather(defaultCities)
        setCities(citiesData)
      } catch (error) {
        console.error('Error fetching cities weather:', error)
        // Fallback to static data if API fails
        setCities([
          { city: 'Delhi', temperature: 28, condition: 'Clear', description: 'Clear sky' },
          { city: 'Mumbai', temperature: 26, condition: 'Clouds', description: 'Cloudy' },
          { city: 'Hyderabad', temperature: 24, condition: 'Rain', description: 'Heavy rain' },
          { city: 'Bangalore', temperature: 23, condition: 'Thunderstorm', description: 'Thunderstorm' },
          { city: 'Kolkata', temperature: 32, condition: 'Clear', description: 'Sunny' }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCitiesWeather()
  }, [])

  const getWeatherIcon = (condition) => {
    const iconType = weatherAPI.mapConditionToIcon(condition)
    
    switch (iconType) {
      case 'sunny':
        return (
          <div className="weather-icon sunny">
            <div className="sun-bright"></div>
          </div>
        )
      case 'cloudy':
        return (
          <div className="weather-icon partly-cloudy">
            <div className="sun-small"></div>
            <div className="cloud-overlay"></div>
          </div>
        )
      case 'rain':
        return (
          <div className="weather-icon heavy-rain">
            <div className="cloud-dark"></div>
            <div className="heavy-drops">
              <div className="heavy-drop"></div>
              <div className="heavy-drop"></div>
              <div className="heavy-drop"></div>
            </div>
          </div>
        )
      case 'drizzle':
        return (
          <div className="weather-icon drizzle">
            <div className="cloud-small"></div>
            <div className="drizzle-drops">
              <div className="drizzle-drop"></div>
              <div className="drizzle-drop"></div>
            </div>
          </div>
        )
      case 'thunders':
        return (
          <div className="weather-icon thunders">
            <div className="cloud-storm"></div>
            <div className="lightning"></div>
          </div>
        )
      default:
        return (
          <div className="weather-icon partly-cloudy">
            <div className="sun-small"></div>
            <div className="cloud-overlay"></div>
          </div>
        )
    }
  }

  if (loading) {
    return (
      <div className="popular-cities glass-card">
        <div className="cities-header">
          <h3>Popular Cities</h3>
          <button className="view-more-btn">View more</button>
        </div>
        
        <div className="cities-list">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="city-item loading">
              <div className="city-weather">
                <div className="weather-icon-placeholder"></div>
                <div className="city-info">
                  <div className="loading-placeholder city-name-placeholder"></div>
                  <div className="loading-placeholder city-condition-placeholder"></div>
                </div>
              </div>
              <div className="loading-placeholder city-temp-placeholder"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="popular-cities glass-card">
      <div className="cities-header">
        <h3>Popular Cities</h3>
        <button className="view-more-btn">View more</button>
      </div>
      
      <div className="cities-list">
        {cities.map((city, index) => (
          <div 
            key={city.city}
            className={`city-item ${selectedCity === city.city ? 'active' : ''}`}
            onClick={() => onCitySelect(city.city)}
          >
            <div className="city-weather">
              {getWeatherIcon(city.condition)}
              <div className="city-info">
                <div className="city-name">{city.city}</div>
                <div className="city-condition">{city.description}</div>
              </div>
            </div>
            <div className="city-temp">{city.temperature}°</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PopularCities