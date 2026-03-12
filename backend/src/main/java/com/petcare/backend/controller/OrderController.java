package com.petcare.backend.controller;

import com.petcare.backend.model.Order;
import com.petcare.backend.model.User;
import com.petcare.backend.repository.OrderRepository;
import com.petcare.backend.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
@Tag(name = "Orders", description = "Endpoints for managing orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/customer/{customerId}")
    @Operation(summary = "Get all orders for a customer")
    public ResponseEntity<List<Order>> getCustomerOrders(@PathVariable Long customerId) {
        return ResponseEntity.ok(orderRepository.findByCustomerIdOrderByOrderDateDesc(customerId));
    }

    @PostMapping("/place/{customerId}")
    @Operation(summary = "Place a new order")
    public ResponseEntity<?> placeOrder(@PathVariable Long customerId,
            @RequestBody List<OrderItemRequest> itemRequests) {
        Optional<User> customerOpt = userRepository.findById(customerId);
        if (customerOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Customer not found");
        }

        Order order = new Order();
        order.setCustomer(customerOpt.get());
        order.setStatus("PLACED");
        order.setTotalAmount(0.0); // Simple default value for MVP

        // This is a simplified logic where OrderItems are directly populated
        // Need to add actual mapping from Product ID. We will simplify for MVP API.

        return ResponseEntity.ok(orderRepository.save(order));
    }

    // A simpler helper DTO inside Controller for placing orders
    public static class OrderItemRequest {
        public Long productId;
        public Integer quantity;
    }
}
