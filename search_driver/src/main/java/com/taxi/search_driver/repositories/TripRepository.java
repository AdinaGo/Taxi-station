package com.taxi.search_driver.repositories;

import com.taxi.search_driver.entities.Trip;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class TripRepository {
    // 1. העברנו לפה את מאגר הנסיעות בזיכרון השרת
    private final List<Trip> allTripsDatabase = new ArrayList<>();
    
    // קאונטר פנימי שייצור מזהה (ID) אוטומטי לכל נסיעה שנשמרת
    private long nextTripId = 1;

    // החזרת כל הנסיעות של היום
    public List<Trip> findAll() {
        return allTripsDatabase;
    }

    // שמירת נסיעה חדשה במאגר
    public Trip save(Trip trip) {
        if (trip.getId() == null) {
            trip.setId(nextTripId++);
        }
        allTripsDatabase.add(trip);
        return trip;
    }
}