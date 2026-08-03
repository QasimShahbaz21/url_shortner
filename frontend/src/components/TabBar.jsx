import React from 'react';

export default function TabBar({ isQRMode, setIsQRMode }) {
  return (
    <div className="tab-bar">
      <button
        className={`tab-button ${!isQRMode ? 'tab-active' : ''}`}
        onClick={() => setIsQRMode(false)}
      >
        Shorten URL
      </button>
      <button
        className={`tab-button ${isQRMode ? 'tab-active' : ''}`}
        onClick={() => setIsQRMode(true)}
      >
        Generate QR
      </button>
    </div>
  );
}
