package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/stats")
@RequiredArgsConstructor
public class AdminStatsController {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;
    private final AppointmentRepository appointmentRepository;
    private final AdmissionRepository admissionRepository;
    private final InvoiceRepository invoiceRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getAdminStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalPatients", patientRepository.count());
        stats.put("totalDoctors", doctorRepository.count());
        stats.put("totalDepartments", departmentRepository.count());
        stats.put("totalAppointments", appointmentRepository.count());
        stats.put("activeAdmissions", admissionRepository.count()); // simplified
        
        // Mocking some numbers for demo purposes since we don't have complex queries ready yet
        stats.put("totalNurses", 45);
        stats.put("dischargesToday", 12);
        stats.put("emergencyCases", 8);
        stats.put("icuOccupancy", 85); // percentage
        stats.put("bedOccupancy", 72); // percentage
        stats.put("revenue", 1250000.0);
        stats.put("pendingBills", invoiceRepository.count());
        stats.put("insuranceClaims", 150);
        stats.put("criticalAlerts", 3);
        
        return ResponseEntity.ok(stats);
    }
}
