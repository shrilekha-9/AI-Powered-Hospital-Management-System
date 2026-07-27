package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.Admission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.github.anjalin.hospitalManagement.entity.type.AdmissionStatus;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AdmissionRepository extends JpaRepository<Admission, Long> {
    List<Admission> findByPatientId(Long patientId);
    List<Admission> findByBedId(Long bedId);    long countByStatus(AdmissionStatus status);
    long countByAdmissionDateBetween(LocalDateTime start, LocalDateTime end);
    long countByDischargeDateBetween(LocalDateTime start, LocalDateTime end);
}
