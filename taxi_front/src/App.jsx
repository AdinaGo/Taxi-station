import React from 'react';
import './App.css';

import useTaxiData from './hooks/useTaxiData';

import Header from './components/Header';
import MenuBar from './components/MenuBar';
import FabMenu from './components/FabMenu';

import NearbyTab from './components/tabs/NearbyTab';
import AllTripsTab from './components/tabs/AllTripsTab';
import DriverSearchTab from './components/tabs/DriverSearchTab';
import SystemDriversTab from './components/tabs/SystemDriversTab';

import DriverTripsModal from './components/modals/DriverTripsModal';
import TripSuccessModal from './components/modals/TripSuccessModal';
import CompleteTripModal from './components/modals/CompleteTripModal';

function App() {
  const data = useTaxiData();

  return (
    <div className="dashboard-container">

      <Header />

      <MenuBar
        activeTab={data.activeTab}
        setActiveTab={data.setActiveTab}
        totalDrivers={data.totalDrivers}
        fetchAllTrips={data.fetchAllTrips}
        fetchAllDrivers={data.fetchAllDrivers}
      />

      {/* טאב 1: נסיעה חדשה / נהגים באזור */}
      {data.activeTab === 'nearby' && (
        <NearbyTab
          cities={data.cities}
          selectedCity={data.selectedCity}
          setSelectedCity={data.setSelectedCity}
          handleSearchNearby={data.handleSearchNearby}
          searchError={data.searchError}
          searchResult={data.searchResult}
          setSelectedDriverTrips={data.setSelectedDriverTrips}
          setSelectedDriverForTrip={data.setSelectedDriverForTrip}
          setFormDriverId={data.setFormDriverId}
          setActiveTab={data.setActiveTab}
        />
      )}

      {/* טאב 2: כל הנסיעות של היום */}
      {data.activeTab === 'allTrips' && (
        <AllTripsTab
          trips={data.trips}
          selectedDriverForTrip={data.selectedDriverForTrip}
          formDriverId={data.formDriverId} setFormDriverId={data.setFormDriverId}
          formStart={data.formStart} setFormStart={data.setFormStart}
          formEnd={data.formEnd} setFormEnd={data.setFormEnd}
          formPrice={data.formPrice} setFormPrice={data.setFormPrice}
          tripErrorMsg={data.tripErrorMsg}
          handleAddTrip={data.handleAddTrip}
          setSelectedDriverForTrip={data.setSelectedDriverForTrip}
          setCompletingTrip={data.setCompletingTrip}
        />
      )}

      {/* טאב 3: חיפוש לפי נהג */}
      {data.activeTab === 'driverSearch' && (
        <DriverSearchTab
          drivers={data.drivers}
          searchDriverId={data.searchDriverId} setSearchDriverId={data.setSearchDriverId}
          searchField={data.searchField} setSearchField={data.setSearchField}
          setSelectedDriverTrips={data.setSelectedDriverTrips}
          setSelectedDriverForTrip={data.setSelectedDriverForTrip}
          setFormDriverId={data.setFormDriverId}
          setActiveTab={data.setActiveTab}
        />
      )}

      {/* טאב 4: כל הנהגים במערכת */}
      {data.activeTab === 'system-drivers' && (
        <SystemDriversTab
          drivers={data.drivers}
          searchDriverId={data.searchDriverId}
          setSelectedDriverTrips={data.setSelectedDriverTrips}
        />
      )}

      {/* מודאלים */}
      <DriverTripsModal
        selectedDriverTrips={data.selectedDriverTrips}
        setSelectedDriverTrips={data.setSelectedDriverTrips}
      />

      <TripSuccessModal
        tripSuccessData={data.tripSuccessData}
        setTripSuccessData={data.setTripSuccessData}
      />

      <CompleteTripModal
        completingTrip={data.completingTrip}
        setCompletingTrip={data.setCompletingTrip}
        fetchAllTrips={data.fetchAllTrips}
        fetchAllDrivers={data.fetchAllDrivers}
      />

      {/* FAB + המודאלים שלו */}
      <FabMenu
        fabOpen={data.fabOpen} setFabOpen={data.setFabOpen}
        fabModal={data.fabModal} setFabModal={data.setFabModal}
        cities={data.cities}
        newDriverName={data.newDriverName} setNewDriverName={data.setNewDriverName}
        newDriverLastName={data.newDriverLastName} setNewDriverLastName={data.setNewDriverLastName}
        newDriverPhone={data.newDriverPhone} setNewDriverPhone={data.setNewDriverPhone}
        newDriverCity={data.newDriverCity} setNewDriverCity={data.setNewDriverCity}
        newDriverError={data.newDriverError}
        handleAddDriver={data.handleAddDriver}
        removeDriverId={data.removeDriverId} setRemoveDriverId={data.setRemoveDriverId}
        removeError={data.removeError} setRemoveError={data.setRemoveError}
        driverToRemove={data.driverToRemove} setDriverToRemove={data.setDriverToRemove}
        handleRemoveDriver={data.handleRemoveDriver}
        stats={data.stats}
        openStats={data.openStats}
      />

    </div>
  );
}

export default App;
