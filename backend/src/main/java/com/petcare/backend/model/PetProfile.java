package com.petcare.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "pet_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PetProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String petType; // Dog, Cat, Bird, etc.

    private String breed;
    private Integer age;
    private String healthConditions;
    private String imageUrl;

}
