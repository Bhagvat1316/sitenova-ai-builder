import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id?: string;
  bleed?: boolean;
}

export const Section: React.FC<SectionProps> = ({ children, id, bleed = false, className, ...props }) => {
  return (
    <section
      id={id}
      className={cn('py-24 relative overflow-hidden bg-slate-950 border-t border-white/5', className)}
      {...props}
    >
      {bleed ? children : <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>}
    </section>
  );
};
