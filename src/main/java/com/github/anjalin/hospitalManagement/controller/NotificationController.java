package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Notification;
import com.github.anjalin.hospitalManagement.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
@SuppressWarnings("null")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    @GetMapping
    public ResponseEntity<List<Notification>> getMyNotifications(
            @org.springframework.security.core.annotation.AuthenticationPrincipal org.springframework.security.core.userdetails.UserDetails userDetails,
            @org.springframework.beans.factory.annotation.Autowired com.github.anjalin.hospitalManagement.repository.PatientRepository patientRepository) {
        
        return patientRepository.findByUserUsername(userDetails.getUsername())
                .map(patient -> ResponseEntity.ok(notificationRepository.findAll().stream()
                        .filter(n -> n.getPatient().getId().equals(patient.getId()))
                        .toList()))
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(@PathVariable Long id) {
        Optional<Notification> opt = notificationRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        
        Notification n = opt.get();
        n.setReadStatus(true);
        return ResponseEntity.ok(notificationRepository.save(n));
    }
}
