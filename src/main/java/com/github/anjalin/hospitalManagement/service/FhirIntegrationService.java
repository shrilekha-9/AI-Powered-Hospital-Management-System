package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.Patient;

public interface FhirIntegrationService {
    /**
     * Converts a Patient entity into a FHIR compliant JSON format.
     * Used for interoperability with external systems.
     */
    String exportPatientToFhirFormat(Patient patient);
}
