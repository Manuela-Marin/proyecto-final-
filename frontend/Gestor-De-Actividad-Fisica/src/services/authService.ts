import api from './api';
import { store } from '../context/store';
import { loginSuccess, logout } from '../context/authSlice';

export const authService = {
  
    login: async (username: string, password: string) => {
    try {
      const response = await api.post('/api/auth/login', { username, password });
      
      const { token, role, user } = response.data;

      store.dispatch(loginSuccess({ user, token, role }));

      return response.data;
    } catch (error) {
      console.error('Error en el servicio de autenticación:', error);
      throw error;
    }
  },

  logout: () => {
    store.dispatch(logout());
  }
};