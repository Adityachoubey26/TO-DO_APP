import { create } from 'zustand';
import { api } from '../utils/api';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  goals: string[];
  avatarUrl?: string;
  createdAt: string;
}

interface AuthState {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (userData: Partial<User>) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: null,
  isLoading: true,

  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response && response.token) {
        localStorage.setItem('acos_token', response.token);
        set({ currentUser: response.user });
        return true;
      }
      return false;
    } catch (e) {
      console.error('Core Login validation failure:', e);
      throw e;
    }
  },

  signup: async (userData) => {
    try {
      const response = await api.post('/auth/register', {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role,
        goals: userData.goals,
        avatarUrl: userData.avatarUrl,
      });
      if (response && response.token) {
        localStorage.setItem('acos_token', response.token);
        set({ currentUser: response.user });
        return true;
      }
      return false;
    } catch (e) {
      console.error('Pilot registration synchronization failure:', e);
      throw e;
    }
  },

  logout: () => {
    localStorage.removeItem('acos_token');
    set({ currentUser: null });
  },

  updateProfile: async (updates) => {
    try {
      const response = await api.put('/auth/profile', updates);
      if (response) {
        set({ currentUser: response });
      }
    } catch (e) {
      console.error('Pilot profile commit failure:', e);
      throw e;
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem('acos_token');
    if (!token) {
      set({ currentUser: null, isLoading: false });
      return;
    }

    try {
      const response = await api.get('/auth/me');
      if (response) {
        set({ currentUser: response, isLoading: false });
      } else {
        localStorage.removeItem('acos_token');
        set({ currentUser: null, isLoading: false });
      }
    } catch (e) {
      console.error('Session persistence verification failure:', e);
      localStorage.removeItem('acos_token');
      set({ currentUser: null, isLoading: false });
    }
  },
}));
