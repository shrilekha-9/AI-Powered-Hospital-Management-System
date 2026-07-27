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
@Table(name = "lab_order")
public class LabOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinical_record_id")
    private ClinicalRecord clinicalRecord;

    @Column(nullable = false)
    private String testName;

    private String priority; // ROUTINE, URGENT

    private String status; // PENDING, COMPLETED, CANCELLED

    private LocalDateTime orderDate;

    @OneToOne(mappedBy = "labOrder", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private LabResult labResult;
}
