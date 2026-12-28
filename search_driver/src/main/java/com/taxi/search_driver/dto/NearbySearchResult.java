package com.taxi.search_driver.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * תגובה לחיפוש נהגים לפי עיר.
 * nearbyDrivers    — נהגים פנויים בטווח הרדיוס, ממוינים מהקרוב לרחוק.
 * additionalDrivers — נהגים פנויים מחוץ לרדיוס, ממוינים מהקרוב לרחוק.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NearbySearchResult {
    private List<DriverDTO> nearbyDrivers;
    private List<DriverDTO> additionalDrivers;
}
