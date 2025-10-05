import { useState, useEffect, useCallback } from 'react';
import enhancedWeatherAPI from '../services/enhancedWeatherApi';

// Enhanced weather hook with comprehensive data
export const useEnhancedWeather = (initialCity = 'Delhi') => {
  const [weatherData, setWeatherData] = useState({
    current: null,
    forecast: [],
    hourlyForecast: [],
    airQuality: null,
    uvIndex: null,
    alerts: [],
    news: [],
    locationDetails: null,
    sunData: null
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch comprehensive weather data
  const fetchComprehensiveData = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log(`Fetching comprehensive weather data for ${city}...`);
      
      // Get main weather data
      const comprehensiveData = await enhancedWeatherAPI.getComprehensiveWeatherData(city);
      
      // Get additional data in parallel
      const [hourlyForecast, sunData, news] = await Promise.allSettled([
        enhancedWeatherAPI.getHourlyForecast(city),
        enhancedWeatherAPI.getSunData(city),
        enhancedWeatherAPI.getWeatherNews(city, 3)
      ]);

      setWeatherData({
        current: comprehensiveData.weather,
        forecast: comprehensiveData.forecast,
        airQuality: comprehensiveData.airQuality,
        uvIndex: comprehensiveData.uvIndex,
        alerts: comprehensiveData.alerts,
        locationDetails: comprehensiveData.locationDetails,
        hourlyForecast: hourlyForecast.status === 'fulfilled' ? hourlyForecast.value : [],
        sunData: sunData.status === 'fulfilled' ? sunData.value : null,
        news: news.status === 'fulfilled' ? news.value : []
      });
      
      setSelectedCity(city);
      setLastUpdated(new Date());
      
      console.log('Comprehensive weather data loaded successfully');
    } catch (err) {
      console.error('Error fetching comprehensive weather data:', err);
      setError(`Failed to fetch weather data for ${city}: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch specific data type
  const fetchSpecificData = useCallback(async (city, dataType) => {
    try {
      let data = null;
      
      switch (dataType) {
        case 'airQuality':
          data = await enhancedWeatherAPI.getAirQuality(city);
          setWeatherData(prev => ({ ...prev, airQuality: data }));
          break;
          
        case 'uvIndex':
          data = await enhancedWeatherAPI.getUVIndex(city);
          setWeatherData(prev => ({ ...prev, uvIndex: data }));
          break;
          
        case 'hourlyForecast':
          data = await enhancedWeatherAPI.getHourlyForecast(city);
          setWeatherData(prev => ({ ...prev, hourlyForecast: data }));
          break;
          
        case 'sunData':
          data = await enhancedWeatherAPI.getSunData(city);
          setWeatherData(prev => ({ ...prev, sunData: data }));
          break;
          
        case 'news':
          data = await enhancedWeatherAPI.getWeatherNews(city, 5);
          setWeatherData(prev => ({ ...prev, news: data }));
          break;
          
        default:
          console.warn(`Unknown data type: ${dataType}`);
      }
      
      return data;
    } catch (error) {
      console.error(`Error fetching ${dataType}:`, error);
      return null;
    }
  }, []);

  // Change city and fetch new data
  const changeCity = useCallback((city) => {
    if (city && city !== selectedCity) {
      fetchComprehensiveData(city);
    }
  }, [selectedCity, fetchComprehensiveData]);

  // Refresh all data
  const refreshData = useCallback(() => {
    fetchComprehensiveData(selectedCity);
  }, [selectedCity, fetchComprehensiveData]);

  // Get user location and fetch weather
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
          
          // Use reverse geocoding to get city name
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=8b5c6b8f5d4e9a2b7c3d6e1f8a9b2c4d`
          );
          
          if (response.ok) {
            const data = await response.json();
            if (data.length > 0) {
              const cityName = data[0].name;
              await fetchComprehensiveData(cityName);
              return;
            }
          }
          
          // Fallback to coordinates if city name not found
          setError('Could not determine city from your location');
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
        fetchComprehensiveData(selectedCity);
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  }, [selectedCity, fetchComprehensiveData]);

  // Auto-refresh data every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedCity && !loading) {
        console.log('Auto-refreshing weather data...');
        refreshData();
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, [selectedCity, loading, refreshData]);

  // Initial data fetch
  useEffect(() => {
    fetchComprehensiveData(selectedCity);
  }, []); // Only run once on mount

  // Calculate derived data
  const derivedData = {
    isDataFresh: lastUpdated && (Date.now() - lastUpdated.getTime()) < 5 * 60 * 1000, // 5 minutes
    hasAlerts: weatherData.alerts && weatherData.alerts.length > 0,
    airQualityStatus: weatherData.airQuality?.level || 'Unknown',
    uvRisk: weatherData.uvIndex?.level || 'Unknown',
    nextHourWeather: weatherData.hourlyForecast?.[0] || null,
    todaysSummary: {
      high: weatherData.forecast?.[0]?.maxTemp || null,
      low: weatherData.forecast?.[0]?.minTemp || null,
      condition: weatherData.current?.condition || null
    }
  };

  return {
    // Data
    weatherData,
    selectedCity,
    lastUpdated,
    derivedData,
    
    // State
    loading,
    error,
    
    // Actions
    changeCity,
    refreshData,
    fetchWeatherByLocation,
    fetchSpecificData,
    
    // Utilities
    clearError: () => setError(null)
  };
};

// Hook for weather statistics and analytics
export const useWeatherStats = (weatherData) => {
  const [stats, setStats] = useState({
    temperatureTrend: 'stable',
    pressureTrend: 'stable',
    humidityLevel: 'normal',
    windCondition: 'calm',
    visibilityLevel: 'good'
  });

  useEffect(() => {
    if (!weatherData.current || !weatherData.hourlyForecast.length) return;

    const current = weatherData.current;
    const nextHour = weatherData.hourlyForecast[0];
    
    // Calculate trends
    const tempTrend = nextHour && nextHour.temperature > current.temperature ? 'rising' : 
                     nextHour && nextHour.temperature < current.temperature ? 'falling' : 'stable';
    
    const pressureTrend = nextHour && nextHour.pressure > current.pressure ? 'rising' :
                         nextHour && nextHour.pressure < current.pressure ? 'falling' : 'stable';
    
    // Categorize conditions
    const humidityLevel = current.humidity > 70 ? 'high' : current.humidity < 30 ? 'low' : 'normal';
    const windCondition = current.windSpeed > 25 ? 'strong' : current.windSpeed > 10 ? 'moderate' : 'calm';
    const visibilityLevel = current.visibility > 10 ? 'excellent' : 
                           current.visibility > 5 ? 'good' : 
                           current.visibility > 2 ? 'moderate' : 'poor';

    setStats({
      temperatureTrend: tempTrend,
      pressureTrend: pressureTrend,
      humidityLevel: humidityLevel,
      windCondition: windCondition,
      visibilityLevel: visibilityLevel
    });
  }, [weatherData]);

  return stats;
};
