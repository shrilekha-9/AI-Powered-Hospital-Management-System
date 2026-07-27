package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Admission;
import com.github.anjalin.hospitalManagement.service.AdmissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admissions")
@RequiredArgsConstructor
@SuppressWarnings("null")
public class AdmissionController {
    
    private final AdmissionService admissionService;

    @PostMapping
    public ResponseEntity<Admission> admitPatient(
            @RequestParam Long patientId,
            @RequestParam Long bedId,
            @RequestParam Long doctorId) {
        return ResponseEntity.ok(admissionService.admitPatient(patientId, bedId, doctorId));
    }

    @PostMapping("/{admissionId}/discharge")
    public ResponseEntity<Admission> dischargePatient(@PathVariable Long admissionId) {
        return ResponseEntity.ok(admissionService.dischargePatient(admissionId));
    }

    @GetMapping("/active")
    public ResponseEntity<List<Admission>> getActiveAdmissions() {
        return ResponseEntity.ok(admissionService.getActiveAdmissions());
    }
}
