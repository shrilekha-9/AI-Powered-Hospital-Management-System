class OperationsEnterpriseFeatures {
    constructor() {}

    async renderLabWorkspace() {
        try {
            const pendingOrders = await window.api.request('/labs/orders/pending');
            const allResults = await window.api.request('/labs/results');

            let html = `
                <div class="glass-panel p-4 mt-4" style="border-radius: 15px; animation: slideUp 0.5s ease-out;">
                    <h2 class="text-gradient mb-4"><i class="fas fa-flask"></i> Laboratory Workspace</h2>
                    
                    <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 20px;">
                        <!-- Pending Orders -->
                        <div class="glass-panel p-3" style="background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.2);">
                            <h4 class="text-warning mb-3">Pending Orders (${pendingOrders.length})</h4>
                            ${pendingOrders.map(order => `
                                <div class="glass-panel p-3 mb-2" style="background: rgba(0,0,0,0.3);">
                                    <div class="d-flex justify-content-between align-items-start">
                                        <div>
                                            <h5 class="text-white mb-1">${order.testName}</h5>
                                            <small class="text-secondary">Patient ID: ${order.clinicalRecord ? order.clinicalRecord.patientId : 'N/A'}</small>
                                        </div>
                                        <button class="btn btn-sm btn-primary" onclick="window.OperationsEnterprise.openLabResultModal(${order.id})">
                                            Enter Results
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                            ${pendingOrders.length === 0 ? '<p class="text-secondary">No pending orders.</p>' : ''}
                        </div>

                        <!-- Completed Results -->
                        <div class="glass-panel p-3" style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2);">
                            <h4 class="text-success mb-3">Recent Results</h4>
                            ${allResults.filter(r => r.processingStatus === 'COMPLETED').slice(0, 5).map(res => `
                                <div class="glass-panel p-3 mb-2" style="background: rgba(0,0,0,0.3);">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 class="text-white mb-1">Result #${res.id} - ${res.status}</h6>
                                            <small class="text-secondary">${res.resultDetails}</small>
                                        </div>
                                        <i class="fas fa-check-circle text-success"></i>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Lab Result Modal -->
                <div id="lab-result-modal-overlay" class="modal-overlay" onclick="window.OperationsEnterprise.closeLabResultModal()"></div>
                <div id="lab-result-modal" class="modal-content glass-card" style="max-width: 500px;">
                    <h3 class="text-gradient-premium">Enter Lab Results</h3>
                    <input type="hidden" id="lab-order-id">
                    <div class="form-group mt-3">
                        <label>Result Status</label>
                        <select id="lab-result-status" class="premium-input">
                            <option value="NORMAL">Normal</option>
                            <option value="ABNORMAL">Abnormal</option>
                            <option value="CRITICAL">Critical</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Result Details</label>
                        <textarea id="lab-result-details" class="premium-input" rows="4" placeholder="Enter findings..."></textarea>
                    </div>
                    <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                        <button class="btn-premium-outline" onclick="window.OperationsEnterprise.closeLabResultModal()">Cancel</button>
                        <button class="btn-premium" onclick="window.OperationsEnterprise.submitLabResult()">Submit Results</button>
                    </div>
                </div>
            `;
            document.getElementById('app').innerHTML = html;
        } catch (e) {
            window.showNotification("Error loading lab workspace: " + e.message, true);
        }
    }

    openLabResultModal(orderId) {
        document.getElementById('lab-order-id').value = orderId;
        document.getElementById('lab-result-details').value = '';
        document.getElementById('lab-result-modal-overlay').classList.add('active');
        document.getElementById('lab-result-modal').classList.add('active');
    }

    closeLabResultModal() {
        document.getElementById('lab-result-modal-overlay').classList.remove('active');
        document.getElementById('lab-result-modal').classList.remove('active');
    }

    async submitLabResult() {
        const orderId = document.getElementById('lab-order-id').value;
        const status = document.getElementById('lab-result-status').value;
        const details = document.getElementById('lab-result-details').value;

        if (!details) return window.showNotification("Please enter result details.", true);

        try {
            await window.api.request(`/labs/results/${orderId}/upload`, {
                method: 'POST',
                body: JSON.stringify({ resultDetails: details, status: status, hl7Payload: "MOCKED_HL7_PAYLOAD" })
            });
            window.showNotification("Lab results uploaded successfully!", false);
            this.closeLabResultModal();
            this.renderLabWorkspace(); // Refresh
        } catch (e) {
            window.showNotification("Failed to upload lab results: " + e.message, true);
        }
    }

    async renderPharmacyWorkspace() {
        try {
            const pendingRx = await window.api.request('/pharmacy/prescriptions/pending');
            const inventory = await window.api.request('/pharmacy/inventory');
            const alerts = await window.api.request('/pharmacy/inventory/alerts');

            let html = `
                <div class="glass-panel p-4 mt-4" style="border-radius: 15px; animation: slideUp 0.5s ease-out;">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h2 class="text-gradient"><i class="fas fa-pills"></i> Pharmacy Workspace</h2>
                        ${(alerts.lowStock || []).length + (alerts.expiringSoon || []).length > 0 ? `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid #ef4444;"><i class="fas fa-exclamation-triangle"></i> ${(alerts.lowStock || []).length + (alerts.expiringSoon || []).length} Alerts</span>` : ''}
                    </div>
                    
                    <div class="grid" style="grid-template-columns: 2fr 1fr; gap: 20px;">
                        <!-- Pending Prescriptions -->
                        <div class="glass-panel p-3" style="background: rgba(59, 130, 246, 0.05); border: 1px solid rgba(59, 130, 246, 0.2);">
                            <h4 class="text-primary mb-3">Pending e-Prescriptions</h4>
                            <div class="table-responsive">
                                <table class="table table-dark table-hover mb-0" style="background: transparent;">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Medication</th>
                                            <th>Dosage</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${pendingRx.map(rx => `
                                            <tr>
                                                <td class="text-secondary">${new Date(rx.prescribedDate).toLocaleDateString()}</td>
                                                <td class="text-white">${rx.medicationName}</td>
                                                <td class="text-secondary">${rx.dosage}</td>
                                                <td><button class="btn btn-sm btn-success" onclick="window.OperationsEnterprise.dispenseMedication(${rx.id})">Dispense</button></td>
                                            </tr>
                                        `).join('')}
                                        ${pendingRx.length === 0 ? '<tr><td colspan="4" class="text-center text-secondary">No pending prescriptions.</td></tr>' : ''}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- Inventory alerts -->
                        <div class="glass-panel p-3" style="background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.2);">
                            <h4 class="text-danger mb-3">Stock Alerts</h4>
                            ${(alerts.lowStock || []).map(item => `
                                <div class="glass-panel p-2 mb-2" style="background: rgba(0,0,0,0.3); border-left: 3px solid #ef4444;">
                                    <h6 class="text-white mb-0">${item.name}</h6>
                                    <small class="text-danger">Stock: ${item.currentStock} (Min: ${item.minimumStockLevel})</small>
                                </div>
                            `).join('')}
                            ${(alerts.expiringSoon || []).map(item => `
                                <div class="glass-panel p-2 mb-2" style="background: rgba(0,0,0,0.3); border-left: 3px solid #f59e0b;">
                                    <h6 class="text-white mb-0">${item.name}</h6>
                                    <small class="text-warning">Expires: ${item.expiryDate}</small>
                                </div>
                            `).join('')}
                            ${(alerts.lowStock || []).length === 0 && (alerts.expiringSoon || []).length === 0 ? '<p class="text-secondary">Inventory levels look good.</p>' : ''}
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('app').innerHTML = html;
        } catch (e) {
            window.showNotification("Error loading pharmacy workspace: " + e.message, true);
        }
    }

    async dispenseMedication(rxId) {
        window.showNotification("Dispensing medication is handled via pharmacy barcode scanner in full version.", false);
        // We would call a dispense endpoint here
    }

    async renderReceptionWorkspace() {
        try {
            const activeAdmissions = await window.api.request('/api/admissions/active');

            let html = `
                <div class="glass-panel p-4 mt-4" style="border-radius: 15px; animation: slideUp 0.5s ease-out;">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h2 class="text-gradient"><i class="fas fa-user-nurse"></i> Reception & Admissions</h2>
                        <button class="btn btn-primary"><i class="fas fa-plus"></i> New Admission</button>
                    </div>
                    
                    <div class="glass-panel p-3">
                        <h4 class="text-white mb-3">Active Admissions</h4>
                        <div class="table-responsive">
                            <table class="table table-dark table-hover mb-0" style="background: transparent;">
                                <thead>
                                    <tr>
                                        <th>Patient ID</th>
                                        <th>Admitted On</th>
                                        <th>Bed</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${activeAdmissions.map(adm => `
                                        <tr>
                                            <td class="text-white">PID-${adm.patient.id}</td>
                                            <td class="text-secondary">${new Date(adm.admissionDate).toLocaleDateString()}</td>
                                            <td class="text-secondary">${adm.bed.wardName} - ${adm.bed.bedNumber}</td>
                                            <td><span class="badge" style="background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid #10b981;">Admitted</span></td>
                                            <td><button class="btn btn-sm btn-outline-danger" onclick="window.OperationsEnterprise.dischargePatient(${adm.id})">Discharge</button></td>
                                        </tr>
                                    `).join('')}
                                    ${activeAdmissions.length === 0 ? '<tr><td colspan="5" class="text-center text-secondary">No active admissions.</td></tr>' : ''}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('app').innerHTML = html;
        } catch (e) {
            window.showNotification("Error loading reception workspace: " + e.message, true);
        }
    }

    async dischargePatient(admissionId) {
        if (!confirm('Discharge this patient and free the bed?')) return;
        try {
            await window.api.request(`/api/admissions/${admissionId}/discharge`, { method: 'POST' });
            window.showNotification("Patient discharged successfully.", false);
            this.renderReceptionWorkspace(); // Refresh
        } catch (e) {
            window.showNotification("Discharge failed: " + e.message, true);
        }
    }

    async renderEmergencyWorkspace() {
        try {
            const queue = await window.api.request('/emergency/queue');

            let html = `
                <div class="glass-panel p-4 mt-4" style="border-radius: 15px; animation: slideUp 0.5s ease-out; border-top: 4px solid #ef4444;">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h2 class="text-gradient"><i class="fas fa-ambulance"></i> Emergency SOS Command</h2>
                    </div>
                    
                    <div class="glass-panel p-3" style="background: rgba(239, 68, 68, 0.05);">
                        <h4 class="text-danger mb-3">Active Emergencies</h4>
                        <div class="table-responsive">
                            <table class="table table-dark table-hover mb-0" style="background: transparent;">
                                <thead>
                                    <tr>
                                        <th>Reported At</th>
                                        <th>Patient/Location</th>
                                        <th>Symptoms</th>
                                        <th>Ambulance</th>
                                        <th>Severity</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${queue.map(q => `
                                        <tr style="border-left: 3px solid ${q.severityLevel === 'CRITICAL' ? '#ef4444' : '#f59e0b'}">
                                            <td class="text-secondary">${new Date(q.reportedAt).toLocaleTimeString()}</td>
                                            <td class="text-white">${q.patientName || q.patient?.user?.username || 'Unknown'} <br><small class="text-secondary">${q.location || 'In-hospital'}</small></td>
                                            <td class="text-secondary">${q.reportedSymptoms}</td>
                                            <td class="text-info">${q.requiresAmbulance ? (q.ambulanceStatus || 'DISPATCHED') : 'N/A'}</td>
                                            <td><span class="badge" style="background: ${q.severityLevel === 'CRITICAL' ? 'rgba(239,68,68,0.2);color:#ef4444' : 'rgba(245,158,11,0.2);color:#f59e0b'}">${q.severityLevel}</span></td>
                                            <td>
                                                <button class="btn btn-sm btn-success" onclick="window.OperationsEnterprise.admitEmergency(${q.id}, '${q.patient?.id || ''}')">Admit</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                    ${queue.length === 0 ? '<tr><td colspan="6" class="text-center text-secondary">No active emergency requests.</td></tr>' : ''}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('app').innerHTML = html;
        } catch (e) {
            window.showNotification("Error loading emergency workspace: " + e.message, true);
        }
    }

    async admitEmergency(queueId, patientId) {
        try {
            await window.api.request(`/emergency/${queueId}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status: 'ADMITTED' })
            });
            window.showNotification("Emergency admitted to ward.", false);
            this.renderEmergencyWorkspace(); // Refresh
        } catch (e) {
            window.showNotification("Action failed: " + e.message, true);
        }
    }
}

window.OperationsEnterprise = new OperationsEnterpriseFeatures();
