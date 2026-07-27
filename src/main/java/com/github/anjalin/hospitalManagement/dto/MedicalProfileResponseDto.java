package com.github.anjalin.hospitalManagement.dto;

import lombok.Data;
import java.util.List;

@Data
public class MedicalProfileResponseDto {
    private Long id;
    private List<String> allergies;
    private List<String> chronicConditions;
    private String pastMedicalHistory;
    private String familyMedicalHistory;
    private List<String> vaccinationRecords;
    private Double height;
    private Double weight;
    private Double bmi;
    private List<String> currentMedications;
}
