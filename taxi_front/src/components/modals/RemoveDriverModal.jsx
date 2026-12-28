import React from 'react';

export default function RemoveDriverModal({
  fabModal, setFabModal,
  removeDriverId, setRemoveDriverId,
  removeError, setRemoveError,
  driverToRemove, setDriverToRemove,
  handleRemoveDriver,
}) {
  if (fabModal !== 'removeDriver') return null;

  const handleClose = () => {
    setFabModal(null);
    setDriverToRemove(null);
    setRemoveDriverId('');
    setRemoveError('');
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>🗑️ הסרת נהג מהמערכת</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }} onClick={handleClose}>✕</button>
        </div>
        <form onSubmit={handleRemoveDriver} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

          {!driverToRemove && (
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>קוד נהג (ID)</label>
              <input className="modal-input" type="number" value={removeDriverId} onChange={e => { setRemoveDriverId(e.target.value); setRemoveError(''); }} placeholder="לדוגמה: 3" />
            </div>
          )}

          {driverToRemove && (
            <div style={{ background: '#fff3f3', border: '2px solid #e84118', borderRadius: '12px', padding: '16px' }}>
              <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', color: '#e84118' }}>⚠️ האם למחוק את הנהג הבא?</p>
              <p style={{ margin: '4px 0' }}><strong>שם:</strong> {driverToRemove.name} {driverToRemove.lastName}</p>
              <p style={{ margin: '4px 0' }}><strong>טלפון:</strong> {driverToRemove.phoneNum}</p>
              <p style={{ margin: '4px 0' }}><strong>מיקום:</strong> {driverToRemove.cityName || 'לא ידוע'}</p>
              <p style={{ margin: '4px 0' }}><strong>סטטוס:</strong> {driverToRemove.available ? 'פנוי' : 'עסוק'}</p>
              <p style={{ margin: '4px 0' }}><strong>נסיעות היום:</strong> {driverToRemove.tripsToday?.length || 0}</p>
            </div>
          )}

          {removeError && <p style={{ color: '#e74c3c', margin: 0, fontWeight: 'bold' }}>⚠️ {removeError}</p>}

          <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
            {driverToRemove && (
              <button type="button" className="btn-action" style={{ flex: 1 }}
                onClick={() => { setDriverToRemove(null); setRemoveDriverId(''); setRemoveError(''); }}>
                ← חזור
              </button>
            )}
            <button type="submit" className="btn-action" style={{ flex: 1, background: '#e84118', color: '#fff' }}>
              {driverToRemove ? '✓ אשר מחיקה' : 'חפש נהג'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
