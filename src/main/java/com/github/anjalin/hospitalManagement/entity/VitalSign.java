package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "vital_sign")
public class VitalSign {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Patient patient;

    @Column(nullable = false)
    private String type; // e.g., BLOOD_PRESSURE, HEART_RATE, BLOOD_SUGAR, WEIGHT, BMI, SLEEP, ACTIVITY

    @Column(nullable = false)
    private String value; 

    private String unit; 

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime recordedAt;
}
