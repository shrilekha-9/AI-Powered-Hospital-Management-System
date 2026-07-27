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
@Table(name = "prescription")
public class Prescription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinical_record_id")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private ClinicalRecord clinicalRecord;

    @Column(nullable = false)
    private String medicationName;

    @Column(nullable = false)
    private String dosage;

    @Column(nullable = false)
    private String instructions;

    @Column(nullable = false)
    @Builder.Default
    private boolean active = true;

    @Column
    @Builder.Default
    private String status = "PENDING"; // PENDING, FULFILLED, CANCELLED

    private LocalDateTime prescribedDate;

    @Column(length = 500)
    private String digitalSignature;

    @Column(columnDefinition = "TEXT")
    private String notes;
}
