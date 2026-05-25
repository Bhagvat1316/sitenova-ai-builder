import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Layout, Sparkles, Type, Check } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useAIStore } from '@/store/ai';

const BUSINESS_TYPES = [
  { id: 'saas', name: 'SaaS Platform', desc: 'Software product and dashboard metrics.', icon: Briefcase },
  { id: 'agency', name: 'Creative Agency', desc: 'Marketing services and user reviews.', icon: Layout },
  { id: 'portfolio', name: 'Personal Portfolio', desc: 'Case studies, resume grids, bio.', icon: Sparkles },
  { id: 'blog', name: 'Tech Blog', desc: 'Articles, tag search, monospaced details.', icon: Type },
];

export const NicheStep: React.FC = () => {
  const businessType = useAIStore((s) => s.businessType);
  const setBusinessType = useAIStore((s) => s.setBusinessType);
  const setStep = useAIStore((s) => s.setStep);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-white">Select business niche</h2>
        <p className="text-xs text-slate-400">
          We modify section tags and structural grids based on your organization category.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {BUSINESS_TYPES.map((type) => {
          const Icon = type.icon;
          const isSelected = businessType === type.id;

          return (
            <Card
              key={type.id}
              onClick={() => setBusinessType(type.id)}
              className={`p-5 cursor-pointer text-left transition-all relative overflow-hidden flex flex-col justify-between min-h-[120px] ${
                isSelected
                  ? 'bg-violet-600/10 border-violet-500 shadow-lg'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex justify-between items-start">
                <div
                  className={`rounded-lg p-2 border ${
                    isSelected
                      ? 'bg-violet-650/20 border-violet-500/20 text-violet-400'
                      : 'bg-slate-900 border-white/5 text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                {isSelected && (
                  <div className="rounded-full bg-violet-600 p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
              <div className="mt-3">
                <h4 className="text-xs font-black text-white">{type.name}</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1">
                  {type.desc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6 border-t border-white/5">
        <Button variant="ghost" size="sm" onClick={() => setStep(0)}>
          Back
        </Button>
        <Button
          variant="premium"
          size="sm"
          onClick={() => setStep(2)}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-xs font-bold text-white"
        >
          Configure Vibe
        </Button>
      </div>
    </motion.div>
  );
};
export default NicheStep;
