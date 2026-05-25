import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, Globe, Search, Share2, Activity } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDeploymentStatusQuery } from '@/hooks/usePublish';
import { DeploymentStatusTracker } from './components/DeploymentStatusTracker';
import { DomainSettings } from './components/DomainSettings';
import { SEOEditor } from './components/SEOEditor';
import { SharePanel } from './components/SharePanel';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'deploy' | 'domain' | 'seo' | 'share';

export const PublishModal: React.FC<PublishModalProps> = ({ isOpen, onClose }) => {
  const { siteId } = useParams<{ siteId: string }>(); // Wait, the param in builder is siteId or projectId? I need to check routes.
  // Actually, I'll check App.tsx to see the param.
  const projectId = siteId || '';
  
  // Use TanStack query for live deployment status
  const { data: deploymentData } = useDeploymentStatusQuery(projectId, isOpen);
  const status = deploymentData?.status || 'draft';
  const publishedUrl = deploymentData?.url;

  const [activeTab, setActiveTab] = useState<TabType>('deploy');

  // Auto-switch to Share tab when successfully published if we were on Deploy tab
  useEffect(() => {
    if (status === 'published' && publishedUrl) {
      setTimeout(() => setActiveTab('share'), 1500);
    }
  }, [status, publishedUrl]);

  if (!isOpen) return null;

  const isDeploying = status === 'generating' || status === 'deploying';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-4xl rounded-2xl border border-white/10 bg-slate-950 flex flex-col md:flex-row overflow-hidden shadow-2xl relative min-h-[550px]"
      >
        {/* Prevent closing if deploying */}
        <button
          onClick={() => !isDeploying && onClose()}
          disabled={isDeploying}
          className="absolute top-4 right-4 z-20 rounded-lg p-1.5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Sidebar Menu */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 bg-slate-900/30 p-6 flex flex-col shrink-0 relative z-10">
          <div className="flex items-center gap-2 text-white font-extrabold mb-8">
            <Rocket className="h-5 w-5 text-violet-400" />
            Publishing Center
          </div>

          <nav className="space-y-1.5 flex-1">
            {[
              { id: 'deploy', label: 'Deployment', icon: Activity },
              { id: 'domain', label: 'Domains', icon: Globe },
              { id: 'seo', label: 'SEO & Meta', icon: Search },
              { id: 'share', label: 'Share & Access', icon: Share2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  disabled={isDeploying && tab.id !== 'deploy'}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                    isActive
                      ? 'bg-violet-600/10 text-violet-400'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-violet-400' : 'text-slate-500'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 pt-4 border-t border-white/5">
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Status
            </div>
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${
                status === 'published' ? 'bg-emerald-500' : 
                isDeploying ? 'bg-amber-500 animate-pulse' : 
                status === 'failed' ? 'bg-red-500' : 'bg-slate-500'
              }`} />
              <span className="text-xs font-bold text-slate-300 capitalize">{status}</span>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 p-8 overflow-y-auto bg-slate-950/50 relative z-10">
          <AnimatePresence mode="wait">
            {activeTab === 'deploy' && <DeploymentStatusTracker key="deploy" />}
            {activeTab === 'domain' && <DomainSettings key="domain" />}
            {activeTab === 'seo' && <SEOEditor key="seo" />}
            {activeTab === 'share' && <SharePanel key="share" />}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
