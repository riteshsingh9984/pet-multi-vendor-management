package com.petcare.backend.controller;

import com.petcare.backend.model.PetProfile;
import com.petcare.backend.model.User;
import com.petcare.backend.repository.PetProfileRepository;
import com.petcare.backend.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/pets")
@CrossOrigin(origins = "*")
@Tag(name = "Pet Profiles", description = "Endpoints for managing pet profiles")
public class PetProfileController {

    @Autowired
    private PetProfileRepository petProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/user/{userId}")
    @Operation(summary = "Get all pets for a user")
    public ResponseEntity<List<PetProfile>> getUserPets(@PathVariable Long userId) {
        return ResponseEntity.ok(petProfileRepository.findByUserId(userId));
    }

    @PostMapping("/user/{userId}")
    @Operation(summary = "Add a new pet profile")
    public ResponseEntity<?> addPetProfile(@PathVariable Long userId, @RequestBody PetProfile petProfile) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        petProfile.setUser(userOpt.get());
        return ResponseEntity.ok(petProfileRepository.save(petProfile));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a pet profile")
    public ResponseEntity<?> deletePetProfile(@PathVariable Long id) {
        petProfileRepository.deleteById(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}
