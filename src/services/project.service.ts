import { apiClient } from './api';
import { API_ROUTES } from '@/constants/apiRoutes';

export const projectService = {
  getProjects: async () => {
    const response = await apiClient.get(API_ROUTES.PROJECTS.BASE);
    return response.data;
  },

  getProject: async (id: string) => {
    const response = await apiClient.get(API_ROUTES.PROJECTS.DETAIL(id));
    return response.data;
  },

  getProjectBySlug: async (slug: string) => {
    // Assuming backend supports fetching by slug via query param
    const response = await apiClient.get(`${API_ROUTES.PROJECTS.BASE}?slug=${slug}`);
    // If it returns an array, pick the first one
    return Array.isArray(response.data) ? response.data[0] : response.data;
  },

  createProject: async (data: any) => {
    const response = await apiClient.post(API_ROUTES.PROJECTS.BASE, data);
    return response.data;
  },

  updateProject: async (id: string, data: any) => {
    const response = await apiClient.patch(API_ROUTES.PROJECTS.DETAIL(id), data);
    return response.data;
  },

  deleteProject: async (id: string) => {
    const response = await apiClient.delete(API_ROUTES.PROJECTS.DETAIL(id));
    return response.data;
  }
};
