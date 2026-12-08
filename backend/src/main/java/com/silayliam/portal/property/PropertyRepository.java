package com.silayliam.portal.property;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByCityIgnoreCase(String city);

    Optional<Property> findBySlugIgnoreCase(String slug);

    boolean existsBySlugIgnoreCase(String slug);
}
