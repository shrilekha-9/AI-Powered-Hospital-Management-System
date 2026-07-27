function renderAppointmentsComponent(appointments) {
    if(!appointments || appointments.length === 0) {
        return `
            <div class="glass-card" style="margin-top: 1.5rem;">
                <h3 class="text-gradient-premium">Appointments</h3>
                <div style="text-align: center; padding: 2rem;">
                    <i class="fas fa-calendar-times" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                    <p>No upcoming appointments found.</p>
                    <button class="btn-premium mt-2" onclick="openBookingModal()">Book Appointment</button>
                </div>
            </div>
        `;
    }

    let html = `
        <div class="glass-card" style="margin-top: 1.5rem;">
            <div class="dashboard-header" style="margin-bottom: 1rem;">
                <h3 class="text-gradient-premium">My Appointments</h3>
                <button class="btn-premium" onclick="openBookingModal()">Book New</button>
            </div>
            <div style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 1rem;">
    `;

    appointments.forEach(a => {
        const dateStr = new Date(a.appointmentTime).toLocaleString();
        const waitTime = a.estimatedWaitTime ? `<span class="badge badge-warning"><i class="fas fa-clock"></i> Wait: ~${a.estimatedWaitTime}m</span>` : '';
        const queuePos = a.queuePosition ? `<span class="badge badge-info"><i class="fas fa-users"></i> Queue: ${a.queuePosition}</span>` : '';
        const teleLink = a.telemedicineLink ? `<button class="btn-premium" onclick="window.open('${a.telemedicineLink}', '_blank')"><i class="fas fa-video"></i> Join Telemedicine</button>` : '';

        html += `
            <div style="min-width: 300px; padding: 1.5rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--background-color);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h4 style="margin: 0;"><i class="fas fa-user-md" style="color: var(--primary-color);"></i> Dr. ${a.doctor ? a.doctor.name : 'Unknown'}</h4>
                        <p class="text-secondary" style="font-size: 0.85rem; margin: 0;">${a.doctor ? (a.doctor.department ? a.doctor.department.name : 'General') : ''}</p>
                    </div>
                    <span class="badge badge-success">${a.status || 'SCHEDULED'}</span>
                </div>
                
                <div style="margin-bottom: 1rem;">
                    <div><strong>Date:</strong> ${dateStr}</div>
                    <div><strong>Reason:</strong> ${a.reason || 'N/A'}</div>
                </div>
                
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                    ${waitTime}
                    ${queuePos}
                </div>
                
                <div style="display: flex; gap: 0.5rem;">
                    ${teleLink}
                    <button class="btn-premium-outline" title="Add to Calendar"><i class="fas fa-calendar-plus"></i></button>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;
    
    return html;
}
