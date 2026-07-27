package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findByPatientId(Long patientId);    
    @Query("SELECT COALESCE(SUM(i.netAmount), 0) FROM Invoice i WHERE i.issueDate BETWEEN :start AND :end AND i.status = 'PAID'")
    Double sumRevenueBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COALESCE(SUM(i.netAmount), 0) FROM Invoice i WHERE i.appointment.doctor.user.id = :doctorId AND i.issueDate BETWEEN :start AND :end AND i.status = 'PAID'")
    Double sumDoctorRevenueBetween(@Param("doctorId") Long doctorId, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
