import { api } from './apiClient';
import { ENDPOINTS } from '../config/api';

export const costumesAPI = {
  getAllCostumes: async (params = {}) => {
    return await api.get(ENDPOINTS.COSTUMES.GET_ALL, { params });
  },

  getCostumeById: async (id) => {
    return await api.get(ENDPOINTS.COSTUMES.GET_BY_ID.replace(':id', id));
  },

  searchCostumes: async (filters = {}) => {
    return await api.get(ENDPOINTS.COSTUMES.SEARCH, { params: filters });
  },

  getCategories: async () => {
    return await api.get('/costumes/categories');
  },

  getSizes: async () => {
    return await api.get('/costumes/sizes');
  },

  getFeaturedCostumes: async () => {
    return await api.get('/costumes/featured');
  },

  getSimilarCostumes: async (costumeId) => {
    return await api.get(`/costumes/${costumeId}/similar`);
  },

  createCostume: async (costumeData) => {
    return await api.post('/costumes', costumeData);
  },

  updateCostume: async (id, costumeData) => {
    return await api.put(`/costumes/${id}`, costumeData);
  },

  deleteCostume: async (id) => {
    return await api.delete(`/costumes/${id}`);
  },
};