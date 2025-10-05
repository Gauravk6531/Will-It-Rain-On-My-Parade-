// Google Maps API configuration and utilities
const GOOGLE_MAPS_API_KEY = 'AIzaSyBvOkBwgGlVrb2GLo9HmIxUOgl4XVNdOn2'; // You'll need to get your own API key

class GoogleMapsService {
  constructor() {
    this.apiKey = GOOGLE_MAPS_API_KEY;
    this.isLoaded = false;
    this.loadPromise = null;
  }

  // Load Google Maps API
  async loadGoogleMaps() {
    if (this.isLoaded) return window.google;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = new Promise((resolve, reject) => {
      if (window.google && window.google.maps) {
        this.isLoaded = true;
        resolve(window.google);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${this.apiKey}&libraries=geometry,places`;
      script.async = true;
      script.defer = true;
      
      script.onload = () => {
        this.isLoaded = true;
        resolve(window.google);
      };
      
      script.onerror = () => {
        reject(new Error('Failed to load Google Maps API'));
      };

      document.head.appendChild(script);
    });

    return this.loadPromise;
  }

  // Create weather marker icon based on condition
  createWeatherIcon(condition, temperature) {
    const iconColors = {
      'Clear': '#FFC107',
      'Clouds': '#78909C',
      'Rain': '#42A5F5',
      'Drizzle': '#64B5F6',
      'Thunderstorm': '#5C6BC0',
      'Snow': '#E1F5FE',
      'Mist': '#90A4AE',
      'Fog': '#90A4AE',
      'Haze': '#90A4AE'
    };

    const color = iconColors[condition] || '#78909C';
    
    return {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 8,
      fillColor: color,
      fillOpacity: 0.8,
      strokeColor: '#FFFFFF',
      strokeWeight: 2,
      labelOrigin: new google.maps.Point(0, 0)
    };
  }

  // Create custom weather marker with temperature label
  createWeatherMarker(map, position, weatherData) {
    const icon = this.createWeatherIcon(weatherData.condition, weatherData.temperature);
    
    const marker = new google.maps.Marker({
      position: position,
      map: map,
      icon: icon,
      title: `${weatherData.city}: ${weatherData.temperature}°C, ${weatherData.description}`,
      label: {
        text: `${weatherData.temperature}°`,
        color: '#FFFFFF',
        fontSize: '12px',
        fontWeight: 'bold'
      }
    });

    // Create info window for detailed weather info
    const infoWindow = new google.maps.InfoWindow({
      content: this.createInfoWindowContent(weatherData)
    });

    marker.addListener('click', () => {
      infoWindow.open(map, marker);
    });

    return marker;
  }

  // Create info window content for weather markers
  createInfoWindowContent(weatherData) {
    return `
      <div style="
        background: linear-gradient(135deg, #4A90E2, #357ABD);
        color: white;
        padding: 15px;
        border-radius: 10px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        min-width: 200px;
      ">
        <h3 style="margin: 0 0 10px 0; font-size: 18px;">${weatherData.city}</h3>
        <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px;">
          <div style="font-size: 24px; font-weight: bold;">${weatherData.temperature}°C</div>
          <div style="opacity: 0.8;">${weatherData.description}</div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 12px;">
          <div>💧 Humidity: ${weatherData.humidity}%</div>
          <div>🌬️ Wind: ${weatherData.windSpeed} km/h</div>
          <div>🌡️ Feels like: ${weatherData.feelsLike}°C</div>
          <div>🔽 Pressure: ${weatherData.pressure} hPa</div>
        </div>
      </div>
    `;
  }

  // Get coordinates from address
  async geocodeAddress(address) {
    try {
      await this.loadGoogleMaps();
      
      return new Promise((resolve, reject) => {
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ address: address }, (results, status) => {
          if (status === 'OK' && results[0]) {
            const location = results[0].geometry.location;
            resolve({
              lat: location.lat(),
              lng: location.lng(),
              formatted_address: results[0].formatted_address
            });
          } else {
            reject(new Error(`Geocoding failed: ${status}`));
          }
        });
      });
    } catch (error) {
      console.error('Geocoding error:', error);
      throw error;
    }
  }

  // Get address from coordinates (reverse geocoding)
  async reverseGeocode(lat, lng) {
    try {
      await this.loadGoogleMaps();
      
      return new Promise((resolve, reject) => {
        const geocoder = new google.maps.Geocoder();
        const latlng = { lat: lat, lng: lng };
        
        geocoder.geocode({ location: latlng }, (results, status) => {
          if (status === 'OK' && results[0]) {
            resolve({
              formatted_address: results[0].formatted_address,
              city: this.extractCityFromResults(results[0]),
              country: this.extractCountryFromResults(results[0])
            });
          } else {
            reject(new Error(`Reverse geocoding failed: ${status}`));
          }
        });
      });
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      throw error;
    }
  }

  // Extract city name from geocoding results
  extractCityFromResults(result) {
    for (const component of result.address_components) {
      if (component.types.includes('locality')) {
        return component.long_name;
      }
      if (component.types.includes('administrative_area_level_2')) {
        return component.long_name;
      }
    }
    return 'Unknown City';
  }

  // Extract country from geocoding results
  extractCountryFromResults(result) {
    for (const component of result.address_components) {
      if (component.types.includes('country')) {
        return component.long_name;
      }
    }
    return 'Unknown Country';
  }

  // Create weather layer overlay
  createWeatherLayer(map, weatherData) {
    const bounds = new google.maps.LatLngBounds();
    const markers = [];

    weatherData.forEach(data => {
      if (data.coordinates) {
        const position = {
          lat: data.coordinates.lat,
          lng: data.coordinates.lon
        };
        
        const marker = this.createWeatherMarker(map, position, data);
        markers.push(marker);
        bounds.extend(position);
      }
    });

    // Fit map to show all markers
    if (markers.length > 0) {
      map.fitBounds(bounds);
    }

    return markers;
  }

  // Map style for dark theme to match the app
  getDarkMapStyle() {
    return [
      {
        "elementType": "geometry",
        "stylers": [{"color": "#1d2c4d"}]
      },
      {
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#8ec3b9"}]
      },
      {
        "elementType": "labels.text.stroke",
        "stylers": [{"color": "#1a3646"}]
      },
      {
        "featureType": "administrative.country",
        "elementType": "geometry.stroke",
        "stylers": [{"color": "#4b6878"}]
      },
      {
        "featureType": "administrative.land_parcel",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#64779e"}]
      },
      {
        "featureType": "administrative.province",
        "elementType": "geometry.stroke",
        "stylers": [{"color": "#4b6878"}]
      },
      {
        "featureType": "landscape.man_made",
        "elementType": "geometry.stroke",
        "stylers": [{"color": "#334e87"}]
      },
      {
        "featureType": "landscape.natural",
        "elementType": "geometry",
        "stylers": [{"color": "#023e58"}]
      },
      {
        "featureType": "poi",
        "elementType": "geometry",
        "stylers": [{"color": "#283d6a"}]
      },
      {
        "featureType": "poi",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#6f9ba5"}]
      },
      {
        "featureType": "poi",
        "elementType": "labels.text.stroke",
        "stylers": [{"color": "#1d2c4d"}]
      },
      {
        "featureType": "poi.park",
        "elementType": "geometry.fill",
        "stylers": [{"color": "#023e58"}]
      },
      {
        "featureType": "poi.park",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#3C7680"}]
      },
      {
        "featureType": "road",
        "elementType": "geometry",
        "stylers": [{"color": "#304a7d"}]
      },
      {
        "featureType": "road",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#98a5be"}]
      },
      {
        "featureType": "road",
        "elementType": "labels.text.stroke",
        "stylers": [{"color": "#1d2c4d"}]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry",
        "stylers": [{"color": "#2c6675"}]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [{"color": "#255763"}]
      },
      {
        "featureType": "road.highway",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#b0d5ce"}]
      },
      {
        "featureType": "road.highway",
        "elementType": "labels.text.stroke",
        "stylers": [{"color": "#023e58"}]
      },
      {
        "featureType": "transit",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#98a5be"}]
      },
      {
        "featureType": "transit",
        "elementType": "labels.text.stroke",
        "stylers": [{"color": "#1d2c4d"}]
      },
      {
        "featureType": "transit.line",
        "elementType": "geometry.fill",
        "stylers": [{"color": "#283d6a"}]
      },
      {
        "featureType": "transit.station",
        "elementType": "geometry",
        "stylers": [{"color": "#3a4762"}]
      },
      {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [{"color": "#0e1626"}]
      },
      {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [{"color": "#4e6d70"}]
      }
    ];
  }
}

// Create and export singleton instance
const googleMapsService = new GoogleMapsService();
export default googleMapsService;

// Export the class for testing
export { GoogleMapsService };
