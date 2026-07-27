import api from './axiosConfig';

export const analyticsService = {
  getDashboardMetrics: async () => {
    const response = await api.get('/admin/analytics/dashboard');
    return response.data;
  }
};
