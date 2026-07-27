package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.LabOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LabOrderRepository extends JpaRepository<LabOrder, Long> {
    List<LabOrder> findByClinicalRecordId(Long clinicalRecordId);
    List<LabOrder> findByClinicalRecord_Patient_Id(Long patientId);
    
    long countByStatus(String status);
    
    @org.springframework.data.jpa.repository.Query("SELECT COUNT(l) FROM LabOrder l WHERE l.clinicalRecord.doctor.user.id = :doctorId AND l.status = :status")
    long countByDoctorIdAndStatus(@org.springframework.data.repository.query.Param("doctorId") Long doctorId, @org.springframework.data.repository.query.Param("status") String status);
}
