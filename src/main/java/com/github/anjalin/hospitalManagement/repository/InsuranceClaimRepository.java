package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.InsuranceClaim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InsuranceClaimRepository extends JpaRepository<InsuranceClaim, Long> {
    long countByClaimStatus(String status);
}
