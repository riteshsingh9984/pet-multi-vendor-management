package com.petcare.backend.dto;

import lombok.Data;

public class Dto {

    @Data
    public static class AuthRequest {
        private String email;
        private String password;
        private String name; // Used for signup
        private String role; // Used for signup
    }

    @Data
    public static class AuthResponse {
        private Long id;
        private String name;
        private String email;
        private String role;
        private String token; // Mock token
    }
}
