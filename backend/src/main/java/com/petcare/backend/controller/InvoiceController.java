package com.petcare.backend.controller;

import com.petcare.backend.model.Invoice;
import com.petcare.backend.model.Order;
import com.petcare.backend.repository.InvoiceRepository;
import com.petcare.backend.repository.OrderRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "*")
@Tag(name = "Invoices", description = "Endpoints for managing Billing & GST Invoices")
public class InvoiceController {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/order/{orderId}")
    @Operation(summary = "Get invoice by order ID")
    public ResponseEntity<?> getInvoiceByOrder(@PathVariable Long orderId) {
        Optional<Invoice> invoiceOpt = invoiceRepository.findByOrderId(orderId);
        if (invoiceOpt.isPresent()) {
            return ResponseEntity.ok(invoiceOpt.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/generate/{orderId}")
    @Operation(summary = "Generate a GST invoice for an order")
    public ResponseEntity<?> generateInvoice(@PathVariable Long orderId, @RequestParam String billingAddress) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Order not found");
        }

        Order order = orderOpt.get();
        if (invoiceRepository.findByOrderId(orderId).isPresent()) {
            return ResponseEntity.badRequest().body("Invoice already generated for this order");
        }

        Invoice invoice = new Invoice();
        invoice.setOrder(order);
        invoice.setInvoiceNumber("INV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        // Simulating GST Math (Assuming totalAmount already included 18% GST or we
        // calculate 18% of base)
        double total = order.getTotalAmount();
        double basePrice = total / 1.18;
        double gst = total - basePrice;

        invoice.setGstAmount(Math.round(gst * 100.0) / 100.0);
        invoice.setTotalAmount(total);
        invoice.setBillingAddress(billingAddress);
        invoice.setIssueDate(LocalDateTime.now());

        return ResponseEntity.ok(invoiceRepository.save(invoice));
    }

    @GetMapping("/download/{invoiceId}")
    @Operation(summary = "Mock endpoint: Download PDF version of the invoice")
    public ResponseEntity<String> downloadInvoicePdf(@PathVariable Long invoiceId) {
        Optional<Invoice> invoiceOpt = invoiceRepository.findById(invoiceId);
        if (invoiceOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        // In a real application, you would generate a PDF byte array here using iText
        // or JasperReports.
        return ResponseEntity.ok("PDF Generation simulated for Invoice: " + invoiceOpt.get().getInvoiceNumber()
                + ". File download triggered.");
    }
}
