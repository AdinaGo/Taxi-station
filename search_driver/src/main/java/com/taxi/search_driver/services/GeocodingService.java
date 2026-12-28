package com.taxi.search_driver.services;

import com.taxi.search_driver.entities.Location;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * ממיר שם עיר לקואורדינטות — ללא Google API.
 * חיפוש לפי התאמה חלקית: "רמות" ימצא גם אם הוקלד "רמות ירושלים".
 */
@Service
public class GeocodingService {

    private static final Map<String, Location> CITIES = new LinkedHashMap<>();

    static {
        CITIES.put("תל אביב",         new Location(32.0853, 34.7818));
        CITIES.put("ירושלים",         new Location(31.7683, 35.2137));
        CITIES.put("רמות",            new Location(31.8300, 35.1800));
        CITIES.put("חיפה",            new Location(32.7940, 34.9896));
        CITIES.put("באר שבע",         new Location(31.2518, 34.7913));
        CITIES.put("ראשון לציון",     new Location(31.9730, 34.8071));
        CITIES.put("פתח תקווה",       new Location(32.0869, 34.8878));
        CITIES.put("אשדוד",           new Location(31.8044, 34.6553));
        CITIES.put("נתניה",           new Location(32.3215, 34.8532));
        CITIES.put("חולון",           new Location(32.0167, 34.7792));
        CITIES.put("בני ברק",         new Location(32.0837, 34.8337));
        CITIES.put("רמת גן",          new Location(32.0680, 34.8235));
        CITIES.put("אשקלון",          new Location(31.6688, 34.5743));
        CITIES.put("רחובות",          new Location(31.8928, 34.8113));
        CITIES.put("בת ים",           new Location(32.0167, 34.7500));
        CITIES.put("הרצליה",          new Location(32.1663, 34.8433));
        CITIES.put("כפר סבא",         new Location(32.1797, 34.9070));
        CITIES.put("מודיעין",         new Location(31.8928, 35.0107));
        CITIES.put("לוד",             new Location(31.9530, 34.8953));
        CITIES.put("רמלה",            new Location(31.9299, 34.8730));
        CITIES.put("נצרת",            new Location(32.6996, 35.3035));
        CITIES.put("טבריה",           new Location(32.7922, 35.5312));
        CITIES.put("צפת",             new Location(32.9646, 35.4956));
        CITIES.put("עכו",             new Location(32.9271, 35.0820));
        CITIES.put("אילת",            new Location(29.5577, 34.9519));
        CITIES.put("ראש העין",        new Location(32.0957, 34.9578));
        CITIES.put("גבעתיים",         new Location(32.0693, 34.8125));
        CITIES.put("קריית שמונה",     new Location(33.2068, 35.5700));
        CITIES.put("דימונה",          new Location(31.0686, 35.0323));
        CITIES.put("יבנה",            new Location(31.8761, 34.7406));
    }

    /**
     * מחזיר קואורדינטות לפי שם עיר — חיפוש חלקי, לא תלוי רישיות.
     *
     * @throws IllegalArgumentException אם הקלט ריק
     * @throws AddressNotFoundException אם העיר לא נמצאה במפה
     */
    public Location geocode(String cityName) {
        if (cityName == null || cityName.isBlank()) {
            throw new IllegalArgumentException("יש לבחור עיר");
        }

        String input = cityName.trim();

        // התאמה מדויקת קודם
        for (Map.Entry<String, Location> entry : CITIES.entrySet()) {
            if (entry.getKey().equalsIgnoreCase(input)) {
                return entry.getValue();
            }
        }

        // התאמה חלקית
        for (Map.Entry<String, Location> entry : CITIES.entrySet()) {
            if (input.contains(entry.getKey()) || entry.getKey().contains(input)) {
                return entry.getValue();
            }
        }

        throw new AddressNotFoundException("העיר לא נמצאה: " + cityName);
    }

    public static Map<String, Location> getCities() {
        return CITIES;
    }

    /**
     * מחזיר את שם העיר הקרובה ביותר לקואורדינטות נתונות.
     * משמש להצגת מיקום נהג בשם עיר במקום מספרים.
     */
    public String getCityNameByLocation(Location location) {
        if (location == null) return "לא ידוע";

        String closest = "לא ידוע";
        double minDistance = Double.MAX_VALUE;

        for (Map.Entry<String, Location> entry : CITIES.entrySet()) {
            double dist = Location.distanceTo(location, entry.getValue());
            if (dist < minDistance) {
                minDistance = dist;
                closest = entry.getKey();
            }
        }
        return closest;
    }

    public static class AddressNotFoundException extends RuntimeException {
        public AddressNotFoundException(String message) { super(message); }
    }

    public static class GeocodingException extends RuntimeException {
        public GeocodingException(String message, Throwable cause) { super(message, cause); }
    }
}
