import React from 'react';

export default function NearbyTab({
  cities,
  selectedCity,
  setSelectedCity,
  handleSearchNearby,
  searchError,
  searchResult,
  setSelectedDriverTrips,
  setSelectedDriverForTrip,
  setFormDriverId,
  setActiveTab,
}) {
  return (
    <div>
      <form className="form-section" onSubmit={handleSearchNearby}>
        <label style={{ fontWeight: 'bold' }}>אזור איסוף:</label>
        <select
          className="form-input"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          style={{ cursor: 'pointer' }}
        >
          <option value="">— בחר עיר —</option>
          {[...cities].sort().map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <button type="submit" className="btn-action">חפש נהגים פנויים</button>
      </form>

      {searchError && (
        <div style={{ color: '#e74c3c', background: '#fdecea', padding: '10px 16px', borderRadius: '8px', marginBottom: '16px', fontWeight: 'bold' }}>
          ⚠️ {searchError}
        </div>
      )}

      <h2>✅ נהגים פנויים באזור (עד 20 ק"מ):</h2>
      {searchResult.nearbyDrivers.length === 0 && !searchError && (
        <p style={{ color: '#888' }}>לא נמצאו נהגים פנויים בטווח 20 ק"מ. חפש כתובת או בדוק את הנהגים הנוספים למטה.</p>
      )}
      <div className="cards-grid">
        {searchResult.nearbyDrivers.map(driver => (
          <div key={driver.id} className="driver-card">
            <div>
              <div className="card-header">
                <h3>{driver.name} {driver.lastName}</h3>
                <span className="badge-green">פנוי</span>
              </div>
              <p><strong>קוד נהג:</strong> {driver.id}</p>
              <p><strong>טלפון:</strong> {driver.phoneNum}</p>
              <p><strong>מיקום נוכחי:</strong> {driver.cityName || 'לא ידוע'}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
              <button className="btn-card-action" onClick={() => setSelectedDriverTrips(driver)}>
                צפה בנסיעותיו ({driver.tripsToday ? driver.tripsToday.length : 0})
              </button>
              <button
                className="btn-card-action"
                style={{ background: '#767571', color: 'white' }}
                onClick={() => {
                  setSelectedDriverForTrip(driver);
                  setFormDriverId(driver.id);
                  setActiveTab('allTrips');
                }}
              >
                ➕ נסיעה
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: '30px' }}>🔵 נהגים פנויים נוספים (מעל 20 ק"מ):</h2>
      {searchResult.additionalDrivers.length === 0 && !searchError && (
        <p style={{ color: '#888' }}>אין נהגים פנויים מחוץ לטווח.</p>
      )}
      <div className="cards-grid">
        {searchResult.additionalDrivers.map(driver => (
          <div key={driver.id} className="driver-card" style={{ opacity: 0.8 }}>
            <div>
              <div className="card-header">
                <h3>{driver.name} {driver.lastName}</h3>
                <span className="badge-green">פנוי</span>
              </div>
              <p><strong>קוד נהג:</strong> {driver.id}</p>
              <p><strong>טלפון:</strong> {driver.phoneNum}</p>
              <p><strong>מיקום נוכחי:</strong> {driver.cityName || 'לא ידוע'}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
              <button className="btn-card-action" onClick={() => setSelectedDriverTrips(driver)}>
                צפה בנסיעותיו ({driver.tripsToday ? driver.tripsToday.length : 0})
              </button>
              <button
                className="btn-card-action"
                style={{ background: '#767571', color: 'white' }}
                onClick={() => {
                  setSelectedDriverForTrip(driver);
                  setFormDriverId(driver.id);
                  setActiveTab('allTrips');
                }}
              >
                ➕ נסיעה
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
