package com.taxi.search_driver.entities;

import lombok.Data;

@Data
public class Client{
    static int counter=0;
    private int id;
    String phoneNum;
    String name, lastName;
    Location location;

    public Client(String phoneNum,String name,String lastName,Location location){
        counter++;
        this.id=counter;
        this.phoneNum=phoneNum;
        this.name=name;
        this.lastName=lastName;
        this.location=location;
    }

}