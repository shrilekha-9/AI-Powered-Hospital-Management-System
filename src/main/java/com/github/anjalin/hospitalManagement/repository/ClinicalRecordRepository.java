package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClinicalRecordRepository extends JpaRepository<ClinicalRecord, Long> {
    List<ClinicalRecord> findByPatientId(Long patientId);
    List<ClinicalRecord> findByPatientIdOrderByRecordDateDesc(Long patientId);
}
