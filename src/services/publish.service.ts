import { apiClient } from './api';
import { API_ROUTES } from '@/constants/apiRoutes';
import type { SEOMetadata, DomainState } from '@/store/publish';

export interface DeploymentStatusResponse {
  status: 'draft' | 'queued' | 'building' | 'generating' | 'deploying' | 'published' | 'failed';
  logs: { timestamp: string; message: string; type: 'info' | 'success' | 'error' }[];
  url?: string;
  error?: string;
}

export const publishService = {
  /**
   * Initiates a new deployment to the edge network.
   */
  publishProject: async (projectId: string) => {
    const response = await apiClient.post(API_ROUTES.PROJECTS.PUBLISH(projectId));
    return response.data;
  },

  /**
   * Polls the deployment status and logs.
   */
  getDeploymentStatus: async (projectId: string): Promise<DeploymentStatusResponse> => {
    const response = await apiClient.get(`${API_ROUTES.PROJECTS.DETAIL(projectId)}/deployment`);
    return response.data;
  },

  /**
   * Reverts a published project back to draft status.
   */
  unpublishProject: async (projectId: string) => {
    const response = await apiClient.post(`${API_ROUTES.PROJECTS.DETAIL(projectId)}/unpublish`);
    return response.data;
  },

  /**
   * Assigns a custom domain to a project.
   */
  domainAssignment: async (projectId: string, domainInfo: Partial<DomainState>) => {
    const response = await apiClient.put(`${API_ROUTES.PROJECTS.DETAIL(projectId)}/domain`, domainInfo);
    return response.data;
  },

  /**
   * Updates SEO metadata for a project.
   */
  updateSEO: async (projectId: string, metadata: Partial<SEOMetadata>) => {
    const response = await apiClient.put(`${API_ROUTES.PROJECTS.DETAIL(projectId)}/seo`, metadata);
    return response.data;
  }
};
