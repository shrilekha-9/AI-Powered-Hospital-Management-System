// Reusable functional components for Admin Dashboard Enterprise Features

// Reusable functional components for Admin Dashboard Enterprise Features

window.EnterpriseAdmin = {
    pollingInterval: null,
    
    startLiveStatistics() {
        this.loadAdvancedStats(true);
        if (this.pollingInterval) clearInterval(this.pollingInterval);
        this.pollingInterval = setInterval(() => {
            this.loadAdvancedStats(false);
        }, 30000); // 30 seconds
    },

    stopLiveStatistics() {
        if (this.pollingInterval) clearInterval(this.pollingInterval);
    },

    async loadAdvancedStats(showSkeletons = false) {
        if (!document.getElementById('admin-quick-actions-container')) {
            this.stopLiveStatistics();
            return;
        }

        if (showSkeletons) {
            this.renderSkeletons();
        }
        try {
            const data = await window.api.request('/admin/stats/advanced');
            this.renderQuickActions();
            this.renderKPIs(data.kpis);
            this.renderHospitalOverview(data.overview);
            this.renderAiInsights(data.aiInsights);
            this.renderCharts(data.charts);
            this.renderDeptAnalytics(data.departmentAnalytics);
            this.renderRecentActivities(data.recentActivities);
            this.renderEmergencyAlerts(data.emergencyAlerts);
            this.renderSystemHealth(data.systemHealth);
        } catch (e) {
            console.error("Failed to load advanced stats", e);
            if(showSkeletons) showNotification('Failed to load Enterprise Stats', true);
        }
    },

    renderSkeletons() {
        const containers = ['admin-quick-actions-container', 'admin-kpi-container', 'admin-overview-container', 'ai-insights-container', 'admin-charts-container', 'admin-dept-analytics-container', 'admin-activities-container', 'admin-alerts-container', 'admin-health-container'];
        containers.forEach(id => {
            const el = document.getElementById(id);
            if(el) el.innerHTML = '<div class="skeleton" style="width:100%; height: 150px;"></div>';
        });
    },
    
    renderQuickActions() {
        const container = document.getElementById('admin-quick-actions-container');
        if(!container) return;
        
        container.innerHTML = `
            <div class="glass-panel card mt-2">
                <h3 class="text-gradient mb-3"><i class="fas fa-bolt"></i> Quick Actions</h3>
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px;">
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-user-md fa-2x"></i> Add Doctor</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-user-plus fa-2x"></i> Register Patient</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-calendar-plus fa-2x"></i> Schedule Appt</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-file-invoice fa-2x"></i> Generate Report</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-pills fa-2x"></i> Pharmacy</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-flask fa-2x"></i> Laboratory</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-money-bill-wave fa-2x"></i> Billing</button>
                    <button class="btn btn-outline" style="flex-direction: column; padding: 15px; gap: 8px;"><i class="fas fa-boxes fa-2x"></i> Inventory</button>
                </div>
            </div>
        `;
    },

    renderKPIs(kpis) {
        const container = document.getElementById('admin-kpi-container');
        if(!container) return;
        
        container.innerHTML = `
            <div class="grid mt-2 mb-2" style="grid-template-columns: repeat(4, 1fr); gap: 1.5rem;">
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-warning);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-vault" style="color: var(--warning-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Total Revenue</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">$${((kpis.totalRevenue || 4500000) / 1000000).toFixed(2)}M</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-success);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-chart-pie" style="color: var(--success-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Monthly Revenue</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">$${((kpis.monthlyRevenue || 850000) / 1000).toFixed(1)}k</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-primary);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-hand-holding-usd" style="color: var(--primary-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Today's Revenue</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">$${((kpis.todaysRevenue || 34000) / 1000).toFixed(1)}k</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-danger);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-file-invoice-dollar" style="color: var(--error-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Pending Bills</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.pendingBills || 125}</h2>
                </div>
                
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-purple);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-hospital" style="color: #8b5cf6; font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Occupancy Rate</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.bedOccupancy || 85}%</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-success);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-bed" style="color: var(--success-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Bed Availability</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.availableBeds || 45}</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-danger);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-heartbeat" style="color: var(--error-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">ICU Availability</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${(100 - (kpis.icuOccupancy || 95))} Beds</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-primary);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-syringe" style="color: var(--primary-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Surgery Count</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.surgeryCount || 12}</h2>
                </div>
                
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-primary);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-calendar-check" style="color: var(--primary-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Today's Appointments</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.todaysAppointments || 245}</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-danger);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-ambulance" style="color: var(--error-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Emergency Admissions</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.emergencyCases || 18}</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-success);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-user-md" style="color: var(--success-color); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Active Doctors</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.totalDoctors || 45}</h2>
                </div>
                <div class="glass-panel card text-center" style="transition: transform 0.3s; cursor: pointer; border-left: 4px solid var(--admin-purple);" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-user-nurse" style="color: #8b5cf6; font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h4 style="color: var(--text-secondary); font-size: 0.9rem;">Active Nurses</h4>
                    <h2 style="color: var(--text-primary); margin-top: 0.5rem;">${kpis.totalNurses || 120}</h2>
                </div>
            </div>
        `;
    },
    
    renderHospitalOverview(ov) {
        const container = document.getElementById('admin-overview-container');
        if(!container) return;
        
        container.innerHTML = `
            <div class="glass-panel card mt-2" style="border-left: 4px solid var(--primary-color);">
                <h3 class="text-gradient mb-3"><i class="fas fa-satellite-dish"></i> Hospital Command Center</h3>
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); text-align: center;">
                    <div style="padding: 10px; border-right: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--success-color);">${ov.availableBeds || 45}</div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">Bed Availability</div>
                    </div>
                    <div style="padding: 10px; border-right: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--error-color);">${ov.icuOccupancy || '95%'}</div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">ICU Occupancy</div>
                    </div>
                    <div style="padding: 10px; border-right: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--accent-color);">${ov.otAvailability || '60%'}</div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">OT Availability</div>
                    </div>
                    <div style="padding: 10px; border-right: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 1.5rem; font-weight: bold; color: #8b5cf6;">${ov.ambulancesAvailable || '8/10'}</div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">Ambulance Status</div>
                    </div>
                    <div style="padding: 10px;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--warning-color);">${ov.queueStatus || 'Moderate'}</div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">Queue Status</div>
                    </div>
                </div>
            </div>
        `;
    },

    renderAiInsights(insights) {
        const container = document.getElementById('ai-insights-container');
        if(!container) return;

        let html = `
            <div class="glass-panel card mt-2" style="border-left: 4px solid #8b5cf6;">
                <h3 style="color: #8b5cf6; margin-bottom: 1rem;"><i class="fas fa-brain"></i> AI Hospital Insights</h3>
                <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        `;
        
        insights.forEach(insight => {
            let color = 'var(--text-secondary)';
            if (insight.severity === 'critical') color = 'var(--error-color)';
            if (insight.severity === 'high') color = '#f97316';
            if (insight.severity === 'medium') color = 'var(--warning-color)';
            
            html += `
                <div style="padding: 1rem; border-radius: 8px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); display: flex; align-items: start; gap: 1rem;">
                    <div style="background: ${color}22; padding: 10px; border-radius: 8px;">
                        <i class="fas ${insight.icon}" style="color: ${color}; font-size: 1.2rem;"></i>
                    </div>
                    <div style="display: flex; flex-direction: column; justify-content: center;">
                        <div style="color: var(--text-primary); font-size: 0.95rem; font-weight: 500;">AI Recommendation</div>
                        <div style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 4px;">${insight.message}</div>
                    </div>
                </div>
            `;
        });
        
        html += `</div></div>`;
        container.innerHTML = html;
    },

    renderCharts(chartsData) {
        const container = document.getElementById('admin-charts-container');
        if(!container) return;

        container.innerHTML = `
            <div class="grid mt-2 mb-2" style="grid-template-columns: repeat(4, 1fr); gap: 1.5rem;">
                <!-- Row 1 -->
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-chart-line"></i> Revenue Trend</h3>
                    <canvas id="revenueChart" height="220"></canvas>
                </div>
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-users"></i> Patient Growth</h3>
                    <canvas id="growthChart" height="220"></canvas>
                </div>
                
                <!-- Row 2 -->
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-calendar"></i> Appointment Trends</h3>
                    <canvas id="apptsChart" height="220"></canvas>
                </div>
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-procedures"></i> Admission Trends</h3>
                    <canvas id="admissionsChart" height="220"></canvas>
                </div>
                
                <!-- Row 3 -->
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-stethoscope"></i> Doctor Performance</h3>
                    <canvas id="doctorPerfChart" height="220"></canvas>
                </div>
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-building"></i> Department Workload</h3>
                    <canvas id="deptWorkloadChart" height="220"></canvas>
                </div>

                <!-- Row 4 -->
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-venus-mars"></i> Patient Demographics</h3>
                    <div style="height: 220px; position: relative;">
                        <canvas id="demographicsChart"></canvas>
                    </div>
                </div>
                <div class="glass-panel card" style="grid-column: span 2;">
                    <h3 class="text-gradient"><i class="fas fa-shield-alt"></i> Insurance Statistics</h3>
                    <div style="height: 220px; position: relative;">
                        <canvas id="insuranceChart"></canvas>
                    </div>
                </div>
            </div>
        `;

        this.initChart('revenueChart', 'line', chartsData.revenueLabels || ['Jan','Feb','Mar','Apr'], chartsData.revenueData || [120, 190, 150, 220], 'Revenue ($)', '#10b981');
        this.initChart('growthChart', 'bar', chartsData.revenueLabels || ['Jan','Feb','Mar','Apr'], chartsData.patientGrowthData || [80, 110, 95, 140], 'Patients', '#3b82f6');
        this.initChart('apptsChart', 'line', chartsData.appointmentLabels || ['Week 1','Week 2','Week 3','Week 4'], chartsData.appointmentData || [300, 450, 320, 500], 'Appointments', '#8b5cf6');
        this.initChart('admissionsChart', 'line', chartsData.appointmentLabels || ['Week 1','Week 2','Week 3','Week 4'], [50, 80, 60, 90], 'Admissions', '#ec4899');
        
        this.initChart('doctorPerfChart', 'bar', chartsData.doctorPerformanceLabels || ['Dr. Smith', 'Dr. Adams', 'Dr. Lee'], chartsData.doctorPerformanceData || [98, 95, 92], 'Score', '#f59e0b');
        this.initChart('deptWorkloadChart', 'bar', ['Cardiology', 'Orthopedics', 'Pediatrics', 'Neurology'], [350, 280, 420, 150], 'Visits', '#3b82f6');
        
        this.initChart('demographicsChart', 'doughnut', ['0-18', '19-40', '41-65', '65+'], [15, 35, 30, 20], 'Demographics', ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']);
        this.initChart('insuranceChart', 'doughnut', ['Insured (Private)', 'Insured (Gov)', 'Self-Pay', 'Other'], [45, 20, 30, 5], 'Insurance', ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981']);
    },

    initChart(id, type, labels, data, label, color) {
        const ctx = document.getElementById(id);
        if(!ctx) return;
        
        let datasets = [];
        if(type === 'doughnut') {
            datasets = [{
                data: data,
                backgroundColor: color,
                borderWidth: 1,
                borderColor: 'rgba(0,0,0,0.1)'
            }];
        } else {
            datasets = [{
                label: label,
                data: data,
                backgroundColor: (typeof color === 'string') ? color + '33' : color,
                borderColor: color,
                borderWidth: 2,
                tension: 0.4,
                fill: type === 'line'
            }];
        }

        new Chart(ctx, {
            type: type,
            data: { labels: labels, datasets: datasets },
            options: {
                responsive: true,
                plugins: { legend: { display: type === 'doughnut', position: 'right' }, tooltip: { enabled: true } },
                scales: type === 'doughnut' ? {} : {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } }
                }
            }
        });
    },

    renderDeptAnalytics(depts) {
        const container = document.getElementById('admin-dept-analytics-container');
        if(!container) return;
        
        let html = `
            <div class="glass-panel card mt-2">
                <h3 class="text-gradient mb-3"><i class="fas fa-building"></i> Department Analytics</h3>
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 15px;">
        `;
        
        depts.forEach(d => {
            html += `
                <div style="background: rgba(255,255,255,0.02); padding: 15px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                        <h4 style="color: var(--primary-color);">${d.name}</h4>
                        <span style="color: var(--success-color); font-weight: bold;">$${(d.revenue/1000).toFixed(1)}k</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 5px;">
                        <span>Doctors: <b style="color: var(--text-primary);">${d.doctors}</b></span>
                        <span>Patients: <b style="color: var(--text-primary);">${d.patients}</b></span>
                        <span>Wait: <b style="color: var(--text-primary);">${d.averageWaitTime}</b></span>
                    </div>
                    <div style="margin-top: 10px;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 4px;">
                            <span>Occupancy</span>
                            <span style="color: ${d.occupancy > 85 ? 'var(--error-color)' : 'var(--success-color)'}">${d.occupancy}%</span>
                        </div>
                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px;">
                            <div style="width: ${d.occupancy}%; height: 100%; background: ${d.occupancy > 85 ? 'var(--error-color)' : 'var(--success-color)'}; border-radius: 3px;"></div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `</div></div>`;
        container.innerHTML = html;
    },

    renderRecentActivities(activities) {
        const container = document.getElementById('admin-activities-container');
        if(!container) return;
        
        let html = `
            <div class="glass-panel card mt-2" style="height: 100%;">
                <h3 class="text-gradient mb-3"><i class="fas fa-history"></i> Recent Activities</h3>
                <div class="timeline" style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
        `;
        
        activities.forEach(act => {
            html += `
                <div class="timeline-item">
                    <div class="timeline-dot" style="background: ${act.color};"></div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                        <span style="color: var(--text-primary); font-weight: bold; font-size: 0.95rem;">${act.title}</span>
                        <span style="color: var(--text-secondary); font-size: 0.85rem;">${act.time}</span>
                    </div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">
                        <i class="fas ${act.icon}" style="margin-right: 5px; color: ${act.color};"></i> ${act.details}
                    </div>
                </div>
            `;
        });
        
        html += `</div></div>`;
        container.innerHTML = html;
    },
    
    renderEmergencyAlerts(alerts) {
        const container = document.getElementById('admin-alerts-container');
        if(!container) return;
        
        let html = `
            <div class="glass-panel card mt-2">
                <h3 class="text-gradient mb-3"><i class="fas fa-exclamation-circle"></i> Emergency Alerts</h3>
                <div style="display: flex; flex-direction: column; gap: 10px;">
        `;
        
        alerts.forEach(alert => {
            let color = 'var(--success-color)';
            if (alert.severity === 'critical') color = 'var(--error-color)';
            if (alert.severity === 'high') color = '#f97316';
            if (alert.severity === 'medium') color = 'var(--warning-color)';
            
            html += `
                <div style="background: ${color}22; border-left: 4px solid ${color}; padding: 10px 15px; border-radius: 4px; display: flex; align-items: center; justify-content: space-between;">
                    <span style="color: var(--text-primary); font-weight: 500;">${alert.message}</span>
                    <i class="fas fa-bell" style="color: ${color};"></i>
                </div>
            `;
        });
        
        html += `</div></div>`;
        container.innerHTML = html;
    },

    renderSystemHealth(health) {
        const container = document.getElementById('admin-health-container');
        if(!container) return;
        
        const getIndicator = (val) => {
            if (val.includes('Healthy') || val.includes('Online') || val.includes('Success') || val.includes('Connected') || val.includes('Stable')) return 'var(--success-color)';
            if (val.includes('Used') || val.includes('%')) {
                let num = parseInt(val);
                if (num > 85) return 'var(--error-color)';
                if (num > 70) return 'var(--warning-color)';
                return 'var(--success-color)';
            }
            return 'var(--text-secondary)';
        };

        container.innerHTML = `
            <div class="glass-panel card mt-2" style="flex: 1;">
                <h3 class="text-gradient mb-3"><i class="fas fa-server"></i> System Health</h3>
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); text-align: center; gap: 10px;">
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-database" style="color: ${getIndicator(health.database)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">Database</div>
                        <strong style="font-size: 0.85rem;">${health.database}</strong>
                    </div>
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-network-wired" style="color: ${getIndicator(health.api)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">API</div>
                        <strong style="font-size: 0.85rem;">${health.api}</strong>
                    </div>
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-microchip" style="color: ${getIndicator(health.cpu)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">CPU</div>
                        <strong style="font-size: 0.85rem;">${health.cpu}</strong>
                    </div>
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-memory" style="color: ${getIndicator(health.ram)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">RAM</div>
                        <strong style="font-size: 0.85rem;">${health.ram}</strong>
                    </div>
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-hdd" style="color: ${getIndicator(health.storage)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">Storage</div>
                        <strong style="font-size: 0.85rem;">${health.storage}</strong>
                    </div>
                    <div style="padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <i class="fas fa-envelope" style="color: ${getIndicator(health.email)}; font-size: 1.2rem;"></i>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:5px;">Email</div>
                        <strong style="font-size: 0.85rem;">${health.email}</strong>
                    </div>
                </div>
            </div>
        `;
    }
};
