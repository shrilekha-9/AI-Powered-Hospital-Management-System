package com.github.anjalin.hospitalManagement.service.impl;

import com.github.anjalin.hospitalManagement.entity.Patient;
import com.github.anjalin.hospitalManagement.service.FhirIntegrationService;
import org.springframework.stereotype.Service;

@Service
public class FhirIntegrationServiceImpl implements FhirIntegrationService {

    @Override
    public String exportPatientToFhirFormat(Patient patient) {
        // This is a basic stub mimicking a FHIR JSON structure for a Patient resource
        return String.format("""
                {
                  "resourceType": "Patient",
                  "id": "%d",
                  "name": [
                    {
                      "use": "official",
                      "text": "%s"
                    }
                  ],
                  "telecom": [
                    {
                      "system": "email",
                      "value": "%s"
                    }
                  ],
                  "gender": "%s",
                  "birthDate": "%s",
                  "address": [
                    {
                      "text": "%s"
                    }
                  ]
                }
                """, 
                patient.getId(), 
                patient.getName(), 
                patient.getEmail(), 
                patient.getGender() != null ? patient.getGender().toLowerCase() : "unknown",
                patient.getBirthDate() != null ? patient.getBirthDate().toString() : "unknown",
                "N/A");
    }
}
