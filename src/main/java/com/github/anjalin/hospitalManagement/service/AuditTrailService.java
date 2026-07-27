package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.AuditLog;
import com.github.anjalin.hospitalManagement.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuditTrailService {
    
    private final AuditLogRepository auditLogRepository;

    public void logAction(String action, String entityType, Long entityId, String details) {
        String username = "system"; // Default if not authenticated
        if (SecurityContextHolder.getContext().getAuthentication() != null) {
            username = SecurityContextHolder.getContext().getAuthentication().getName();
        }

        AuditLog log = AuditLog.builder()
                .username(username)
                .action(action)
                .entityType(entityType)
                .entityId(entityId)
                .details(details)
                .timestamp(LocalDateTime.now())
                .build();
                
        auditLogRepository.save(java.util.Objects.requireNonNull(log));
    }
}
