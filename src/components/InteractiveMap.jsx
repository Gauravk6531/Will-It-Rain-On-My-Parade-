import React, { useEffect, useRef, useState, useCallback } from 'react';
import googleMapsService from '../services/googleMapsApi';
import './InteractiveMap.css';

const InteractiveMap = ({ 
  weatherData, 
  citiesData = [], 
  onLocationSelect,
  center = { lat: 28.6139, lng: 77.2090 }, // Default to Delhi
  zoom = 6
}) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize Google Map
  const initializeMap = useCallback(async () => {
    if (!mapRef.current) return;

    try {
      setIsLoading(true);
      setError(null);

      // Load Google Maps API
      await googleMapsService.loadGoogleMaps();

      // Create map instance
      const mapInstance = new google.maps.Map(mapRef.current, {
        center: center,
        zoom: zoom,
        styles: googleMapsService.getDarkMapStyle(),
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
        gestureHandling: 'cooperative',
        backgroundColor: '#1d2c4d'
      });

      // Add click listener for location selection
      mapInstance.addListener('click', async (event) => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        
        try {
          const locationInfo = await googleMapsService.reverseGeocode(lat, lng);
          if (onLocationSelect) {
            onLocationSelect({
              lat,
              lng,
              city: locationInfo.city,
              address: locationInfo.formatted_address
            });
          }
        } catch (error) {
          console.error('Error getting location info:', error);
        }
      });

      setMap(mapInstance);
      setMapReady(true);
      setIsLoading(false);
    } catch (err) {
      console.error('Error initializing map:', err);
      setError('Failed to load Google Maps. Please check your API key.');
      setIsLoading(false);
    }
  }, [center, zoom, onLocationSelect]);

  // Update weather markers
  const updateWeatherMarkers = useCallback(() => {
    if (!map || !mapReady) return;

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    
    const newMarkers = [];

    // Add current weather marker if available
    if (weatherData && weatherData.coordinates) {
      const marker = googleMapsService.createWeatherMarker(
        map,
        {
          lat: weatherData.coordinates.lat,
          lng: weatherData.coordinates.lon
        },
        weatherData
      );
      newMarkers.push(marker);
    }

    // Add markers for popular cities
    citiesData.forEach(cityWeather => {
      if (cityWeather.coordinates) {
        const marker = googleMapsService.createWeatherMarker(
          map,
          {
            lat: cityWeather.coordinates.lat,
            lng: cityWeather.coordinates.lon
          },
          cityWeather
        );
        newMarkers.push(marker);
      }
    });

    setMarkers(newMarkers);
  }, [map, mapReady, weatherData, citiesData, markers]);

  // Center map on weather data location
  const centerOnWeatherData = useCallback(() => {
    if (!map || !weatherData || !weatherData.coordinates) return;
    
    const newCenter = {
      lat: weatherData.coordinates.lat,
      lng: weatherData.coordinates.lon
    };
    
    map.setCenter(newCenter);
    map.setZoom(10);
  }, [map, weatherData]);

  // Initialize map on component mount
  useEffect(() => {
    initializeMap();
  }, [initializeMap]);

  // Update markers when data changes
  useEffect(() => {
    updateWeatherMarkers();
  }, [updateWeatherMarkers]);

  // Center map when weather data changes
  useEffect(() => {
    if (weatherData && weatherData.coordinates) {
      centerOnWeatherData();
    }
  }, [centerOnWeatherData]);

  const handleRetry = () => {
    setError(null);
    initializeMap();
  };

  if (error) {
    return (
      <div className="map-error">
        <div className="error-content">
          <div className="error-icon">🗺️</div>
          <h3>Map Loading Failed</h3>
          <p>{error}</p>
          <button onClick={handleRetry} className="retry-button">
            Retry Loading Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interactive-map-container">
      {isLoading && (
        <div className="map-loading">
          <div className="map-loading-spinner"></div>
          <p>Loading Google Maps...</p>
        </div>
      )}
      
      <div 
        ref={mapRef} 
        className={`google-map ${isLoading ? 'loading' : ''}`}
        style={{ 
          width: '100%', 
          height: '100%',
          borderRadius: '15px',
          overflow: 'hidden'
        }}
      />
      
      {mapReady && (
        <div className="map-controls">
          <button 
            className="map-control-btn"
            onClick={centerOnWeatherData}
            title="Center on current location"
            disabled={!weatherData}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 1V3" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 21V23" stroke="currentColor" strokeWidth="2"/>
              <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2"/>
              <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2"/>
              <path d="M1 12H3" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 12H23" stroke="currentColor" strokeWidth="2"/>
              <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2"/>
              <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          
          <div className="map-info">
            <span className="map-info-text">Click on map to get weather for any location</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;
