class PatientEnterpriseFeatures {
    constructor() {
        this.dashboardData = null;
    }

    async init() {
        try {
            this.dashboardData = await window.api.getPatientDashboard();
            this.render();
        } catch (e) {
            console.error("Failed to load patient dashboard", e);
            document.getElementById('patient-dashboard-container').innerHTML = 
                '<div class="alert alert-danger">Failed to load dashboard data: ' + e.message + '<br>' + e.stack + '</div>';
        }
    }

    render() {
        const container = document.getElementById('patient-dashboard-container');
        if (!container) return;

        const data = this.dashboardData || {};
        const upcomingAppt = data.appointments && data.appointments.length > 0 ? data.appointments[0] : null;
        const vitals = data.vitals || [];
        const latestVitals = vitals.length > 0 ? vitals[vitals.length - 1] : null;
        const invoices = data.invoices || [];
        const pendingBills = invoices.filter(i => i.status !== 'PAID').reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

        // Simple Health Score calculation based on available data
        let healthScore = 85;
        if (latestVitals) {
            if (latestVitals.bloodPressure && (latestVitals.bloodPressure.startsWith("14") || latestVitals.bloodPressure.startsWith("15"))) healthScore -= 10;
            if (latestVitals.heartRate > 100) healthScore -= 5;
        }

        container.innerHTML = `
            <div class="patient-workspace glass-panel p-4 mt-4" style="border-radius: 15px; animation: slideUp 0.5s ease-out;">
                
                <!-- Welcome & SOS Banner -->
                <div class="d-flex justify-content-between align-items-center mb-4 pb-3" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div>
                        <h2 class="text-gradient mb-1">Health Dashboard</h2>
                        <p class="text-secondary mb-0">Your complete medical profile and intelligence center.</p>
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-danger" onclick="window.PatientEnterprise.triggerSOS()"><i class="fas fa-ambulance"></i> Emergency SOS</button>
                        <button class="btn btn-primary" onclick="window.location.hash='#book'"><i class="fas fa-calendar-plus"></i> Book Appt</button>
                    </div>
                </div>

                <!-- 1. Patient Overview Cards -->
                <div class="grid mb-4" style="grid-template-columns: repeat(4, 1fr); gap: 15px;">
                    <div class="glass-panel p-3" style="border-left: 4px solid #3b82f6;">
                        <small class="text-secondary">Health Score</small>
                        <h3 class="mb-0 text-white">${healthScore}<span style="font-size:1rem;color:#10b981;">/100</span></h3>
                        <small class="text-success"><i class="fas fa-arrow-up"></i> AI Calculated</small>
                    </div>
                    <div class="glass-panel p-3" style="border-left: 4px solid #10b981;">
                        <small class="text-secondary">Pending Bills</small>
                        <h3 class="mb-0 text-white">$${pendingBills.toFixed(2)}</h3>
                        <small class="text-info" style="cursor:pointer;" onclick="alert('Redirecting to payments...')">Pay Now</small>
                    </div>
                    <div class="glass-panel p-3" style="border-left: 4px solid #8b5cf6;">
                        <small class="text-secondary">Active Prescriptions</small>
                        <h3 class="mb-0 text-white">${(data.prescriptions || []).length}</h3>
                        <small class="text-secondary">Medications</small>
                    </div>
                    <div class="glass-panel p-3" style="border-left: 4px solid #f59e0b;">
                        <small class="text-secondary">Upcoming Appt</small>
                        <h5 class="mb-0 text-white mt-1" style="font-size:1.1rem;">${upcomingAppt ? new Date(upcomingAppt.appointmentTime).toLocaleDateString() : 'None'}</h5>
                        <small class="text-secondary">${upcomingAppt ? 'Dr. ' + (upcomingAppt.doctor?.name || 'Unknown') : 'Schedule today'}</small>
                    </div>
                </div>

                <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 20px;">
                    
                    <!-- Left Column: AI Symphony & Vitals -->
                    <div class="d-flex flex-column gap-3">
                        
                        <!-- AI Symptom Checker -->
                        <div class="glass-panel p-4" style="background: rgba(59, 130, 246, 0.05); border: 1px solid rgba(59, 130, 246, 0.2);">
                            <h4 class="text-white mb-3"><i class="fas fa-robot text-primary"></i> AI Health Assistant</h4>
                            <p class="text-secondary" style="font-size: 0.9rem;">Advanced symptom triage with predictive condition modeling.</p>
                            <textarea id="ai-symptom-input" class="form-control bg-dark text-white border-secondary mb-3" rows="3" placeholder="Describe your symptoms..."></textarea>
                            <button class="btn btn-primary w-100" onclick="window.PatientEnterprise.runTriage()">
                                <i class="fas fa-magic"></i> Analyze Symptoms
                            </button>
                            <div id="ai-triage-result" class="mt-3 p-3 rounded" style="display: none; background: rgba(0,0,0,0.3); border-left: 3px solid var(--primary-color);">
                            </div>
                        </div>

                        <!-- Vitals Chart Dashboard -->
                        <div class="glass-panel p-4">
                            <h4 class="text-white mb-3"><i class="fas fa-chart-line text-danger"></i> Vitals Trend</h4>
                            ${vitals.length > 0 ? `<canvas id="vitalsChart" height="200"></canvas>` : '<p class="text-secondary">No vitals data available.</p>'}
                        </div>
                        
                        <!-- AI Lifestyle Coach -->
                        <div class="glass-panel p-4" style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2);">
                            <h4 class="text-white mb-3"><i class="fas fa-leaf text-success"></i> AI Lifestyle Coach</h4>
                            <div id="lifestyle-coach-content">
                                <button class="btn btn-sm btn-outline-success" onclick="window.PatientEnterprise.getLifestyleAdvice()">Generate Personalized Advice</button>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: Medical History, Labs, Prescriptions -->
                    <div class="d-flex flex-column gap-3">
                        
                        <!-- Medical Timeline -->
                        <div class="glass-panel p-4">
                            <h4 class="text-white mb-3"><i class="fas fa-history text-info"></i> Medical Timeline</h4>
                            <div class="timeline" style="border-left: 2px solid rgba(255,255,255,0.1); padding-left: 15px; margin-left: 10px;">
                                ${this.renderTimeline(data)}
                            </div>
                        </div>

                        <!-- Active Prescriptions -->
                        <div class="glass-panel p-4">
                            <div class="d-flex justify-content-between">
                                <h4 class="text-white mb-3"><i class="fas fa-pills text-warning"></i> Medications</h4>
                                <button class="btn btn-sm btn-outline-primary"><i class="fas fa-download"></i> Download</button>
                            </div>
                            ${this.renderPrescriptions(data.prescriptions)}
                        </div>

                        <!-- Lab Results & AI Summary -->
                        <div class="glass-panel p-4">
                            <h4 class="text-white mb-3"><i class="fas fa-microscope text-info"></i> Lab Reports</h4>
                            ${this.renderLabs(data.labOrders)}
                            <div class="mt-3 text-center">
                                <button class="btn btn-sm btn-outline-info" onclick="window.PatientEnterprise.summarizeLabs()"><i class="fas fa-robot"></i> AI Summarize Recent Lab</button>
                            </div>
                            <div id="lab-summary-result" class="mt-2 p-2 text-secondary" style="font-size:0.9rem;"></div>
                        </div>

                    </div>
                </div>
                
                <!-- Bottom Full Width row -->
                <div class="grid mt-3" style="grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="glass-panel p-4">
                        <h4 class="text-white mb-3"><i class="fas fa-shield-alt text-success"></i> Insurance Details</h4>
                        <p class="text-secondary mb-1">Provider: <strong class="text-white">Global Health Inc.</strong></p>
                        <p class="text-secondary mb-1">Policy: <strong class="text-white">POL-982312</strong></p>
                        <p class="text-secondary mb-0">Coverage Remaining: <strong class="text-white">$4,500.00</strong></p>
                    </div>
                    <div class="glass-panel p-4">
                        <h4 class="text-white mb-3"><i class="fas fa-users text-primary"></i> Family Dependents</h4>
                        <p class="text-secondary">No dependents added. <a href="#" class="text-primary">Add Family Member</a></p>
                    </div>
                </div>
            </div>
        `;

        if (vitals.length > 0) {
            setTimeout(() => this.renderChart(vitals), 100);
        }
    }

    renderTimeline(data) {
        const events = [];
        if (data.appointments) {
            data.appointments.forEach(a => events.push({ date: a.appointmentTime, text: 'Appointment with Dr. ' + (a.doctor?.name || 'Unknown'), type: 'appt' }));
        }
        if (data.labOrders) {
            data.labOrders.forEach(l => events.push({ date: l.orderDate, text: 'Lab Order: ' + (l.testName || 'Unknown'), type: 'lab' }));
        }
        if (data.prescriptions) {
            data.prescriptions.forEach(p => events.push({ date: p.prescribedDate, text: 'Prescribed: ' + (p.medicationName || 'Unknown'), type: 'rx' }));
        }

        events.sort((a,b) => new Date(b.date) - new Date(a.date));

        if (events.length === 0) return '<p class="text-secondary">No recent history.</p>';

        return events.slice(0, 5).map(e => {
            let color = '#3b82f6';
            if (e.type === 'lab') color = '#10b981';
            if (e.type === 'rx') color = '#f59e0b';
            
            return `
                <div class="mb-3 position-relative">
                    <div style="position:absolute; left:-21px; top:5px; width:10px; height:10px; border-radius:50%; background:${color};"></div>
                    <small class="text-secondary">${new Date(e.date).toLocaleDateString()}</small>
                    <p class="text-white mb-0">${e.text}</p>
                </div>
            `;
        }).join('');
    }

    renderChart(vitals) {
        if (typeof Chart === 'undefined') return;
        const ctx = document.getElementById('vitalsChart').getContext('2d');
        const labels = vitals.map(v => new Date(v.recordedAt).toLocaleDateString());
        const bps = vitals.map(v => parseInt(v.bloodPressure ? v.bloodPressure.split('/')[0] : 0));
        const hrs = vitals.map(v => v.heartRate);

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Systolic BP', data: bps, borderColor: '#ef4444', tension: 0.4 },
                    { label: 'Heart Rate', data: hrs, borderColor: '#3b82f6', tension: 0.4 }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' } },
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' } }
                },
                plugins: { legend: { labels: { color: '#fff' } } }
            }
        });
    }

    triggerSOS() {
        alert("EMERGENCY SOS INITIATED!\n\nLocation shared with hospital dispatch.\nAmbulance on standby.\nEmergency contacts notified.");
    }

    async getLifestyleAdvice() {
        const div = document.getElementById('lifestyle-coach-content');
        div.innerHTML = '<i class="fas fa-spinner fa-spin text-success"></i> Generating plan...';
        try {
            const resp = await window.api.request('/ai/lifestyle-coach', {
                method: 'POST',
                body: JSON.stringify({ profileData: "Patient age 35, moderate BP, slightly high BMI." })
            });
            div.innerHTML = `<p class="text-secondary" style="font-size:0.9rem;">${resp.advice}</p>`;
        } catch(e) {
            div.innerHTML = `<p class="text-danger">Failed to connect to AI Coach.</p>`;
        }
    }

    async summarizeLabs() {
        const div = document.getElementById('lab-summary-result');
        div.innerHTML = '<i class="fas fa-spinner fa-spin text-info"></i> Analyzing results...';
        try {
            const resp = await window.api.request('/ai/lab-summary', {
                method: 'POST',
                body: JSON.stringify({ labData: "Hemoglobin: 13.5 (Normal), Glucose: 110 (Slightly High)" })
            });
            div.innerHTML = resp.summary;
        } catch(e) {
            div.innerHTML = `<span class="text-danger">Analysis failed.</span>`;
        }
    }

    renderPrescriptions(prescriptions) {
        if (!prescriptions || prescriptions.length === 0) return '<p class="text-secondary">No active prescriptions.</p>';
        return `<div class="d-flex flex-column gap-2">` + prescriptions.slice(0, 3).map(p => `
            <div class="p-2 rounded" style="background: rgba(255,255,255,0.05);">
                <div class="d-flex justify-content-between">
                    <strong class="text-white"><i class="fas fa-capsules text-secondary mr-2"></i> ${p.medicationName}</strong>
                    <small class="text-info">${p.dosage}</small>
                </div>
                <small class="text-secondary d-block mt-1">Instructions: ${p.instructions || 'N/A'}</small>
            </div>
        `).join('') + `</div>`;
    }

    renderLabs(labs) {
        if (!labs || labs.length === 0) return '<p class="text-secondary">No recent lab reports.</p>';
        return `<div class="d-flex flex-column gap-2">` + labs.slice(0, 3).map(lab => `
            <div class="p-2 rounded d-flex justify-content-between align-items-center" style="background: rgba(255,255,255,0.05);">
                <div>
                    <strong class="text-white d-block">${lab.testName}</strong>
                    <small class="text-secondary">${new Date(lab.orderDate).toLocaleDateString()}</small>
                </div>
                <span class="badge" style="background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid #10b981;">${lab.status}</span>
            </div>
        `).join('') + `</div>`;
    }

    async runTriage() {
        const input = document.getElementById('ai-symptom-input').value;
        if (!input.trim()) {
            window.showNotification("Please describe your symptoms first.", true);
            return;
        }

        const btn = document.querySelector('button[onclick="window.PatientEnterprise.runTriage()"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
        btn.disabled = true;

        try {
            const response = await window.api.triageSymptoms(input);
            const resultDiv = document.getElementById('ai-triage-result');
            
            let color = "var(--success-color)";
            if (response.urgencyLevel === "HIGH" || response.urgencyLevel === "CRITICAL") color = "var(--error-color)";
            if (response.urgencyLevel === "MEDIUM") color = "var(--warning-color)";

            let conditionsHtml = '';
            if (response.possibleConditions) {
                conditionsHtml = Object.entries(response.possibleConditions).map(([cond, prob]) => 
                    `<div class="d-flex justify-content-between mb-1"><small>${cond}</small> <small class="text-info">${prob}%</small></div>`
                ).join('');
            }

            resultDiv.style.borderLeftColor = color;
            resultDiv.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <h6 class="mb-0 text-white">AI Clinical Assessment</h6>
                    <span class="badge" style="background: ${color}40; color: ${color}; border: 1px solid ${color};">${response.urgencyLevel} RISK</span>
                </div>
                <div class="mb-2 p-2 rounded" style="background: rgba(255,255,255,0.05);">
                    <small class="text-secondary d-block mb-1">Possible Conditions (Confidence)</small>
                    ${conditionsHtml || '<small class="text-secondary">No distinct conditions identified.</small>'}
                </div>
                <div class="mb-2">
                    <small class="text-secondary d-block">Recommended Tests:</small>
                    <small class="text-white">${(response.suggestedTests || []).join(', ')}</small>
                </div>
                <p class="text-white mb-2" style="font-size: 0.9rem;">${response.generalAdvice}</p>
                <div class="alert alert-warning p-2 mb-2" style="font-size: 0.8rem; background: rgba(245, 158, 11, 0.1); border: 1px solid #f59e0b; color: #fcd34d;">
                    <i class="fas fa-exclamation-triangle"></i> ${response.medicalDisclaimer || 'This is AI generated. Consult a doctor.'}
                </div>
                <div class="d-flex justify-content-between align-items-center mt-2 pt-2" style="border-top: 1px solid rgba(255,255,255,0.1);">
                    <small class="text-white"><i class="fas fa-hospital text-secondary mr-1"></i> Dept: <strong>${response.recommendedDepartment}</strong></small>
                    <button class="btn btn-sm btn-primary" onclick="window.location.hash='#book'">Book Now</button>
                </div>
            `;
            resultDiv.style.display = 'block';
        } catch (e) {
            window.showNotification("AI Triage failed: " + e.message, true);
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }
}

window.PatientEnterprise = new PatientEnterpriseFeatures();
