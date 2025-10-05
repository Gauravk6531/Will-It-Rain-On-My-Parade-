import React from 'react'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="weather-icon">
            <div className="sun"></div>
            <div className="cloud-small"></div>
          </div>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <div className="nav-item active">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H13V17H7V15Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.14 12.94C19.73 12.94 20.2 12.47 20.2 11.88C20.2 11.29 19.73 10.82 19.14 10.82C18.55 10.82 18.08 11.29 18.08 11.88C18.08 12.47 18.55 12.94 19.14 12.94ZM19.14 16.06C19.73 16.06 20.2 15.59 20.2 15C20.2 14.41 19.73 13.94 19.14 13.94C18.55 13.94 18.08 14.41 18.08 15C18.08 15.59 18.55 16.06 19.14 16.06ZM16.5 12.94C17.09 12.94 17.56 12.47 17.56 11.88C17.56 11.29 17.09 10.82 16.5 10.82C15.91 10.82 15.44 11.29 15.44 11.88C15.44 12.47 15.91 12.94 16.5 12.94ZM12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1L13.5 2.5L16.17 5.17L10.5 10.84L4.84 5.17L7.5 2.5L6 1L0 7V9H3V19C3 20.1 3.9 21 5 21H11V19H5V9H3.83L12 0.83L20.17 9H21Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </nav>
      
      <div className="sidebar-footer">
        <div className="back-arrow">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
