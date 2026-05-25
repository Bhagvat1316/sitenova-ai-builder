import { memo } from 'react';
import * as Icons from 'lucide-react';

interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
}

interface FeaturesSectionProps {
  title?: string;
  subtitle?: string;
  paddingY?: string;
  bgGradient?: string;
  features?: FeatureItem[];
}

function FeaturesSectionComponent({
  title = 'Engineered for Performance',
  subtitle = 'SiteNova compiles raw React templates to optimal responsive edge code.',
  paddingY = 'py-20',
  bgGradient = 'from-slate-950 to-slate-900',
  features = [
    { title: 'AI-Powered Generation', description: 'Generate visual layout concepts in seconds from custom design prompts.', icon: 'Sparkles' },
    { title: 'Visual Reordering', description: 'Re-arrange sections and blocks using native drag-and-drop sortable lists.', icon: 'Move' },
    { title: 'Framer Motion Animations', description: 'All interactive shifts use curated springs and fluid timing rules.', icon: 'Activity' },
  ],
}: FeaturesSectionProps) {
  return (
    <section className={`w-full overflow-hidden bg-gradient-to-b ${bgGradient} ${paddingY} px-6 transition-all duration-300`}>
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-sm text-slate-400 font-medium leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-4">
          {features.map((item, idx) => {
            // Dynamically resolve lucide icon components safely
            const IconComponent = (Icons as any)[item.icon || 'Sparkles'] || Icons.Sparkles;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 flex flex-col items-start gap-4 hover:border-violet-500/20 transition-all hover:bg-slate-900/60 group"
              >
                <div className="rounded-xl bg-violet-600/20 p-2.5 text-violet-400 border border-violet-500/10 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                  <IconComponent className="h-5 w-5" />
                </div>
                <div className="space-y-1.5 text-left">
                  <h4 className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(FeaturesSectionComponent);
