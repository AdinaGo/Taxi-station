package com.taxi.search_driver.services;

import com.taxi.search_driver.entities.Driver;
import com.taxi.search_driver.entities.Location;
import com.taxi.search_driver.entities.Trip;
import com.taxi.search_driver.repositories.DriverRepository;
import com.taxi.search_driver.repositories.TripRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TripService {

    private final TripRepository tripRepository;
    private final DriverRepository driverRepository;
    private final GeocodingService geocodingService;

    public TripService(TripRepository tripRepository,
                       DriverRepository driverRepository,
                       GeocodingService geocodingService) {
        this.tripRepository = tripRepository;
        this.driverRepository = driverRepository;
        this.geocodingService = geocodingService;
    }

    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    public Trip createTrip(Long driverId, String startAddress, String endAddress, double price) {

        Driver driver = driverRepository.findById(driverId)
                .orElseThrow(() -> new RuntimeException("Driver not found with ID: " + driverId));

        Trip newTrip = new Trip(startAddress, endAddress, price);

        // נהג שטוח למניעת לולאות בסריאליזציית JSON
        Driver flatDriver = new Driver();
        flatDriver.setId(driver.getId());
        flatDriver.setName(driver.getName());
        flatDriver.setLastName(driver.getLastName());
        flatDriver.setPhoneNum(driver.getPhoneNum());
        flatDriver.setAvailable(driver.isAvailable());
        flatDriver.setLocation(driver.getLocation());

        newTrip.setDriver(flatDriver);

        driver.addTrip(newTrip);
        driver.setAvailable(false);
        tripRepository.save(newTrip);

        // מעדכן מיקום נהג לעיר היעד — נהג נשאר עסוק
        try {
            Location destination = geocodingService.geocode(endAddress);
            driver.setLocation(destination);
        } catch (GeocodingService.AddressNotFoundException ignored) {
            // כתובת יעד לא מוכרת — מיקום הנהג נשאר כפי שהוא
        }

        return newTrip;
    }

    /**
     * סיום נסיעה — נהג חוזר לפנוי, מיקום מתעדכן לעיר היעד.
     */
    public void completeTrip(Long tripId) {
        Trip trip = tripRepository.findAll().stream()
                .filter(t -> t.getId().equals(tripId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Trip not found: " + tripId));

        if (trip.getDriver() == null) return;

        Driver driver = driverRepository.findById(trip.getDriver().getId())
                .orElse(null);

        if (driver == null) return;

        // סימון הנסיעה כהושלמה
        trip.setCompleted(true);

        // נהג חוזר לפנוי
        driver.setAvailable(true);

        // מיקום מתעדכן לעיר היעד
        try {
            Location destination = geocodingService.geocode(trip.getEndAddress());
            driver.setLocation(destination);
        } catch (GeocodingService.AddressNotFoundException ignored) {
            // עיר יעד לא מוכרת — מיקום נשאר כפי שהוא
        }
    }
}
