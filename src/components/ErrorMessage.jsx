import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onClose, onRetry }) => {
  return (
    <div className="error-message-container">
      <div className="error-message glass-card">
        <div className="error-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        
        <div className="error-content">
          <h3>Weather Data Unavailable</h3>
          <p>{message}</p>
        </div>
        
        <div className="error-actions">
          <button className="retry-btn" onClick={onRetry}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M23 20V14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20.49 9C19.9828 7.58885 19.1209 6.35872 17.9845 5.41138C16.8482 4.46404 15.4745 3.83566 14.0056 3.58552C12.5367 3.33539 11.0255 3.47613 9.63604 4.0012C8.24659 4.52627 7.02125 5.42563 6.08 6.6L1 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.51 15C4.01716 16.4111 4.87906 17.6413 6.01547 18.5886C7.15189 19.536 8.52547 20.1643 9.99438 20.4145C11.4633 20.6646 12.9745 20.5239 14.364 19.9988C15.7534 19.4737 16.9787 18.5744 17.92 17.4L23 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Retry
          </button>
          
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
