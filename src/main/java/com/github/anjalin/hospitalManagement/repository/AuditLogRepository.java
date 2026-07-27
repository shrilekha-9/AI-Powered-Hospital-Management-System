package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findByUsername(String username);
    List<AuditLog> findByEntityTypeAndEntityId(String entityType, Long entityId);
}
