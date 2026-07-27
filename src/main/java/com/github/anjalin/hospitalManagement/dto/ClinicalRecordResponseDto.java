package com.github.anjalin.hospitalManagement.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ClinicalRecordResponseDto {
    private Long id;
    private Long patientId;
    private String doctorName;
    private LocalDateTime recordDate;
    private String symptoms;
    private String diagnosis;
    private String vitalsSnapshot;
}
