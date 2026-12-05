package com.silayliam.portal.car;

import java.util.Comparator;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5173")
public class CarController {

    private final CarRepository carRepository;

    public CarController(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    @GetMapping
    public List<Car> findAll(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Long minPrice,
            @RequestParam(required = false) Long maxPrice,
            @RequestParam(defaultValue = "recommended") String sort) {
        return carRepository.findAll().stream()
                .filter(car -> city == null || city.isBlank() || car.getCity().equalsIgnoreCase(city))
                .filter(car -> minPrice == null || car.getPriceXaf() >= minPrice)
                .filter(car -> maxPrice == null || car.getPriceXaf() <= maxPrice)
                .sorted(comparatorFor(sort))
                .toList();
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Car> findBySlug(@PathVariable String slug) {
        return carRepository.findAll().stream()
                .filter(car -> car.getSlug().equalsIgnoreCase(slug))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private Comparator<Car> comparatorFor(String sort) {
        if ("lowest".equalsIgnoreCase(sort)) {
            return Comparator.comparing(Car::getPriceXaf);
        }
        if ("highest".equalsIgnoreCase(sort)) {
            return Comparator.comparing(Car::getPriceXaf).reversed();
        }
        return Comparator.comparing(Car::getId);
    }
}
