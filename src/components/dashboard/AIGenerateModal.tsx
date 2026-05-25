import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Layout, Check, Wand2 } from 'lucide-react';
import { useUIStore } from '@/store/ui';
import { useProjectStore } from '@/store/project';
import { useCreateProjectMutation } from '@/hooks/useProjects';
import { useToastStore } from '@/store/toast';
import { Button } from '@/components/ui';

export const AIGenerateModal: React.FC = () => {
  const { activeModal, closeModal } = useUIStore((s) => ({ activeModal: s.activeModal, closeModal: s.closeModal }));
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const createMutation = useCreateProjectMutation();
  const addToast = useToastStore(s => s.addToast);

  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<'minimal' | 'startup' | 'creative'>('minimal');
  const [themeMode, setThemeMode] = useState<'dark' | 'light' | 'indigo'>('dark');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);

  if (activeModal !== 'ai-generate') return null;

  const steps = [
    { title: 'Decomposing Prompt Schema...', log: 'Analyzing layout intent variables...' },
    { title: 'Structuring Component Nodes...', log: 'Building modular flex/grid sections...' },
    { title: 'Styling Visual Tokens...', log: 'Applying HSL colors & animations...' },
    { title: 'Mounting to Workspace...', log: 'Compiling React + Tailwind schema...' },
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      addToast('Please enter a description for your site', 'error');
      return;
    }

    setIsGenerating(true);
    setGenStep(0);

    const interval = setInterval(() => {
      setGenStep((prev) => {
        if (prev === steps.length - 1) {
          clearInterval(interval);
          setTimeout(async () => {
            setIsGenerating(false);
            // Add project to the store
            const siteTitle = prompt.length > 25 ? `${prompt.substring(0, 25)}...` : prompt;
            try {
              await createMutation.mutateAsync({
                name: siteTitle,
                workspaceId: activeWorkspaceId,
                status: 'draft',
                pagesCount: 1,
                updatedAt: new Date().toISOString(),
              });
              addToast('AI Generation Complete! Project added.', 'success');
              closeModal();
            } catch (err) {
              addToast('Failed to create project', 'error');
            }
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={isGenerating ? undefined : closeModal}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl text-left"
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-violet-600/20 p-1.5 text-violet-400">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <h3 className="text-base font-bold text-white">Generate Site with AI</h3>
          </div>
          {!isGenerating && (
            <button
              onClick={closeModal}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!isGenerating ? (
            <motion.form
              key="form"
              onSubmit={handleCreate}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 space-y-4"
            >
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  What website are you building?
                </label>
                <textarea
                  placeholder="Describe your site (e.g. 'A mobile agency portfolio showing retro grids, project mockups, and customer cards')"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-24 rounded-xl border border-white/10 bg-slate-950/50 p-3 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-hidden resize-none leading-relaxed"
                />
              </div>

              {/* Vibe selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Aesthetic Vibe
                  </label>
                  <select
                    value={style}
                    onChange={(e: any) => setStyle(e.target.value)}
                    className="w-full h-11 rounded-xl border border-white/10 bg-slate-950/80 px-3 text-xs text-white focus:border-violet-500 focus:outline-hidden"
                  >
                    <option value="minimal">Minimal & Flat</option>
                    <option value="startup">SaaS Startup (Glassmorphic)</option>
                    <option value="creative">Creative Portfolio (Dark Gradient)</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Color Theme
                  </label>
                  <select
                    value={themeMode}
                    onChange={(e: any) => setThemeMode(e.target.value)}
                    className="w-full h-11 rounded-xl border border-white/10 bg-slate-950/80 px-3 text-xs text-white focus:border-violet-500 focus:outline-hidden"
                  >
                    <option value="dark">Vantablack Dark</option>
                    <option value="light">Paper White Light</option>
                    <option value="indigo">Cosmic Indigo</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 mt-6 flex justify-end gap-3">
                <Button variant="ghost" size="sm" type="button" onClick={closeModal}>
                  Cancel
                </Button>
                <Button variant="premium" size="sm" type="submit" icon={<Wand2 className="h-4 w-4" />}>
                  Generate Now
                </Button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 space-y-6"
            >
              {/* Progress compiler status */}
              <div className="flex items-center justify-between text-xs font-mono border-b border-white/5 pb-2.5">
                <span className="text-slate-400">COMPILER PIPELINE</span>
                <span className="text-violet-400 animate-pulse font-bold">Running ({genStep + 1}/4)</span>
              </div>

              <div className="space-y-4">
                {steps.map((step, idx) => {
                  const isCompleted = genStep > idx;
                  const isActive = genStep === idx;

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 transition-opacity duration-300 ${
                        isCompleted || isActive ? 'opacity-100' : 'opacity-25'
                      }`}
                    >
                      <div
                        className={`h-7 w-7 rounded-lg flex items-center justify-center border transition-all ${
                          isCompleted
                            ? 'bg-green-500/20 border-green-500 text-green-400'
                            : isActive
                            ? 'bg-violet-600/20 border-violet-500 text-violet-400 animate-pulse'
                            : 'border-white/10 text-slate-500'
                        }`}
                      >
                        {isCompleted ? <Check className="h-3.5 w-3.5" /> : <Layout className="h-3.5 w-3.5" />}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{step.title}</p>
                        {isActive && <p className="text-[10px] text-slate-500 font-mono mt-0.5">{step.log}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Progress loadbar */}
              <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${((genStep + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-violet-500 h-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
