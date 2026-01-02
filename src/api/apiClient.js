import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, ERROR_MESSAGES, ENDPOINTS } from '../config/api';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Intercepteur pour ajouter le token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting token:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si erreur 401 et pas déjà retenté
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Supprimer le token et rediriger vers login
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');

      // Émettre un événement pour redirection (à implémenter dans votre app)
      // EventEmitter.emit('UNAUTHORIZED');
      
      return Promise.reject({
        message: ERROR_MESSAGES.UNAUTHORIZED,
        code: 401,
      });
    }

    // Gérer les autres erreurs
    let errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
    
    if (error.response) {
      switch (error.response.status) {
        case 400:
          errorMessage = error.response.data?.message || ERROR_MESSAGES.VALIDATION_ERROR;
          break;
        case 403:
          errorMessage = 'Accès non autorisé';
          break;
        case 404:
          errorMessage = ERROR_MESSAGES.NOT_FOUND;
          break;
        case 500:
          errorMessage = ERROR_MESSAGES.SERVER_ERROR;
          break;
      }
    } else if (error.request) {
      errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
    }

    return Promise.reject({
      message: errorMessage,
      code: error.response?.status,
      data: error.response?.data,
    });
  }
);

// Méthodes HTTP wrapper
export const api = {
  get: (url, config = {}) => apiClient.get(url, config).then(res => res.data),
  post: (url, data, config = {}) => apiClient.post(url, data, config).then(res => res.data),
  put: (url, data, config = {}) => apiClient.put(url, data, config).then(res => res.data),
  delete: (url, config = {}) => apiClient.delete(url, config).then(res => res.data),
  patch: (url, data, config = {}) => apiClient.patch(url, data, config).then(res => res.data),
};

export default apiClient;