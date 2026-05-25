import { memo } from 'react';

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  align?: 'left' | 'center' | 'right';
  paddingY?: string;
  bgGradient?: string;
  textColor?: string;
}

function HeroSectionComponent({
  title = 'Build premium websites with SiteNova AI',
  subtitle = 'The ultimate code-free builder for professional startups, creative designers, and developers.',
  ctaText = 'Get Started Free',
  ctaLink = '#',
  align = 'center',
  paddingY = 'py-24',
  bgGradient = 'from-slate-950 via-slate-900 to-violet-950/20',
  textColor = 'text-slate-100',
}: HeroSectionProps) {
  const alignmentClass =
    align === 'left' ? 'text-left items-start' : align === 'right' ? 'text-right items-end' : 'text-center items-center';

  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-tr ${bgGradient} ${paddingY} px-6 transition-all duration-300`}
    >
      {/* Visual lighting background overlays */}
      <div className="absolute inset-0 bg-radial opacity-30 from-violet-600/10 to-transparent pointer-events-none" />
      
      <div className={`max-w-4xl mx-auto flex flex-col ${alignmentClass} relative z-10 space-y-6`}>
        <h1
          className={`text-4xl sm:text-6xl font-black tracking-tight leading-tight ${textColor} bg-clip-text bg-gradient-to-r from-white via-slate-200 to-violet-400`}
        >
          {title}
        </h1>
        
        <p className="text-base sm:text-lg text-slate-400 font-medium max-w-2xl leading-relaxed">
          {subtitle}
        </p>

        {ctaText && (
          <div className="pt-4">
            <a
              href={ctaLink}
              className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-violet-500 shadow-lg hover:shadow-violet-600/20 transition-all active:scale-[0.98]"
            >
              {ctaText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(HeroSectionComponent);
