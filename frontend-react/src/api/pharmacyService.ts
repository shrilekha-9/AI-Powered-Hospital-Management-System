import api from './axiosConfig';

export const pharmacyService = {
  getInventory: async () => {
    const response = await api.get('/pharmacy/inventory');
    return response.data;
  },
  
  getAlerts: async () => {
    const response = await api.get('/pharmacy/inventory/alerts');
    return response.data;
  }
};
