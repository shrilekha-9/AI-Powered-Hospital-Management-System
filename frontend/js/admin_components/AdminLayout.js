function renderAdminSidebar() {
    const currentHash = window.location.hash || '#admin-dashboard';
    
    const menuItems = [
        { id: 'dashboard', icon: 'fa-chart-pie', text: 'Dashboard', hash: '#admin-dashboard' },
        { id: 'patients', icon: 'fa-user-injured', text: 'Patients', hash: '#admin-patients' },
        { id: 'doctors', icon: 'fa-user-md', text: 'Doctors', hash: '#admin-doctors' },
        { id: 'nurses', icon: 'fa-user-nurse', text: 'Nurses', hash: '#admin-nurses' },
        { id: 'departments', icon: 'fa-building', text: 'Departments', hash: '#admin-departments' },
        { id: 'appointments', icon: 'fa-calendar-check', text: 'Appointments', hash: '#admin-appointments' },
        { id: 'emergency', icon: 'fa-ambulance', text: 'Emergency', hash: '#admin-emergency' },
        { id: 'pharmacy', icon: 'fa-pills', text: 'Pharmacy', hash: '#admin-pharmacy' },
        { id: 'laboratory', icon: 'fa-flask', text: 'Laboratory', hash: '#admin-laboratory' },
        { id: 'billing', icon: 'fa-file-invoice-dollar', text: 'Billing', hash: '#admin-billing' },
        { id: 'inventory', icon: 'fa-boxes', text: 'Inventory', hash: '#admin-inventory' },
        { id: 'staff', icon: 'fa-users', text: 'Staff', hash: '#admin-staff' },
        { id: 'reports', icon: 'fa-file-alt', text: 'Reports', hash: '#admin-reports' },
        { id: 'ai-insights', icon: 'fa-brain', text: 'AI Insights', hash: '#admin-ai-insights' },
        { id: 'audit-logs', icon: 'fa-history', text: 'Audit Logs', hash: '#admin-audit-logs' },
        { id: 'settings', icon: 'fa-cog', text: 'Settings', hash: '#admin-settings' }
    ];

    let html = `
        <div class="admin-sidebar" id="admin-sidebar">
            <div class="admin-sidebar-header">
                <span style="color: var(--admin-primary); margin-right: 10px;">✚</span> IntelliCare CMD
            </div>
            <ul class="admin-sidebar-menu">
    `;

    menuItems.forEach(item => {
        const isActive = currentHash === item.hash ? 'active' : '';
        html += `
            <li>
                <a href="${item.hash}" class="admin-sidebar-item ${isActive}">
                    <i class="fas ${item.icon}"></i>
                    ${item.text}
                </a>
            </li>
        `;
    });

    html += `
            </ul>
        </div>
    `;
    return html;
}

function renderAdminTopbar() {
    return `
        <div class="admin-topbar">
            <div>
                <button class="btn-premium-outline" style="border: none; font-size: 1.2rem;" onclick="toggleAdminSidebar()">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <button class="btn-premium-outline" style="border-radius: 50%; width: 40px; height: 40px; padding: 0;">
                    <i class="fas fa-bell"></i>
                </button>
                <div style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;" onclick="logout()">
                    <img src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff" style="width: 35px; border-radius: 50%;" />
                    <span style="font-weight: 600;">Admin User</span>
                    <i class="fas fa-sign-out-alt" style="margin-left: 0.5rem; color: var(--admin-danger);"></i>
                </div>
            </div>
        </div>
    `;
}

window.toggleAdminSidebar = function() {
    const sidebar = document.getElementById('admin-sidebar');
    if (sidebar.style.transform === 'translateX(-100%)') {
        sidebar.style.transform = 'translateX(0)';
    } else {
        sidebar.style.transform = 'translateX(-100%)';
    }
}
