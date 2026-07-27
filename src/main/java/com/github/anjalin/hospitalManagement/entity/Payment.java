package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "payment")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id", nullable = false)
    private Invoice invoice;

    @Column(nullable = false)
    private Double amount;

    private String paymentMethod; // CASH, CARD, ONLINE, INSURANCE

    private String transactionId; // From gateway e.g. Stripe/Razorpay

    private String status; // SUCCESS, FAILED, PENDING, REFUNDED

    private LocalDateTime paymentDate;
}
