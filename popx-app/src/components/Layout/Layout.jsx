import React, { useState, useEffect } from 'react';
import './Layout.css';

const Layout = ({ children }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  // Format time to HH:MM AM/PM
  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    
    return `${hours}:${formattedMinutes} ${ampm}`;
  };

  return (
    <div className="layout">
      <div className="phone-frame">
        <div className="phone-notch"></div>
        
        {/* Status Bar with Dynamic Time and Static Battery */}
        <div className="status-bar">
          <div className="status-left">
            <span className="status-time">{formatTime(currentTime)}</span>
          </div>
          <div className="status-right">
            {/* Signal Bars */}
            <div className="signal-bars">
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>
            
            {/* WiFi Icon */}
            <svg className="wifi-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 6c-2.6 0-5 1-6.9 2.7L6 9.7c1.5-1.3 3.6-2.1 6-2.1s4.5.8 6 2.1l.9-.9C17 7 14.6 6 12 6zm0 8c-1.2 0-2.3.4-3.2 1.1L10 16.4c.6-.4 1.3-.7 2-.7s1.4.3 2 .7l1.2-1.2c-1-.7-2.1-1.2-3.2-1.2zm0-4c-1.9 0-3.7.6-5.1 1.7l.9.9c1.1-.9 2.6-1.4 4.2-1.4s3.1.5 4.2 1.4l.9-.9c-1.4-1.1-3.2-1.7-5.1-1.7z"/>
            </svg>
            
            {/* Battery Indicator */}
            <div className="battery-indicator">
              <div className="battery-body">
                <div className="battery-level" style={{ width: '100%' }}></div>
              </div>
              <div className="battery-tip"></div>
              <span className="battery-percentage">100%</span>
            </div>
          </div>
        </div>

        <div className="phone-screen">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="home-indicator"></div>
      </div>
    </div>
  );
};

export default Layout;