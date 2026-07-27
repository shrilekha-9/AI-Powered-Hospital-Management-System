package com.github.anjalin.hospitalManagement.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.github.anjalin.hospitalManagement.dto.AiRiskPredictionDto;
import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import com.github.anjalin.hospitalManagement.repository.ClinicalRecordRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
public class AiRiskPredictorService {

    private final ChatClient chatClient;
    private final ClinicalRecordRepository clinicalRecordRepository;
    private final ObjectMapper objectMapper;

    public AiRiskPredictorService(ChatClient.Builder chatClientBuilder, 
                                  ClinicalRecordRepository clinicalRecordRepository,
                                  ObjectMapper objectMapper) {
        this.chatClient = chatClientBuilder.build();
        this.clinicalRecordRepository = clinicalRecordRepository;
        this.objectMapper = objectMapper;
    }

    public AiRiskPredictionDto predictRisk(Long patientId) {
        List<ClinicalRecord> history = clinicalRecordRepository.findByPatientId(patientId);

        if (history == null || history.isEmpty()) {
            throw new RuntimeException("No historical clinical records found for risk prediction.");
        }

        // Format history into text for the LLM
        String historyText = history.stream().map(record -> {
            String prescriptions = record.getPrescriptions().stream()
                    .map(p -> p.getMedicationName() + " (" + p.getDosage() + ")")
                    .collect(Collectors.joining(", "));
            
            return String.format("Date: %s | Symptoms: %s | Diagnosis: %s | Vitals: %s | Prescriptions: %s",
                    record.getRecordDate(), record.getSymptoms(), record.getDiagnosis(), 
                    record.getVitalsSnapshot(), prescriptions.isEmpty() ? "None" : prescriptions);
        }).collect(Collectors.joining("\n"));

        String systemPrompt = "You are an advanced medical AI specializing in predictive analytics. " +
                "You will be given a patient's historical clinical records including symptoms, diagnoses, vitals, and prescriptions. " +
                "Your task is to analyze this history and predict future health risks. " +
                "You must return your response ONLY as a raw JSON object with exactly the following structure (do not include Markdown wrappers like ```json):\n" +
                "{\n" +
                "  \"riskLevel\": \"Low | Medium | High\",\n" +
                "  \"riskFactors\": [\"list of specific identified risks\"],\n" +
                "  \"recommendations\": [\"list of clinical recommendations\"],\n" +
                "  \"readmissionRiskScore\": <integer from 0 to 100 representing % probability of readmission within 30 days>\n" +
                "}\n" +
                "Prioritize chronic diseases like cardiovascular issues, diabetes, and recurring acute illnesses.";

        String aiResponse = this.chatClient.prompt()
                .system(systemPrompt)
                .user("Patient History:\n" + historyText)
                .call()
                .content();

        if (aiResponse == null) {
            throw new RuntimeException("Failed to generate risk prediction. AI returned null response.");
        }

        try {
            // Remove markdown formatting if the LLM accidentally includes it
            if(aiResponse.startsWith("```json")) {
                aiResponse = aiResponse.substring(7);
            }
            if(aiResponse.startsWith("```")) {
                aiResponse = aiResponse.substring(3);
            }
            if(aiResponse.endsWith("```")) {
                aiResponse = aiResponse.substring(0, aiResponse.length() - 3);
            }
            aiResponse = aiResponse.trim();
            
            return objectMapper.readValue(aiResponse, AiRiskPredictionDto.class);
        } catch (Exception e) {
            log.error("Failed to parse AI risk prediction JSON: {}", aiResponse, e);
            throw new RuntimeException("Failed to generate risk prediction. AI returned malformed response.");
        }
    }
}
