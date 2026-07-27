package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Invoice;
import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import com.github.anjalin.hospitalManagement.entity.Document;
import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.repository.ClinicalRecordRepository;
import com.github.anjalin.hospitalManagement.repository.DocumentRepository;
import com.github.anjalin.hospitalManagement.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.github.anjalin.hospitalManagement.repository.AppointmentRepository;
import com.github.anjalin.hospitalManagement.repository.PrescriptionRepository;
import com.github.anjalin.hospitalManagement.repository.VitalSignRepository;
import com.github.anjalin.hospitalManagement.repository.LabOrderRepository;
import java.util.HashMap;
import java.util.Map;

import java.util.List;

@RestController
@RequestMapping("/patient-portal")
@RequiredArgsConstructor
public class PatientPortalController {

    private final ClinicalRecordRepository clinicalRecordRepository;
    private final DocumentRepository documentRepository;
    private final InvoiceRepository invoiceRepository;
    private final AppointmentRepository appointmentRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final VitalSignRepository vitalSignRepository;
    private final LabOrderRepository labOrderRepository;

    private final com.github.anjalin.hospitalManagement.repository.VaccinationRepository vaccinationRepository;
    private final com.github.anjalin.hospitalManagement.repository.SecureMessageRepository secureMessageRepository;

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<Map<String, Object>> getPatientDashboard() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long patientId = currentUser.getId();

        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("appointments", appointmentRepository.findByPatient_IdOrderByAppointmentTimeDesc(patientId));
        dashboard.put("prescriptions", prescriptionRepository.findByClinicalRecordPatientId(patientId));
        dashboard.put("vitals", vitalSignRepository.findByPatient_IdOrderByRecordedAtAsc(patientId));
        dashboard.put("labOrders", labOrderRepository.findByClinicalRecord_Patient_Id(patientId));
        dashboard.put("invoices", invoiceRepository.findByPatientId(patientId));
        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/records")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<ClinicalRecord>> getMyClinicalRecords() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long patientId = currentUser.getId();
        return ResponseEntity.ok(clinicalRecordRepository.findByPatientId(patientId));
    }

    @GetMapping("/documents")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<Document>> getMyDocuments() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long patientId = currentUser.getId();
        return ResponseEntity.ok(documentRepository.findByPatientId(patientId));
    }

    @GetMapping("/invoices")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<Invoice>> getMyInvoices() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long patientId = currentUser.getId();
        return ResponseEntity.ok(invoiceRepository.findByPatientId(patientId));
    }

    @GetMapping("/vaccinations")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.entity.Vaccination>> getMyVaccinations() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(vaccinationRepository.findByPatient_IdOrderByAdministeredDateDesc(currentUser.getId()));
    }

    @GetMapping("/messages")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<List<com.github.anjalin.hospitalManagement.entity.SecureMessage>> getMyMessages() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(secureMessageRepository.findBySenderIdOrReceiverIdOrderBySentAtDesc(currentUser.getId(), currentUser.getId()));
    }
}
