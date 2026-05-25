import { useState, useEffect } from 'react';
import { useToastStore } from '@/store/toast';

export function useNetworkState() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      useToastStore.getState().addToast('Connection restored.', 'success');
    };

    const handleOffline = () => {
      setIsOnline(false);
      useToastStore.getState().addToast('You are offline. Changes will be saved locally.', 'error');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOnline };
}
