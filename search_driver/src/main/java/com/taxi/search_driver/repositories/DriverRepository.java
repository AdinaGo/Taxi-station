package com.taxi.search_driver.repositories;

import com.taxi.search_driver.entities.Driver;
import com.taxi.search_driver.entities.Location;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public class DriverRepository {
    private final List<Driver> driversDatabase = new ArrayList<>();

    public DriverRepository() {
        // פריסה בכל הארץ — צפון, מרכז, ירושלים, דרום
        save(new Driver("050-1111111", "משה",    "כהן",     true,  new Location(32.0853, 34.7818))); // תל אביב
        save(new Driver("052-2222222", "חיים",   "לוי",     true,  new Location(32.7940, 34.9896))); // חיפה
        save(new Driver("054-3333333", "דוד",    "אברהם",   false, new Location(31.7683, 35.2137))); // ירושלים
        save(new Driver("053-4444444", "ישראל",  "ישראלי",  true,  new Location(31.2518, 34.7913))); // באר שבע
        save(new Driver("053-5555555", "אליהו",  "וייס",    true,  new Location(32.9646, 35.4956))); // צפת
        save(new Driver("052-6666666", "דניאל",  "לוי",     false, new Location(32.7922, 35.5312))); // טבריה
        save(new Driver("050-7777777", "מיכל",   "אברהם",   true,  new Location(31.8044, 34.6553))); // אשדוד
        save(new Driver("054-8888888", "יוסי",   "מזרחי",   true,  new Location(29.5577, 34.9519))); // אילת
        save(new Driver("053-9999999", "אלירן",  "פרץ",     false, new Location(32.3215, 34.8532))); // נתניה
        save(new Driver("052-1111112", "רוני",   "אזולאי",  true,  new Location(33.2068, 35.5700))); // קריית שמונה
        save(new Driver("050-2222223", "איתי",   "גבאי",    true,  new Location(31.9730, 34.8071))); // ראשון לציון
        save(new Driver("054-3333334", "נועם",   "חדד",     false, new Location(32.6996, 35.3035))); // נצרת
        save(new Driver("053-5555556", "עומר",   "ביטון",   true,  new Location(31.0686, 35.0323))); // דימונה
        save(new Driver("052-7777778", "יהודה",  "מלכה",    true,  new Location(32.0869, 34.8878))); // פתח תקווה
        save(new Driver("052-7123778", "גד",     "אהרון",   true,  new Location(32.9271, 35.0820))); // עכו
    }

    public List<Driver> findAll() {
        return driversDatabase;
    }

    public Optional<Driver> findById(Long id) {
        return driversDatabase.stream()
                .filter(driver -> driver.getId().equals(id))
                .findFirst();
    }

    public Driver save(Driver driver) {
        if (driver.getId() == null) {
            long nextId = driversDatabase.size() + 1;
            driver.setId(nextId);
        }
        driversDatabase.add(driver);
        return driver;
    }

    public void updateAvailability(Long driverId, boolean isAvailable) {
        findById(driverId).ifPresent(driver -> driver.setAvailable(isAvailable));
    }

    public void updateLocation(Long driverId, Location location) {
        findById(driverId).ifPresent(driver -> driver.setLocation(location));
    }

    public boolean removeById(Long id) {
        return driversDatabase.removeIf(d -> d.getId().equals(id));
    }
}
