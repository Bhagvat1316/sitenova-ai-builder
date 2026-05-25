import { apiClient } from './api';
import { API_ROUTES } from '@/constants/apiRoutes';

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name?: string;
  };
  token: string;
}

export const authService = {
  login: async (data: { email: string; password?: string }): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(API_ROUTES.AUTH.LOGIN, data);
    return response.data;
  },

  register: async (data: any): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(API_ROUTES.AUTH.REGISTER, data);
    return response.data;
  },

  me: async (): Promise<{ user: any }> => {
    const response = await apiClient.get<{ user: any }>(API_ROUTES.AUTH.ME);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post(API_ROUTES.AUTH.LOGOUT);
  },

  forgotPassword: async (email: string): Promise<void> => {
    await apiClient.post(API_ROUTES.AUTH.FORGOT_PASSWORD, { email });
  },

  resetPassword: async (data: any): Promise<void> => {
    await apiClient.post(API_ROUTES.AUTH.RESET_PASSWORD, data);
  },

  oauthCallback: async (provider: string, code: string): Promise<AuthResponse> => {
    const response = await apiClient.get<AuthResponse>(API_ROUTES.AUTH.OAUTH_CALLBACK(provider), {
      params: { code }
    });
    return response.data;
  }
};
