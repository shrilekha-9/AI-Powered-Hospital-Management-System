package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "secure_message")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SecureMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User sender;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User receiver;

    @Column(nullable = false, length = 1000)
    private String content;

    private boolean isRead;

    private String messageType; // GENERAL, PRESCRIPTION_REFILL, LAB_RESULT_INQUIRY

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime sentAt;
}
