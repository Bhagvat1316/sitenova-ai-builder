import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Tablet, Smartphone, Sparkles, Laptop } from 'lucide-react';
import { Section, SectionHeader, Button } from '@/components/ui';

export const ResponsivePreview: React.FC = () => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const widths = {
    desktop: 'w-full max-w-5xl',
    tablet: 'w-[640px]',
    mobile: 'w-[320px]',
  };

  const devices = [
    { mode: 'desktop' as const, icon: Monitor, label: 'Desktop (100%)' },
    { mode: 'tablet' as const, icon: Tablet, label: 'Tablet (640px)' },
    { mode: 'mobile' as const, icon: Smartphone, label: 'Mobile (320px)' },
  ];

  return (
    <Section className="bg-slate-950/40">
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 opacity-15 blur-[120px] bg-radial from-violet-600 to-transparent" />

      <SectionHeader
        badgeText="Responsive Simulator"
        badgeIcon={<Laptop className="h-3.5 w-3.5 text-violet-400" />}
        titleText="Fully fluid responsive output."
        descriptionText="Simulate how your site hydrates and shapes itself on desktop, tablet, and mobile views instantly. All generated code natively utilizes responsive flex/grid and Tailwind queries."
      />

      {/* Toggle buttons */}
      <div className="flex justify-center gap-1.5 pb-8">
        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-slate-900/50 p-1 backdrop-blur-md">
          {devices.map((d) => (
            <Button
              key={d.mode}
              variant={device === d.mode ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setDevice(d.mode)}
              icon={<d.icon className="h-4 w-4" />}
              iconPosition="left"
            >
              <span className="hidden sm:inline">{d.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Viewport simulator container */}
      <div className="flex justify-center items-start overflow-x-auto p-4 min-h-[500px]">
        <motion.div
          layout
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className={`rounded-2xl border border-white/10 bg-slate-950 overflow-hidden shadow-2xl flex flex-col ${widths[device]}`}
        >
          {/* Mock browser header */}
          <div className="flex h-11 items-center justify-between bg-slate-900 px-4 border-b border-white/5 select-none shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <div className="rounded-md bg-white/5 px-8 sm:px-16 py-1 text-[9px] text-slate-500 font-mono">
              sitenova.ai/preview/client-sandbox
            </div>
            <div className="w-10" />
          </div>

          {/* Simulating Website Preview */}
          <div className="flex-1 p-6 sm:p-10 space-y-12 select-none overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-track-slate-950 scrollbar-thumb-slate-800">
            
            {/* Section 1: Hero */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-6 w-24 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-[8px] text-violet-300">
                SiteNova AI
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Design systems constructed dynamically.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                Modular pages constructed dynamically. Drag columns, resize blocks, update assets instantly.
              </p>
              <div className="flex justify-center gap-2">
                <Button variant="premium" size="sm">
                  Start Trial
                </Button>
                <Button variant="secondary" size="sm">
                  View Docs
                </Button>
              </div>
            </div>

            {/* Section 2: Features layout (responsive mapping) */}
            <div className={`grid gap-4 pt-6 ${device === 'desktop' ? 'grid-cols-3' : device === 'tablet' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-violet-600/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                </div>
                <h4 className="text-xs font-bold text-white">AI Automation</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Components generate dynamically. Fast assets loading.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-cyan-600/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                </div>
                <h4 className="text-xs font-bold text-white">Theme Synchronizing</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Light, dark, custom. Color variables mapped.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-fuchsia-600/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-fuchsia-400" />
                </div>
                <h4 className="text-xs font-bold text-white">Hosting Deploy</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Vercel Edge. Static export instantly.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
