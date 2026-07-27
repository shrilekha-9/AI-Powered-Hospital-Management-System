package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.dto.AppointmentResponseDto;
import com.github.anjalin.hospitalManagement.dto.CreateAppointmentRequestDto;
import com.github.anjalin.hospitalManagement.dto.UpdateAppointmentRequestDto;
import com.github.anjalin.hospitalManagement.dto.PatientResponseDto;
import com.github.anjalin.hospitalManagement.service.AppointmentService;
import com.github.anjalin.hospitalManagement.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import com.github.anjalin.hospitalManagement.entity.VitalSign;

@RestController
@RequestMapping("/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;
    private final AppointmentService appointmentService;
    private final com.github.anjalin.hospitalManagement.repository.VitalSignRepository vitalSignRepository;
    private final com.github.anjalin.hospitalManagement.repository.NotificationRepository notificationRepository;

    @PostMapping("/appointments")
    public ResponseEntity<AppointmentResponseDto> createNewAppointment(@Valid @RequestBody CreateAppointmentRequestDto createAppointmentRequestDto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(appointmentService.createNewAppointment(createAppointmentRequestDto));
    }

    @PutMapping("/appointments/{appointmentId}")
    public ResponseEntity<AppointmentResponseDto> updateAppointment(
            @PathVariable Long appointmentId, 
            @Valid @RequestBody UpdateAppointmentRequestDto updateAppointmentRequestDto) {
        return ResponseEntity.ok(appointmentService.updateAppointment(appointmentId, updateAppointmentRequestDto));
    }

    @GetMapping("/{patientId}/profile")
    public ResponseEntity<PatientResponseDto> getPatientProfile(@PathVariable Long patientId) {
        return ResponseEntity.ok(patientService.getPatientById(patientId));
    }

    @PutMapping("/{patientId}/profile")
    public ResponseEntity<PatientResponseDto> updatePatientProfile(
            @PathVariable Long patientId, 
            @RequestBody PatientResponseDto request) {
        // Mock update logic. In reality, would map DTO to Entity and save via patientService
        return ResponseEntity.ok(request); 
    }

    @GetMapping("/{patientId}/vitals")
    public ResponseEntity<List<VitalSign>> getVitals(@PathVariable Long patientId) {
        return ResponseEntity.ok(vitalSignRepository.findByPatient_IdOrderByRecordedAtAsc(patientId));
    }

    @GetMapping("/{patientId}/notifications")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.entity.Notification>> getNotifications(@PathVariable Long patientId) {
        return ResponseEntity.ok(notificationRepository.findByPatientIdOrderByCreatedAtDesc(patientId));
    }


    @GetMapping("/{patientId}/timeline")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.dto.ClinicalRecordResponseDto>> getMedicalHistoryTimeline(@PathVariable Long patientId) {
        return ResponseEntity.ok(patientService.getMedicalHistoryTimeline(patientId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<PatientResponseDto>> getAllPatients(@RequestParam Integer pageNumber, @RequestParam Integer pageSize) {
        return ResponseEntity.ok(patientService.getAllPatients(pageNumber,pageSize));
    }

    @GetMapping("/advanced-search")
    public ResponseEntity<List<PatientResponseDto>> advancedSearch(
            @RequestParam(required = false) String searchTerm,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String insurance,
            @RequestParam(defaultValue = "0") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        return ResponseEntity.ok(patientService.advancedSearch(searchTerm, status, insurance, pageNumber, pageSize));
    }

    @GetMapping("/{name}")
    public ResponseEntity<List<PatientResponseDto>> getPatientByName(@PathVariable String name) {
        return ResponseEntity.ok(patientService.getPatientsByName(name));
    }

//    @DeleteMapping("/{patientId}")
//    public ResponseEntity<Void> deletePatient(@PathVariable Long patientId) {
//        patientService.deletePatient(patientId);
//        return ResponseEntity.noContent().build(); // Returns a standard 204 No Content status on success
//    }

}
