import { api } from './apiClient';
import { ENDPOINTS } from '../config/api';

export const authAPI = {
  login: async (credentials) => {
    return await api.post(ENDPOINTS.AUTH.LOGIN, credentials);
  },

  register: async (userData) => {
    return await api.post(ENDPOINTS.AUTH.REGISTER, userData);
  },

  getCurrentUser: async () => {
    return await api.get(ENDPOINTS.AUTH.ME);
  },

  logout: async () => {
    try {
      await api.post(ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.log('Logout API error:', error);
    }
  },

  updateProfile: async (userData) => {
    return await api.put('/users/profile', userData);
  },

  changePassword: async (passwordData) => {
    return await api.post('/users/change-password', passwordData);
  },

  forgotPassword: async (email) => {
    return await api.post('/auth/forgot-password', { email });
  },

  resetPassword: async (token, passwordData) => {
    return await api.post(`/auth/reset-password/${token}`, passwordData);
  },
};