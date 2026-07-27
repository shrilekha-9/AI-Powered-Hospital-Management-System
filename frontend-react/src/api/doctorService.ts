import api from './axiosConfig';

export const doctorService = {
  getAppointmentQueue: async (status?: string, date?: string) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (date) params.append('date', date);
    
    const response = await api.get(`/doctors/appointments/queue?${params.toString()}`);
    return response.data;
  }
};
