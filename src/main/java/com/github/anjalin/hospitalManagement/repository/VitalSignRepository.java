package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.VitalSign;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VitalSignRepository extends JpaRepository<VitalSign, Long> {
    List<VitalSign> findByPatient_IdOrderByRecordedAtAsc(Long patientId);
}
