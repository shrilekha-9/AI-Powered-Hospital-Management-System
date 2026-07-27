const API_BASE_URL = 'http://localhost:8081/api/v1';

class ApiService {
  
  static getHeaders() {
    const token = localStorage.getItem('jwt_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  }

  static async getPatientRiskPrediction(patientId) {
    return await this.request(`/ai/patient/${patientId}/risk-prediction`);
  }

  static async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: this.getHeaders()
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          // Token expired or invalid
          localStorage.removeItem('jwt_token');
          window.location.hash = '#login';
          throw new Error('Authentication required');
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || 'API request failed');
      }
      
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      } else {
        return await response.text();
      }
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: email, password })
    });
    if (data.jwt) {
      localStorage.setItem('jwt_token', data.jwt);
      localStorage.setItem('user_role', data.role);
      localStorage.setItem('user_id', data.userId);
    }
    return data;
  }

  static async registerUser(userData) {
    return await this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  static async getPatientProfile(patientId) {
    return await this.request(`/patients/${patientId}/profile`);
  }

  static async getPatientRecords() {
    const patientId = localStorage.getItem('user_id');
    return await this.request(`/patients/${patientId}/timeline`);
  }

  static async getPatientDocuments() {
    return await this.request('/patient-portal/documents');
  }

  static async getPatientInvoices() {
    return await this.request('/patient-portal/invoices');
  }

  static async processPayment(invoiceId, paymentMethod) {
    return await this.request('/payments/process', {
      method: 'POST',
      body: { invoiceId, paymentMethod }
    });
  }

  static async getPatientPrescriptions() {
    return await this.request('/prescriptions/my-prescriptions');
  }

  static async issuePrescription(recordId, prescriptionData) {
    return await this.request(`/prescriptions/clinical-record/${recordId}`, {
      method: 'POST',
      body: prescriptionData
    });
  }

  static async getAiSummary(patientId) {
    return await this.request(`/ai/patient/${patientId}/summary`);
  }

  static async bookAppointment(appointmentData) {
    return await this.request('/patients/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    });
  }

  static async updateAppointment(appointmentId, appointmentData) {
    return await this.request(`/patients/appointments/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify(appointmentData)
    });
  }

  static async triageSymptoms(symptoms) {
    return await this.request('/ai/triage', {
      method: 'POST',
      body: JSON.stringify({ symptoms })
    });
  }

  static async getDoctorAppointments() {
    return await this.request('/doctors/appointments');
  }

  static async getDoctorAdvancedStats() {
    return await this.request('/doctors/stats/advanced');
  }

  static async getAiClinicalAssistance(symptoms) {
    return await this.request('/ai/clinical-assistant', {
      method: 'POST',
      body: JSON.stringify({ symptoms })
    });
  }

  static async generateAiSoapNote(transcript) {
    return await this.request('/ai/clinical-assistant/generate-soap', {
      method: 'POST',
      body: JSON.stringify({ transcript })
    });
  }

  static async saveSoapNote(patientId, soapData) {
    return await this.request(`/doctors/workspace/${patientId}/soap`, {
      method: 'POST',
      body: JSON.stringify(soapData)
    });
  }

  static async getDoctorPatientWorkspace(patientId) {
    return await this.request(`/doctors/workspace/${patientId}`);
  }

  static async getPatientDashboard() {
    return await this.request('/patient-portal/dashboard');
  }

  static async checkDrugInteractions(medications, allergies) {
    return await this.request('/ai/clinical-assistant/drug-interactions', {
      method: 'POST',
      body: JSON.stringify({ medications, allergies })
    });
  }

  // --- Bed Management endpoints ---
  static async getWards() {
    return this.request('/beds/wards');
  }
  static async getRooms(wardId) {
    return this.request(`/beds/wards/${wardId}/rooms`);
  }
  static async getBeds(roomId) {
    return this.request(`/beds/rooms/${roomId}/beds`);
  }
  static async updateBedStatus(bedId, status) {
    return this.request(`/beds/${bedId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  }

  // --- Admission endpoints ---
  static async admitPatient(patientId, bedId, doctorId) {
    return this.request(`/admissions?patientId=${patientId}&bedId=${bedId}&doctorId=${doctorId}`, {
      method: 'POST'
    });
  }
  static async dischargePatient(admissionId) {
    return this.request(`/admissions/${admissionId}/discharge`, {
      method: 'POST'
    });
  }
  static async getActiveAdmissions() {
    return this.request('/admissions/active');
  }

  // --- PUBLIC ENDPOINTS ---
  static async getPublicDepartments() {
    return await this.request('/departments/public');
  }

  static async getPublicDoctors() {
    return await this.request('/public/doctors');
  }

  // --- ADMIN ENDPOINTS ---
  static async getAllPatients(pageNumber = 0, pageSize = 50) {
    return await this.request(`/admin/patients?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  static async onboardDoctor(doctorData) {
    return await this.request('/admin/onBoardNewDoctor', {
      method: 'POST',
      body: JSON.stringify(doctorData)
    });
  }

  static async deletePatient(id) {
    return await this.request(`/admin/patients/${id}`, { method: 'DELETE' });
  }

  static async deleteDoctor(id) {
    return await this.request(`/admin/doctors/${id}`, { method: 'DELETE' });
  }

  static async addDepartment(deptData) {
    return await this.request('/departments/admin', {
      method: 'POST',
      body: JSON.stringify(deptData)
    });
  }

  // --- INSURANCE ENDPOINTS ---
  static async addInsurance(patientId, insuranceData) {
    return await this.request(`/insurance/patient/${patientId}`, {
      method: 'POST',
      body: JSON.stringify(insuranceData)
    });
  }

  static async removeInsurance(patientId) {
    return await this.request(`/insurance/patient/${patientId}`, { method: 'DELETE' });
  }

  // --- AI ASK ---
  static async askAiAboutPatient(patientId, question) {
    return await this.request(`/ai/patient/${patientId}/ask?question=${encodeURIComponent(question)}`);
  }
}

window.api = ApiService;
