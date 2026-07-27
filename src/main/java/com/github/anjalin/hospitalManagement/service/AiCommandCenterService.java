package com.github.anjalin.hospitalManagement.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AiCommandCenterService {

    private final ChatClient chatClient;

    public AiCommandCenterService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public Map<String, Object> getCommandCenterInsights() {
        String systemPrompt = "You are an AI hospital administrator analyzing real-time data to generate insights for the Command Center. " +
                "Provide brief, actionable points for: Load Forecasting, Bed Occupancy Prediction, Medicine Stock Prediction, " +
                "Disease Outbreak Alerts, Staff Scheduling Recommendations, and Revenue Forecasting.";

        String responseText = this.chatClient.prompt()
                .system(systemPrompt)
                .user("Analyze current hospital data (mocked) and provide insights.")
                .call()
                .content();

        Map<String, Object> response = new HashMap<>();
        response.put("insights", responseText != null ? responseText : "Unable to generate insights at this time.");
        
        return response;
    }
}
