import React from 'react';

export default function MenuBar({ activeTab, setActiveTab, totalDrivers, fetchAllTrips, fetchAllDrivers }) {
  return (
    <div className="menu-bar">
      <button
        className={`menu-button ${activeTab === 'nearby' ? 'active' : ''}`}
        onClick={() => setActiveTab('nearby')}>
        ⚡ נסיעה חדשה / נהגים באזור
      </button>
      <button
        className={`menu-button ${activeTab === 'allTrips' ? 'active' : ''}`}
        onClick={() => { fetchAllTrips(); setActiveTab('allTrips'); }}>
        📅 כל הנסיעות של היום
      </button>
      <button
        className={`menu-button ${activeTab === 'driverSearch' ? 'active' : ''}`}
        onClick={() => { fetchAllDrivers(); setActiveTab('driverSearch'); }}>
        🔍 חיפוש נסיעות לפי נהג
      </button>
      <button
        className={`menu-button ${activeTab === 'system-drivers' ? 'active' : ''}`}
        onClick={() => { setActiveTab('system-drivers'); fetchAllDrivers(); }}>
        📋 כל הנהגים במערכת ({totalDrivers})
      </button>
    </div>
  );
}
