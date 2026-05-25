import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, ArrowRight } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useAIStore } from '@/store/ai';
import { useToastStore } from '@/store/toast';

const EXAMPLE_PROMPTS = [
  {
    title: 'SaaS Startup',
    desc: 'Premium glassmorphic dashboard with active analytics grids.',
    prompt: 'A modern SaaS startup landing page with glassmorphism layout, product feature grids, clean analytics cards, and a deep indigo theme.',
  },
  {
    title: 'Design Portfolio',
    desc: 'Creative dark-mode showcase with bold grids.',
    prompt: 'A designer portfolio with retro grid frames, detailed creative projects, dark slate tones, fuchsia neon glows, and a contact section.',
  },
  {
    title: 'Developer Blog',
    desc: 'Clean monospaced typography with tech vibe.',
    prompt: 'A minimal tech blog featuring clean monospaced layouts, list of blog posts, tag tags, code examples, and a light-weight CTA section.',
  },
  {
    title: 'Digital Agency',
    desc: 'Aurora colors, testimonial stacks, conversion headers.',
    prompt: 'A premium digital agency landing page with rich HSL gradients, testimonials grid, service feature grids, and a bold call to action.',
  },
];

export const PromptStep: React.FC = () => {
  const prompt = useAIStore((s) => s.prompt);
  const setPrompt = useAIStore((s) => s.setPrompt);
  const setStep = useAIStore((s) => s.setStep);
  const addToast = useToastStore((s) => s.addToast);

  const [isVoiceSimulating, setIsVoiceSimulating] = useState(false);
  const [voiceVolume, setVoiceVolume] = useState<number[]>([]);

  useEffect(() => {
    if (!isVoiceSimulating) return;
    const interval = setInterval(() => {
      setVoiceVolume(Array.from({ length: 15 }, () => Math.floor(Math.random() * 24) + 4));
    }, 120);
    return () => clearInterval(interval);
  }, [isVoiceSimulating]);

  const simulateTyping = (text: string) => {
    setPrompt('');
    let i = 0;
    let currentText = '';
    const interval = setInterval(() => {
      currentText += text.charAt(i);
      setPrompt(currentText);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 12);
  };

  const handleVoiceTrigger = () => {
    if (isVoiceSimulating) return;
    setIsVoiceSimulating(true);
    addToast('Listening to prompt description...', 'info');

    setTimeout(() => {
      setIsVoiceSimulating(false);
      const voicePreset = 'A premium portfolio layout showcasing startup analytics, team testimonials, and a custom dark violet pricing table.';
      simulateTyping(voicePreset);
      addToast('Voice command parsed successfully!', 'success');
    }, 2800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2.5">
        <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
          Design websites from simple layout prompts
        </h1>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Type your prompt, select configurations, and preview raw JSON output compiling live.
        </p>
      </div>

      <div className="relative rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl backdrop-blur-md">
        <textarea
          placeholder="Describe your site (e.g. 'A clean SaaS startup landing page with glassmorphism layout, product features grid, and custom Indigos...')"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-28 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-hidden resize-none leading-relaxed"
        />

        {isVoiceSimulating && (
          <div className="flex items-center gap-1 my-3 bg-violet-650/10 border border-violet-500/20 rounded-xl p-3.5">
            <div className="flex items-end gap-1 h-6">
              {voiceVolume.map((vol, idx) => (
                <div
                  key={idx}
                  style={{ height: `${vol}px` }}
                  className="w-1 bg-violet-500 rounded-sm transition-all duration-100"
                />
              ))}
            </div>
            <span className="text-[10px] text-violet-400 font-mono tracking-widest font-black uppercase animate-pulse ml-3">
              Processing Audio Spectrum...
            </span>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-white/5 pt-3.5 mt-2">
          <button
            type="button"
            onClick={handleVoiceTrigger}
            className={`rounded-xl border p-2 backdrop-blur-md transition-all active:scale-95 flex items-center justify-center gap-1.5 text-[10px] font-bold ${
              isVoiceSimulating
                ? 'bg-violet-600 border-violet-500 text-white'
                : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Mic className="h-4 w-4" />
            Voice Prompt
          </button>

          <Button
            variant="premium"
            size="sm"
            onClick={() => setStep(1)}
            disabled={!prompt.trim()}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white flex items-center gap-1 shadow-lg shadow-violet-600/10 disabled:opacity-30"
          >
            Configure Niche
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3.5">
        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left select-none">
          Smart Prompt Templates
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {EXAMPLE_PROMPTS.map((ex) => (
            <Card
              key={ex.title}
              onClick={() => simulateTyping(ex.prompt)}
              className="p-4 bg-white/5 border-white/5 hover:border-violet-500/20 cursor-pointer text-left group transition-all"
            >
              <h5 className="text-xs font-extrabold text-white group-hover:text-violet-400 transition-colors">
                {ex.title}
              </h5>
              <p className="text-[10px] text-slate-500 font-semibold mt-1 leading-relaxed">
                {ex.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
export default PromptStep;
