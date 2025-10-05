const API_KEY = 'dbc0ef55d95ad018c1e65465fdbf2bdd'; // You'll need to get your own API key from openweathermap.org
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Weather API service class
class WeatherAPI {
  constructor() {
    this.apiKey = API_KEY;
  }

  // Get current weather by city name
  async getCurrentWeather(city) {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(`Weather data not found for ${city}`);
      }
      
      const data = await response.json();
      return this.formatCurrentWeatherData(data);
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw error;
    }
  }

  // Get current weather by coordinates
  async getCurrentWeatherByCoords(lat, lon) {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('Weather data not found for coordinates');
      }
      
      const data = await response.json();
      return this.formatCurrentWeatherData(data);
    } catch (error) {
      console.error('Error fetching weather by coordinates:', error);
      throw error;
    }
  }

  // Get 5-day forecast
  async getForecast(city) {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(`Forecast data not found for ${city}`);
      }
      
      const data = await response.json();
      return this.formatForecastData(data);
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw error;
    }
  }

  // Search cities by name
  async searchCities(query) {
    try {
      const response = await fetch(
        `${GEO_URL}/direct?q=${query}&limit=5&appid=${this.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error('Error searching cities');
      }
      
      const data = await response.json();
      return data.map(city => ({
        name: city.name,
        country: city.country,
        state: city.state,
        lat: city.lat,
        lon: city.lon
      }));
    } catch (error) {
      console.error('Error searching cities:', error);
      throw error;
    }
  }

  // Get weather for multiple cities
  async getMultipleCitiesWeather(cities) {
    try {
      const promises = cities.map(city => this.getCurrentWeather(city));
      const results = await Promise.allSettled(promises);
      
      return results.map((result, index) => {
        if (result.status === 'fulfilled') {
          return result.value;
        } else {
          console.error(`Failed to fetch weather for ${cities[index]}:`, result.reason);
          return null;
        }
      }).filter(Boolean);
    } catch (error) {
      console.error('Error fetching multiple cities weather:', error);
      throw error;
    }
  }

  // Format current weather data
  formatCurrentWeatherData(data) {
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      windDirection: data.wind.deg,
      visibility: data.visibility / 1000, // Convert to km
      uvIndex: data.uvi || 0, // UV index might not be available in current weather
      sunrise: new Date(data.sys.sunrise * 1000),
      sunset: new Date(data.sys.sunset * 1000),
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon
      }
    };
  }

  // Format forecast data
  formatForecastData(data) {
    const dailyForecasts = {};
    
    data.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toDateString();
      
      if (!dailyForecasts[dateKey]) {
        dailyForecasts[dateKey] = {
          date: date,
          temps: [],
          conditions: [],
          humidity: [],
          windSpeed: []
        };
      }
      
      dailyForecasts[dateKey].temps.push(item.main.temp);
      dailyForecasts[dateKey].conditions.push({
        main: item.weather[0].main,
        description: item.weather[0].description,
        icon: item.weather[0].icon
      });
      dailyForecasts[dateKey].humidity.push(item.main.humidity);
      dailyForecasts[dateKey].windSpeed.push(item.wind.speed);
    });

    return Object.values(dailyForecasts).slice(0, 5).map(day => ({
      date: day.date,
      maxTemp: Math.round(Math.max(...day.temps)),
      minTemp: Math.round(Math.min(...day.temps)),
      condition: this.getMostFrequentCondition(day.conditions),
      humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
      windSpeed: Math.round((day.windSpeed.reduce((a, b) => a + b) / day.windSpeed.length) * 3.6)
    }));
  }

  // Get most frequent weather condition for the day
  getMostFrequentCondition(conditions) {
    const conditionCount = {};
    conditions.forEach(condition => {
      const key = condition.main;
      conditionCount[key] = (conditionCount[key] || 0) + 1;
    });
    
    const mostFrequent = Object.keys(conditionCount).reduce((a, b) => 
      conditionCount[a] > conditionCount[b] ? a : b
    );
    
    const conditionData = conditions.find(c => c.main === mostFrequent);
    return {
      main: mostFrequent,
      description: conditionData.description,
      icon: conditionData.icon
    };
  }

  // Get weather icon URL
  getIconUrl(iconCode, size = '2x') {
    return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
  }

  // Get weather for multiple cities
  async getMultipleCitiesWeather(cities) {
    try {
      const citiesWeather = await Promise.allSettled(
        cities.map(city => this.getCurrentWeather(city))
      );

      return citiesWeather
        .filter(result => result.status === 'fulfilled')
        .map(result => result.value)
        .filter(data => data !== null);
    } catch (error) {
      console.error('Error fetching multiple cities weather:', error);
      return [];
    }
  }

  // Map weather condition to local icon type
  mapConditionToIcon(condition) {
    const conditionMap = {
      'Clear': 'sunny',
      'Clouds': 'cloudy',
      'Rain': 'rain',
      'Drizzle': 'drizzle',
      'Thunderstorm': 'thunders',
      'Snow': 'snow',
      'Mist': 'cloudy',
      'Fog': 'cloudy',
      'Haze': 'cloudy'
    };
    
    return conditionMap[condition] || 'cloudy';
  }
}

// Create and export a singleton instance
const weatherAPI = new WeatherAPI();
export default weatherAPI;

// Export the class as well for testing purposes
export { WeatherAPI };
