package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.EmergencyQueue;
import com.github.anjalin.hospitalManagement.repository.EmergencyQueueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/emergency")
@RequiredArgsConstructor
@SuppressWarnings("null")
public class EmergencyController {

    private final EmergencyQueueRepository emergencyQueueRepository;

    @GetMapping("/queue")
    @PreAuthorize("hasAnyRole('ADMIN', 'DOCTOR', 'RECEPTIONIST')")
    public ResponseEntity<List<EmergencyQueue>> getActiveQueue() {
        return ResponseEntity.ok(emergencyQueueRepository.findByStatusOrderBySeverityLevelAscReportedAtAsc("PENDING"));
    }

    @PostMapping("/report")
    public ResponseEntity<EmergencyQueue> reportEmergency(@RequestBody EmergencyQueue emergencyQueue) {
        emergencyQueue.setStatus("PENDING");
        return ResponseEntity.ok(emergencyQueueRepository.save(emergencyQueue));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'DOCTOR', 'RECEPTIONIST')")
    public ResponseEntity<EmergencyQueue> updateStatus(@PathVariable Long id, @RequestBody EmergencyQueue update) {
        return emergencyQueueRepository.findById(id).map(existing -> {
            if (update.getStatus() != null) existing.setStatus(update.getStatus());
            if (update.getAmbulanceStatus() != null) existing.setAmbulanceStatus(update.getAmbulanceStatus());
            return ResponseEntity.ok(emergencyQueueRepository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }
}
