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
@Table(name = "referral")
public class Referral {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinical_record_id", nullable = false)
    private ClinicalRecord clinicalRecord;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "referred_to_doctor_id")
    private Doctor referredToDoctor; // Optional, could refer to department instead

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "referred_to_department_id")
    private Department referredToDepartment;

    @Column(length = 500)
    private String reason;

    private String status; // PENDING, ACCEPTED, COMPLETED

    private LocalDateTime referralDate;
}
