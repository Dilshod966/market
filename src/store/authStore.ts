import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, LoginCredentials, RegisterCredentials } from '../types';
import axiosInstance from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });
        
        try {
          // const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);          
          
          const mockUser: User = {
            id: '1',
            email: credentials.email,
            name: 'John Doe',
          };
          
          const mockToken = 'mock-jwt-token-' + Date.now();
          
          localStorage.setItem('auth_token', mockToken);
          
          set({
            user: mockUser,
            token: mockToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      register: async (credentials: RegisterCredentials) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REGISTER, {
            email: credentials.email,
            username: credentials.name,
            password: credentials.password,
            name: {
              firstname: credentials.name.split(' ')[0],
              lastname: credentials.name.split(' ')[1] || '',
            },
          });
          
          const newUser: User = {
            id: response.data.id.toString(),
            email: credentials.email,
            name: credentials.name,
          };
          
          const mockToken = 'mock-jwt-token-' + Date.now();
          localStorage.setItem('auth_token', mockToken);
          
          set({
            user: newUser,
            token: mockToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Registration failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('auth_token');
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
