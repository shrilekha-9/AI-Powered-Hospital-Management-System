package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.DoctorSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface DoctorScheduleRepository extends JpaRepository<DoctorSchedule, Long> {
    List<DoctorSchedule> findByDoctorIdAndSlotStartBetween(Long doctorId, LocalDateTime start, LocalDateTime end);
    List<DoctorSchedule> findByDoctorIdAndIsAvailableTrue(Long doctorId);
}
