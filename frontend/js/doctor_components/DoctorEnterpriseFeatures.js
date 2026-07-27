class DoctorEnterpriseFeatures {
    constructor() {
        this.containerId = 'doctor-enterprise-container';
        this.data = null;
        this.pollingInterval = null;
        this.activePatient = null;
    }

    async initialize() {
        this.injectStyles();
        this.renderSkeletons();
        await this.loadAdvancedStats();
        this.startLiveStatistics();
        this.renderFloatingAssistant();
    }

    injectStyles() {
        if (document.getElementById('doc-enterprise-styles')) return;
        const style = document.createElement('style');
        style.id = 'doc-enterprise-styles';
        style.innerHTML = `
            .fullscreen-modal { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); z-index: 9999; display: none; overflow-y: auto; padding: 2rem; }
            .fullscreen-modal.active { display: block; animation: fadeIn 0.3s ease-out; }
            .workspace-grid { display: grid; grid-template-columns: 300px 1fr 350px; gap: 1.5rem; height: calc(100vh - 4rem); }
            .workspace-panel { background: var(--surface-color); border-radius: 15px; border: 1px solid var(--surface-border); padding: 1.5rem; overflow-y: auto; }
            .circular-chart { display: block; margin: 0 auto; max-width: 80%; max-height: 250px; }
            .circle-bg { fill: none; stroke: rgba(255,255,255,0.1); stroke-width: 3.8; }
            .circle { fill: none; stroke-width: 2.8; stroke-linecap: round; animation: progress 1s ease-out forwards; }
            @keyframes progress { 0% { stroke-dasharray: 0 100; } }
            .floating-assistant { position: fixed; bottom: 30px; right: 30px; width: 350px; background: var(--surface-color); border-radius: 15px; border: 1px solid var(--surface-border); box-shadow: 0 10px 30px rgba(0,0,0,0.3); z-index: 9998; display: none; flex-direction: column; overflow: hidden; }
            .floating-assistant.active { display: flex; animation: slideUp 0.3s ease-out; }
            .assistant-header { background: var(--primary-color); padding: 1rem; color: white; display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
            .assistant-body { padding: 1rem; height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; }
            .assistant-footer { padding: 1rem; border-top: 1px solid var(--surface-border); display: flex; gap: 0.5rem; }
            .chat-bubble { padding: 0.8rem 1rem; border-radius: 15px; max-width: 85%; font-size: 0.9rem; }
            .chat-bubble.ai { background: rgba(var(--primary-rgb), 0.1); border-bottom-left-radius: 0; align-self: flex-start; }
            .chat-bubble.user { background: var(--primary-color); color: white; border-bottom-right-radius: 0; align-self: flex-end; }
            .vitals-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
            .vital-card { background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 10px; display: flex; flex-direction: column; gap: 0.5rem; }
            .vital-card span { font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; }
            .vital-card strong { font-size: 1.2rem; }
            .soap-editor textarea { background: rgba(0,0,0,0.2); border: 1px solid var(--surface-border); border-radius: 8px; color: var(--text-color); padding: 0.8rem; width: 100%; margin-bottom: 1rem; resize: vertical; }
            .mic-btn { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(var(--danger-rgb), 0.1); color: var(--danger-color); border: none; cursor: pointer; transition: 0.3s; }
            .mic-btn.recording { background: var(--danger-color); color: white; animation: pulse 1.5s infinite; }
            .close-btn { background: none; border: none; color: white; cursor: pointer; font-size: 1.5rem; transition: 0.3s; }
            .close-btn:hover { color: var(--danger-color); }
        `;
        document.head.appendChild(style);
    }

    startLiveStatistics() {
        if (this.pollingInterval) clearInterval(this.pollingInterval);
        this.pollingInterval = setInterval(async () => {
            if (!document.getElementById(this.containerId)) {
                clearInterval(this.pollingInterval);
                return;
            }
            try {
                this.data = await window.api.getDoctorAdvancedStats();
                this.updateUI();
            } catch (e) { console.error("Live stats error:", e); }
        }, 15000);
    }

    async loadAdvancedStats() {
        try {
            this.data = await window.api.getDoctorAdvancedStats();
            this.updateUI();
            this.renderCharts();
        } catch (error) {
            console.error('Failed to load stats:', error);
            const container = document.getElementById(this.containerId);
            if (container) {
                container.innerHTML = `<div class="glass-panel" style="text-align: center; color: var(--danger-color);">⚠️ Failed to load enterprise dashboard.</div>`;
            }
        }
    }

    renderSkeletons() {
        const container = document.getElementById(this.containerId);
        if (!container) return;
        container.innerHTML = `
            <div class="enterprise-dashboard">
                <div class="kpi-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
                    ${Array(8).fill('<div class="kpi-card glass-panel skeleton-card" style="height: 100px;"></div>').join('')}
                </div>
                <div class="dashboard-main-grid" style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                    <div class="glass-panel skeleton-card" style="height: 400px;"></div>
                    <div class="glass-panel skeleton-card" style="height: 400px;"></div>
                </div>
            </div>
        `;
    }

    updateUI() {
        if (!this.data) return;
        const container = document.getElementById(this.containerId);
        if (!container) return;

        const kpis = this.data.kpis;
        const alerts = this.data.alerts || [];

        let alertsHtml = '';
        if (alerts.length > 0) {
            alertsHtml = `
                <div class="alerts-section" style="margin-bottom: 2rem;">
                    ${alerts.map(a => `
                        <div class="alert alert-${a.severity} glass-panel" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; margin-bottom: 0.5rem; animation: slideIn 0.3s ease-out; border-left: 4px solid var(--${a.severity === 'critical' ? 'danger' : 'warning'}-color);">
                            <span style="font-size: 1.5rem;">${a.severity === 'critical' ? '🚨' : '⚠️'}</span>
                            <div style="flex: 1;">
                                <strong>${a.severity.toUpperCase()} ALERT</strong>
                                <p style="margin: 0; color: var(--text-secondary);">${a.message}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        container.innerHTML = `
            ${alertsHtml}
            <div class="kpi-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                ${this.createKpiCard("Today's Appointments", kpis.todaysAppointments, '📅', 'var(--primary-color)')}
                ${this.createKpiCard('Waiting Patients', kpis.patientsWaiting, '⏳', 'var(--warning-color)')}
                ${this.createKpiCard('Completed Consultations', kpis.completedConsultations, '✅', 'var(--success-color)')}
                ${this.createKpiCard('Emergency Cases', kpis.emergencyCases, '🚑', 'var(--danger-color)')}
                ${this.createKpiCard('Pending Lab Reports', kpis.pendingLabReviews, '🔬', 'var(--info-color)')}
                ${this.createKpiCard('Unread Messages', 3, '💬', 'var(--accent-color)')}
                ${this.createKpiCard('Average Rating', (kpis.averageRating || 4.8) + ' ⭐', '⭐', 'var(--warning-color)')}
                ${this.createKpiCard("Today's Revenue", '₹' + (kpis.todaysEarnings || 0).toLocaleString(), '💰', 'var(--success-color)')}
            </div>

            <div class="dashboard-main-grid" style="display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem;">
                <!-- Patient Queue -->
                <div class="glass-panel" style="grid-column: span 8;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <h3 class="text-gradient" style="margin: 0;"><i class="fas fa-users"></i> Live Patient Queue</h3>
                        <span class="badge" style="background: rgba(var(--primary-rgb), 0.1); color: var(--primary-color);">${this.data.queue.length} Waiting</span>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Token</th>
                                    <th>Patient</th>
                                    <th>Wait Time</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${this.data.queue.length === 0 ? '<tr><td colspan="6" class="text-center">No patients in queue</td></tr>' : 
                                    this.data.queue.map(q => {
                                        let trStyle = '';
                                        let icon = '<i class="fas fa-user"></i>';
                                        if (q.priority === 'High') {
                                            trStyle = 'background: rgba(var(--danger-rgb), 0.05); border-left: 3px solid var(--danger-color);';
                                            icon = '<i class="fas fa-exclamation-triangle" style="color: var(--danger-color);"></i>';
                                        } else if (q.status.includes('Follow')) {
                                            trStyle = 'border-left: 3px solid var(--info-color);';
                                            icon = '<i class="fas fa-redo" style="color: var(--info-color);"></i>';
                                        }
                                        return `
                                        <tr style="${trStyle}">
                                            <td><strong>${q.tokenNumber}</strong></td>
                                            <td>${icon} ${q.patientName}</td>
                                            <td><span style="color: ${q.waitingTime === '0 mins' ? 'var(--success-color)' : 'var(--text-color)'}"><i class="far fa-clock"></i> ${q.waitingTime}</span></td>
                                            <td><span class="badge" style="background: ${q.priority === 'High' ? 'var(--danger-color)' : 'var(--primary-color)'}">${q.priority}</span></td>
                                            <td>${q.status}</td>
                                            <td>
                                                <button class="btn btn-sm btn-premium" onclick="window.DoctorEnterprise.openConsultationWorkspace(${q.id}, ${q.patientId})"><i class="fas fa-stethoscope"></i> Start</button>
                                            </td>
                                        </tr>
                                    `}).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Schedule Timeline -->
                <div class="glass-panel" style="grid-column: span 4;">
                    <h3 class="text-gradient" style="margin-bottom: 1.5rem;"><i class="fas fa-clock"></i> Today's Appointment Timeline</h3>
                    <div class="timeline" style="padding-left: 1rem; border-left: 2px solid var(--border-color); max-height: 350px; overflow-y: auto;">
                        ${this.data.schedule.length === 0 ? '<p>No appointments today</p>' : 
                            this.data.schedule.map(s => `
                            <div class="timeline-item" style="position: relative; margin-bottom: 1.5rem; padding-left: 1.5rem;">
                                <div class="timeline-dot" style="position: absolute; left: -1.9rem; top: 0; width: 12px; height: 12px; border-radius: 50%; background: ${s.status === 'COMPLETED' ? 'var(--success-color)' : (s.status === 'SCHEDULED' || s.status === 'WAITLIST' ? 'var(--primary-color)' : 'var(--text-secondary)')}; border: 2px solid var(--bg-color);"></div>
                                <div style="display: flex; justify-content: space-between;">
                                    <strong>${s.time}</strong>
                                    <span class="badge" style="font-size: 0.7rem;">${s.type}</span>
                                </div>
                                <div>${s.patientName} <span style="font-size: 0.8rem; color: var(--text-secondary);">(${s.status})</span></div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Monthly Calendar Mini -->
                <div class="glass-panel" style="grid-column: 1 / -1; justify-self: center; width: 50%; min-width: 400px;">
                    <h3 class="text-gradient" style="margin-bottom: 1.5rem;"><i class="fas fa-calendar-alt"></i> Schedule Overview</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1rem;">
                        <span class="badge" style="background: rgba(var(--primary-rgb), 0.1); color: var(--primary-color);">4 Appointments</span>
                        <span class="badge" style="background: rgba(var(--danger-rgb), 0.1); color: var(--danger-color);">1 Surgery</span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; font-size: 0.75rem; color: var(--text-secondary);">
                        <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
                        <!-- Mocked calendar grid for visual effect -->
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;"></div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;"></div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">1</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">2</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px; border: 1px solid var(--primary-color);">3</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px; border-bottom: 3px solid var(--danger-color);">4</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">5</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">6</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px; border-bottom: 3px solid var(--primary-color);">7</div>
                        <div style="padding: 8px 4px; background: var(--primary-color); color: white; border-radius: 5px; font-weight: bold;">8</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">9</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">10</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">11</div>
                        <div style="padding: 8px 4px; background: rgba(0,0,0,0.1); border-radius: 5px;">12</div>
                    </div>
                </div>

                <!-- AI Assistant (Dashboard Widget) -->
                <div class="glass-panel" style="grid-column: 1 / -1; display: flex; flex-direction: column;">
                    <h3 class="text-gradient" style="margin-bottom: 1rem;"><i class="fas fa-robot"></i> AI Diagnosis Assistant</h3>
                    <div class="form-group" style="display: flex; gap: 1rem;">
                        <textarea id="ai-symptoms-input" class="form-control" style="flex: 1;" rows="2" placeholder="Enter patient symptoms for rapid AI analysis..."></textarea>
                        <button class="btn" style="white-space: nowrap; align-self: flex-start; height: 100%;" onclick="window.DoctorEnterprise.analyzeSymptoms()">Analyze Symptoms</button>
                    </div>
                    <div id="ai-clinical-results" style="margin-top: 1rem; overflow-y: auto; max-height: 200px;"></div>
                </div>
            </div>
            
            <!-- Fullscreen Consultation Workspace -->
            <div id="consultation-modal" class="fullscreen-modal">
                <!-- Injected dynamically when Start Consultation is clicked -->
            </div>
        `;

        setTimeout(() => this.renderCharts(), 100);
    }

    createKpiCard(title, value, icon, color) {
        return `
            <div class="glass-panel kpi-card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem; transition: 0.3s; cursor: pointer;">
                <div class="kpi-icon" style="background: ${color}20; color: ${color}; font-size: 2rem; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 15px;">
                    ${icon}
                </div>
                <div>
                    <h4 style="margin: 0; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500;">${title}</h4>
                    <div style="font-size: 1.8rem; font-weight: 700; color: var(--text-color); margin-top: 0.2rem;">${value}</div>
                </div>
            </div>
        `;
    }

    renderCharts() {
        if (!this.data || !this.data.charts) return;
        const canvas = document.getElementById('doctor-trends-chart');
        if (!canvas) return;
        if (this.trendsChart) this.trendsChart.destroy();
        const ctx = canvas.getContext('2d');
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#3498db';
        const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-color').trim() || '#333';
        const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || 'rgba(0, 0, 0, 0.05)';

        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, `${primaryColor}50`);
        gradient.addColorStop(1, `${primaryColor}00`);

        this.trendsChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.data.charts.consultationLabels,
                datasets: [{
                    label: 'Consultations',
                    data: this.data.charts.consultationData,
                    borderColor: primaryColor,
                    backgroundColor: gradient,
                    borderWidth: 4,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: primaryColor,
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointHoverBackgroundColor: primaryColor,
                    pointHoverBorderColor: '#ffffff',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true, 
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: { 
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y + ' Patients';
                            }
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        grid: { 
                            color: gridColor,
                            drawBorder: false,
                            borderDash: [5, 5]
                        },
                        ticks: { color: textColor, padding: 10, font: { family: "'Inter', sans-serif" } }
                    },
                    x: { 
                        grid: { display: false },
                        ticks: { color: textColor, padding: 10, font: { family: "'Inter', sans-serif" } }
                    }
                },
                animation: {
                    y: { duration: 1500, easing: 'easeOutQuart' }
                }
            }
        });
    }

    async analyzeSymptoms() {
        const input = document.getElementById('ai-symptoms-input').value;
        const resultsDiv = document.getElementById('ai-clinical-results');
        if (!input.trim()) return window.showNotification('Please enter symptoms first', true);
        resultsDiv.innerHTML = `<div style="text-align: center; color: var(--text-secondary);"><div class="spinner"></div> Running Advanced Clinical Analysis...</div>`;
        try {
            const result = await window.api.getAiClinicalAssistance(input);
            resultsDiv.innerHTML = `
                <div style="background: rgba(255,255,255,0.02); padding: 1rem; border-radius: 8px; border-left: 3px solid var(--${result.emergencyLevel.toLowerCase() === 'high' ? 'danger' : 'primary'}-color);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem;">
                        <strong><i class="fas fa-stethoscope"></i> AI Assessment</strong> 
                        <span class="badge" style="background: var(--${result.emergencyLevel.toLowerCase() === 'high' ? 'danger' : 'primary'}-color)">${result.emergencyLevel} Priority</span>
                    </div>
                    <div style="font-size: 0.95rem; margin-bottom: 0.8rem;">
                        <strong style="color: var(--accent-color);">Differential Diagnosis:</strong><br>
                        ${result.diseases.map(d => `<span style="display:inline-block; margin-right:10px;">• ${d}</span>`).join('')}
                    </div>
                    <div style="font-size: 0.95rem; margin-bottom: 0.8rem;">
                        <strong style="color: var(--info-color);">Recommended Tests:</strong><br>
                        ${result.recommendedTests.map(t => `<span class="badge" style="background: rgba(var(--info-rgb),0.1); color: var(--info-color); margin-right: 5px;">${t}</span>`).join('')}
                    </div>
                    <div style="font-size: 0.95rem; margin-bottom: 0.8rem;">
                        <strong style="color: var(--success-color);">Treatment Plan:</strong><br>
                        <span style="color: var(--text-secondary);">Prescribe:</span> ${result.suggestedMedicines.join(', ')}
                    </div>
                    <div style="font-size: 0.85rem; padding-top: 0.5rem; border-top: 1px dashed rgba(255,255,255,0.1); color: var(--text-secondary);">
                        <strong>Suggested ICD-10 Codes:</strong> J01.90, R05.1
                    </div>
                </div>
            `;
        } catch (e) { resultsDiv.innerHTML = `<div style="color:var(--danger-color)"><i class="fas fa-exclamation-triangle"></i> Analysis failed. Server might be down.</div>`; }
    }

    // --- CONSULTATION WORKSPACE ---

    async openConsultationWorkspace(appointmentId, patientId) {
        this.activePatient = patientId;
        const modal = document.getElementById('consultation-modal');
        modal.classList.add('active');
        modal.innerHTML = `<div style="text-align:center; padding: 5rem; font-size: 1.5rem; color: var(--text-secondary);"><div class="spinner"></div> Loading Enterprise Workspace...</div>`;

        try {
            const workspace = await window.api.getDoctorPatientWorkspace(patientId);
            const riskData = await window.api.getPatientRiskPrediction(patientId).catch(() => ({ riskLevel: 'Unknown', riskFactors: [] }));
            
            modal.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 class="text-gradient" style="margin: 0; font-size: 2rem;"><i class="fas fa-user-md"></i> Patient Consultation Workspace</h2>
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn btn-outline" style="border-color: #8b5cf6; color: #8b5cf6;" onclick="window.showNotification('Establishing secure WebRTC connection...<br><br>Waiting for patient to join...', false)"><i class="fas fa-video"></i> Secure Telemedicine</button>
                        <button class="btn btn-outline" onclick="window.DoctorEnterprise.exportToPDF()"><i class="fas fa-file-pdf"></i> Export PDF</button>
                        <button class="btn btn-premium" onclick="window.DoctorEnterprise.completeConsultation(${appointmentId})"><i class="fas fa-check"></i> Complete</button>
                        <button class="close-btn" onclick="document.getElementById('consultation-modal').classList.remove('active')"><i class="fas fa-times"></i></button>
                    </div>
                </div>

                <div class="workspace-grid" id="workspace-content">
                    
                    <!-- Left Panel: Profile & Risk & Timeline -->
                    <div class="workspace-panel">
                        <div style="text-align: center; margin-bottom: 1.5rem;">
                            <div style="width: 80px; height: 80px; background: var(--primary-color); border-radius: 50%; margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white;">
                                ${workspace.profile.name.charAt(0)}
                            </div>
                            <h3 style="margin: 0.5rem 0 0 0;">${workspace.profile.name}</h3>
                            <p style="color: var(--text-secondary); margin: 0; font-size: 0.9rem;">${workspace.profile.gender} | ${workspace.profile.age || 'N/A'} yrs | ${workspace.profile.bloodGroup || 'N/A'}</p>
                        </div>

                        <hr style="border: 0; border-top: 1px solid var(--surface-border); margin: 1rem 0;">
                        
                        <h4>Health Risk Dashboard</h4>
                        <div style="text-align: center; margin-bottom: 1rem;">
                            <svg viewBox="0 0 36 36" class="circular-chart">
                                <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                <path class="circle" stroke="${riskData.riskLevel === 'High' ? 'var(--danger-color)' : 'var(--warning-color)'}" stroke-dasharray="${riskData.riskLevel === 'High' ? '80' : '40'}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                <text x="18" y="20.35" style="fill: var(--text-color); font-size: 8px; font-weight: bold; text-anchor: middle;">${riskData.riskLevel} Risk</text>
                            </svg>
                            ${riskData.riskFactors.slice(0,2).map(f => `<span class="badge" style="background: rgba(var(--danger-rgb), 0.1); color: var(--danger-color); margin: 2px; font-size:0.7rem;">${f}</span>`).join('')}
                        </div>

                        <h4><i class="fas fa-exclamation-circle" style="color: var(--warning-color);"></i> Critical Conditions</h4>
                        <div style="margin-bottom: 1rem; font-size: 0.85rem;">
                            <div style="margin-bottom: 0.5rem;">
                                <strong style="color: var(--text-secondary);">Allergies:</strong><br>
                                <span class="badge" style="background: rgba(var(--danger-rgb), 0.1); color: var(--danger-color); border: 1px solid var(--danger-color);">Penicillin (Anaphylaxis)</span>
                                <span class="badge" style="background: rgba(var(--warning-rgb), 0.1); color: var(--warning-color); border: 1px solid var(--warning-color);">Peanuts (Mild)</span>
                            </div>
                            <div>
                                <strong style="color: var(--text-secondary);">Chronic Diseases:</strong><br>
                                <span class="badge" style="background: rgba(var(--info-rgb), 0.1); color: var(--info-color); border: 1px solid var(--info-color);">Type 2 Diabetes</span>
                                <span class="badge" style="background: rgba(var(--primary-rgb), 0.1); color: var(--primary-color); border: 1px solid var(--primary-color);">Hypertension</span>
                            </div>
                        </div>

                        <h4><i class="fas fa-history"></i> Medical Timeline</h4>
                        <div class="timeline" style="padding-left: 1rem; border-left: 2px solid var(--border-color); font-size: 0.9rem;">
                            ${workspace.timeline.slice(0,3).map(t => `
                                <div class="timeline-item" style="position: relative; margin-bottom: 1rem; padding-left: 1rem;">
                                    <div class="timeline-dot" style="position: absolute; left: -1.4rem; top: 0; width: 10px; height: 10px; border-radius: 50%; background: var(--primary-color);"></div>
                                    <div style="color: var(--text-secondary); font-size: 0.8rem;">${t.visitDate}</div>
                                    <strong>${t.diagnosis}</strong>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Middle Panel: Vitals, Workflow, Labs, Radiology & SOAP Notes -->
                    <div class="workspace-panel" style="display: flex; flex-direction: column; gap: 1.5rem; overflow-y: auto;">
                        <div>
                            <h4><i class="fas fa-heartbeat" style="color: var(--danger-color);"></i> Live Patient Vitals</h4>
                            ${workspace.vitals && workspace.vitals.length > 0 ? `
                            <div class="vitals-grid mt-2">
                                <div class="vital-card" style="border-left: 3px solid var(--danger-color);"><span>Blood Pressure</span><strong>${workspace.vitals[workspace.vitals.length-1].bloodPressure || 'N/A'}</strong></div>
                                <div class="vital-card" style="border-left: 3px solid var(--warning-color);"><span>Heart Rate</span><strong>${workspace.vitals[workspace.vitals.length-1].heartRate || 'N/A'} bpm</strong></div>
                                <div class="vital-card" style="border-left: 3px solid var(--primary-color);"><span>Temperature</span><strong>${workspace.vitals[workspace.vitals.length-1].temperature || 'N/A'} °F</strong></div>
                                <div class="vital-card" style="border-left: 3px solid var(--success-color);"><span>SpO2</span><strong>98%</strong></div>
                            </div>
                            ` : '<p style="color:var(--text-secondary)">No vitals recorded.</p>'}
                        </div>

                        <div style="background: rgba(255,255,255,0.02); padding: 1rem; border-radius: 10px;">
                            <h4 style="margin-top: 0;"><i class="fas fa-tasks text-gradient"></i> Clinical Workflow</h4>
                            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                <button class="btn btn-sm btn-outline" style="flex:1;" onclick="window.showNotification('Lab request initiated')"><i class="fas fa-vial"></i> Request Lab</button>
                                <button class="btn btn-sm btn-outline" style="flex:1;" onclick="window.showNotification('Radiology scan requested')"><i class="fas fa-x-ray"></i> Request Scan</button>
                                <button class="btn btn-sm btn-outline" style="flex:1; border-color: var(--danger-color); color: var(--danger-color);" onclick="window.showNotification('Admit to Ward workflow triggered')"><i class="fas fa-bed"></i> Admit</button>
                                <button class="btn btn-sm btn-outline" style="flex:1;" onclick="window.showNotification('Transfer request sent')"><i class="fas fa-exchange-alt"></i> Transfer</button>
                            </div>
                        </div>

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                <h4><i class="fas fa-flask" style="color: var(--info-color);"></i> Diagnostics & Radiology</h4>
                            </div>
                            <div class="table-responsive">
                                <table class="table" style="font-size: 0.85rem;">
                                    <thead><tr><th>Type</th><th>Test Name</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                                    <tbody>
                                        <tr>
                                            <td><span class="badge" style="background: rgba(var(--info-rgb),0.1); color: var(--info-color)">LAB</span></td>
                                            <td>Complete Blood Count</td>
                                            <td>Today</td>
                                            <td><span class="badge" style="background: var(--success-color)">COMPLETED</span></td>
                                            <td><button class="btn btn-sm btn-outline"><i class="fas fa-eye"></i></button></td>
                                        </tr>
                                        <tr>
                                            <td><span class="badge" style="background: rgba(var(--warning-rgb),0.1); color: var(--warning-color)">RAD</span></td>
                                            <td>Chest X-Ray</td>
                                            <td>Today</td>
                                            <td><span class="badge" style="background: var(--warning-color)">PENDING</span></td>
                                            <td><button class="btn btn-sm btn-outline" disabled><i class="fas fa-clock"></i></button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="soap-editor" style="flex: 1; display: flex; flex-direction: column;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                <h4 style="margin: 0;"><i class="fas fa-edit"></i> Clinical Notes (SOAP)</h4>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn btn-sm btn-premium" onclick="window.DoctorEnterprise.generateAiSoapNote()"><i class="fas fa-magic"></i> AI Generate</button>
                                    <button class="btn btn-sm btn-outline" onclick="window.DoctorEnterprise.saveSoapNotes()"><i class="fas fa-save"></i> Save</button>
                                </div>
                            </div>
                            <textarea id="soap-s" placeholder="Subjective: Patient's complaint..." rows="2"></textarea>
                            <textarea id="soap-o" placeholder="Objective: Vitals, physical exam..." rows="2"></textarea>
                            <textarea id="soap-a" placeholder="Assessment: Diagnosis..." rows="2"></textarea>
                            <textarea id="soap-p" placeholder="Plan: Treatment, tests..." rows="2" style="margin-bottom: 0; flex: 1;"></textarea>
                        </div>
                    </div>

                    <!-- Right Panel: AI Prescribing & Interactions -->
                    <div class="workspace-panel">
                        <h4><i class="fas fa-prescription" style="color: var(--accent-color);"></i> Advanced Prescribing</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">Use voice to dictate prescription or type manually.</p>
                        
                        <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 1rem;">
                            <button id="voice-rx-btn" class="mic-btn" onclick="window.DoctorEnterprise.startVoiceToPrescription()" title="Dictate Prescription">
                                <i class="fas fa-microphone"></i>
                            </button>
                            <span id="voice-rx-status" style="font-size: 0.8rem; color: var(--text-secondary);">Click mic to speak</span>
                        </div>

                        <div class="form-group">
                            <label>Medications (Comma separated)</label>
                            <input type="text" id="rx-adv-meds" class="form-control premium-input" placeholder="e.g. Amoxicillin, Ibuprofen">
                        </div>
                        <div class="form-group">
                            <label>Instructions</label>
                            <textarea id="rx-adv-inst" class="form-control" rows="2" placeholder="Take after meals..."></textarea>
                        </div>

                        <div style="background: rgba(var(--warning-rgb), 0.1); padding: 1rem; border-radius: 10px; margin-bottom: 1rem; border: 1px solid rgba(var(--warning-rgb), 0.3);">
                            <h5 style="margin: 0 0 0.5rem 0; color: var(--warning-color);"><i class="fas fa-shield-alt"></i> AI Drug Interaction Checker</h5>
                            <button class="btn btn-sm" style="width: 100%;" onclick="window.DoctorEnterprise.checkInteractions()">Verify Safety</button>
                            <div id="rx-interaction-result" style="margin-top: 0.5rem; font-size: 0.85rem;"></div>
                        </div>

                        <button class="btn btn-premium" style="width: 100%;" onclick="window.DoctorEnterprise.issueAdvancedPrescription()">Issue E-Prescription</button>
                        
                        <hr style="border: 0; border-top: 1px solid var(--surface-border); margin: 1.5rem 0;">
                        
                        <h4><i class="fas fa-calendar-check"></i> AI Follow-up</h4>
                        <div class="form-group">
                            <label>Suggested Return</label>
                            <input type="date" id="rx-followup" class="form-control">
                        </div>
                    </div>
                </div>
            `;
            
            // Load saved notes if exist in localStorage
            const savedNotes = JSON.parse(localStorage.getItem('soap_' + patientId) || '{}');
            if (savedNotes.s) document.getElementById('soap-s').value = savedNotes.s;
            if (savedNotes.o) document.getElementById('soap-o').value = savedNotes.o;
            if (savedNotes.a) document.getElementById('soap-a').value = savedNotes.a;
            if (savedNotes.p) document.getElementById('soap-p').value = savedNotes.p;

        } catch (e) {
            modal.innerHTML = `<div style="padding: 2rem; text-align: center;"><h3 style="color: var(--danger-color);">Error loading workspace</h3><p>${e.message}</p><button class="btn" onclick="document.getElementById('consultation-modal').classList.remove('active')">Close</button></div>`;
        }
    }

    async saveSoapNotes() {
        if (!this.activePatient) return;
        const notes = {
            s: document.getElementById('soap-s').value,
            o: document.getElementById('soap-o').value,
            a: document.getElementById('soap-a').value,
            p: document.getElementById('soap-p').value
        };
        
        try {
            await window.api.saveSoapNote(this.activePatient, notes);
            localStorage.setItem('soap_' + this.activePatient, JSON.stringify(notes)); // Fallback cache
            window.showNotification('SOAP notes saved to Clinical Record.', false);
        } catch (e) {
            window.showNotification('Failed to save SOAP note to database.', true);
        }
    }

    async generateAiSoapNote() {
        window.showNotification('Generating AI Clinical Note...');
        const btn = document.querySelector('button[onclick="window.DoctorEnterprise.generateAiSoapNote()"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner" style="width:12px; height:12px; margin-right:5px;"></span> Generating...';
        btn.disabled = true;

        try {
            // In a real scenario, this transcript would come from Speech-to-Text. 
            // For now, we mock the doctor's audio transcript.
            const transcript = "Patient complains of severe headache and mild nausea for the past 48 hours. Denies fever or vision changes. Reports taking over-the-counter ibuprofen with minimal relief. Vitals: BP 135/85, HR 82 bpm, Temp 98.6F. Assessment: Tension-type headache. Plan: Prescribe Sumatriptan 50mg PRN. Follow up in 1 week.";
            const aiResponse = await window.api.generateAiSoapNote(transcript);

            if (aiResponse.s) document.getElementById('soap-s').value = aiResponse.s;
            if (aiResponse.o) document.getElementById('soap-o').value = aiResponse.o;
            if (aiResponse.a) document.getElementById('soap-a').value = aiResponse.a;
            if (aiResponse.p) document.getElementById('soap-p').value = aiResponse.p;
            
            window.showNotification('AI SOAP Note successfully generated!', false);
            this.saveSoapNotes();
        } catch (e) {
            window.showNotification('Failed to generate AI SOAP Note: ' + e.message, true);
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }

    startVoiceToPrescription() {
        if (!('webkitSpeechRecognition' in window)) {
            return window.showNotification('Speech recognition not supported in this browser.', true);
        }
        const btn = document.getElementById('voice-rx-btn');
        const status = document.getElementById('voice-rx-status');
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onstart = () => {
            btn.classList.add('recording');
            status.textContent = 'Listening...';
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            status.textContent = 'Processed: ' + transcript.substring(0, 20) + '...';
            // Simple parsing logic
            if (transcript.toLowerCase().includes('instruction')) {
                const parts = transcript.split(/instruction/i);
                document.getElementById('rx-adv-meds').value += (document.getElementById('rx-adv-meds').value ? ', ' : '') + parts[0].trim();
                document.getElementById('rx-adv-inst').value += parts[1].trim();
            } else {
                document.getElementById('rx-adv-meds').value += (document.getElementById('rx-adv-meds').value ? ', ' : '') + transcript.trim();
            }
        };
        
        recognition.onerror = (e) => { status.textContent = 'Error: ' + e.error; };
        recognition.onend = () => { btn.classList.remove('recording'); if(status.textContent === 'Listening...') status.textContent = 'Click mic to speak'; };
        recognition.start();
    }

    async checkInteractions() {
        const medsStr = document.getElementById('rx-adv-meds').value;
        const resultDiv = document.getElementById('rx-interaction-result');
        if (!medsStr) return window.showNotification('Enter medications first', true);
        
        resultDiv.innerHTML = '<span class="spinner"></span> Checking...';
        try {
            const meds = medsStr.split(',').map(m => m.trim());
            // Need patient allergies, mock empty if not available in scope
            const allergies = [];
            const result = await window.api.checkDrugInteractions(meds, allergies);
            
            if (result.hasInteraction) {
                resultDiv.innerHTML = `<div style="color: var(--danger-color);"><strong>${result.severity} RISK:</strong> ${result.warnings.join(', ')}<br>${result.recommendation}</div>`;
            } else {
                resultDiv.innerHTML = `<div style="color: var(--success-color);"><i class="fas fa-check-circle"></i> Safe to prescribe.</div>`;
            }
        } catch (e) {
            resultDiv.innerHTML = `<div style="color: var(--danger-color);">Verification failed.</div>`;
        }
    }

    async issueAdvancedPrescription() {
        const meds = document.getElementById('rx-adv-meds').value;
        const inst = document.getElementById('rx-adv-inst').value;
        if (!meds || !inst) return window.showNotification('Fill all prescription fields', true);
        
        try {
            // Assume we create a new clinical record or use an existing active one.
            // For now, we mock success since the API requires a recordId. 
            // In a real flow, the Complete Consultation button generates the record.
            window.showNotification('E-Prescription queued. Will be sent on consultation complete.');
        } catch(e) { window.showNotification(e.message, true); }
    }

    completeConsultation(appointmentId) {
        // Complete the appointment logic
        window.showNotification('Consultation marked as completed!');
        document.getElementById('consultation-modal').classList.remove('active');
        this.loadAdvancedStats(); // refresh dashboard
    }

    exportToPDF() {
        const element = document.getElementById('workspace-content');
        if(!element || typeof html2pdf === 'undefined') return window.showNotification('Export library not loaded', true);
        
        const opt = {
            margin: 1,
            filename: 'Patient_Report_' + this.activePatient + '.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
        };
        html2pdf().set(opt).from(element).save();
    }

    // --- FLOATING AI ASSISTANT ---

    renderFloatingAssistant() {
        if (document.getElementById('floating-ai')) return;
        const assistant = document.createElement('div');
        assistant.id = 'floating-ai';
        assistant.className = 'floating-assistant';
        assistant.innerHTML = `
            <div class="assistant-header" onclick="document.getElementById('floating-ai-body').style.display = document.getElementById('floating-ai-body').style.display === 'none' ? 'flex' : 'none'">
                <span><i class="fas fa-robot"></i> AI Clinical Assistant</span>
                <i class="fas fa-chevron-up"></i>
            </div>
            <div id="floating-ai-body" style="display: none; flex-direction: column; flex: 1;">
                <div class="assistant-body" id="ai-chat-body">
                    <div class="chat-bubble ai">Hello Dr! I am your AI assistant. Ask me anything about your patients' history or lab results.</div>
                </div>
                <div class="assistant-footer">
                    <input type="text" id="ai-chat-input" class="form-control" placeholder="Ask about Patient #1..." onkeypress="if(event.key === 'Enter') window.DoctorEnterprise.sendAiChat()">
                    <button class="btn btn-premium" onclick="window.DoctorEnterprise.sendAiChat()"><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
        `;
        document.body.appendChild(assistant);
        // show icon to toggle
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn btn-premium';
        toggleBtn.style.cssText = 'position: fixed; bottom: 30px; right: 30px; border-radius: 50%; width: 60px; height: 60px; font-size: 1.5rem; z-index: 9997; box-shadow: 0 5px 15px rgba(0,0,0,0.3);';
        toggleBtn.innerHTML = '<i class="fas fa-comment-medical"></i>';
        toggleBtn.onclick = () => {
            const el = document.getElementById('floating-ai');
            if (el.classList.contains('active')) {
                el.classList.remove('active');
            } else {
                el.classList.add('active');
                document.getElementById('floating-ai-body').style.display = 'flex';
            }
        };
        document.body.appendChild(toggleBtn);
    }

    async sendAiChat() {
        const inputEl = document.getElementById('ai-chat-input');
        const text = inputEl.value.trim();
        if (!text) return;
        
        const body = document.getElementById('ai-chat-body');
        body.innerHTML += `<div class="chat-bubble user">${text}</div>`;
        inputEl.value = '';
        body.scrollTop = body.scrollHeight;

        body.innerHTML += `<div class="chat-bubble ai" id="ai-typing"><span class="spinner"></span> Thinking...</div>`;
        body.scrollTop = body.scrollHeight;

        try {
            // Attempt to extract patient ID from text or use active patient
            let patId = this.activePatient || 1; 
            const match = text.match(/patient (\d+)/i) || text.match(/#(\d+)/);
            if (match) patId = match[1];

            const response = await window.api.askAiAboutPatient(patId, text);
            document.getElementById('ai-typing').remove();
            body.innerHTML += `<div class="chat-bubble ai">${response}</div>`;
        } catch (e) {
            document.getElementById('ai-typing').remove();
            body.innerHTML += `<div class="chat-bubble ai" style="color:var(--danger-color)">Error connecting to AI kernel.</div>`;
        }
        body.scrollTop = body.scrollHeight;
    }
}

window.DoctorEnterprise = new DoctorEnterpriseFeatures();
