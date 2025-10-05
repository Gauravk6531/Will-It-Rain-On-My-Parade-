import { useState, useEffect, useCallback } from 'react';
import weatherAPI from '../services/weatherApi';

// Custom hook for managing weather data
export const useWeather = (initialCity = 'Delhi') => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [popularCities, setPopularCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(initialCity);

  // List of popular cities to display
  const defaultCities = ['Delhi', 'Mumbai', 'Hyderabad', 'Bangalore', 'Kolkata'];

  // Fetch current weather data
  const fetchCurrentWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await weatherAPI.getCurrentWeather(city);
      setCurrentWeather(weatherData);
      setSelectedCity(city);
    } catch (err) {
      setError(`Failed to fetch weather data for ${city}: ${err.message}`);
      console.error('Error fetching current weather:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch forecast data
  const fetchForecast = useCallback(async (city) => {
    try {
      const forecastData = await weatherAPI.getForecast(city);
      setForecast(forecastData);
    } catch (err) {
      console.error('Error fetching forecast:', err);
      // Don't set error for forecast as it's secondary data
    }
  }, []);

  // Fetch popular cities weather
  const fetchPopularCities = useCallback(async () => {
    try {
      const citiesWeather = await weatherAPI.getMultipleCitiesWeather(defaultCities);
      setPopularCities(citiesWeather);
    } catch (err) {
      console.error('Error fetching popular cities:', err);
      // Don't set error for popular cities as it's secondary data
    }
  }, []);

  // Search for cities
  const searchCities = useCallback(async (query) => {
    if (!query || query.length < 2) return [];
    
    try {
      const cities = await weatherAPI.searchCities(query);
      return cities;
    } catch (err) {
      console.error('Error searching cities:', err);
      return [];
    }
  }, []);

  // Change selected city
  const changeCity = useCallback((city) => {
    setSelectedCity(city);
    fetchCurrentWeather(city);
    fetchForecast(city);
  }, [fetchCurrentWeather, fetchForecast]);

  // Refresh all data
  const refreshData = useCallback(() => {
    fetchCurrentWeather(selectedCity);
    fetchForecast(selectedCity);
    fetchPopularCities();
  }, [selectedCity, fetchCurrentWeather, fetchForecast, fetchPopularCities]);

  // Get user's location and fetch weather
  const fetchWeatherByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await weatherAPI.getCurrentWeatherByCoords(latitude, longitude);
          setCurrentWeather(weatherData);
          setSelectedCity(weatherData.city);
          
          // Also fetch forecast for the detected city
          fetchForecast(weatherData.city);
        } catch (err) {
          setError(`Failed to fetch weather for your location: ${err.message}`);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Unable to retrieve your location');
        setLoading(false);
        // Fallback to default city
        fetchCurrentWeather(selectedCity);
      },
      { timeout: 10000, maximumAge: 300000 } // 10s timeout, 5min cache
    );
  }, [selectedCity, fetchCurrentWeather, fetchForecast]);

  // Initial data fetch
  useEffect(() => {
    fetchCurrentWeather(selectedCity);
    fetchForecast(selectedCity);
    fetchPopularCities();
  }, []); // Only run once on mount

  return {
    // Data
    currentWeather,
    forecast,
    popularCities,
    selectedCity,
    
    // State
    loading,
    error,
    
    // Actions
    changeCity,
    refreshData,
    searchCities,
    fetchWeatherByLocation,
    
    // Clear error
    clearError: () => setError(null)
  };
};

// Hook for search functionality
export const useWeatherSearch = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchCities = useCallback(async (query) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    
    try {
      const results = await weatherAPI.searchCities(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchCities(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchCities]);

  return {
    searchResults,
    searchLoading,
    searchQuery,
    setSearchQuery,
    clearResults: () => setSearchResults([])
  };
};
