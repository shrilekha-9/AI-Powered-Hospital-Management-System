package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "medical_profile")
public class MedicalProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ElementCollection
    @CollectionTable(name = "patient_allergies", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "allergy")
    private List<String> allergies;

    @ElementCollection
    @CollectionTable(name = "patient_chronic_conditions", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "condition")
    private List<String> chronicConditions;

    @Column(columnDefinition = "TEXT")
    private String pastMedicalHistory;

    @Column(columnDefinition = "TEXT")
    private String familyMedicalHistory;

    @ElementCollection
    @CollectionTable(name = "patient_vaccinations", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "vaccine_name")
    private List<String> vaccinationRecords;

    private Double height; // in cm
    private Double weight; // in kg
    private Double bmi;

    @ElementCollection
    @CollectionTable(name = "patient_medications", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "medication")
    private List<String> currentMedications;
}
