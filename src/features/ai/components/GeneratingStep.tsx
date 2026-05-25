import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useAIStore } from '@/store/ai';

export const GeneratingStep: React.FC = () => {
  const loadingProgress = useAIStore((s) => s.loadingProgress);
  const generationLogs = useAIStore((s) => s.generationLogs);
  const activeLog = useAIStore((s) => s.activeLog);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8 max-w-md mx-auto"
    >
      <div className="text-center space-y-4">
        <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400">
          <Sparkles className="h-7 w-7 animate-spin" />
        </div>
        <h3 className="text-lg font-black text-white">Compiling AI Blueprint...</h3>
        <p className="text-xs text-slate-500 font-medium">
          We are formatting visual grids, color schemes, and section component nodes.
        </p>
      </div>

      {/* Compiler terminal simulation box */}
      <div className="rounded-xl border border-white/5 bg-slate-950 p-4 font-mono text-[9px] text-slate-400 space-y-2 h-44 overflow-y-auto shadow-inner text-left">
        {generationLogs.map((log, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <span className="text-violet-500 font-bold select-none">&gt;</span>
            <span>{log}</span>
            {idx === generationLogs.length - 1 && <span className="h-3 w-1.5 bg-violet-400 animate-pulse ml-0.5" />}
          </div>
        ))}
      </div>

      <div className="text-center text-[10px] text-violet-400 font-bold font-mono animate-pulse uppercase tracking-wider">
        {activeLog}
      </div>

      {/* Progress tracking */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono font-bold select-none">
          <span>SYSTEM PROGRESS</span>
          <span>{loadingProgress}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
          <div
            style={{ width: `${loadingProgress}%` }}
            className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-100"
          />
        </div>
      </div>
    </motion.div>
  );
};
export default GeneratingStep;
