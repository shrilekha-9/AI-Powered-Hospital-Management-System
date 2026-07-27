package com.github.anjalin.hospitalManagement.service.impl;

import com.github.anjalin.hospitalManagement.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class EmailNotificationServiceImpl implements NotificationService {

    @Override
    public void notifyUser(Long userId, String message) {
        // Stub for SendGrid/SMTP email integration
        log.info("Sending EMAIL to user ID {}: {}", userId, message);
    }
}
