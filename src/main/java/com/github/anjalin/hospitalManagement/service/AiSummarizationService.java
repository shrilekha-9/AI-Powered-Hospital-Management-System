package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.ClinicalRecord;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AiSummarizationService {

    private final ChatClient chatClient;

    public AiSummarizationService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public String generateDoctorsBrief(List<ClinicalRecord> history) {
        if (history == null || history.isEmpty()) {
            return "No historical clinical records available.";
        }

        // Format history into text for the LLM
        String historyText = history.stream().map(record -> 
            String.format("Date: %s, Symptoms: %s, Diagnosis: %s, Vitals: %s", 
                record.getRecordDate(), record.getSymptoms(), record.getDiagnosis(), record.getVitalsSnapshot())
        ).collect(Collectors.joining("\n"));

        String systemPrompt = "You are a highly skilled clinical summarization AI assistant. " +
                "You will be given a list of a patient's historical clinical records. " +
                "Your task is to generate a concise 'Doctor's Brief'—a 2-3 paragraph summary that highlights " +
                "the patient's overall health trends, chronic conditions, and any recurring symptoms. " +
                "Do NOT include personally identifiable information like names, but DO be clinically accurate.";

        return this.chatClient.prompt()
                .system(systemPrompt)
                .user("Patient History:\n" + historyText)
                .call()
                .content();
    }
}
