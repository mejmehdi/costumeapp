import { api } from './apiClient';
import { ENDPOINTS } from '../config/api';

export const reservationsAPI = {
  createReservation: async (reservationData) => {
    return await api.post(ENDPOINTS.RESERVATIONS.CREATE, reservationData);
  },

  getUserReservations: async () => {
    return await api.get(ENDPOINTS.RESERVATIONS.GET_MY);
  },

  cancelReservation: async (id) => {
    return await api.post(ENDPOINTS.RESERVATIONS.CANCEL.replace(':id', id));
  },

  checkAvailability: async (data) => {
    return await api.post(ENDPOINTS.RESERVATIONS.CHECK_AVAILABILITY, data);
  },

  getReservationById: async (id) => {
    return await api.get(`/reservations/${id}`);
  },

  updateReservation: async (id, data) => {
    return await api.put(`/reservations/${id}`, data);
  },

  getReservationStats: async () => {
    return await api.get('/reservations/stats');
  },

  getUpcomingReservations: async () => {
    return await api.get('/reservations/upcoming');
  },

  getPastReservations: async () => {
    return await api.get('/reservations/past');
  },
};