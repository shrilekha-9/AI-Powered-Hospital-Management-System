package com.github.anjalin.hospitalManagement.security;

import com.github.anjalin.hospitalManagement.entity.type.PermissionType;
import com.github.anjalin.hospitalManagement.entity.type.RoleType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.github.anjalin.hospitalManagement.entity.type.PermissionType.*;
import static com.github.anjalin.hospitalManagement.entity.type.RoleType.*;

public class RolePermissionMapping {

    private static final Map<RoleType, Set<PermissionType>> map = Map.ofEntries(
            Map.entry(PATIENT, Set.of(PATIENT_READ, APPOINTMENT_READ, APPOINTMENT_WRITE, BILLING_READ)),
            Map.entry(DOCTOR, Set.of(APPOINTMENT_DELETE, APPOINTMENT_WRITE, APPOINTMENT_READ, PATIENT_READ, PATIENT_WRITE, LAB_READ, LAB_WRITE)),
            Map.entry(ADMIN, Set.of(PATIENT_READ, PATIENT_WRITE, APPOINTMENT_READ, APPOINTMENT_WRITE, APPOINTMENT_DELETE, USER_MANAGE, REPORT_VIEW, SYSTEM_CONFIG)),
            Map.entry(SUPER_ADMIN, Set.of(PATIENT_READ, PATIENT_WRITE, APPOINTMENT_READ, APPOINTMENT_WRITE, APPOINTMENT_DELETE, USER_MANAGE, REPORT_VIEW, SYSTEM_CONFIG, INVENTORY_READ, INVENTORY_WRITE, LAB_READ, LAB_WRITE, BILLING_READ, BILLING_WRITE, EMERGENCY_READ, EMERGENCY_WRITE)),
            Map.entry(HOSPITAL_OWNER, Set.of(REPORT_VIEW, BILLING_READ, SYSTEM_CONFIG)),
            Map.entry(HOSPITAL_ADMIN, Set.of(PATIENT_READ, PATIENT_WRITE, APPOINTMENT_READ, APPOINTMENT_WRITE, APPOINTMENT_DELETE, USER_MANAGE, REPORT_VIEW, INVENTORY_READ, INVENTORY_WRITE, BILLING_READ)),
            Map.entry(RECEPTIONIST, Set.of(PATIENT_READ, PATIENT_WRITE, APPOINTMENT_READ, APPOINTMENT_WRITE, BILLING_READ, EMERGENCY_READ)),
            Map.entry(NURSE, Set.of(PATIENT_READ, PATIENT_WRITE, APPOINTMENT_READ, EMERGENCY_READ, EMERGENCY_WRITE)),
            Map.entry(LAB_TECHNICIAN, Set.of(LAB_READ, LAB_WRITE, PATIENT_READ)),
            Map.entry(PHARMACIST, Set.of(INVENTORY_READ, INVENTORY_WRITE, PATIENT_READ)),
            Map.entry(INSURANCE_STAFF, Set.of(PATIENT_READ, BILLING_READ, BILLING_WRITE)),
            Map.entry(ACCOUNTANT, Set.of(BILLING_READ, BILLING_WRITE, REPORT_VIEW))
    );

    public static Set<SimpleGrantedAuthority> getAuthoritiesForRole(RoleType role) {
        return map.get(role).stream()
                .map(permission -> new SimpleGrantedAuthority(permission.getPermission()))
                .collect(Collectors.toSet());
    }
}
