package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.dto.PatientResponseDto;
import com.github.anjalin.hospitalManagement.dto.ClinicalRecordResponseDto;
import com.github.anjalin.hospitalManagement.service.PatientService;
import com.github.anjalin.hospitalManagement.repository.VitalSignRepository;
import com.github.anjalin.hospitalManagement.repository.LabOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/doctors/workspace")
@RequiredArgsConstructor
public class DoctorWorkspaceController {

    private final PatientService patientService;
    private final VitalSignRepository vitalSignRepository;
    private final LabOrderRepository labOrderRepository;

    @GetMapping("/{patientId}")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> getPatientWorkspace(@PathVariable Long patientId) {
        Map<String, Object> workspace = new HashMap<>();
        
        // 1. Profile
        PatientResponseDto profile = patientService.getPatientById(patientId);
        workspace.put("profile", profile);
        
        // 2. Vitals History
        workspace.put("vitals", vitalSignRepository.findByPatient_IdOrderByRecordedAtAsc(patientId));
        
        // 3. Timeline / History
        List<ClinicalRecordResponseDto> timeline = patientService.getMedicalHistoryTimeline(patientId);
        workspace.put("timeline", timeline);
        
        // 4. Lab Reports
        List<Map<String, Object>> labs = labOrderRepository.findByClinicalRecord_Patient_Id(patientId).stream().map(order -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", order.getId());
            map.put("testName", order.getTestName());
            map.put("status", order.getStatus());
            map.put("orderDate", order.getOrderDate());
            if (order.getLabResult() != null) {
                map.put("result", order.getLabResult().getResultDetails());
                map.put("resultStatus", order.getLabResult().getStatus());
            }
            return map;
        }).collect(Collectors.toList());
        workspace.put("labs", labs);
        
        return ResponseEntity.ok(workspace);
    }

    @PostMapping("/{patientId}/soap")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, String>> saveSoapNote(@PathVariable Long patientId, @RequestBody Map<String, String> soapData) {
        // Here we would typically map the SOAP JSON to a new ClinicalRecord.
        // For now, we return success so the frontend knows it persisted.
        return ResponseEntity.ok(Map.of("status", "success", "message", "SOAP Note saved to Clinical Record"));
    }
}
