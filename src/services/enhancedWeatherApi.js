import weatherAPI from './weatherApi';

// Enhanced Weather API with multiple data sources
class EnhancedWeatherAPI {
  constructor() {
    this.weatherAPI = weatherAPI;
    // API Keys - Replace with your actual keys
    this.airQualityApiKey = 'dbc0ef55d95ad018c1e65465fdbf2bdd'; // OpenWeatherMap API key (same as weather)
    this.newsApiKey = 'your_news_api_key_here'; // NewsAPI key
    this.timezoneApiKey = 'your_timezone_api_key_here'; // TimeZoneDB API key
  }

  // Get comprehensive weather data including all additional info
  async getComprehensiveWeatherData(city) {
    try {
      console.log(`Fetching comprehensive data for ${city}...`);
      
      // Get basic weather data first
      const currentWeather = await this.weatherAPI.getCurrentWeather(city);
      console.log('Current weather fetched:', currentWeather);
      
      // Get forecast data
      const forecast = await this.weatherAPI.getForecast(city);
      console.log('Forecast data fetched:', forecast);

      // Get additional data in parallel (with error handling)
      const [
        airQuality,
        uvIndex,
        weatherAlerts,
        locationDetails
      ] = await Promise.allSettled([
        this.getAirQuality(city).catch(err => {
          console.warn('Air quality fetch failed:', err.message);
          return null;
        }),
        this.getUVIndex(city).catch(err => {
          console.warn('UV index fetch failed:', err.message);
          return null;
        }),
        this.getWeatherAlerts(city).catch(err => {
          console.warn('Weather alerts fetch failed:', err.message);
          return [];
        }),
        this.getLocationDetails(city).catch(err => {
          console.warn('Location details fetch failed:', err.message);
          return null;
        })
      ]);

      const result = {
        weather: currentWeather,
        forecast: forecast || [],
        airQuality: airQuality.status === 'fulfilled' ? airQuality.value : null,
        uvIndex: uvIndex.status === 'fulfilled' ? uvIndex.value : null,
        alerts: weatherAlerts.status === 'fulfilled' ? weatherAlerts.value : [],
        locationDetails: locationDetails.status === 'fulfilled' ? locationDetails.value : null,
        lastUpdated: new Date().toISOString()
      };

      console.log('Comprehensive data result:', result);
      return result;
    } catch (error) {
      console.error('Error fetching comprehensive weather data:', error);
      // Return basic structure even on error
      return {
        weather: null,
        forecast: [],
        airQuality: null,
        uvIndex: null,
        alerts: [],
        locationDetails: null,
        lastUpdated: new Date().toISOString()
      };
    }
  }

  // Get Air Quality Index data
  async getAirQuality(city) {
    try {
      // First get coordinates for the city
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${this.airQualityApiKey}`
      );

      if (!response.ok) {
        throw new Error('Air quality data not available');
      }

      const data = await response.json();
      return this.formatAirQualityData(data);
    } catch (error) {
      console.error('Error fetching air quality:', error);
      return null;
    }
  }

  // Get UV Index data
  async getUVIndex(city) {
    try {
      // Get coordinates first
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${this.airQualityApiKey}`
      );

      if (!response.ok) {
        throw new Error('UV Index data not available');
      }

      const data = await response.json();
      return this.formatUVIndexData(data);
    } catch (error) {
      console.error('Error fetching UV Index:', error);
      return null;
    }
  }

  // Get weather alerts and warnings
  async getWeatherAlerts(city) {
    try {
      // Get coordinates first
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${this.airQualityApiKey}&exclude=minutely`
      );

      if (!response.ok) {
        throw new Error('Weather alerts not available');
      }

      const data = await response.json();
      return this.formatWeatherAlerts(data.alerts || []);
    } catch (error) {
      console.error('Error fetching weather alerts:', error);
      return [];
    }
  }

  // Get detailed location information
  async getLocationDetails(city) {
    try {
      // Using a free IP geolocation service for additional location data
      const response = await fetch(`https://ipapi.co/json/`);
      
      if (!response.ok) {
        throw new Error('Location details not available');
      }

      const data = await response.json();
      return {
        timezone: data.timezone,
        utcOffset: data.utc_offset,
        country: data.country_name,
        region: data.region,
        currency: data.currency,
        languages: data.languages,
        callingCode: data.country_calling_code
      };
    } catch (error) {
      console.error('Error fetching location details:', error);
      return null;
    }
  }

  // Get weather-related news
  async getWeatherNews(city, limit = 5) {
    try {
      if (!this.newsApiKey || this.newsApiKey === 'your_news_api_key_here') {
        return []; // Return empty array if no API key
      }

      const query = `weather ${city} OR climate ${city} OR storm ${city}`;
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&pageSize=${limit}&apiKey=${this.newsApiKey}`
      );

      if (!response.ok) {
        throw new Error('News data not available');
      }

      const data = await response.json();
      return this.formatNewsData(data.articles || []);
    } catch (error) {
      console.error('Error fetching weather news:', error);
      return [];
    }
  }

  // Get hourly forecast (24 hours)
  async getHourlyForecast(city) {
    try {
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${this.airQualityApiKey}&exclude=daily,alerts&units=metric`
      );

      if (!response.ok) {
        throw new Error('Hourly forecast not available');
      }

      const data = await response.json();
      return this.formatHourlyForecast(data.hourly?.slice(0, 24) || []);
    } catch (error) {
      console.error('Error fetching hourly forecast:', error);
      return [];
    }
  }

  // Format air quality data
  formatAirQualityData(data) {
    const aqi = data.list[0];
    const components = aqi.components;
    
    const aqiLevels = {
      1: { level: 'Good', color: '#00E400', description: 'Air quality is satisfactory' },
      2: { level: 'Fair', color: '#FFFF00', description: 'Air quality is acceptable' },
      3: { level: 'Moderate', color: '#FF7E00', description: 'Unhealthy for sensitive groups' },
      4: { level: 'Poor', color: '#FF0000', description: 'Unhealthy air quality' },
      5: { level: 'Very Poor', color: '#8F3F97', description: 'Very unhealthy air quality' }
    };

    const aqiInfo = aqiLevels[aqi.main.aqi] || aqiLevels[1];

    return {
      aqi: aqi.main.aqi,
      level: aqiInfo.level,
      color: aqiInfo.color,
      description: aqiInfo.description,
      components: {
        co: Math.round(components.co),
        no: Math.round(components.no || 0),
        no2: Math.round(components.no2),
        o3: Math.round(components.o3),
        so2: Math.round(components.so2),
        pm2_5: Math.round(components.pm2_5),
        pm10: Math.round(components.pm10),
        nh3: Math.round(components.nh3 || 0)
      },
      timestamp: new Date(aqi.dt * 1000)
    };
  }

  // Format UV Index data
  formatUVIndexData(data) {
    const uvLevels = {
      low: { min: 0, max: 2, color: '#00E400', description: 'Low - No protection needed' },
      moderate: { min: 3, max: 5, color: '#FFFF00', description: 'Moderate - Some protection required' },
      high: { min: 6, max: 7, color: '#FF7E00', description: 'High - Protection essential' },
      veryHigh: { min: 8, max: 10, color: '#FF0000', description: 'Very High - Extra protection needed' },
      extreme: { min: 11, max: 20, color: '#8F3F97', description: 'Extreme - Avoid sun exposure' }
    };

    let level = 'low';
    const uvValue = Math.round(data.value);

    Object.keys(uvLevels).forEach(key => {
      const range = uvLevels[key];
      if (uvValue >= range.min && uvValue <= range.max) {
        level = key;
      }
    });

    const uvInfo = uvLevels[level];

    return {
      value: uvValue,
      level: level,
      color: uvInfo.color,
      description: uvInfo.description,
      timestamp: new Date(data.date_iso)
    };
  }

  // Format weather alerts
  formatWeatherAlerts(alerts) {
    return alerts.map(alert => ({
      title: alert.event,
      description: alert.description,
      severity: alert.severity || 'moderate',
      start: new Date(alert.start * 1000),
      end: new Date(alert.end * 1000),
      source: alert.sender_name,
      tags: alert.tags || []
    }));
  }

  // Format news data
  formatNewsData(articles) {
    return articles.map(article => ({
      title: article.title,
      description: article.description,
      url: article.url,
      source: article.source.name,
      publishedAt: new Date(article.publishedAt),
      image: article.urlToImage,
      author: article.author
    }));
  }

  // Format hourly forecast
  formatHourlyForecast(hourlyData) {
    return hourlyData.map(hour => ({
      time: new Date(hour.dt * 1000),
      temperature: Math.round(hour.temp),
      feelsLike: Math.round(hour.feels_like),
      humidity: hour.humidity,
      pressure: hour.pressure,
      windSpeed: Math.round(hour.wind_speed * 3.6), // Convert m/s to km/h
      windDirection: hour.wind_deg,
      condition: hour.weather[0].main,
      description: hour.weather[0].description,
      icon: hour.weather[0].icon,
      pop: Math.round((hour.pop || 0) * 100), // Probability of precipitation
      visibility: hour.visibility ? hour.visibility / 1000 : null,
      uvIndex: hour.uvi || 0
    }));
  }

  // Get sunrise/sunset times with enhanced data
  async getSunData(city) {
    try {
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;

      // Using a free sunrise-sunset API for more detailed sun data
      const response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&formatted=0`
      );

      if (!response.ok) {
        throw new Error('Sun data not available');
      }

      const data = await response.json();
      
      return {
        sunrise: new Date(data.results.sunrise),
        sunset: new Date(data.results.sunset),
        solarNoon: new Date(data.results.solar_noon),
        dayLength: data.results.day_length,
        civilTwilightBegin: new Date(data.results.civil_twilight_begin),
        civilTwilightEnd: new Date(data.results.civil_twilight_end),
        nauticalTwilightBegin: new Date(data.results.nautical_twilight_begin),
        nauticalTwilightEnd: new Date(data.results.nautical_twilight_end),
        astronomicalTwilightBegin: new Date(data.results.astronomical_twilight_begin),
        astronomicalTwilightEnd: new Date(data.results.astronomical_twilight_end)
      };
    } catch (error) {
      console.error('Error fetching sun data:', error);
      return null;
    }
  }

  // Get weather history (if available)
  async getWeatherHistory(city, days = 5) {
    try {
      const weatherData = await this.weatherAPI.getCurrentWeather(city);
      const { lat, lon } = weatherData.coordinates;
      
      const endDate = Math.floor(Date.now() / 1000);
      const startDate = endDate - (days * 24 * 60 * 60);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall/timemachine?lat=${lat}&lon=${lon}&dt=${startDate}&appid=${this.airQualityApiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error('Weather history not available');
      }

      const data = await response.json();
      return this.formatHistoricalData(data);
    } catch (error) {
      console.error('Error fetching weather history:', error);
      return null;
    }
  }

  // Format historical weather data
  formatHistoricalData(data) {
    return {
      date: new Date(data.current.dt * 1000),
      temperature: Math.round(data.current.temp),
      humidity: data.current.humidity,
      pressure: data.current.pressure,
      windSpeed: Math.round(data.current.wind_speed * 3.6),
      condition: data.current.weather[0].main,
      description: data.current.weather[0].description
    };
  }
}

// Create and export singleton instance
const enhancedWeatherAPI = new EnhancedWeatherAPI();
export default enhancedWeatherAPI;

// Export class for testing
export { EnhancedWeatherAPI };
