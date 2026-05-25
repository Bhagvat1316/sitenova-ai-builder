import { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Tablet, Smartphone, X, Play, ShieldAlert, Sparkles } from 'lucide-react';
import { useTemplateStore } from '@/store/templates';
import { useProjectStore } from '@/store/project';
import { useCreateProjectMutation } from '@/hooks/useProjects';
import { useBuilderStore } from '@/store/builder';
import { useToastStore } from '@/store/toast';
import { useNavigate } from 'react-router-dom';
import { getComponentFromRegistry } from '@/builder/registry';
import { templateRegistry } from '../services/templateRegistry';
import type { NodeSchema } from '@/store/builder';
import { Button } from '@/components/ui';

export function TemplatePreview() {
  const navigate = useNavigate();
  const template = useTemplateStore((s) => s.selectedTemplateForPreview);
  const setPreviewTemplate = useTemplateStore((s) => s.setSelectedTemplateForPreview);

  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const createMutation = useCreateProjectMutation();
  const setBuilderSchema = useBuilderStore((s) => s.setSchema);
  const addToast = useToastStore((s) => s.addToast);

  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [schema, setSchema] = useState<NodeSchema[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Lazy load the schema when modal is opened for a template
  useEffect(() => {
    if (!template) {
      setSchema([]);
      return;
    }

    setIsLoading(true);
    templateRegistry.loadSchema(template.id)
      .then((loadedSchema) => {
        setSchema(loadedSchema);
      })
      .catch((err) => {
        console.error(err);
        addToast('Failed to load dynamic layout schema.', 'error');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [template, addToast]);

  // Listen for ESC keydown event to close the preview modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewTemplate(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setPreviewTemplate]);

  if (!template) return null;

  const devices = [
    { mode: 'desktop' as const, icon: Monitor, label: '1280px × 75vh' },
    { mode: 'tablet' as const, icon: Tablet, label: '768px × 75vh' },
    { mode: 'mobile' as const, icon: Smartphone, label: '375px × 75vh' },
  ];

  const handleClone = async () => {
    try {
      const newProject = await createMutation.mutateAsync({
        name: `My ${template.title}`,
        workspaceId: activeWorkspaceId,
        schema: schema,
        status: 'draft',
        pagesCount: 1,
        updatedAt: new Date().toISOString(),
      });
      setBuilderSchema(schema);
      addToast(`"${template.title}" cloned successfully! Workspace loaded.`, 'success');
      setPreviewTemplate(null); // Close modal
      navigate(`/builder/${newProject.id}`);
    } catch (err) {
      addToast('Failed to clone project.', 'error');
    }
  };

  const deviceWidths = {
    desktop: 'w-full max-w-7xl h-[70vh]',
    tablet: 'w-[768px] h-[70vh]',
    mobile: 'w-[375px] h-[70vh]',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
      >
        {/* Backdrop close area */}
        <div className="absolute inset-0" onClick={() => setPreviewTemplate(null)} />

        <motion.div
          initial={{ scale: 0.97, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.97, opacity: 0 }}
          className="w-full max-w-7xl rounded-2xl border border-white/10 bg-slate-900 flex flex-col shadow-2xl relative overflow-hidden z-10"
        >
          {/* Top Panel Controls */}
          <header className="flex h-14 items-center justify-between border-b border-white/5 bg-slate-950 px-4 shrink-0">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-violet-600/10 border border-violet-500/20 px-2.5 py-0.5 text-[8px] font-bold text-violet-400 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5" />
                Live Sandbox
              </span>
              <h3 className="text-xs font-black text-white">{template.title}</h3>
            </div>

            {/* Device Toggles */}
            <div className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-slate-900/50 p-1">
              {devices.map((dev) => (
                <button
                  key={dev.mode}
                  onClick={() => setPreviewDevice(dev.mode)}
                  title={dev.label}
                  className={`rounded-lg px-2.5 py-1.5 transition-all text-xs font-bold flex items-center gap-1.5 ${
                    previewDevice === dev.mode
                      ? 'bg-violet-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <dev.icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline text-[9px] uppercase tracking-wider">
                    {dev.mode}
                  </span>
                </button>
              ))}
            </div>

            {/* Actions: Use template or Close */}
            <div className="flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleClone}
                disabled={isLoading}
                className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-1.5 text-xs font-bold text-white hover:opacity-95 shadow-md shadow-violet-600/10 disabled:opacity-50"
              >
                <Play className="h-3 w-3 fill-current animate-pulse" />
                Use Layout
              </Button>
              
              <button
                onClick={() => setPreviewTemplate(null)}
                className="rounded-lg p-1.5 hover:bg-white/5 text-slate-400 hover:text-white transition-colors border border-white/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Simulated Browser Address Bar */}
          <div className="flex items-center gap-3 bg-slate-900 border-b border-white/5 px-4 py-2 shrink-0">
            {/* Mac buttons style */}
            <div className="flex gap-1.5 shrink-0">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 rounded-lg bg-slate-950 border border-white/5 px-3 py-1 flex items-center gap-2 text-[10px] font-semibold text-slate-550 select-none">
              <span className="text-emerald-500">🔒</span>
              <span className="text-slate-400">sitenova.ai</span>
              <span className="text-slate-600">/preview/</span>
              <span className="text-violet-400">{template.id}</span>
            </div>

            {/* Device Dimension Badge */}
            <div className="rounded bg-slate-950 border border-white/5 px-2 py-0.5 text-[9px] font-bold text-slate-500 select-none font-mono">
              {previewDevice === 'desktop' ? '1280px × 100%' : previewDevice === 'tablet' ? '768px × 100%' : '375px × 100%'}
            </div>
          </div>

          {/* Sandboxed rendering area */}
          <div className="flex-1 overflow-y-auto flex items-start justify-center p-8 bg-slate-950/60 relative min-h-[400px]">
            {/* Subtle grid pattern background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
            
            {isLoading ? (
              // Dynamic Spinner loading screen
              <div className="flex flex-col items-center justify-center p-12 text-center h-[50vh] z-15">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
                <span className="text-xs text-slate-555 font-bold mt-4">Compiling layout modules...</span>
              </div>
            ) : schema.length === 0 ? (
              // Empty/Error boundary layout
              <div className="flex flex-col items-center justify-center p-12 text-center h-[50vh] z-15">
                <ShieldAlert className="h-8 w-8 text-rose-500 animate-pulse mb-3" />
                <h4 className="text-xs font-black text-white">Empty Schema Configuration</h4>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs">Could not resolve builder segments for template "{template.title}".</p>
              </div>
            ) : (
              // Actual live interactive frame simulation
              <motion.div
                layout
                transition={{ type: 'spring', damping: 28, stiffness: 220 }}
                className={`bg-slate-950 border border-white/5 shadow-2xl rounded-2xl overflow-y-auto shrink-0 transition-all ${deviceWidths[previewDevice]}`}
              >
                <div className="divide-y divide-white/5 w-full">
                  {schema.map((node) => {
                    const Component = getComponentFromRegistry(node.type);
                    if (!Component) return null;

                    return (
                      <Suspense
                        key={node.id}
                        fallback={
                          <div className="p-12 text-center animate-pulse text-xs text-slate-500 font-semibold border-b border-dashed border-white/5">
                            Loading preview section...
                          </div>
                        }
                      >
                        <Component {...node.props} />
                      </Suspense>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
