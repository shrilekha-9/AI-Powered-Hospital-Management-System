async function renderBillingManagement() {
    let invoices = [];
    try {
        invoices = await window.api.request('/api/v1/billing/invoices');
    } catch (e) {
        console.error("Failed to load invoices", e);
    }
    
    let totalRevenue = invoices.filter(i => i.status === 'PAID').reduce((acc, i) => acc + i.totalAmount, 0);
    let pendingPayments = invoices.filter(i => i.status === 'PENDING').reduce((acc, i) => acc + i.totalAmount, 0);

    let html = `
        <div class="admin-content" style="animation: slideUp 0.5s ease-out;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0; background: linear-gradient(90deg, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;"><i class="fas fa-file-invoice-dollar"></i> Billing & Financials</h2>
                <div style="display: flex; gap: 1rem;">
                    <button class="admin-btn admin-btn-outline" onclick="window.open('/reports/invoices/excel', '_blank')"><i class="fas fa-file-excel"></i> Export Excel</button>
                    <button class="admin-btn admin-btn-outline" onclick="window.open('/reports/patients/pdf', '_blank')"><i class="fas fa-file-pdf"></i> Export Patients</button>
                    <button class="admin-btn admin-btn-primary" onclick="alert('Generate Invoice form coming soon')"><i class="fas fa-plus"></i> Create Invoice</button>
                </div>
            </div>

            <div class="kpi-grid" style="margin-bottom: 2rem;">
                ${createKpiCard('Total Revenue', '$' + totalRevenue.toLocaleString(), 'fa-dollar-sign', 'var(--admin-success)')}
                ${createKpiCard('Pending Payments', '$' + pendingPayments.toLocaleString(), 'fa-clock', 'var(--admin-warning)')}
                ${createKpiCard('Total Invoices', invoices.length, 'fa-file-invoice', 'var(--admin-primary)')}
                ${createKpiCard('Refunds Processed', '$0', 'fa-undo', 'var(--admin-danger)')}
            </div>

            <div class="admin-glass-card" style="padding: 0; overflow: hidden;">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Invoice ID</th>
                            <th>Patient</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${invoices.map(inv => `
                        <tr>
                            <td>#INV-${inv.id}</td>
                            <td style="font-weight: 600;">${inv.patient?.user?.username || 'Unknown'}</td>
                            <td>${inv.issueDate ? new Date(inv.issueDate).toLocaleDateString() : 'N/A'}</td>
                            <td>$${inv.totalAmount.toLocaleString()}</td>
                            <td><span class="admin-badge admin-badge-${inv.status === 'PAID' ? 'success' : (inv.status === 'PENDING' ? 'warning' : 'danger')}">${inv.status}</span></td>
                        </tr>
                        `).join('')}
                        ${invoices.length === 0 ? '<tr><td colspan="5" class="text-center">No invoices found.</td></tr>' : ''}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    return html;
}
