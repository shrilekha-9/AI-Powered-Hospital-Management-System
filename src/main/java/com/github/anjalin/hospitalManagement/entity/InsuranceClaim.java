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
@Table(name = "insurance_claim")
public class InsuranceClaim {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id", nullable = false)
    private Invoice invoice;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "insurance_id", nullable = false)
    private Insurance insurance;

    @Column(nullable = false)
    private Double claimAmount;

    private Double approvedAmount;

    private String claimStatus; // SUBMITTED, IN_REVIEW, APPROVED, REJECTED, PARTIALLY_APPROVED

    private String remarks; // Reason for rejection or partial approval

    private LocalDateTime submissionDate;
    
    private LocalDateTime processingDate;
}
