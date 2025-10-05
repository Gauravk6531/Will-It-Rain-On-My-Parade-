import React from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import CurrentWeather from './components/CurrentWeather'
import WeatherMap from './components/WeatherMap'
import PopularCities from './components/PopularCities'
import Forecast from './components/Forecast'
import WeatherSummary from './components/WeatherSummary'
import AirQuality from './components/AirQuality'
import UVIndex from './components/UVIndex'
import { useEnhancedWeather } from './hooks/useEnhancedWeather'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'

function App() {
  const {
    weatherData,
    selectedCity,
    loading,
    error,
    changeCity,
    refreshData,
    fetchWeatherByLocation,
    clearError,
    derivedData
  } = useEnhancedWeather('Delhi');

  return (
    <div className="app">
      <div className="clouds">
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        <div className="cloud cloud3"></div>
      </div>
      
      <Sidebar onLocationClick={fetchWeatherByLocation} onRefreshClick={refreshData} />
      
      <main className="main-content">
        <Header onCitySelect={changeCity} />
        
        {error && (
          <ErrorMessage 
            message={error} 
            onClose={clearError}
            onRetry={refreshData}
          />
        )}
        
        {loading && <LoadingSpinner />}
        
        <div className="content-grid">
          <div className="left-section">
            <CurrentWeather 
              weatherData={weatherData.current}
              loading={loading}
            />
            <Forecast 
              forecastData={weatherData.forecast}
              loading={loading}
            />
          </div>
          
          <div className="center-section">
            <WeatherMap 
              weatherData={weatherData.current}
              citiesData={[]} // Popular cities will be handled separately
              onLocationSelect={changeCity}
            />
            <WeatherSummary 
              weatherData={weatherData.current}
              forecastData={weatherData.forecast}
              hourlyData={weatherData.hourlyForecast}
            />
          </div>
          
          <div className="right-section">
            <PopularCities 
              onCitySelect={changeCity}
              selectedCity={selectedCity}
            />
            <AirQuality 
              airQualityData={weatherData.airQuality}
              loading={loading}
            />
            <UVIndex 
              uvData={weatherData.uvIndex}
              sunData={weatherData.sunData}
              loading={loading}
            />
            {weatherData.alerts && weatherData.alerts.length > 0 && (
              <div className="weather-alerts glass-card">
                <h3>Weather Alerts</h3>
                {weatherData.alerts.slice(0, 2).map((alert, index) => (
                  <div key={index} className="alert-item">
                    <div className="alert-severity">{alert.severity}</div>
                    <div className="alert-title">{alert.title}</div>
                    <div className="alert-description">{alert.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
