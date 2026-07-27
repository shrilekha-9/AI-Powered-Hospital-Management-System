package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.Ward;
import com.github.anjalin.hospitalManagement.repository.BedRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class PredictiveAnalyticsService {

    private final BedRepository bedRepository;

    /**
     * Stub for an ML model. Predicts the bed occupancy rate for a specific ward
     * at a specific number of days into the future.
     */
    public double predictBedOccupancy(Ward ward, int daysAhead) {
        // Simple heuristic stub for now:
        // Use current occupancy + a dummy trend based on the day of the week
        // In a real scenario, this would query an ML model served via Python API
        
        long totalBeds = bedRepository.count();
        if (totalBeds == 0) return 0.0;
        
        // This is a naive stub.
        // E.g. we just return a slightly fluctuating number between 0 and 1.
        
        double currentOccupancy = 0.75; // assume 75% for now
        
        // Add random fluctuation based on days ahead to simulate a forecast trend
        double prediction = currentOccupancy + (Math.sin(daysAhead) * 0.1);
        
        if (prediction > 1.0) return 1.0;
        if (prediction < 0.0) return 0.0;
        
        return prediction;
    }
}
