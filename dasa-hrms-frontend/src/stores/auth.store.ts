import { create } from 'zustand';
import { api } from '@dasa/hrms-contracts';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  tenant: {
    id: string;
    name: string;
    code: string;
  };
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  const savedToken = localStorage.getItem('hrms_token');
  const savedUser = localStorage.getItem('hrms_user');

  if (savedToken) {
    api.setAuthToken(savedToken);
  }

  return {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken,
    isAuthenticated: !!savedToken,
    setAuth: (user, token) => {
      localStorage.setItem('hrms_token', token);
      localStorage.setItem('hrms_user', JSON.stringify(user));
      api.setAuthToken(token);
      api.setTenantId(user.tenant.id);
      set({ user, token, isAuthenticated: true });
    },
    logout: () => {
      localStorage.removeItem('hrms_token');
      localStorage.removeItem('hrms_user');
      api.setAuthToken(null);
      api.setTenantId(null);
      set({ user: null, token: null, isAuthenticated: false });
    },
  };
});
