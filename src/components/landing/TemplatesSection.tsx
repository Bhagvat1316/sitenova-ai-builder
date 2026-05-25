import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutTemplate, ExternalLink, Tag } from 'lucide-react';
import { Section, SectionHeader, Button, Card } from '@/components/ui';
import { staggerContainer, fadeIn } from '@/lib/motion';

interface Template {
  id: number;
  title: string;
  category: 'saas' | 'creative' | 'business';
  image: string;
  theme: string;
  componentsCount: number;
}

export const TemplatesSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'saas' | 'creative' | 'business'>('all');

  const templates: Template[] = [
    { id: 1, title: 'Quantum SaaS Platform', category: 'saas', theme: 'Dark Mode - Neon Purple', componentsCount: 14, image: 'bg-gradient-to-tr from-slate-900 via-violet-950/40 to-slate-900' },
    { id: 2, title: 'Vanguard Creative Agency', category: 'creative', theme: 'Brutalist - High Contrast', componentsCount: 12, image: 'bg-gradient-to-tr from-slate-900 via-fuchsia-950/40 to-slate-900' },
    { id: 3, title: 'Nexus Enterprise Consulting', category: 'business', theme: 'Minimalist - Light/Dark Theme', componentsCount: 18, image: 'bg-gradient-to-tr from-slate-900 via-indigo-950/40 to-slate-900' },
    { id: 4, title: 'Atlas Mobile Launchpad', category: 'saas', theme: 'App Showcase - Glassmorphic', componentsCount: 10, image: 'bg-gradient-to-tr from-slate-900 via-cyan-950/40 to-slate-900' },
    { id: 5, title: 'Aether Digital Artist Portfolio', category: 'creative', theme: 'Immersive Portfolio - Fluid Grid', componentsCount: 8, image: 'bg-gradient-to-tr from-slate-900 via-rose-950/40 to-slate-900' },
    { id: 6, title: 'Synergy Finance Landing', category: 'business', theme: 'Corporate - Professional Dark', componentsCount: 15, image: 'bg-gradient-to-tr from-slate-900 via-emerald-950/40 to-slate-900' },
  ];

  const filteredTemplates = filter === 'all' ? templates : templates.filter((t) => t.category === filter);

  return (
    <Section id="templates">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 -z-10 h-[300px] w-[300px] rounded-full opacity-10 blur-[100px] bg-indigo-600" />

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <SectionHeader
          badgeText="Pre-Engineered Layouts"
          badgeIcon={<LayoutTemplate className="h-3.5 w-3.5 text-violet-400" />}
          titleText="Stunning pre-designed structures."
          descriptionText="Start with one of our designer-grade templates, then use the AI engine or visual editor to customize color mappings, assets, and component spacing."
          center={false}
          className="mb-0"
        />

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {(['all', 'saas', 'creative', 'business'] as const).map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? 'premium' : 'secondary'}
              size="sm"
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <motion.div
        layout
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        animate="show"
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredTemplates.map((tpl) => (
            <motion.div
              layout
              key={tpl.id}
              variants={fadeIn('up', 0.4)}
              className="flex flex-col"
            >
              <Card glow glowColor={tpl.category === 'saas' ? 'violet' : tpl.category === 'creative' ? 'fuchsia' : 'cyan'} className="p-0 overflow-hidden flex flex-col h-full">
                {/* Visual Thumbnail */}
                <div className={`aspect-[4/3] w-full relative overflow-hidden flex items-center justify-center p-6 border-b border-white/5 ${tpl.image}`}>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))] opacity-40" />

                  {/* Simulated mockup overlay card */}
                  <div className="w-11/12 h-5/6 rounded-lg bg-slate-950/80 border border-white/10 shadow-2xl p-4 flex flex-col justify-between transform group-hover:scale-[1.03] transition-transform duration-300">
                    <div className="flex justify-between items-center">
                      <div className="h-2 w-10 rounded-sm bg-white/20" />
                      <div className="flex gap-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-2/3 rounded-sm bg-gradient-to-r from-violet-600/30 to-violet-600/10 border border-violet-500/20" />
                      <div className="h-3 w-full rounded-sm bg-white/5" />
                      <div className="h-3 w-5/6 rounded-sm bg-white/5" />
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-white/5">
                      <div className="h-3 w-12 rounded-sm bg-white/10" />
                      <div className="h-4 w-4 rounded-sm bg-violet-600 flex items-center justify-center text-white text-[8px]">
                        ★
                      </div>
                    </div>
                  </div>

                  {/* Quick launch on hover */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center backdrop-blur-xs transition-opacity duration-300">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      Use Template
                    </Button>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-slate-900/10">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-violet-400 transition-colors">
                      {tpl.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{tpl.theme}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Tag className="h-3 w-3 text-violet-400" />
                      {tpl.category.toUpperCase()}
                    </span>
                    <span>{tpl.componentsCount} components</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};
