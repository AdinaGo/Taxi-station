package com.taxi.search_driver.dto;

import com.taxi.search_driver.entities.Location;
import com.taxi.search_driver.entities.Trip;
import lombok.Data;

import java.util.List;

/**
 * אובייקט תצוגה של נהג — זהה לנהג + שם עיר מחושב.
 * נשלח לפרונטאנד במקום Driver ישירות.
 */
@Data
public class DriverDTO {
    private Long id;
    private String phoneNum;
    private String name;
    private String lastName;
    private boolean available;
    private Location location;
    private String cityName;
    private List<Trip> tripsToday;
}
