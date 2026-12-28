package com.taxi.search_driver.controllers;

import com.taxi.search_driver.dto.DriverDTO;
import com.taxi.search_driver.dto.NearbySearchResult;
import com.taxi.search_driver.entities.Driver;
import com.taxi.search_driver.entities.Location;
import com.taxi.search_driver.repositories.DriverRepository;
import com.taxi.search_driver.services.DriverService;
import com.taxi.search_driver.services.GeocodingService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/drivers")
public class DriverController {

    private final DriverService driverService;
    private final DriverRepository driverRepository;
    private final GeocodingService geocodingService;

    public DriverController(DriverService driverService,
                            DriverRepository driverRepository,
                            GeocodingService geocodingService) {
        this.driverService = driverService;
        this.driverRepository = driverRepository;
        this.geocodingService = geocodingService;
    }

    @GetMapping("/nearby")
    public List<DriverDTO> getNearbyDrivers(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam double radius) {
        return driverService.findNearbyDrivers(lat, lon, radius);
    }

    @GetMapping("/all-drivers")
    public List<DriverDTO> getAllDrivers() {
        return driverService.getAllDrivers();
    }

    @PutMapping("/update-status")
    public String updateDriverStatus(
            @RequestParam Long id,
            @RequestParam boolean available) {
        driverService.updateDriverAvailability(id, available);
        return "Status for driver ID " + id + " was successfully updated to: " + available;
    }

    @GetMapping("/cities")
    public Set<String> getCities() {
        return GeocodingService.getCities().keySet();
    }

    @PostMapping("/add")
    public ResponseEntity<?> addDriver(
            @RequestParam String phoneNum,
            @RequestParam String name,
            @RequestParam String lastName,
            @RequestParam String city) {
        try {
            Location location = geocodingService.geocode(city);
            Driver newDriver = new Driver(phoneNum, name, lastName, true, location);
            driverRepository.save(newDriver);
            return ResponseEntity.ok(driverService.getAllDrivers());
        } catch (GeocodingService.AddressNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("העיר לא נמצאה במערכת");
        }
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeDriver(@PathVariable Long id) {
        boolean removed = driverRepository.removeById(id);
        if (!removed) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("נהג לא נמצא");
        return ResponseEntity.ok(driverService.getAllDrivers());
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok(driverService.getDailyStats());
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchDriversByAddress(
            @RequestParam String address,
            @RequestParam(defaultValue = "20") double radius) {
        try {
            NearbySearchResult result = driverService.searchDriversNearAddress(address, radius);
            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("יש לבחור עיר");
        } catch (GeocodingService.AddressNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("העיר לא נמצאה במערכת");
        } catch (GeocodingService.GeocodingException e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("שגיאה פנימית. נסה שוב.");
        }
    }
}
