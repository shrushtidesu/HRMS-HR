import axios from 'axios';
import { config } from '../config/env';

const apiClient = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (configReq) => {
    const token = localStorage.getItem('token');

    if (token) {
      configReq.headers = configReq.headers || {};
      configReq.headers.Authorization = `Bearer ${token}`;
    }

    console.log("API CALL:", configReq.baseURL + configReq.url);

    return configReq;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      console.error("Network error:", error.message);
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default apiClient;