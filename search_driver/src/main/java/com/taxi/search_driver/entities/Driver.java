package com.taxi.search_driver.entities;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@Data
public class Driver {
    static Long counter=0L;
    private Long id;
    String phoneNum;
    String name, lastName;
    boolean available;
    Location location;
    @JsonIgnoreProperties("driver")
    private List<Trip> tripsToday = new ArrayList<>();

    public Driver(String phoneNum,String name,String lastName,boolean available,Location location){
        counter++;
        this.id=counter;
        this.phoneNum=phoneNum;
        this.name=name;
        this.lastName=lastName;
        this.available=available;
        this.location=location;
    }

    public void addTrip(Trip trip) {
        this.tripsToday.add(trip);  
    }
}
