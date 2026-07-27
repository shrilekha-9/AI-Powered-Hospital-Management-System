package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.dto.PaymentRequestDto;
import com.github.anjalin.hospitalManagement.entity.Invoice;
import com.github.anjalin.hospitalManagement.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
@Slf4j
public class PaymentController {

    private final InvoiceRepository invoiceRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @PostMapping("/process")
    @PreAuthorize("hasRole('PATIENT')")
    @SuppressWarnings("null")
    public ResponseEntity<?> processPayment(@RequestBody PaymentRequestDto request) {
        log.info("Processing payment for Invoice ID: {}", request.getInvoiceId());
        
        Invoice invoice = invoiceRepository.findById(request.getInvoiceId())
                .orElseThrow(() -> new RuntimeException("Invoice not found"));

        if ("PAID".equals(invoice.getStatus())) {
            return ResponseEntity.badRequest().body("Invoice is already paid.");
        }

        // Simulate external payment gateway processing (e.g. Stripe)
        try {
            Thread.sleep(2000); // simulate network delay
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Mark as paid
        invoice.setStatus("PAID");
        invoiceRepository.save(invoice);

        // Send a real-time WebSocket notification to the patient!
        String message = "Payment of $" + invoice.getNetAmount() + " successful!";
        messagingTemplate.convertAndSend("/topic/notifications/" + invoice.getPatient().getId(), message);

        return ResponseEntity.ok(invoice);
    }
}
