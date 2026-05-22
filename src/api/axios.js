/**
 * axios.js — Configured Axios Instance
 * 
 * Central HTTP client for all API calls.
 * Base URL points to the Vite proxy (/api → localhost:5000/api).
 */

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/* ── Request interceptor ── */
api.interceptors.request.use(
  (config) => {
    // Attach auth token if available (future-proofing)
    const token = localStorage.getItem('metacrm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ── Response interceptor ── */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardise error shape for consumers
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong';

    console.error('[API Error]', message);
    return Promise.reject(error);
  }
);

export default api;
