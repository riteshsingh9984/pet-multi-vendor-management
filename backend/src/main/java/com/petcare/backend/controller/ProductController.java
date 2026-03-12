package com.petcare.backend.controller;

import com.petcare.backend.model.Product;
import com.petcare.backend.model.User;
import com.petcare.backend.repository.ProductRepository;
import com.petcare.backend.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
@Tag(name = "Products", description = "Endpoints for managing products catalog")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    @Operation(summary = "Get all products")
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productRepository.findAll());
    }

    @GetMapping("/product-category/{category}")
    @Operation(summary = "Get products by product category (food, healthcare, toys, etc.)")
    public ResponseEntity<List<Product>> getProductsByProductCategory(@PathVariable String category) {
        return ResponseEntity.ok(productRepository.findByProductCategory(category));
    }

    @GetMapping("/pet-category/{category}")
    @Operation(summary = "Get products by pet category (dogs, cats, birds, etc.)")
    public ResponseEntity<List<Product>> getProductsByPetCategory(@PathVariable String category) {
        return ResponseEntity.ok(productRepository.findByPetCategory(category));
    }

    @GetMapping("/vendor/{vendorId}")
    @Operation(summary = "Get products by vendor")
    public ResponseEntity<List<Product>> getProductsByVendor(@PathVariable Long vendorId) {
        return ResponseEntity.ok(productRepository.findByVendorId(vendorId));
    }

    @PostMapping("/vendor/{vendorId}")
    @Operation(summary = "Add a new product (Vendor only in real scenario)")
    public ResponseEntity<?> addProduct(@PathVariable Long vendorId, @RequestBody Product product) {
        Optional<User> vendorOpt = userRepository.findById(vendorId);
        if (vendorOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Vendor not found");
        }
        product.setVendor(vendorOpt.get());
        return ResponseEntity.ok(productRepository.save(product));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a product")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}
