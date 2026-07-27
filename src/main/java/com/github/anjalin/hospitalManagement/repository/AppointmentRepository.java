package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.github.anjalin.hospitalManagement.entity.type.AppointmentStatus;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    @Query("SELECT a FROM Appointment a WHERE a.doctor.user.id = :doctorId AND " +
           "(:status IS NULL OR a.status = :status) AND " +
           "(:startDate IS NULL OR a.appointmentTime >= :startDate) AND " +
           "(:endDate IS NULL OR a.appointmentTime < :endDate) ORDER BY a.appointmentTime ASC")
    List<Appointment> findDoctorQueue(@Param("doctorId") Long doctorId, 
                                      @Param("status") com.github.anjalin.hospitalManagement.entity.type.AppointmentStatus status,
                                      @Param("startDate") LocalDateTime startDate,
                                      @Param("endDate") LocalDateTime endDate);
    
    List<Appointment> findByDoctorId(Long doctorId);    
    long countByAppointmentTimeBetween(LocalDateTime start, LocalDateTime end);
    
    @Query("SELECT a FROM Appointment a WHERE a.status = :status AND a.appointmentTime BETWEEN :start AND :end")
    List<Appointment> findByStatusAndAppointmentTimeBetween(@Param("status") AppointmentStatus status, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    List<Appointment> findByDoctor_User_IdAndAppointmentTimeBetween(Long doctorId, LocalDateTime start, LocalDateTime end);
    List<Appointment> findByPatient_IdOrderByAppointmentTimeDesc(Long patientId);
}