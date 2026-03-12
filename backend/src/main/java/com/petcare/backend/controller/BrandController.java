package com.petcare.backend.controller;

import com.petcare.backend.model.Brand;
import com.petcare.backend.repository.BrandRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/brands")
@CrossOrigin(origins = "*")
@Tag(name = "Brand Management", description = "Endpoints for managing brands")
public class BrandController {

    @Autowired
    private BrandRepository brandRepository;

    @GetMapping
    @Operation(summary = "Get all brands")
    public List<Brand> getAllBrands() {
        return brandRepository.findAll();
    }

    @PostMapping
    @Operation(summary = "Create a new brand")
    public Brand createBrand(@RequestBody Brand brand) {
        return brandRepository.save(brand);
    }
}
