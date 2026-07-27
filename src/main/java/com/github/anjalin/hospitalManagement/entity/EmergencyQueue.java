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
@Table(name = "emergency_queue")
public class EmergencyQueue {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Patient patient;

    private String patientName;
    private String reportedSymptoms;
    
    private String location;
    private boolean requiresAmbulance;
    private String ambulanceStatus;

    @Column(nullable = false)
    private String severityLevel;

    @Column(nullable = false)
    @Builder.Default
    private String status = "PENDING";

    private LocalDateTime reportedAt;
    
    @PrePersist
    protected void onCreate() {
        reportedAt = LocalDateTime.now();
    }
}
