import React from 'react';

export default function AddDriverModal({
  fabModal, setFabModal,
  cities,
  newDriverName, setNewDriverName,
  newDriverLastName, setNewDriverLastName,
  newDriverPhone, setNewDriverPhone,
  newDriverCity, setNewDriverCity,
  newDriverError,
  handleAddDriver,
}) {
  if (fabModal !== 'addDriver') return null;

  return (
    <div className="modal-overlay" onClick={() => setFabModal(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>👤 הוספת נהג חדש</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }} onClick={() => setFabModal(null)}>✕</button>
        </div>
        <form onSubmit={handleAddDriver} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>שם פרטי</label>
            <input className="modal-input" value={newDriverName} onChange={e => setNewDriverName(e.target.value)} placeholder="ישראל" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>שם משפחה</label>
            <input className="modal-input" value={newDriverLastName} onChange={e => setNewDriverLastName(e.target.value)} placeholder="ישראלי" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>טלפון</label>
            <input className="modal-input" value={newDriverPhone} onChange={e => setNewDriverPhone(e.target.value)} placeholder="050-0000000" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>עיר מגורים</label>
            <select className="modal-input" value={newDriverCity} onChange={e => setNewDriverCity(e.target.value)} style={{ cursor: 'pointer' }}>
              <option value="">— בחר עיר —</option>
              {[...cities].sort().map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {newDriverError && <p style={{ color: '#e74c3c', margin: 0, fontWeight: 'bold' }}>⚠️ {newDriverError}</p>}
          <button type="submit" className="btn-action" style={{ marginTop: '6px' }}>הוסף נהג</button>
        </form>
      </div>
    </div>
  );
}
