async function renderDoctorManagement() {
    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0;">Doctor Management</h2>
                <div style="display: flex; gap: 1rem;">
                    <div style="position: relative;">
                        <i class="fas fa-search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--admin-text-secondary);"></i>
                        <input type="text" id="doctor-search" class="premium-input" placeholder="Search doctors..." style="padding-left: 2.5rem; background: var(--admin-card-bg); border-color: var(--admin-card-border); color: white;" onkeyup="filterDoctors()">
                    </div>
                    <button class="admin-btn admin-btn-outline"><i class="fas fa-file-export"></i> Export</button>
                    <button class="admin-btn admin-btn-primary" onclick="showOnboardModal()"><i class="fas fa-plus"></i> Onboard Doctor</button>
                </div>
            </div>

            <div class="admin-glass-card" style="padding: 0; overflow: hidden;">
                <div style="overflow-x: auto;">
                    <table class="admin-table" id="doctors-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Doctor Name</th>
                                <th>Email</th>
                                <th>Specialization</th>
                                <th>Availability</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="doctors-tbody">
                            <tr><td colspan="6" style="text-align: center; padding: 2rem;"><i class="fas fa-spinner fa-spin"></i> Loading...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Onboard Doctor Modal (Hidden by default) -->
            <div id="onboard-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2000; align-items: center; justify-content: center; backdrop-filter: blur(5px);">
                <div class="admin-glass-card" style="width: 100%; max-width: 500px; padding: 2rem;">
                    <h3 style="margin-top: 0;">Onboard New Doctor</h3>
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label>Name</label>
                        <input type="text" id="doc-name" class="premium-input" placeholder="Dr. John Doe">
                    </div>
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label>Specialization</label>
                        <input type="text" id="doc-spec" class="premium-input" placeholder="Cardiology">
                    </div>
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label>Email</label>
                        <input type="email" id="doc-email" class="premium-input" placeholder="doctor@hospital.com">
                    </div>
                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label>Temporary Password</label>
                        <input type="password" id="doc-pass" class="premium-input">
                    </div>
                    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                        <button class="admin-btn admin-btn-outline" onclick="closeOnboardModal()">Cancel</button>
                        <button class="admin-btn admin-btn-primary" onclick="submitOnboardDoctor()">Save Doctor</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        loadAdminDoctors();
    }, 100);

    return html;
}

window.adminDoctorsData = [];

async function loadAdminDoctors() {
    const tbody = document.getElementById('doctors-tbody');
    try {
        const doctors = await window.api.getPublicDoctors(); // Or admin specific endpoint
        window.adminDoctorsData = doctors;
        
        if (!doctors || doctors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No doctors found.</td></tr>';
            return;
        }

        renderDoctorsTableRows(doctors);
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--admin-danger);">Failed to load doctors.</td></tr>';
    }
}

function renderDoctorsTableRows(doctors) {
    const tbody = document.getElementById('doctors-tbody');
    tbody.innerHTML = doctors.map(d => `
        <tr>
            <td>#${d.id}</td>
            <td style="font-weight: 600;">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=10b981&color=fff" style="width: 24px; height: 24px; border-radius: 50%; vertical-align: middle; margin-right: 8px;">
                ${d.name}
            </td>
            <td style="color: var(--admin-text-secondary);">${d.email || 'N/A'}</td>
            <td><span class="admin-badge admin-badge-success">${d.specialization || 'General'}</span></td>
            <td><span class="admin-badge admin-badge-success" style="background: rgba(16, 185, 129, 0.1); border: none;">Available</span></td>
            <td>
                <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="View Performance" onclick="alert('Performance stats coming soon')"><i class="fas fa-chart-line"></i></button>
                <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem; color: var(--admin-danger); border-color: rgba(239, 68, 68, 0.3);" title="Remove Doctor" onclick="deleteAdminDoctor(${d.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

window.filterDoctors = function() {
    const search = document.getElementById('doctor-search').value.toLowerCase();
    const filtered = window.adminDoctorsData.filter(d => 
        d.name.toLowerCase().includes(search) || (d.specialization && d.specialization.toLowerCase().includes(search))
    );
    renderDoctorsTableRows(filtered);
}

window.showOnboardModal = function() { document.getElementById('onboard-modal').style.display = 'flex'; }
window.closeOnboardModal = function() { document.getElementById('onboard-modal').style.display = 'none'; }

window.submitOnboardDoctor = async function() {
    const name = document.getElementById('doc-name').value;
    const spec = document.getElementById('doc-spec').value;
    const email = document.getElementById('doc-email').value;
    const pass = document.getElementById('doc-pass').value;
    
    if(!name || !spec || !email || !pass) {
        alert('Please fill all fields');
        return;
    }
    
    try {
        await window.api.onboardDoctor({ name, specialization: spec, email, password: pass });
        alert('Doctor onboarded successfully!');
        closeOnboardModal();
        loadAdminDoctors();
    } catch(e) {
        alert('Failed to onboard: ' + e.message);
    }
}
window.deleteAdminDoctor = async function(id) {
    if(!confirm('Are you sure you want to delete doctor ' + id + '?')) return;
    try {
        await window.api.deleteDoctor(id);
        alert('Doctor deleted successfully');
        loadAdminDoctors();
    } catch(e) {
        alert('Failed to delete: ' + e.message);
    }
}
