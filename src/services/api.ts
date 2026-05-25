import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useToastStore } from '@/store/toast';
import { useAuthStore } from '@/store/auth';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';
const IS_DEV = import.meta.env.DEV;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  withCredentials: true, // Required for secure HTTP-only refresh cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: any) => void; }[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Inject Token
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Dev Logging
    if (IS_DEV) {
      console.groupCollapsed(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
      console.log('Headers:', config.headers);
      if (config.data) console.log('Data:', config.data);
      console.groupEnd();
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    if (IS_DEV) {
      console.groupCollapsed(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url} [${response.status}]`);
      console.log('Data:', response.data);
      console.groupEnd();
    }
    return response;
  },
  async (error: AxiosError) => {
    const { response, config } = error;
    
    // Dev Logging
    if (IS_DEV) {
      console.groupCollapsed(`❌ API Error: ${config?.method?.toUpperCase()} ${config?.url}`);
      console.error(error);
      console.groupEnd();
    }

    // Network Errors
    if (!response) {
      useToastStore.getState().addToast('Network error. Please check your connection.', 'error');
      return Promise.reject({
        message: 'Network error',
        status: 0,
      });
    }

    // Handle 401 Unauthorized (Session Expiration)
    if (response.status === 401) {
      const originalRequest = config;
      
      // Prevent infinite logout loops if the request was to the auth endpoints
      if (originalRequest?.url && !originalRequest.url.includes('/auth/')) {
        
        if (isRefreshing) {
          // If we are currently refreshing, queue this request
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then(token => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return apiClient(originalRequest);
          }).catch(err => {
            return Promise.reject(err);
          });
        }

        (originalRequest as any)._retry = true;
        isRefreshing = true;

        try {
          // Attempt silent refresh
          const refreshResponse = await axios.post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true });
          const newToken = refreshResponse.data.token;
          
          localStorage.setItem('auth_token', newToken);
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
          
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }

          processQueue(null, newToken);
          return apiClient(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          useAuthStore.getState().logout();
          useToastStore.getState().addToast('Session expired. Please log in again.', 'error');
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }
    }

    // Handle 5xx Server Errors gracefully
    if (response.status >= 500) {
      useToastStore.getState().addToast('A server error occurred. Please try again later.', 'error');
    }

    // Normalize Error Response
    const errorData = response.data as any;
    const normalizedError = {
      message: errorData?.message || errorData?.error || 'An unexpected error occurred',
      status: response.status,
      code: errorData?.code,
      details: errorData?.details,
    };

    return Promise.reject(normalizedError);
  }
);
