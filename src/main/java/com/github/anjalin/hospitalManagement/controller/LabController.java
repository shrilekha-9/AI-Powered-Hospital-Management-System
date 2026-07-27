package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.LabResult;
import com.github.anjalin.hospitalManagement.service.LabService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

// Force IDE refresh

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/labs")
@RequiredArgsConstructor
public class LabController {

    private final LabService labService;

    @GetMapping("/results")
    @PreAuthorize("hasAnyRole('DOCTOR', 'ADMIN', 'LAB_TECH')")
    public ResponseEntity<List<LabResult>> getAllResults() {
        return ResponseEntity.ok(labService.getAllResults());
    }

    @GetMapping("/orders/pending")
    @PreAuthorize("hasAnyRole('LAB_TECH', 'ADMIN')")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.entity.LabOrder>> getPendingOrders() {
        return ResponseEntity.ok(labService.getPendingOrders());
    }

    @PostMapping("/results/{resultId}/upload")
    @PreAuthorize("hasAnyRole('LAB_TECH', 'ADMIN')")
    public ResponseEntity<LabResult> uploadLabResult(
            @PathVariable Long resultId,
            @RequestBody Map<String, Object> payload) {
        
        String resultDetails = (String) payload.get("resultDetails");
        String hl7Payload = (String) payload.get("hl7Payload");
        String status = (String) payload.get("status"); // e.g., NORMAL, ABNORMAL
        
        return ResponseEntity.ok(labService.uploadResult(resultId, resultDetails, hl7Payload, status));
    }
}
// Force IDE refresh 2
