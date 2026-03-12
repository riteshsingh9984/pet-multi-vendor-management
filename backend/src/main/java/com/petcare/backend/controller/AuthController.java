package com.petcare.backend.controller;

import com.petcare.backend.dto.Dto.AuthRequest;
import com.petcare.backend.dto.Dto.AuthResponse;
import com.petcare.backend.model.User;
import com.petcare.backend.repository.UserRepository;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // For MVP Frontend connection
@Tag(name = "Authentication", description = "Endpoints for user signup and login")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    @Operation(summary = "Register a new user")
    public ResponseEntity<?> signup(@RequestBody AuthRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // In a real app, hash this!
        user.setRole(request.getRole() != null ? request.getRole() : "CUSTOMER");

        User savedUser = userRepository.save(user);

        AuthResponse response = new AuthResponse();
        response.setId(savedUser.getId());
        response.setName(savedUser.getName());
        response.setEmail(savedUser.getEmail());
        response.setRole(savedUser.getRole());
        response.setToken("mock-jwt-token-123");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    @Operation(summary = "Login an existing user")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        User user = userOpt.get();
        AuthResponse response = new AuthResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setToken("mock-jwt-token-123");

        return ResponseEntity.ok(response);
    }
}
