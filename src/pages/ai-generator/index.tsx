import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowLeft,
  Check,
  History,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';

// Import refactored store and service engine layers
import { useAIStore } from '@/store/ai';
import { useProjectStore } from '@/store/project';
import { useCreateProjectMutation } from '@/hooks/useProjects';
import { useBuilderStore } from '@/store/builder';
import { useToastStore } from '@/store/toast';
import { aiEngine } from '@/features/ai/services/aiEngine';

// Import wizard step components
import { PromptStep } from '@/features/ai/components/PromptStep';
import { NicheStep } from '@/features/ai/components/NicheStep';
import { VibeStep } from '@/features/ai/components/VibeStep';
import { PaletteStep } from '@/features/ai/components/PaletteStep';
import { TypographyStep } from '@/features/ai/components/TypographyStep';
import { GeneratingStep } from '@/features/ai/components/GeneratingStep';
import { PreviewStep } from '@/features/ai/components/PreviewStep';

let generationAbortController: AbortController | null = null;
let isGeneratingLock = false;

export default function AIGeneratorPage() {
  const navigate = useNavigate();
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const createMutation = useCreateProjectMutation();
  const setBuilderSchema = useBuilderStore((s) => s.setSchema);
  const addToast = useToastStore((s) => s.addToast);

  // Bind Zustand state selectors
  const step = useAIStore((s) => s.step);
  const prompt = useAIStore((s) => s.prompt);
  const businessType = useAIStore((s) => s.businessType);
  const style = useAIStore((s) => s.style);
  const palette = useAIStore((s) => s.palette);
  const typography = useAIStore((s) => s.typography);
  
  const startGeneration = useAIStore((s) => s.startGeneration);
  const updateProgress = useAIStore((s) => s.updateProgress);
  const completeGeneration = useAIStore((s) => s.completeGeneration);
  const failGeneration = useAIStore((s) => s.failGeneration);
  const loadHistoryItem = useAIStore((s) => s.loadHistoryItem);
  const clearHistory = useAIStore((s) => s.clearHistory);
  const historyList = useAIStore((s) => s.historyList);
  const showHistory = useAIStore((s) => s.showHistory);
  const setShowHistory = useAIStore((s) => s.setShowHistory);
  const generatedSchema = useAIStore((s) => s.generatedSchema);

  // Stepper UI Labels
  const STEP_LABELS = ['Prompt', 'Niche', 'Vibe', 'Palette', 'Typography', 'Build', 'Inspect'];

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (generationAbortController) {
        generationAbortController.abort();
        isGeneratingLock = false;
      }
    };
  }, []);

  // Trigger decoupled AI synthesis engine workflow
  const handleSynthesize = async () => {
    if (!prompt.trim() || isGeneratingLock) return;

    isGeneratingLock = true;
    generationAbortController = new AbortController();
    
    startGeneration();

    const logs = [
      { progress: 10, text: 'Decomposing layout prompt intent...' },
      { progress: 30, text: 'Selected typography pairing and active scales...' },
      { progress: 50, text: 'Applying design style colors and gradients theme...' },
      { progress: 70, text: 'Structuring HeroHeader & grid modules...' },
      { progress: 90, text: 'Optimizing container responsiveness queries...' },
    ];

    try {
      // Step-by-step progress logging updates
      for (const log of logs) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        updateProgress(log.progress, log.text);
      }

      // Finalize JSON rendering synthesis service call
      const schema = await aiEngine.generateLayout({
        prompt,
        businessType,
        style,
        palette,
        typography,
      }, generationAbortController.signal);

      await new Promise((resolve) => setTimeout(resolve, 400));
      completeGeneration(schema);
      addToast('AI Generation Complete! Preview loaded.', 'success');
    } catch (err: any) {
      if (err?.name === 'CanceledError') return;
      
      console.error(err);
      failGeneration(err.message || 'Generation timeout exception.');
      addToast('AI Layout compile exception occurred.', 'error');
    } finally {
      isGeneratingLock = false;
      generationAbortController = null;
    }
  };

  // Mount generated template directly inside builder store
  const handleOpenInBuilder = async () => {
    if (generatedSchema.length === 0) return;
    try {
      addToast('Saving project to database...', 'info');

      const siteTitle = prompt.length > 25 ? `${prompt.substring(0, 25)}...` : prompt;
      
      const newProject = await createMutation.mutateAsync({
        name: `AI ${siteTitle}`,
        workspaceId: activeWorkspaceId,
        schema: generatedSchema,
        status: 'draft',
        pagesCount: 1,
        updatedAt: new Date().toISOString(),
      });
      
      setBuilderSchema(generatedSchema);

      addToast('Visual workspace mounted. Canvas loaded.', 'success');
      navigate(`/builder/${newProject.id}`);
    } catch (e) {
      console.error(e);
      addToast('Compilation error opening website draft.', 'error');
    }
  };

  return (
    <div className="relative min-h-screen w-screen bg-slate-955 text-slate-100 font-sans antialiased overflow-x-hidden pb-12">
      {/* Background neon radial grids */}
      <div className="absolute top-0 left-1/4 h-[300px] w-[500px] rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 h-[250px] w-[400px] rounded-full bg-blue-600/10 blur-[90px] pointer-events-none" />

      {/* Top Navigation Header Menu bar */}
      <header className="flex h-16 items-center justify-between border-b border-white/5 bg-slate-950/60 px-6 backdrop-blur-md relative z-10 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </button>
          <span className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-1.5 text-xs font-black text-white">
            <Sparkles className="h-4 w-4 text-violet-400 fill-current" />
            NovaAI Architect
          </div>
        </div>

        {/* Stepper Status Indicators */}
        <div className="hidden md:flex items-center gap-2">
          {STEP_LABELS.map((label, idx) => {
            const isActive = step === idx;
            const isCompleted = step > idx;

            return (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-all ${
                      isCompleted
                        ? 'bg-violet-650 border-violet-500 text-white'
                        : isActive
                        ? 'bg-violet-600/20 border-violet-500 text-violet-450 animate-pulse'
                        : 'border-white/10 text-slate-550'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3 w-3" /> : idx + 1}
                  </div>
                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider ${
                      isActive ? 'text-violet-400' : 'text-slate-500'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {idx < STEP_LABELS.length - 1 && <div className="h-px w-6 bg-white/5" />}
              </React.Fragment>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowHistory(!showHistory)}
            icon={<History className="h-4 w-4 text-slate-400" />}
            className="border-white/5 bg-white/5 text-slate-350"
          >
            History
          </Button>
        </div>
      </header>

      {/* Main Content Stepper Panel */}
      <main className="max-w-4xl mx-auto px-4 pt-10 relative z-10 flex flex-col justify-center min-h-[75vh]">
        {/* Saved Generation drawer list */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="fixed right-0 top-16 bottom-0 w-80 border-l border-white/5 bg-slate-950/95 backdrop-blur-md p-6 z-25 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                    <History className="h-4 w-4 text-violet-450" />
                    Generation Blueprints
                  </h3>
                  <button
                    onClick={() => setShowHistory(false)}
                    className="text-xs text-slate-550 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                {historyList.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 space-y-2">
                    <History className="h-8 w-8 mx-auto text-slate-700" />
                    <p className="text-xs font-bold">No saved blueprints</p>
                    <p className="text-[10px] text-slate-650 max-w-[200px] mx-auto">
                      Generate layouts and save blueprints to access custom styles logs here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {historyList.map((item) => (
                      <Card
                        key={item.id}
                        onClick={() => loadHistoryItem(item)}
                        className="p-3 bg-white/5 border-white/5 hover:border-violet-500/30 cursor-pointer text-left transition-colors space-y-2"
                      >
                        <div className="flex justify-between items-center text-[8px] text-slate-505 font-mono">
                          <span>{item.createdAt}</span>
                          <span className="uppercase text-violet-400 font-bold">{item.businessType}</span>
                        </div>
                        <p className="text-[10px] text-slate-300 font-semibold line-clamp-2 leading-relaxed">
                          {item.prompt}
                        </p>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {historyList.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="w-full text-center text-[10px] text-red-500 font-bold hover:text-red-400 border-t border-white/5 pt-4"
                >
                  Clear History List
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stepper Wizard Transitions */}
        <AnimatePresence mode="wait">
          {step === 0 && <PromptStep key="step-0" />}
          {step === 1 && <NicheStep key="step-1" />}
          {step === 2 && <VibeStep key="step-2" />}
          {step === 3 && <PaletteStep key="step-3" />}
          {step === 4 && <TypographyStep key="step-4" onGenerate={handleSynthesize} />}
          {step === 5 && <GeneratingStep key="step-5" />}
          {step === 6 && <PreviewStep key="step-6" onOpenBuilder={handleOpenInBuilder} />}
        </AnimatePresence>
      </main>
    </div>
  );
}
