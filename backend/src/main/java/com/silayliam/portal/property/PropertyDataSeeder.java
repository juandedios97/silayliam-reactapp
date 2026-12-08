package com.silayliam.portal.property;

import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@SuppressWarnings("null")
public class PropertyDataSeeder implements CommandLineRunner {
    private final PropertyRepository propertyRepository;

    public PropertyDataSeeder(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    @Override
    public void run(String... args) {
        if (propertyRepository.count() > 0) {
            return;
        }

        propertyRepository.saveAll(List.of(
                property("apartamento-malabo-ii", "Apartamento moderno en Malabo II", "Malabo",
                        "Apartamento amueblado y luminoso, cerca de servicios y zonas comerciales.",
                        850000L, 3, "Piso", "Amueblado", "Inmobiliaria verificada",
                        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"),
                property("casa-familiar-bata", "Casa familiar en Bata", "Bata",
                        "Casa amplia con garaje, espacios familiares y buena conexión con el centro.",
                        1200000L, 4, "Chalet", "Garaje", "Muy solicitada",
                        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"),
                property("villa-jardin-sipopo", "Villa con jardín en Sipopo", "Malabo",
                        "Villa exclusiva con jardín y piscina, ideal para vivir con comodidad.",
                        2500000L, 5, "Chalet", "Piscina", "Exclusiva",
                        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"),
                property("apartamento-bata-centro", "Apartamento en Bata Centro", "Bata",
                        "Apartamento práctico con ascensor en una zona céntrica y bien comunicada.",
                        650000L, 2, "Piso", "Ascensor", "Disponible",
                        "https://images.unsplash.com/photo-1600607688969-a5bfcd646154"),
                property("casa-malabo-sampaka", "Casa independiente en Sampaka", "Malabo",
                        "Casa independiente con patio y espacios preparados para una familia.",
                        1450000L, 4, "Chalet", "Patio", "Verificada",
                        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"),
                property("villa-bata-rio-campo", "Villa familiar en Bata", "Bata",
                        "Villa familiar con jardín y estancias amplias para disfrutar en grupo.",
                        2100000L, 5, "Chalet", "Jardín", "Exclusiva",
                        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde")
        ));
    }

    private Property property(String slug, String title, String city, String description,
                              Long priceXaf, Integer rooms, String propertyType, String extra,
                              String tag, String imageUrl) {
        return new Property(slug, title, city, description, priceXaf, rooms, propertyType, extra, tag, imageUrl);
    }
}
