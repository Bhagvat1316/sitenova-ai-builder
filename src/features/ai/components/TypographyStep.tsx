import React from 'react';
import { motion } from 'framer-motion';
import { Check, Wand2 } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useAIStore } from '@/store/ai';

const TYPOGRAPHIES = [
  { id: 'classic', name: 'Inter + Outfit', desc: 'Sleek, rounded modern tech sans-serif.' },
  { id: 'modern', name: 'Syne + Space Grotesk', desc: 'Playful headlines and crisp geometric body.' },
  { id: 'mono', name: 'JetBrains Mono + Space Mono', desc: 'Monospaced look suited for tech portfolios.' },
];

interface Props {
  onGenerate: () => void;
}

export const TypographyStep: React.FC<Props> = ({ onGenerate }) => {
  const typography = useAIStore((s) => s.typography);
  const setTypography = useAIStore((s) => s.setTypography);
  const setStep = useAIStore((s) => s.setStep);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-white">Choose layout font scales</h2>
        <p className="text-xs text-slate-400">
          Select typography scales for title blocks, tags, buttons, and sections.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {TYPOGRAPHIES.map((typo) => {
          const isSelected = typography === typo.id;

          return (
            <Card
              key={typo.id}
              onClick={() => setTypography(typo.id)}
              className={`p-5 cursor-pointer text-left transition-all flex flex-col justify-between min-h-[110px] ${
                isSelected
                  ? 'bg-violet-600/10 border-violet-500 shadow-lg'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                  {typo.id}
                </span>
                {isSelected && (
                  <div className="rounded-full bg-violet-600 p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-xs font-black text-white">{typo.name}</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1">
                  {typo.desc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6 border-t border-white/5">
        <Button variant="ghost" size="sm" onClick={() => setStep(3)}>
          Back
        </Button>
        <Button
          variant="premium"
          size="sm"
          onClick={onGenerate}
          icon={<Wand2 className="h-4 w-4" />}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-violet-600/15"
        >
          Synthesize Site
        </Button>
      </div>
    </motion.div>
  );
};
export default TypographyStep;
