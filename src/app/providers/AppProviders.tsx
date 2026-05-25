import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './ThemeProvider';
import { useNetworkState } from '@/hooks/useNetworkState';

interface AppProvidersProps {
  children: React.ReactNode;
}

// Global QueryClient with sensible defaults for SaaS
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Prevent aggressive refetching unless specifically requested
      retry: (failureCount, error: any) => {
        // Do not retry 4xx errors
        if (error?.status >= 400 && error?.status < 500) return false;
        // Retry network failures or 5xx up to 3 times
        return failureCount < 3;
      },
      staleTime: 1000 * 60 * 5, // Data is fresh for 5 minutes by default
    },
    mutations: {
      retry: (failureCount, error: any) => {
        if (error?.status >= 400 && error?.status < 500) return false;
        return failureCount < 2; // Only retry mutations a couple times to be safe
      },
    },
  },
});

// A silent component to attach hooks that need to run globally
const GlobalHooks: React.FC = () => {
  useNetworkState();
  return null;
};

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="builder-ui-theme">
        <GlobalHooks />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
};
