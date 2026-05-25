import { create } from 'zustand';
import { authService } from '@/services/auth.service';

interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean; // Initial hydration state
  isLoggingIn: boolean; // Active mutation state
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (isLoading: boolean) => void;
  setIsLoggingIn: (isLoggingIn: boolean) => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('auth_token'),
  isAuthenticated: !!localStorage.getItem('auth_token'),
  isLoading: true, // Start true for initial hydration
  isLoggingIn: false,
  login: (user, token) => {
    localStorage.setItem('auth_token', token);
    set({ user, token, isAuthenticated: true, isLoggingIn: false });
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    set({ user: null, token: null, isAuthenticated: false, isLoggingIn: false });
  },
  setLoading: (isLoading) => set({ isLoading }),
  setIsLoggingIn: (isLoggingIn) => set({ isLoggingIn }),
  hydrate: async () => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        // Fetch real user profile from token
        const response = await authService.me();
        set({
          user: response.user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        // Token invalid or expired
        localStorage.removeItem('auth_token');
        set({ isLoading: false, isAuthenticated: false, token: null, user: null });
      }
    } else {
      set({ isLoading: false, isAuthenticated: false });
    }
  },
}));

// Multi-Tab Synchronization
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === 'auth_token') {
      const currentToken = useAuthStore.getState().token;
      if (event.newValue === null && currentToken) {
        // Logged out in another tab
        useAuthStore.getState().logout();
      } else if (event.newValue && event.newValue !== currentToken) {
        // Logged in or token refreshed in another tab
        useAuthStore.getState().hydrate();
      }
    }
  });
}
