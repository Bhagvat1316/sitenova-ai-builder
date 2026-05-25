import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getAccessibleSpring } from '@/lib/animations';

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode;
  glow?: boolean;
  glowColor?: 'violet' | 'cyan' | 'fuchsia' | 'emerald';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  glow = false,
  glowColor = 'violet',
  hoverEffect = true,
  className,
  ...props
}) => {
  const glowColors = {
    violet: 'from-violet-600/5 via-transparent to-transparent',
    cyan: 'from-cyan-500/5 via-transparent to-transparent',
    fuchsia: 'from-fuchsia-500/5 via-transparent to-transparent',
    emerald: 'from-emerald-500/5 via-transparent to-transparent',
  };

  const shouldReduceMotion = useReducedMotion();
  const spring = getAccessibleSpring(shouldReduceMotion);

  return (
    <motion.div
      whileHover={hoverEffect && !shouldReduceMotion ? { y: -5, borderColor: 'rgba(255,255,255,0.15)' } : undefined}
      transition={spring}
      className={cn(
        'group relative rounded-2xl border border-white/5 bg-slate-900/10 p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 backdrop-blur-md',
        className
      )}
      {...props}
    >
      {/* Background radial spotlight */}
      {glow && (
        <div
          className={cn(
            'absolute inset-0 -z-10 bg-radial opacity-0 group-hover:opacity-100 transition-opacity duration-500',
            glowColors[glowColor]
          )}
        />
      )}
      {children}
    </motion.div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={cn('space-y-1.5 pb-4', className)} {...props}>
    {children}
  </div>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={cn('flex-1 pt-2', className)} {...props}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={cn('pt-6 border-t border-white/5 mt-4 flex items-center justify-between', className)} {...props}>
    {children}
  </div>
);
