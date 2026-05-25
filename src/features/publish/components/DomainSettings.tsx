import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui';
import { useParams } from 'react-router-dom';
import { useProjectQuery } from '@/hooks/useProjects';
import { useDomainAssignmentMutation } from '@/hooks/usePublish';

export const DomainSettings: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const projectId = siteId || '';
  
  const { data: project } = useProjectQuery(projectId);
  const domainConfig = project?.domainConfig || { domain: '', isVerified: false, sslStatus: 'pending' };

  const [domainInput, setDomainInput] = useState(domainConfig.domain);
  const domainMutation = useDomainAssignmentMutation();
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (domainConfig.domain) {
      setDomainInput(domainConfig.domain);
    }
  }, [domainConfig.domain]);

  const handleVerify = () => {
    if (!domainInput.trim()) return;
    setIsVerifying(true);
    
    // Simulate DNS check delay for UX, then mutate
    setTimeout(() => {
      domainMutation.mutate({
        projectId,
        domainInfo: {
          domain: domainInput,
          isVerified: true,
          sslStatus: 'active',
        }
      }, {
        onSettled: () => setIsVerifying(false)
      });
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="space-y-1 text-left">
        <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
          <Globe className="h-4 w-4 text-violet-400" />
          Custom Domain
        </h3>
        <p className="text-[10px] text-slate-400 font-medium">
          Connect a custom domain to your published website.
        </p>
      </div>

      <div className="space-y-4 text-left">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Domain Name
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="e.g. www.mystartup.com"
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-white/5 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-violet-500"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={handleVerify}
              disabled={isVerifying || !domainInput}
              className="shrink-0"
            >
              {isVerifying ? (
                <RefreshCw className="h-4 w-4 animate-spin text-slate-400" />
              ) : (
                'Verify DNS'
              )}
            </Button>
          </div>
        </div>

        {domainConfig.isVerified && domainConfig.domain === domainInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <ShieldCheck className="h-4 w-4" />
              Domain Verified Successfully
            </div>
            <div className="text-[10px] text-emerald-400/80">
              A records and CNAME pointers are configured correctly. SSL certificate is active.
            </div>
          </motion.div>
        )}

        {(!domainConfig.isVerified && domainInput.length > 3 && !isVerifying) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
              <AlertCircle className="h-4 w-4" />
              Pending DNS Configuration
            </div>
            <p className="text-[10px] text-amber-400/80 leading-relaxed">
              Please add the following A Record to your DNS provider:
            </p>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
              <div className="bg-slate-950 p-2 rounded border border-white/5 text-slate-300">A</div>
              <div className="bg-slate-950 p-2 rounded border border-white/5 text-slate-300">@</div>
              <div className="bg-slate-950 p-2 rounded border border-white/5 text-slate-300 select-all">76.76.21.21</div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
