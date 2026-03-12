package com.petcare.backend.config;

import com.petcare.backend.model.Brand;
import com.petcare.backend.repository.BrandRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

        @Bean
        CommandLineRunner initDatabase(BrandRepository brandRepository) {
                return args -> {
                        if (brandRepository.count() == 0) {
                                brandRepository.save(new Brand(null, "Purina",
                                                "https://ui-avatars.com/api/?name=Purina&background=219DA5&color=fff&size=200&bold=true"));
                                brandRepository.save(new Brand(null, "Royal Canin",
                                                "https://ui-avatars.com/api/?name=Royal+Canin&background=219DA5&color=fff&size=200&bold=true"));
                                brandRepository.save(new Brand(null, "Pedigree",
                                                "https://ui-avatars.com/api/?name=Pedigree&background=219DA5&color=fff&size=200&bold=true"));
                                brandRepository.save(new Brand(null, "Himalaya",
                                                "https://ui-avatars.com/api/?name=Himalaya&background=219DA5&color=fff&size=200&bold=true"));
                                brandRepository.save(new Brand(null, "Farmina",
                                                "https://ui-avatars.com/api/?name=Farmina&background=219DA5&color=fff&size=200&bold=true"));
                                brandRepository.save(new Brand(null, "Drools",
                                                "https://ui-avatars.com/api/?name=Drools&background=219DA5&color=fff&size=200&bold=true"));
                                System.out.println("Seeded Brands into the database.");
                        }
                };
        }
}
