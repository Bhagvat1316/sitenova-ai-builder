import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, AlertTriangle, Bug } from 'lucide-react';
import type { NodeSchema } from '@/store/builder';
import { useIframeSync } from './useIframeSync';
import { PreviewDebugOverlay } from './PreviewDebugOverlay';

interface LivePreviewFrameProps {
  schema: NodeSchema[];
  deviceMode?: 'desktop' | 'tablet' | 'mobile';
  className?: string;
  isStandalone?: boolean;
}

export const LivePreviewFrame: React.FC<LivePreviewFrameProps> = ({ 
  schema, 
  deviceMode = 'desktop', 
  className = '',
  isStandalone = false 
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeKey, setIframeKey] = useState(0); // Used to force reload the iframe
  const [showDebug, setShowDebug] = useState(false);

  const { isReady, isDisconnected, syncStats } = useIframeSync({
    iframeRef,
    schema,
    onReady: () => console.log('Iframe preview mounted securely.'),
    onError: (err) => console.error('Iframe sync failed:', err),
  });

  const handleRetry = () => {
    setIframeKey((prev) => prev + 1);
  };

  if (schema.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center p-12 text-slate-500 font-medium text-sm">
        No content to preview.
      </div>
    );
  }

  const deviceStyles = {
    desktop: isStandalone ? 'w-full min-h-screen' : 'w-full max-w-[1280px] min-h-[85vh] rounded-2xl shadow-2xl border border-white/10',
    tablet: isStandalone ? 'w-[768px] mx-auto min-h-screen border-x border-white/5 shadow-2xl' : 'w-[768px] min-h-[85vh] rounded-2xl shadow-2xl border border-white/10',
    mobile: isStandalone ? 'w-[375px] mx-auto min-h-screen border-x border-white/5 shadow-2xl' : 'w-[375px] min-h-[80vh] rounded-[2.5rem] shadow-2xl border-[8px] border-slate-900 ring-1 ring-white/10 overflow-hidden',
  };

  const containerClass = `mx-auto bg-slate-950 overflow-hidden relative ${deviceStyles[deviceMode]} ${className}`;

  return (
    <motion.div
      layout={!isStandalone}
      transition={{ type: 'spring', damping: 28, stiffness: 220 }}
      className={containerClass}
    >
      <AnimatePresence>
        {!isReady && !isDisconnected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm"
          >
            <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin mb-4" />
            <span className="text-xs font-bold text-slate-400">Booting secure preview sandbox...</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDisconnected && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 right-4 z-20 rounded-xl border border-red-500/20 bg-red-500/10 p-4 shadow-lg backdrop-blur-md flex flex-col items-center text-center space-y-3"
          >
            <AlertTriangle className="h-6 w-6 text-red-400" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-red-400">Preview Connection Lost</h4>
              <p className="text-[10px] text-red-400/80">
                The secure postMessage bridge to the iframe sandbox was disconnected or rejected.
              </p>
            </div>
            <button
              onClick={handleRetry}
              className="flex items-center gap-1.5 rounded-lg bg-red-500/20 px-3 py-1.5 text-[10px] font-bold text-red-300 hover:bg-red-500/30 transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              Reload Frame
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <iframe
        key={iframeKey}
        ref={iframeRef}
        src="/iframe-render"
        title="Live Preview Sandbox"
        sandbox="allow-scripts allow-same-origin"
        className="w-full h-full border-0 bg-white"
        style={{ pointerEvents: isReady ? 'auto' : 'none' }}
      />

      {/* Debug Toggle Button */}
      <button
        onClick={() => setShowDebug(!showDebug)}
        className="absolute bottom-4 left-4 z-50 p-2 rounded-lg bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white transition-colors backdrop-blur-sm shadow-xl"
        title="Toggle Preview Diagnostics"
      >
        <Bug className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {showDebug && (
          <PreviewDebugOverlay 
            stats={syncStats} 
            isReady={isReady} 
            isDisconnected={isDisconnected} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
