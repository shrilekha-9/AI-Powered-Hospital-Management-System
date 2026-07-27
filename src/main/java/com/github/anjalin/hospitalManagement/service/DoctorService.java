package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.dto.DoctorResponseDto;
import com.github.anjalin.hospitalManagement.dto.OnboardDoctorRequestDto;
import com.github.anjalin.hospitalManagement.entity.Doctor;
import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.entity.type.RoleType;
import com.github.anjalin.hospitalManagement.repository.DoctorRepository;
import com.github.anjalin.hospitalManagement.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import lombok.NonNull;
import java.util.Objects;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final ModelMapper modelMapper;
    private final UserRepository userRepository;

    public List<DoctorResponseDto> getAllDoctors() {
        return doctorRepository.findAll()
                .stream()
                .map(doctor -> new DoctorResponseDto(
                        doctor.getId(),
                        doctor.getName(),
                        doctor.getSpecialization(),
                        doctor.getEmail()
                ))
                .collect(Collectors.toList());
    }


    @Transactional
    public DoctorResponseDto onBoardNewDoctor(@NonNull OnboardDoctorRequestDto onBoardDoctorRequestDto) {
        long userId = Objects.requireNonNull(onBoardDoctorRequestDto.getUserId(), "UserId must not be null");
        User user = userRepository.findById(userId).orElseThrow();

        if(doctorRepository.existsById(userId)) {
            throw new IllegalArgumentException("Already a doctor");
        }

        @NonNull Doctor doctor = Doctor.builder()
                .name(onBoardDoctorRequestDto.getName())
                .specialization(onBoardDoctorRequestDto.getSpecialization())
                .user(user)
                .build();

        user.getRoles().add(RoleType.DOCTOR);

        return modelMapper.map(doctorRepository.save(Objects.requireNonNull(doctor)), DoctorResponseDto.class);
    }



    @Transactional
    public void deleteDoctor(long id) {
        if (!doctorRepository.existsById(id)) {
            throw new EntityNotFoundException("Doctor not found");
        }
        doctorRepository.deleteById(id);
    }


}
