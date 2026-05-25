import { apiClient } from './api';
import { API_ROUTES } from '@/constants/apiRoutes';

export const aiService = {
  generateSite: async (prompt: string, payload?: any, reqConfig?: import('axios').AxiosRequestConfig) => {
    const response = await apiClient.post(API_ROUTES.AI.GENERATE, { prompt, ...payload }, reqConfig);
    return response.data;
  },

  suggestCopy: async (context: string) => {
    const response = await apiClient.post(API_ROUTES.AI.SUGGEST, { context });
    return response.data;
  }
};
