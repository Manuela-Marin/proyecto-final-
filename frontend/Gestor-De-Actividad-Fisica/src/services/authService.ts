import api from './api';
import { store } from '../context/store';
import { loginSuccess, logout } from '../context/authSlice';
import { jwtDecode } from 'jwt-decode';
import type { CurrentUser } from '../types';

interface JwtPayload {
  sub: string;
  email?: string;
  authorities?: string[];
}

type LoginResponse = {
  token: string;
  user?: CurrentUser | string | null;
};

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

function normalizeUser(user: LoginResponse['user']): {
  user: string | null;
  profile: CurrentUser | null;
} {
  if (!user) {
    return { user: null, profile: null };
  }

  if (typeof user === 'string') {
    return { user, profile: null };
  }

  return {
    user: user.name,
    profile: user,
  };
}

export const authService = {
  login: async (username: string, password: string) => {
    try {
      const response = await api.post<LoginResponse>('/auth/login', {
        username,
        password,
      });

      const { token, user } = response.data;

      const decoded = jwtDecode<JwtPayload>(token);

      console.warn('LOGIN RESPONSE:', response.data);
      console.warn('JWT DECODED:', decoded);

      const role =
        decoded.authorities
          ?.find((auth) => auth.startsWith('ROLE_'))
          ?.replace('ROLE_', '') as
          | 'ADMIN'
          | 'COACH'
          | 'USER'
          | undefined;

      const normalizedUser = normalizeUser(user);

      store.dispatch(
        loginSuccess({
          user:
            normalizedUser.user ??
            decoded.email ??
            decoded.sub,
          profile: normalizedUser.profile,
          token,
          role: role ?? null,
        })
      );

      return response.data;
    } catch (error) {
      console.error('Error en el servicio de autenticación:', error);
      throw error;
    }
  },

  logout: () => {
    store.dispatch(logout());
  },

  register: async ({ name, email, password }: RegisterInput) => {
    try {
      const params = new URLSearchParams({ name, email, password });

      const response = await api.post('/auth/register', params.toString(), {
        headers: {
          'Content-Type':
            'application/x-www-form-urlencoded;charset=UTF-8',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error en el servicio de registro:', error);
      throw error;
    }
  },
};