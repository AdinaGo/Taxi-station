import React from 'react';

export default function StatsModal({ fabModal, setFabModal, stats }) {
  if (fabModal !== 'stats' || !stats) return null;

  return (
    <div className="modal-overlay" onClick={() => setFabModal(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbc531', paddingBottom: '10px', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>📊 סיכום יומי</h3>
          <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }} onClick={() => setFabModal(null)}>✕</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="stat-card"><div className="stat-number">{stats.totalDrivers}</div><div className="stat-label">נהגים במערכת</div></div>
          <div className="stat-card"><div className="stat-number" style={{ color: '#4cd137' }}>{stats.available}</div><div className="stat-label">פנויים כעת</div></div>
          <div className="stat-card"><div className="stat-number" style={{ color: '#e84118' }}>{stats.busy}</div><div className="stat-label">עסוקים כעת</div></div>
          <div className="stat-card"><div className="stat-number">{stats.totalTrips}</div><div className="stat-label">נסיעות היום</div></div>
          <div className="stat-card" style={{ gridColumn: '1 / -1' }}>
            <div className="stat-number" style={{ color: '#fbc531' }}>
              ₪{stats.totalIncome !== undefined ? Number(stats.totalIncome).toFixed(0) : '0'}
            </div>
            <div className="stat-label">סה"כ הכנסות היום</div>
          </div>
        </div>
        <button className="btn-card-action" style={{ width: '100%', marginTop: '20px' }} onClick={() => setFabModal(null)}>סגור</button>
      </div>
    </div>
  );
}
