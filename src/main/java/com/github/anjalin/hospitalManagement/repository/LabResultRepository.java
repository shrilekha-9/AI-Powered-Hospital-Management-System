package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.LabResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LabResultRepository extends JpaRepository<LabResult, Long> {
}
