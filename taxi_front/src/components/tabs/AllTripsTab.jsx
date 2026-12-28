import React from 'react';

export default function AllTripsTab({
  trips,
  selectedDriverForTrip,
  formDriverId, setFormDriverId,
  formStart, setFormStart,
  formEnd, setFormEnd,
  formPrice, setFormPrice,
  tripErrorMsg,
  handleAddTrip,
  setSelectedDriverForTrip,
  setCompletingTrip,
}) {
  return (
    <div>
      <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', background: '#f8f9fa', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', direction: 'rtl' }}>
        <h3 style={{ marginTop: 0, color: '#2c3e50', marginBottom: '15px' }}>
          {selectedDriverForTrip
            ? `🚖 הוספת נסיעה חדשה עבור: ${selectedDriverForTrip.name} ${selectedDriverForTrip.lastName}`
            : "🚖 הוספת נסיעה חדשה במערכת"}
        </h3>
        <form onSubmit={handleAddTrip} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>🆔 מספר נהג משויך:</label>
            <input
              type="number"
              value={formDriverId}
              onChange={(e) => setFormDriverId(e.target.value)}
              placeholder="למשל: 1"
              disabled={selectedDriverForTrip !== null}
              style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc', background: selectedDriverForTrip ? '#e9ecef' : 'white' }}
            />
            {selectedDriverForTrip && (
              <button
                type="button"
                style={{ fontSize: '12px', color: '#e74c3c', background: 'none', border: 'none', cursor: 'pointer', padding: '5px 0' }}
                onClick={() => {
                  setSelectedDriverForTrip(null);
                  setFormDriverId('');
                }}
              >
                ❌ שחרר נעילת נהג
              </button>
            )}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>📍 כתובת מוצא:</label>
            <input type="text" value={formStart} onChange={(e) => setFormStart(e.target.value)} placeholder="למשל: אלנבי 42, תל אביב" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>🏁 כתובת יעד:</label>
            <input type="text" value={formEnd} onChange={(e) => setFormEnd(e.target.value)} placeholder="למשל: הרצל 10, ראשון לציון" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>💰 מחיר נסיעה:</label>
            <input type="number" value={formPrice} onChange={(e) => setFormPrice(e.target.value)} placeholder="למשל: 85" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
          </div>
          {tripErrorMsg && (
            <div style={{ color: '#e74c3c', background: '#fdecea', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold' }}>
              ⚠️ {tripErrorMsg}
            </div>
          )}
          <button type="submit" style={{ background: '#f1c40f', color: '#2c3e50', fontWeight: 'bold', padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '10px' }}>
            ➕ שמור נסיעה במערכת
          </button>
        </form>
      </div>

      <h2>יומן נסיעות תחנה יומי</h2>
      <div className="cards-grid">
        {trips.map(trip => (
          <div key={trip.id} className="driver-card trip-card"
            style={{ borderRight: `6px solid ${trip.completed ? '#4cd137' : '#fbc531'}` }}>
            <div>
              <div className="card-header">
                <h3>נסיעה #{trip.id}</h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className="badge-yellow">₪{trip.price}</span>
                  {trip.completed && <span className="badge-green">✓ הושלמה</span>}
                </div>
              </div>
              <p>📍 <strong>מוצא:</strong> {trip.startAddress || "לא הוגדר מוצא"}</p>
              <p>🏁 <strong>יעד:</strong> {trip.endAddress || "לא הוגדר יעד"}</p>

              {trip.driver && (
                <div className="trip-executor-box">
                  <h4 style={{ margin: '0 0 5px 0', fontSize: '14px' }}>🚖 נהג מבצע:</h4>
                  <p style={{ margin: '3px 0' }}>{trip.driver.name} {trip.driver.lastName}</p>
                  <p style={{ margin: '3px 0', fontSize: '13px', color: '#555' }}>נייד: {trip.driver.phoneNum}</p>
                </div>
              )}
            </div>

            {trip.driver && !trip.completed && (
              <button
                className="btn-complete-trip"
                onClick={() => setCompletingTrip(trip)}
              >
                ✓ סיים נסיעה
              </button>
            )}

            {trip.completed && (
              <div style={{ marginTop: '15px', textAlign: 'center', color: '#27ae60', fontWeight: 'bold', fontSize: '14px' }}>
                ✓ נסיעה הושלמה
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
