function renderBillingAndPrescriptions(invoices, prescriptions) {
    let html = `<div class="dashboard-grid" style="margin-top: 1.5rem;">`;
    
    // Invoices Section
    html += `<div class="glass-card">
                <h3 class="text-gradient-premium">Billing & Invoices</h3>
                <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 1rem; max-height: 400px; overflow-y: auto;">
    `;
    
    if(!invoices || invoices.length === 0) {
        html += `<p>No invoices found.</p>`;
    } else {
        invoices.forEach(inv => {
            const dateStr = inv.issueDate ? new Date(inv.issueDate).toLocaleDateString() : 'N/A';
            const statusClass = inv.status === 'PAID' ? 'badge-success' : 'badge-danger';
            
            html += `
                <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--background-color);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <strong>Invoice #${inv.id}</strong>
                        <span class="badge ${statusClass}">${inv.status}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                        <span>Date: ${dateStr}</span>
                        <strong>$${inv.netAmount}</strong>
                    </div>
                    ${inv.insuranceCoverageAmount ? `<div style="font-size: 0.8rem; color: var(--success); margin-bottom: 0.5rem;"><i class="fas fa-shield-alt"></i> Insurance Covered: $${inv.insuranceCoverageAmount}</div>` : ''}
                    
                    <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                        <button class="btn-premium-outline" style="flex: 1; padding: 0.5rem;"><i class="fas fa-download"></i> PDF</button>
                        ${inv.status !== 'PAID' ? `<button class="btn-premium" style="flex: 1; padding: 0.5rem;"><i class="fas fa-credit-card"></i> Pay</button>` : ''}
                    </div>
                </div>
            `;
        });
    }
    html += `</div></div>`;
    
    // Prescriptions Section
    html += `<div class="glass-card">
                <h3 class="text-gradient-premium">Active Prescriptions</h3>
                <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 1rem; max-height: 400px; overflow-y: auto;">
    `;
    
    if(!prescriptions || prescriptions.length === 0) {
        html += `<p>No prescriptions found.</p>`;
    } else {
        prescriptions.forEach(p => {
            const dateStr = p.dateIssued ? new Date(p.dateIssued).toLocaleDateString() : 'N/A';
            
            html += `
                <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--background-color);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <strong><i class="fas fa-prescription-bottle-alt" style="color: var(--primary-color);"></i> Prescription #${p.id}</strong>
                        <span class="text-secondary" style="font-size: 0.85rem;">${dateStr}</span>
                    </div>
                    <div style="font-size: 0.9rem; margin-bottom: 1rem;">
                        ${p.medications || 'Medication details...'}
                    </div>
                    
                    <button class="btn-premium-outline" style="width: 100%; padding: 0.5rem;" onclick="explainPrescription(${p.id}, '${p.medications}')">
                        <i class="fas fa-magic"></i> AI Explain Medication
                    </button>
                    <div id="ai-rx-${p.id}" style="margin-top: 1rem; display: none; padding: 1rem; background: rgba(16, 185, 129, 0.1); border-radius: var(--radius-sm); border-left: 4px solid var(--success); font-size: 0.9rem;"></div>
                </div>
            `;
        });
    }
    
    html += `</div></div></div>`;
    return html;
}

window.explainPrescription = async function(id, medicationStr) {
    const rxDiv = document.getElementById('ai-rx-' + id);
    rxDiv.style.display = 'block';
    rxDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    
    try {
        const data = await window.api.request('/ai/explain-prescription', {
            method: 'POST',
            body: JSON.stringify({ medication: medicationStr, instructions: "Standard dosage" })
        });
        
        rxDiv.innerHTML = `<strong>AI Explanation:</strong> ${data.explanation}`;
    } catch(e) {
        rxDiv.innerHTML = '<span style="color: var(--danger);">Failed to fetch explanation.</span>';
    }
}
