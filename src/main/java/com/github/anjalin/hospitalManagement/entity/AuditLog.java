package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "audit_log")
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String action; // e.g. CREATE_PATIENT, VIEW_RECORD, UPDATE_PRESCRIPTION

    @Column(nullable = false)
    private String entityType; // e.g. Patient, ClinicalRecord

    private Long entityId;

    @Column(columnDefinition = "TEXT")
    private String details; // e.g. JSON string of what changed

    @Column(nullable = false)
    private LocalDateTime timestamp;
}
