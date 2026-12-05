package com.silayliam.portal.car;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.List;

@Component
public class CarDataSeeder implements CommandLineRunner {

    private final CarRepository carRepository;

    public CarDataSeeder(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    @Override
    public void run(String... args) {
        if (carRepository.count() > 0) {
            return;
        }

        carRepository.saveAll(List.of(
                car("toyota-land-cruiser", "Toyota Land Cruiser", "Malabo", "Todoterreno robusto y confortable, ideal para viajes por Guinea Ecuatorial.", 28500000, 2022, 18500, "Destacado", "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf"),
                car("toyota-gr-yaris", "Toyota GR Yaris Circuit Pack", "Bata", "Compacto deportivo de altas prestaciones, con historial de mantenimiento.", 41900000, 2021, 19500, "Ocasión", "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"),
                car("mercedes-benz-glc", "Mercedes-Benz GLC 300", "Malabo", "SUV premium con interior cuidado, tecnología avanzada y gran comodidad.", 36500000, 2023, 12000, "Premium", "https://images.unsplash.com/photo-1553440569-bcc63803a83d"),
                car("toyota-hilux", "Toyota Hilux D-4D", "Bata", "Pick-up fiable para trabajo y desplazamientos, preparada para cualquier terreno.", 24800000, 2020, 42000, "4x4", "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf"),
                car("hyundai-tucson", "Hyundai Tucson Hybrid", "Malabo", "SUV híbrido con bajo consumo, amplio espacio y equipamiento moderno.", 22900000, 2024, 8500, "Híbrido", "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6"),
                car("kia-sportage", "Kia Sportage", "Bata", "Vehículo familiar con cámara, conectividad y garantía de concesionario.", 19800000, 2022, 27000, "Familiar", "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"),
                car("nissan-qashqai", "Nissan Qashqai", "Malabo", "Crossover urbano en excelente estado, cómodo y eficiente para la ciudad.", 17200000, 2021, 31000, "Urbano", "https://images.unsplash.com/photo-1542362567-b07e54358753"),
                car("ford-ranger", "Ford Ranger Wildtrak", "Bata", "Pick-up equipada para profesionales, con gran capacidad y tracción integral.", 31500000, 2023, 16000, "Profesional", "https://images.unsplash.com/photo-1551830820-330a71b99659"),
                car("volkswagen-golf", "Volkswagen Golf 1.5 TSI", "Malabo", "Berlina compacta, segura y económica, perfecta para el día a día.", 14500000, 2020, 38000, "Seminuevo", "https://images.unsplash.com/photo-1502877338535-766e1452684a"),
                car("lexus-rx", "Lexus RX 450h", "Bata", "SUV híbrido de lujo con máximo confort y un funcionamiento silencioso.", 39200000, 2022, 22000, "Lujo", "https://images.unsplash.com/photo-1555215695-3004980ad54e")
        ));
    }

    private Car car(String slug, String title, String city, String description,
                    int priceXaf, int year, int mileageKm, String tag, String imageUrl) {
        Car car = new Car();
        setField(car, "slug", slug);
        setField(car, "title", title);
        setField(car, "city", city);
        setField(car, "description", description);
        setField(car, "priceXaf", (long) priceXaf);
        setField(car, "year", year);
        setField(car, "mileageKm", mileageKm);
        setField(car, "tag", tag);
        setField(car, "imageUrl", imageUrl);
        return car;
    }

    private void setField(Car car, String fieldName, Object value) {
        try {
            Field field = Car.class.getDeclaredField(fieldName);
            field.setAccessible(true);
            field.set(car, value);
        } catch (ReflectiveOperationException exception) {
            throw new IllegalStateException("No se pudo preparar el campo " + fieldName, exception);
        }
    }
}
