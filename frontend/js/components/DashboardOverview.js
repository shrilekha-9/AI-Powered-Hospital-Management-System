function renderDashboardOverview(patientData) {
    if(!patientData) return '';
    return `
        <div class="dashboard-grid" style="margin-top: 1rem; margin-bottom: 2rem;">
            <div class="glass-card" style="border-top: 4px solid var(--primary-color);">
                <h4><i class="fas fa-heartbeat"></i> AI Health Score</h4>
                <div style="font-size: 2.5rem; font-weight: 800; color: var(--primary-color);">94/100</div>
                <p class="text-secondary" style="font-size: 0.9rem;">Excellent! Keep up the good work.</p>
            </div>
            <div class="glass-card" style="border-top: 4px solid var(--warning);">
                <h4><i class="fas fa-calendar-check"></i> Upcoming Appointments</h4>
                <div style="font-size: 2.5rem; font-weight: 800; color: var(--warning);">${patientData.appointments ? patientData.appointments.length : 0}</div>
                <p class="text-secondary" style="font-size: 0.9rem;">Next: General Checkup</p>
            </div>
            <div class="glass-card" style="border-top: 4px solid var(--success);">
                <h4><i class="fas fa-pills"></i> Active Prescriptions</h4>
                <div style="font-size: 2.5rem; font-weight: 800; color: var(--success);">2</div>
                <p class="text-secondary" style="font-size: 0.9rem;">Remember to take them on time.</p>
            </div>
            <div class="glass-card" style="border-top: 4px solid var(--danger);">
                <h4><i class="fas fa-file-invoice-dollar"></i> Pending Bills</h4>
                <div style="font-size: 2.5rem; font-weight: 800; color: var(--danger);">0</div>
                <p class="text-secondary" style="font-size: 0.9rem;">All clear!</p>
            </div>
        </div>
    `;
}
