import { apiClient } from './api';
import { API_ROUTES } from '@/constants/apiRoutes';

export const templateService = {
  getTemplates: async (params?: any) => {
    const response = await apiClient.get(API_ROUTES.TEMPLATES.BASE, { params });
    return response.data;
  },

  getTemplate: async (id: string) => {
    const response = await apiClient.get(API_ROUTES.TEMPLATES.DETAIL(id));
    return response.data;
  },
};
