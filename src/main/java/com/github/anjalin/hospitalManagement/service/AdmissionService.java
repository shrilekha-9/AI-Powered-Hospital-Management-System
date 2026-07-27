package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.Admission;
import com.github.anjalin.hospitalManagement.entity.Bed;
import com.github.anjalin.hospitalManagement.entity.Doctor;
import com.github.anjalin.hospitalManagement.entity.Patient;
import com.github.anjalin.hospitalManagement.entity.type.AdmissionStatus;
import com.github.anjalin.hospitalManagement.entity.type.BedStatus;
import com.github.anjalin.hospitalManagement.repository.AdmissionRepository;
import com.github.anjalin.hospitalManagement.repository.BedRepository;
import com.github.anjalin.hospitalManagement.repository.DoctorRepository;
import com.github.anjalin.hospitalManagement.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.lang.NonNull;

@Service
@RequiredArgsConstructor
public class AdmissionService {
    private final AdmissionRepository admissionRepository;
    private final PatientRepository patientRepository;
    private final BedRepository bedRepository;
    private final DoctorRepository doctorRepository;

    @Transactional
    @SuppressWarnings("null")
    public Admission admitPatient(@NonNull Long patientId, @NonNull Long bedId, @NonNull Long doctorId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        Bed bed = bedRepository.findById(bedId)
                .orElseThrow(() -> new RuntimeException("Bed not found"));
                
        if (bed.getStatus() != BedStatus.AVAILABLE) {
            throw new RuntimeException("Bed is not available");
        }
        
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        bed.setStatus(BedStatus.OCCUPIED);
        bedRepository.save(bed);

        Admission admission = Admission.builder()
                .patient(patient)
                .bed(bed)
                .doctor(doctor)
                .status(AdmissionStatus.ADMITTED)
                .build();
                
        return admissionRepository.save(admission);
    }

    @Transactional
    public Admission dischargePatient(@NonNull Long admissionId) {
        Admission admission = admissionRepository.findById(admissionId)
                .orElseThrow(() -> new RuntimeException("Admission not found"));
                
        if (admission.getStatus() == AdmissionStatus.DISCHARGED) {
            throw new RuntimeException("Patient is already discharged");
        }

        admission.setStatus(AdmissionStatus.DISCHARGED);
        admission.setDischargeDate(LocalDateTime.now());
        
        Bed bed = admission.getBed();
        bed.setStatus(BedStatus.AVAILABLE); // Or MAINTENANCE for cleaning
        bedRepository.save(bed);
        
        return admissionRepository.save(admission);
    }

    public List<Admission> getActiveAdmissions() {
        return admissionRepository.findAll().stream()
                .filter(a -> a.getStatus() == AdmissionStatus.ADMITTED || a.getStatus() == AdmissionStatus.TRANSFERRED)
                .toList();
    }
}
