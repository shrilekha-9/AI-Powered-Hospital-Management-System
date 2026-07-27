package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/admin/stats/advanced")
@RequiredArgsConstructor
public class AdminAdvancedStatsController {

    private final AdminDashboardService adminDashboardService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getAdvancedAdminStats() {
        return ResponseEntity.ok(adminDashboardService.getAdvancedStats());
    }
}
