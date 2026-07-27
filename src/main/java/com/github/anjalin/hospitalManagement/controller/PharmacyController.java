package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.InventoryItem;
import com.github.anjalin.hospitalManagement.service.PharmacyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/pharmacy")
@RequiredArgsConstructor
public class PharmacyController {

    private final PharmacyService pharmacyService;

    @GetMapping("/inventory")
    @PreAuthorize("hasAnyRole('PHARMACIST', 'ADMIN')")
    public ResponseEntity<List<InventoryItem>> getInventory() {
        return ResponseEntity.ok(pharmacyService.getAllInventory());
    }

    @GetMapping("/prescriptions/pending")
    @PreAuthorize("hasAnyRole('PHARMACIST', 'ADMIN')")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.entity.Prescription>> getPendingPrescriptions() {
        return ResponseEntity.ok(pharmacyService.getPendingPrescriptions());
    }

    @GetMapping("/inventory/alerts")
    @PreAuthorize("hasAnyRole('PHARMACIST', 'ADMIN')")
    public ResponseEntity<List<InventoryItem>> getLowStockAlerts() {
        return ResponseEntity.ok(pharmacyService.getLowStockAlerts());
    }

    @PostMapping("/inventory/{itemId}/receive")
    @PreAuthorize("hasAnyRole('PHARMACIST', 'ADMIN')")
    public ResponseEntity<InventoryItem> receiveStock(
            @PathVariable Long itemId,
            @RequestBody Map<String, Object> payload) {
        
        int quantity = (Integer) payload.get("quantity");
        String batchNumber = (String) payload.get("batchNumber");
        String expiryStr = (String) payload.get("expiryDate");
        LocalDate expiryDate = expiryStr != null ? LocalDate.parse(expiryStr) : null;
        
        return ResponseEntity.ok(pharmacyService.receiveStock(itemId, quantity, batchNumber, expiryDate));
    }
}
// Force IDE refresh
