function renderAnalytics() {
    // Generate mock data for the charts since we don't have enough vitals in DB
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    setTimeout(() => {
        const bpCtx = document.getElementById('bpChart');
        if(bpCtx) {
            new Chart(bpCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Systolic',
                        data: [120, 122, 119, 121, 118, 120, 119],
                        borderColor: '#3b82f6',
                        tension: 0.4
                    }, {
                        label: 'Diastolic',
                        data: [80, 82, 79, 80, 78, 80, 79],
                        borderColor: '#10b981',
                        tension: 0.4
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
        
        const hrCtx = document.getElementById('hrChart');
        if(hrCtx) {
            new Chart(hrCtx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Heart Rate (bpm)',
                        data: [72, 75, 71, 74, 70, 72, 71],
                        backgroundColor: '#ef4444'
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
    }, 200);

    return `
        <div class="glass-card" style="margin-top: 1.5rem;">
            <h3 class="text-gradient-premium">Health Analytics</h3>
            <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
                <div>
                    <h4 class="text-secondary text-center">Blood Pressure</h4>
                    <div style="height: 250px;"><canvas id="bpChart"></canvas></div>
                </div>
                <div>
                    <h4 class="text-secondary text-center">Heart Rate</h4>
                    <div style="height: 250px;"><canvas id="hrChart"></canvas></div>
                </div>
            </div>
        </div>
    `;
}
