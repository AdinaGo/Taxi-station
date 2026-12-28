import React from 'react';

export default function DriverSearchTab({
  drivers,
  searchDriverId, setSearchDriverId,
  searchField, setSearchField,
  setSelectedDriverTrips,
  setSelectedDriverForTrip,
  setFormDriverId,
  setActiveTab,
}) {
  return (
    <div>
      <div className="form-section">
        <select
          className="form-input"
          value={searchField}
          onChange={(e) => { setSearchField(e.target.value); setSearchDriverId(''); }}
          style={{ cursor: 'pointer', width: '160px' }}
        >
          <option value="id">קוד מזהה</option>
          <option value="name">שם פרטי</option>
          <option value="lastName">שם משפחה</option>
          <option value="phoneNum">טלפון</option>
        </select>
        <input
          className="form-input"
          type="text"
          value={searchDriverId}
          onChange={(e) => setSearchDriverId(e.target.value)}
          placeholder={
            searchField === 'id'       ? 'לדוגמה: 3'          :
            searchField === 'name'     ? 'לדוגמה: יוסי'       :
            searchField === 'lastName' ? 'לדוגמה: כהן'        :
                                        'לדוגמה: 050-0000000'
          }
          style={{ backgroundImage: 'none' }}
        />
      </div>

      <h2>תוצאות חיפוש:</h2>
      <div className="cards-grid">
        {drivers
          .filter(d => {
            if (!searchDriverId) return true;
            const q = searchDriverId.toLowerCase();
            if (searchField === 'id')       return d.id.toString().includes(q);
            if (searchField === 'name')     return d.name?.toLowerCase().includes(q);
            if (searchField === 'lastName') return d.lastName?.toLowerCase().includes(q);
            if (searchField === 'phoneNum') return d.phoneNum?.toLowerCase().includes(q);
            return true;
          })
          .map(driver => (
            <div key={driver.id} className="driver-card">
              <div>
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
              <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
                <button className="btn-card-action" onClick={() => setSelectedDriverTrips(driver)}>
                  ראה נסיעות שלו ({driver.tripsToday ? driver.tripsToday.length : 0})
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
