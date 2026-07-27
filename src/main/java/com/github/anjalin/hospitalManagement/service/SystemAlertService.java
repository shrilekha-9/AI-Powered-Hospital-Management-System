package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.ActivityLog;
import com.github.anjalin.hospitalManagement.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
@SuppressWarnings("null")
public class SystemAlertService {

    private final SimpMessagingTemplate messagingTemplate;
    private final ActivityLogRepository activityLogRepository;

    public void sendEmergencyAlert(String message, String severity) {
        Map<String, String> payload = Map.of(
            "type", "EMERGENCY_ALERT",
            "message", message,
            "severity", severity
        );
        messagingTemplate.convertAndSend("/topic/alerts", payload);
    }

    public void logActivity(String title, String details, String icon, String color, boolean broadcast) {
        ActivityLog log = ActivityLog.builder()
                .title(title)
                .details(details)
                .icon(icon)
                .color(color)
                .build();
        activityLogRepository.save(log);

        if (broadcast) {
            Map<String, Object> payload = Map.of(
                "type", "SYSTEM_ACTIVITY",
                "title", title,
                "details", details,
                "icon", icon,
                "color", color
            );
            messagingTemplate.convertAndSend("/topic/activity", payload);
        }
    }
}
