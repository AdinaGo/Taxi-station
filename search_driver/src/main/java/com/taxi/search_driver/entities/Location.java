package com.taxi.search_driver.entities;

import lombok.Data;

@Data
public class Location {
    double lat; // קו רוחב
    double lng; // קו אורך
    String address;

    public Location(double lat, double lng) {
        this.lat = lat;
        this.lng = lng;
    }

    /**
     * מחשב מרחק בקילומטרים בין שתי נקודות על כדור הארץ — נוסחת Haversine.
     * מחזיר Double.MAX_VALUE אם אחת הנקודות היא null.
     */
    public static double distanceTo(Location a, Location b) {
        if (a == null || b == null) {
            return Double.MAX_VALUE;
        }

        final double EARTH_RADIUS_KM = 6371.0;

        double latDiff = Math.toRadians(b.lat - a.lat);
        double lngDiff = Math.toRadians(b.lng - a.lng);

        double sinLat = Math.sin(latDiff / 2);
        double sinLng = Math.sin(lngDiff / 2);

        double haversine = sinLat * sinLat
                + Math.cos(Math.toRadians(a.lat))
                * Math.cos(Math.toRadians(b.lat))
                * sinLng * sinLng;

        double centralAngle = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

        return EARTH_RADIUS_KM * centralAngle;
    }
}
