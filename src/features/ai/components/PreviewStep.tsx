import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Monitor,
  Tablet,
  Smartphone,
  RefreshCw,
  Bookmark,
  FolderPlus,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useAIStore } from '@/store/ai';
import { getComponentFromRegistry } from '@/builder/registry';
import ErrorBoundary from '@/app/router/ErrorBoundary';

interface Props {
  onOpenBuilder: () => void;
}

export const PreviewStep: React.FC<Props> = ({ onOpenBuilder }) => {
  const generatedSchema = useAIStore((s) => s.generatedSchema);
  const previewDevice = useAIStore((s) => s.previewDevice);
  const setPreviewDevice = useAIStore((s) => s.setPreviewDevice);
  const isSaved = useAIStore((s) => s.isSaved);
  const bookmarkGeneration = useAIStore((s) => s.bookmarkGeneration);
  const resetFlow = useAIStore((s) => s.resetFlow);

  const deviceWidths = {
    desktop: 'w-full max-w-5xl h-[55vh]',
    tablet: 'w-[768px] h-[55vh]',
    mobile: 'w-[375px] h-[55vh]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-6 max-w-full"
    >
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/5 pb-4">
        <div className="text-left space-y-1">
          <h3 className="text-base font-black text-white flex items-center gap-1.5">
            <Check className="h-5 w-5 text-emerald-400" />
            AI Synthesis Complete
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">
            Review generated layouts dynamically. Export layouts straight into the editor canvas below.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 border border-white/5 rounded-xl p-1 shrink-0 self-start sm:self-center">
          {(['desktop', 'tablet', 'mobile'] as const).map((device) => {
            const Icon = device === 'desktop' ? Monitor : device === 'tablet' ? Tablet : Smartphone;
            return (
              <button
                key={device}
                onClick={() => setPreviewDevice(device)}
                className={`rounded-lg px-2.5 py-1.5 transition-all text-xs font-bold flex items-center gap-1.5 ${
                  previewDevice === device
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="text-[9px] uppercase tracking-wider hidden sm:inline">{device}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 flex justify-center min-h-[400px] max-h-[600px] overflow-y-auto relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 pointer-events-none" />

        <motion.div
          layout
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className={`bg-slate-950 border border-white/5 shadow-2xl rounded-2xl overflow-y-auto shrink-0 relative z-10 ${deviceWidths[previewDevice]}`}
        >
          <div className="divide-y divide-white/5 w-full">
            <ErrorBoundary>
              {generatedSchema.map((node) => {
                const Component = getComponentFromRegistry(node.type);
                if (!Component) return null;

                return (
                  <Suspense
                    key={node.id}
                    fallback={
                      <div className="p-12 text-center animate-pulse text-[10px] text-slate-500 font-semibold border-b border-dashed border-white/5">
                        Compiling dynamic component...
                      </div>
                    }
                  >
                    <Component {...node.props} />
                  </Suspense>
                );
              })}
            </ErrorBoundary>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFlow}
          icon={<RefreshCw className="h-4 w-4" />}
        >
          Re-design Prompt
        </Button>

        <div className="flex gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={bookmarkGeneration}
            icon={<Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current text-violet-400' : ''}`} />}
            className="border-white/5 bg-white/5 text-slate-355"
          >
            {isSaved ? 'Bookmarked' : 'Save Blueprint'}
          </Button>

          <Button
            variant="premium"
            size="sm"
            onClick={onOpenBuilder}
            icon={<FolderPlus className="h-4 w-4" />}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-violet-600/15"
          >
            Open in Visual Builder
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
export default PreviewStep;
