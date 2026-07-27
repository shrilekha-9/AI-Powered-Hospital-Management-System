package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.repository.BedRepository;
import com.github.anjalin.hospitalManagement.repository.InvoiceRepository;
import com.github.anjalin.hospitalManagement.repository.PatientRepository;
import com.github.anjalin.hospitalManagement.entity.Invoice;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.github.anjalin.hospitalManagement.entity.type.BedStatus;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final BedRepository bedRepository;
    private final InvoiceRepository invoiceRepository;
    private final PatientRepository patientRepository;

    public Map<String, Object> getDashboardMetrics() {
        Map<String, Object> metrics = new HashMap<>();

        // 1. Bed Occupancy
        long totalBeds = bedRepository.count();
        long occupiedBeds = bedRepository.findAll().stream()
                .filter(b -> b.getStatus() != null && b.getStatus() != BedStatus.AVAILABLE)
                .count();
        double occupancyRate = totalBeds > 0 ? ((double) occupiedBeds / totalBeds) * 100 : 0.0;
        
        metrics.put("totalBeds", totalBeds);
        metrics.put("occupiedBeds", occupiedBeds);
        metrics.put("occupancyRate", Math.round(occupancyRate * 100.0) / 100.0);

        // 2. Financials (Total Revenue)
        List<Invoice> invoices = invoiceRepository.findAll();
        double totalRevenue = invoices.stream()
                .filter(i -> i.getNetAmount() != null)
                .mapToDouble(i -> i.getNetAmount())
                .sum();
        metrics.put("totalRevenue", totalRevenue);

        // 3. Total Patients
        long totalPatients = patientRepository.count();
        metrics.put("totalPatients", totalPatients);

        // 4. Monthly Revenue Trend (Mocked for demonstration, would normally aggregate by month)
        List<Map<String, Object>> revenueTrend = List.of(
                Map.of("month", "Jan", "revenue", totalRevenue * 0.1),
                Map.of("month", "Feb", "revenue", totalRevenue * 0.15),
                Map.of("month", "Mar", "revenue", totalRevenue * 0.2),
                Map.of("month", "Apr", "revenue", totalRevenue * 0.25),
                Map.of("month", "May", "revenue", totalRevenue * 0.3)
        );
        metrics.put("revenueTrend", revenueTrend);
        
        // 5. Department Admissions (Mocked aggregation)
        List<Map<String, Object>> departmentStats = List.of(
                Map.of("name", "Cardiology", "value", 45),
                Map.of("name", "Neurology", "value", 30),
                Map.of("name", "Orthopedics", "value", 25)
        );
        metrics.put("departmentStats", departmentStats);

        return metrics;
    }
}
// Force IDE refresh
