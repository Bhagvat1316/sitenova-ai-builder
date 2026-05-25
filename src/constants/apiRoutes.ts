const API_VERSION = '/v1';

export const API_ROUTES = {
  AUTH: {
    LOGIN: `${API_VERSION}/auth/login`,
    REGISTER: `${API_VERSION}/auth/register`,
    LOGOUT: `${API_VERSION}/auth/logout`,
    ME: `${API_VERSION}/auth/me`,
    REFRESH: `${API_VERSION}/auth/refresh`,
    FORGOT_PASSWORD: `${API_VERSION}/auth/forgot-password`,
    RESET_PASSWORD: `${API_VERSION}/auth/reset-password`,
    OAUTH_CALLBACK: (provider: string) => `${API_VERSION}/auth/${provider}/callback`,
  },
  PROJECTS: {
    BASE: `${API_VERSION}/projects`,
    DETAIL: (id: string) => `${API_VERSION}/projects/${id}`,
    PUBLISH: (id: string) => `${API_VERSION}/projects/${id}/publish`,
  },
  TEMPLATES: {
    BASE: `${API_VERSION}/templates`,
    DETAIL: (id: string) => `${API_VERSION}/templates/${id}`,
  },
  AI: {
    GENERATE: `${API_VERSION}/ai/generate`,
    SUGGEST: `${API_VERSION}/ai/suggest`,
  },
} as const;
