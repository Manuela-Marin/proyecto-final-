import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CurrentUser } from '../types';

interface AuthState {
  user: string | null;
  profile: CurrentUser | null;
  token: string | null;
  role: 'ADMIN' | 'COACH' | 'USER' | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  profile: null,
  token: null,
  role: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        user: string | null;
        profile: CurrentUser | null;
        token: string;
        role: AuthState['role'];
      }>,
    ) => {
      state.user = action.payload.user;
      state.profile = action.payload.profile;
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.profile = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;