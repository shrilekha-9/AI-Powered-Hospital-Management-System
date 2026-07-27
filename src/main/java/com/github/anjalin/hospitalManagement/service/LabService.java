package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.LabResult;
import com.github.anjalin.hospitalManagement.repository.LabResultRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LabService {

    private final LabResultRepository labResultRepository;
    private final List<NotificationService> notificationServices;

    public List<LabResult> getAllResults() {
        return labResultRepository.findAll();
    }

    public List<com.github.anjalin.hospitalManagement.entity.LabOrder> getPendingOrders() {
        return labResultRepository.findAll().stream()
            .map(r -> r.getLabOrder())
            .filter(order -> order != null && "PENDING".equalsIgnoreCase(order.getStatus()))
            .toList();
    }

    @Transactional
    public LabResult uploadResult(Long resultId, String resultDetails, String hl7Payload, String status) {
        if (resultId == null) {
            throw new IllegalArgumentException("Result ID cannot be null");
        }
        
        LabResult result = labResultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("Lab result not found"));

        if (resultDetails != null) result.setResultDetails(resultDetails);
        if (hl7Payload != null) result.setHl7Payload(hl7Payload);
        if (status != null) result.setStatus(status);
        
        result.setProcessingStatus("COMPLETED");
        result.setResultDate(java.time.LocalDateTime.now());
        
        LabResult saved = labResultRepository.save(result);
        
        // Notify doctor that results are ready
        if (saved.getLabOrder() != null && saved.getLabOrder().getClinicalRecord() != null && saved.getLabOrder().getClinicalRecord().getDoctor() != null) {
             for (NotificationService notificationService : notificationServices) {
                  notificationService.notifyUser(saved.getLabOrder().getClinicalRecord().getDoctor().getUser().getId(), "Lab results are ready for order #" + saved.getLabOrder().getId());
             }
        }
        
        return saved;
    }
}
// Force IDE refresh
