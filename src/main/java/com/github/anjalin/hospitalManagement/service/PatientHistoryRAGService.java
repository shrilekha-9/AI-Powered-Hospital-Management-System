package com.github.anjalin.hospitalManagement.service;

import org.springframework.stereotype.Service;

@Service
public class PatientHistoryRAGService {

    public void ingestAppointmentNote(Long patientId, String clinicalNote) {
        // Disabled: OpenRouter does not support Vector embeddings
    }

    public String askAboutPatientHistory(Long patientId, String question) {
        // Disabled: OpenRouter does not support Vector embeddings
        return "Patient History (RAG) feature is currently disabled because the active AI provider (OpenRouter) does not support vector embeddings.";
    }
}