import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  badgeText: string;
  badgeIcon?: React.ReactNode;
  titleText: string;
  descriptionText?: string;
  center?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badgeText,
  badgeIcon,
  titleText,
  descriptionText,
  center = true,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'max-w-3xl mb-16 space-y-4',
        center ? 'mx-auto text-center flex flex-col items-center' : 'text-left',
        className
      )}
      {...props}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-950/20 px-3.5 py-1.5 text-xs text-violet-300 backdrop-blur-md">
        {badgeIcon && <span className="shrink-0">{badgeIcon}</span>}
        <span>{badgeText}</span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white leading-tight">
        {titleText}
      </h2>
      {descriptionText && (
        <p className="text-slate-400 max-w-xl text-sm sm:text-base leading-relaxed">
          {descriptionText}
        </p>
      )}
    </div>
  );
};
