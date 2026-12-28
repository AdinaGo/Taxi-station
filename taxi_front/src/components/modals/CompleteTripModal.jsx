import React from 'react';
import axios from 'axios';

export default function CompleteTripModal({ completingTrip, setCompletingTrip, fetchAllTrips, fetchAllDrivers }) {
  if (!completingTrip) return null;

  return (
    <div className="modal-overlay" onClick={() => setCompletingTrip(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>✓ אישור סיום נסיעה</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }} onClick={() => setCompletingTrip(null)}>✕</button>
        </div>

        <div className="modal-trip-item">
          <p style={{ margin: '4px 0' }}>📍 <strong>מוצא:</strong> {completingTrip.startAddress}</p>
          <p style={{ margin: '4px 0' }}>🏁 <strong>יעד:</strong> {completingTrip.endAddress}</p>
          <p style={{ margin: '4px 0' }}>💰 <strong>מחיר:</strong> ₪{completingTrip.price}</p>
        </div>

        {completingTrip.driver && (
          <div style={{ marginTop: '12px', padding: '14px', background: '#f9f9f9', borderRadius: '10px', border: '1px solid #e1e1e1' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', fontSize: '14px' }}>🚖 נהג מבצע:</p>
            <p style={{ margin: '3px 0' }}>{completingTrip.driver.name} {completingTrip.driver.lastName}</p>
            <p style={{ margin: '3px 0', fontSize: '13px', color: '#555' }}>נייד: {completingTrip.driver.phoneNum}</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '13px' }}>
              📌 <strong>מיקום יתעדכן ל:</strong> {completingTrip.endAddress}
            </p>
            <p style={{ margin: '3px 0', fontSize: '13px' }}>
              🟢 <strong>סטטוס יתעדכן ל:</strong> פנוי
            </p>
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button className="btn-action" style={{ flex: 1, background: '#f0f0f0', color: '#1a1a1a' }}
            onClick={() => setCompletingTrip(null)}>
            ביטול
          </button>
          <button className="btn-action" style={{ flex: 1 }}
            onClick={() => {
              axios.put(`/api/trips/${completingTrip.id}/complete`)
                .then(() => {
                  setCompletingTrip(null);
                  fetchAllTrips();
                  fetchAllDrivers();
                })
                .catch(err => console.error('שגיאה בסיום נסיעה:', err));
            }}>
            ✓ אשר סיום נסיעה
          </button>
        </div>
      </div>
    </div>
  );
}
