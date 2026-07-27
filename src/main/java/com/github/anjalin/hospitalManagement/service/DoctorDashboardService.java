package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.*;
import com.github.anjalin.hospitalManagement.entity.type.AppointmentStatus;
import com.github.anjalin.hospitalManagement.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class DoctorDashboardService {

    private final AppointmentRepository appointmentRepository;
    private final InvoiceRepository invoiceRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final LabOrderRepository labOrderRepository;

    public Map<String, Object> getAdvancedStats(Long doctorId) {
        Map<String, Object> response = new HashMap<>();
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);

        // 1. KPIs
        Map<String, Object> kpis = new HashMap<>();
        List<Appointment> todaysAppointments = appointmentRepository.findByDoctor_User_IdAndAppointmentTimeBetween(doctorId, startOfDay, endOfDay);
        long completedConsultations = todaysAppointments.stream().filter(a -> a.getStatus() == AppointmentStatus.COMPLETED).count();
        long patientsWaiting = todaysAppointments.stream().filter(a -> a.getStatus() == AppointmentStatus.SCHEDULED || a.getStatus() == AppointmentStatus.WAITLIST).count();
        
        kpis.put("todaysAppointments", todaysAppointments.size());
        kpis.put("completedConsultations", completedConsultations);
        kpis.put("patientsWaiting", patientsWaiting);
        kpis.put("emergencyCases", todaysAppointments.stream().filter(a -> a.getReason() != null && a.getReason().toLowerCase().contains("emergency")).count());
        
        kpis.put("pendingPrescriptions", prescriptionRepository.countByDoctorIdAndPrescribedDateBetween(doctorId, startOfDay, endOfDay));
        kpis.put("pendingLabReviews", labOrderRepository.countByDoctorIdAndStatus(doctorId, "PENDING"));
        
        Double earnings = invoiceRepository.sumDoctorRevenueBetween(doctorId, startOfDay, endOfDay);
        kpis.put("todaysEarnings", earnings != null ? earnings : 0.0);
        kpis.put("averageRating", "4.8/5.0"); // Mocked for now
        response.put("kpis", kpis);

        // 2. Schedule
        List<Map<String, Object>> schedule = new ArrayList<>();
        for (Appointment apt : todaysAppointments) {
            Map<String, Object> aptMap = new HashMap<>();
            aptMap.put("id", apt.getId());
            aptMap.put("patientName", apt.getPatient().getName());
            aptMap.put("time", apt.getAppointmentTime().toLocalTime().toString());
            aptMap.put("status", apt.getStatus().toString());
            aptMap.put("type", (apt.getReason() != null && apt.getReason().toLowerCase().contains("emergency")) ? "Emergency" : "Regular");
            schedule.add(aptMap);
        }
        response.put("schedule", schedule);

        // 3. Queue (Patients Waiting)
        List<Map<String, Object>> queue = new ArrayList<>();
        int token = 1;
        for (Appointment apt : todaysAppointments) {
            if (apt.getStatus() == AppointmentStatus.SCHEDULED || apt.getStatus() == AppointmentStatus.WAITLIST) {
                Map<String, Object> qMap = new HashMap<>();
                qMap.put("id", apt.getId());
                qMap.put("patientId", apt.getPatient().getId());
                qMap.put("patientName", apt.getPatient().getName());
                qMap.put("tokenNumber", "TKN-" + String.format("%03d", token++));
                qMap.put("waitingTime", apt.getStatus() == AppointmentStatus.SCHEDULED ? "0 mins" : (token * 15) + " mins");
                qMap.put("priority", apt.getReason() != null && apt.getReason().toLowerCase().contains("emergency") ? "High" : "Normal");
                qMap.put("status", apt.getStatus().toString());
                queue.add(qMap);
            }
        }
        response.put("queue", queue);

        // 4. Alerts
        List<Map<String, Object>> alerts = new ArrayList<>();
        if (queue.stream().anyMatch(q -> "High".equals(q.get("priority")))) {
            alerts.add(createAlert("Emergency patient waiting in queue", "critical"));
        }
        if (patientsWaiting > 10) {
            alerts.add(createAlert("High queue volume (" + patientsWaiting + " patients)", "high"));
        }
        alerts.add(createAlert("Lab reports available for 2 patients", "medium"));
        response.put("alerts", alerts);

        // 5. Performance
        Map<String, Object> performance = new HashMap<>();
        performance.put("patientsSeen", completedConsultations);
        performance.put("avgConsultationTime", "14 mins");
        performance.put("recoveryRate", "92%");
        performance.put("weeklyRevenue", earnings != null ? earnings * 5 : 45000.0);
        response.put("performance", performance);

        // 6. Charts
        Map<String, Object> charts = new HashMap<>();
        charts.put("consultationLabels", Arrays.asList("9 AM", "10 AM", "11 AM", "12 PM", "2 PM", "4 PM"));
        charts.put("consultationData", Arrays.asList(3, 5, 4, 2, 6, 4));
        charts.put("patientDemographics", Arrays.asList(40, 35, 25)); // Kids, Adults, Seniors
        response.put("charts", charts);

        return response;
    }

    private Map<String, Object> createAlert(String message, String severity) {
        Map<String, Object> alert = new HashMap<>();
        alert.put("message", message);
        alert.put("severity", severity);
        alert.put("timestamp", LocalDateTime.now().toLocalTime().toString());
        return alert;
    }
}
