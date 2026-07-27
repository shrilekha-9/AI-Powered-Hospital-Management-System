package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "vaccination")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Vaccination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Patient patient;

    @Column(nullable = false)
    private String vaccineName;

    private String manufacturer;
    private String batchNumber;
    
    @Column(nullable = false)
    private LocalDate administeredDate;

    private LocalDate nextDueDate;
    
    private String administeredBy;
    
    private String status; // COMPLETED, SCHEDULED, OVERDUE

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
