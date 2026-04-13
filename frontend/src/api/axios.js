import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// interceptor → agrega token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;