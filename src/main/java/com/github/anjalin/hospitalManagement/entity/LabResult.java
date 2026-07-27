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
@Table(name = "lab_result")
public class LabResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lab_order_id", nullable = false)
    private LabOrder labOrder;

    @Column(columnDefinition = "TEXT")
    private String resultDetails;

    private String status; // NORMAL, ABNORMAL

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id")
    private Document document; // Linked PDF report

    private LocalDateTime resultDate;
    
    @Column(columnDefinition = "TEXT")
    private String hl7Payload; // Store raw HL7 messages
    
    @Column(nullable = false)
    @Builder.Default
    private String processingStatus = "PENDING"; // PENDING, PROCESSING, COMPLETED, ERROR
}
// Force IDE refresh
