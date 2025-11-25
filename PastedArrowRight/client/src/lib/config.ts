export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://localhost:58351';

export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
  },
  USERS: {
    GET_BY_ID: (id: string) => `/api/users/${id}`,
  },
} as const;
