package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Insurance;
import com.github.anjalin.hospitalManagement.entity.Invoice;
import com.github.anjalin.hospitalManagement.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/billing")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    @PostMapping("/invoice/{invoiceId}/calculate")
    @PreAuthorize("hasAnyRole('ACCOUNTANT', 'ADMIN')")
    public ResponseEntity<Invoice> calculateTotal(@PathVariable Long invoiceId) {
        return ResponseEntity.ok(billingService.calculateInvoiceTotal(invoiceId));
    }

    @PostMapping("/insurance/{insuranceId}/claim/submit")
    @PreAuthorize("hasAnyRole('ACCOUNTANT', 'ADMIN')")
    public ResponseEntity<Insurance> submitClaim(
            @PathVariable Long insuranceId,
            @RequestBody Map<String, Double> payload) {
        return ResponseEntity.ok(billingService.submitInsuranceClaim(insuranceId, payload.get("amount")));
    }

    @PostMapping("/insurance/{insuranceId}/claim/process")
    @PreAuthorize("hasAnyRole('ACCOUNTANT', 'ADMIN')")
    public ResponseEntity<Insurance> processClaim(
            @PathVariable Long insuranceId,
            @RequestBody Map<String, Object> payload) {
        boolean approved = (Boolean) payload.get("approved");
        Double approvedAmount = payload.containsKey("approvedAmount") ? 
            Double.valueOf(payload.get("approvedAmount").toString()) : 0.0;
            
        return ResponseEntity.ok(billingService.processInsuranceClaim(insuranceId, approved, approvedAmount));
    }

    @GetMapping("/invoices")
    @PreAuthorize("hasAnyRole('ACCOUNTANT', 'ADMIN', 'RECEPTIONIST')")
    public ResponseEntity<java.util.List<Invoice>> getAllInvoices(
            @org.springframework.beans.factory.annotation.Autowired com.github.anjalin.hospitalManagement.repository.InvoiceRepository invoiceRepository) {
        return ResponseEntity.ok(invoiceRepository.findAll());
    }
}
