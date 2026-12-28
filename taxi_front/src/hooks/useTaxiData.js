import { useState, useEffect } from 'react';
import axios from 'axios';

export default function useTaxiData() {
  const [activeTab, setActiveTab] = useState('nearby');
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);

  const [selectedDriverForTrip, setSelectedDriverForTrip] = useState(null);

  const [formDriverId, setFormDriverId] = useState('');
  const [formStart, setFormStart] = useState('');
  const [formEnd, setFormEnd] = useState('');
  const [formPrice, setFormPrice] = useState('');

  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [totalDrivers, setTotalDrivers] = useState(0);

  const [searchResult, setSearchResult] = useState({ nearbyDrivers: [], additionalDrivers: [] });
  const [searchError, setSearchError] = useState('');

  const [tripSuccessData, setTripSuccessData] = useState(null);
  const [tripErrorMsg, setTripErrorMsg] = useState('');
  const [completingTrip, setCompletingTrip] = useState(null);
  const [fabOpen, setFabOpen] = useState(false);
  const [fabModal, setFabModal] = useState(null);

  const [newDriverPhone, setNewDriverPhone] = useState('');
  const [newDriverName, setNewDriverName] = useState('');
  const [newDriverLastName, setNewDriverLastName] = useState('');
  const [newDriverCity, setNewDriverCity] = useState('');
  const [newDriverError, setNewDriverError] = useState('');

  const [removeDriverId, setRemoveDriverId] = useState('');
  const [removeError, setRemoveError] = useState('');
  const [driverToRemove, setDriverToRemove] = useState(null);

  const [stats, setStats] = useState(null);

  const [searchDriverId, setSearchDriverId] = useState('');
  const [searchField, setSearchField] = useState('name');
  const [selectedDriverTrips, setSelectedDriverTrips] = useState(null);

  const fetchAllDrivers = () => {
    axios.get('/api/drivers/all-drivers')
      .then(res => {
        setDrivers(res.data);
        setTotalDrivers(res.data.length);
      })
      .catch(err => console.error("שגיאה במשיכת נהגים:", err));
  };

  const fetchAllTrips = () => {
    axios.get('/api/trips/all-trips')
      .then(res => setTrips(res.data))
      .catch(err => console.error("שגיאה במשיכת נסיעות:", err));
  };

  const fetchCities = () => {
    axios.get('/api/drivers/cities')
      .then(res => setCities(res.data))
      .catch(err => console.error("שגיאה במשיכת ערים:", err));
  };

  const handleSearchNearby = (e) => {
    if (e) e.preventDefault();
    setSearchError('');
    if (!selectedCity) {
      setSearchError('יש לבחור עיר');
      return;
    }
    axios.get(`/api/drivers/search?address=${encodeURIComponent(selectedCity)}&radius=20`)
      .then(res => {
        const data = res.data;
        if (!data || typeof data !== 'object' || !Array.isArray(data.nearbyDrivers)) {
          setSearchError(typeof data === 'string' ? data : 'תגובה לא תקינה מהשרת');
          setSearchResult({ nearbyDrivers: [], additionalDrivers: [] });
          return;
        }
        setSearchResult({
          nearbyDrivers: data.nearbyDrivers || [],
          additionalDrivers: data.additionalDrivers || []
        });
        setActiveTab('nearby');
      })
      .catch(err => {
        const msg = err.response?.data || 'שגיאה בחיפוש נהגים. ודא שהשרת רץ.';
        setSearchError(typeof msg === 'string' ? msg : 'שגיאה בחיפוש נהגים');
        setSearchResult({ nearbyDrivers: [], additionalDrivers: [] });
        console.error("שגיאה בחיפוש נהגים:", err);
      });
  };

  const toggleDriverStatus = (id, currentStatus) => {
    axios.put(`/api/drivers/update-status?id=${id}&available=${!currentStatus}`, null)
      .then(res => {
        console.log("הסטטוס עודכן בהצלחה בג'אווה:", res.data);
        fetchAllDrivers();
        fetchAllTrips();
      })
      .catch(err => {
        console.error("שגיאה בעדכון סטטוס הנהג:", err);
      });
  };

  const handleAddTrip = (e) => {
    e.preventDefault();
    setTripErrorMsg('');

    if (!formDriverId || !formStart || !formEnd || !formPrice) {
      setTripErrorMsg('יש למלא את כל השדות');
      return;
    }

    axios.post(`/api/trips/add?driverId=${formDriverId}&startAddress=${encodeURIComponent(formStart)}&endAddress=${encodeURIComponent(formEnd)}&price=${formPrice}`)
      .then(res => {
        const driver = drivers.find(d => d.id.toString() === formDriverId.toString());
        setTripSuccessData({
          driverName: driver ? `${driver.name} ${driver.lastName}` : `נהג ${formDriverId}`,
          startAddress: formStart,
          endAddress: formEnd,
          price: formPrice,
        });
        setFormStart('');
        setFormEnd('');
        setFormDriverId('');
        setFormPrice('');
        setSelectedDriverForTrip(null);
        fetchAllTrips();
        fetchAllDrivers();
      })
      .catch(err => {
        console.error("שגיאה בהוספת נסיעה:", err);
        setTripErrorMsg('נכשלה הוספת הנסיעה. ודאי שמספר הנהג תקין וקיים במערכת.');
      });
  };

  const handleAddDriver = (e) => {
    e.preventDefault();
    setNewDriverError('');
    if (!newDriverPhone || !newDriverName || !newDriverLastName || !newDriverCity) {
      setNewDriverError('יש למלא את כל השדות');
      return;
    }
    axios.post(`/api/drivers/add?phoneNum=${encodeURIComponent(newDriverPhone)}&name=${encodeURIComponent(newDriverName)}&lastName=${encodeURIComponent(newDriverLastName)}&city=${encodeURIComponent(newDriverCity)}`)
      .then(res => {
        const data = res.data;
        if (Array.isArray(data)) {
          setDrivers(data);
          setTotalDrivers(data.length);
        }
        setNewDriverPhone(''); setNewDriverName(''); setNewDriverLastName(''); setNewDriverCity('');
        setFabModal(null); setFabOpen(false);
      })
      .catch(err => setNewDriverError(err.response?.data || 'שגיאה בהוספת נהג'));
  };

  const handleRemoveDriver = (e) => {
    e.preventDefault();
    setRemoveError('');
    if (!removeDriverId) { setRemoveError('יש להזין מספר נהג'); return; }

    if (!driverToRemove) {
      const found = drivers.find(d => d.id.toString() === removeDriverId.toString());
      if (!found) { setRemoveError('נהג עם מספר זה לא נמצא במערכת'); return; }
      setDriverToRemove(found);
      return;
    }

    axios.delete(`/api/drivers/remove/${removeDriverId}`)
      .then(res => {
        const data = res.data;
        if (Array.isArray(data)) {
          setDrivers(data);
          setTotalDrivers(data.length);
        }
        setRemoveDriverId('');
        setDriverToRemove(null);
        setFabModal(null); setFabOpen(false);
      })
      .catch(err => setRemoveError(err.response?.data || 'שגיאה בהסרת נהג'));
  };

  const openStats = () => {
    axios.get('/api/drivers/stats')
      .then(res => { setStats(res.data); setFabModal('stats'); setFabOpen(false); })
      .catch(err => console.error('שגיאה במשיכת סטטיסטיקות:', err));
  };

  useEffect(() => {
    fetchAllDrivers();
    fetchAllTrips();
    fetchCities();
  }, []);

  return {
    activeTab, setActiveTab,
    drivers, setDrivers,
    trips, setTrips,
    selectedDriverForTrip, setSelectedDriverForTrip,
    formDriverId, setFormDriverId,
    formStart, setFormStart,
    formEnd, setFormEnd,
    formPrice, setFormPrice,
    cities, setCities,
    selectedCity, setSelectedCity,
    totalDrivers, setTotalDrivers,
    searchResult, setSearchResult,
    searchError, setSearchError,
    tripSuccessData, setTripSuccessData,
    tripErrorMsg, setTripErrorMsg,
    completingTrip, setCompletingTrip,
    fabOpen, setFabOpen,
    fabModal, setFabModal,
    newDriverPhone, setNewDriverPhone,
    newDriverName, setNewDriverName,
    newDriverLastName, setNewDriverLastName,
    newDriverCity, setNewDriverCity,
    newDriverError, setNewDriverError,
    removeDriverId, setRemoveDriverId,
    removeError, setRemoveError,
    driverToRemove, setDriverToRemove,
    stats, setStats,
    searchDriverId, setSearchDriverId,
    searchField, setSearchField,
    selectedDriverTrips, setSelectedDriverTrips,
    fetchAllDrivers,
    fetchAllTrips,
    fetchCities,
    handleSearchNearby,
    toggleDriverStatus,
    handleAddTrip,
    handleAddDriver,
    handleRemoveDriver,
    openStats,
  };
}
