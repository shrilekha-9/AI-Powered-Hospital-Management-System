async function renderAdminOverview() {
    let stats = {
        totalRevenue: 4500000, monthlyRevenue: 850000, todaysRevenue: 34000,
        pendingBills: 125, occupancyRate: 85, bedAvailability: 45, icuAvailability: 5,
        surgeryCount: 12, todaysAppointments: 245, emergencyAdmissions: 18,
        activeDoctors: 45, activeNurses: 120
    };

    try {
        const response = await window.api.request('/admin/stats');
        // Blend mock with real where possible
        if(response) {
            stats.todaysAppointments = response.totalAppointments || stats.todaysAppointments;
            stats.activeDoctors = response.totalDoctors || stats.activeDoctors;
            stats.emergencyAdmissions = response.emergencyCases || stats.emergencyAdmissions;
            stats.pendingBills = response.pendingBills || stats.pendingBills;
        }
    } catch(e) {
        console.error("Failed to fetch admin stats", e);
    }

    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <div>
                    <h2 class="text-gradient" style="margin: 0; font-size: 2rem;"><i class="fas fa-chess-king"></i> Executive Command Center</h2>
                    <p class="text-secondary" style="margin: 0.5rem 0 0 0;">Real-time enterprise operations, analytics, and clinical oversight.</p>
                </div>
                <div style="display: flex; gap: 1rem;">
                    <button class="btn btn-outline" onclick="window.location.hash='#admin-reports'"><i class="fas fa-download"></i> Generate Reports</button>
                    <button class="btn btn-premium" onclick="showNotification('System is operating nominally', false)"><i class="fas fa-shield-alt"></i> System Health</button>
                </div>
            </div>
            
            <h3 style="margin-bottom: 1rem;"><i class="fas fa-tachometer-alt text-primary"></i> Live Performance Indicators</h3>
            <div class="kpi-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
                ${createKpiCard('Total Revenue', '$' + stats.totalRevenue.toLocaleString(), 'fa-vault', 'var(--admin-warning)')}
                ${createKpiCard('Monthly Revenue', '$' + stats.monthlyRevenue.toLocaleString(), 'fa-chart-pie', 'var(--admin-success)')}
                ${createKpiCard("Today's Revenue", '$' + stats.todaysRevenue.toLocaleString(), 'fa-hand-holding-usd', 'var(--admin-primary)')}
                ${createKpiCard('Pending Bills', stats.pendingBills, 'fa-file-invoice-dollar', 'var(--admin-danger)')}
                
                ${createKpiCard('Occupancy Rate', stats.occupancyRate + '%', 'fa-hospital', 'var(--admin-purple)')}
                ${createKpiCard('Bed Availability', stats.bedAvailability, 'fa-bed', 'var(--admin-success)')}
                ${createKpiCard('ICU Availability', stats.icuAvailability, 'fa-heartbeat', 'var(--admin-danger)')}
                ${createKpiCard('Surgery Count', stats.surgeryCount, 'fa-syringe', 'var(--admin-primary)')}
                
                ${createKpiCard("Today's Appointments", stats.todaysAppointments, 'fa-calendar-check', 'var(--admin-primary)')}
                ${createKpiCard('Emergency Admissions', stats.emergencyAdmissions, 'fa-ambulance', 'var(--admin-danger)')}
                ${createKpiCard('Active Doctors', stats.activeDoctors, 'fa-user-md', 'var(--admin-success)')}
                ${createKpiCard('Active Nurses', stats.activeNurses, 'fa-user-nurse', 'var(--admin-purple)')}
            </div>

            <div class="dashboard-main-grid" style="display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
                
                <!-- Hospital Command Center -->
                <div class="glass-panel" style="grid-column: span 8;">
                    <h3 class="text-gradient" style="margin-bottom: 1.5rem;"><i class="fas fa-satellite-dish"></i> Hospital Command Center</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                        <div>
                            <h4 style="margin-bottom: 1rem;">Live Alerts & Emergencies</h4>
                            <div class="timeline" style="padding-left: 1rem; border-left: 2px solid var(--admin-danger); max-height: 250px; overflow-y: auto;">
                                <div class="timeline-item" style="position: relative; margin-bottom: 1rem; padding-left: 1rem;">
                                    <div class="timeline-dot" style="position: absolute; left: -1.35rem; top: 0; width: 10px; height: 10px; border-radius: 50%; background: var(--admin-danger);"></div>
                                    <strong style="color: var(--admin-danger);">CODE BLUE</strong> - ICU Bed 4 <span style="font-size: 0.8rem; color: var(--text-secondary);">Just now</span>
                                </div>
                                <div class="timeline-item" style="position: relative; margin-bottom: 1rem; padding-left: 1rem;">
                                    <div class="timeline-dot" style="position: absolute; left: -1.35rem; top: 0; width: 10px; height: 10px; border-radius: 50%; background: var(--admin-warning);"></div>
                                    <strong style="color: var(--admin-warning);">Ambulance Dispatch</strong> - ETA 5 mins <span style="font-size: 0.8rem; color: var(--text-secondary);">2 mins ago</span>
                                </div>
                                <div class="timeline-item" style="position: relative; margin-bottom: 1rem; padding-left: 1rem;">
                                    <div class="timeline-dot" style="position: absolute; left: -1.35rem; top: 0; width: 10px; height: 10px; border-radius: 50%; background: var(--admin-primary);"></div>
                                    <strong>OT-1 Ready</strong> - Surgeon prep initiated <span style="font-size: 0.8rem; color: var(--text-secondary);">15 mins ago</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 style="margin-bottom: 1rem;">Resource Availability</h4>
                            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem;">
                                <li style="display: flex; justify-content: space-between; align-items: center;">
                                    <span>ICU Occupancy</span> 
                                    <div style="width: 50%; background: rgba(255,255,255,0.1); border-radius: 10px; height: 8px;">
                                        <div style="width: 90%; background: var(--admin-danger); height: 100%; border-radius: 10px;"></div>
                                    </div>
                                    <strong>90%</strong>
                                </li>
                                <li style="display: flex; justify-content: space-between; align-items: center;">
                                    <span>Bed Occupancy</span> 
                                    <div style="width: 50%; background: rgba(255,255,255,0.1); border-radius: 10px; height: 8px;">
                                        <div style="width: 85%; background: var(--admin-warning); height: 100%; border-radius: 10px;"></div>
                                    </div>
                                    <strong>85%</strong>
                                </li>
                                <li style="display: flex; justify-content: space-between; align-items: center;">
                                    <span>OT Availability</span> 
                                    <div style="width: 50%; background: rgba(255,255,255,0.1); border-radius: 10px; height: 8px;">
                                        <div style="width: 40%; background: var(--admin-success); height: 100%; border-radius: 10px;"></div>
                                    </div>
                                    <strong>60%</strong>
                                </li>
                                <li style="display: flex; justify-content: space-between; align-items: center;">
                                    <span>Ambulance Status</span> 
                                    <div style="width: 50%; background: rgba(255,255,255,0.1); border-radius: 10px; height: 8px;">
                                        <div style="width: 80%; background: var(--admin-primary); height: 100%; border-radius: 10px;"></div>
                                    </div>
                                    <strong>8/10 Ready</strong>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Demographics / Insurance -->
                <div class="glass-panel" style="grid-column: span 4; display: flex; flex-direction: column;">
                    <h3 class="text-gradient" style="margin-bottom: 1rem;"><i class="fas fa-users"></i> Demographics & Insurance</h3>
                    <div style="position: relative; flex: 1; min-height: 200px; margin-bottom: 1rem;">
                        <canvas id="demographicsChart"></canvas>
                    </div>
                    <div style="display: flex; justify-content: space-around; text-align: center; font-size: 0.9rem;">
                        <div><strong style="color: var(--admin-primary); font-size: 1.2rem;">65%</strong><br>Insured</div>
                        <div><strong style="color: var(--admin-warning); font-size: 1.2rem;">35%</strong><br>Self-Pay</div>
                    </div>
                </div>

                <!-- Big Interactive Charts Row -->
                <div class="glass-panel" style="grid-column: span 6;">
                    <h3 class="text-gradient" style="margin-bottom: 1.5rem;"><i class="fas fa-chart-line"></i> Revenue & Growth Trends</h3>
                    <div style="position: relative; height: 250px; width: 100%;">
                        <canvas id="revenueTrendChart"></canvas>
                    </div>
                </div>

                <div class="glass-panel" style="grid-column: span 6;">
                    <h3 class="text-gradient" style="margin-bottom: 1.5rem;"><i class="fas fa-stethoscope"></i> Department & Admission Load</h3>
                    <div style="position: relative; height: 250px; width: 100%;">
                        <canvas id="deptLoadChart"></canvas>
                    </div>
                </div>

            </div>
        </div>
    `;

    setTimeout(() => {
        initAdminCharts();
    }, 100);

    return html;
}

function createKpiCard(title, value, icon, color) {
    return `
        <div class="glass-panel kpi-card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem; transition: 0.3s; cursor: pointer; border-left: 4px solid ${color};">
            <div class="kpi-icon" style="background: ${color}20; color: ${color}; font-size: 2rem; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 15px;">
                <i class="fas ${icon}"></i>
            </div>
            <div>
                <h4 style="margin: 0; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500;">${title}</h4>
                <div style="font-size: 1.8rem; font-weight: 700; color: var(--text-color); margin-top: 0.2rem;">${value}</div>
            </div>
        </div>
    `;
}

function initAdminCharts() {
    const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-color').trim() || '#fff';
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || 'rgba(255,255,255,0.1)';

    const revCtx = document.getElementById('revenueTrendChart');
    if (revCtx) {
        new Chart(revCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Revenue',
                        data: [120, 190, 150, 220, 180, 250],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Patient Growth',
                        data: [80, 110, 95, 140, 120, 160],
                        borderColor: '#10b981',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4
                    }
                ]
            },
            options: { 
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: textColor } } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: textColor } },
                    y: { grid: { color: gridColor }, ticks: { color: textColor } }
                }
            }
        });
    }

    const deptCtx = document.getElementById('deptLoadChart');
    if (deptCtx) {
        new Chart(deptCtx, {
            type: 'bar',
            data: {
                labels: ['Cardio', 'Ortho', 'Neuro', 'Pedia', 'Gynae'],
                datasets: [{
                    label: 'Admissions',
                    data: [350, 280, 150, 420, 310],
                    backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'],
                    borderRadius: 5
                }]
            },
            options: { 
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: textColor } },
                    y: { grid: { color: gridColor }, ticks: { color: textColor } }
                }
            }
        });
    }

    const demoCtx = document.getElementById('demographicsChart');
    if (demoCtx) {
        new Chart(demoCtx, {
            type: 'doughnut',
            data: {
                labels: ['0-18', '19-40', '41-65', '65+'],
                datasets: [{
                    data: [15, 35, 30, 20],
                    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0
                }]
            },
            options: { 
                responsive: true, maintainAspectRatio: false,
                plugins: { 
                    legend: { position: 'bottom', labels: { color: textColor, padding: 20 } }
                }
            }
        });
    }
}
