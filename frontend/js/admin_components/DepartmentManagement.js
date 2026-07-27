async function renderDepartmentManagement() {
    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0;">Department Management</h2>
                <button class="admin-btn admin-btn-primary" onclick="showAddDeptModal()"><i class="fas fa-plus"></i> Add Department</button>
            </div>

            <div class="admin-glass-card" style="padding: 0; overflow: hidden;">
                <table class="admin-table" id="depts-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Department Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="depts-tbody">
                        <tr><td colspan="5" style="text-align: center; padding: 2rem;"><i class="fas fa-spinner fa-spin"></i> Loading...</td></tr>
                    </tbody>
                </table>
            </div>

            <!-- Add Dept Modal -->
            <div id="add-dept-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2000; align-items: center; justify-content: center; backdrop-filter: blur(5px);">
                <div class="admin-glass-card" style="width: 100%; max-width: 500px; padding: 2rem;">
                    <h3 style="margin-top: 0;">Add Department</h3>
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label>Department Name</label>
                        <input type="text" id="dept-name" class="premium-input" placeholder="e.g. Cardiology">
                    </div>
                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label>Description</label>
                        <textarea id="dept-desc" class="premium-input" rows="3" placeholder="Description..."></textarea>
                    </div>
                    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                        <button class="admin-btn admin-btn-outline" onclick="closeAddDeptModal()">Cancel</button>
                        <button class="admin-btn admin-btn-primary" onclick="submitAddDept()">Save Department</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        loadAdminDepartments();
    }, 100);

    return html;
}

async function loadAdminDepartments() {
    const tbody = document.getElementById('depts-tbody');
    try {
        const depts = await window.api.getPublicDepartments(); // Assume it returns all departments
        
        if (!depts || depts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">No departments found.</td></tr>';
            return;
        }

        tbody.innerHTML = depts.map(d => `
            <tr>
                <td>#${d.id}</td>
                <td style="font-weight: 600;"><i class="fas fa-building" style="color: var(--admin-primary); margin-right: 8px;"></i>${d.name}</td>
                <td style="color: var(--admin-text-secondary);">${d.description || '-'}</td>
                <td><span class="admin-badge admin-badge-success">Active</span></td>
                <td>
                    <button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="Edit"><i class="fas fa-edit"></i></button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--admin-danger);">Failed to load departments.</td></tr>';
    }
}

window.showAddDeptModal = function() { document.getElementById('add-dept-modal').style.display = 'flex'; }
window.closeAddDeptModal = function() { document.getElementById('add-dept-modal').style.display = 'none'; }

window.submitAddDept = async function() {
    const name = document.getElementById('dept-name').value;
    const desc = document.getElementById('dept-desc').value;
    
    if(!name) { alert('Name is required'); return; }
    
    try {
        await window.api.addDepartment({ name, description: desc });
        alert('Department added successfully!');
        closeAddDeptModal();
        loadAdminDepartments();
    } catch(e) {
        alert('Failed to add: ' + e.message);
    }
}
