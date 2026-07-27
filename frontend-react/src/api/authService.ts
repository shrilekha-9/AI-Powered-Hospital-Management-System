import api from './axiosConfig';

export const authService = {
  login: async (credentials: any) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data && response.data.jwt) {
      localStorage.setItem('token', response.data.jwt);
      localStorage.setItem('role', response.data.role || 'PATIENT');
    }
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  },
  
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};
