import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useAIStore } from '@/store/ai';

const PALETTES = [
  {
    id: 'aurora',
    name: 'Aurora Glow',
    desc: 'Violet & Fuchsia neon tones',
    colors: ['bg-violet-600', 'bg-fuchsia-500', 'bg-slate-950'],
  },
  {
    id: 'indigo',
    name: 'Cosmic Indigo',
    desc: 'Royal blue & Indigo deep space',
    colors: ['bg-blue-600', 'bg-indigo-500', 'bg-slate-950'],
  },
  {
    id: 'cyberpunk',
    name: 'Cyber Forest',
    desc: 'Emerald & Cyan cyber accents',
    colors: ['bg-emerald-600', 'bg-cyan-500', 'bg-slate-950'],
  },
  {
    id: 'crimson',
    name: 'Crimson Rise',
    desc: 'Deep ruby & Rose soft hues',
    colors: ['bg-red-600', 'bg-rose-500', 'bg-slate-950'],
  },
];

export const PaletteStep: React.FC = () => {
  const palette = useAIStore((s) => s.palette);
  const setPalette = useAIStore((s) => s.setPalette);
  const setStep = useAIStore((s) => s.setStep);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-white">Choose background theme</h2>
        <p className="text-xs text-slate-400">
          Select color sets applied dynamically to radial gradients and CTA accent fills.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PALETTES.map((pal) => {
          const isSelected = palette === pal.id;

          return (
            <Card
              key={pal.id}
              onClick={() => setPalette(pal.id)}
              className={`p-5 cursor-pointer text-left transition-all flex flex-col justify-between min-h-[110px] ${
                isSelected
                  ? 'bg-violet-600/10 border-violet-500 shadow-lg'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex gap-1.5">
                  {pal.colors.map((col, idx) => (
                    <div key={idx} className={`h-3 w-3 rounded-full border border-white/10 ${col}`} />
                  ))}
                </div>
                {isSelected && (
                  <div className="rounded-full bg-violet-600 p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
              <div className="mt-3">
                <h4 className="text-xs font-black text-white">{pal.name}</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1">
                  {pal.desc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6 border-t border-white/5">
        <Button variant="ghost" size="sm" onClick={() => setStep(2)}>
          Back
        </Button>
        <Button
          variant="premium"
          size="sm"
          onClick={() => setStep(4)}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white"
        >
          Configure Typography
        </Button>
      </div>
    </motion.div>
  );
};
export default PaletteStep;
