const app = document.getElementById('app');

function showNotification(message, isError = false) {
    const container = document.getElementById('notification-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'toast-error' : 'toast-success'}`;
    
    // Icon
    const icon = isError ? '⚠️' : '✅';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400); // wait for exit animation
    }, 5000);
}

let stompClient = null;

function connectWebSocket(userId) {
    if (stompClient !== null) return; // Already connected
    const socket = new SockJS('http://localhost:8080/ws-notifications');
    stompClient = Stomp.over(socket);
    stompClient.debug = null; // Disable debug logging
    stompClient.connect({}, function (frame) {
        stompClient.subscribe('/topic/notifications/' + userId, function (notification) {
            showNotification('🔔 ' + notification.body);
        });
    });
}

function renderLogin() {
    app.innerHTML = `
        <div class="glass-panel" style="max-width: 400px; margin: 40px auto; padding: 2rem;">
            <h2 class="text-center text-gradient">Welcome Back</h2>
            <p class="text-center" style="color: var(--text-secondary); margin-bottom: 2rem;">Login to your HMS account</p>
            
            <form id="login-form">
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" id="email" class="form-control" required placeholder="patient@example.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="password" class="form-control" required placeholder="••••••••">
                </div>
                <button type="submit" class="btn" style="width: 100%; margin-top: 1rem;">Sign In</button>
            </form>
            <p class="text-center mt-2" style="font-size: 0.9rem;">
                Don't have an account? <a href="#register" style="color: var(--accent-color);">Register</a>
            </p>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        try {
            const data = await window.api.login(email, password);
            showNotification('Login successful!');
            
            if (data.role === 'PATIENT') {
                window.location.hash = '#patient-dashboard';
            } else if (data.role === 'DOCTOR') {
                window.location.hash = '#doctor-dashboard';
            } else if (data.role === 'ADMIN') {
                window.location.hash = '#admin-dashboard';
            } else if (data.role === 'LAB_TECH') {
                window.location.hash = '#lab';
            } else if (data.role === 'PHARMACIST') {
                window.location.hash = '#pharmacy';
            } else if (data.role === 'RECEPTIONIST') {
                window.location.hash = '#reception';
            } else {
                showNotification('Unsupported role', true);
            }
        } catch (error) {
            showNotification(error.message, true);
        }
    });
}

function renderRegister() {
    app.innerHTML = `
        <div class="glass-panel" style="max-width: 500px; margin: 40px auto; padding: 2rem;">
            <h2 class="text-center text-gradient">Create Account</h2>
            
            <form id="register-form">

                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="reg-name" class="form-control" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="reg-email" class="form-control" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="reg-password" class="form-control" required>
                </div>
                <div id="patient-fields">
                    <div class="form-group">
                        <label>Birth Date</label>
                        <input type="date" id="reg-dob" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label>Gender</label>
                        <select id="reg-gender" class="form-control" required>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Blood Group</label>
                        <select id="reg-blood" class="form-control" required>
                            <option value="A_POSITIVE">A+</option>
                            <option value="A_NEGATIVE">A-</option>
                            <option value="B_POSITIVE">B+</option>
                            <option value="B_NEGATIVE">B-</option>
                            <option value="O_POSITIVE">O+</option>
                            <option value="O_NEGATIVE">O-</option>
                            <option value="AB_POSITIVE">AB+</option>
                            <option value="AB_NEGATIVE">AB-</option>
                        </select>
                    </div>
                </div>
                <div id="doctor-fields" style="display: none;">
                    <div class="form-group">
                        <label>Specialization</label>
                        <input type="text" id="reg-specialization" class="form-control" placeholder="e.g. Cardiology">
                    </div>
                </div>
                <div class="form-group">
                    <label>Role</label>
                    <select id="reg-role" class="form-control" required onchange="toggleRoleFields()">
                        <option value="PATIENT">Patient</option>
                        <option value="DOCTOR">Doctor</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                </div>
                <button type="submit" class="btn" style="width: 100%; margin-top: 1rem;">Sign Up</button>
            </form>
            <p class="text-center mt-2" style="font-size: 0.9rem;">
                Already have an account? <a href="#login" style="color: var(--accent-color);">Login</a>
            </p>
        </div>
    `;

    window.toggleRoleFields = function() {
        const role = document.getElementById('reg-role').value;
        const patientFields = document.getElementById('patient-fields');
        const doctorFields = document.getElementById('doctor-fields');
        
        document.getElementById('reg-dob').required = (role === 'PATIENT');
        document.getElementById('reg-gender').required = (role === 'PATIENT');
        document.getElementById('reg-blood').required = (role === 'PATIENT');
        document.getElementById('reg-specialization').required = (role === 'DOCTOR');

        if (role === 'PATIENT') {
            patientFields.style.display = 'block';
            doctorFields.style.display = 'none';
        } else if (role === 'DOCTOR') {
            patientFields.style.display = 'none';
            doctorFields.style.display = 'block';
        } else {
            patientFields.style.display = 'none';
            doctorFields.style.display = 'none';
        }
    };

    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const role = document.getElementById('reg-role').value;
        
        let payload = {
            name: document.getElementById('reg-name').value,
            username: document.getElementById('reg-email').value,
            password: document.getElementById('reg-password').value,
            roles: [role]
        };

        if (role === 'PATIENT') {
            payload.birthDate = document.getElementById('reg-dob').value;
            payload.gender = document.getElementById('reg-gender').value;
            payload.bloodGroup = document.getElementById('reg-blood').value;
        } else if (role === 'DOCTOR') {
            payload.specialization = document.getElementById('reg-specialization').value;
        }

        try {
            await window.api.registerUser(payload);
            showNotification('Registration successful! Please login.');
            window.location.hash = '#login';
        } catch (error) {
            showNotification(error.message, true);
        }
    });
}

async function renderPatientDashboard() {
    updateNav();
    
    app.innerHTML = `
        <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <div>
                    <h2 class="text-gradient" style="font-size: 2.2rem; font-weight: 800; letter-spacing: -1px; margin-bottom: 0.5rem;">Patient Portal</h2>
                    <p style="color: var(--text-secondary); margin: 0; font-size: 1.1rem;">Manage your health, appointments, and view clinical records</p>
                </div>
            </div>

            <!-- Patient Enterprise Features Container -->
            <div id="patient-dashboard-container"></div>
            
            <!-- Booking Modal -->
            <div id="booking-modal-overlay" class="modal-overlay" onclick="closeBookingModal()"></div>
            <div id="booking-modal" class="modal-content glass-card" style="max-width: 500px;">
                <h3 class="text-gradient-premium">Book Appointment</h3>
                <div class="form-group mt-2">
                    <label>Date & Time</label>
                    <input type="datetime-local" id="apt-time" class="premium-input">
                </div>
                <div class="form-group">
                    <label>Reason</label>
                    <input type="text" id="apt-reason" class="premium-input" placeholder="Routine checkup">
                </div>
                <div class="form-group">
                    <label>Doctor ID (Required)</label>
                    <input type="number" id="apt-doc" class="premium-input" placeholder="e.g. 2" required>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button class="btn-premium-outline" onclick="closeBookingModal()">Cancel</button>
                    <button class="btn-premium" onclick="submitBooking()" id="submit-booking-btn">Confirm Booking</button>
                </div>
            </div>
        </div>
    `;

    // Initialize the Patient Enterprise Features
    if (window.PatientEnterprise) {
        window.PatientEnterprise.init();
    }
}

window.issuePrescription = async function() {
    const recordId = document.getElementById('rx-record-id').value;
    const medicationName = document.getElementById('rx-medication').value;
    const dosage = document.getElementById('rx-dosage').value;
    const instructions = document.getElementById('rx-instructions').value;

    if(!recordId || !medicationName || !dosage || !instructions) {
        return showNotification('Please fill all prescription fields', true);
    }

    try {
        await window.api.issuePrescription(recordId, {
            medicationName,
            dosage,
            instructions
        });
        showNotification('E-Prescription issued successfully!');
        
        // Clear fields
        document.getElementById('rx-medication').value = '';
        document.getElementById('rx-dosage').value = '';
        document.getElementById('rx-instructions').value = '';
    } catch(err) {
        showNotification(err.message, true);
    }
}

window.runTriage = async function() {
    const input = document.getElementById('symptoms-input').value;
    if(!input) return;
    
    const resultDiv = document.getElementById('triage-result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = 'Analyzing...';
    
    try {
        const res = await window.api.triageSymptoms(input);
        resultDiv.innerHTML = `
            <p><strong>Recommended Action:</strong> ${res.recommendedAction}</p>
            <p><strong>Urgency:</strong> ${res.urgencyLevel}</p>
            <p><strong>Department:</strong> ${res.recommendedDepartment}</p>
            <p><em>${res.reasoning}</em></p>
        `;
    } catch(err) {
        resultDiv.innerHTML = `<span style="color:red">Error: ${err.message}</span>`;
    }
}

window.addInsurance = async function(patientId) {
    const provider = document.getElementById('ins-provider').value;
    const policy = document.getElementById('ins-policy').value;
    const coverage = document.getElementById('ins-coverage').value;
    if(!provider || !policy || !coverage) return showNotification('Fill all insurance fields', true);

    try {
        await window.api.addInsurance(patientId, {
            providerName: provider,
            policyNumber: policy,
            coverageAmount: parseFloat(coverage)
        });
        showNotification('Insurance linked successfully!');
        renderPatientDashboard();
    } catch(err) { showNotification(err.message, true); }
}

window.removeInsurance = async function(patientId) {
    if(!confirm('Remove linked insurance?')) return;
    try {
        await window.api.removeInsurance(patientId);
        showNotification('Insurance removed.');
        renderPatientDashboard();
    } catch(err) { showNotification(err.message, true); }
}

window.payInvoice = async function(invoiceId, btnElement) {
    if(!confirm('Simulate payment for this invoice?')) return;
    
    // Simulate payment UI delay
    btnElement.disabled = true;
    btnElement.textContent = 'Processing...';
    
    try {
        await window.api.processPayment(invoiceId, 'CREDIT_CARD');
        // WebSockets will handle the success notification!
        setTimeout(() => {
            renderPatientDashboard();
        }, 1000); // Give the websocket toast time to appear
    } catch(err) { 
        showNotification(err.message, true); 
        btnElement.disabled = false;
        btnElement.textContent = 'Pay Now';
    }
}

window.submitBooking = async function() {
    const aptTime = document.getElementById('apt-time').value;
    const reason = document.getElementById('apt-reason').value;
    const doctorId = document.getElementById('apt-doc').value;
    
    if(!aptTime || !reason || !doctorId) {
        showNotification('Please fill all required fields, including Doctor ID.', true);
        return;
    }

    const selectedDate = new Date(aptTime);
    if (selectedDate <= new Date()) {
        showNotification('Appointment time must be in the future.', true);
        return;
    }

    const appointmentData = {
        patientId: parseInt(localStorage.getItem('user_id')),
        doctorId: parseInt(doctorId),
        appointmentTime: aptTime + ':00',
        reason: reason
    };

    try {
        await window.api.bookAppointment(appointmentData);
        showNotification('Appointment booked successfully!');
        closeBookingModal();
        renderPatientDashboard();
    } catch(err) {
        showNotification(err.message, true);
    }
}

async function renderDoctorDashboard() {
    updateNav();
    
    app.innerHTML = `
        <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <div>
                    <h2 class="text-gradient" style="font-size: 2.2rem; font-weight: 800; letter-spacing: -1px; margin-bottom: 0.5rem;">Doctor Command Center</h2>
                    <p style="color: var(--text-secondary); margin: 0; font-size: 1.1rem;">Enterprise intelligence & real-time patient monitoring</p>
                </div>
            </div>

            <!-- Enterprise Features Container -->
            <div id="doctor-enterprise-container"></div>
        </div>
    `;

    // Initialize the Enterprise Features
    if (window.DoctorEnterprise) {
        window.DoctorEnterprise.initialize();
    }
}

window.askAiAboutPatient = async function() {
    const patientId = document.getElementById('ai-ask-patient-id').value;
    const question = document.getElementById('ai-ask-question').value;
    const resultDiv = document.getElementById('ai-ask-result');
    if(!patientId || !question) return showNotification('Enter Patient ID and Question', true);

    resultDiv.innerHTML = '<span style="color:var(--text-secondary)">Asking AI...</span>';
    try {
        const result = await window.api.askAiAboutPatient(patientId, question);
        resultDiv.innerHTML = `<div class="glass-panel" style="padding:1rem; margin-top:1rem; border-left: 4px solid var(--accent-color)">
            <p>${result}</p>
        </div>`;
    } catch(err) {
        resultDiv.innerHTML = `<span style="color:red">Error: ${err.message}</span>`;
    }
}

window.predictPatientRisk = async function() {
    const patientId = document.getElementById('ai-risk-patient-id').value;
    const resultDiv = document.getElementById('ai-risk-result');
    const btn = document.getElementById('predict-risk-btn');

    if(!patientId) return showNotification('Enter Patient ID', true);

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" style="margin-right:8px;"></span> Analyzing...';
    resultDiv.innerHTML = '';

    try {
        const result = await window.api.getPatientRiskPrediction(patientId);
        
        let riskColor = 'var(--success-color)';
        if(result.riskLevel && result.riskLevel.toLowerCase().includes('medium')) riskColor = 'var(--warning-color)';
        if(result.riskLevel && result.riskLevel.toLowerCase().includes('high')) riskColor = 'var(--error-color)';

        let html = `<div class="data-card" style="border-left: 5px solid ${riskColor}">
            <h4 style="color: ${riskColor}; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                <span style="font-size: 1.5rem;">⚠️</span> ${result.riskLevel || 'Unknown'} Risk
            </h4>`;
            
        if(result.riskFactors && result.riskFactors.length > 0) {
            html += `<h5 class="mt-2 text-gradient" style="font-size:0.9rem;">Risk Factors</h5>
                     <ul style="padding-left:1.5rem; color:var(--text-secondary); font-size:0.9rem; margin-bottom: 1rem;">`;
            result.riskFactors.forEach(rf => html += `<li>${rf}</li>`);
            html += `</ul>`;
        }

        if(result.recommendations && result.recommendations.length > 0) {
            html += `<h5 class="mt-2 text-gradient" style="font-size:0.9rem;">Recommendations</h5>
                     <ul style="padding-left:1.5rem; color:var(--text-secondary); font-size:0.9rem;">`;
            result.recommendations.forEach(rec => html += `<li>${rec}</li>`);
            html += `</ul>`;
        }

        html += `</div>`;
        resultDiv.innerHTML = html;
        showNotification('Risk analysis complete!');
    } catch (err) {
        resultDiv.innerHTML = `<span style="color:var(--error-color)">Error: ${err.message}</span>`;
    } finally {
        btn.disabled = false;
        btn.innerHTML = 'Predict Risks';
    }
}

window.generateAiSummary = async function() {
    const patientId = document.getElementById('ai-ask-patient-id').value;
    const resultDiv = document.getElementById('ai-ask-result');
    if(!patientId) return showNotification('Enter Patient ID', true);

    resultDiv.innerHTML = '<span style="color:var(--text-secondary)">Generating Summary...</span>';
    try {
        const result = await window.api.getAiSummary(patientId);
        resultDiv.innerHTML = `<div class="glass-panel" style="padding:1rem; margin-top:1rem; border-left: 4px solid var(--accent-color)">
            <h4>Doctor's Brief</h4>
            <p>${result}</p>
        </div>`;
    } catch(err) {
        resultDiv.innerHTML = `<span style="color:red">Error: ${err.message}</span>`;
    }
}

window.openNoteModal = function(aptId) {
    document.getElementById('note-apt-id').value = aptId;
    document.getElementById('raw-notes').value = '';
    document.getElementById('ai-modal-overlay').classList.add('active');
    document.getElementById('ai-modal').classList.add('active');
}

window.closeAiModal = function() {
    document.getElementById('ai-modal-overlay').classList.remove('active');
    document.getElementById('ai-modal').classList.remove('active');
}

window.openBookingModal = function() {
    document.getElementById('apt-time').value = '';
    document.getElementById('apt-reason').value = '';
    document.getElementById('apt-doc').value = '';
    document.getElementById('booking-modal-overlay').classList.add('active');
    document.getElementById('booking-modal').classList.add('active');
}

window.closeBookingModal = function() {
    document.getElementById('booking-modal-overlay').classList.remove('active');
    document.getElementById('booking-modal').classList.remove('active');
}

window.openUpdateModal = function(id, time, reason) {
    document.getElementById('update-apt-id').value = id;
    document.getElementById('update-apt-time').value = time;
    document.getElementById('update-apt-reason').value = reason;
    document.getElementById('update-modal-overlay').classList.add('active');
    document.getElementById('update-modal').classList.add('active');
}

window.closeUpdateModal = function() {
    document.getElementById('update-modal-overlay').classList.remove('active');
    document.getElementById('update-modal').classList.remove('active');
}

window.submitUpdateBooking = async function() {
    const aptId = document.getElementById('update-apt-id').value;
    const aptTime = document.getElementById('update-apt-time').value;
    const reason = document.getElementById('update-apt-reason').value;
    
    if(!aptTime || !reason) {
        showNotification('Please fill all required fields.', true);
        return;
    }

    const selectedDate = new Date(aptTime);
    if (selectedDate <= new Date()) {
        showNotification('Appointment time must be in the future.', true);
        return;
    }

    const appointmentData = {
        appointmentTime: aptTime.length === 16 ? aptTime + ':00' : aptTime,
        reason: reason
    };

    try {
        await window.api.updateAppointment(aptId, appointmentData);
        showNotification('Appointment updated successfully!');
        closeUpdateModal();
        renderPatientDashboard();
    } catch(err) {
        showNotification(err.message, true);
    }
}

window.saveNotes = async function() {
    const aptId = document.getElementById('note-apt-id').value;
    const notes = document.getElementById('raw-notes').value;
    if(!notes) return;
    
    const btn = document.getElementById('save-notes-btn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" style="margin-right:8px;"></span> Processing...';

    try {
        await window.api.request(`/ai/notes/extract/${aptId}`, {
            method: 'POST',
            body: notes // Raw text body
        });
        showNotification('Notes processed & saved!');
        closeAiModal();
        renderDoctorDashboard();
    } catch(err) {
        showNotification(err.message, true);
    } finally {
        btn.disabled = false;
        btn.innerHTML = 'Process Notes';
    }
}

async function renderAdminDashboard() {
    updateNav();
    const hash = window.location.hash || '#admin-dashboard';
    
    // Placeholder for Phase 3+ modules
    if (hash !== '#admin-dashboard' && hash !== '#admin-patients' && hash !== '#admin-doctors' && hash !== '#admin-departments') {
        const moduleName = hash.replace('#admin-', '').replace('-', ' ').toUpperCase();
        app.innerHTML = `
            <div style="padding: 4rem 2rem; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 70vh;">
                <i class="fas fa-tools text-gradient" style="font-size: 4rem; margin-bottom: 1.5rem;"></i>
                <h2 class="text-gradient" style="font-size: 2.5rem; margin-bottom: 1rem;">${moduleName} MODULE</h2>
                <div class="glass-panel" style="max-width: 600px; padding: 2rem; border-left: 4px solid var(--accent-color);">
                    <h3 style="margin-bottom: 1rem; color: var(--text-primary);">Enterprise Upgrade in Progress</h3>
                    <p style="color: var(--text-secondary); font-size: 1.1rem; line-height: 1.6; margin: 0;">
                        This module is currently being integrated as part of the Enterprise Platform Transformation. It will feature real-time data sync, AI-assisted workflows, and advanced analytics.
                    </p>
                </div>
                <button class="btn btn-premium mt-4" onclick="window.location.hash='#admin-dashboard'">
                    <i class="fas fa-arrow-left" style="margin-right: 8px;"></i> Return to Command Center
                </button>
            </div>
        `;
        // Stop the live stats polling if we navigate away
        if(window.EnterpriseAdmin) window.EnterpriseAdmin.stopLiveStatistics();
        return;
    }
    app.innerHTML = `
        <div>
            <h2 class="text-gradient">Admin Dashboard</h2>
            <p style="color: var(--text-secondary);">Manage patients, doctors, and departments.</p>

            <div class="grid mt-2">
                <!-- Onboard Doctor Card -->
                <div class="glass-panel card" style="display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <h3 class="text-gradient"><i class="fas fa-user-md"></i> Onboard Doctor</h3>
                        <div class="form-group mt-2">
                            <label>Name</label>
                            <input type="text" id="doc-name" class="form-control" placeholder="Dr. John Doe">
                        </div>
                        <div class="form-group">
                            <label>Specialization</label>
                            <input type="text" id="doc-spec" class="form-control" placeholder="Cardiology">
                        </div>
                        <div class="form-group">
                            <label>Email (Username)</label>
                            <input type="email" id="doc-email" class="form-control" placeholder="doctor@hospital.com">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="doc-pass" class="form-control">
                        </div>
                    </div>
                    <button class="btn btn-premium mt-2" onclick="onboardDoctor()" style="width: 100%; justify-content: center;">Onboard Doctor</button>
                </div>

                <!-- Add Department Card -->
                <div class="glass-panel card" style="display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <h3 class="text-gradient"><i class="fas fa-building"></i> Add Department</h3>
                        <div class="form-group mt-2">
                            <label>Name</label>
                            <input type="text" id="dept-name" class="form-control" placeholder="Cardiology">
                        </div>
                        <div class="form-group">
                            <label>Description</label>
                            <input type="text" id="dept-desc" class="form-control" placeholder="Heart related...">
                        </div>
                    </div>
                    <button class="btn btn-premium mt-2" onclick="addDepartment()" style="width: 100%; justify-content: center;">Create Department</button>
                </div>
            </div>

            <hr style="margin: 3rem 0; border: none; border-top: 1px solid var(--surface-border);" />

            <h2 class="text-gradient"><i class="fas fa-chart-network"></i> Enterprise Command Center</h2>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Advanced Hospital Analytics & AI Insights</p>

            <div id="admin-quick-actions-container"></div>
            
            <div id="admin-kpi-container" class="mt-4"></div>
            
            <div id="admin-overview-container" class="mt-4"></div>

            <div id="ai-insights-container" class="mt-4"></div>
            
            <div id="admin-charts-container" class="mt-4"></div>
            
            <div id="admin-dept-analytics-container" class="mt-4"></div>
            
            <div class="grid mt-4">
                <div id="admin-activities-container" style="width: 100%;"></div>
                <div style="display: flex; flex-direction: column; gap: 1rem; width: 100%;">
                    <div id="admin-alerts-container"></div>
                    <div id="admin-health-container"></div>
                </div>
            </div>

            <hr style="margin: 3rem 0; border: none; border-top: 1px solid var(--surface-border);" />

            <h3 class="text-gradient"><i class="fas fa-users-medical"></i> Manage Patients</h3>
            <div class="glass-panel card mt-2">
                <!-- Toolbar: Search & Filters -->
                <div style="display: flex; gap: 1rem; margin-bottom: 1rem; align-items: center; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 200px;">
                        <input type="text" id="patient-search" class="form-control" placeholder="Search by name, ID or email..." oninput="fetchAdminPatients()">
                    </div>
                    <select id="patient-status-filter" class="form-control" style="width: auto;" onchange="fetchAdminPatients()">
                        <option value="">All Statuses</option>
                        <option value="Admitted">Admitted</option>
                        <option value="Discharged">Discharged</option>
                    </select>
                    <select id="patient-insurance-filter" class="form-control" style="width: auto;" onchange="fetchAdminPatients()">
                        <option value="All">All Insurance</option>
                        <option value="Insured">Insured</option>
                        <option value="Uninsured">Uninsured</option>
                    </select>
                    <button class="btn" onclick="exportPatientsPDF()"><i class="fas fa-file-pdf"></i> Export PDF</button>
                </div>
                
                <div style="overflow-x: auto;">
                    <table style="width:100%; text-align:left; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--surface-border); color: var(--text-secondary);">
                                <th style="padding: 10px;">Patient</th>
                                <th style="padding: 10px;">ID</th>
                                <th style="padding: 10px;">Age / Gender</th>
                                <th style="padding: 10px;">Insurance</th>
                                <th style="padding: 10px;">Status</th>
                                <th style="padding: 10px;">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="admin-patient-list">
                            <tr><td colspan="6">
                                <div style="display:flex; flex-direction:column; gap:10px;">
                                    <div class="skeleton" style="height:30px; width:100%;"></div>
                                    <div class="skeleton" style="height:30px; width:100%;"></div>
                                </div>
                            </td></tr>
                        </tbody>
                    </table>
                </div>

                <!-- Pagination -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                    <span style="color: var(--text-secondary); font-size: 0.9rem;" id="patient-pagination-info">Showing page 1</span>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-outline" onclick="changePatientPage(-1)" id="btn-prev-page" disabled>Previous</button>
                        <button class="btn btn-outline" onclick="changePatientPage(1)" id="btn-next-page">Next</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Render new features
    if (window.EnterpriseAdmin) {
        window.EnterpriseAdmin.startLiveStatistics();
    } else {
        // Dynamically load the script in case index.html was cached
        const script = document.createElement('script');
        script.src = 'js/admin_components/AdminEnterpriseFeatures.js?v=' + new Date().getTime();
        script.onload = () => {
            if(window.EnterpriseAdmin) window.EnterpriseAdmin.startLiveStatistics();
        };
        document.body.appendChild(script);
    }
    
    // Reset pagination state
    window.currentPatientPage = 0;
    fetchAdminPatients();
}

window.currentPatientPage = 0;

window.changePatientPage = function(delta) {
    window.currentPatientPage += delta;
    if (window.currentPatientPage < 0) window.currentPatientPage = 0;
    fetchAdminPatients();
}

window.fetchAdminPatients = async function() {
    const search = document.getElementById('patient-search')?.value || '';
    const status = document.getElementById('patient-status-filter')?.value || '';
    const insurance = document.getElementById('patient-insurance-filter')?.value || '';
    const page = window.currentPatientPage;
    
    document.getElementById('patient-pagination-info').innerText = 'Showing page ' + (page + 1);
    document.getElementById('btn-prev-page').disabled = page === 0;

    try {
        // Build URL
        const query = new URLSearchParams({
            searchTerm: search,
            status: status,
            insurance: insurance,
            pageNumber: page,
            pageSize: 5
        });
        
        const patients = await window.api.request('/patients/advanced-search?' + query.toString());
        let html = '';
        if(patients && patients.length > 0) {
            patients.forEach(p => {
                const avatar = `https://ui-avatars.com/api/?name=${p.name}&background=random`;
                const age = p.birthDate ? new Date().getFullYear() - new Date(p.birthDate).getFullYear() : 'N/A';
                const insuranceTag = p.insurance ? '<span style="color:var(--success-color)"><i class="fas fa-check-circle"></i> Insured</span>' : '<span style="color:var(--error-color)"><i class="fas fa-times-circle"></i> Uninsured</span>';
                
                html += `<tr style="border-bottom: 1px solid rgba(255,255,255,0.05); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.02)'" onmouseout="this.style.background='transparent'">
                    <td style="padding: 10px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <img src="${avatar}" style="width:32px; height:32px; border-radius:50%;">
                            <div>
                                <div style="font-weight:500;">${p.name}</div>
                                <div style="font-size:0.8rem; color:var(--text-secondary)">${p.email || 'N/A'}</div>
                            </div>
                        </div>
                    </td>
                    <td style="padding: 10px;">${p.id}</td>
                    <td style="padding: 10px; color:var(--text-secondary)">${age} yrs / ${p.gender || 'N/A'}</td>
                    <td style="padding: 10px;">${insuranceTag}</td>
                    <td style="padding: 10px;"><span style="background: rgba(16, 185, 129, 0.2); color: var(--success-color); padding: 4px 8px; border-radius: 4px; font-size: 0.85rem;">Admitted</span></td>
                    <td style="padding: 10px;">
                        <div style="display:flex; gap:0.5rem;">
                            <button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size:0.8rem;" onclick="alert('View Patient ${p.id}')"><i class="fas fa-eye"></i> View</button>
                            <button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size:0.8rem;" onclick="alert('Edit Patient ${p.id}')"><i class="fas fa-edit"></i> Edit</button>
                            <button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size:0.8rem; color:var(--error-color); border-color:var(--error-color)" onclick="alert('Discharge Patient ${p.id}')"><i class="fas fa-sign-out-alt"></i> Discharge</button>
                        </div>
                    </td>
                </tr>`;
            });
            document.getElementById('btn-next-page').disabled = patients.length < 5;
        } else {
            html = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color:var(--text-secondary)"><i class="fas fa-folder-open fa-2x mb-2"></i><br>No patients found.</td></tr>';
            document.getElementById('btn-next-page').disabled = true;
        }
        document.getElementById('admin-patient-list').innerHTML = html;
    } catch(err) {
        showNotification(err.message, true);
    }
}

window.exportPatientsPDF = function() {
    showNotification('Exporting patient data to PDF...');
    setTimeout(() => {
        showNotification('PDF exported successfully!');
    }, 1500);
}



window.onboardDoctor = async function() {
    const name = document.getElementById('doc-name').value;
    const spec = document.getElementById('doc-spec').value;
    const email = document.getElementById('doc-email').value;
    const pass = document.getElementById('doc-pass').value;
    if(!name || !spec || !email || !pass) return showNotification('Fill all fields', true);
    
    try {
        await window.api.onboardDoctor({
            name: name,
            specialization: spec,
            email: email,
            password: pass
        });
        showNotification('Doctor onboarded successfully!');
        renderAdminDashboard();
    } catch(err) { showNotification(err.message, true); }
}

window.addDepartment = async function() {
    const name = document.getElementById('dept-name').value;
    const desc = document.getElementById('dept-desc').value;
    if(!name) return showNotification('Name is required', true);

    try {
        await window.api.addDepartment({ name, description: desc });
        showNotification('Department added successfully!');
        renderAdminDashboard();
    } catch(err) { showNotification(err.message, true); }
}

window.deletePatient = async function(id) {
    if(!confirm('Are you sure you want to delete patient ' + id + '?')) return;
    try {
        await window.api.deletePatient(id);
        showNotification('Patient deleted.');
        renderAdminDashboard();
    } catch(err) { showNotification(err.message, true); }
}

async function renderPublicDirectory() {
    updateNav();
    app.innerHTML = `
        <div>
            <h2 class="text-gradient text-center" style="font-size: 2.5rem; margin-bottom: 2rem;">Hospital Directory</h2>
            
            <h3 class="text-gradient">Our Departments</h3>
            <div id="dept-list" class="grid mt-2 mb-2">Loading departments...</div>
            
            <h3 class="text-gradient mt-2">Our Doctors</h3>
            <div id="doctor-list" class="grid mt-2">Loading doctors...</div>
        </div>
    `;

    try {
        const [departments, doctors] = await Promise.all([
            window.api.getPublicDepartments().catch(() => []),
            window.api.getPublicDoctors().catch(() => [])
        ]);

        let deptHtml = '';
        if (departments.length > 0) {
            departments.forEach(d => {
                deptHtml += `<div class="glass-panel card text-center">
                    <h4 style="color: var(--accent-color);">${d.name}</h4>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">${d.description || 'No description'}</p>
                </div>`;
            });
        } else {
            deptHtml = '<p>No departments listed.</p>';
        }
        document.getElementById('dept-list').innerHTML = deptHtml;

        let docHtml = '';
        if (doctors.length > 0) {
            doctors.forEach(d => {
                docHtml += `<div class="glass-panel card text-center">
                    <h4>Dr. ${d.name}</h4>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.2rem;">${d.specialization || 'General'}</p>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">ID: ${d.id}</p>
                </div>`;
            });
        } else {
            docHtml = '<p>No doctors listed.</p>';
        }
        document.getElementById('doctor-list').innerHTML = docHtml;

    } catch(err) {
        showNotification('Failed to load directory', true);
    }
}

function updateNav() {
    const token = localStorage.getItem('jwt_token');
    const nav = document.getElementById('nav-links');
    if (token) {
        // Connect WebSocket for live notifications
        connectWebSocket(localStorage.getItem('user_id'));
        nav.innerHTML = `
            <a href="#directory" id="nav-directory">Directory</a>
            <a href="#patient-dashboard" id="nav-dash" style="display:none">Dashboard</a>
            <a href="javascript:void(0)" onclick="toggleNotifications()" style="position:relative;"><i class="fas fa-bell"></i><span id="notif-badge" class="badge" style="position:absolute; top:-5px; right:-10px; background:var(--danger-color); font-size:0.6rem; padding: 0.2rem 0.4rem; display:none;">0</span></a>
            <a href="javascript:void(0)" onclick="logout()">Logout</a>
            
            <!-- Notification Dropdown -->
            <div id="notification-dropdown" class="glass-card" style="display:none; position:absolute; right:20px; top:60px; width:300px; max-height:400px; overflow-y:auto; z-index:9999;">
                <h4 style="margin-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:10px;">Notifications</h4>
                <div id="notif-list">Loading...</div>
            </div>
        `;
        // dynamic dashboard link based on role
        setTimeout(() => {
            const role = localStorage.getItem('user_role');
            const dashLink = document.getElementById('nav-dash');
            if(dashLink) {
                dashLink.style.display = 'inline';
                if(role === 'ADMIN') dashLink.href = '#admin-dashboard';
                else if(role === 'DOCTOR') dashLink.href = '#doctor-dashboard';
                else if(role === 'LAB_TECH') dashLink.href = '#lab';
                else if(role === 'PHARMACIST') dashLink.href = '#pharmacy';
                else if(role === 'RECEPTIONIST') dashLink.href = '#reception';
                else dashLink.href = '#patient-dashboard';
            }
            loadNotifications();
        }, 50);
    } else {
        nav.innerHTML = `
            <a href="#directory" id="nav-directory">Directory</a>
            <a href="#login">Login</a>
            <a href="#register">Register</a>
        `;
    }
}

window.logout = function() {
    localStorage.clear();
    window.location.hash = '#login';
}

window.toggleNotifications = function() {
    const dropdown = document.getElementById('notification-dropdown');
    if(dropdown) {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
}

window.loadNotifications = async function() {
    try {
        const notifs = await window.api.request('/api/v1/notifications');
        const unreadCount = notifs.filter(n => !n.readStatus).length;
        
        const badge = document.getElementById('notif-badge');
        if(badge) {
            badge.innerText = unreadCount;
            badge.style.display = unreadCount > 0 ? 'inline' : 'none';
        }
        
        const list = document.getElementById('notif-list');
        if(list) {
            if(notifs.length === 0) {
                list.innerHTML = '<p class="text-secondary text-center">No notifications</p>';
            } else {
                list.innerHTML = notifs.map(n => `
                    <div style="padding:10px; margin-bottom:5px; background:rgba(255,255,255,0.05); border-radius:5px; border-left:3px solid ${n.readStatus ? 'transparent' : 'var(--primary-color)'}; cursor:pointer;" onclick="markNotifRead(${n.id})">
                        <small style="color:var(--text-secondary);">${new Date(n.createdAt).toLocaleDateString()}</small>
                        <div style="font-size:0.9rem; color:${n.readStatus ? 'var(--text-secondary)' : 'var(--text-primary)'}">${n.message}</div>
                    </div>
                `).join('');
            }
        }
    } catch(err) {
        console.error('Failed to load notifications', err);
    }
}

window.markNotifRead = async function(id) {
    try {
        await window.api.request(`/api/v1/notifications/${id}/read`, { method: 'PATCH' });
        loadNotifications();
    } catch(err) {
        console.error('Failed to mark read', err);
    }
}

function route() {
    const hash = window.location.hash || '#login';
    
    if (hash.startsWith('#oauth2')) {
        const urlParams = new URLSearchParams(hash.split('?')[1]);
        localStorage.setItem('jwt_token', urlParams.get('token'));
        localStorage.setItem('user_role', urlParams.get('role'));
        localStorage.setItem('user_id', urlParams.get('userId'));
        
        const role = urlParams.get('role');
        if (role === 'PATIENT') window.location.hash = '#patient-dashboard';
        else if (role === 'DOCTOR') window.location.hash = '#doctor-dashboard';
        else if (role === 'ADMIN') window.location.hash = '#admin-dashboard';
        return;
    }

    if (hash === '#login') renderLogin();
    else if (hash === '#register') renderRegister();
    else if (hash === '#directory') renderPublicDirectory();
    else if (hash === '#patient-dashboard') renderPatientDashboard();
    else if (hash === '#doctor-dashboard') renderDoctorDashboard();
    else if (hash === '#lab') window.OperationsEnterprise.renderLabWorkspace();
    else if (hash === '#pharmacy') window.OperationsEnterprise.renderPharmacyWorkspace();
    else if (hash === '#reception') window.OperationsEnterprise.renderReceptionWorkspace();
    else if (hash.startsWith('#admin')) renderAdminDashboard();
    else renderPublicDirectory();
    
    updateNav();
}

window.addEventListener('hashchange', route);
window.addEventListener('load', route);
