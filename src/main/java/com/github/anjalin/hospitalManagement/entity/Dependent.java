package com.github.anjalin.hospitalManagement.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "dependent")
public class Dependent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guardian_patient_id", nullable = false)
    private Patient guardian;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "dependent_patient_id", nullable = false)
    private Patient dependent;

    private String relationship; // e.g. "CHILD", "PARENT", "SPOUSE"
}
