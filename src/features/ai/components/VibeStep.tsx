import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useAIStore } from '@/store/ai';

const DESIGN_VIBES = [
  { id: 'minimal', name: 'Minimal Flat', desc: 'Clean layouts with balanced typography.' },
  { id: 'startup', name: 'Glassmorphic SaaS', desc: 'Glowing panels and micro-borders.' },
  { id: 'creative', name: 'Dark Gradient', desc: 'Immersive color blobs and vibrant accents.' },
  { id: 'brutalist', name: 'Neo-Brutalist', desc: 'Bold outlines and stark contrast grids.' },
];

export const VibeStep: React.FC = () => {
  const style = useAIStore((s) => s.style);
  const setStyle = useAIStore((s) => s.setStyle);
  const setStep = useAIStore((s) => s.setStep);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-white">Choose visual vibe</h2>
        <p className="text-xs text-slate-400">
          Select styling options and alignment modes for padding and containers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {DESIGN_VIBES.map((vibe) => {
          const isSelected = style === vibe.id;

          return (
            <Card
              key={vibe.id}
              onClick={() => setStyle(vibe.id)}
              className={`p-5 cursor-pointer text-left transition-all flex flex-col justify-between min-h-[110px] ${
                isSelected
                  ? 'bg-violet-600/10 border-violet-500 shadow-lg'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                  {vibe.id}
                </span>
                {isSelected && (
                  <div className="rounded-full bg-violet-600 p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-xs font-black text-white">{vibe.name}</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1">
                  {vibe.desc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6 border-t border-white/5">
        <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
          Back
        </Button>
        <Button
          variant="premium"
          size="sm"
          onClick={() => setStep(3)}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white"
        >
          Configure Palette
        </Button>
      </div>
    </motion.div>
  );
};
export default VibeStep;
