package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.dto.AppointmentResponseDto;
import com.github.anjalin.hospitalManagement.dto.CreateAppointmentRequestDto;
import com.github.anjalin.hospitalManagement.dto.UpdateAppointmentRequestDto;
import com.github.anjalin.hospitalManagement.entity.Appointment;
import com.github.anjalin.hospitalManagement.entity.Doctor;
import com.github.anjalin.hospitalManagement.entity.Patient;
import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.repository.AppointmentRepository;
import com.github.anjalin.hospitalManagement.repository.DoctorRepository;
import com.github.anjalin.hospitalManagement.repository.DoctorScheduleRepository;
import com.github.anjalin.hospitalManagement.repository.PatientRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import com.github.anjalin.hospitalManagement.entity.type.AppointmentStatus;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final DoctorScheduleRepository doctorScheduleRepository;
    private final com.github.anjalin.hospitalManagement.repository.ClinicalRecordRepository clinicalRecordRepository;
    private final ModelMapper modelMapper;
    private final List<NotificationService> notificationServices;

    public List<AppointmentResponseDto> getAppointmentQueue(Long doctorUserId, java.time.LocalDate date, AppointmentStatus status) {
        LocalDateTime start = null;
        LocalDateTime end = null;
        if (date != null) {
            start = date.atStartOfDay();
            end = date.plusDays(1).atStartOfDay();
        }
        return appointmentRepository.findDoctorQueue(doctorUserId, status, start, end).stream()
                .map(appt -> modelMapper.map(appt, AppointmentResponseDto.class))
                .collect(Collectors.toList());
    }

    @Transactional
    @Secured("ROLE_PATIENT")
    public AppointmentResponseDto createNewAppointment(CreateAppointmentRequestDto createAppointmentRequestDto) {
        long doctorId = createAppointmentRequestDto.getDoctorId();
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        long patientId = currentUser.getId();

        Long requestedPatientId = createAppointmentRequestDto.getPatientId();
        if (requestedPatientId != null && !requestedPatientId.equals(patientId)) {
            throw new AccessDeniedException("Patients can only create appointments for themselves");
        }

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new EntityNotFoundException("Patient not found with ID: " + patientId));
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new EntityNotFoundException("Doctor not found with ID: " + doctorId));
        
        // Conflict Detection: No double booking
        LocalDateTime requestedTime = createAppointmentRequestDto.getAppointmentTime();
        LocalDateTime endTime = requestedTime.plusMinutes(30); // Assume 30 min slots
        
        boolean hasConflict = !doctorScheduleRepository
                .findByDoctorIdAndSlotStartBetween(doctorId, requestedTime.minusMinutes(29), endTime.minusMinutes(1))
                .isEmpty();
                
        if (hasConflict) {
             throw new RuntimeException("Doctor is already booked for this time slot. Please choose another time or join waitlist.");
        }
        
        Appointment appointment = Appointment.builder()
                .reason(createAppointmentRequestDto.getReason())
                .appointmentTime(requestedTime)
                .build();
                
        Long followUpId = createAppointmentRequestDto.getFollowUpToRecordId();
        if (followUpId != null) {
            com.github.anjalin.hospitalManagement.entity.ClinicalRecord record = clinicalRecordRepository.findById(followUpId)
                    .orElseThrow(() -> new EntityNotFoundException("Clinical record not found for follow up"));
            appointment.setFollowUpToRecord(record);
        }

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        patient.getAppointments().add(appointment); // to maintain consistency

        appointment = appointmentRepository.save(appointment);
        
        for (NotificationService notificationService : notificationServices) {
             notificationService.notifyUser(patient.getUser().getId(), "Your appointment is confirmed for " + requestedTime);
        }
        
        return modelMapper.map(appointment, AppointmentResponseDto.class);
    }

    @Transactional
    @Secured("ROLE_PATIENT")
    public AppointmentResponseDto updateAppointment(long appointmentId, UpdateAppointmentRequestDto updateDto) {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        long patientId = currentUser.getId();

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new EntityNotFoundException("Appointment not found with ID: " + appointmentId));

        if (!appointment.getPatient().getId().equals(patientId)) {
            throw new AccessDeniedException("Patients can only update their own appointments");
        }

        Long doctorId = appointment.getDoctor().getId();
        LocalDateTime requestedTime = updateDto.getAppointmentTime();
        LocalDateTime endTime = requestedTime.plusMinutes(30);

        boolean hasConflict = !doctorScheduleRepository
                .findByDoctorIdAndSlotStartBetween(doctorId, requestedTime.minusMinutes(29), endTime.minusMinutes(1))
                .isEmpty();

        if (hasConflict) {
             throw new RuntimeException("Doctor is already booked for this time slot. Please choose another time.");
        }

        appointment.setAppointmentTime(requestedTime);
        appointment.setReason(updateDto.getReason());
        
        appointment = appointmentRepository.save(appointment);

        for (NotificationService notificationService : notificationServices) {
             notificationService.notifyUser(patientId, "Your appointment has been updated to " + requestedTime);
        }

        return modelMapper.map(appointment, AppointmentResponseDto.class);
    }

    @Transactional
    @PreAuthorize("hasAuthority('appointment:write') or #doctorId == authentication.principal.id")
    public AppointmentResponseDto reAssignAppointmentToAnotherDoctor(long appointmentId, long doctorId) {
        Appointment appointment = appointmentRepository.findById(appointmentId).orElseThrow();
        Doctor doctor = doctorRepository.findById(doctorId).orElseThrow();

        appointment.setDoctor(doctor); // this will automatically call the update, because it is dirty

        doctor.getAppointments().add(appointment); // just for bidirectional consistency

        // Changed return type to AppointmentResponseDto and mapped the entity
        return modelMapper.map(appointment, AppointmentResponseDto.class);
    }

    @PreAuthorize("hasRole('ADMIN') OR (hasRole('DOCTOR') AND #userId == authentication.principal.id)")
    public List<AppointmentResponseDto> getAllAppointmentsOfDoctor(long userId) {
        Doctor doctor = doctorRepository.findByUserId(userId).orElseThrow();

        return doctor.getAppointments()
                .stream()
                .map(appointment -> modelMapper.map(appointment, AppointmentResponseDto.class))
                .collect(Collectors.toList());
    }
}
