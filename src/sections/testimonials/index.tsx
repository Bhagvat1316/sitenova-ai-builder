import { memo } from 'react';

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

interface TestimonialsSectionProps {
  title?: string;
  paddingY?: string;
  bgGradient?: string;
  testimonials?: TestimonialItem[];
}

function TestimonialsSectionComponent({
  title = 'What creators are saying',
  paddingY = 'py-20',
  bgGradient = 'from-slate-950 via-violet-950/10 to-slate-950',
  testimonials = [
    {
      quote: 'SiteNova changed our design speed. We went from Figma drafts to live cloud links in minutes.',
      author: 'Sarah Jenkins',
      role: 'Product Lead at Voxel',
      avatar: 'SJ',
    },
    {
      quote: 'The dynamic JSON compiler generates incredibly clean Tailwind grids. Zero bloated code.',
      author: 'Marcus Vance',
      role: 'Frontend Developer',
      avatar: 'MV',
    },
  ],
}: TestimonialsSectionProps) {
  return (
    <section
      className={`w-full overflow-hidden bg-gradient-to-b ${bgGradient} ${paddingY} px-6 transition-all duration-300`}
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 flex flex-col justify-between gap-6 hover:border-violet-500/20 transition-all hover:bg-slate-900/60 text-left"
            >
              <p className="text-sm text-slate-300 italic leading-relaxed font-medium">
                "{item.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-violet-600/30 flex items-center justify-center text-violet-400 font-bold border border-violet-500/20 text-xs select-none">
                  {item.avatar || item.author[0]}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white leading-none">
                    {item.author}
                  </h5>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TestimonialsSectionComponent);
