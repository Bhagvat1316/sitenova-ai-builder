import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Play, RefreshCw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui';
import { useParams } from 'react-router-dom';
import { usePublishProjectMutation, useDeploymentStatusQuery } from '@/hooks/usePublish';

export const DeploymentStatusTracker: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const projectId = siteId || '';

  const { data: deploymentData } = useDeploymentStatusQuery(projectId);
  const publishMutation = usePublishProjectMutation();

  const status = deploymentData?.status || 'draft';
  const logs = deploymentData?.logs || [];

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll logs
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const startDeployment = () => {
    publishMutation.mutate(projectId);
  };

  if (status === 'draft') {
    return (
      <div className="space-y-6 py-6 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="mx-auto rounded-full bg-violet-600/10 border border-violet-500/20 p-5 w-20 h-20 flex items-center justify-center text-violet-400">
          <Play className="h-8 w-8 fill-current ml-1" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-extrabold text-white">Publish to Global Edge Network</h3>
          <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto">
            Compile your layout configuration and instantly deploy to ultra-fast CDN nodes worldwide.
          </p>
        </div>
        <Button
          onClick={startDeployment}
          className="w-full max-w-xs mx-auto rounded-xl bg-violet-600 py-3.5 text-xs font-bold text-white hover:bg-violet-500 transition-colors shadow-xl shadow-violet-600/20 flex items-center justify-center gap-2"
        >
          <Play className="h-4 w-4 fill-current" />
          Start Deployment
        </Button>
      </div>
    );
  }

  const isDeploying = status === 'generating' || status === 'deploying';
  const isFailed = status === 'failed';
  const isSuccess = status === 'published';

  return (
    <div className="space-y-6 text-left animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center gap-3">
        {isDeploying && <div className="h-6 w-6 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />}
        {isSuccess && <CheckCircle className="h-6 w-6 text-emerald-400" />}
        {isFailed && <XCircle className="h-6 w-6 text-red-500" />}
        
        <div>
          <h3 className="text-sm font-bold text-white">
            {isDeploying && 'Deploying to Edge Network...'}
            {isSuccess && 'Deployment Successful!'}
            {isFailed && 'Deployment Failed'}
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">
            {isDeploying && 'Compiling assets and synchronizing nodes.'}
            {isSuccess && 'Your changes are now live globally.'}
            {isFailed && 'An error occurred during build compilation.'}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-slate-950 p-4 h-48 overflow-y-auto font-mono text-[9px] shadow-inner relative">
        <div className="space-y-3">
          {logs.map((log, i) => (
            <motion.div
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`flex gap-3 leading-relaxed ${
                log.type === 'error' ? 'text-red-400' : 
                log.type === 'success' ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              <span className="text-slate-600 shrink-0 select-none">
                {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span>{log.message}</span>
            </motion.div>
          ))}
          {isDeploying && (
            <div className="flex gap-3 text-violet-400 animate-pulse">
              <span className="text-slate-600">--:--:--</span>
              <span>Processing...</span>
            </div>
          )}
          <div ref={logsEndRef} />
        </div>
      </div>

      {isFailed && (
        <div className="flex gap-3 pt-4 border-t border-white/5">
          <Button variant="premium" className="w-full bg-red-600 hover:bg-red-500 text-xs" onClick={startDeployment} disabled={publishMutation.isPending}>
            <RefreshCw className={`h-4 w-4 mr-2 ${publishMutation.isPending ? 'animate-spin' : ''}`} />
            {publishMutation.isPending ? 'Retrying...' : 'Retry Deployment'}
          </Button>
        </div>
      )}
    </div>
  );
};
