package com.github.anjalin.hospitalManagement.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PrescriptionRequestDto {
    @NotBlank(message = "Medication name is required")
    private String medicationName;
    
    @NotBlank(message = "Dosage is required")
    private String dosage;
    
    private String instructions;
    
    private String notes;
    private String digitalSignature;
}
