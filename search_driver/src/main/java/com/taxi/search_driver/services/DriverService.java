package com.taxi.search_driver.services;

import com.taxi.search_driver.dto.DriverDTO;
import com.taxi.search_driver.dto.NearbySearchResult;
import com.taxi.search_driver.entities.Driver;
import com.taxi.search_driver.entities.Location;
import com.taxi.search_driver.repositories.DriverRepository;
import com.taxi.search_driver.repositories.TripRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DriverService {

    private final DriverRepository driverRepository;
    private final TripRepository tripRepository;
    private final GeocodingService geocodingService;

    public DriverService(DriverRepository driverRepository,
                         TripRepository tripRepository,
                         GeocodingService geocodingService) {
        this.driverRepository = driverRepository;
        this.tripRepository = tripRepository;
        this.geocodingService = geocodingService;
    }

    private DriverDTO toDTO(Driver driver) {
        DriverDTO dto = new DriverDTO();
        dto.setId(driver.getId());
        dto.setPhoneNum(driver.getPhoneNum());
        dto.setName(driver.getName());
        dto.setLastName(driver.getLastName());
        dto.setAvailable(driver.isAvailable());
        dto.setLocation(driver.getLocation());
        dto.setTripsToday(driver.getTripsToday());
        dto.setCityName(geocodingService.getCityNameByLocation(driver.getLocation()));
        return dto;
    }

    private List<DriverDTO> toDTOList(List<Driver> drivers) {
        return drivers.stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<DriverDTO> getAllDrivers() {
        return toDTOList(driverRepository.findAll());
    }

    public void updateDriverAvailability(Long driverId, boolean isAvailable) {
        driverRepository.updateAvailability(driverId, isAvailable);
    }

    public void updateDriverLocation(Long driverId, Location location) {
        driverRepository.updateLocation(driverId, location);
    }

    public List<DriverDTO> findNearbyDrivers(double lat, double lng, double radius) {
        return toDTOList(
            driverRepository.findAll().stream()
                .filter(Driver::isAvailable)
                .collect(Collectors.toList())
        );
    }

    public Map<String, Object> getDailyStats() {
        List<Driver> all = driverRepository.findAll();
        long totalDrivers  = all.size();
        long available     = all.stream().filter(Driver::isAvailable).count();
        long busy          = totalDrivers - available;
        long totalTrips    = tripRepository.findAll().size();
        double totalIncome = tripRepository.findAll().stream()
                .mapToDouble(t -> t.getPrice())
                .sum();

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalDrivers",  totalDrivers);
        stats.put("available",     available);
        stats.put("busy",          busy);
        stats.put("totalTrips",    totalTrips);
        stats.put("totalIncome",   totalIncome);
        return stats;
    }

    public NearbySearchResult searchDriversNearAddress(String address, double radiusKm) {
        Location pickup = geocodingService.geocode(address);

        List<Driver> availableWithLocation = driverRepository.findAll().stream()
                .filter(Driver::isAvailable)
                .filter(d -> d.getLocation() != null)
                .filter(d -> d.getLocation().getLat() != 0 || d.getLocation().getLng() != 0)
                .sorted(Comparator.comparingDouble(d ->
                        Location.distanceTo(d.getLocation(), pickup)))
                .collect(Collectors.toList());

        List<DriverDTO> nearby = availableWithLocation.stream()
                .filter(d -> Location.distanceTo(d.getLocation(), pickup) <= radiusKm)
                .map(this::toDTO)
                .collect(Collectors.toList());

        List<DriverDTO> additional = availableWithLocation.stream()
                .filter(d -> Location.distanceTo(d.getLocation(), pickup) > radiusKm)
                .map(this::toDTO)
                .collect(Collectors.toList());

        return new NearbySearchResult(nearby, additional);
    }
}
