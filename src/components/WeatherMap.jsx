import React, { useState } from 'react'
import './WeatherMap.css'
import InteractiveMap from './InteractiveMap'

const WeatherMap = ({ weatherData, citiesData, onLocationSelect }) => {
  const [mapView, setMapView] = useState('weather'); // weather, satellite, terrain
  const [showInteractiveMap, setShowInteractiveMap] = useState(true);

  const handleLocationSelect = (locationInfo) => {
    if (onLocationSelect) {
      onLocationSelect(locationInfo.city);
    }
  };

  const toggleMapView = () => {
    setShowInteractiveMap(!showInteractiveMap);
  };

  return (
    <div className="weather-map glass-card">
      <div className="map-header">
        <h3>Weather Map</h3>
        <div className="map-controls">
          <button 
            className={`map-control-btn ${showInteractiveMap ? 'active' : ''}`}
            onClick={toggleMapView}
            title="Toggle Interactive Map"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 5 7 1 12 1S21 5 21 10Z" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <button 
            className={`map-control-btn ${mapView === 'weather' ? 'active' : ''}`}
            onClick={() => setMapView('weather')}
            title="Weather Layer"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 19H9C7 19 5 17 5 15C5 13 7 11 9 11C9 7 13 5 16 7C17 3 21 5 21 9C21 11 20 12 19 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            className={`map-control-btn ${mapView === 'location' ? 'active' : ''}`}
            onClick={() => setMapView('location')}
            title="Location Search"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      {showInteractiveMap ? (
        <div className="interactive-map-wrapper">
          <InteractiveMap
            weatherData={weatherData}
            citiesData={citiesData || []}
            onLocationSelect={handleLocationSelect}
            center={weatherData?.coordinates ? {
              lat: weatherData.coordinates.lat,
              lng: weatherData.coordinates.lon
            } : { lat: 28.6139, lng: 77.2090 }}
            zoom={6}
          />
        </div>
      ) : (
        <div className="map-container">
          <div className="map-overlay">
            <div className="weather-layer rain-layer"></div>
            <div className="weather-layer cloud-layer"></div>
          </div>
          
          <div className="map-content">
            <div className="map-regions">
              {/* Telangana region */}
              <div className="region telangana">
                <div className="region-label">TELANGANA</div>
              </div>
              
              {/* Weather markers */}
              <div className="weather-marker marker-1" style={{top: '45%', left: '60%'}}>
                <div className="marker-icon rain-marker">
                  <div className="marker-temp">24°</div>
                </div>
                <div className="marker-city">Hyderabad</div>
              </div>
              
              <div className="weather-marker marker-2" style={{top: '25%', left: '40%'}}>
                <div className="marker-icon sunny-marker">
                  <div className="marker-temp">28°</div>
                </div>
                <div className="marker-city">Nizamabad</div>
              </div>
              
              <div className="weather-marker marker-3" style={{top: '65%', left: '75%'}}>
                <div className="marker-icon cloudy-marker">
                  <div className="marker-temp">26°</div>
                </div>
                <div className="marker-city">Warangal</div>
              </div>
              
              <div className="weather-marker marker-4" style={{top: '80%', left: '45%'}}>
                <div className="marker-icon storm-marker">
                  <div className="marker-temp">22°</div>
                </div>
                <div className="marker-city">Mahbubnagar</div>
              </div>
            </div>
            
            <div className="map-legend">
              <div className="legend-item">
                <div className="legend-color rain-color"></div>
                <span>Rain</span>
              </div>
              <div className="legend-item">
                <div className="legend-color cloud-color"></div>
                <span>Clouds</span>
              </div>
              <div className="legend-item">
                <div className="legend-color sun-color"></div>
                <span>Clear</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WeatherMap