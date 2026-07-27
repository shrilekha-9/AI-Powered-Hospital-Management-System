package com.github.anjalin.hospitalManagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.ai.chat.client.ChatClient;
import java.util.Map;
import java.util.HashMap;
import java.util.List;
import java.util.Arrays;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/ai/clinical-assistant")
@Slf4j
public class AiClinicalAssistantController {

    private final ChatClient chatClient;
    private final ObjectMapper objectMapper;

    public AiClinicalAssistantController(ChatClient.Builder builder, ObjectMapper objectMapper) {
        this.chatClient = builder.build();
        this.objectMapper = objectMapper;
    }

    @PostMapping
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> getClinicalAssistance(@RequestBody Map<String, String> request) {
        String symptoms = request.get("symptoms");
        
        String prompt = "You are an expert AI clinical assistant. Analyze the following patient symptoms: '" + symptoms + "'. "
                + "Provide a structured JSON response containing: "
                + "'diseases' (array of strings with confidence %), "
                + "'recommendedTests' (array of strings), "
                + "'suggestedMedicines' (array of strings), "
                + "'emergencyLevel' (String: Low, Medium, High, Critical), "
                + "'specialistReferral' (String), "
                + "'medicalAdvice' (String). "
                + "Return ONLY valid JSON.";

        try {
            String aiResponse = chatClient.prompt().user(prompt).call().content();
            
            if (aiResponse == null) {
                throw new RuntimeException("AI response is null");
            }
            
            // Clean up response if wrapped in markdown
            if (aiResponse.startsWith("```json")) {
                aiResponse = aiResponse.substring(7);
            }
            if (aiResponse.startsWith("```")) {
                aiResponse = aiResponse.substring(3);
            }
            if (aiResponse.endsWith("```")) {
                aiResponse = aiResponse.substring(0, aiResponse.length() - 3);
            }
            
            Map<String, Object> responseMap = objectMapper.readValue(aiResponse.trim(), new com.fasterxml.jackson.core.type.TypeReference<Map<String, Object>>() {});
            return ResponseEntity.ok(responseMap);
        } catch (Exception e) {
            log.error("AI Clinical Assistant failed", e);
            // Fallback response
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("diseases", Arrays.asList("Unable to determine (AI Service Error)"));
            fallback.put("recommendedTests", Arrays.asList("Consult physician"));
            fallback.put("suggestedMedicines", Arrays.asList("None"));
            fallback.put("emergencyLevel", "Unknown");
            fallback.put("specialistReferral", "General Physician");
            fallback.put("medicalAdvice", "Please evaluate the patient manually. AI service is currently unavailable.");
            return ResponseEntity.ok(fallback);
        }
    }

    @PostMapping("/drug-interactions")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> checkDrugInteractions(@RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<String> medications = (List<String>) request.get("medications");
            @SuppressWarnings("unchecked")
            List<String> allergies = (List<String>) request.get("allergies");

            String validMedsStr = medications != null ? String.join(", ", medications) : "None";
            String validAllergiesStr = allergies != null ? String.join(", ", allergies) : "None";

            String systemPrompt = String.format(
                    "You are a clinical pharmacologist AI. Analyze the following proposed medications: [%s] for a patient with these known allergies: [%s]. " +
                            "Return a structured JSON response containing: " +
                            "1) 'hasInteraction': boolean (true if any dangerous interaction or allergy exists). " +
                            "2) 'severity': (NONE, LOW, MODERATE, HIGH, CONTRAINDICATED). " +
                            "3) 'warnings': Array of strings describing specific interactions or allergy risks. " +
                            "4) 'recommendation': A brief suggestion for an alternative if needed.",
                    validMedsStr, validAllergiesStr
            );

            Map<String, Object> response = this.chatClient.prompt()
                    .system(java.util.Objects.requireNonNull(systemPrompt))
                    .user("Check these medications for interactions.")
                    .call()
                    .entity(new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {});

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            log.error("Error during drug interaction analysis", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to analyze drug interactions: " + e.getMessage());
            return ResponseEntity.status(500).body(errorResponse);
        }
    }

    @PostMapping("/generate-soap")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> generateSoapNote(@RequestBody Map<String, String> request) {
        try {
            String transcript = request.get("transcript");
            String systemPrompt = "You are an expert clinical AI. Convert the following consultation transcription into a structured SOAP note. " +
                    "Return ONLY valid JSON matching this structure: { 's': 'Subjective text...', 'o': 'Objective text...', 'a': 'Assessment text...', 'p': 'Plan text...' }.";

            Map<String, Object> response = this.chatClient.prompt()
                    .system(systemPrompt)
                    .user(transcript != null ? transcript : "No transcript provided.")
                    .call()
                    .entity(new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {});

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error generating SOAP note", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to generate SOAP note: " + e.getMessage());
            return ResponseEntity.status(500).body(errorResponse);
        }
    }
}
