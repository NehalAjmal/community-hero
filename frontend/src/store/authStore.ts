import { create } from 'zustand';
import type { Profile } from '../types/user';

interface AuthState {
  user: Profile | null;
  token: string | null;
  setUser: (user: Profile, token: string) => void;
  clearUser: () => void;
}

const getStoredToken = () => localStorage.getItem('token');
const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: getStoredUser(),
  token: getStoredToken(),
  setUser: (user, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, token });
  },
  clearUser: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },
}));
