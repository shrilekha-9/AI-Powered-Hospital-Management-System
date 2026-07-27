package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByClinicalRecordPatientId(Long patientId);    
    @Query("SELECT COUNT(p) FROM Prescription p WHERE p.prescribedDate BETWEEN :start AND :end")
    long countByPrescribedDateBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(p) FROM Prescription p WHERE p.clinicalRecord.doctor.user.id = :doctorId AND p.prescribedDate BETWEEN :start AND :end")
    long countByDoctorIdAndPrescribedDateBetween(@Param("doctorId") Long doctorId, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
