package com.github.anjalin.hospitalManagement.security;

import com.github.anjalin.hospitalManagement.dto.LoginRequestDto;
import com.github.anjalin.hospitalManagement.dto.LoginResponseDto;
import com.github.anjalin.hospitalManagement.dto.SignUpRequestDto;
import com.github.anjalin.hospitalManagement.dto.SignupResponseDto;
import com.github.anjalin.hospitalManagement.entity.Doctor;
import com.github.anjalin.hospitalManagement.entity.Patient;
import com.github.anjalin.hospitalManagement.entity.User;
import com.github.anjalin.hospitalManagement.entity.type.AuthProviderType;
import com.github.anjalin.hospitalManagement.entity.type.RoleType;
import com.github.anjalin.hospitalManagement.repository.DoctorRepository;
import com.github.anjalin.hospitalManagement.repository.PatientRepository;
import com.github.anjalin.hospitalManagement.repository.UserRepository;
import jakarta.transaction.Transactional;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final AuthUtil authUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public void changePassword(String username, com.github.anjalin.hospitalManagement.dto.ChangePasswordDto dto) {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));
            
        if (!passwordEncoder.matches(dto.getOldPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Incorrect old password");
        }
        
        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        userRepository.save(user);
    }

    public LoginResponseDto login(LoginRequestDto loginRequestDto) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequestDto.getUsername(), loginRequestDto.getPassword())
        );

        User user = (User) authentication.getPrincipal();

        String token = authUtil.generateAccessToken(user);

        String role = user.getRoles().iterator().next().name();
        return new LoginResponseDto(token, user.getId(), role);
    }

    @SuppressWarnings("null")
    private User signUpInternal(SignUpRequestDto signupRequestDto, AuthProviderType authProviderType, String providerId) {
        User user = userRepository.findByUsername(signupRequestDto.getUsername()).orElse(null);

        if(user != null) throw new IllegalArgumentException("User already exists");
        
        Set<RoleType> userRoles = (signupRequestDto.getRoles() != null && !signupRequestDto.getRoles().isEmpty()) 
                ? signupRequestDto.getRoles() 
                : Set.of(RoleType.PATIENT);

        User newUser = User.builder()
                .username(signupRequestDto.getUsername())
                .providerId(providerId)
                .providerType(authProviderType)
                .roles(userRoles)
                .build();

        if(authProviderType == AuthProviderType.EMAIL) {
            newUser.setPassword(passwordEncoder.encode(signupRequestDto.getPassword()));
        }

        newUser = userRepository.save(newUser);

        if (userRoles.contains(RoleType.PATIENT)) {
            Patient patient = Patient.builder()
                    .name(signupRequestDto.getName())
                    .email(signupRequestDto.getUsername())
                    .birthDate(signupRequestDto.getBirthDate())
                    .gender(signupRequestDto.getGender())
                    .bloodGroup(signupRequestDto.getBloodGroup())
                    .user(newUser)
                    .build();
            patientRepository.save(patient);
        } else if (userRoles.contains(RoleType.DOCTOR)) {
            Doctor doctor = Doctor.builder()
                    .name(signupRequestDto.getName())
                    .specialization(signupRequestDto.getSpecialization() != null && !signupRequestDto.getSpecialization().isEmpty() ? signupRequestDto.getSpecialization() : "General")
                    .email(signupRequestDto.getUsername())
                    .user(newUser)
                    .build();
            doctorRepository.save(doctor);
        }

       return newUser;
    }

    // login controller
    @Transactional
    public SignupResponseDto signup(SignUpRequestDto signupRequestDto) {
        User user = signUpInternal(signupRequestDto, AuthProviderType.EMAIL, null);
        return new SignupResponseDto(user.getId(), user.getUsername());
    }

    @Transactional
    public ResponseEntity<LoginResponseDto> handleOAuth2LoginRequest(OAuth2User oAuth2User, String registrationId) {
        AuthProviderType providerType = authUtil.getProviderTypeFromRegistrationId(registrationId);
        String providerId = authUtil.determineProviderIdFromOAuth2User(oAuth2User, registrationId);

        User user = userRepository.findByProviderIdAndProviderType(providerId, providerType).orElse(null);
        String email = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");

        User emailUser = userRepository.findByUsername(email).orElse(null);

        if(user == null && emailUser == null) {
            // signup flow:
            String username = authUtil.determineUsernameFromOAuth2User(oAuth2User, registrationId, providerId);
            user = signUpInternal(new SignUpRequestDto(username, null, name, Set.of(RoleType.PATIENT), null, null, null, null), providerType, providerId);
        } else if(user != null) {
            if(email != null && !email.isBlank() && !email.equals(user.getUsername())) {
                user.setUsername(email);
                userRepository.save(user);
            }
        } else {
            throw new BadCredentialsException("This email is already registered with provider "+emailUser.getProviderType());
        }

        LoginResponseDto loginResponseDto = new LoginResponseDto(authUtil.generateAccessToken(user), user.getId(), user.getRoles().iterator().next().name());
        return ResponseEntity.ok(loginResponseDto);
    }
}


















