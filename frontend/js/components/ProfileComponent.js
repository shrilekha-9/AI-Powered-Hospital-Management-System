function renderProfileComponent(patientData) {
    if(!patientData) return '';
    const prof = patientData.medicalProfile || {};
    
    // QR Code container - Will be populated after DOM loads
    setTimeout(() => {
        const qrContainer = document.getElementById('patient-qr');
        if (qrContainer && typeof QRCode !== 'undefined') {
            qrContainer.innerHTML = '';
            new QRCode(qrContainer, {
                text: "PatientID:" + patientData.id,
                width: 100,
                height: 100,
                colorDark : "#0f172a",
                colorLight : "#ffffff"
            });
        }
    }, 100);

    return `
        <div class="glass-card" style="display: flex; gap: 1.5rem; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; align-items: center; border-right: 1px solid var(--border-color); padding-right: 1rem;">
                <div style="width: 120px; height: 120px; border-radius: 50%; background: var(--primary-color); color: white; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 1rem;">
                    <i class="fas fa-user-circle"></i>
                </div>
                <h3 style="margin-bottom: 0;">${patientData.name}</h3>
                <p class="text-secondary">Patient ID: #${patientData.id}</p>
                <div id="patient-qr" style="margin-top: 1rem; padding: 10px; background: white; border-radius: 8px;"></div>
                <button class="btn-premium-outline mt-2" onclick="editProfileModal()">
                    <i class="fas fa-edit"></i> Edit Profile
                </button>
            </div>
            
            <div style="flex: 2; min-width: 300px;">
                <h4>Personal Details</h4>
                <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                    <div><strong>DOB:</strong> ${patientData.birthDate || 'N/A'}</div>
                    <div><strong>Gender:</strong> ${patientData.gender || 'N/A'}</div>
                    <div><strong>Blood Group:</strong> ${patientData.bloodGroup || 'N/A'}</div>
                    <div><strong>Phone:</strong> ${patientData.phone || 'N/A'}</div>
                    <div style="grid-column: span 2;"><strong>Address:</strong> ${patientData.address || 'N/A'}</div>
                    <div style="grid-column: span 2; color: var(--danger);"><strong>Emergency Contact:</strong> ${patientData.emergencyContact || 'N/A'}</div>
                </div>

                <h4>Medical Profile</h4>
                <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div><strong>Height:</strong> ${prof.height || 'N/A'} cm</div>
                    <div><strong>Weight:</strong> ${prof.weight || 'N/A'} kg</div>
                    <div><strong>BMI:</strong> ${prof.bmi || 'N/A'}</div>
                    <div style="grid-column: span 2;"><strong>Allergies:</strong> ${(prof.allergies && prof.allergies.length) ? prof.allergies.join(', ') : 'None'}</div>
                    <div style="grid-column: span 2;"><strong>Chronic Conditions:</strong> ${(prof.chronicConditions && prof.chronicConditions.length) ? prof.chronicConditions.join(', ') : 'None'}</div>
                </div>
            </div>
        </div>
    `;
}

window.editProfileModal = function() {
    alert("Edit profile modal will open here (Mocked)");
}
