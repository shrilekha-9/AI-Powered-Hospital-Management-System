async function renderAiCommandCenter() {
    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0; background: linear-gradient(to right, #8b5cf6, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">AI Insights & Forecasting</h2>
                <button class="admin-btn admin-btn-primary" onclick="loadAiInsights()"><i class="fas fa-sync-alt"></i> Refresh AI Analysis</button>
            </div>

            <div class="admin-glass-card" style="margin-bottom: 2rem; border-left: 4px solid var(--admin-purple);">
                <div style="display: flex; align-items: flex-start; gap: 1rem;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(139, 92, 246, 0.2); color: var(--admin-purple); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; flex-shrink: 0;">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div style="flex: 1;">
                        <h3 style="margin-top: 0; margin-bottom: 0.5rem;">IntelliCare AI Analysis</h3>
                        <div id="ai-insights-content" style="line-height: 1.6; color: var(--admin-text-primary);">
                            <i class="fas fa-spinner fa-spin"></i> Generating insights...
                        </div>
                    </div>
                </div>
            </div>

            <div class="charts-grid">
                <div class="admin-glass-card">
                    <h3 style="margin-top: 0;">Load Forecasting (Next 7 Days)</h3>
                    <canvas id="loadForecastChart" height="250"></canvas>
                </div>
                <div class="admin-glass-card">
                    <h3 style="margin-top: 0;">Predicted Staff Scheduling</h3>
                    <p class="text-secondary" style="font-size: 0.9rem;">AI recommendation based on expected patient surge.</p>
                    <table class="admin-table mt-2">
                        <thead>
                            <tr><th>Department</th><th>Current Staff</th><th>Recommended</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>Emergency</td><td>8</td><td><strong style="color: var(--admin-warning);">12</strong> <i class="fas fa-arrow-up" style="color: var(--admin-warning); font-size: 0.8rem;"></i></td></tr>
                            <tr><td>Cardiology</td><td>4</td><td>4 <i class="fas fa-minus" style="color: var(--admin-text-secondary); font-size: 0.8rem;"></i></td></tr>
                            <tr><td>Pediatrics</td><td>6</td><td><strong style="color: var(--admin-warning);">8</strong> <i class="fas fa-arrow-up" style="color: var(--admin-warning); font-size: 0.8rem;"></i></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        loadAiInsights();
        initForecastChart();
    }, 100);

    return html;
}

async function loadAiInsights() {
    const container = document.getElementById('ai-insights-content');
    if(!container) return;
    
    container.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing live hospital data...';
    
    try {
        const response = await window.api.request('/ai/command-center/insights');
        // Parse markdown if needed, or just insert as text
        container.innerHTML = response.insights.replace(/\n/g, '<br>');
    } catch(e) {
        container.innerHTML = '<span style="color: var(--admin-danger);">Failed to connect to AI Command Center.</span>';
    }
}

function initForecastChart() {
    const ctx = document.getElementById('loadForecastChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Expected Patients',
                    data: [120, 150, 140, 180, 200, 160, 110],
                    backgroundColor: 'rgba(139, 92, 246, 0.7)',
                    borderRadius: 4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
}
