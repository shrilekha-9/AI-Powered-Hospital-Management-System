package com.github.anjalin.hospitalManagement.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.HashMap;

@Service
public class AiAnalysisService {

    private final ChatClient chatClient;

    public AiAnalysisService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public Map<String, String> summarizeRecord(String diagnosis, String symptoms) {
        String systemPrompt = "You are a medical AI summarizer. Summarize the following diagnosis and symptoms in simple layman's terms.";
        String prompt = "Diagnosis: " + diagnosis + "\nSymptoms: " + symptoms;

        String summary = this.chatClient.prompt()
                .system(systemPrompt)
                .user(prompt)
                .call()
                .content();

        Map<String, String> response = new HashMap<>();
        response.put("summary", summary);
        return response;
    }

    public Map<String, String> explainPrescription(String medication, String instructions) {
        String systemPrompt = "Explain the following medication, including typical uses, common side effects, and how to take it safely in simple terms.";
        String prompt = "Medication: " + medication + "\nInstructions: " + instructions;

        String explanation = this.chatClient.prompt()
                .system(systemPrompt)
                .user(prompt)
                .call()
                .content();

        Map<String, String> response = new HashMap<>();
        response.put("explanation", explanation);
        return response;
    }

    public Map<String, String> getLifestyleCoaching(String profileData) {
        String systemPrompt = "You are an AI Lifestyle Coach. Analyze the patient's brief profile data and provide personalized, encouraging lifestyle and health suggestions.";
        String safeProfileData = profileData != null ? profileData : "No profile data provided";
        String advice = this.chatClient.prompt()
                .system(systemPrompt)
                .user(safeProfileData)
                .call()
                .content();

        Map<String, String> response = new HashMap<>();
        response.put("advice", advice);
        return response;
    }

    public Map<String, String> summarizeLabReport(String labData) {
        String systemPrompt = "You are an AI Lab Summarizer. Analyze the lab report values provided. Explain any abnormalities in simple terms, state if it's normal or critical, and provide a short summary.";
        String safeLabData = labData != null ? labData : "No lab data provided";
        String summary = this.chatClient.prompt()
                .system(systemPrompt)
                .user(safeLabData)
                .call()
                .content();

        Map<String, String> response = new HashMap<>();
        response.put("summary", summary);
        return response;
    }
}
