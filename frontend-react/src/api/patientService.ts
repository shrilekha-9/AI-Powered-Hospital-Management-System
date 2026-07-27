import api from './axiosConfig';

export const patientService = {
  getPatientProfile: async (id: number) => {
    const response = await api.get(`/patients/${id}/profile`);
    return response.data;
  },
  
  getMedicalHistoryTimeline: async (id: number) => {
    const response = await api.get(`/patients/${id}/timeline`);
    return response.data;
  }
};
