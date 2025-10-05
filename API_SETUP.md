# Weather API Setup Instructions

## Getting Your OpenWeatherMap API Key

1. **Sign up for a free account** at [OpenWeatherMap](https://openweathermap.org/api)
2. **Navigate to API Keys** in your account dashboard
3. **Copy your API key**
4. **Replace the placeholder** in `src/services/weatherApi.js`:

```javascript
// Replace this line:
const API_KEY = '8b5c6b8f5d4e9a2b7c3d6e1f8a9b2c4d'; // Placeholder key

// With your actual API key:
const API_KEY = 'your_actual_api_key_here';
```

## Important Notes

- The free tier includes:
  - 1,000 API calls per day
  - Current weather data
  - 5-day weather forecast
  - Geocoding API for city search

- API key activation may take up to 2 hours after signup

## Alternative: Environment Variables (Recommended)

For better security, you can use environment variables:

1. Create a `.env` file in your project root:
```
VITE_WEATHER_API_KEY=your_actual_api_key_here
```

2. Update `src/services/weatherApi.js`:
```javascript
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '8b5c6b8f5d4e9a2b7c3d6e1f8a9b2c4d';
```

3. Add `.env` to your `.gitignore` file to keep your API key secure

## Testing the API

Once you've added your API key, the app will automatically:
- Fetch live weather data for Delhi on startup
- Allow searching for any city worldwide
- Display real-time weather information
- Show 5-day forecasts
- Update popular cities with live data

If you see errors, check the browser console for API-related messages.
