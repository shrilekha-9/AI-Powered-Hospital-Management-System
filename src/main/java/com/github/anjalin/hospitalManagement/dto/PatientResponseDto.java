package com.github.anjalin.hospitalManagement.dto;

import com.github.anjalin.hospitalManagement.entity.type.BloodGroupType;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PatientResponseDto {
    private Long id;
    private String name;
    private String email;
    private String gender;
    private LocalDate birthDate;
    private BloodGroupType bloodGroup;

    // Added InsuranceResponseDto to map the nested insurance details
    private InsuranceResponseDto insurance;
    private java.util.List<AppointmentResponseDto> appointments;
    
    private String phone;
    private String address;
    private String emergencyContact;
    
    private MedicalProfileResponseDto medicalProfile;
}