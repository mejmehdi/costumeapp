// Categories
export const categories = [
  { id: 'superhero', name: 'Super-héros', icon: '🦸', color: '#3B82F6' },
  { id: 'fantasy', name: 'Fantaisie', icon: '🧚', color: '#8B5CF6' },
  { id: 'historical', name: 'Historique', icon: '👑', color: '#F59E0B' },
  { id: 'horror', name: 'Horreur', icon: '👻', color: '#EF4444' },
  { id: 'anime', name: 'Anime', icon: '🎌', color: '#EC4899' },
  { id: 'animal', name: 'Animal', icon: '🐾', color: '#10B981' },
  { id: 'movie', name: 'Film', icon: '🎬', color: '#6366F1' },
  { id: 'tv', name: 'Série TV', icon: '📺', color: '#14B8A6' },
];

export const featuredCategories = [
  { id: 'superhero', name: 'Super-héros', icon: '🦸', color: '#3B82F6' },
  { id: 'fantasy', name: 'Fantaisie', icon: '🧚', color: '#8B5CF6' },
  { id: 'horror', name: 'Horreur', icon: '👻', color: '#EF4444' },
  { id: 'anime', name: 'Anime', icon: '🎌', color: '#EC4899' },
  { id: 'animal', name: 'Animal', icon: '🐾', color: '#10B981' },
];

// Sizes
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

// Reservation statuses
export const reservationStatuses = {
  pending: { label: 'En attente', color: '#F59E0B' },
  confirmed: { label: 'Confirmée', color: '#10B981' },
  cancelled: { label: 'Annulée', color: '#EF4444' },
  completed: { label: 'Terminée', color: '#3B82F6' },
};

// API endpoints
export const API_ENDPOINTS = {
  BASE_URL: 'http://your-backend-url/api',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
  },
  COSTUMES: {
    GET_ALL: '/costumes',
    GET_BY_ID: '/costumes/:id',
    SEARCH: '/costumes/search',
  },
  RESERVATIONS: {
    CREATE: '/reservations',
    GET_MY: '/reservations/my',
    CANCEL: '/reservations/:id/cancel',
    CHECK_AVAILABILITY: '/reservations/check-availability',
  },
};

// Storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// App constants
export const APP_CONSTANTS = {
  APP_NAME: 'CostumeRent',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@costumerent.com',
  SUPPORT_PHONE: '+1 (555) 123-4567',
};

// Validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'Ce champ est requis',
  EMAIL: 'Email invalide',
  MIN_LENGTH: 'Minimum {length} caractères',
  MAX_LENGTH: 'Maximum {length} caractères',
  PASSWORD_MATCH: 'Les mots de passe ne correspondent pas',
  PHONE: 'Numéro de téléphone invalide',
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  API: 'YYYY-MM-DD',
  FULL: 'DD MMMM YYYY',
  TIME: 'HH:mm',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

export default {
  categories,
  featuredCategories,
  sizes,
  reservationStatuses,
  API_ENDPOINTS,
  STORAGE_KEYS,
  APP_CONSTANTS,
  VALIDATION_MESSAGES,
  DATE_FORMATS,
  PAGINATION,
};