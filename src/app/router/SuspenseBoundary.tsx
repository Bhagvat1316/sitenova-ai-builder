import React from 'react';
import { ErrorBoundary } from './ErrorBoundary';

export function SuspenseFallback() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950">
      {/* Sidebar Skeleton */}
      <div className="w-64 border-r border-white/5 bg-slate-950 p-4 flex flex-col gap-6 hidden md:flex">
        <div className="h-8 w-32 rounded-md bg-white/5 animate-pulse" />
        <div className="space-y-3">
          <div className="h-10 w-full rounded-lg bg-white/5 animate-pulse" />
          <div className="h-10 w-full rounded-lg bg-white/5 animate-pulse" />
          <div className="h-10 w-full rounded-lg bg-white/5 animate-pulse" />
        </div>
      </div>
      
      {/* Main Content Skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Header Skeleton */}
        <div className="h-16 border-b border-white/5 flex items-center justify-between px-8">
          <div className="h-6 w-48 rounded-md bg-white/5 animate-pulse" />
          <div className="h-8 w-8 rounded-full bg-white/5 animate-pulse" />
        </div>
        
        {/* Body Skeleton */}
        <div className="flex-1 p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
            <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
            <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
          </div>
          <div className="h-[400px] rounded-xl bg-white/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

interface SuspenseBoundaryProps {
  children: React.ReactNode;
}

export function SuspenseBoundary({ children }: SuspenseBoundaryProps) {
  return (
    <ErrorBoundary>
      <React.Suspense fallback={<SuspenseFallback />}>{children}</React.Suspense>
    </ErrorBoundary>
  );
}
