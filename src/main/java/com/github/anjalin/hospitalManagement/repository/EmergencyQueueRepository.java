package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.EmergencyQueue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmergencyQueueRepository extends JpaRepository<EmergencyQueue, Long> {
    List<EmergencyQueue> findByStatusOrderBySeverityLevelAscReportedAtAsc(String status);
}
