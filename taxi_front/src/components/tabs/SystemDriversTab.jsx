import React from 'react';

export default function SystemDriversTab({ drivers, searchDriverId, setSelectedDriverTrips }) {
  return (
    <div>
      <h3>רשימת כל הנהגים הרשומים במאגר:</h3>
      <div className="cards-grid">
        {drivers
          .filter(d => searchDriverId === '' || d.id.toString() === searchDriverId)
          .map(driver => (
            <div key={driver.id} className="driver-card" style={{ alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '100%' }}>
                <div className="card-header">
                  <h3>{driver.name} {driver.lastName}</h3>
                  <span className={driver.available ? "badge-green" : "badge-red"}>
                    {driver.available ? 'פנוי' : 'עסוק'}
                  </span>
                </div>
                <p><strong>קוד נהג:</strong> {driver.id}</p>
                <p><strong>טלפון:</strong> {driver.phoneNum}</p>
                <p><strong>מיקום:</strong> {driver.cityName || 'לא ידוע'}</p>
              </div>
              <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
                <button className="btn-card-action" onClick={() => setSelectedDriverTrips(driver)}>
                  צפה בנסיעותיו ({driver.tripsToday ? driver.tripsToday.length : 0})
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
