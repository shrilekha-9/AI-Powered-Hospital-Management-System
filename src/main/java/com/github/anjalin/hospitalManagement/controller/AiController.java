package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.dto.ClinicalNoteResponseDto;
import com.github.anjalin.hospitalManagement.dto.TriageRequestDto;
import com.github.anjalin.hospitalManagement.dto.TriageResponseDto;
import com.github.anjalin.hospitalManagement.dto.AiChatRequestDto;
import com.github.anjalin.hospitalManagement.dto.AiChatResponseDto;
import com.github.anjalin.hospitalManagement.dto.AiHospitalPredictionDto;
import com.github.anjalin.hospitalManagement.entity.Appointment;
import com.github.anjalin.hospitalManagement.repository.ClinicalRecordRepository;
import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import com.github.anjalin.hospitalManagement.dto.AiRiskPredictionDto;
import com.github.anjalin.hospitalManagement.service.AiSummarizationService;
import com.github.anjalin.hospitalManagement.service.AiTriageService;
import com.github.anjalin.hospitalManagement.service.ClinicalNoteExtractorService;
import com.github.anjalin.hospitalManagement.service.PatientHistoryRAGService;
import com.github.anjalin.hospitalManagement.service.AiRiskPredictorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiTriageService aiTriageService;
    private final PatientHistoryRAGService patientHistoryRAGService;
    private final ClinicalNoteExtractorService clinicalNoteExtractorService;
    private final AiSummarizationService aiSummarizationService;
    private final AiRiskPredictorService aiRiskPredictorService;
    private final ClinicalRecordRepository clinicalRecordRepository;
    private final org.springframework.messaging.simp.SimpMessagingTemplate messagingTemplate;
    
    private final com.github.anjalin.hospitalManagement.service.AiHealthAssistantService aiHealthAssistantService;
    private final com.github.anjalin.hospitalManagement.service.AiAnalysisService aiAnalysisService;
    private final com.github.anjalin.hospitalManagement.service.AiCommandCenterService aiCommandCenterService;

    @PostMapping("/triage")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<TriageResponseDto> getTriageRecommendation(@Valid @RequestBody TriageRequestDto requestDto) {
        TriageResponseDto recommendation = aiTriageService.analyzeSymptoms(requestDto.getSymptoms());
        
        // Critical Alert Broadcast
        if ("CRITICAL".equalsIgnoreCase(recommendation.getUrgencyLevel()) || "HIGH".equalsIgnoreCase(recommendation.getUrgencyLevel())) {
            String alertMessage = "EMERGENCY TRIAGE ALERT: Patient requires immediate attention. Department: " + recommendation.getRecommendedDepartment();
            messagingTemplate.convertAndSend("/topic/emergency-alerts", alertMessage);
        }
        
        return ResponseEntity.ok(recommendation);
    }

    @PostMapping("/chat")
    public ResponseEntity<AiChatResponseDto> chatWithAi(@RequestBody AiChatRequestDto requestDto) {
        String prompt = requestDto.getPrompt().toLowerCase();
        String reply;
        
        // Simulated AI Rule-Based Triage
        if (prompt.contains("headache") || prompt.contains("migraine")) {
            reply = "Based on your symptoms of a headache, I recommend drinking plenty of water, resting in a quiet room, and taking over-the-counter pain relief if needed. If it persists for more than 48 hours or is accompanied by vision changes, please book an appointment with a Neurologist.";
        } else if (prompt.contains("fever") || prompt.contains("chills")) {
            reply = "A fever indicates your body is fighting an infection. Please monitor your temperature. If it exceeds 103°F (39.4°C) or lasts more than 3 days, seek medical attention immediately. Would you like me to book a consultation?";
        } else if (prompt.contains("chest pain") || prompt.contains("heart")) {
            reply = "⚠️ URGENT: Chest pain can be a sign of a severe cardiac event. Please seek emergency medical assistance immediately or call your local emergency number.";
            messagingTemplate.convertAndSend("/topic/emergency-alerts", "AI CHATBOT ALERT: Patient reported chest pain and may require immediate assistance.");
        } else {
            reply = "I understand you are experiencing discomfort. While I am an AI, I suggest booking an appointment with a General Physician for a proper medical evaluation. Can I help you navigate to the booking page?";
        }
        
        return ResponseEntity.ok(new AiChatResponseDto(reply));
    }

    @GetMapping("/predictions/hospital")
    @Secured("ROLE_ADMIN")
    public ResponseEntity<AiHospitalPredictionDto> getHospitalPredictions() {
        // Simulated AI predictions
        AiHospitalPredictionDto dto = new AiHospitalPredictionDto();
        dto.setStockAlerts(List.of(
            "Paracetamol and Amoxicillin stocks are predicted to run out in 48 hours based on current prescription rates. Auto-reorder has been drafted.",
            "N95 Masks inventory dropping faster than expected. Recommend ordering 500 units."
        ));
        dto.setSurgePredictions(List.of(
            "AI models predict a 15% increase in Cardiology admissions next week due to seasonal trends. Staffing schedules have been recommended.",
            "Slight drop in Orthopedic appointments expected this weekend."
        ));
        
        return ResponseEntity.ok(dto);
    }



    @GetMapping("/patient/{patientId}/ask")
    @Secured({"ROLE_DOCTOR", "ROLE_ADMIN"})
    public ResponseEntity<String> askPatientHistory(
            @PathVariable Long patientId,
            @RequestParam String question) {

        String answer = patientHistoryRAGService.askAboutPatientHistory(patientId, question);
        return ResponseEntity.ok(answer);
    }

    @GetMapping("/patient/{patientId}/summary")
    @Secured({"ROLE_DOCTOR", "ROLE_ADMIN"})
    public ResponseEntity<String> getPatientSummary(@PathVariable Long patientId) {
        List<ClinicalRecord> records = clinicalRecordRepository.findByPatientId(patientId);
        String summary = aiSummarizationService.generateDoctorsBrief(records);
        return ResponseEntity.ok(summary);
    }

    /**
     * Extracts structured clinical data from a raw note and saves it to the appointment.
     * SECURED: Only users with the DOCTOR role can access this endpoint.
     */
    @PostMapping("/notes/extract/{appointmentId}")
    @Secured("ROLE_DOCTOR") // <-- The crucial security gate!
    public ResponseEntity<ClinicalNoteResponseDto> extractAndSaveClinicalNote(
            @PathVariable Long appointmentId,
            @RequestBody String rawDoctorNote) {

        // 1. Pass the ID and the raw text to the Service layer
        Appointment updatedAppointment = clinicalNoteExtractorService.extractAndSaveNotes(appointmentId, rawDoctorNote);

        ClinicalNoteResponseDto responseDto = new ClinicalNoteResponseDto(
                updatedAppointment.getId(),
                updatedAppointment.getSymptoms(),
                updatedAppointment.getPrescription(),
                updatedAppointment.getSummary()
        );

        return ResponseEntity.ok(responseDto);
    }

    @GetMapping("/patient/{patientId}/risk-prediction")
    @Secured({"ROLE_DOCTOR", "ROLE_ADMIN"})
    public ResponseEntity<AiRiskPredictionDto> getPatientRiskPrediction(@PathVariable Long patientId) {
        AiRiskPredictionDto prediction = aiRiskPredictorService.predictRisk(patientId);
        return ResponseEntity.ok(prediction);
    }

    @PostMapping("/health-assistant")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<java.util.Map<String, Object>> healthAssistantChat(@RequestBody java.util.Map<String, String> request) {
        String message = request.get("message");
        return ResponseEntity.ok(aiHealthAssistantService.chat(message));
    }

    @PostMapping("/summarize-record")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<java.util.Map<String, String>> summarizeRecord(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(aiAnalysisService.summarizeRecord(
                request.get("diagnosis"),
                request.get("symptoms")
        ));
    }

    @PostMapping("/explain-prescription")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<java.util.Map<String, String>> explainPrescription(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(aiAnalysisService.explainPrescription(
                request.get("medication"),
                request.get("instructions")
        ));
    }

    @GetMapping("/command-center/insights")
    @Secured("ROLE_ADMIN")
    public ResponseEntity<java.util.Map<String, Object>> getCommandCenterInsights() {
        return ResponseEntity.ok(aiCommandCenterService.getCommandCenterInsights());
    }

    @PostMapping("/lifestyle-coach")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<java.util.Map<String, String>> getLifestyleCoaching(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(aiAnalysisService.getLifestyleCoaching(request.get("profileData")));
    }

    @PostMapping("/lab-summary")
    @Secured("ROLE_PATIENT")
    public ResponseEntity<java.util.Map<String, String>> summarizeLabReport(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(aiAnalysisService.summarizeLabReport(request.get("labData")));
    }
}
