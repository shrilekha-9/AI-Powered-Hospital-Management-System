package com.github.anjalin.hospitalManagement.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.HashMap;

@Service
public class AiHealthAssistantService {

    private final ChatClient chatClient;

    public AiHealthAssistantService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public Map<String, Object> chat(String userMessage) {
        if (userMessage == null) {
            userMessage = "";
        }
        
        String systemPrompt = "You are an advanced AI Healthcare Assistant for a hospital portal. " +
                "Provide helpful, empathetic, and medically sound advice, but always include a disclaimer that you are not a doctor and the user should seek professional medical help for emergencies. " +
                "Also attempt to assess an emergency detection flag (true/false) and a confidence score (0-100).";

        String responseText = this.chatClient.prompt()
                .system(systemPrompt)
                .user(userMessage)
                .call()
                .content();

        boolean emergency = false;
        if (responseText != null) {
            emergency = responseText.toLowerCase().contains("emergency") || responseText.toLowerCase().contains("seek immediate");
        } else {
            responseText = "I'm sorry, I couldn't generate a response.";
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("response", responseText);
        response.put("emergencyDetection", emergency);
        response.put("confidenceScore", 92); // Mock score
        
        return response;
    }
}
