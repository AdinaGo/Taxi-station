import React from 'react';

export default function TripSuccessModal({ tripSuccessData, setTripSuccessData }) {
  if (!tripSuccessData) return null;

  return (
    <div className="modal-overlay" onClick={() => setTripSuccessData(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>🚖 נסיעה קושרה בהצלחה!</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }} onClick={() => setTripSuccessData(null)}>✕</button>
        </div>

        <div style={{ background: '#f0fff4', border: '2px solid #4cd137', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
          <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#27ae60' }}>✓ הנסיעה נשמרה במערכת</p>
          <p style={{ margin: '4px 0' }}>📍 <strong>מוצא:</strong> {tripSuccessData.startAddress}</p>
          <p style={{ margin: '4px 0' }}>🏁 <strong>יעד:</strong> {tripSuccessData.endAddress}</p>
          <p style={{ margin: '4px 0' }}>💰 <strong>מחיר:</strong> ₪{tripSuccessData.price}</p>
        </div>

        <div style={{ background: '#f9f9f9', border: '1px solid #e1e1e1', borderRadius: '12px', padding: '16px' }}>
          <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', fontSize: '14px' }}>🚖 נהג מבצע:</p>
          <p style={{ margin: '3px 0' }}>{tripSuccessData.driverName}</p>
          <p style={{ margin: '8px 0 0 0', fontSize: '13px' }}>🔴 <strong>סטטוס עודכן ל:</strong> עסוק</p>
          <p style={{ margin: '3px 0', fontSize: '13px' }}>📌 <strong>מיקום עודכן ל:</strong> {tripSuccessData.endAddress}</p>
        </div>

        <button className="btn-action" style={{ width: '100%', marginTop: '20px' }} onClick={() => setTripSuccessData(null)}>
          סגור
        </button>
      </div>
    </div>
  );
}
