import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Layout, Check, Terminal, Code, Cpu } from 'lucide-react';
import { Section, SectionHeader, Button, Card } from '@/components/ui';

export const AIGeneratorShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'saas' | 'agency' | 'app'>('saas');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const prompts = {
    saas: 'A dark theme SaaS landing page for an analytics tool with vibrant green accents, charts, and a pricing table.',
    agency: 'A high-end creative agency portfolio featuring brutalist typography, horizontal scroll sections, and dynamic team cards.',
    app: 'A clean mobile application landing page for a budgeting tool with mock iOS screens, testimonials, and FAQ toggles.',
  };

  const steps = [
    { title: 'Initializing Engine...', icon: Cpu, log: 'Connecting to Neo-AI Web LLM-v4...' },
    { title: 'Parsing Layout Schema...', icon: Layout, log: 'Building responsive structural JSON configurations...' },
    { title: 'Applying Design Tokens...', icon: Code, log: 'Loading HSL variables & typography weights...' },
    { title: 'Assembling Code Base...', icon: Terminal, log: 'Generating production React + Tailwind assets...' },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenStep(0);
    setShowResult(false);

    const interval = setInterval(() => {
      setGenStep((prev) => {
        if (prev === steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsGenerating(false);
            setShowResult(true);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  return (
    <Section id="generator">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        {/* Left Text */}
        <div className="space-y-6">
          <SectionHeader
            badgeText="Prompt to Production"
            badgeIcon={<Sparkles className="h-3.5 w-3.5 text-violet-400" />}
            titleText="Describe your idea. Let AI do the heavy lifting."
            descriptionText="Describe what kind of website you want, choose your design aesthetic, and watch SiteNova construct fully functional components, layouts, typography settings, and visual schemes in seconds."
            center={false}
            className="mb-0"
          />

          {/* Prompt Selector Tabs */}
          <div className="flex gap-2">
            {(['saas', 'agency', 'app'] as const).map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? 'premium' : 'secondary'}
                size="sm"
                onClick={() => {
                  if (!isGenerating) {
                    setActiveTab(tab);
                    setShowResult(false);
                  }
                }}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Textarea Input Mock */}
          <Card hoverEffect={false} className="p-4 bg-slate-950/50">
            <textarea
              value={prompts[activeTab]}
              disabled={isGenerating}
              className="w-full bg-transparent text-sm text-white resize-none h-24 focus:outline-hidden disabled:opacity-60 leading-relaxed font-sans"
            />
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
              <span className="text-[10px] text-slate-500 font-mono">Tokens: ~42 tokens</span>
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                variant="primary"
                size="sm"
                icon={<Play className="h-3.5 w-3.5 fill-current" />}
                iconPosition="left"
              >
                Generate
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Display Area */}
        <Card hoverEffect={false} className="relative aspect-video lg:aspect-square overflow-hidden flex items-center justify-center p-6 bg-slate-950/30">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-radial from-violet-600/5 via-transparent to-transparent" />

          <AnimatePresence mode="wait">
            {/* Idle State */}
            {!isGenerating && !showResult && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                <div className="h-12 w-12 mx-auto rounded-full border border-dashed border-white/20 flex items-center justify-center animate-spin-slow">
                  <Sparkles className="h-5 w-5 text-slate-500" />
                </div>
                <p className="text-xs text-slate-500">Click Generate on the left to activate system</p>
              </motion.div>
            )}

            {/* Generating Loading State */}
            {isGenerating && (
              <motion.div
                key="generating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-sm space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">AI Assembler Log</span>
                  <span className="text-[10px] text-violet-400 font-mono animate-pulse">Running...</span>
                </div>

                <div className="space-y-4">
                  {steps.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isCompleted = genStep > idx;
                    const isActive = genStep === idx;

                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 transition-opacity duration-300 ${
                          isCompleted || isActive ? 'opacity-100' : 'opacity-30'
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
                          {isCompleted ? <Check className="h-3.5 w-3.5" /> : <StepIcon className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{step.title}</p>
                          {isActive && <p className="text-[10px] text-slate-500 font-mono mt-0.5">{step.log}</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Result Preview State */}
            {showResult && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full rounded-xl border border-white/5 bg-slate-900/40 overflow-hidden flex flex-col shadow-2xl"
              >
                {/* Top bar */}
                <div className="flex h-9 items-center justify-between bg-slate-950 px-4 border-b border-white/5">
                  <span className="text-[10px] text-slate-400 font-mono">Live Preview</span>
                  <span className="text-[10px] text-green-400 font-mono flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-ping" />
                    Online
                  </span>
                </div>

                {/* Render Mock generated layouts based on Tab */}
                <div className="flex-1 p-6 overflow-y-auto space-y-8 bg-slate-950/90 text-left leading-normal">
                  {activeTab === 'saas' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="text-center space-y-3">
                        <span className="rounded-full bg-green-500/10 px-3 py-1 text-[10px] text-green-400 border border-green-500/20">
                          Analytics Engine
                        </span>
                        <h3 className="text-lg font-bold text-white">Understand your data.</h3>
                        <div className="h-16 w-full rounded-lg bg-white/5 border border-white/5 flex items-end justify-between p-3 gap-2">
                          <div className="h-full w-full bg-green-500/20 rounded-sm" />
                          <div className="h-2/3 w-full bg-green-500/20 rounded-sm" />
                          <div className="h-4/5 w-full bg-green-500/20 rounded-sm" />
                          <div className="h-1/2 w-full bg-green-500/20 rounded-sm" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'agency' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-violet-400">// Portfolio</span>
                      <h3 className="text-2xl font-black uppercase text-white leading-none">Studio Nexus</h3>
                      <p className="text-xs text-slate-400 max-w-xs">We build custom Web3 & SaaS applications that convert.</p>
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <div className="aspect-video bg-white/5 rounded-lg border border-white/5 flex items-center justify-center text-[10px] text-slate-500">Project Alpha</div>
                        <div className="aspect-video bg-white/5 rounded-lg border border-white/5 flex items-center justify-center text-[10px] text-slate-500">Project Beta</div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'app' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      <div className="text-center space-y-2">
                        <h3 className="text-md font-bold text-white">Download the App</h3>
                        <p className="text-[10px] text-slate-400">Available on iOS and Android</p>
                        <div className="flex justify-center gap-2 pt-1">
                          <div className="h-7 w-20 rounded-md bg-white text-slate-950 flex items-center justify-center text-[8px] font-bold">App Store</div>
                          <div className="h-7 w-20 rounded-md bg-white/10 border border-white/10 flex items-center justify-center text-[8px] font-bold">Google Play</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </Section>
  );
};
