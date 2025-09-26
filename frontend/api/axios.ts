import axios from 'axios';

// Prefer same-origin when served behind a reverse proxy, fallback to env/local
const BASE_URL = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_API_URL || `${window.location.protocol}//${window.location.hostname}:3000`)
  : (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000');

const axiosInstance = axios.create({ baseURL: BASE_URL });

axiosInstance.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      // Use hard redirect to avoid stale in-memory state
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
