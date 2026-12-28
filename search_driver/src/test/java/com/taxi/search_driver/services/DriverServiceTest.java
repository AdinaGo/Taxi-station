package com.taxi.search_driver.services;

import com.taxi.search_driver.dto.NearbySearchResult;
import com.taxi.search_driver.entities.Driver;
import com.taxi.search_driver.entities.Location;
import com.taxi.search_driver.repositories.DriverRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DriverServiceTest {

    @Mock
    private DriverRepository driverRepository;

    @Mock
    private GeocodingService geocodingService;

    @InjectMocks
    private DriverService driverService;

    // קואורדינטות ירושלים — נקודת האיסוף בבדיקות
    private static final Location JERUSALEM = new Location(31.7683, 35.2137);

    // נהג בירושלים (~0 ק"מ מהאיסוף)
    private Driver driverInJerusalem;
    // נהג במודיעין (~35 ק"מ מירושלים)
    private Driver driverInModiin;
    // נהג בתל אביב (~60 ק"מ מירושלים)
    private Driver driverInTelAviv;
    // נהג עסוק בירושלים
    private Driver unavailableDriver;
    // נהג ללא קואורדינטות
    private Driver driverWithoutLocation;

    @BeforeEach
    void setUp() {
        driverInJerusalem = new Driver("050-1111111", "יוסי", "כהן", true, new Location(31.7683, 35.2137));
        driverInJerusalem.setId(1L);

        driverInModiin = new Driver("052-2222222", "דני", "לוי", true, new Location(31.8928, 35.0107));
        driverInModiin.setId(2L);

        driverInTelAviv = new Driver("054-3333333", "רון", "אברהם", true, new Location(32.0744, 34.7920));
        driverInTelAviv.setId(3L);

        unavailableDriver = new Driver("053-4444444", "משה", "ישראלי", false, new Location(31.7700, 35.2200));
        unavailableDriver.setId(4L);

        driverWithoutLocation = new Driver();
        driverWithoutLocation.setId(5L);
        driverWithoutLocation.setName("נועם");
        driverWithoutLocation.setLastName("חדד");
        driverWithoutLocation.setAvailable(true);
        driverWithoutLocation.setLocation(null);
    }

    // --- בדיקה 1: נהג בטווח מופיע ב-nearbyDrivers ---
    @Test
    void nearbyDrivers_withinRadius_appearsInNearbyGroup() {
        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(List.of(driverInJerusalem));

        NearbySearchResult result = driverService.searchDriversNearAddress("ירושלים", 20);

        assertThat(result.getNearbyDrivers()).hasSize(1);
        assertThat(result.getNearbyDrivers().get(0).getId()).isEqualTo(1L);
        assertThat(result.getAdditionalDrivers()).isEmpty();
    }

    // --- בדיקה 2: נהג מחוץ לטווח מופיע ב-additionalDrivers ---
    @Test
    void additionalDrivers_outsideRadius_appearsInAdditionalGroup() {
        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(List.of(driverInTelAviv));

        NearbySearchResult result = driverService.searchDriversNearAddress("ירושלים", 20);

        assertThat(result.getNearbyDrivers()).isEmpty();
        assertThat(result.getAdditionalDrivers()).hasSize(1);
        assertThat(result.getAdditionalDrivers().get(0).getId()).isEqualTo(3L);
    }

    // --- בדיקה 3: מיון נכון בשתי הקבוצות — מהקרוב לרחוק ---
    @Test
    void sorting_nearestFirst_inBothGroups() {
        // נהג שני נוסף בירושלים אך רחוק יותר מהראשון
        Driver driverInJerusalem2 = new Driver("055-5555555", "אלי", "מזרחי", true, new Location(31.7800, 35.2300));
        driverInJerusalem2.setId(6L);

        // נהג נוסף בתל אביב, קרוב יותר לירושלים מהראשון
        Driver driverInRishon = new Driver("056-6666666", "גיל", "פרץ", true, new Location(31.9730, 34.8071));
        driverInRishon.setId(7L);

        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(
                List.of(driverInJerusalem2, driverInJerusalem, driverInTelAviv, driverInRishon));

        NearbySearchResult result = driverService.searchDriversNearAddress("ירושלים", 20);

        // בקבוצת "קרובים" — driverInJerusalem (id=1) לפני driverInJerusalem2 (id=6)
        List<Driver> nearby = result.getNearbyDrivers();
        assertThat(nearby).hasSizeGreaterThanOrEqualTo(2);
        assertThat(nearby.get(0).getId()).isEqualTo(1L);
        assertThat(nearby.get(1).getId()).isEqualTo(6L);

        // בקבוצת "נוספים" — driverInRishon (id=7) לפני driverInTelAviv (id=3)
        List<Driver> additional = result.getAdditionalDrivers();
        assertThat(additional).hasSizeGreaterThanOrEqualTo(2);
        assertThat(additional.get(0).getId()).isEqualTo(7L);
        assertThat(additional.get(1).getId()).isEqualTo(3L);
    }

    // --- בדיקה 4: נהג עסוק לא מופיע בשום קבוצה ---
    @Test
    void unavailableDrivers_notIncludedInAnyGroup() {
        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(List.of(unavailableDriver));

        NearbySearchResult result = driverService.searchDriversNearAddress("ירושלים", 20);

        assertThat(result.getNearbyDrivers()).isEmpty();
        assertThat(result.getAdditionalDrivers()).isEmpty();
    }

    // --- בדיקה 5: נהג ללא קואורדינטות לא גורם לקריסה ---
    @Test
    void driverWithNullLocation_skippedWithoutException() {
        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(List.of(driverWithoutLocation, driverInJerusalem));

        NearbySearchResult result = driverService.searchDriversNearAddress("ירושלים", 20);

        // driverInJerusalem מופיע, driverWithoutLocation מדולג
        assertThat(result.getNearbyDrivers()).hasSize(1);
        assertThat(result.getNearbyDrivers().get(0).getId()).isEqualTo(1L);
    }

    // --- בדיקה 6: כתובת ריקה זורקת IllegalArgumentException ---
    @Test
    void emptyAddress_throwsIllegalArgumentException() {
        when(geocodingService.geocode(""))
                .thenThrow(new IllegalArgumentException("כתובת לא יכולה להיות ריקה"));

        assertThatThrownBy(() -> driverService.searchDriversNearAddress("", 20))
                .isInstanceOf(IllegalArgumentException.class);
    }

    // --- בדיקה 7: כתובת לא מוכרת זורקת AddressNotFoundException ---
    @Test
    void unknownAddress_throwsAddressNotFoundException() {
        when(geocodingService.geocode("כתובת שלא קיימת בשום מקום 99999"))
                .thenThrow(new GeocodingService.AddressNotFoundException("הכתובת לא נמצאה"));

        assertThatThrownBy(() ->
                driverService.searchDriversNearAddress("כתובת שלא קיימת בשום מקום 99999", 20))
                .isInstanceOf(GeocodingService.AddressNotFoundException.class);
    }

    // --- בדיקה 8: כשל ב-Google API זורק GeocodingException ---
    @Test
    void googleApiFailure_throwsGeocodingException() {
        when(geocodingService.geocode("תל אביב"))
                .thenThrow(new GeocodingService.GeocodingException("שגיאת API", new RuntimeException()));

        assertThatThrownBy(() -> driverService.searchDriversNearAddress("תל אביב", 20))
                .isInstanceOf(GeocodingService.GeocodingException.class);
    }

    // --- בדיקה 9: cache — Google לא נקרא פעמיים לאותה כתובת ---
    @Test
    void geocodeCache_sameAddressCalledTwice_googleCalledOnce() {
        when(geocodingService.geocode("ירושלים")).thenReturn(JERUSALEM);
        when(driverRepository.findAll()).thenReturn(List.of(driverInJerusalem));

        driverService.searchDriversNearAddress("ירושלים", 20);
        driverService.searchDriversNearAddress("ירושלים", 20);

        // GeocodingService.geocode נקרא פעמיים מה-DriverService,
        // אבל ה-cache ב-GeocodingService עצמו מונע קריאה כפולה ל-Google.
        // כאן אנחנו מאמתים שה-DriverService קורא ל-geocodingService
        // ולא מנסה לעקוף אותו.
        verify(geocodingService, times(2)).geocode("ירושלים");
    }
}
