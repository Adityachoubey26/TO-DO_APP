import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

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
  users: User[];
  currentUser: User | null;
  login: (email: string, password?: string) => boolean;
  signup: (userData: Partial<User>) => User;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      
      login: (email, password) => {
        const user = get().users.find((u) => u.email === email && (password ? u.password === password : true));
        if (user) {
          set({ currentUser: user });
          return true;
        }
        return false;
      },
      
      signup: (userData) => {
        const newUser: User = {
          id: uuidv4(),
          name: userData.name || 'New User',
          email: userData.email || '',
          password: userData.password,
          role: userData.role || 'Student',
          goals: userData.goals || [],
          avatarUrl: userData.avatarUrl,
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          users: [...state.users, newUser],
          currentUser: newUser,
        }));
        
        return newUser;
      },
      
      logout: () => {
        set({ currentUser: null });
      },
      
      updateProfile: (updates) => {
        set((state) => {
          if (!state.currentUser) return state;
          
          const updatedUser = { ...state.currentUser, ...updates };
          return {
            currentUser: updatedUser,
            users: state.users.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
          };
        });
      },
    }),
    {
      name: 'acos-auth-storage',
    }
  )
);
