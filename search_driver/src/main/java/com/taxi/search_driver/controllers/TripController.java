package com.taxi.search_driver.controllers;

import com.taxi.search_driver.entities.Trip;
import com.taxi.search_driver.services.TripService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    // http://localhost:59047/api/trips/all-trips
    @GetMapping("/all-trips")
    public List<Trip> getAllTrips() {
        return tripService.getAllTrips();
    }

    // http://localhost:59047/api/trips/add?...
    @PostMapping("/add")
    public Trip createTrip(
            @RequestParam Long driverId,
            @RequestParam String startAddress,
            @RequestParam String endAddress,
            @RequestParam double price) {
        return tripService.createTrip(driverId, startAddress, endAddress, price);
    }

    // http://localhost:59047/api/trips/{id}/complete
    @PutMapping("/{id}/complete")
    public ResponseEntity<?> completeTrip(@PathVariable Long id) {
        try {
            tripService.completeTrip(id);
            return ResponseEntity.ok("הנסיעה הסתיימה בהצלחה");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
