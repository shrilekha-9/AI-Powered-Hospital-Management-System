package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Appointment;
import com.github.anjalin.hospitalManagement.entity.type.AppointmentStatus;
import com.github.anjalin.hospitalManagement.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/reception")
@RequiredArgsConstructor
@SuppressWarnings("null")
public class ReceptionController {

    private final AppointmentRepository appointmentRepository;

    @GetMapping("/queue")
    @PreAuthorize("hasAnyRole('RECEPTIONIST', 'ADMIN', 'DOCTOR')")
    public ResponseEntity<List<Appointment>> getTodayQueue() {
        // Mock returning all for demo, in reality should filter by today
        List<Appointment> all = appointmentRepository.findAll();
        List<Appointment> queue = all.stream()
                .filter(a -> a.getStatus() == AppointmentStatus.SCHEDULED || a.getStatus() == AppointmentStatus.WAITLIST)
                .toList();
        return ResponseEntity.ok(queue);
    }

    @PatchMapping("/appointments/{id}/check-in")
    @PreAuthorize("hasAnyRole('RECEPTIONIST', 'ADMIN')")
    public ResponseEntity<Appointment> checkInPatient(@PathVariable Long id) {
        Optional<Appointment> opt = appointmentRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        
        Appointment a = opt.get();
        a.setStatus(AppointmentStatus.WAITLIST); // Can represent checked-in
        
        // Simple queue logic simulation
        List<Appointment> all = appointmentRepository.findAll();
        long inQueue = all.stream().filter(app -> app.getStatus() == AppointmentStatus.WAITLIST).count();
        a.setQueuePosition((int) inQueue + 1);
        a.setEstimatedWaitTime(a.getQueuePosition() * 15); // 15 mins per patient

        return ResponseEntity.ok(appointmentRepository.save(a));
    }

    @PatchMapping("/appointments/{id}/complete")
    @PreAuthorize("hasAnyRole('RECEPTIONIST', 'ADMIN', 'DOCTOR')")
    public ResponseEntity<Appointment> completeAppointment(@PathVariable Long id) {
        Optional<Appointment> opt = appointmentRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        
        Appointment a = opt.get();
        a.setStatus(AppointmentStatus.COMPLETED);
        a.setQueuePosition(null);
        a.setEstimatedWaitTime(null);
        return ResponseEntity.ok(appointmentRepository.save(a));
    }
}
