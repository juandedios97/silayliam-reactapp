package com.silayliam.portal.property;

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
@RequestMapping("/api/properties")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"}, allowCredentials = "true")
@SuppressWarnings("null")
public class PropertyController {
    private final PropertyRepository propertyRepository;

    public PropertyController(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    @GetMapping
    public List<Property> findAll(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Long minPrice,
            @RequestParam(required = false) Long maxPrice,
            @RequestParam(defaultValue = "recommended") String sort) {
        return propertyRepository.findAll().stream()
                .filter(property -> city == null || city.isBlank()
                        || property.getCity().equalsIgnoreCase(city))
                .filter(property -> minPrice == null || property.getPriceXaf() >= minPrice)
                .filter(property -> maxPrice == null || property.getPriceXaf() <= maxPrice)
                .sorted(comparatorFor(sort))
                .toList();
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Property> findBySlug(@PathVariable String slug) {
        return propertyRepository.findBySlugIgnoreCase(slug)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private Comparator<Property> comparatorFor(String sort) {
        if ("lowest".equalsIgnoreCase(sort)) {
            return Comparator.comparing(Property::getPriceXaf);
        }
        if ("highest".equalsIgnoreCase(sort)) {
            return Comparator.comparing(Property::getPriceXaf).reversed();
        }
        return Comparator.comparing(Property::getId);
    }
}
