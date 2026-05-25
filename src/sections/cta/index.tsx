import { memo } from 'react';

interface CTASectionProps {
  title?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  bgGradient?: string;
  paddingY?: string;
}

function CTASectionComponent({
  title = 'Ready to ship your next layout?',
  description = 'Start publishing edge staging links to our global cloud directory now.',
  ctaText = 'Generate Structure',
  ctaLink = '#',
  bgGradient = 'from-violet-950/20 to-slate-950',
  paddingY = 'py-16',
}: CTASectionProps) {
  return (
    <section
      className={`w-full overflow-hidden bg-gradient-to-tr ${bgGradient} ${paddingY} px-6 transition-all duration-300`}
    >
      <div className="max-w-4xl mx-auto rounded-3xl border border-white/5 bg-slate-900/10 p-8 sm:p-12 text-center relative overflow-hidden backdrop-blur-md">
        <div className="absolute inset-0 bg-radial opacity-20 from-violet-600/10 to-transparent pointer-events-none" />
        
        <div className="space-y-6 relative z-10 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
            {description}
          </p>

          {ctaText && (
            <div className="pt-2">
              <a
                href={ctaLink}
                className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-5.5 py-3 text-xs font-bold text-white hover:bg-violet-500 shadow-md hover:shadow-violet-600/20 transition-all active:scale-[0.98]"
              >
                {ctaText}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default memo(CTASectionComponent);
