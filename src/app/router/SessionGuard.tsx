import React, { useEffect } from 'react';
import { useAuthStore } from '@/store/auth';

interface SessionGuardProps {
  children: React.ReactNode;
}

export const SessionGuard: React.FC<SessionGuardProps> = ({ children }) => {
  const { hydrate, isLoading } = useAuthStore();

  useEffect(() => {
    // Hydrate the session on initial mount
    hydrate();
  }, [hydrate]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-slate-100 font-sans antialiased text-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-500 border-t-transparent z-10 shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
        <div className="mt-6 font-medium tracking-wide text-xs text-slate-400 uppercase z-10 animate-pulse">
          Authenticating Session...
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
