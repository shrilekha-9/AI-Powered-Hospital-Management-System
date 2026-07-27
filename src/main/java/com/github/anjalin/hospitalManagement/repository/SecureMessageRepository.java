package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.SecureMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SecureMessageRepository extends JpaRepository<SecureMessage, Long> {
    List<SecureMessage> findBySenderIdOrReceiverIdOrderBySentAtDesc(Long senderId, Long receiverId);
}
