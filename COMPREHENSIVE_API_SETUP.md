# Comprehensive API Setup Guide

Your Weather FX app now integrates multiple APIs for comprehensive weather and environmental data. Here's how to set them all up:

## 🌤️ Required APIs

### 1. OpenWeatherMap API (Primary Weather Data)
**What it provides:** Current weather, forecasts, air quality, UV index, weather alerts

**Setup:**
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key from the dashboard
3. Replace in `src/services/weatherApi.js` and `src/services/enhancedWeatherApi.js`:
```javascript
const API_KEY = 'your_openweather_api_key_here';
```

**APIs to enable:**
- Current Weather Data
- 5 Day / 3 Hour Forecast
- Air Pollution API
- UV Index API
- One Call API 3.0 (for alerts and enhanced data)

### 2. Google Maps API (Interactive Maps)
**What it provides:** Interactive maps, geocoding, location services

**Setup:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project and enable billing
3. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API (optional)
4. Create API key and restrict it to your domain
5. Replace in `src/services/googleMapsApi.js`:
```javascript
const GOOGLE_MAPS_API_KEY = 'your_google_maps_api_key_here';
```

### 3. NewsAPI (Weather News) - Optional
**What it provides:** Weather-related news articles

**Setup:**
1. Sign up at [NewsAPI](https://newsapi.org/)
2. Get your API key
3. Replace in `src/services/enhancedWeatherApi.js`:
```javascript
this.newsApiKey = 'your_news_api_key_here';
```

## 🔐 Environment Variables Setup (Recommended)

Create a `.env` file in your project root:

```env
# Weather APIs
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
VITE_NEWS_API_KEY=your_news_api_key_here

# Optional: Custom API endpoints
VITE_WEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
VITE_MAPS_API_BASE_URL=https://maps.googleapis.com/maps/api
```

Then update your service files:

**weatherApi.js:**
```javascript
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'fallback_key';
```

**googleMapsApi.js:**
```javascript
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'fallback_key';
```

**enhancedWeatherApi.js:**
```javascript
this.newsApiKey = import.meta.env.VITE_NEWS_API_KEY || 'fallback_key';
```

## 📊 Data Sources Overview

### Current Weather Data
- **Temperature, humidity, pressure, wind**
- **Weather conditions and descriptions**
- **Sunrise/sunset times**
- **Visibility and cloud coverage**

### Air Quality Index
- **AQI levels (1-5 scale)**
- **Pollutant concentrations (PM2.5, PM10, O3, NO2, SO2, CO)**
- **Health recommendations**
- **Color-coded severity levels**

### UV Index
- **UV intensity levels (0-11+ scale)**
- **Risk categories (Low, Moderate, High, Very High, Extreme)**
- **Protection recommendations**
- **Sun exposure guidelines**

### Weather Forecasts
- **5-day daily forecasts**
- **24-hour hourly forecasts**
- **Temperature trends**
- **Precipitation probability**

### Weather Alerts
- **Severe weather warnings**
- **Storm alerts**
- **Temperature extremes**
- **Wind advisories**

### Location Services
- **Geocoding (address to coordinates)**
- **Reverse geocoding (coordinates to address)**
- **Interactive map markers**
- **Click-to-select locations**

### Additional Data
- **Detailed sun/moon times**
- **Weather-related news**
- **Historical weather trends**
- **Climate data**

## 💰 API Costs & Limits

### OpenWeatherMap (Free Tier)
- **1,000 API calls/day**
- **60 calls/minute**
- **Current weather, 5-day forecast, air quality, UV index**
- **Paid plans:** $0.0015 per call after free tier

### Google Maps (Free Tier)
- **$200 monthly credit** (~28,000 map loads)
- **Maps JavaScript API:** $7 per 1,000 loads
- **Geocoding API:** $5 per 1,000 requests
- **Monitor usage in Google Cloud Console**

### NewsAPI (Free Tier)
- **1,000 requests/month**
- **100 requests/day**
- **Developer tier only (not for production)**
- **Paid plans:** Starting at $449/month

## 🚀 Features Enabled

### 📍 **Location-Based Weather**
- Click anywhere on the map to get weather
- Automatic location detection
- City search with autocomplete
- Geocoding for address conversion

### 🌡️ **Comprehensive Weather Data**
- Real-time temperature and conditions
- Detailed weather statistics
- 5-day and hourly forecasts
- Weather trend analysis

### 🏭 **Air Quality Monitoring**
- Real-time AQI levels
- Pollutant breakdown
- Health impact assessment
- Color-coded severity indicators

### ☀️ **UV Protection Info**
- Current UV index levels
- Risk category assessment
- Protection recommendations
- Sun exposure guidelines

### ⚠️ **Weather Alerts**
- Severe weather warnings
- Storm notifications
- Safety recommendations
- Real-time alert updates

### 🗺️ **Interactive Mapping**
- Google Maps integration
- Weather overlay markers
- Click-to-select functionality
- Custom map styling

### 📰 **Weather News**
- Related weather articles
- Local weather stories
- Climate news updates
- Source attribution

## 🔧 Testing Your Setup

### 1. Check API Keys
Run the app and check browser console for any API errors:
```javascript
// Test in browser console
fetch('https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY')
  .then(response => response.json())
  .then(data => console.log(data));
```

### 2. Verify Data Loading
- Check if current weather displays
- Test city search functionality
- Verify map interaction works
- Confirm air quality data loads
- Check UV index information

### 3. Test Error Handling
- Try invalid city names
- Disable network to test offline behavior
- Check loading states and error messages

## 🛡️ Security Best Practices

### API Key Security
1. **Never commit API keys** to version control
2. **Use environment variables** for all keys
3. **Restrict API keys** to specific domains
4. **Monitor API usage** regularly
5. **Rotate keys** periodically

### Domain Restrictions
- **Google Maps:** Add your domains to API key restrictions
- **OpenWeatherMap:** Consider IP restrictions for production
- **NewsAPI:** Monitor usage to avoid quota exceeded

### Rate Limiting
- **Implement caching** for repeated requests
- **Debounce search inputs** to reduce API calls
- **Cache weather data** for short periods
- **Handle rate limit errors** gracefully

## 📱 Production Deployment

### Environment Setup
1. Set up environment variables on your hosting platform
2. Configure domain restrictions for all APIs
3. Set up monitoring and alerting for API usage
4. Implement proper error logging

### Performance Optimization
1. **Enable caching** for API responses
2. **Compress API responses** where possible
3. **Implement service workers** for offline functionality
4. **Optimize map loading** with lazy loading

## 🆘 Troubleshooting

### Common Issues
1. **"API key not valid"** - Check key format and restrictions
2. **"Quota exceeded"** - Monitor usage and upgrade plan if needed
3. **"CORS errors"** - Ensure proper domain restrictions
4. **"Map not loading"** - Check Google Maps API key and billing

### Debug Steps
1. Check browser console for errors
2. Verify API keys in network tab
3. Test APIs individually with curl/Postman
4. Check API documentation for changes

## 📞 Support Resources

- **OpenWeatherMap:** [Documentation](https://openweathermap.org/api) | [Support](https://openweathermap.org/support)
- **Google Maps:** [Documentation](https://developers.google.com/maps) | [Support](https://developers.google.com/maps/support)
- **NewsAPI:** [Documentation](https://newsapi.org/docs) | [Support](https://newsapi.org/support)

---

Once all APIs are configured, your Weather FX app will provide comprehensive weather information with professional-grade features including air quality monitoring, UV protection guidance, interactive mapping, and real-time weather alerts!
