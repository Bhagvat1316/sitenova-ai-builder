import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Wifi, Package, Clock, Hash } from 'lucide-react';
import type { IframeSyncStats } from './useIframeSync';

interface PreviewDebugOverlayProps {
  stats: IframeSyncStats | null;
  isReady: boolean;
  isDisconnected: boolean;
}

export const PreviewDebugOverlay: React.FC<PreviewDebugOverlayProps> = ({ stats, isReady, isDisconnected }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-4 right-4 z-50 rounded-xl border border-white/10 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl font-mono text-[10px] text-slate-300 pointer-events-none select-none flex flex-col gap-2 w-[240px]"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1">
        <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider">
          <Activity className="h-3 w-3 text-violet-400" />
          Preview Diagnostics
        </div>
        <div className="flex items-center gap-1">
          <div className={`h-2 w-2 rounded-full ${isDisconnected ? 'bg-red-500 animate-pulse' : isReady ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 opacity-70"><Wifi className="h-3 w-3" /> Status</span>
        <span className={`font-bold ${isDisconnected ? 'text-red-400' : isReady ? 'text-emerald-400' : 'text-amber-400'}`}>
          {isDisconnected ? 'Disconnected' : isReady ? 'Connected' : 'Mounting...'}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 opacity-70"><Hash className="h-3 w-3" /> Sync Version</span>
        <span className="text-white font-medium">v{stats?.version || 0}</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 opacity-70"><Package className="h-3 w-3" /> Payload Size</span>
        <span className="text-violet-300 font-medium">{stats ? (stats.payloadSizeBytes / 1024).toFixed(2) : '0.00'} KB</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 opacity-70"><Activity className="h-3 w-3" /> Sync Type</span>
        <span className={`font-bold ${stats?.syncType === 'PATCH' ? 'text-emerald-400' : 'text-amber-400'}`}>
          {stats?.syncType || 'NONE'}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 opacity-70"><Clock className="h-3 w-3" /> Last Sync</span>
        <span className="text-slate-400">
          {stats?.lastSyncTime ? new Date(stats.lastSyncTime).toLocaleTimeString([], { hour12: false, second: '2-digit', fractionalSecondDigits: 2 }) : '--:--:--.--'}
        </span>
      </div>
    </motion.div>
  );
};
