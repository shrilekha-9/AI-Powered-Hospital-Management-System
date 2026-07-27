package com.github.anjalin.hospitalManagement.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AiRiskPredictionDto {
    private String riskLevel; // e.g., "Low", "Medium", "High"
    private List<String> riskFactors;
    private List<String> recommendations;
    private Integer readmissionRiskScore; // 0-100 probability
}
