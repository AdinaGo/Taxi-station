import React from 'react';

export default function DriverTripsModal({ selectedDriverTrips, setSelectedDriverTrips }) {
  if (!selectedDriverTrips) return null;

  return (
    <div className="modal-overlay" onClick={() => setSelectedDriverTrips(null)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '15px' }}>
          <h3 style={{ margin: 0 }}>הנסיעות של {selectedDriverTrips.name} {selectedDriverTrips.lastName} היום</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setSelectedDriverTrips(null)}>✕</button>
        </div>

        {selectedDriverTrips.tripsToday && selectedDriverTrips.tripsToday.length > 0 ? (
          selectedDriverTrips.tripsToday.map(trip => (
            <div key={trip.id} className="modal-trip-item">
              <p style={{ margin: '3px 0' }}><strong>נסיעה מספר:</strong> #{trip.id}</p>
              <p style={{ margin: '3px 0' }}>📍 <strong>מוצא:</strong> {trip.startAddress}</p>
              <p style={{ margin: '3px 0' }}>🏁 <strong>יעד:</strong> {trip.endAddress}</p>
              <p style={{ margin: '3px 0', color: '#1a1a1a', fontWeight: 'bold' }}>💰 מחיר:{trip.price}</p>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>נהג זה לא ביצע נסיעות היום במערכת.</p>
        )}

        <button className="btn-card-action" style={{ width: '100%', marginTop: '10px' }} onClick={() => setSelectedDriverTrips(null)}>סגור חלון</button>
      </div>
    </div>
  );
}
