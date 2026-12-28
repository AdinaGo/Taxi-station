package com.taxi.search_driver.entities;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
public class Trip {
    private static Long counter = 0L;
    private Long id;
    private String startAddress;
    private String endAddress;
    private double price;
    private boolean completed = false;
    @JsonIgnoreProperties("tripsToday")
    private Driver driver;

    public Trip(String sourceAddress, String destinationAddress, double price) {
        counter++;
        this.id = counter;
        this.startAddress = sourceAddress;
        this.endAddress = destinationAddress;
        this.price = price;
    }
}
