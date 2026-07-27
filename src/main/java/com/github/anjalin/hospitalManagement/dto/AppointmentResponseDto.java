package com.github.anjalin.hospitalManagement.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AppointmentResponseDto {
    private Long id;
    private LocalDateTime appointmentTime;
    private String reason;
    private DoctorResponseDto doctor;
    private String status;
    private Integer estimatedWaitTime;
    private Integer queuePosition;
    private String telemedicineLink;
//    private PatientResponseDto patient;
}
