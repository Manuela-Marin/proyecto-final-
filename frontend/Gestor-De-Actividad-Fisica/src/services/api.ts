import axios from 'axios';
import { store } from '../context/store';
import { logout } from '../context/authSlice';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token;

    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401 || status === 403) {
      store.dispatch(logout());
    }

    if (!error.response) {
      console.error(
        '⚠️ No se pudo establecer conexión con el servidor de Spring Boot:',
        error.message
      );
    }

    return Promise.reject(error);
  }
);

export default api;