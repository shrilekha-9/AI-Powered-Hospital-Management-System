package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.service.DoctorDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/doctors/stats/advanced")
@RequiredArgsConstructor
public class DoctorAdvancedStatsController {

    private final DoctorDashboardService doctorDashboardService;

    @GetMapping
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> getAdvancedStats() {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(doctorDashboardService.getAdvancedStats(user.getId()));
    }
}
