import React from 'react';
import AddDriverModal from './modals/AddDriverModal';
import RemoveDriverModal from './modals/RemoveDriverModal';
import StatsModal from './modals/StatsModal';

export default function FabMenu({
  fabOpen, setFabOpen,
  fabModal, setFabModal,
  cities,
  newDriverName, setNewDriverName,
  newDriverLastName, setNewDriverLastName,
  newDriverPhone, setNewDriverPhone,
  newDriverCity, setNewDriverCity,
  newDriverError,
  handleAddDriver,
  removeDriverId, setRemoveDriverId,
  removeError, setRemoveError,
  driverToRemove, setDriverToRemove,
  handleRemoveDriver,
  stats,
  openStats,
}) {
  return (
    <>
      {/* כפתור FAB צף */}
      <div style={{ position: 'fixed', bottom: '32px', left: '32px', zIndex: 999, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: '12px' }}>
        {fabOpen && (
          <>
            <button className="fab-option" onClick={() => { setFabModal('addDriver'); setFabOpen(false); }}>👤</button>
            <button className="fab-option" onClick={() => { setFabModal('removeDriver'); setFabOpen(false); }}>🗑️</button>
            <button className="fab-option" onClick={openStats}>📊</button>
          </>
        )}
        <button className={`fab-main ${fabOpen ? 'fab-open' : ''}`} onClick={() => setFabOpen(o => !o)}>
          {fabOpen ? '✕' : '+'}
        </button>
      </div>

      {/* מודאלים של FAB */}
      <AddDriverModal
        fabModal={fabModal} setFabModal={setFabModal}
        cities={cities}
        newDriverName={newDriverName} setNewDriverName={setNewDriverName}
        newDriverLastName={newDriverLastName} setNewDriverLastName={setNewDriverLastName}
        newDriverPhone={newDriverPhone} setNewDriverPhone={setNewDriverPhone}
        newDriverCity={newDriverCity} setNewDriverCity={setNewDriverCity}
        newDriverError={newDriverError}
        handleAddDriver={handleAddDriver}
      />

      <RemoveDriverModal
        fabModal={fabModal} setFabModal={setFabModal}
        removeDriverId={removeDriverId} setRemoveDriverId={setRemoveDriverId}
        removeError={removeError} setRemoveError={setRemoveError}
        driverToRemove={driverToRemove} setDriverToRemove={setDriverToRemove}
        handleRemoveDriver={handleRemoveDriver}
      />

      <StatsModal
        fabModal={fabModal} setFabModal={setFabModal}
        stats={stats}
      />
    </>
  );
}
