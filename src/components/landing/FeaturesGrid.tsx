import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bolt, ShieldCheck, Zap, Database, Cloud } from 'lucide-react';
import { Section, SectionHeader, Card } from '@/components/ui';
import { staggerContainer, fadeIn } from '@/lib/motion';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Neural Site Builder',
      desc: 'Instruct the LLM in plain English to build custom React elements, spacing, and styles.',
      gridClass: 'md:col-span-2 md:row-span-2',
      glowColor: 'violet' as const,
    },
    {
      icon: Zap,
      title: 'Figma-Like Visual Canvas',
      desc: 'Position layouts, adjust borders, and modify layers in real-time with responsive grids.',
      gridClass: 'md:col-span-1 md:row-span-1',
      glowColor: 'cyan' as const,
    },
    {
      icon: Database,
      title: 'Dynamic Data Registry',
      desc: 'Lazy-loaded elements compile instantly, keeping base JS bundles extremely light.',
      gridClass: 'md:col-span-1 md:row-span-1',
      glowColor: 'fuchsia' as const,
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Safety Guards',
      desc: 'Automated static code checks and sandbox layouts ensure compiled templates build safely.',
      gridClass: 'md:col-span-1 md:row-span-1',
      glowColor: 'emerald' as const,
    },
    {
      icon: Cloud,
      title: 'Edge Hosting Deployment',
      desc: 'Publish your designs with high-performance routing directly on cloud servers in one click.',
      gridClass: 'md:col-span-2 md:row-span-1',
      glowColor: 'violet' as const,
    },
  ];

  return (
    <Section id="features">
      <SectionHeader
        badgeText="Design Ecosystem"
        badgeIcon={<Bolt className="h-3.5 w-3.5 text-violet-400" />}
        titleText="Architected for performance & speed."
        descriptionText="SiteNova replaces complex development pipelines with an AI visual suite. Build high-fidelity applications with the click of a button."
      />

      {/* Bento Grid */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-3 auto-rows-[220px]"
      >
        {features.map((feat, idx) => (
          <motion.div
            key={idx}
            variants={fadeIn('up', 0.5)}
            className={feat.gridClass}
          >
            <Card glow glowColor={feat.glowColor} className="h-full p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="rounded-lg bg-slate-900 p-2.5 w-fit border border-white/5 group-hover:bg-violet-600/15 group-hover:border-violet-500/20 transition-all">
                  <feat.icon className="h-5 w-5 text-slate-400 group-hover:text-violet-400 transition-colors" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                    {feat.desc}
                  </p>
                </div>
              </div>

              {/* Decorative design element inside the main Neural card */}
              {feat.gridClass.includes('md:col-span-2 md:row-span-2') && (
                <div className="mt-8 rounded-xl border border-white/10 bg-slate-950/60 p-4 font-mono text-[10px] text-slate-500 space-y-2 overflow-hidden max-h-[140px] select-none text-left">
                  <p className="text-violet-400">// Prompt: "A dark pricing grid with hover tilt..."</p>
                  <p className="text-slate-400">Loading component compiler v2.1...</p>
                  <p className="text-green-400">Success: Component successfully exported & cached in Registry.</p>
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
