package com.silayliam.portal.admin;

import java.util.Map;
import jakarta.servlet.http.HttpSession;
import com.silayliam.portal.car.Car;
import com.silayliam.portal.car.CarRepository;
import com.silayliam.portal.property.Property;
import com.silayliam.portal.property.PropertyRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"}, allowCredentials = "true")
@SuppressWarnings("null")
public class AdminCatalogController {
    private final CarRepository carRepository;
    private final PropertyRepository propertyRepository;

    public AdminCatalogController(CarRepository carRepository, PropertyRepository propertyRepository) {
        this.carRepository = carRepository;
        this.propertyRepository = propertyRepository;
    }

    @GetMapping("/cars")
    public ResponseEntity<?> cars(HttpSession session) {
        return authorized(session) ? ResponseEntity.ok(carRepository.findAll()) : forbidden();
    }

    @PostMapping("/cars")
    public ResponseEntity<?> createCar(@RequestBody CarRequest request, HttpSession session) {
        if (!authorized(session)) return forbidden();
        return ResponseEntity.status(HttpStatus.CREATED).body(carRepository.save(request.toEntity()));
    }

    @PutMapping("/cars/{slug}")
    public ResponseEntity<?> updateCar(@PathVariable String slug, @RequestBody CarRequest request, HttpSession session) {
        if (!authorized(session)) return forbidden();
        return carRepository.findAll().stream().filter(car -> car.getSlug().equalsIgnoreCase(slug)).findFirst()
                .map(car -> { request.update(car); return ResponseEntity.ok(carRepository.save(car)); })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/cars/{slug}")
    public ResponseEntity<?> deleteCar(@PathVariable String slug, HttpSession session) {
        if (!authorized(session)) return forbidden();
        return carRepository.findAll().stream().filter(car -> car.getSlug().equalsIgnoreCase(slug)).findFirst()
                .map(car -> { carRepository.delete(car); return ResponseEntity.noContent().build(); })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/properties")
    public ResponseEntity<?> properties(HttpSession session) {
        return authorized(session) ? ResponseEntity.ok(propertyRepository.findAll()) : forbidden();
    }

    @PostMapping("/properties")
    public ResponseEntity<?> createProperty(@RequestBody PropertyRequest request, HttpSession session) {
        if (!authorized(session)) return forbidden();
        if (propertyRepository.existsBySlugIgnoreCase(request.slug())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "Ya existe una vivienda con ese slug."));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(propertyRepository.save(request.toEntity()));
    }

    @PutMapping("/properties/{slug}")
    public ResponseEntity<?> updateProperty(@PathVariable String slug, @RequestBody PropertyRequest request, HttpSession session) {
        if (!authorized(session)) return forbidden();
        if (!request.slug().equalsIgnoreCase(slug) && propertyRepository.existsBySlugIgnoreCase(request.slug())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "Ya existe otra vivienda con ese slug."));
        }
        return propertyRepository.findBySlugIgnoreCase(slug)
                .map(property -> { request.update(property); return ResponseEntity.ok(propertyRepository.save(property)); })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/properties/{slug}")
    public ResponseEntity<?> deleteProperty(@PathVariable String slug, HttpSession session) {
        if (!authorized(session)) return forbidden();
        return propertyRepository.findBySlugIgnoreCase(slug)
                .map(property -> { propertyRepository.delete(property); return ResponseEntity.noContent().build(); })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private boolean authorized(HttpSession session) { return "ADMIN".equals(session.getAttribute("role")); }
    private ResponseEntity<Map<String, String>> forbidden() { return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Se requieren permisos de administrador.")); }

    record CarRequest(String slug, String title, String city, String description, Long priceXaf, Integer year, Integer mileageKm, String tag, String imageUrl) {
        Car toEntity() { return new Car(slug, title, city, description, priceXaf, year, mileageKm, tag, imageUrl); }
        void update(Car car) { car.setSlug(slug); car.setTitle(title); car.setCity(city); car.setDescription(description); car.setPriceXaf(priceXaf); car.setYear(year); car.setMileageKm(mileageKm); car.setTag(tag); car.setImageUrl(imageUrl); }
    }

    record PropertyRequest(String slug, String title, String city, String description, Long priceXaf, Integer rooms, String propertyType, String extra, String tag, String imageUrl) {
        Property toEntity() { return new Property(slug, title, city, description, priceXaf, rooms, propertyType, extra, tag, imageUrl); }
        void update(Property property) { property.setSlug(slug); property.setTitle(title); property.setCity(city); property.setDescription(description); property.setPriceXaf(priceXaf); property.setRooms(rooms); property.setPropertyType(propertyType); property.setExtra(extra); property.setTag(tag); property.setImageUrl(imageUrl); }
    }
}
