import axios from 'axios';
// http://192.168.1.100:3000
const BASE_URL =
  //   import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';
  import.meta.env.VITE_API_BASE_URL || 'http://192.168.29.135:3001/api/v1';
export const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
