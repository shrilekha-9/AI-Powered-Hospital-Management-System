function renderClinicalTimeline(records) {
    if(!records || records.length === 0) {
        return `
            <div class="glass-card" style="margin-top: 1.5rem;">
                <h3 class="text-gradient-premium">Clinical Records Timeline</h3>
                <p>No records found.</p>
            </div>
        `;
    }

    let html = `
        <div class="glass-card" style="margin-top: 1.5rem;">
            <h3 class="text-gradient-premium mb-4">Clinical Records Timeline</h3>
            <div class="timeline">
    `;

    records.forEach(r => {
        const dateStr = new Date(r.recordDate).toLocaleString();
        html += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div style="background: var(--background-color); border: 1px solid var(--border-color); padding: 1rem; border-radius: var(--radius-md);">
                    <div style="display: flex; justify-content: space-between;">
                        <h4 style="margin-top: 0; margin-bottom: 0.5rem; color: var(--primary-color);">${dateStr}</h4>
                        <button class="btn-premium-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" onclick="summarizeRecord(${r.id}, '${r.diagnosis}', '${r.symptoms}')"><i class="fas fa-magic"></i> AI Summary</button>
                    </div>
                    <p><strong>Diagnosis:</strong> ${r.diagnosis}</p>
                    <p><strong>Symptoms:</strong> ${r.symptoms || 'N/A'}</p>
                    <div id="ai-summary-${r.id}" style="margin-top: 1rem; display: none; padding: 1rem; background: rgba(37, 99, 235, 0.1); border-radius: var(--radius-sm); border-left: 4px solid var(--primary-color);"></div>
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

window.summarizeRecord = async function(id, diagnosis, symptoms) {
    const summaryDiv = document.getElementById('ai-summary-' + id);
    summaryDiv.style.display = 'block';
    summaryDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating summary...';
    
    try {
        const data = await window.api.request('/ai/summarize-record', {
            method: 'POST',
            body: JSON.stringify({ diagnosis, symptoms })
        });
        
        summaryDiv.innerHTML = `<strong>AI Summary:</strong> ${data.summary}`;
    } catch(e) {
        summaryDiv.innerHTML = '<span style="color: var(--danger);">Failed to generate summary.</span>';
    }
}
