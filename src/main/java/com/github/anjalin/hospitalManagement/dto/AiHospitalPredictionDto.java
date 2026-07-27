package com.github.anjalin.hospitalManagement.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiHospitalPredictionDto {
    private List<String> stockAlerts;
    private List<String> surgePredictions;
}
