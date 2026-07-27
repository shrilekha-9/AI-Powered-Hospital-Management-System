async function renderPatientManagement() {
    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0;">Patient Management</h2>
                <div style="display: flex; gap: 1rem;">
                    <div style="position: relative;">
                        <i class="fas fa-search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--admin-text-secondary);"></i>
                        <input type="text" id="patient-search" class="premium-input" placeholder="Search patients..." style="padding-left: 2.5rem; background: var(--admin-card-bg); border-color: var(--admin-card-border); color: white;" onkeyup="filterPatients()">
                    </div>
                    <button class="admin-btn admin-btn-outline"><i class="fas fa-filter"></i> Filters</button>
                    <button class="admin-btn admin-btn-outline"><i class="fas fa-file-export"></i> Export</button>
                    <button class="admin-btn admin-btn-primary"><i class="fas fa-plus"></i> Add Patient</button>
                </div>
            </div>

            <div class="admin-glass-card" style="padding: 0; overflow: hidden;">
                <div style="overflow-x: auto;">
                    <table class="admin-table" id="patients-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Patient Name</th>
                                <th>Email</th>
                                <th>Gender</th>
                                <th>Blood Group</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="patients-tbody">
                            <tr><td colspan="6" style="text-align: center; padding: 2rem;"><i class="fas fa-spinner fa-spin"></i> Loading...</td></tr>
                        </tbody>
                    </table>
                </div>
                <div style="padding: 1rem; border-top: 1px solid var(--admin-card-border); display: flex; justify-content: space-between; align-items: center;">
                    <span class="text-secondary" style="font-size: 0.9rem;">Showing <span id="pt-count">0</span> patients</span>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="admin-btn admin-btn-outline" style="padding: 0.3rem 0.6rem;" onclick="loadAdminPatients(0)">Prev</button>
                        <button class="admin-btn admin-btn-outline" style="padding: 0.3rem 0.6rem;" onclick="loadAdminPatients(1)">Next</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        loadAdminPatients(0);
    }, 100);

    return html;
}

window.adminPatientsData = [];

async function loadAdminPatients(page) {
    const tbody = document.getElementById('patients-tbody');
    try {
        const patients = await window.api.getAllPatients(page, 20);
        window.adminPatientsData = patients;
        
        if (!patients || patients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No patients found.</td></tr>';
            document.getElementById('pt-count').innerText = '0';
            return;
        }

        document.getElementById('pt-count').innerText = patients.length;
        renderPatientsTableRows(patients);
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--admin-danger);">Failed to load patients.</td></tr>';
    }
}

function renderPatientsTableRows(patients) {
    const tbody = document.getElementById('patients-tbody');
    tbody.innerHTML = patients.map(p => `
        <tr>
            <td>#${p.id}</td>
            <td style="font-weight: 600;">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=random" style="width: 24px; height: 24px; border-radius: 50%; vertical-align: middle; margin-right: 8px;">
                ${p.name}
            </td>
            <td style="color: var(--admin-text-secondary);">${p.email || 'N/A'}</td>
            <td>${p.gender || '-'}</td>
            <td><span class="admin-badge admin-badge-warning">${p.bloodGroup || '-'}</span></td>
            <td>
                <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="View Timeline" onclick="alert('Timeline coming soon')"><i class="fas fa-stream"></i></button>
                <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="Edit" onclick="alert('Edit form coming soon')"><i class="fas fa-edit"></i></button>
                <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem; color: var(--admin-danger); border-color: rgba(239, 68, 68, 0.3);" title="Soft Delete" onclick="deleteAdminPatient(${p.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

window.filterPatients = function() {
    const search = document.getElementById('patient-search').value.toLowerCase();
    const filtered = window.adminPatientsData.filter(p => 
        p.name.toLowerCase().includes(search) || (p.email && p.email.toLowerCase().includes(search))
    );
    renderPatientsTableRows(filtered);
}

window.deleteAdminPatient = async function(id) {
    if(!confirm('Are you sure you want to delete patient ' + id + '?')) return;
    try {
        await window.api.deletePatient(id);
        alert('Patient deleted successfully');
        loadAdminPatients(0);
    } catch(e) {
        alert('Failed to delete: ' + e.message);
    }
}
