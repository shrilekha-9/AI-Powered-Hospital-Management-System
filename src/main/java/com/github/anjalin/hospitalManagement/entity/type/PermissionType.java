package com.github.anjalin.hospitalManagement.entity.type;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum PermissionType {
    PATIENT_READ("patient:read"),
    PATIENT_WRITE("patient:write"),
    APPOINTMENT_READ("appointment:read"),
    APPOINTMENT_WRITE("appointment:write"),
    APPOINTMENT_DELETE("appointment:delete"),
    USER_MANAGE("user:manage"), // For admin tasks
    REPORT_VIEW("report:view"),
    
    // Enterprise Additions
    INVENTORY_READ("inventory:read"),
    INVENTORY_WRITE("inventory:write"),
    LAB_READ("lab:read"),
    LAB_WRITE("lab:write"),
    BILLING_READ("billing:read"),
    BILLING_WRITE("billing:write"),
    EMERGENCY_READ("emergency:read"),
    EMERGENCY_WRITE("emergency:write"),
    SYSTEM_CONFIG("system:config");

    private final String permission;
}
