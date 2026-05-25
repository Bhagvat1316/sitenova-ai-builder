import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Section, Button } from '@/components/ui';

export const CTA: React.FC = () => {
  return (
    <Section className="bg-slate-950">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 opacity-35 blur-[120px] bg-radial from-violet-600 via-fuchsia-600 to-transparent" />

      <div className="relative rounded-3xl border border-white/10 bg-slate-950/40 p-8 sm:p-16 text-center space-y-6 overflow-hidden backdrop-blur-xl">
        {/* Inner Grid overlay */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] opacity-50" />

        <div className="h-10 w-10 mx-auto rounded-full bg-violet-600/20 flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-violet-400 animate-pulse" />
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
          Build your next project <br />
          with SiteNova AI.
        </h2>

        <p className="mx-auto max-w-xl text-slate-400 text-sm sm:text-base leading-relaxed">
          Join thousands of designers, developers, and founders building lightning-fast SaaS layouts, creative portfolios, and corporate sites instantly.
        </p>

        <div className="flex justify-center pt-4">
          <Button
            variant="primary"
            size="lg"
            to="/builder"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            Get Started Free
          </Button>
        </div>
      </div>
    </Section>
  );
};
