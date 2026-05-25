import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '@/lib/motion';
import { Sparkles, ArrowRight, Play, CheckCircle, Palette, MousePointer } from 'lucide-react';
import { Button } from '@/components/ui';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 lg:pt-48 bg-slate-950">
      {/* Background Radial Spotlights */}
      <div className="absolute top-0 left-1/2 -z-10 h-[700px] w-full max-w-7xl -translate-x-1/2 opacity-40 blur-[130px] bg-radial from-violet-600 via-indigo-700 to-transparent" />
      <div className="absolute top-[200px] right-[10%] -z-10 h-[300px] w-[300px] rounded-full opacity-20 blur-[100px] bg-cyan-500" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          animate="show"
          className="text-center flex flex-col items-center"
        >
          {/* Top Label */}
          <motion.div
            variants={fadeIn('up', 0.4)}
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-950/30 px-4 py-1.5 text-xs font-semibold text-violet-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>SiteNova 2.0: The AI-Native Web Platform</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeIn('up', 0.5)}
            className="mt-8 text-5xl font-extrabold tracking-tight lg:text-7xl max-w-5xl leading-[1.1] text-white"
          >
            Build stunning websites in minutes with{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Neo-AI Systems.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeIn('up', 0.6)}
            className="mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed"
          >
            SiteNova combines the power of generative AI with a high-fidelity visual builder. Craft professional layouts, write custom copy, and publish to production in seconds.
          </motion.p>

          {/* CTA Actions */}
          <motion.div
            variants={fadeIn('up', 0.7)}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button
              variant="premium"
              size="lg"
              to="/builder"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Launch Builder
            </Button>
            <Button
              variant="secondary"
              size="lg"
              to="#generator"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
              }}
              icon={<Play className="h-4 w-4 text-violet-400" />}
              iconPosition="left"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Dashboard Mockup Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          className="relative mt-20 mx-auto max-w-5xl rounded-2xl border border-white/10 bg-slate-950/40 p-2 backdrop-blur-2xl shadow-2xl"
        >
          {/* Inner Glow Screen */}
          <div className="absolute inset-0 rounded-2xl -z-10 bg-radial from-violet-600/10 via-transparent to-transparent" />
          
          <div className="relative overflow-hidden rounded-xl border border-white/5 bg-slate-950/80 aspect-[16/9] flex flex-col">
            {/* Mock Header */}
            <div className="flex h-11 items-center justify-between border-b border-white/5 bg-slate-900/40 px-4">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                <div className="h-3 w-3 rounded-full bg-green-500/50" />
              </div>
              <div className="rounded-md bg-white/5 px-16 py-1 text-[10px] text-slate-500 font-mono">
                sitenova.ai/builder/project-nexus
              </div>
              <div className="w-12" />
            </div>

            {/* Mock Workspace */}
            <div className="flex flex-1 overflow-hidden relative">
              {/* Mock Sidebar */}
              <div className="w-40 border-r border-white/5 bg-slate-900/20 p-3 flex flex-col gap-2 shrink-0">
                <div className="h-4 w-16 rounded-md bg-white/10" />
                <div className="h-8 w-full rounded-lg border border-white/5 bg-white/5" />
                <div className="h-8 w-full rounded-lg border border-white/5 bg-white/5" />
                <div className="h-8 w-full rounded-lg border border-white/5 bg-white/5" />
              </div>

              {/* Mock Canvas */}
              <div className="flex-1 bg-slate-900/10 p-6 flex flex-col justify-center items-center">
                <div className="w-full max-w-md rounded-xl border border-white/10 bg-slate-950/80 p-8 shadow-xl text-center space-y-4">
                  <div className="h-10 w-10 mx-auto rounded-full bg-violet-600/20 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-violet-400" />
                  </div>
                  <h4 className="text-md font-bold text-white">Project Initialized</h4>
                  <p className="text-xs text-slate-400">Describe your layout below to generate elements instantly.</p>
                  <div className="h-8 w-full rounded-lg bg-white/5 border border-white/5 flex items-center px-3 text-[10px] text-slate-500">
                    "A modern SaaS hero section with animated details..."
                  </div>
                </div>
              </div>

              {/* Mock Properties Panel */}
              <div className="w-48 border-l border-white/5 bg-slate-900/20 p-3 flex flex-col gap-3 shrink-0">
                <div className="h-4 w-20 rounded-md bg-white/10" />
                <div className="space-y-1">
                  <div className="h-3 w-10 rounded-sm bg-white/5" />
                  <div className="h-7 w-full rounded-md bg-white/5 border border-white/5" />
                </div>
                <div className="space-y-1">
                  <div className="h-3 w-14 rounded-sm bg-white/5" />
                  <div className="h-7 w-full rounded-md bg-white/5 border border-white/5" />
                </div>
              </div>

              {/* Floating Active Element Badge */}
              <div className="absolute top-1/4 left-1/3 rounded-lg border border-violet-500/50 bg-slate-950/90 px-3 py-1.5 text-[10px] text-violet-300 shadow-xl flex items-center gap-1.5">
                <MousePointer className="h-3 w-3 text-violet-400" />
                <span>HeroSection &lt;hero&gt;</span>
              </div>
            </div>
          </div>

          {/* Floating Action Cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="absolute -top-10 -left-10 hidden md:flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="rounded-xl bg-green-500/20 p-2 text-green-400">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">AI Generation Complete</p>
              <p className="text-[10px] text-slate-400">Layout built in 1.4s</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute -bottom-6 -right-8 hidden md:flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="rounded-xl bg-violet-500/20 p-2 text-violet-400">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Theme Synchronized</p>
              <p className="text-[10px] text-slate-400">12 global colors mapping</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
