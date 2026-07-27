package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import com.github.anjalin.hospitalManagement.entity.Prescription;
import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.repository.ClinicalRecordRepository;
import com.github.anjalin.hospitalManagement.repository.PrescriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/prescriptions")
@RequiredArgsConstructor
public class PrescriptionController {

    private final PrescriptionRepository prescriptionRepository;
    private final ClinicalRecordRepository clinicalRecordRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @GetMapping("/my-prescriptions")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<Prescription>> getMyPrescriptions() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long patientId = currentUser.getId();

        return ResponseEntity.ok(prescriptionRepository.findByClinicalRecordPatientId(patientId));
    }

    @PostMapping("/clinical-record/{recordId}")
    @PreAuthorize("hasRole('DOCTOR')")
    @SuppressWarnings("null")
    public ResponseEntity<?> addPrescription(@PathVariable Long recordId, @RequestBody com.github.anjalin.hospitalManagement.dto.PrescriptionRequestDto dto) {
        ClinicalRecord record = clinicalRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Clinical record not found"));

        Prescription prescription = Prescription.builder()
                .clinicalRecord(record)
                .medicationName(dto.getMedicationName())
                .dosage(dto.getDosage())
                .instructions(dto.getInstructions())
                .notes(dto.getNotes())
                .digitalSignature(dto.getDigitalSignature())
                .active(true)
                .prescribedDate(java.time.LocalDateTime.now())
                .build();

        prescriptionRepository.save(prescription);

        // Send a real-time WebSocket notification to the patient!
        String message = "New E-Prescription issued for " + dto.getMedicationName();
        messagingTemplate.convertAndSend("/topic/notifications/" + record.getPatient().getId(), message);
        
        return ResponseEntity.ok(prescription);
    }
}
