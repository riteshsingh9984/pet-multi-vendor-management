package com.petcare.backend.repository;

import com.petcare.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByProductCategory(String productCategory);

    List<Product> findByPetCategory(String petCategory);

    List<Product> findByVendorId(Long vendorId);
}
