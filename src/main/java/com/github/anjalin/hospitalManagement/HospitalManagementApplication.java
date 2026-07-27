package com.github.anjalin.hospitalManagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

// Add this annotation to the class level
@EnableAsync
@SpringBootApplication
@EnableJpaAuditing(auditorAwareRef = "auditorProvider")
public class HospitalManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(HospitalManagementApplication.class, args);
    }
}
