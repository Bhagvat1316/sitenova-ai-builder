import React, { useState } from 'react';
import { Share2, Link as LinkIcon, QrCode, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui';
import { useParams } from 'react-router-dom';
import { useDeploymentStatusQuery } from '@/hooks/usePublish';
import { useProjectQuery } from '@/hooks/useProjects';
import { useToastStore } from '@/store/toast';

export const SharePanel: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const projectId = siteId || '';
  
  const { data: deploymentData } = useDeploymentStatusQuery(projectId);
  const { data: project } = useProjectQuery(projectId);
  
  const publishedUrl = deploymentData?.url || project?.url;
  const [isPublic, setIsPublic] = useState(true);

  const addToast = useToastStore((s) => s.addToast);
  const [showQr, setShowQr] = useState(false);

  const handleCopy = () => {
    if (publishedUrl) {
      navigator.clipboard.writeText(publishedUrl);
      addToast('URL copied to clipboard!', 'success');
    }
  };

  if (!publishedUrl) {
    return (
      <div className="py-12 text-center space-y-3 animate-in fade-in slide-in-from-bottom-2">
        <Share2 className="h-8 w-8 text-slate-600 mx-auto" />
        <h3 className="text-sm font-bold text-white">Not Published Yet</h3>
        <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto">
          Deploy your website first to generate shareable links and access controls.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 text-left">
      <div className="space-y-1 text-left">
        <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
          <Share2 className="h-4 w-4 text-violet-400" />
          Share & Access
        </h3>
        <p className="text-[10px] text-slate-400 font-medium">
          Control visibility and share your live deployment links.
        </p>
      </div>

      <div className="rounded-xl border border-white/5 bg-slate-900/50 p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Live URL
            </label>
            <div className="text-xs font-mono text-violet-400 select-all truncate max-w-[250px]">
              {publishedUrl}
            </div>
          </div>
          <Button size="sm" variant="secondary" onClick={handleCopy} className="shrink-0">
            <LinkIcon className="h-3.5 w-3.5 mr-1.5" />
            Copy
          </Button>
        </div>

        <div className="pt-4 border-t border-white/5 flex gap-3">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowQr(!showQr)}
            className="flex-1 text-xs"
          >
            <QrCode className="h-4 w-4 mr-1.5" />
            {showQr ? 'Hide QR Code' : 'Generate QR Code'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => window.open(publishedUrl, '_blank')}
            className="flex-1 text-xs"
          >
            <Globe className="h-4 w-4 mr-1.5" />
            Open Live
          </Button>
        </div>

        {showQr && (
          <div className="pt-4 border-t border-white/5 flex flex-col items-center justify-center animate-in fade-in zoom-in-95">
            <div className="w-32 h-32 bg-white rounded-lg p-2 flex items-center justify-center">
              <div className="w-full h-full bg-slate-200 flex flex-wrap gap-0.5 opacity-80" style={{ background: 'repeating-linear-gradient(45deg, #000, #000 5px, #fff 5px, #fff 10px)' }}>
                 {/* Simulated QR Code Visual */}
                 <div className="w-6 h-6 bg-black m-1"></div>
                 <div className="w-6 h-6 bg-black m-1 ml-auto"></div>
                 <div className="w-full h-2 bg-black mt-2"></div>
                 <div className="w-6 h-6 bg-black m-1 mt-auto"></div>
              </div>
            </div>
            <span className="text-[9px] text-slate-500 font-bold mt-2">Scan to preview on mobile</span>
          </div>
        )}
      </div>

      <div className="space-y-3 pt-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
          Access Control
        </label>
        <div className="flex gap-4">
          <label className={`flex-1 flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
            isPublic ? 'border-violet-500 bg-violet-500/10' : 'border-white/5 bg-slate-900/50 hover:border-white/10'
          }`}>
            <input 
              type="radio" 
              name="access" 
              checked={isPublic} 
              onChange={() => setIsPublic(true)}
              className="mt-1" 
            />
            <div className="space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" /> Public
              </div>
              <div className="text-[10px] text-slate-400">Anyone with the link can view.</div>
            </div>
          </label>
          
          <label className={`flex-1 flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
            !isPublic ? 'border-violet-500 bg-violet-500/10' : 'border-white/5 bg-slate-900/50 hover:border-white/10'
          }`}>
            <input 
              type="radio" 
              name="access" 
              checked={!isPublic} 
              onChange={() => setIsPublic(false)}
              className="mt-1" 
            />
            <div className="space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" /> Private
              </div>
              <div className="text-[10px] text-slate-400">Password required to view.</div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};
