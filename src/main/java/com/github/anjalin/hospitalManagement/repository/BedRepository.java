package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.Bed;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.github.anjalin.hospitalManagement.entity.type.BedStatus;
import java.util.List;

@Repository
public interface BedRepository extends JpaRepository<Bed, Long> {
    List<Bed> findByRoomId(Long roomId);    
    long countByStatus(BedStatus status);
    
    @Query("SELECT COUNT(b) FROM Bed b WHERE b.status = :status AND LOWER(b.room.ward.name) LIKE %:wardName%")
    long countByStatusAndWardNameContainingIgnoreCase(@Param("status") BedStatus status, @Param("wardName") String wardName);
}
