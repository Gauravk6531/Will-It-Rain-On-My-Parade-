import React, { useState, useRef, useEffect } from 'react'
import './Header.css'
import { useWeatherSearch } from '../hooks/useWeather'

const Header = ({ onCitySelect }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const { searchResults, searchLoading, searchQuery, setSearchQuery, clearResults } = useWeatherSearch();

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
        clearResults();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearResults]);

  const handleSearchFocus = () => {
    setIsSearchOpen(true);
  };

  const handleCitySelect = (city) => {
    onCitySelect(city.name);
    setSearchQuery('');
    setIsSearchOpen(false);
    clearResults();
  };

  return (
    <header className="header">
      <div className="search-container" ref={searchRef}>
        <div className="search-box">
          <div className="search-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search for location"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={handleSearchFocus}
            className="search-input"
          />
          
          {isSearchOpen && (searchResults.length > 0 || searchLoading || searchQuery.length > 1) && (
            <div className="search-dropdown">
              {searchLoading && (
                <div className="search-loading">
                  <div className="search-spinner"></div>
                  <span>Searching...</span>
                </div>
              )}
              
              {!searchLoading && searchResults.length === 0 && searchQuery.length > 1 && (
                <div className="search-no-results">
                  <span>No cities found for "{searchQuery}"</span>
                </div>
              )}
              
              {!searchLoading && searchResults.map((city, index) => (
                <div
                  key={index}
                  className="search-result-item"
                  onClick={() => handleCitySelect(city)}
                >
                  <div className="search-result-info">
                    <span className="search-result-name">{city.name}</span>
                    <span className="search-result-country">
                      {city.state ? `${city.state}, ` : ''}{city.country}
                    </span>
                  </div>
                  <div className="search-result-coords">
                    {city.lat.toFixed(2)}, {city.lon.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="header-actions">
        <div className="notification-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="notification-dot"></div>
        </div>
        
        <div className="user-avatar">
          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="User" />
        </div>
      </div>
    </header>
  )
}

export default Header
