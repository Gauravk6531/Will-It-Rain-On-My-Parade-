# Google Maps API Setup Instructions

## Getting Your Google Maps API Key

### 1. Create a Google Cloud Project
1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable billing (required for Maps API)

### 2. Enable Required APIs
Enable these APIs in the Google Cloud Console:
- **Maps JavaScript API** (for interactive maps)
- **Geocoding API** (for address/coordinate conversion)
- **Places API** (optional, for enhanced location search)

### 3. Create API Key
1. Go to **APIs & Services > Credentials**
2. Click **Create Credentials > API Key**
3. Copy your API key
4. **Restrict your API key** for security:
   - Go to **API Key restrictions**
   - Select **HTTP referrers (web sites)**
   - Add your domain (e.g., `localhost:*` for development)

### 4. Update Your Code
Replace the placeholder in `src/services/googleMapsApi.js`:

```javascript
// Replace this line:
const GOOGLE_MAPS_API_KEY = 'AIzaSyBvOkBwgGlVrb2GLo9HmIxUOgl4XVNdOn2'; // Placeholder

// With your actual API key:
const GOOGLE_MAPS_API_KEY = 'your_actual_google_maps_api_key_here';
```

## Environment Variables (Recommended)

For better security, use environment variables:

1. Create/update your `.env` file:
```
VITE_GOOGLE_MAPS_API_KEY=your_actual_google_maps_api_key_here
VITE_WEATHER_API_KEY=your_openweather_api_key_here
```

2. Update `src/services/googleMapsApi.js`:
```javascript
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'fallback_key';
```

3. Add `.env` to your `.gitignore` file

## API Usage and Pricing

### Free Tier Includes:
- **$200 monthly credit** (covers ~28,000 map loads)
- **Maps JavaScript API**: $7 per 1,000 loads
- **Geocoding API**: $5 per 1,000 requests

### Cost Optimization Tips:
1. **Restrict API key** to your domain
2. **Enable API restrictions** to specific APIs only
3. **Monitor usage** in Google Cloud Console
4. **Implement caching** for repeated geocoding requests

## Features Enabled

Once configured, your weather app will have:

### 🗺️ **Interactive Google Maps**
- Real Google Maps with weather overlays
- Click anywhere to get weather for that location
- Custom weather markers with temperature display
- Dark theme matching your app design

### 📍 **Location Features**
- **Click-to-select**: Click any location on map to get weather
- **Geocoding**: Convert addresses to coordinates
- **Reverse geocoding**: Get city names from coordinates
- **Custom markers**: Weather-specific icons and info windows

### 🎨 **Visual Enhancements**
- **Custom map styling** matching your app's dark theme
- **Weather info windows** with detailed weather data
- **Smooth animations** and loading states
- **Responsive design** for all screen sizes

## Troubleshooting

### Common Issues:

1. **"This page can't load Google Maps correctly"**
   - Check if your API key is correct
   - Verify Maps JavaScript API is enabled
   - Check API key restrictions

2. **Geocoding not working**
   - Enable Geocoding API in Google Cloud Console
   - Check API key permissions

3. **Map not loading on deployment**
   - Update API key restrictions with your production domain
   - Ensure billing is enabled

### Testing Your Setup:
1. Open browser developer tools
2. Check console for any API errors
3. Verify network requests to Google Maps are successful
4. Test clicking on the map to ensure location selection works

## Security Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** for API keys
3. **Restrict API keys** to specific domains
4. **Enable only required APIs**
5. **Monitor API usage** regularly
6. **Set up billing alerts** to avoid unexpected charges

## Support

If you encounter issues:
- Check the [Google Maps JavaScript API documentation](https://developers.google.com/maps/documentation/javascript)
- Review the [Google Cloud Console](https://console.cloud.google.com/) for API status
- Ensure all required APIs are enabled and billing is set up
