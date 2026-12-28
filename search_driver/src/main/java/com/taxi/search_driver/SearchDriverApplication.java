package com.taxi.search_driver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SearchDriverApplication {

    public static void main(String[] args) {
        // System.setProperty("server.port", "0");
        System.setProperty("server.port", "59047");
        SpringApplication.run(SearchDriverApplication.class, args);
    }
}